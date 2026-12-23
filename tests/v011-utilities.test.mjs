import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  ApiRoutingError,
  HttpApiError,
  SessionExpiredError,
  assertApiResponse,
  assertSessionNotExpired,
  clearBrowserCaches,
  createJsonApiClient,
  extractFastApiErrorDetail,
  formatBytes,
  isApiRoutingError,
  isAuthentikAuthUrl,
  isAuthentikRedirectResponse,
  isHttpApiError,
  isSessionExpiredError,
  isUnexpectedHtmlResponse,
  registerProductionServiceWorker,
  requestPersistentStorage,
  shouldShowIosInstallBanner,
  unregisterServiceWorkers,
  unregisterStaleServiceWorkers,
} from '../dist/index.js';

function withGlobals(overrides, fn) {
  const saved = new Map();
  for (const [key, value] of Object.entries(overrides)) {
    saved.set(key, Object.getOwnPropertyDescriptor(globalThis, key));
    Object.defineProperty(globalThis, key, {
      value,
      configurable: true,
      writable: true,
    });
  }

  const restore = () => {
    for (const [key, desc] of saved.entries()) {
      if (desc) {
        Object.defineProperty(globalThis, key, desc);
      } else {
        delete globalThis[key];
      }
    }
  };

  try {
    const result = fn();
    if (result && typeof result.then === 'function') {
      return result.finally(restore);
    }
    restore();
    return result;
  } catch (error) {
    restore();
    throw error;
  }
}

function mockResponse({
  status = 200,
  statusText = 'OK',
  contentType = 'application/json',
  url = 'https://app.example.test/api/items',
  redirected = false,
  body = '',
} = {}) {
  return {
    status,
    statusText,
    ok: status >= 200 && status < 300,
    url,
    redirected,
    headers: new Headers(contentType ? { 'content-type': contentType } : {}),
    text: async () => body,
    json: async () => JSON.parse(body),
  };
}

describe('formatBytes', () => {
  it('formats zero, negative, non-finite, B, KB, MB, GB, and custom decimals', () => {
    assert.equal(formatBytes(0), '0 B');
    assert.equal(formatBytes(-512), '0 B');
    assert.equal(formatBytes(Number.NaN), '0 B');
    assert.equal(formatBytes(Number.POSITIVE_INFINITY), '0 B');
    assert.equal(formatBytes(512), '512 B');
    assert.equal(formatBytes(1024), '1.0 KB');
    assert.equal(formatBytes(1536, { decimals: 2 }), '1.50 KB');
    assert.equal(formatBytes(1024 * 1024 * 2.5), '2.5 MB');
    assert.equal(formatBytes(1024 * 1024 * 1024 * 3.25, { decimals: 2 }), '3.25 GB');
  });
});

describe('sessionExpiry & API routing classification', () => {
  it('detects Authentik URLs accurately', () => {
    assert.equal(isAuthentikAuthUrl('https://auth.example.test/outpost.goauthentik.io/start'), true);
    assert.equal(isAuthentikAuthUrl('https://auth.example.test/flows/executor/default/'), true);
    assert.equal(isAuthentikAuthUrl('https://auth.example.test/application/o/authorize/?client=1'), true);
    assert.equal(isAuthentikAuthUrl('https://app.example.test/api/trips'), false);
  });

  it('classifies auth failures, redirects, and SPA HTML fallthroughs distinctly', () => {
    assert.equal(isAuthentikRedirectResponse(mockResponse({ status: 401 })), true);
    assert.equal(isAuthentikRedirectResponse(mockResponse({ status: 403 })), true);
    assert.equal(isAuthentikRedirectResponse(mockResponse({ status: 302 })), true);
    assert.equal(
      isAuthentikRedirectResponse(
        mockResponse({ redirected: true, url: 'https://auth.example.test/application/o/authorize/' })
      ),
      true
    );

    const spaHtml = mockResponse({
      status: 200,
      contentType: 'text/html; charset=utf-8',
      url: 'https://app.example.test/api/missing',
      redirected: false,
    });
    assert.equal(isAuthentikRedirectResponse(spaHtml), false);
    assert.equal(isUnexpectedHtmlResponse(spaHtml), true);

    assert.throws(
      () => assertSessionNotExpired(mockResponse({ status: 401 })),
      (err) => err instanceof SessionExpiredError && isSessionExpiredError(err)
    );
    assert.throws(
      () => assertApiResponse(spaHtml),
      (err) => err instanceof ApiRoutingError && isApiRoutingError(err)
    );
    assert.throws(
      () => assertSessionNotExpired(spaHtml),
      (err) => err instanceof ApiRoutingError && isApiRoutingError(err)
    );
    assert.doesNotThrow(() => assertApiResponse(spaHtml, { checkSpaFallthrough: false }));
  });

  it('allows same-origin redirected JSON responses without false session expiry', async () => {
    await withGlobals(
      { window: { location: { origin: 'https://app.example.test' } } },
      async () => {
        const sameOriginRedirect = mockResponse({
          status: 200,
          contentType: 'application/json',
          url: 'https://app.example.test/api/items/',
          redirected: true,
        });
        assert.equal(isAuthentikRedirectResponse(sameOriginRedirect), false);
        assert.doesNotThrow(() => assertApiResponse(sameOriginRedirect));

        const crossOriginRedirect = mockResponse({
          status: 200,
          contentType: 'application/json',
          url: 'https://sso.other.test/login',
          redirected: true,
        });
        assert.equal(isAuthentikRedirectResponse(crossOriginRedirect), true);
      }
    );
  });
});

