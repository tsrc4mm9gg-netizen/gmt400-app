// Przewodnik EVAP/wydech: drzewko, grafiki blueprint, części afiliacyjne.
const { test, expect } = require('@playwright/test');
const BASE = process.env.UX_BASE || 'http://127.0.0.1:3100';
const { answer } = require('./helpers/guide.cjs');
const noHScroll = page => page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);

test('przewodnik /poradniki/evap-wydech: hero, drzewko, grafiki, części', async ({ page }) => {
  const res = await page.goto(BASE + '/poradniki/evap-wydech');
  expect(res.status()).toBe(200);
  await expect(page.getByRole('heading', { level: 1, name: /EVAP, wydech, katalizator i sondy/ })).toBeVisible();
  await expect(page.getByTestId('guide-tree')).toBeVisible();
  await expect(page.getByTestId('guide-graphic').first()).toBeVisible();
  await expect(page.getByTestId('evap-wydech-parts-all').locator('a[href*="tag=gmt400pl-20"]')).toHaveCount(12);
  await expect(page.getByTestId('evap-wydech-tools-all').locator('a[href*="tag=gmt400pl-20"]')).toHaveCount(10);
  await expect(page.getByText(/P0446/).first()).toBeVisible();
  expect(await noHScroll(page)).toBeLessThanOrEqual(1);
});

test('drzewko: kod EVAP → korek/przewody → plan', async ({ page }) => {
  await page.goto(BASE + '/poradniki/evap-wydech');
  await answer(page, 'A1', 'Kod EVAP P0440, P0442 albo P0446');
  await answer(page, 'B2', 'Korek wlewu, przewody, kanister');
  await answer(page, 'R1', 'Plan: EVAP P0440–P0446');
  await expect(page.getByTestId('guide-node-kind')).toContainText('Rozwiązanie');
  await expect(page.getByTestId('guide-part-korek-wlewu')).toHaveAttribute('href', /amazon\.de\/s\?k=.*tag=gmt400pl-20/);
  expect(await noHScroll(page)).toBeLessThanOrEqual(1);
});

test('drzewko: P0420 → przebiegi sond → plan', async ({ page }) => {
  await page.goto(BASE + '/poradniki/evap-wydech');
  await answer(page, 'A3', 'P0420 — sprawność katalizatora Bank 1');
  await answer(page, 'C2', 'Przebiegi sond');
  await answer(page, 'R2', 'Plan: P0420 bez wymiany na ślepo');
  await expect(page.getByTestId('guide-node-kind')).toContainText('Rozwiązanie');
  expect(await noHScroll(page)).toBeLessThanOrEqual(1);
});

test('diagnoza linkuje do przewodnika EVAP/wydech', async ({ page }) => {
  await page.goto(BASE + '/diagnoza');
  const link = page.getByRole('link', { name: /EVAP i wydech — drzewko decyzyjne/ }).first();
  await expect(link).toHaveAttribute('href', '/poradniki/evap-wydech');
});
