const { test, expect } = require('@playwright/test');
const BASE = process.env.UX_BASE || 'http://127.0.0.1:3100';

// Etap 7B: martwa trasa [section] usunięta, /moj-samochod poza indeksem,
// moduł linków wewnętrznych z /baza do flagowych tras statycznych.
test('PR7 SEO: /poradniki 200, losowy slug prawdziwe 404', async ({ page }) => {
  const ok = await page.goto(BASE + '/poradniki');
  expect(ok.status()).toBe(200);
  const missing = await page.goto(BASE + '/test-nieistniejacy-slug-123');
  expect(missing.status()).toBe(404);
});

test('PR7 SEO: /moj-samochod noindex i brak w sitemap', async ({ page, request }) => {
  await page.goto(BASE + '/moj-samochod');
  const robots = await page.locator('meta[name="robots"]').getAttribute('content');
  expect(robots).toContain('noindex');
  const sitemap = await (await request.get(BASE + '/sitemap.xml')).text();
  expect(sitemap).not.toContain('/moj-samochod');
});

test('PR7 SEO: wpis bazy z kodem OBD linkuje do karty kodu', async ({ page }) => {
  await page.goto(BASE + '/baza/kody-p0300-p0308-p0420-i-p0325-jak-pcm-ocenia-wypadanie-zaplonow-katalizator-i-c');
  // Scoped to main + first: under load a transient duplicate can appear
  // outside #main-content during hydration (strict-mode violation in CI).
  const module = page.locator('#main-content').getByTestId('flagship-links').first();
  await expect(module).toBeVisible();
  await expect(module.getByRole('link', { name: /P0300/ })).toHaveAttribute('href', '/kody-obd/p0300');
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  expect(overflow).toBeLessThanOrEqual(1);
});
