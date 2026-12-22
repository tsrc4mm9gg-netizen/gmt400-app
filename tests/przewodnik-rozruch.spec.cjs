// Przewodnik Rozruch i ładowanie: drzewko decyzyjne od objawu do rozwiązania,
// grafiki blueprint, części z linkami afiliacyjnymi. Brak przewijania w bok.
const { test, expect } = require('@playwright/test');
const BASE = process.env.UX_BASE || 'http://127.0.0.1:3100';
const { answer, back } = require('./helpers/guide.cjs');
const noHScroll = page => page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);

test('przewodnik /poradniki/rozruch-ladowanie: hero, drzewko, grafiki, części', async ({ page }) => {
  const res = await page.goto(BASE + '/poradniki/rozruch-ladowanie');
  expect(res.status()).toBe(200);
  await expect(page.getByRole('heading', { level: 1, name: /Rozruch i ładowanie/ })).toBeVisible();
  await expect(page.getByTestId('guide-tree')).toBeVisible();
  await expect(page.getByTestId('guide-graphic').first()).toBeVisible();
  await expect(page.getByText('Schemat poglądowy (ilustracja techniczna, nie zdjęcie).').first()).toBeVisible();
  await expect(page.getByTestId('rozruch-parts-all').locator('a[href*="tag=gmt400pl-20"]')).toHaveCount(10);
  await expect(page.getByTestId('rozruch-tools-all').locator('a[href*="tag=gmt400pl-20"]')).toHaveCount(8);
  await expect(page.getByRole('heading', { name: 'Wartości zweryfikowane w manualu GM 1999' })).toBeVisible();
  await expect(page.getByText(/13–16 V/).first()).toBeVisible();
  expect(await noHScroll(page)).toBeLessThanOrEqual(1);
});

test('drzewko: klika i kręci wolno → spadki napięcia → kable i masy', async ({ page }) => {
  await page.goto(BASE + '/poradniki/rozruch-ladowanie');
  await answer(page, 'A2', 'Klika, kręci wolno');
  await answer(page, 'T2', 'Spadki napięcia przy kręceniu');
  await answer(page, 'R2', 'Klemy, kable i masy');
  await expect(page.getByTestId('guide-node-kind')).toContainText('Rozwiązanie');
  const part = page.getByTestId('guide-part-kable-akumulatora');
  await expect(part).toHaveAttribute('href', /amazon\.de\/s\?k=.*tag=gmt400pl-20/);
  await back(page, 'Spadki napięcia przy kręceniu');
  expect(await noHScroll(page)).toBeLessThanOrEqual(1);
});

test('drzewko: pada na postoju → pobór → namierzanie obwodu', async ({ page }) => {
  await page.goto(BASE + '/poradniki/rozruch-ladowanie');
  await answer(page, 'A4', 'Akumulator pada na postoju');
  await answer(page, 'T4', 'Pobór prądu na postoju');
  await answer(page, 'R5', 'Pobór na postoju — namierzanie obwodu');
  await expect(page.getByTestId('guide-node-kind')).toContainText('Rozwiązanie');
  expect(await noHScroll(page)).toBeLessThanOrEqual(1);
});

test('diagnoza linkuje do przewodnika Rozruch i ładowanie', async ({ page }) => {
  await page.goto(BASE + '/diagnoza');
  const link = page.getByRole('link', { name: /Rozruch i ładowanie — drzewko decyzyjne/ }).first();
  await expect(link).toHaveAttribute('href', '/poradniki/rozruch-ladowanie');
});
