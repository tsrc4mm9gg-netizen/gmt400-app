// Przewodnik zakupu GMT400 w Polsce: drzewko, grafiki blueprint, sprzęt afiliacyjny.
const { test, expect } = require('@playwright/test');
const BASE = process.env.UX_BASE || 'http://127.0.0.1:3100';
const { answer } = require('./helpers/guide.cjs');
const noHScroll = page => page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);

test('przewodnik /poradniki/zakup-w-polsce: hero, drzewko, grafiki, sprzęt', async ({ page }) => {
  const res = await page.goto(BASE + '/poradniki/zakup-w-polsce');
  expect(res.status()).toBe(200);
  await expect(page.getByRole('heading', { level: 1, name: /Zakup GMT400 w Polsce/ })).toBeVisible();
  await expect(page.getByTestId('guide-tree')).toBeVisible();
  await expect(page.getByTestId('guide-graphic').first()).toBeVisible();
  await expect(page.getByTestId('zakup-w-polsce-parts-all').locator('a[href*="tag=gmt400pl-20"]')).toHaveCount(6);
  await expect(page.getByTestId('zakup-w-polsce-tools-all').locator('a[href*="tag=gmt400pl-20"]')).toHaveCount(5);
  await expect(page.getByText(/PCC-3/).first()).toBeVisible();
  expect(await noHScroll(page)).toBeLessThanOrEqual(1);
});

test('drzewko: Polska → plan zakupu krok po kroku', async ({ page }) => {
  await page.goto(BASE + '/poradniki/zakup-w-polsce');
  await answer(page, 'B1', 'Auto zarejestrowane w Polsce');
  await answer(page, 'F1', 'Plan: zakup zarejestrowanego GMT400 w Polsce');
  await expect(page.getByTestId('guide-node-kind')).toContainText('Rozwiązanie');
  expect(await noHScroll(page)).toBeLessThanOrEqual(1);
});

test('diagnoza linkuje do przewodnika zakupu', async ({ page }) => {
  await page.goto(BASE + '/diagnoza');
  const link = page.getByRole('link', { name: /Zakup GMT400 w Polsce — drzewko decyzyjne/ }).first();
  await expect(link).toHaveAttribute('href', '/poradniki/zakup-w-polsce');
});