describe('extractFastApiErrorDetail', () => {
  it('handles string detail, Pydantic 422 arrays, message, error, plain text, and fallback', () => {
    assert.equal(extractFastApiErrorDetail({ detail: 'Trip not found' }), 'Trip not found');
    assert.equal(
      extractFastApiErrorDetail({
        detail: [
          { loc: ['body', 'title'], msg: 'Field required' },
          { loc: ['query', 'page'], msg: 'Input should be >= 1' },
        ],
      }),
      'body.title: Field required; query.page: Input should be >= 1'
    );
    assert.equal(extractFastApiErrorDetail({ message: 'Forbidden action' }), 'Forbidden action');
    assert.equal(extractFastApiErrorDetail({ error: 'Upstream timeout' }), 'Upstream timeout');
    assert.equal(extractFastApiErrorDetail('  Plain failure  '), 'Plain failure');
    assert.equal(extractFastApiErrorDetail({}, 'Default error'), 'Default error');
    assert.equal(extractFastApiErrorDetail(null, 'Fallback msg'), 'Fallback msg');
  });
});

describe('createJsonApiClient', () => {
  it('handles GET JSON, POST JSON, FormData without JSON Content-Type, and 204', async () => {
    const calls = [];
    await withGlobals(
      {
        fetch: async (url, init) => {
          calls.push({ url, init });
          if (init.method === 'DELETE') {
            return mockResponse({ status: 204, contentType: '', body: '' });
          }
          return mockResponse({
            status: 200,
            body: JSON.stringify({ ok: true, url }),
          });
        },
      },
      async () => {
        const client = createJsonApiClient({ baseUrl: 'https://app.example.test/api/' });

        const got = await client.get('/items');
        assert.deepEqual(got, { ok: true, url: 'https://app.example.test/api/items' });
        assert.equal(calls[0].init.cache, 'no-store');

        await client.post('/items', { name: 'Alpha' });
        assert.equal(calls[1].init.headers.get('Content-Type'), 'application/json');
        assert.equal(calls[1].init.body, JSON.stringify({ name: 'Alpha' }));

        const formData = new FormData();
        formData.append('file', 'abc');
        await client.post('/upload', formData);
        assert.equal(calls[2].init.headers.get('Content-Type'), null);
        assert.equal(calls[2].init.body, formData);

        const deleted = await client.delete('/items/1');
        assert.equal(deleted, undefined);
      }
    );
  });

  it('throws HttpApiError, SessionExpiredError, and ApiRoutingError appropriately', async () => {
    await withGlobals(
      {
        fetch: async (url) => {
          if (url === '/api/422') {
            return mockResponse({
              status: 422,
              statusText: 'Unprocessable Entity',
              body: JSON.stringify({
                detail: [{ loc: ['body', 'name'], msg: 'Too short' }],
              }),
            });
          }
          if (url === '/api/401') {
            return mockResponse({ status: 401, contentType: 'text/html', body: 'login' });
          }
          return mockResponse({ status: 200, contentType: 'text/html', body: '<html>spa</html>' });
        },
      },
      async () => {
        const client = createJsonApiClient();

        await assert.rejects(
          () => client.get('/api/422'),
          (err) =>
            err instanceof HttpApiError &&
            isHttpApiError(err) &&
            err.status === 422 &&
            err.detail === 'body.name: Too short'
        );

        await assert.rejects(
          () => client.get('/api/401'),
          (err) => err instanceof SessionExpiredError && isSessionExpiredError(err)
        );

        await assert.rejects(
          () => client.get('/api/spa'),
          (err) => err instanceof ApiRoutingError && isApiRoutingError(err)
        );
      }
    );
  });
});

