import { test, expect, devices, type APIRequestContext, type Page } from '@playwright/test';

interface StorybookEntry {
  id: string;
  title: string;
  name: string;
  type: string;
}

interface StorybookIndex {
  entries?: Record<string, StorybookEntry>;
}

type OverflowSide = 'left' | 'right' | 'document';

interface OverflowViolation {
  storyId: string;
  cardSelector: string;
  childSelector: string;
  childText: string;
  cardRight: number;
  childRight: number;
  overflowPx: number;
  side: OverflowSide;
}

interface CardAuditResult {
  auditedCards: number;
  violations: OverflowViolation[];
}

const PLATFORMS = [
  {
    name: 'ios',
    options: {
      viewport: devices['iPhone 14'].viewport,
      userAgent: devices['iPhone 14'].userAgent,
      deviceScaleFactor: devices['iPhone 14'].deviceScaleFactor,
      isMobile: devices['iPhone 14'].isMobile,
      hasTouch: devices['iPhone 14'].hasTouch,
    },
  },
  {
    name: 'android',
    options: {
      viewport: devices['Pixel 7'].viewport,
      userAgent: devices['Pixel 7'].userAgent,
      deviceScaleFactor: devices['Pixel 7'].deviceScaleFactor,
      isMobile: devices['Pixel 7'].isMobile,
      hasTouch: devices['Pixel 7'].hasTouch,
    },
  },
] as const;

const discoverStories = async (request: APIRequestContext): Promise<StorybookEntry[]> => {
  const res = await request.get('/index.json');
  expect(res.ok(), `Expected Storybook /index.json to return HTTP 200, got ${res.status()}`).toBe(true);
  const index = (await res.json()) as StorybookIndex;
  const stories = Object.values(index.entries ?? {}).filter(
    (entry) => entry.type === 'story' && Boolean(entry.id),
  );
  expect(stories.length, 'Expected at least one Storybook story in /index.json').toBeGreaterThan(0);
  return stories;
};

const openStory = async (page: Page, storyId: string): Promise<void> => {
  await page.goto(`/iframe.html?id=${encodeURIComponent(storyId)}&viewMode=story`, {
    waitUntil: 'domcontentloaded',
  });
  await page.waitForFunction(
    () => {
      const root = document.querySelector('#storybook-root');
      return Boolean(root && root.innerHTML.trim().length > 0);
    },
    undefined,
    { timeout: 10_000 },
  );
  await page.evaluate(
    () =>
      document.fonts.ready.then(
        () =>
          new Promise<void>((resolve) => {
            requestAnimationFrame(() => requestAnimationFrame(() => resolve()));
          }),
      ),
  );
};

const measureDocumentOverflow = async (
  page: Page,
  storyId: string,
): Promise<OverflowViolation | null> =>
  page.evaluate((id): OverflowViolation | null => {
    const docEl = document.documentElement;
    if (docEl.scrollWidth <= docEl.clientWidth + 1) {
      return null;
    }
    return {
      storyId: id,
      cardSelector: 'document.documentElement',
      childSelector: 'document.documentElement',
      childText: '',
      cardRight: Math.round(docEl.clientWidth * 10) / 10,
      childRight: Math.round(docEl.scrollWidth * 10) / 10,
      overflowPx: Math.round((docEl.scrollWidth - docEl.clientWidth) * 10) / 10,
      side: 'document',
    };
  }, storyId);

