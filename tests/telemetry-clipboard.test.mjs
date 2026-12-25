import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  copyToClipboard,
  initGlobalErrorReporter,
  reportClientError,
  resetMobileViewportZoom,
} from '../dist/index.js';

function withGlobals(overrides, fn) {
  const saved = new Map();
  for (const [key, value] of Object.entries(overrides)) {
    saved.set(key, Object.getOwnPropertyDescriptor(globalThis, key));
    Object.defineProperty(globalThis, key, { value, configurable: true, writable: true });
  }
  const restore = () => {
    for (const [key, desc] of saved.entries()) {
      if (desc) Object.defineProperty(globalThis, key, desc);
      else delete globalThis[key];
    }
  };
  try {
    const result = fn();
    if (result && typeof result.then === 'function') return result.finally(restore);
    restore();
    return result;
  } catch (error) {
    restore();
    throw error;
  }
}

function createFetchRecorder() {
  const calls = [];
  const fetchFn = async (url, init) => {
    calls.push({ url, method: init.method, body: JSON.parse(init.body) });
    return { ok: true, status: 200 };
  };
  return { calls, fetchFn };
}

function createMockTextarea() {
  const state = {
    value: '',
    attrs: {},
    style: {},
    focused: false,
    selected: false,
    selectionRange: null,
  };
  return {
    state,
    set value(v) { state.value = v; },
    get value() { return state.value; },
    style: state.style,
    setAttribute(k, v) { state.attrs[k] = v; },
    focus() { state.focused = true; },
    select() { state.selected = true; },
    setSelectionRange(start, end) { state.selectionRange = [start, end]; },
  };
}

function createMockMeta(initialContent) {
  let content = initialContent;
  const history = [];
  return {
    history,
    getAttribute(name) { return name === 'content' ? content : null; },
    setAttribute(name, value) {
      if (name === 'content') {
        content = value;
        history.push(value);
      }
    },
  };
}

describe('reportClientError', () => {
  it('posts structured payloads for Error, string, object, and unknown inputs', async () => {
    const { calls, fetchFn } = createFetchRecorder();
    await withGlobals(
      {
        fetch: fetchFn,
        window: { location: { href: 'https://app.example.test/workouts' } },
        navigator: { userAgent: 'TestAgent/1.0' },
      },
      async () => {
        await reportClientError(new TypeError('payload-err-instance'), {
          source: 'app.js',
          lineno: 12,
          colno: 4,
        });
        await reportClientError('payload-err-string');
        await reportClientError({ name: 'CustomObj', message: 'payload-err-obj' });
        await reportClientError({ code: 500 });
        await reportClientError(null);
      }
    );

    assert.equal(calls.length, 5);
    assert.equal(calls[0].url, '/api/client-errors');
    assert.equal(calls[0].method, 'POST');
    assert.equal(calls[0].body.error_type, 'TypeError');
    assert.equal(calls[0].body.message, 'payload-err-instance');
    assert.equal(calls[0].body.source, 'app.js');
    assert.equal(calls[0].body.lineno, 12);
    assert.equal(calls[0].body.colno, 4);
    assert.equal(calls[0].body.url, 'https://app.example.test/workouts');
    assert.equal(calls[0].body.user_agent, 'TestAgent/1.0');
    assert.equal(calls[1].body.message, 'payload-err-string');
    assert.equal(calls[2].body.error_type, 'CustomObj');
    assert.equal(calls[3].body.message, '{"code":500}');
    assert.equal(calls[4].body.message, 'Unknown error');
  });

  it('deduplicates identical keys and evicts oldest entry beyond maxRecentErrors', async () => {
    const { calls, fetchFn } = createFetchRecorder();
    await withGlobals({ fetch: fetchFn }, async () => {
      await reportClientError('dedupe-a', { source: 's1', lineno: 1 }, { maxRecentErrors: 25 });
      await reportClientError('dedupe-a', { source: 's1', lineno: 1 }, { maxRecentErrors: 25 });
      assert.equal(calls.length, 1);

      for (let i = 0; i < 25; i += 1) {
        await reportClientError(`evict-filler-${i}`, {}, { maxRecentErrors: 25 });
      }
      await reportClientError('dedupe-a', { source: 's1', lineno: 1 }, { maxRecentErrors: 25 });
      assert.equal(calls.length, 27);
    });
  });

  it('swallows fetch failures without throwing', async () => {
    await withGlobals(
      {
        fetch: async () => {
          throw new Error('network down');
        },
      },
      async () => {
        await assert.doesNotReject(() =>
          reportClientError('swallow-network-err', {}, { endpoint: '/api/custom-errors' })
        );
      }
    );
  });
});

