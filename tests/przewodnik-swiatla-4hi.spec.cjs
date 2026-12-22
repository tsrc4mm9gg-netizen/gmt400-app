// Przewodnik Światła 4-Hi: drzewko decyzyjne od objawu do rozwiązania,
// grafiki blueprint, części z linkami afiliacyjnymi. Brak przewijania w bok.
const { test, expect } = require('@playwright/test');
const BASE = process.env.UX_BASE || 'http://127.0.0.1:3100';
const { answer, back } = require('./helpers/guide.cjs');
const noHScroll = page => page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);

test('przewodnik /poradniki/swiatla-4hi: hero, drzewko, grafiki, części', async ({ page }) => {
  const res = await page.goto(BASE + '/poradniki/swiatla-4hi');
  expect(res.status()).toBe(200);
  await expect(page.getByRole('heading', { level: 1, name: /Światła 4-Hi/ })).toBeVisible();
  await expect(page.getByTestId('guide-tree')).toBeVisible();
  await expect(page.getByTestId('guide-graphic').first()).toBeVisible();
  await expect(page.getByText('Schemat poglądowy (ilustracja techniczna, nie zdjęcie).').first()).toBeVisible();
  await expect(page.getByTestId('swiatla-parts-all').locator('a[href*="tag=gmt400pl-20"]')).toHaveCount(12);
  await expect(page.getByTestId('swiatla-tools-all').locator('a[href*="tag=gmt400pl-20"]')).toHaveCount(8);
  await expect(page.getByRole('heading', { name: 'Wartości i obwody z manuala GM 1999 tom 4' })).toBeVisible();
  await expect(page.getByText(/CKT 12/).first()).toBeVisible();
  expect(await noHScroll(page)).toBeLessThanOrEqual(1);
});

test('drzewko: wariant → reflektory → kolory → prosty 4-Hi finał', async ({ page }) => {
  await page.goto(BASE + '/poradniki/swiatla-4hi');
  await answer(page, 'A1', 'Który wariant');
  await answer(page, 'T1', 'jakie masz reflektory');
  await answer(page, 'T3', 'kolory przewodów TAN');
  await answer(page, 'R1', 'prosty 4-Hi na jednym przekaźniku');
  await expect(page.getByTestId('guide-node-kind')).toContainText('Rozwiązanie');
  const part = page.getByTestId('guide-part-przekaznik-40a');
  await expect(part).toHaveAttribute('href', /amazon\.de\/s\?k=.*tag=gmt400pl-20/);
  await back(page, 'kolory przewodów TAN');
  expect(await noHScroll(page)).toBeLessThanOrEqual(1);
});

test('drzewko: przepisy w Polsce → wyłącznik odcinający', async ({ page }) => {
  await page.goto(BASE + '/poradniki/swiatla-4hi');
  await answer(page, 'A2', 'Przepisy w Polsce');
  await expect(page.getByText(/nie porada prawna/).first()).toBeAttached();
  await answer(page, 'R9', 'wyłącznik odcinający 4-Hi');
  await expect(page.getByTestId('guide-node-kind')).toContainText('Rozwiązanie');
  expect(await noHScroll(page)).toBeLessThanOrEqual(1);
});

test('diagnoza linkuje do przewodnika Światła 4-Hi', async ({ page }) => {
  await page.goto(BASE + '/diagnoza');
  const link = page.getByRole('link', { name: /Światła 4-Hi — drzewko decyzyjne/ }).first();
  await expect(link).toHaveAttribute('href', '/poradniki/swiatla-4hi');
});
