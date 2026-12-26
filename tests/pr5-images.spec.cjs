const { test, expect } = require('@playwright/test');
const BASE = process.env.UX_BASE || 'http://127.0.0.1:3100';

test('PR5 obrazy: brak zepsutych obrazków i og:image na kluczowych trasach', async ({ page }) => {
  for (const path of ['/', '/poradniki', '/poradniki/zaplon', '/kody-obd/p0300', '/vin', '/narzedzia/rpo']) {
    await page.goto(BASE + path);
    // Obrazy lazy + optymalizator next/image (AVIF/WebP) w CI ładują się
    // asynchronicznie; bez oczekiwania test widzi je w trakcie ładowania.
    await page.evaluate(async () => {
      window.scrollTo(0, document.body.scrollHeight);
      await Promise.all([...document.images].map(img => img.complete
        ? Promise.resolve()
        : new Promise(resolve => { img.addEventListener('load', resolve, { once: true }); img.addEventListener('error', resolve, { once: true }); setTimeout(resolve, 15000); })));
      window.scrollTo(0, 0);
    });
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
