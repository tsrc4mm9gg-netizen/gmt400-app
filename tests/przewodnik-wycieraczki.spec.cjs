// Przewodnik Wycieraczki: drzewko decyzyjne od objawu do rozwiązania,
// grafiki blueprint, części z linkami afiliacyjnymi. Brak przewijania w bok.
const { test, expect } = require('@playwright/test');
const BASE = process.env.UX_BASE || 'http://127.0.0.1:3100';
const { answer } = require('./helpers/guide.cjs');
const noHScroll = page => page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);

test('przewodnik /poradniki/wycieraczki: hero, drzewko, grafiki, części', async ({ page }) => {
  const res = await page.goto(BASE + '/poradniki/wycieraczki');
  expect(res.status()).toBe(200);
  await expect(page.getByRole('heading', { level: 1, name: /Wycieraczki/ })).toBeVisible();
  await expect(page.getByTestId('guide-tree')).toBeVisible();
  await expect(page.getByTestId('guide-graphic').first()).toBeVisible();
  await expect(page.getByText('Schemat poglądowy (ilustracja techniczna, nie zdjęcie).').first()).toBeVisible();
  await expect(page.getByTestId('wycieraczki-parts-all').locator('a[href*="tag=gmt400pl-20"]')).toHaveCount(12);
  await expect(page.getByTestId('wycieraczki-tools-all').locator('a[href*="tag=gmt400pl-20"]')).toHaveCount(8);
  await expect(page.getByRole('heading', { name: 'Wartości i momenty z manuala GM 1999 tom 4' })).toBeVisible();
  await expect(page.getByText(/906-136/).first()).toBeVisible();
  expect(await noHScroll(page)).toBeLessThanOrEqual(1);
});

test('drzewko: parkują gdzie popadnie → oględziny → lutowanie → finał', async ({ page }) => {
  await page.goto(BASE + '/poradniki/wycieraczki');
  await answer(page, 'A1', 'Parkują gdzie popadnie');
  await answer(page, 'T2', 'Oględziny płytki');
  await answer(page, 'I2', 'Zasady przelutowania');
  await answer(page, 'R1', 'płytka przelutowana');
  await expect(page.getByTestId('guide-node-kind')).toContainText('Rozwiązanie');
  expect(await noHScroll(page)).toBeLessThanOrEqual(1);
});

test('drzewko: brak spryskiwacza → test → pompka finał z częścią afiliacyjną', async ({ page }) => {
  await page.goto(BASE + '/poradniki/wycieraczki');
  await answer(page, 'A4', 'Nie działa spryskiwacz');
  await answer(page, 'T4', 'Test spryskiwacza');
  await answer(page, 'R6', 'spryskiwacz działa');
  await expect(page.getByTestId('guide-node-kind')).toContainText('Rozwiązanie');
  const part = page.getByTestId('guide-part-pompka-przednia');
  await expect(part).toHaveAttribute('href', /amazon\.de\/s\?k=.*tag=gmt400pl-20/);
  expect(await noHScroll(page)).toBeLessThanOrEqual(1);
});

test('diagnoza linkuje do przewodnika Wycieraczki', async ({ page }) => {
  await page.goto(BASE + '/diagnoza');
  const link = page.getByRole('link', { name: /Wycieraczki — drzewko decyzyjne/ }).first();
  await expect(link).toHaveAttribute('href', '/poradniki/wycieraczki');
});
