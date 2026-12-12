const { test, expect } = require('@playwright/test');

// spectra-scenario: static-product-intro / Open the public deployment
test('public-deployment-loads-assets-and-interactions-without-login', async ({ page }) => {
  const failures = [];
  const assets = new Map();
  page.on('pageerror', (error) => failures.push(error.message));
  page.on('response', (response) => {
    if (response.status() >= 400) failures.push(`${response.status()} ${response.url()}`);
    const filename = new URL(response.url()).pathname.split('/').pop();
    if (filename === 'styles.css' || filename === 'script.js') assets.set(filename, response.ok());
  });

  const response = await page.goto('/');
  expect(response.ok()).toBe(true);
  await expect(page.locator('[data-order-card]:visible [data-order-code]')).toHaveText([
    'DEMO-001', 'DEMO-002', 'DEMO-003', 'DEMO-004',
  ]);
  await page.getByRole('button', { name: '製作中', exact: true }).click();
  await expect(page.locator('[data-order-card]:visible [data-order-code]')).toHaveText(['DEMO-002']);
  const first = page.locator('#faq details').first();
  await first.locator('summary').click();
  await expect(first.locator('.faq-answer')).toBeVisible();
  expect(assets.get('styles.css')).toBe(true);
  expect(assets.get('script.js')).toBe(true);
  expect(failures).toEqual([]);
});
