// Przewodnik skanera diagnostycznego GMT400: drzewko, grafiki, sprzęt afiliacyjny.
const { test, expect } = require('@playwright/test');
const BASE = process.env.UX_BASE || 'http://127.0.0.1:3100';
const { answer } = require('./helpers/guide.cjs');
const noHScroll = page => page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);

test('przewodnik /poradniki/skaner-diagnostyczny: hero, drzewko, grafiki, sprzęt', async ({ page }) => {
  const res = await page.goto(BASE + '/poradniki/skaner-diagnostyczny');
  expect(res.status()).toBe(200);
  await expect(page.getByRole('heading', { level: 1, name: /Skaner diagnostyczny do GMT400/ })).toBeVisible();
  await expect(page.getByTestId('guide-tree')).toBeVisible();
  await expect(page.getByTestId('guide-graphic').first()).toBeVisible();
  await expect(page.getByTestId('skaner-diagnostyczny-parts-all').locator('a[href*="tag=gmt400pl-20"]')).toHaveCount(7);
  await expect(page.getByTestId('skaner-diagnostyczny-tools-all').locator('a[href*="tag=gmt400pl-20"]')).toHaveCount(4);
  await expect(page.getByText(/J1850 VPW/).first()).toBeVisible();
  expect(await noHScroll(page)).toBeLessThanOrEqual(1);
});

test('drzewko: rocznik → 1996-2000 → dongle', async ({ page }) => {
  await page.goto(BASE + '/poradniki/skaner-diagnostyczny');
  await answer(page, 'A1', 'Rocznik i złącze');
  await answer(page, 'B3', '1996–2000: OBD-II J1850 VPW');
  await answer(page, 'D1', 'Dongle Bluetooth + aplikacja');
  expect(await noHScroll(page)).toBeLessThanOrEqual(1);
});

test('diagnoza linkuje do przewodnika skanera', async ({ page }) => {
  await page.goto(BASE + '/diagnoza');
  const link = page.getByRole('link', { name: /Skaner diagnostyczny — drzewko decyzyjne/ }).first();
  await expect(link).toHaveAttribute('href', '/poradniki/skaner-diagnostyczny');
});
