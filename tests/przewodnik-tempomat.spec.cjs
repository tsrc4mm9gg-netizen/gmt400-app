// Przewodnik Tempomat: drzewko decyzyjne od objawu do planu,
// grafiki blueprint, części z linkami afiliacyjnymi. Brak przewijania w bok.
const { test, expect } = require('@playwright/test');
const BASE = process.env.UX_BASE || 'http://127.0.0.1:3100';
const { answer } = require('./helpers/guide.cjs');
const noHScroll = page => page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);

test('przewodnik /poradniki/tempomat: hero, drzewko, grafiki, części', async ({ page }) => {
  const res = await page.goto(BASE + '/poradniki/tempomat');
  expect(res.status()).toBe(200);
  await expect(page.getByRole('heading', { level: 1, name: /Tempomat GMT400/ })).toBeVisible();
  await expect(page.getByTestId('guide-tree')).toBeVisible();
  await expect(page.getByTestId('guide-graphic').first()).toBeVisible();
  await expect(page.getByText('Schemat poglądowy (ilustracja techniczna, nie zdjęcie).').first()).toBeVisible();
  await expect(page.getByTestId('tempomat-parts-all').locator('a[href*="tag=gmt400pl-20"]')).toHaveCount(8);
  await expect(page.getByTestId('tempomat-tools-all').locator('a[href*="tag=gmt400pl-20"]')).toHaveCount(6);
  await expect(page.getByRole('heading', { name: 'Wartości i procedury ze źródłami' })).toBeVisible();
  await expect(page.getByText(/4000 PPM/).first()).toBeVisible();
  expect(await noHScroll(page)).toBeLessThanOrEqual(1);
});

test('drzewko: nie włącza się → włącznik stopu → plan', async ({ page }) => {
  await page.goto(BASE + '/poradniki/tempomat');
  await answer(page, 'A1', 'Tempomat w ogóle się nie włącza');
  await answer(page, 'C4', 'Włącznik stopu: dwa kontakty');
  await answer(page, 'R5', 'Plan: włącznik stopu i sprzęgła');
  await expect(page.getByTestId('guide-node-kind')).toContainText('Rozwiązanie');
  expect(await noHScroll(page)).toBeLessThanOrEqual(1);
});

test('drzewko: diesel → kody PCM → plan diesla', async ({ page }) => {
  await page.goto(BASE + '/poradniki/tempomat');
  await answer(page, 'A6', 'Diesel 6.5: tempomat i kody PCM');
  await answer(page, 'C9', 'Diesel 6.5: diagnostyka PCM');
  await answer(page, 'R6', 'Plan: diesel 6.5 i kody PCM');
  const part = page.getByTestId('guide-part-manetka-cruise');
  await expect(part).toHaveAttribute('href', /amazon\.de\/s\?k=.*tag=gmt400pl-20/);
  expect(await noHScroll(page)).toBeLessThanOrEqual(1);
});

test('diagnoza linkuje do przewodnika tempomatu', async ({ page }) => {
  await page.goto(BASE + '/diagnoza');
  const link = page.getByRole('link', { name: /Tempomat \(cruise control\) — drzewko decyzyjne/ }).first();
  await expect(link).toHaveAttribute('href', '/poradniki/tempomat');
});
