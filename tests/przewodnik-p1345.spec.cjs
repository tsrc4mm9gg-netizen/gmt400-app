// Przewodnik P1345 / CMP retard: drzewko decyzyjne od kodu do regulacji
// i montażu rozdzielacza, grafiki blueprint, części z linkami afiliacyjnymi.
// Brak przewijania w bok.
const { test, expect } = require('@playwright/test');
const BASE = process.env.UX_BASE || 'http://127.0.0.1:3100';
const { answer } = require('./helpers/guide.cjs');
const noHScroll = page => page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);

test('przewodnik /poradniki/p1345-cmp-retard: hero, drzewko, grafiki, części', async ({ page }) => {
  const res = await page.goto(BASE + '/poradniki/p1345-cmp-retard');
  expect(res.status()).toBe(200);
  await expect(page.getByRole('heading', { level: 1, name: /P1345 GMT400/ })).toBeVisible();
  await expect(page.getByTestId('guide-tree')).toBeVisible();
  await expect(page.getByTestId('guide-graphic').first()).toBeVisible();
  await expect(page.getByText('Schemat poglądowy (ilustracja techniczna, nie zdjęcie).').first()).toBeVisible();
  await expect(page.getByTestId('p1345-parts-all').locator('a[href*="tag=gmt400pl-20"]')).toHaveCount(9);
  await expect(page.getByTestId('p1345-tools-all').locator('a[href*="tag=gmt400pl-20"]')).toHaveCount(6);
  await expect(page.getByRole('heading', { name: 'Wartości i procedury ze źródłami' })).toBeVisible();
  await expect(page.getByText(/1000 obr\/min/).first()).toBeVisible();
  expect(await noHScroll(page)).toBeLessThanOrEqual(1);
});

test('drzewko: kod po pracach → pomiar → regulacja → plan', async ({ page }) => {
  await page.goto(BASE + '/poradniki/p1345-cmp-retard');
  await answer(page, 'A2', 'P1345 po pracach przy silniku');
  await answer(page, 'T3', 'Pomiar CMP retard skanerem');
  await answer(page, 'T4', 'Regulacja retard obrotem rozdzielacza');
  await answer(page, 'R1', 'Plan: wyreguluj CMP retard');
  await expect(page.getByTestId('guide-node-kind')).toContainText('Rozwiązanie');
  expect(await noHScroll(page)).toBeLessThanOrEqual(1);
});

test('drzewko: nie da się ustawić zera → o ząb źle → montaż TDC', async ({ page }) => {
  await page.goto(BASE + '/poradniki/p1345-cmp-retard');
  await answer(page, 'A5', 'Ustawianie CMP retard');
  await answer(page, 'T4', 'Regulacja retard obrotem rozdzielacza');
  await answer(page, 'T5', 'Nie da się uzyskać 0°');
  await answer(page, 'R2', 'Plan: wyjmij rozdzielacz');
  const part = page.getByTestId('guide-part-uszczelka-rozdzielacza');
  await expect(part).toHaveAttribute('href', /amazon\.de\/s\?k=.*tag=gmt400pl-20/);
  expect(await noHScroll(page)).toBeLessThanOrEqual(1);
});

test('diagnoza linkuje do przewodnika P1345', async ({ page }) => {
  await page.goto(BASE + '/diagnoza');
  const link = page.getByRole('link', { name: /P1345 \/ CMP retard — drzewko decyzyjne/ }).first();
  await expect(link).toHaveAttribute('href', '/poradniki/p1345-cmp-retard');
});
