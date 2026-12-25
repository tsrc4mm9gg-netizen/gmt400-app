// Przewodnik historia/wersje/konwersje: drzewko, grafiki blueprint, części afiliacyjne.
const { test, expect } = require('@playwright/test');
const BASE = process.env.UX_BASE || 'http://127.0.0.1:3100';
const { answer } = require('./helpers/guide.cjs');
const noHScroll = page => page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);

test('przewodnik /poradniki/historia-wersje-konwersje: hero, drzewko, grafiki, części', async ({ page }) => {
  const res = await page.goto(BASE + '/poradniki/historia-wersje-konwersje');
  expect(res.status()).toBe(200);
  await expect(page.getByRole('heading', { level: 1, name: /Historia, wersje i konwersje GMT400/ })).toBeVisible();
  await expect(page.getByTestId('guide-tree')).toBeVisible();
  await expect(page.getByTestId('guide-graphic').first()).toBeVisible();
  await expect(page.getByTestId('historia-konwersje-parts-all').locator('a[href*="tag=gmt400pl-20"]')).toHaveCount(16);
  await expect(page.getByTestId('historia-konwersje-tools-all').locator('a[href*="tag=gmt400pl-20"]')).toHaveCount(10);
  await expect(page.getByText(/Escalade/).first()).toBeVisible();
  expect(await noHScroll(page)).toBeLessThanOrEqual(1);
});

test('drzewko: grille → swap → plan', async ({ page }) => {
  await page.goto(BASE + '/poradniki/historia-wersje-konwersje');
  await answer(page, 'A3', 'Grille i reflektory');
  await answer(page, 'B1', 'Swap grille');
  await answer(page, 'R1', 'Plan: grille i światła');
  await expect(page.getByTestId('guide-node-kind')).toContainText('Rozwiązanie');
  await expect(page.getByTestId('guide-part-grille-94')).toHaveAttribute('href', /amazon\.de\/s\?k=.*tag=gmt400pl-20/);
  expect(await noHScroll(page)).toBeLessThanOrEqual(1);
});

test('drzewko: 14-bolt → szczegóły swapu → plan', async ({ page }) => {
  await page.goto(BASE + '/poradniki/historia-wersje-konwersje');
  await answer(page, 'B6', 'Most 14-bolt');
  await answer(page, 'C6', 'Swap 10-bolt');
  await answer(page, 'R6', 'Plan: swap na 14-bolt');
  await expect(page.getByTestId('guide-node-kind')).toContainText('Rozwiązanie');
  expect(await noHScroll(page)).toBeLessThanOrEqual(1);
});

test('diagnoza linkuje do przewodnika historii i konwersji', async ({ page }) => {
  await page.goto(BASE + '/diagnoza');
  const link = page.getByRole('link', { name: /Historia, wersje i konwersje — drzewko decyzyjne/ }).first();
  await expect(link).toHaveAttribute('href', '/poradniki/historia-wersje-konwersje');
});