describe('cacheReset & serviceWorker utilities', () => {
  it('preserves matching prefixes in clearBrowserCaches', async () => {
    const deleted = [];
    await withGlobals(
      {
        window: {
          caches: {
            keys: async () => ['tiles-nz-v1', 'tiles-au-v1', 'app-shell-v1', 'runtime-v2'],
            delete: async (key) => {
              deleted.push(key);
              return true;
            },
          },
        },
      },
      async () => {
        const count = await clearBrowserCaches({ preservePrefixes: ['tiles-'] });
        assert.equal(count, 2);
        assert.deepEqual(deleted, ['app-shell-v1', 'runtime-v2']);
      }
    );
  });

  it('reports rejected unregisters and skips cache wipe when clearCaches is false', async () => {
    const deletedCaches = [];
    const errors = [];
    const boom = new Error('unregister failed');

    await withGlobals(
      {
        window: {
          caches: {
            keys: async () => ['tiles-v1'],
            delete: async (key) => {
              deletedCaches.push(key);
              return true;
            },
          },
        },
        navigator: {
          serviceWorker: {
            getRegistrations: async () => [
              { unregister: async () => true },
              { unregister: async () => Promise.reject(boom) },
            ],
          },
        },
      },
      async () => {
        const countA = await unregisterServiceWorkers({
          clearCaches: false,
          onError: (err) => errors.push(err),
        });
        assert.equal(countA, 1);
        assert.deepEqual(errors, [boom]);
        assert.deepEqual(deletedCaches, []);

        const countB = await unregisterStaleServiceWorkers((err) => errors.push(err));
        assert.equal(countB, 1);
        assert.equal(errors.length, 2);
        assert.deepEqual(deletedCaches, []);
      }
    );
  });

  it('registers production service worker on load and cleans up listener', async () => {
    const listeners = new Map();
    const registeredUrls = [];
    const events = [];

    await withGlobals(
      {
        window: {
          addEventListener: (event, cb) => listeners.set(event, cb),
          removeEventListener: (event, cb) => {
            if (listeners.get(event) === cb) listeners.delete(event);
          },
        },
        document: { readyState: 'loading' },
        navigator: {
          serviceWorker: {
            register: async (url) => {
              registeredUrls.push(url);
              return { scope: '/' };
            },
          },
        },
      },
      async () => {
        const noop = registerProductionServiceWorker({ isProd: false, swUrl: '/sw.js' });
        noop();
        assert.equal(listeners.size, 0);

        const cleanup = registerProductionServiceWorker({
          isProd: true,
          swUrl: '/custom-sw.js',
          onRegistered: (reg) => events.push(reg.scope),
        });
        assert.equal(listeners.has('load'), true);
        cleanup();
        assert.equal(listeners.has('load'), false);

        registerProductionServiceWorker({
          isProd: true,
          swUrl: '/sw.js',
          onRegistered: (reg) => events.push(reg.scope),
        });
        const onLoad = listeners.get('load');
        onLoad();
        await new Promise((resolve) => setTimeout(resolve, 0));
        assert.deepEqual(registeredUrls, ['/sw.js']);
        assert.deepEqual(events, ['/']);
      }
    );
  });
});

describe('requestPersistentStorage', () => {
  it('handles unavailable, already persisted, persist true/false, and errors', async () => {
    await withGlobals({ navigator: {} }, async () => {
      assert.equal(await requestPersistentStorage(), false);
    });

    await withGlobals(
      {
        navigator: {
          storage: {
            persisted: async () => true,
            persist: async () => {
              throw new Error('should not be called');
            },
          },
        },
      },
      async () => {
        assert.equal(await requestPersistentStorage(), true);
      }
    );

    await withGlobals(
      {
        navigator: {
          storage: {
            persisted: async () => false,
            persist: async () => true,
          },
        },
      },
      async () => {
        assert.equal(await requestPersistentStorage(), true);
      }
    );

    await withGlobals(
      {
        navigator: {
          storage: {
            persisted: async () => false,
            persist: async () => false,
          },
        },
      },
      async () => {
        assert.equal(await requestPersistentStorage(), false);
      }
    );

    await withGlobals(
      {
        navigator: {
          storage: {
            persisted: async () => {
              throw new Error('denied');
            },
            persist: async () => true,
          },
        },
      },
      async () => {
        assert.equal(await requestPersistentStorage(), false);
      }
    );
  });
});

describe('shouldShowIosInstallBanner', () => {
  const iosSafariUa =
    'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1';
  const desktopChromeUa =
    'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Safari/537.36';

  it('shows only for non-standalone, non-dismissed iOS WebKit browsers', () => {
    assert.equal(shouldShowIosInstallBanner(iosSafariUa, false, false), true);
    assert.equal(shouldShowIosInstallBanner(iosSafariUa, true, false), false);
    assert.equal(shouldShowIosInstallBanner(iosSafariUa, false, true), false);
    assert.equal(shouldShowIosInstallBanner(desktopChromeUa, false, false), false);
  });
});
