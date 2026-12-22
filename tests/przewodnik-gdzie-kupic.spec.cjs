// Przewodnik Gdzie kupić części: drzewko decyzyjne, sklepy PL/EU/USA,
// grafiki blueprint, części afiliacyjne. Brak przewijania w bok.
const { test, expect } = require('@playwright/test');
const BASE = process.env.UX_BASE || 'http://127.0.0.1:3100';
const { answer, back } = require('./helpers/guide.cjs');
const noHScroll = page => page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);

test('przewodnik /poradniki/gdzie-kupic: hero, drzewko, sklepy, grafiki, części', async ({ page }) => {
  const res = await page.goto(BASE + '/poradniki/gdzie-kupic');
  expect(res.status()).toBe(200);
  await expect(page.getByRole('heading', { level: 1, name: /Gdzie kupić części do GMT400/ })).toBeVisible();
  await expect(page.getByTestId('guide-tree')).toBeVisible();
  await expect(page.getByTestId('guide-graphic').first()).toBeVisible();
  // Sklepy tylko z nazwy, bez linków (decyzja Pawła 22.12.2026)
  await expect(page.getByTestId('gdzie-kupic-shops-pl').locator('li')).toHaveCount(4);
  await expect(page.getByTestId('gdzie-kupic-shops-eu').locator('li')).toHaveCount(3);
  await expect(page.getByTestId('gdzie-kupic-shops-usa').locator('li')).toHaveCount(3);
  await expect(page.locator('a[href*="partusa.pl"], a[href*="usauta.pl"], a[href*="amerpolczesci.pl"], a[href*="czesci-usa.com.pl"], a[href*="us-partscenter.de"], a[href*="american-parts.eu"], a[href*="autodoc.pl"], a[href*="summitracing.com"], a[href*="lmctruck.com"], a[href*="gmpartsdirect.com"]')).toHaveCount(0);
  await expect(page.getByTestId('gdzie-kupic-parts-all').locator('a[href*="tag=gmt400pl-20"]')).toHaveCount(9);
  await expect(page.getByText(/RockAuto/).first()).toBeVisible();
  expect(await noHScroll(page)).toBeLessThanOrEqual(1);
});

test('drzewko: numer OE → sklepy PL → zakup w Polsce', async ({ page }) => {
  await page.goto(BASE + '/poradniki/gdzie-kupic');
  await answer(page, 'A2', 'Masz numer OE');
  await answer(page, 'T4', 'Sklepy w Polsce');
  await answer(page, 'R1', 'Kup w Polsce');
  await expect(page.getByTestId('guide-node-kind')).toContainText('Rozwiązanie');
  expect(await noHScroll(page)).toBeLessThanOrEqual(1);
});

test('drzewko: RockAuto → alternatywa EU', async ({ page }) => {
  await page.goto(BASE + '/poradniki/gdzie-kupic');
  await answer(page, 'T8', 'RockAuto');
  await expect(page.getByText(/12\.08\.2026/).first()).toBeVisible();
  await answer(page, 'T6', 'Sklepy w Europie');
  expect(await noHScroll(page)).toBeLessThanOrEqual(1);
});

test('diagnoza linkuje do przewodnika Gdzie kupić części', async ({ page }) => {
  await page.goto(BASE + '/diagnoza');
  const link = page.getByRole('link', { name: /Gdzie kupić części — drzewko decyzyjne/ }).first();
  await expect(link).toHaveAttribute('href', '/poradniki/gdzie-kupic');
});
