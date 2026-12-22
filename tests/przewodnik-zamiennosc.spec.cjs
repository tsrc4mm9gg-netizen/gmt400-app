// Przewodnik Zamienność części: drzewko decyzyjne od pytania „czy pasuje?”
// do werdyktu, grafiki blueprint, przykłady numerów. Brak przewijania w bok.
const { test, expect } = require('@playwright/test');
const BASE = process.env.UX_BASE || 'http://127.0.0.1:3100';
const { answer, back } = require('./helpers/guide.cjs');
const noHScroll = page => page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);

test('przewodnik /poradniki/zamiennosc: hero, drzewko, grafiki, części', async ({ page }) => {
  const res = await page.goto(BASE + '/poradniki/zamiennosc');
  expect(res.status()).toBe(200);
  await expect(page.getByRole('heading', { level: 1, name: /Zamienność części/ })).toBeVisible();
  await expect(page.getByTestId('guide-tree')).toBeVisible();
  await expect(page.getByTestId('guide-graphic').first()).toBeVisible();
  await expect(page.getByText('Schemat poglądowy (ilustracja techniczna, nie zdjęcie).').first()).toBeVisible();
  await expect(page.getByTestId('zamiennosc-parts-all').locator('a[href*="tag=gmt400pl-20"]')).toHaveCount(4);
  await expect(page.getByTestId('zamiennosc-tools-all').locator('a[href*="tag=gmt400pl-20"]')).toHaveCount(6);
  await expect(page.getByRole('heading', { name: 'Kryteria i wartości ze źródeł' })).toBeVisible();
  await expect(page.getByText('ZWERYFIKUJ NUMER — bez danych nie kupuj')).toBeVisible();
  expect(await noHScroll(page)).toBeLessThanOrEqual(1);
});

test('drzewko: skrzynia automatyczna → 1995 z przeróbką', async ({ page }) => {
  await page.goto(BASE + '/poradniki/zamiennosc');
  await answer(page, 'T2', 'Skrzynie automatyczne');
  await answer(page, 'R2', 'PASUJE Z PRZERÓBKĄ');
  await expect(page.getByTestId('guide-node-kind')).toContainText('Rozwiązanie');
  expect(await noHScroll(page)).toBeLessThanOrEqual(1);
});

test('drzewko: nieznany dawca → SPID → zweryfikuj numer', async ({ page }) => {
  await page.goto(BASE + '/poradniki/zamiennosc');
  await answer(page, 'A1', 'Ustal dawcę i biorcę');
  await answer(page, 'C2', 'Odczyt SPID');
  await answer(page, 'R4', 'ZWERYFIKUJ NUMER');
  await expect(page.getByTestId('guide-node-kind')).toContainText('Rozwiązanie');
  expect(await noHScroll(page)).toBeLessThanOrEqual(1);
});

test('diagnoza i narzędzie czy-pasuje linkują do przewodnika Zamienność', async ({ page }) => {
  await page.goto(BASE + '/diagnoza');
  const link = page.getByRole('link', { name: /Zamienność części — drzewko decyzyjne/ }).first();
  await expect(link).toHaveAttribute('href', '/poradniki/zamiennosc');
  await page.goto(BASE + '/narzedzia/czy-ta-czesc-pasuje');
  const tool = page.getByRole('link', { name: /przewodnik Zamienność części/ }).first();
  await expect(tool).toHaveAttribute('href', '/poradniki/zamiennosc');
});
