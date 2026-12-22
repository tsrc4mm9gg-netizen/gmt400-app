// Przewodnik przewodów chłodnicy oleju: drzewko decyzyjne od objawu do
// rozwiązania, grafiki blueprint, części z linkami afiliacyjnymi.
// Brak przewijania w bok.
const { test, expect } = require('@playwright/test');
const BASE = process.env.UX_BASE || 'http://127.0.0.1:3100';
const { answer } = require('./helpers/guide.cjs');
const noHScroll = page => page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);

test('przewodnik /poradniki/przewody-chlodnicy-oleju: hero, drzewko, grafiki, części', async ({ page }) => {
  const res = await page.goto(BASE + '/poradniki/przewody-chlodnicy-oleju');
  expect(res.status()).toBe(200);
  await expect(page.getByRole('heading', { level: 1, name: /Przewody chłodnicy oleju/ })).toBeVisible();
  await expect(page.getByTestId('guide-tree')).toBeVisible();
  await expect(page.getByTestId('guide-graphic').first()).toBeVisible();
  await expect(page.getByText('Schemat poglądowy (ilustracja techniczna, nie zdjęcie).').first()).toBeVisible();
  await expect(page.getByTestId('olej-parts-all').locator('a[href*="tag=gmt400pl-20"]')).toHaveCount(12);
  await expect(page.getByTestId('olej-tools-all').locator('a[href*="tag=gmt400pl-20"]')).toHaveCount(8);
  await expect(page.getByRole('heading', { name: 'Wartości i momenty z manuala GM 1999' })).toBeVisible();
  await expect(page.getByText(/5801010/).first()).toBeVisible();
  expect(await noHScroll(page)).toBeLessThanOrEqual(1);
});

test('drzewko: zagniot → wymiana fabryczna → finał', async ({ page }) => {
  await page.goto(BASE + '/poradniki/przewody-chlodnicy-oleju');
  await answer(page, 'A3', 'Cieknie na zagniocie');
  await answer(page, 'T5', 'Wymiana na przewody fabryczne');
  await answer(page, 'R1', 'przewody fabryczne wymienione');
  await expect(page.getByTestId('guide-node-kind')).toContainText('Rozwiązanie');
  const part = page.getByTestId('guide-part-przewod-dolny');
  await expect(part).toHaveAttribute('href', /amazon\.de\/s\?k=.*tag=gmt400pl-20/);
  expect(await noHScroll(page)).toBeLessThanOrEqual(1);
});

test('drzewko: decyzja → delete → finał z monitoringiem', async ({ page }) => {
  await page.goto(BASE + '/poradniki/przewody-chlodnicy-oleju');
  await answer(page, 'A5', 'Oryginał, AN/PTFE czy delete?');
  await answer(page, 'T7', 'Delete chłodnicy');
  await answer(page, 'R3', 'delete z monitoringiem');
  await expect(page.getByTestId('guide-node-kind')).toContainText('Rozwiązanie');
  expect(await noHScroll(page)).toBeLessThanOrEqual(1);
});

test('diagnoza linkuje do przewodnika przewodów chłodnicy oleju', async ({ page }) => {
  await page.goto(BASE + '/diagnoza');
  const link = page.getByRole('link', { name: /Przewody chłodnicy oleju — drzewko decyzyjne/ }).first();
  await expect(link).toHaveAttribute('href', '/poradniki/przewody-chlodnicy-oleju');
});
