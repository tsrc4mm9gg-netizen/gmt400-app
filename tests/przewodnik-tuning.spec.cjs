// Przewodnik Tuning: drzewko decyzyjne od celu do planu, grafiki blueprint,
// części z linkami afiliacyjnymi. Brak przewijania w bok.
const { test, expect } = require('@playwright/test');
const BASE = process.env.UX_BASE || 'http://127.0.0.1:3100';
const { answer } = require('./helpers/guide.cjs');
const noHScroll = page => page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);

test('przewodnik /poradniki/tuning: hero, drzewko, grafiki, części', async ({ page }) => {
  const res = await page.goto(BASE + '/poradniki/tuning');
  expect(res.status()).toBe(200);
  await expect(page.getByRole('heading', { level: 1, name: /Tuning GMT400/ })).toBeVisible();
  await expect(page.getByTestId('guide-tree')).toBeVisible();
  await expect(page.getByTestId('guide-graphic').first()).toBeVisible();
  await expect(page.getByText('Schemat poglądowy (ilustracja techniczna, nie zdjęcie).').first()).toBeVisible();
  await expect(page.getByTestId('tuning-parts-all').locator('a[href*="tag=gmt400pl-20"]')).toHaveCount(8);
  await expect(page.getByTestId('tuning-tools-all').locator('a[href*="tag=gmt400pl-20"]')).toHaveCount(7);
  await expect(page.getByRole('heading', { name: 'Wartości i realne przyrosty ze źródłami' })).toBeVisible();
  await expect(page.getByText(/255 hp/).first()).toBeVisible();
  expect(await noHScroll(page)).toBeLessThanOrEqual(1);
});

test('drzewko: Vortec → wałek → plan średni', async ({ page }) => {
  await page.goto(BASE + '/poradniki/tuning');
  await answer(page, 'A2', 'Vortec 1996–2000 — co działa na L31');
  await answer(page, 'T5', 'Wałek rozrządu Vortec — limit wzniosu głowic');
  await answer(page, 'R2', 'plan średni — wałek, sprężyny i 0411');
  await expect(page.getByTestId('guide-node-kind')).toContainText('Rozwiązanie');
  const part = page.getByTestId('guide-part-walek-comp-08-501-8');
  await expect(part).toHaveAttribute('href', /amazon\.de\/s\?k=.*tag=gmt400pl-20/);
  expect(await noHScroll(page)).toBeLessThanOrEqual(1);
});

test('drzewko: czego unikać → STOP chip-box', async ({ page }) => {
  await page.goto(BASE + '/poradniki/tuning');
  await answer(page, 'A4', 'Czego unikać — chip-boxy, stożki i „+30 KM”');
  await answer(page, 'R5', 'STOP — zakupy, których nie robić');
  await expect(page.getByTestId('guide-node-kind')).toContainText('Rozwiązanie');
  expect(await noHScroll(page)).toBeLessThanOrEqual(1);
});

test('diagnoza linkuje do przewodnika Tuning', async ({ page }) => {
  await page.goto(BASE + '/diagnoza');
  const link = page.getByRole('link', { name: /Tuning — drzewko decyzyjne/ }).first();
  await expect(link).toHaveAttribute('href', '/poradniki/tuning');
});