describe('initGlobalErrorReporter', () => {
  it('attaches window listeners once and forwards error/rejection events', async () => {
    const listeners = new Map();
    const { calls, fetchFn } = createFetchRecorder();

    await withGlobals(
      {
        fetch: fetchFn,
        window: {
          location: { href: 'https://app.example.test/' },
          addEventListener: (event, cb) => listeners.set(event, cb),
        },
        navigator: { userAgent: 'TestAgent/1.0' },
      },
      async () => {
        initGlobalErrorReporter({ endpoint: '/api/global-errors' });
        const firstErrorListener = listeners.get('error');
        initGlobalErrorReporter({ endpoint: '/api/global-errors' });
        assert.equal(listeners.get('error'), firstErrorListener);
        assert.equal(listeners.has('unhandledrejection'), true);

        listeners.get('error')({
          error: new Error('window-event-err'),
          filename: 'main.js',
          lineno: 7,
          colno: 2,
        });
        listeners.get('unhandledrejection')({ reason: 'promise-reject-reason' });
        await new Promise((resolve) => setTimeout(resolve, 0));

        // Restore default endpoint for any subsequent tests
        initGlobalErrorReporter({ endpoint: '/api/client-errors' });
      }
    );

    assert.equal(calls.length, 2);
    assert.equal(calls[0].url, '/api/global-errors');
    assert.equal(calls[0].body.error_type, 'WindowError');
    assert.equal(calls[1].body.error_type, 'UnhandledRejection');
  });
});

describe('copyToClipboard', () => {
  it('returns false immediately for empty string', async () => {
    let called = false;
    await withGlobals(
      {
        navigator: {
          clipboard: { writeText: async () => { called = true; } },
        },
      },
      async () => {
        assert.equal(await copyToClipboard(''), false);
        assert.equal(called, false);
      }
    );
  });

  it('uses navigator.clipboard.writeText when available', async () => {
    const written = [];
    await withGlobals(
      {
        navigator: {
          clipboard: { writeText: async (text) => { written.push(text); } },
        },
      },
      async () => {
        assert.equal(await copyToClipboard('hello world'), true);
        assert.deepEqual(written, ['hello world']);
      }
    );
  });

  it('falls back to textarea execCommand when clipboard API fails', async () => {
    const textarea = createMockTextarea();
    const bodyEvents = [];
    await withGlobals(
      {
        navigator: {
          clipboard: { writeText: async () => { throw new Error('blocked'); } },
        },
        document: {
          createElement: () => textarea,
          execCommand: (cmd) => cmd === 'copy',
          body: {
            appendChild: () => bodyEvents.push('append'),
            removeChild: () => bodyEvents.push('remove'),
          },
        },
      },
      async () => {
        assert.equal(await copyToClipboard('fallback text'), true);
      }
    );

    assert.equal(textarea.state.value, 'fallback text');
    assert.equal(textarea.state.focused, true);
    assert.equal(textarea.state.selected, true);
    assert.deepEqual(textarea.state.selectionRange, [0, 13]);
    assert.deepEqual(bodyEvents, ['append', 'remove']);
  });

  it('returns false when document is missing or execCommand throws and cleans up', async () => {
    await withGlobals({ navigator: {}, document: undefined }, async () => {
      assert.equal(await copyToClipboard('no-dom'), false);
    });

    const textarea = createMockTextarea();
    let removed = false;
    await withGlobals(
      {
        navigator: {},
        document: {
          createElement: () => textarea,
          execCommand: () => { throw new Error('denied'); },
          body: {
            appendChild: () => {},
            removeChild: () => { removed = true; },
          },
        },
      },
      async () => {
        assert.equal(await copyToClipboard('exec-fails'), false);
      }
    );
    assert.equal(removed, true);
  });
});

describe('resetMobileViewportZoom', () => {
  it('is a safe no-op when document or window is undefined', () => {
    withGlobals({ document: undefined, window: undefined }, () => {
      assert.doesNotThrow(() => resetMobileViewportZoom());
    });
  });

  it('blurs active HTMLElement, toggles locked viewport meta, and resets scrollX', () => {
    class MockHTMLElement {
      constructor() { this.blurred = false; }
      blur() { this.blurred = true; }
    }
    const active = new MockHTMLElement();
    const locked =
      'width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no, viewport-fit=cover';
    const unlocked = 'width=device-width, initial-scale=1.0, viewport-fit=cover';
    const meta = createMockMeta(locked);
    const scrolled = [];

    withGlobals(
      {
        HTMLElement: MockHTMLElement,
        document: { activeElement: active, querySelector: () => meta },
        window: { scrollY: 240, scrollTo: (opts) => scrolled.push(opts) },
      },
      () => {
        resetMobileViewportZoom();
      }
    );

    assert.equal(active.blurred, true);
    assert.deepEqual(meta.history, [unlocked, locked]);
    assert.deepEqual(scrolled, [{ left: 0, top: 240 }]);
  });

  it('sets locked meta directly when unlocked and tolerates missing viewport meta', () => {
    const locked =
      'width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no, viewport-fit=cover';
    const meta = createMockMeta('width=device-width, initial-scale=1.0');
    const scrolled = [];

    withGlobals(
      {
        HTMLElement: class {},
        document: { activeElement: null, querySelector: () => meta },
        window: { scrollY: 0, scrollTo: (opts) => scrolled.push(opts) },
      },
      () => {
        resetMobileViewportZoom();
      }
    );
    assert.deepEqual(meta.history, [locked]);

    withGlobals(
      {
        HTMLElement: class {},
        document: { activeElement: {}, querySelector: () => null },
        window: { scrollY: 50, scrollTo: (opts) => scrolled.push(opts) },
      },
      () => {
        resetMobileViewportZoom();
      }
    );
    assert.deepEqual(scrolled, [
      { left: 0, top: 0 },
      { left: 0, top: 50 },
    ]);
  });
});
