const { test, expect } = require('@playwright/test');

const samples = ['DEMO-001', 'DEMO-002', 'DEMO-003', 'DEMO-004'];
const statuses = [
  ['pending', '待製作', 'DEMO-001'],
  ['making', '製作中', 'DEMO-002'],
  ['completed', '已完成', 'DEMO-003'],
  ['delivered', '已交付', 'DEMO-004'],
];

const visibleCards = (page) => page.locator('[data-order-card]:visible');
const visibleCodes = (page) => visibleCards(page).locator('[data-order-code]');

async function tabTo(page, target) {
  for (let step = 0; step < 35; step += 1) {
    await page.keyboard.press('Tab');
    if (await target.evaluate((element) => element === document.activeElement)) return;
  }
  throw new Error('The target control cannot be reached using Tab.');
}

test.beforeEach(async ({ page }) => {
  await page.goto('/');
});

// spectra-scenario: static-product-intro / Navigate to the order demonstration
test('intro-content-and-anchor', async ({ page }) => {
  await page.getByRole('link', { name: '查看操作示範', exact: true }).first().click();
  await expect(page).toHaveURL(/#order-demo$/);
  await expect(page.locator('#order-demo')).toBeInViewport();
});

// spectra-scenario: static-product-intro / Inspect the initial sample data
test('orders-initial-and-reload', async ({ page }) => {
  await expect(visibleCodes(page)).toHaveText(samples);
  await expect(page.getByRole('button', { name: '全部', exact: true })).toHaveAttribute('aria-pressed', 'true');
  await page.reload();
  await expect(visibleCodes(page)).toHaveText(samples);
  await expect(page.getByRole('button', { name: '全部', exact: true })).toHaveAttribute('aria-pressed', 'true');
});

for (const [status, label, code] of statuses) {
  // spectra-scenario: static-product-intro / Switch between status filters
  // spectra-scenario: static-product-intro / Switch between status filters / Fixed filtering outcomes
  test(`orders-filter-each-status [${status}]`, async ({ page }) => {
    const button = page.getByRole('button', { name: label, exact: true });
    await button.click();
    await expect(visibleCodes(page)).toHaveText([code]);
    await expect(button).toHaveAttribute('aria-pressed', 'true');
    await expect(page.locator('[data-filter][aria-pressed="true"]')).toHaveCount(1);
    await expect(page.locator('[data-order-card][hidden]')).toHaveCount(3);
    await page.reload();
    await expect(visibleCodes(page)).toHaveText(samples);
    await expect(page.getByRole('button', { name: '全部', exact: true })).toHaveAttribute('aria-pressed', 'true');
  });
}

// spectra-scenario: static-product-intro / Restore all orders after filtering
// spectra-scenario: static-product-intro / Switch between status filters / Fixed filtering outcomes
test('orders-restore-all', async ({ page }) => {
  const original = await page.locator('[data-order-card]').allTextContents();
  await page.getByRole('button', { name: '待製作', exact: true }).click();
  await expect(visibleCodes(page)).toHaveText(['DEMO-001']);
  await page.getByRole('button', { name: '製作中', exact: true }).click();
  await expect(visibleCodes(page)).toHaveText(['DEMO-002']);
  await page.getByRole('button', { name: '全部', exact: true }).click();
  await expect(visibleCodes(page)).toHaveText(samples);
  expect(await page.locator('[data-order-card]').allTextContents()).toEqual(original);
});

// spectra-scenario: static-product-intro / Toggle an answer with a pointer
// spectra-scenario: static-product-intro / Keep multiple answers expanded
test('faq-pointer-and-independent', async ({ page }) => {
  const items = page.locator('#faq details');
  const first = items.nth(0);
  const second = items.nth(1);
  await expect(page.locator('#faq details[open]')).toHaveCount(0);
  await first.locator('summary').click();
  await expect(first).toHaveAttribute('open', '');
  await expect(first.locator('.faq-answer')).toBeVisible();
  await second.locator('summary').click();
  await expect(page.locator('#faq details[open]')).toHaveCount(2);
  await first.locator('summary').click();
  await expect(first).not.toHaveAttribute('open', '');
  await expect(first.locator('.faq-answer')).not.toBeVisible();
  await expect(second).toHaveAttribute('open', '');
});

for (const key of ['Enter', 'Space']) {
  // spectra-scenario: static-product-intro / Filter using the keyboard
  // spectra-scenario: static-product-intro / Toggle a FAQ using the keyboard
  test(`keyboard-filter-and-faq [${key}]`, async ({ page }) => {
    const filter = page.getByRole('button', { name: '待製作', exact: true });
    await tabTo(page, filter);
    await expect(filter).toBeFocused();
    await page.keyboard.press(key);
    await expect(visibleCodes(page)).toHaveText(['DEMO-001']);
    const summary = page.locator('#faq summary').first();
    await tabTo(page, summary);
    await expect(summary).toBeFocused();
    await page.keyboard.press(key);
    await expect(page.locator('#faq details').first()).toHaveAttribute('open', '');
    await page.keyboard.press(key);
    await expect(page.locator('#faq details').first()).not.toHaveAttribute('open', '');
  });
}

for (const width of [375, 1280]) {
  // spectra-scenario: static-product-intro / Use the complete page on mobile and desktop
  test(`responsive-content-and-controls [${width}]`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    const checkOverflow = async () => {
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
      expect(overflow).toBe(false);
    };
    await checkOverflow();
    await page.getByRole('button', { name: '已交付', exact: true }).click();
    await expect(visibleCodes(page)).toHaveText(['DEMO-004']);
    const detail = page.locator('#faq details').last();
    await detail.locator('summary').click();
    await expect(detail.locator('.faq-answer')).toBeVisible();
    await checkOverflow();
  });
}

