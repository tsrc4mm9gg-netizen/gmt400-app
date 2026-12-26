const { test, expect } = require('@playwright/test');
const BASE = process.env.UX_BASE || 'http://127.0.0.1:3100';

test('PR5 obrazy: brak zepsutych obrazków i og:image na kluczowych trasach', async ({ page }) => {
  for (const path of ['/', '/poradniki', '/poradniki/zaplon', '/kody-obd/p0300', '/vin', '/narzedzia/rpo']) {
    await page.goto(BASE + path);
    const broken = await page.evaluate(() => [...document.images].filter(i => i.complete && i.naturalWidth === 0).map(i => i.src));
    expect(broken, path).toEqual([]);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow, path).toBeLessThanOrEqual(1);
  }
  await page.goto(BASE + '/poradniki/zaplon');
  const og = await page.locator('meta[property="og:image"]').getAttribute('content');
  expect(og).toBeTruthy();
  expect(og).toContain('opengraph-image');
});
