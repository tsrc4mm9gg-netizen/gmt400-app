// Przewodnik Napęd 4x4 NP241/NP243: drzewko decyzyjne od objawu do planu,
// grafiki blueprint, części z linkami afiliacyjnymi. Brak przewijania w bok.
const { test, expect } = require('@playwright/test');
const BASE = process.env.UX_BASE || 'http://127.0.0.1:3100';
const { answer } = require('./helpers/guide.cjs');
const noHScroll = page => page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);

test('przewodnik /poradniki/naped-4x4-np241-np243: hero, drzewko, grafiki, części', async ({ page }) => {
  const res = await page.goto(BASE + '/poradniki/naped-4x4-np241-np243');
  expect(res.status()).toBe(200);
  await expect(page.getByRole('heading', { level: 1, name: /Napęd 4x4 przed NVG 246/ })).toBeVisible();
  await expect(page.getByTestId('guide-tree')).toBeVisible();
  await expect(page.getByTestId('guide-graphic').first()).toBeVisible();
  await expect(page.getByText('Schemat poglądowy (ilustracja techniczna, nie zdjęcie).').first()).toBeVisible();
  await expect(page.getByTestId('np241-np243-parts-all').locator('a[href*="tag=gmt400pl-20"]')).toHaveCount(10);
  await expect(page.getByTestId('np241-np243-tools-all').locator('a[href*="tag=gmt400pl-20"]')).toHaveCount(6);
  await expect(page.getByRole('heading', { name: 'Wartości i procedury ze źródłami' })).toBeVisible();
  await expect(page.getByText(/76-43-01A/).first()).toBeVisible();
  expect(await noHScroll(page)).toBeLessThanOrEqual(1);
});

test('drzewko: zima → thermal actuator → upgrade', async ({ page }) => {
  await page.goto(BASE + '/poradniki/naped-4x4-np241-np243');
  await answer(page, 'A2', 'Zimą zapina długo albo wcale');
  await answer(page, 'T4', 'Upgrade termiczny');
  await answer(page, 'R1', 'Plan: siłownik mostu');
  await expect(page.getByTestId('guide-node-kind')).toContainText('Rozwiązanie');
  const part = page.getByTestId('guide-part-zestaw-upgrade-silownika');
  await expect(part).toHaveAttribute('href', /amazon\.de\/s\?k=.*tag=gmt400pl-20/);
  expect(await noHScroll(page)).toBeLessThanOrEqual(1);
});

test('drzewko: przyciski migają → kody TCCM → enkoder', async ({ page }) => {
  await page.goto(BASE + '/poradniki/naped-4x4-np241-np243');
  await answer(page, 'A3', 'Przyciski migają, NP243 nie przełącza');
  await answer(page, 'T6', 'TCCM NP243: kody DTC 1–4');
  await answer(page, 'T5', 'Enkoder i silnik wyboru NP243');
  expect(await noHScroll(page)).toBeLessThanOrEqual(1);
});

test('diagnoza linkuje do przewodnika NP241/NP243', async ({ page }) => {
  await page.goto(BASE + '/diagnoza');
  const link = page.getByRole('link', { name: /Napęd 4x4 NP241\/NP243 — drzewko decyzyjne/ }).first();
  await expect(link).toHaveAttribute('href', '/poradniki/naped-4x4-np241-np243');
});
