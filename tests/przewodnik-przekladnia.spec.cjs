// Przewodnik przekładni i wspomagania: drzewko decyzyjne, grafiki blueprint,
// części z linkami afiliacyjnymi. Brak przewijania w bok.
const { test, expect } = require('@playwright/test');
const BASE = process.env.UX_BASE || 'http://127.0.0.1:3100';
const { answer } = require('./helpers/guide.cjs');
const noHScroll = page => page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);

test('przewodnik /poradniki/przekladnia-kierownicza: hero, drzewko, grafiki, części', async ({ page }) => {
  const res = await page.goto(BASE + '/poradniki/przekladnia-kierownicza');
  expect(res.status()).toBe(200);
  await expect(page.getByRole('heading', { level: 1, name: /Przekładnia kierownicza i wspomaganie GMT400/ })).toBeVisible();
  await expect(page.getByTestId('guide-tree')).toBeVisible();
  await expect(page.getByTestId('guide-graphic').first()).toBeVisible();
  await expect(page.getByText('Schemat poglądowy (ilustracja techniczna, nie zdjęcie).').first()).toBeVisible();
  await expect(page.getByTestId('przekladnia-parts-all').locator('a[href*="tag=gmt400pl-20"]')).toHaveCount(12);
  await expect(page.getByTestId('przekladnia-tools-all').locator('a[href*="tag=gmt400pl-20"]')).toHaveCount(10);
  await expect(page.getByRole('heading', { name: 'Wartości i procedury ze źródłami' })).toBeVisible();
  await expect(page.getByText(/9985010/).first()).toBeVisible();
  expect(await noHScroll(page)).toBeLessThanOrEqual(1);
});

test('drzewko: ciężko → płyn → plan płynu i odpowietrzenia', async ({ page }) => {
  await page.goto(BASE + '/poradniki/przekladnia-kierownicza');
  await answer(page, 'A1', 'Ciężko się kręci albo wspomaganie zniknęło');
  await answer(page, 'C1', 'Poziom, stan i rodzaj płynu');
  await answer(page, 'R1', 'Plan: płyn, odpowietrzenie, kontrola po jeździe');
  await expect(page.getByTestId('guide-node-kind')).toContainText('Rozwiązanie');
  const part = page.getByTestId('guide-part-plyn-psf');
  await expect(part).toHaveAttribute('href', /amazon\.de\/s\?k=.*tag=gmt400pl-20/);
  expect(await noHScroll(page)).toBeLessThanOrEqual(1);
});

test('drzewko: luz przekładni → regulacja na stole', async ({ page }) => {
  await page.goto(BASE + '/poradniki/przekladnia-kierownicza');
  await answer(page, 'A5', 'Luz w samej przekładni i jej regulacja');
  await answer(page, 'R8', 'Plan: regulacja przekładni na stole');
  await expect(page.getByTestId('guide-node-kind')).toContainText('Rozwiązanie');
  expect(await noHScroll(page)).toBeLessThanOrEqual(1);
});

test('diagnoza i indeks linkują do przewodnika przekładni', async ({ page }) => {
  await page.goto(BASE + '/diagnoza');
  const link = page.getByRole('link', { name: /Przekładnia i wspomaganie — drzewko decyzyjne/ }).first();
  await expect(link).toHaveAttribute('href', '/poradniki/przekladnia-kierownicza');
  await page.goto(BASE + '/poradniki');
  const card = page.locator('[data-testid="guide-card"][data-guide-slug="przekladnia-kierownicza"]');
  await expect(card).toHaveAttribute('href', '/poradniki/przekladnia-kierownicza');
});