test('invalid-filter-preserves-current-state', async ({ page }) => {
  const making = page.getByRole('button', { name: '製作中', exact: true });
  await making.click();
  const invalid = page.getByRole('button', { name: '待製作', exact: true });
  await invalid.evaluate((button) => { button.dataset.filter = 'unknown'; });
  await invalid.click();
  await expect(visibleCodes(page)).toHaveText(['DEMO-002']);
  await expect(making).toHaveAttribute('aria-pressed', 'true');
});

// spectra-scenario: static-product-intro / Inspect the initial sample data
// spectra-scenario: static-product-intro / Toggle an answer with a pointer
test('no-javascript-keeps-content-and-native-faq', async ({ browser, baseURL }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  try {
    await page.goto(baseURL);
    await expect(visibleCodes(page)).toHaveText(samples);
    const first = page.locator('#faq details').first();
    await first.locator('summary').click();
    await expect(first.locator('.faq-answer')).toBeVisible();
  } finally {
    await context.close();
  }
});

test('local-assets-and-interactions-have-no-runtime-or-network-errors', async ({ page, baseURL }) => {
  const failures = [];
  const external = [];
  page.on('pageerror', (error) => failures.push(error.message));
  page.on('console', (message) => { if (message.type() === 'error') failures.push(message.text()); });
  page.on('response', (response) => { if (response.status() >= 400) failures.push(`${response.status()} ${response.url()}`); });
  page.on('request', (request) => { if (!request.url().startsWith(baseURL)) external.push(request.url()); });
  await page.reload();
  await page.getByRole('button', { name: '待製作', exact: true }).click();
  await page.locator('#faq summary').first().click();
  expect(failures).toEqual([]);
  expect(external).toEqual([]);
});

// spectra-scenario: static-product-intro / Inspect the upload directory
test('upload-directory-contains-only-public-assets', async () => {
  const { readdir } = require('node:fs/promises');
  const { resolve } = require('node:path');
  const entries = await readdir(resolve(__dirname, '../deploy'), { withFileTypes: true });
  expect(entries.map((entry) => entry.name).sort()).toEqual(['index.html', 'script.js', 'styles.css']);
  expect(entries.every((entry) => entry.isFile())).toBe(true);
});
