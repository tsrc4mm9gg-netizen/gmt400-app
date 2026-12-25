// Przewodnik Szyby elektryczne i zamki: drzewko decyzyjne od objawu do
// rozwiązania, grafiki blueprint, części z linkami afiliacyjnymi.
// Brak przewijania w bok.
const { test, expect } = require('@playwright/test');
const BASE = process.env.UX_BASE || 'http://127.0.0.1:3100';
const { answer } = require('./helpers/guide.cjs');
const noHScroll = page => page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);

test('przewodnik /poradniki/szyby-elektryczne-zamki: hero, drzewko, grafiki, części', async ({ page }) => {
  const res = await page.goto(BASE + '/poradniki/szyby-elektryczne-zamki');
  expect(res.status()).toBe(200);
  await expect(page.getByRole('heading', { level: 1, name: /Szyby elektryczne i zamki/ })).toBeVisible();
  await expect(page.getByTestId('guide-tree')).toBeVisible();
  await expect(page.getByTestId('guide-graphic').first()).toBeVisible();
  await expect(page.getByText('Schemat poglądowy (ilustracja techniczna, nie zdjęcie).').first()).toBeVisible();
  await expect(page.getByTestId('szyby-parts-all').locator('a[href*="tag=gmt400pl-20"]')).toHaveCount(12);
  await expect(page.getByTestId('szyby-tools-all').locator('a[href*="tag=gmt400pl-20"]')).toHaveCount(8);
  await expect(page.getByRole('heading', { name: 'Wartości i momenty z manuala GM 1999 tom 4' })).toBeVisible();
  await expect(page.getByText(/741-655/).first()).toBeVisible();
  expect(await noHScroll(page)).toBeLessThanOrEqual(1);
});

test('drzewko: jedna szyba martwa → pomiary → wiązka → finał', async ({ page }) => {
  await page.goto(BASE + '/poradniki/szyby-elektryczne-zamki');
  await answer(page, 'A2', 'Jedna szyba martwa');
  await answer(page, 'T3', 'Pomiary napięć pod obciążeniem');
  await answer(page, 'T4', 'Wiązka drzwi');
  await answer(page, 'R2', 'wiązka drzwi naprawiona');
  await expect(page.getByTestId('guide-node-kind')).toContainText('Rozwiązanie');
  expect(await noHScroll(page)).toBeLessThanOrEqual(1);
});

test('drzewko: zamki martwe → pomiary → siłownik finał z częścią afiliacyjną', async ({ page }) => {
  await page.goto(BASE + '/poradniki/szyby-elektryczne-zamki');
  await answer(page, 'A4', 'Centralny zamek nie działa wcale');
  await answer(page, 'T8', 'Pomiary obwodu zamka');
  await answer(page, 'T9', 'Test siłownika zamka');
  await answer(page, 'R6', 'siłownik zamka wymieniony');
  await expect(page.getByTestId('guide-node-kind')).toContainText('Rozwiązanie');
  const part = page.getByTestId('guide-part-silownik-zamka-746-014');
  await expect(part).toHaveAttribute('href', /amazon\.de\/s\?k=.*tag=gmt400pl-20/);
  expect(await noHScroll(page)).toBeLessThanOrEqual(1);
});

test('diagnoza linkuje do przewodnika Szyby elektryczne i zamki', async ({ page }) => {
  await page.goto(BASE + '/diagnoza');
  const link = page.getByRole('link', { name: /Szyby elektryczne i zamki — drzewko decyzyjne/ }).first();
  await expect(link).toHaveAttribute('href', '/poradniki/szyby-elektryczne-zamki');
});
