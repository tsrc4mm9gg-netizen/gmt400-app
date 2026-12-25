// Przewodnik Zawieszenie i geometria: drzewko od celu do planu, grafiki
// blueprint, części z linkami afiliacyjnymi. Brak przewijania w bok.
const { test, expect } = require('@playwright/test');
const BASE = process.env.UX_BASE || 'http://127.0.0.1:3100';
const { answer } = require('./helpers/guide.cjs');
const noHScroll = page => page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);

test('przewodnik /poradniki/zawieszenie-geometria: hero, drzewko, grafiki, części', async ({ page }) => {
  const res = await page.goto(BASE + '/poradniki/zawieszenie-geometria');
  expect(res.status()).toBe(200);
  await expect(page.getByRole('heading', { level: 1, name: /Zawieszenie i geometria GMT400/ })).toBeVisible();
  await expect(page.getByTestId('guide-tree')).toBeVisible();
  await expect(page.getByTestId('guide-graphic').first()).toBeVisible();
  await expect(page.getByText('Schemat poglądowy (ilustracja techniczna, nie zdjęcie).').first()).toBeVisible();
  await expect(page.getByTestId('zawieszenie-parts-all').locator('a[href*="tag=gmt400pl-20"]')).toHaveCount(10);
  await expect(page.getByTestId('zawieszenie-tools-all').locator('a[href*="tag=gmt400pl-20"]')).toHaveCount(7);
  await expect(page.getByRole('heading', { name: 'Wartości i procedury ze źródłami' })).toBeVisible();
  await expect(page.getByText(/8600 GVW/).first()).toBeVisible();
  expect(await noHScroll(page)).toBeLessThanOrEqual(1);
});

test('drzewko: crank → granice → plan 33 cale', async ({ page }) => {
  await page.goto(BASE + '/poradniki/zawieszenie-geometria');
  await answer(page, 'A2', 'Torsion crank: wyrównanie przodu');
  await answer(page, 'B2', 'Granice cranku');
  await answer(page, 'C1', 'Plan: lekki crank');
  await expect(page.getByTestId('guide-node-kind')).toContainText('Rozwiązanie');
  const part = page.getByTestId('guide-part-sworznie-ttx');
  await expect(part).toHaveAttribute('href', /amazon\.de\/s\?k=.*tag=gmt400pl-20/);
  expect(await noHScroll(page)).toBeLessThanOrEqual(1);
});

test('drzewko: SAS → most → plan', async ({ page }) => {
  await page.goto(BASE + '/poradniki/zawieszenie-geometria');
  await answer(page, 'A5', 'SAS: sztywny most zamiast IFS');
  await answer(page, 'B9', 'SAS: most, resory');
  await answer(page, 'C3', 'Plan: SAS');
  await expect(page.getByTestId('guide-node-kind')).toContainText('Rozwiązanie');
  expect(await noHScroll(page)).toBeLessThanOrEqual(1);
});

test('diagnoza linkuje do przewodnika Zawieszenie i geometria', async ({ page }) => {
  await page.goto(BASE + '/diagnoza');
  const link = page.getByRole('link', { name: /Zawieszenie i geometria — drzewko decyzyjne/ }).first();
  await expect(link).toHaveAttribute('href', '/poradniki/zawieszenie-geometria');
});
