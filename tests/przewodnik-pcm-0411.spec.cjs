// Przewodnik Swap PCM 0411: drzewko decyzyjne, grafiki blueprint,
// części afiliacyjne, bramka STOP bez manuala dawcy. Brak przewijania w bok.
const { test, expect } = require('@playwright/test');
const BASE = process.env.UX_BASE || 'http://127.0.0.1:3100';
const { answer, back } = require('./helpers/guide.cjs');
const noHScroll = page => page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);

test('przewodnik /poradniki/pcm-0411: hero, drzewko, grafiki, części', async ({ page }) => {
  const res = await page.goto(BASE + '/poradniki/pcm-0411');
  expect(res.status()).toBe(200);
  await expect(page.getByRole('heading', { level: 1, name: /Swap PCM 0411/ })).toBeVisible();
  await expect(page.getByTestId('guide-tree')).toBeVisible();
  await expect(page.getByTestId('guide-graphic').first()).toBeVisible();
  await expect(page.getByTestId('pcm-0411-parts-all').locator('a[href*="tag=gmt400pl-20"]')).toHaveCount(6);
  await expect(page.getByText(/12200411/).first()).toBeVisible();
  await expect(page.getByText(/NIEZWERYFIKOWANE/).first()).toBeVisible();
  expect(await noHScroll(page)).toBeLessThanOrEqual(1);
});

test('drzewko: pinout → brak manuala dawcy → STOP', async ({ page }) => {
  await page.goto(BASE + '/poradniki/pcm-0411');
  await answer(page, 'A4', 'Pinout i przepinanie');
  await answer(page, 'R4', 'STOP');
  await expect(page.getByTestId('guide-node-kind')).toContainText('Rozwiązanie');
  expect(await noHScroll(page)).toBeLessThanOrEqual(1);
});

test('drzewko: identyfikacja → 1996–1997 → inwentaryzacja Black Box', async ({ page }) => {
  await page.goto(BASE + '/poradniki/pcm-0411');
  await answer(page, 'A2', 'Identyfikacja auta');
  await answer(page, 'T3', 'Roczniki 1996');
  await expect(page.getByText(/6E-487/).first()).toBeVisible();
  await answer(page, 'T9', 'Inwentaryzacja Black Box');
  await back(page, 'Roczniki 1996');
  expect(await noHScroll(page)).toBeLessThanOrEqual(1);
});

test('diagnoza linkuje do przewodnika Swap PCM 0411', async ({ page }) => {
  await page.goto(BASE + '/diagnoza');
  const link = page.getByRole('link', { name: /Swap PCM 0411 — drzewko decyzyjne/ }).first();
  await expect(link).toHaveAttribute('href', '/poradniki/pcm-0411');
});
