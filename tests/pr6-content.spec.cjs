const { test, expect } = require('@playwright/test');
const BASE = process.env.UX_BASE || 'http://127.0.0.1:3100';

test('PR6 szablony treści: brak białych wstawek paper i overflow na kluczowych trasach', async ({ page }) => {
  for (const path of ['/poradniki/zaplon', '/modele', '/silniki', '/skrzynie', '/diy', '/baza']) {
    await page.goto(BASE + path);
    await expect(page.locator('.premium-paper'), path).toHaveCount(0);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow, path).toBeLessThanOrEqual(1);
  }
  await page.goto(BASE + '/poradniki/zaplon');
  const tree = page.getByTestId('guide-tree');
  await expect(tree).toBeVisible();
  const radius = await tree.evaluate(el => parseFloat(getComputedStyle(el).borderTopLeftRadius));
  expect(radius).toBeLessThanOrEqual(12);
});
