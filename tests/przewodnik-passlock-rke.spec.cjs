// Przewodnik Passlock + RKE/BCM: drzewko decyzyjne od SECURITY do planu,
// grafiki blueprint, części z linkami afiliacyjnymi. Brak przewijania w bok.
const { test, expect } = require('@playwright/test');
const BASE = process.env.UX_BASE || 'http://127.0.0.1:3100';
const { answer } = require('./helpers/guide.cjs');
const noHScroll = page => page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);

test('przewodnik /poradniki/passlock-rke-bcm: hero, drzewko, grafiki, części', async ({ page }) => {
  const res = await page.goto(BASE + '/poradniki/passlock-rke-bcm');
  expect(res.status()).toBe(200);
  await expect(page.getByRole('heading', { level: 1, name: /Passlock \+ RKE\/BCM GMT400/ })).toBeVisible();
  await expect(page.getByTestId('guide-tree')).toBeVisible();
  await expect(page.getByTestId('guide-graphic').first()).toBeVisible();
  await expect(page.getByText('Schemat poglądowy (ilustracja techniczna, nie zdjęcie).').first()).toBeVisible();
  await expect(page.getByTestId('passlock-parts-all').locator('a[href*="tag=gmt400pl-20"]')).toHaveCount(8);
  await expect(page.getByTestId('passlock-tools-all').locator('a[href*="tag=gmt400pl-20"]')).toHaveCount(6);
  await expect(page.getByRole('heading', { name: 'Wartości i procedury ze źródłami' })).toBeVisible();
  await expect(page.getByText(/P1626/).first()).toBeVisible();
  await expect(page.getByText(/AU0/).first()).toBeVisible();
  expect(await noHScroll(page)).toBeLessThanOrEqual(1);
});

test('drzewko: SECURITY → relearn 3 × 10 → diagnostyka', async ({ page }) => {
  await page.goto(BASE + '/poradniki/passlock-rke-bcm');
  await answer(page, 'A2', 'Relearn po wymianie');
  await answer(page, 'T3', 'Relearn 3 × 10 krok po kroku');
  await answer(page, 'T4', 'Relearn nie działa');
  expect(await noHScroll(page)).toBeLessThanOrEqual(1);
});

test('drzewko: pilot AU0 → programowanie → plan kompletu', async ({ page }) => {
  await page.goto(BASE + '/poradniki/passlock-rke-bcm');
  await answer(page, 'A5', 'Pilot RKE AU0');
  await answer(page, 'T12', 'Programowanie pilotów AU0 przez DLC');
  await answer(page, 'R4', 'Plan: nowy pilot AU0');
  await expect(page.getByTestId('guide-node-kind')).toContainText('Rozwiązanie');
  const part = page.getByTestId('guide-part-pilot-16245100');
  await expect(part).toHaveAttribute('href', /amazon\.de\/s\?k=.*tag=gmt400pl-20/);
  expect(await noHScroll(page)).toBeLessThanOrEqual(1);
});

test('diagnoza linkuje do przewodnika Passlock + RKE/BCM', async ({ page }) => {
  await page.goto(BASE + '/diagnoza');
  const link = page.getByRole('link', { name: /Passlock \+ RKE\/BCM — drzewko decyzyjne/ }).first();
  await expect(link).toHaveAttribute('href', '/poradniki/passlock-rke-bcm');
});