const measureCardContainerOverflow = async (page: Page, storyId: string): Promise<CardAuditResult> =>
  page.evaluate((id): CardAuditResult => {
    const CARD_SELECTOR =
      '.rounded-ui-card, .glass-panel, .modal-card, [class*="bg-card"][class*="border"]';
    const round1 = (n: number): number => Math.round(n * 10) / 10;

    const describeEl = (el: Element): string => {
      const idAttr = el.id ? `#${el.id}` : '';
      const cls = (el.getAttribute('class') ?? '')
        .trim().split(/\s+/).filter(Boolean).slice(0, 3).map((c) => `.${c}`).join('');
      return `${el.tagName.toLowerCase()}${idAttr}${cls}`;
    };

    const isHiddenElement = (style: CSSStyleDeclaration, rect: DOMRect): boolean => {
      if (rect.width <= 0 || rect.height <= 0) return true;
      if (style.display === 'none' || style.visibility === 'hidden' || style.opacity === '0') return true;
      const clip = style.clip.replace(/\s+/g, '');
      return clip === 'rect(0px,0px,0px,0px)' || style.clipPath === 'inset(50%)';
    };

    const isExcludedDescendant = (el: Element, card: Element): boolean => {
      for (let cur: Element | null = el; cur; cur = cur.parentElement) {
        const s = getComputedStyle(cur);
        const scrollable = s.overflowX === 'auto' || s.overflowX === 'scroll';
        const positioned = cur !== card && (s.position === 'fixed' || s.position === 'absolute');
        const concealed = cur !== card && (s.opacity === '0' || s.clip.replace(/\s+/g, '') === 'rect(0px,0px,0px,0px)' || s.clipPath === 'inset(50%)');
        const semanticSkip = cur.getAttribute('aria-hidden') === 'true' || cur.getAttribute('role') === 'progressbar';
        if (scrollable || positioned || concealed || semanticSkip) return true;
        if (cur === card) break;
      }
      return false;
    };

    let auditedCards = 0;
    const violations: OverflowViolation[] = [];
    for (const card of Array.from(document.querySelectorAll(CARD_SELECTOR))) {
      const cardRect = card.getBoundingClientRect();
      if (isHiddenElement(getComputedStyle(card), cardRect)) continue;
      auditedCards += 1;
      const cardSel = describeEl(card);

      for (const child of Array.from(card.querySelectorAll('*'))) {
        const childRect = child.getBoundingClientRect();
        if (isHiddenElement(getComputedStyle(child), childRect) || isExcludedDescendant(child, card)) continue;
        const rightOver = childRect.right - cardRect.right;
        const leftOver = cardRect.left - childRect.left;
        if (rightOver <= 1.5 && leftOver <= 1.5) continue;

        const base = {
          storyId: id,
          cardSelector: cardSel,
          childSelector: describeEl(child),
          childText: (child.textContent ?? '').replace(/\s+/g, ' ').trim().slice(0, 80),
          cardRight: round1(cardRect.right),
          childRight: round1(childRect.right),
        };
        if (rightOver > 1.5) violations.push({ ...base, overflowPx: round1(rightOver), side: 'right' });
        if (leftOver > 1.5) violations.push({ ...base, overflowPx: round1(leftOver), side: 'left' });
      }
    }
    return { auditedCards, violations };
  }, storyId);

const formatViolations = (violations: OverflowViolation[]): string =>
  violations
    .map(
      (v) =>
        `[${v.storyId}] ${v.side} overflow by ${v.overflowPx}px: ${v.childSelector} ("${v.childText}") in ${v.cardSelector} (cardRight=${v.cardRight}, childRight=${v.childRight})`,
    )
    .join('\n');

for (const { name: platform, options } of PLATFORMS) {
  test.describe(`Storybook Container Overflow Audit - ${platform.toUpperCase()}`, () => {
    test.use({
      ...options,
    });

    test(`has zero document or card container overflow across all stories on ${platform}`, async ({
      page,
      request,
    }) => {
      test.setTimeout(120_000);
      const stories = await discoverStories(request);
      let auditedCardCount = 0;
      const violations: OverflowViolation[] = [];

      for (const story of stories) {
        await openStory(page, story.id);
        const docViolation = await measureDocumentOverflow(page, story.id);
        if (docViolation) {
          violations.push(docViolation);
        }
        const cardAudit = await measureCardContainerOverflow(page, story.id);
        auditedCardCount += cardAudit.auditedCards;
        violations.push(...cardAudit.violations);
      }

      expect(
        auditedCardCount,
        `Expected at least one visible card container across ${stories.length} stories on ${platform}`,
      ).toBeGreaterThan(0);
      expect(violations, formatViolations(violations)).toEqual([]);
    });
  });
}
