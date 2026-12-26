const { test, expect } = require('@playwright/test');
const BASE = process.env.UX_BASE || 'http://127.0.0.1:3100';

// Etap 8: title/description strony głównej pod CTR oraz pełny indeks SSR /baza.
test('PR8: title i description strony głównej w bezpiecznych długościach', async ({ page }) => {
  await page.goto(BASE + '/');
  const title = await page.title();
  expect(title.length).toBeGreaterThanOrEqual(55);
  expect(title.length).toBeLessThanOrEqual(60);
  expect(title).toContain('GMT400');
  expect(title).toContain('Chevrolet Tahoe');
  expect(title).toContain('GMC Yukon');
  const description = await page.locator('meta[name="description"]').getAttribute('content');
  expect(description.length).toBeGreaterThanOrEqual(145);
  expect(description.length).toBeLessThanOrEqual(155);
  expect(description).toContain('GMT 400');
  expect(description).toContain('Tahoe');
  expect(description).toContain('Suburban');
  expect(description).toContain('kodów RPO');
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  expect(overflow).toBeLessThanOrEqual(1);
});

test('PR8: /baza ma pełny indeks linków w HTML serwera', async ({ page, request }) => {
  const html = await (await request.get(BASE + '/baza')).text();
  const hrefs = [...html.matchAll(/href="(\/baza\/[^"]+)"/g)].map(match => match[1]);
  // Z atrapą Notion wpisów jest mniej niż produkcyjne 330; indeks ma zawierać
  // linki poza zakładką modeli, w tym czytelne slugi z rejestru.
  expect(new Set(hrefs).size).toBeGreaterThan(10);
  await page.goto(BASE + '/baza');
  // Scoped to main + first: under load a transient duplicate can appear
  // outside #main-content during hydration (strict-mode violation in CI,
  // shard chromium-mobile PR9: 428 passed, 1 unexpected, 1 flaky).
  const index = page.locator('#main-content').getByTestId('baza-ssr-index').first();
  await expect(index).toBeVisible();
  await expect(index.getByRole('heading', { name: 'Pełny indeks bazy wiedzy' })).toBeVisible();
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  expect(overflow).toBeLessThanOrEqual(1);
});
