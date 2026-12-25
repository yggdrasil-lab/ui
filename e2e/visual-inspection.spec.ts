import { test, expect, devices, type Locator, type Page } from '@playwright/test';

const IOS_INSTALL_STORIES = [
  {
    id: 'patterns-iosinstallbanner--default',
    file: '24-ios-install-banner-default.png',
    title: 'Install Yggdrasil on iPhone or iPad',
  },
  {
    id: 'patterns-iosinstallbanner--odysseus-copy',
    file: '25-ios-install-banner-odysseus.png',
    title: 'Install Odysseus on iPhone or iPad',
  },
  {
    id: 'patterns-iosinstallbanner--kratos-copy',
    file: '26-ios-install-banner-kratos.png',
    title: 'Keep Kratos ready at the gym',
  },
] as const;

const IOS_INSTALL_PERSIST_KEY = 'storybook:ios-install-persist';

const captureAppShell = async (page: Page, platform: string): Promise<void> => {
  await page.goto('/iframe.html?id=shells-appshell--default&viewMode=story');
  await expect(page.locator('header h1')).toBeVisible();
  await page.waitForTimeout(300);
  await page.screenshot({ path: `screenshots/${platform}/01-app-shell.png` });
};

const captureIosInstallStories = async (page: Page, platform: string): Promise<void> => {
  for (const story of IOS_INSTALL_STORIES) {
    await page.goto(`/iframe.html?id=${story.id}&viewMode=story`);
    await expect(page.getByText(story.title)).toBeVisible();
    await page.screenshot({ path: `screenshots/${platform}/${story.file}` });
  }
};

const assertIosInstallDismiss = async (page: Page): Promise<void> => {
  await page.goto('/iframe.html?id=patterns-iosinstallbanner--default&viewMode=story');
  const banner = page.getByText('Install Yggdrasil on iPhone or iPad');
  await expect(banner).toBeVisible();
  await page.getByRole('button', { name: 'Dismiss' }).click();
  await expect(banner).toBeHidden();
};

const assertIosInstallPersistence = async (page: Page, platform: string): Promise<void> => {
  await page.goto('/iframe.html?id=patterns-iosinstallbanner--persistence-demo&viewMode=story');
  const banner = page.getByText('Install Yggdrasil on iPhone or iPad');

  if (platform !== 'ios') {
    await expect(banner).toBeHidden();
    return;
  }

  await expect(banner).toBeVisible();
  await page.getByRole('button', { name: 'Dismiss' }).click();
  await expect(banner).toBeHidden();
  await expect
    .poll(() =>
      page.evaluate((key) => window.localStorage.getItem(key), IOS_INSTALL_PERSIST_KEY)
    )
    .toBe('true');

  await page.reload();
  await expect(banner).toBeHidden();
};

const readThemeTokens = async (locator: Locator) =>
  locator.evaluate((el) => {
    const styles = getComputedStyle(el);
    return {
      bg: styles.getPropertyValue('--ui-bg').trim(),
      accent: styles.getPropertyValue('--ui-accent').trim(),
      radiusCard: styles.getPropertyValue('--ui-radius-card').trim(),
    };
  });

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
];

