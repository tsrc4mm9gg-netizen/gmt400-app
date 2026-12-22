// Przewodnik Tylny most i G80 Gov-Loc: drzewko decyzyjne od objawu do
// rozwiązania, grafiki blueprint, części z linkami afiliacyjnymi.
const { test, expect } = require('@playwright/test');
const BASE = process.env.UX_BASE || 'http://127.0.0.1:3100';
const { answer, back } = require('./helpers/guide.cjs');
const noHScroll = page => page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);

test('przewodnik /poradniki/tylny-most: hero, drzewko, grafiki, części', async ({ page }) => {
  const res = await page.goto(BASE + '/poradniki/tylny-most');
  expect(res.status()).toBe(200);
  await expect(page.getByRole('heading', { level: 1, name: /Tylny most i G80 Gov-Loc/ })).toBeVisible();
  await expect(page.getByTestId('guide-tree')).toBeVisible();
  await expect(page.getByTestId('guide-graphic').first()).toBeVisible();
  await expect(page.getByText('Schemat poglądowy (ilustracja techniczna, nie zdjęcie).').first()).toBeVisible();
  await expect(page.getByTestId('tylny-most-parts-all').locator('a[href*="tag=gmt400pl-20"]')).toHaveCount(10);
  await expect(page.getByTestId('tylny-most-tools-all').locator('a[href*="tag=gmt400pl-20"]')).toHaveCount(6);
  await expect(page.getByRole('heading', { name: 'Wartości zweryfikowane w manualu GM 1999' })).toBeVisible();
  await expect(page.getByText(/1052271/).first()).toBeVisible();
  await expect(page.getByText(/friction modifier/).first()).toBeVisible();
  expect(await noHScroll(page)).toBeLessThanOrEqual(1);
});

test('drzewko: jedno koło → test blokady → olej', async ({ page }) => {
  await page.goto(BASE + '/poradniki/tylny-most');
  await answer(page, 'A1', 'Jedno koło się kręci');
  await answer(page, 'T4', 'Bezpieczny test blokady G80');
  await answer(page, 'T5', 'Olej mostu: 80W-90 bez friction modifier');
  await answer(page, 'R1', 'Wymiana oleju i uszczelki pokrywy');
  await expect(page.getByTestId('guide-node-kind')).toContainText('Rozwiązanie');
  const part = page.getByTestId('guide-part-olej-80w90');
  await expect(part).toHaveAttribute('href', /amazon\.de\/s\?k=.*tag=gmt400pl-20/);
  await back(page, 'Olej mostu: 80W-90 bez friction modifier');
  expect(await noHScroll(page)).toBeLessThanOrEqual(1);
});

test('drzewko: swap 14-bolt SF → checklista → montaż', async ({ page }) => {
  await page.goto(BASE + '/poradniki/tylny-most');
  await answer(page, 'A6', 'Swap na 14-bolt semi-float');
  await answer(page, 'T9', 'checklista zgodności dawcy');
  await answer(page, 'R5', 'Swap 10-bolt → 14-bolt SF krok po kroku');
  await expect(page.getByTestId('guide-node-kind')).toContainText('Rozwiązanie');
  expect(await noHScroll(page)).toBeLessThanOrEqual(1);
});

test('diagnoza linkuje do przewodnika Tylny most i G80', async ({ page }) => {
  await page.goto(BASE + '/diagnoza');
  const link = page.getByRole('link', { name: /Tylny most i G80 Gov-Loc — drzewko decyzyjne/ }).first();
  await expect(link).toHaveAttribute('href', '/poradniki/tylny-most');
});
