// Przewodnik korozji progów: drzewko decyzyjne od objawu do rozwiązania,
// grafiki blueprint, części z linkami afiliacyjnymi. Brak przewijania w bok.
const { test, expect } = require('@playwright/test');
const BASE = process.env.UX_BASE || 'http://127.0.0.1:3100';
const { answer } = require('./helpers/guide.cjs');
const noHScroll = page => page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);

test('przewodnik /poradniki/korozja-progow: hero, drzewko, grafiki, części', async ({ page }) => {
  const res = await page.goto(BASE + '/poradniki/korozja-progow');
  expect(res.status()).toBe(200);
  await expect(page.getByRole('heading', { level: 1, name: /Korozja progów/ })).toBeVisible();
  await expect(page.getByTestId('guide-tree')).toBeVisible();
  await expect(page.getByTestId('guide-graphic').first()).toBeVisible();
  await expect(page.getByText('Schemat poglądowy (ilustracja techniczna, nie zdjęcie).').first()).toBeVisible();
  await expect(page.getByTestId('korozja-parts-all').locator('a[href*="tag=gmt400pl-20"]')).toHaveCount(12);
  await expect(page.getByTestId('korozja-tools-all').locator('a[href*="tag=gmt400pl-20"]')).toHaveCount(8);
  await expect(page.getByRole('heading', { name: 'Zasady i wartości z manuala GM 1999 tom 4' })).toBeVisible();
  await expect(page.getByText(/900-03L/).first()).toBeVisible();
  expect(await noHScroll(page)).toBeLessThanOrEqual(1);
});

test('drzewko: bąble → inspekcja → rdza powierzchniowa finał', async ({ page }) => {
  await page.goto(BASE + '/poradniki/korozja-progow');
  await answer(page, 'A1', 'Bąble pod lakierem');
  await answer(page, 'T1', 'Inspekcja');
  await answer(page, 'R1', 'rdza powierzchniowa');
  await expect(page.getByTestId('guide-node-kind')).toContainText('Rozwiązanie');
  const part = page.getByTestId('guide-part-konwerter-rdzy');
  await expect(part).toHaveAttribute('href', /amazon\.de\/s\?k=.*tag=gmt400pl-20/);
  expect(await noHScroll(page)).toBeLessThanOrEqual(1);
});

test('drzewko: narożnik → źródło wody → uszczelnienia finał', async ({ page }) => {
  await page.goto(BASE + '/poradniki/korozja-progow');
  await answer(page, 'A3', 'Miękki narożnik');
  await answer(page, 'T4', 'Źródło wody');
  await answer(page, 'R8', 'usunięcie źródła wody');
  await expect(page.getByTestId('guide-node-kind')).toContainText('Rozwiązanie');
  expect(await noHScroll(page)).toBeLessThanOrEqual(1);
});

test('diagnoza linkuje do przewodnika korozji progów', async ({ page }) => {
  await page.goto(BASE + '/diagnoza');
  const link = page.getByRole('link', { name: /Korozja progów — drzewko decyzyjne/ }).first();
  await expect(link).toHaveAttribute('href', '/poradniki/korozja-progow');
});