for (const { name: platform, options } of PLATFORMS) {
  test.describe(`UI Component Library Visual Inspection - ${platform.toUpperCase()}`, () => {
    test.use({
      ...options,
    });

    test(`captures standardized UI design tokens and components on ${platform}`, async ({ page }) => {
      // 1. App Shell & Bottom Navigation
      await page.goto('/iframe.html?id=shells-appshell--default&viewMode=story');
      await expect(page.locator('header h1')).toBeVisible();
      await page.waitForTimeout(300);
      await page.screenshot({
        path: `screenshots/${platform}/01-app-shell.png`,
      });

      // 2. Tactile Numeric Keypad
      await page.goto('/iframe.html?id=primitives-tactilekeypad--currency-logger&viewMode=story');
      await expect(page.locator('text=Expense Amount')).toBeVisible();
      const num5 = page.getByRole('button', { name: '5', exact: true });
      if (await num5.isVisible()) {
        await num5.click();
      }
      await page.waitForTimeout(200);
      await page.screenshot({
        path: `screenshots/${platform}/02-tactile-keypad.png`,
      });

      // 3. Stat Cards & Financial Tiers
      await page.goto('/iframe.html?id=patterns-statcard--cash-floor&viewMode=story');
      await expect(page.locator('text=Cash Floor')).toBeVisible();
      await page.waitForTimeout(200);
      await page.screenshot({
        path: `screenshots/${platform}/03-stat-cards.png`,
      });

      // 4. Interactive Modal Dialog
      await page.goto('/iframe.html?id=primitives-modal--interactive-modal&viewMode=story');
      const openBtn = page.getByRole('button', { name: /Open Quick Log Modal/i });
      await expect(openBtn).toBeVisible();
      await openBtn.click();
      await expect(page.getByRole('heading', { name: 'Quick Log Amount' })).toBeVisible();
      await page.waitForTimeout(300);
      await page.screenshot({
        path: `screenshots/${platform}/04-interactive-modal.png`,
      });

      // 5. Metric Hero Display
      await page.goto('/iframe.html?id=patterns-metrichero--freedom-clock-hero&viewMode=story');
      await expect(page.locator('text=Financial Freedom Clock')).toBeVisible();
      await page.waitForTimeout(200);
      await page.screenshot({
        path: `screenshots/${platform}/05-metric-hero.png`,
      });

      // 6. Midas Shared Primitives (BudgetProgressRow with custom transactionCountLabel)
      await page.goto('/iframe.html?id=patterns-budgetprogressrow--spending-guardrails-showcase&viewMode=story');
      await expect(page.locator('text=4 txns (47%)')).toBeVisible();
      await expect(page.locator('text=2 + 2 fixed (1%)')).toBeVisible();
      await page.waitForTimeout(200);
      await page.screenshot({
        path: `screenshots/${platform}/16-budget-progress-row.png`,
      });
    });

    test(`verifies v0.8.0 Midas extraction components and controlled CollapsibleSection on ${platform}`, async ({
      page,
    }) => {
      // 7. FilterChipBar
      await page.goto('/iframe.html?id=primitives-filterchipbar--status-filters&viewMode=story');
      const groceriesBtn = page.getByRole('button', { name: 'Groceries' });
      await expect(groceriesBtn).toBeVisible();
      await groceriesBtn.click();
      await expect(groceriesBtn).toHaveAttribute('aria-pressed', 'true');
      await groceriesBtn.click();
      await expect(groceriesBtn).toHaveAttribute('aria-pressed', 'false');
      await page.screenshot({ path: `screenshots/${platform}/17-filter-chip-bar.png` });

      // 8. ActionTile
      await page.goto('/iframe.html?id=patterns-actiontile--tools-grid&viewMode=story');
      await expect(page.getByTestId('tile-receipts')).toBeVisible();
      await expect(page.getByTestId('tile-categories')).toBeDisabled();
      await page.screenshot({ path: `screenshots/${platform}/18-action-tile.png` });

      // 9. DeltaBadge
      await page.goto('/iframe.html?id=patterns-deltabadge--showcase&viewMode=story');
      await expect(page.getByText('+$12.50')).toBeVisible();
      await expect(page.getByText('-$4.25')).toBeVisible();
      await page.screenshot({ path: `screenshots/${platform}/19-delta-badge.png` });

      // 10. InlineNotesEditor
      await page.goto('/iframe.html?id=patterns-inlinenoteseditor--populated-and-empty&viewMode=story');
      await expect(page.getByText('Notes & Observations')).toBeVisible();
      await page.getByRole('button', { name: 'Edit' }).first().click();
      await expect(page.getByRole('button', { name: 'Save Note' })).toBeVisible();
      await page.screenshot({ path: `screenshots/${platform}/20-inline-notes-editor.png` });

      // 11. LoadMoreFooter
      await page.goto('/iframe.html?id=patterns-loadmorefooter--interactive-pagination&viewMode=story');
      await expect(page.getByText('Showing 25 of 64', { exact: true })).toBeVisible();
      await page.getByTestId('demo-load-more-btn').click();
      await expect(page.getByText('Showing 50 of 64', { exact: true })).toBeVisible();
      await page.screenshot({ path: `screenshots/${platform}/21-load-more-footer.png` });

      // 12. Controlled CollapsibleSection with headerActions
      await page.goto('/iframe.html?id=patterns-collapsiblesection--controlled-with-header-actions&viewMode=story');
      await expect(page.getByText('State: Open')).toBeVisible();
      await page.getByRole('button', { name: 'Delete receipt' }).click();
      await expect(page.getByText('Action clicks: 1')).toBeVisible();
      await expect(page.getByText('State: Open')).toBeVisible();
      await page.getByTestId('controlled-section-toggle').click();
      await expect(page.getByText('State: Closed')).toBeVisible();
      await page.screenshot({ path: `screenshots/${platform}/22-controlled-collapsible-section.png` });

      // 13. Multi-App Theme Showcase & CSS Token Verification
      await page.goto('/iframe.html?id=theme-themeshowcase--all-app-themes&viewMode=story');
      const midasPanel = page.locator('[data-theme="midas"]');
      const kratosPanel = page.locator('[data-theme="kratos"]');
      const kairosPanel = page.locator('[data-theme="kairos"]');
      const odysseusPanel = page.locator('[data-theme="odysseus"]');
      await expect(midasPanel).toBeVisible();
      await expect(kratosPanel).toBeVisible();
      await expect(kairosPanel).toBeVisible();
      await expect(odysseusPanel).toBeVisible();

      const midasTokens = await readThemeTokens(midasPanel);
      const kratosTokens = await readThemeTokens(kratosPanel);
      const kairosTokens = await readThemeTokens(kairosPanel);
      const odysseusTokens = await readThemeTokens(odysseusPanel);

      expect(midasTokens).toEqual({ bg: '11 10 8', accent: '212 160 56', radiusCard: '10px' });
      expect(kratosTokens).toEqual({ bg: '9 9 11', accent: '244 63 94', radiusCard: '4px' });
      expect(kairosTokens).toEqual({ bg: '17 15 22', accent: '196 181 253', radiusCard: '22px' });
      expect(odysseusTokens).toEqual({ bg: '10 17 26', accent: '56 189 248', radiusCard: '14px' });
      expect(new Set([midasTokens.bg, kratosTokens.bg, kairosTokens.bg, odysseusTokens.bg]).size).toBe(4);
      expect(new Set([midasTokens.accent, kratosTokens.accent, kairosTokens.accent, odysseusTokens.accent]).size).toBe(4);
      expect(new Set([midasTokens.radiusCard, kratosTokens.radiusCard, kairosTokens.radiusCard, odysseusTokens.radiusCard]).size).toBe(4);

      await page.screenshot({ path: `screenshots/${platform}/23-theme-showcase.png`, fullPage: true });
    });

    test(`captures IosInstallBanner stories and verifies dismiss behavior on ${platform}`, async ({
      page,
    }) => {
      await captureIosInstallStories(page, platform);
      await assertIosInstallDismiss(page);
      await assertIosInstallPersistence(page, platform);
    });
  });
}

test.describe('UI Component Library Visual Inspection - DESKTOP (1280x800)', () => {
  test.use({ viewport: { width: 1280, height: 800 } });

  test('captures AppShell and IosInstallBanner stories at 1280x800', async ({ page }) => {
    await captureAppShell(page, 'desktop');
    await captureIosInstallStories(page, 'desktop');
    await assertIosInstallDismiss(page);
  });
});
