// Przewodnik Klimatyzacja retrofit R12→R134a: drzewko decyzyjne od objawu
// do planu, grafiki blueprint, części z linkami afiliacyjnymi. Brak przewijania w bok.
const { test, expect } = require('@playwright/test');
const BASE = process.env.UX_BASE || 'http://127.0.0.1:3100';
const { answer } = require('./helpers/guide.cjs');
const noHScroll = page => page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);

test('przewodnik /poradniki/klimatyzacja-r12-r134a: hero, drzewko, grafiki, części', async ({ page }) => {
  const res = await page.goto(BASE + '/poradniki/klimatyzacja-r12-r134a');
  expect(res.status()).toBe(200);
  await expect(page.getByRole('heading', { level: 1, name: /retrofit R12/ })).toBeVisible();
  await expect(page.getByTestId('guide-tree')).toBeVisible();
  await expect(page.getByTestId('guide-graphic').first()).toBeVisible();
  await expect(page.getByText('Schemat poglądowy (ilustracja techniczna, nie zdjęcie).').first()).toBeVisible();
  await expect(page.getByTestId('klima-r12-parts-all').locator('a[href*="tag=gmt400pl-20"]')).toHaveCount(9);
  await expect(page.getByTestId('klima-r12-tools-all').locator('a[href*="tag=gmt400pl-20"]')).toHaveCount(6);
  await expect(page.getByRole('heading', { name: 'Wartości i procedury ze źródłami' })).toBeVisible();
  await expect(page.getByText(/80–90%/).first()).toBeVisible();
  expect(await noHScroll(page)).toBeLessThanOrEqual(1);
});

test('drzewko: mam R12 → części → pełny retrofit', async ({ page }) => {
  await page.goto(BASE + '/poradniki/klimatyzacja-r12-r134a');
  await answer(page, 'A2', 'Mam R12 i chcę retrofit R134a');
  await answer(page, 'C4', 'Części do wymiany: akumulator, orifice, oringi, porty');
  await answer(page, 'R1', 'Plan: pełny retrofit R12→R134a');
  await expect(page.getByTestId('guide-node-kind')).toContainText('Rozwiązanie');
  const part = page.getByTestId('guide-part-akumulator-2724689');
  await expect(part).toHaveAttribute('href', /amazon\.de\/s\?k=.*tag=gmt400pl-20/);
  expect(await noHScroll(page)).toBeLessThanOrEqual(1);
});

test('drzewko: adaptery bez etykiety → nieznana zawartość', async ({ page }) => {
  await page.goto(BASE + '/poradniki/klimatyzacja-r12-r134a');
  await answer(page, 'A6', 'Adaptery są, etykiety nie ma — co jest w środku?');
  await answer(page, 'R3', 'Plan: nieznana zawartość / mieszanina czynników');
  await expect(page.getByTestId('guide-node-kind')).toContainText('Rozwiązanie');
  expect(await noHScroll(page)).toBeLessThanOrEqual(1);
});

test('indeks i diagnoza linkują do przewodnika klimatyzacji R12', async ({ page }) => {
  await page.goto(BASE + '/poradniki');
  const card = page.locator('[data-testid="guide-card"][data-guide-slug="klimatyzacja-r12-r134a"]');
  await expect(card).toHaveAttribute('href', '/poradniki/klimatyzacja-r12-r134a');
  await page.goto(BASE + '/diagnoza');
  const link = page.getByRole('link', { name: /Klimatyzacja retrofit R12→R134a — drzewko decyzyjne/ }).first();
  await expect(link).toHaveAttribute('href', '/poradniki/klimatyzacja-r12-r134a');
});
