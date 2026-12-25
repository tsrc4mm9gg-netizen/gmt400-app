// Przewodnik Skrzynie i swapy: drzewko decyzyjne 700R4 TV / 4L80-E /
// NV3500-NV4500, grafiki blueprint, części z linkami afiliacyjnymi.
// Brak przewijania w bok.
const { test, expect } = require('@playwright/test');
const BASE = process.env.UX_BASE || 'http://127.0.0.1:3100';
const { answer } = require('./helpers/guide.cjs');
const noHScroll = page => page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);

test('przewodnik /poradniki/skrzynie-swapy: hero, drzewko, grafiki, części', async ({ page }) => {
  const res = await page.goto(BASE + '/poradniki/skrzynie-swapy');
  expect(res.status()).toBe(200);
  await expect(page.getByRole('heading', { level: 1, name: /Skrzynie i swapy GMT400/ })).toBeVisible();
  await expect(page.getByTestId('guide-tree')).toBeVisible();
  await expect(page.getByTestId('guide-graphic').first()).toBeVisible();
  await expect(page.getByText('Schemat poglądowy (ilustracja techniczna, nie zdjęcie).').first()).toBeVisible();
  await expect(page.getByTestId('skrzynie-parts-all').locator('a[href*="tag=gmt400pl-20"]')).toHaveCount(15);
  await expect(page.getByTestId('skrzynie-tools-all').locator('a[href*="tag=gmt400pl-20"]')).toHaveCount(6);
  await expect(page.getByRole('heading', { name: 'Wartości i przełożenia ze źródłami' })).toBeVisible();
  await expect(page.getByText(/1 3\/32/).first()).toBeVisible();
  expect(await noHScroll(page)).toBeLessThanOrEqual(1);
});

test('drzewko: 700R4 objawy → zasada TV → regulacja → plan', async ({ page }) => {
  await page.goto(BASE + '/poradniki/skrzynie-swapy');
  await answer(page, 'A2', '700R4 źle zmienia biegi');
  await answer(page, 'T2', 'Linka TV to nie kickdown');
  await answer(page, 'T3', 'Regulacja zapadkowa linki TV');
  await answer(page, 'R1', 'Plan: ustaw linkę TV 700R4');
  await expect(page.getByTestId('guide-node-kind')).toContainText('Rozwiązanie');
  expect(await noHScroll(page)).toBeLessThanOrEqual(1);
});

test('drzewko: swap 4L80-E → elektronika → plan 4x4 z częścią afiliacyjną', async ({ page }) => {
  await page.goto(BASE + '/poradniki/skrzynie-swapy');
  await answer(page, 'A4', 'Swap 4L60-E → 4L80-E');
  await answer(page, 'T9', '4L80-E elektronika');
  await answer(page, 'R5', 'Plan: swap 4L80-E w GMT400 4x4');
  const part = page.getByTestId('guide-part-konwerter-4l80e');
  await expect(part).toHaveAttribute('href', /amazon\.de\/s\?k=.*tag=gmt400pl-20/);
  expect(await noHScroll(page)).toBeLessThanOrEqual(1);
});

test('drzewko: manual NV4500 → plan z olejem GL-4', async ({ page }) => {
  await page.goto(BASE + '/poradniki/skrzynie-swapy');
  await answer(page, 'A5', 'Manual swap: NV3500 czy NV4500?');
  await answer(page, 'T11', 'NV4500: wersje GM');
  await answer(page, 'R7', 'Plan: swap NV4500 do GMT400');
  const part = page.getByTestId('guide-part-olej-nv4500');
  await expect(part).toHaveAttribute('href', /amazon\.de\/s\?k=.*tag=gmt400pl-20/);
  expect(await noHScroll(page)).toBeLessThanOrEqual(1);
});

test('diagnoza linkuje do przewodnika Skrzynie i swapy', async ({ page }) => {
  await page.goto(BASE + '/diagnoza');
  const link = page.getByRole('link', { name: /Skrzynie i swapy — drzewko decyzyjne/ }).first();
  await expect(link).toHaveAttribute('href', '/poradniki/skrzynie-swapy');
});
