// Przewodnik DRAC/VSSB: kalkulator DIP, drzewko decyzyjne, grafiki,
// części z linkami afiliacyjnymi. Brak przewijania w bok.
const { test, expect } = require('@playwright/test');
const BASE = process.env.UX_BASE || 'http://127.0.0.1:3100';
const { answer } = require('./helpers/guide.cjs');
const noHScroll = page => page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);

test('przewodnik /poradniki/drac-vssb: hero, kalkulator, drzewko, grafiki, części', async ({ page }) => {
  const res = await page.goto(BASE + '/poradniki/drac-vssb');
  expect(res.status()).toBe(200);
  await expect(page.getByRole('heading', { level: 1, name: /DRAC\/VSSB/ })).toBeVisible();
  await expect(page.getByTestId('drac-calculator')).toBeVisible();
  // Domyślnie 235/75R15 + 3,42: przykład z forum, DIP 1011010.
  await expect(page.getByTestId('drac-dip')).toHaveText('1011010');
  await expect(page.getByTestId('drac-dip-bank2')).toHaveText('0100101');
  await expect(page.getByTestId('guide-tree')).toBeVisible();
  await expect(page.getByTestId('guide-graphic').first()).toBeVisible();
  await expect(page.getByText('Schemat poglądowy (ilustracja techniczna, nie zdjęcie).').first()).toBeVisible();
  await expect(page.getByTestId('drac-parts-all').locator('a[href*="tag=gmt400pl-20"]')).toHaveCount(8);
  await expect(page.getByTestId('drac-tools-all').locator('a[href*="tag=gmt400pl-20"]')).toHaveCount(8);
  await expect(page.getByRole('heading', { name: 'Wartości i przykłady ze źródeł' })).toBeVisible();
  expect(await noHScroll(page)).toBeLessThanOrEqual(1);
});

test('kalkulator: 275/60R15 + 3,42 daje DIP 1010111, walidacja odrzuca złe dane', async ({ page }) => {
  await page.goto(BASE + '/poradniki/drac-vssb');
  await page.getByTestId('drac-width').fill('275');
  await page.getByTestId('drac-profile').fill('60');
  await expect(page.getByTestId('drac-dip')).toHaveText('1010111');
  await expect(page.getByTestId('drac-error-pct')).toContainText('+0,44%');
  await page.getByTestId('drac-axle').fill('9');
  await expect(page.getByTestId('drac-errors')).toContainText('Przełożenie mostu');
  await page.getByTestId('drac-axle').fill('3,42');
  await page.getByTestId('drac-hardware').selectOption('cluster-88-91');
  await expect(page.getByTestId('drac-no-dip')).toBeVisible();
  expect(await noHScroll(page)).toBeLessThanOrEqual(1);
});

test('drzewko: opony/most → dane → kalkulator → moduł → weryfikacja → finał', async ({ page }) => {
  await page.goto(BASE + '/poradniki/drac-vssb');
  await answer(page, 'A1', 'Błąd po zmianie opon');
  await answer(page, 'T1', 'Pomiar błędu z GPS');
  await answer(page, 'T3', 'Dane wejściowe');
  await answer(page, 'T4', 'Kalkulator DIP');
  await answer(page, 'T9', 'Moduł 1992–1995');
  await answer(page, 'T7', 'Weryfikacja po zmianie');
  await answer(page, 'R1', 'moduł DRAC/VSSB skalibrowany');
  await expect(page.getByTestId('guide-node-kind')).toContainText('Rozwiązanie');
  expect(await noHScroll(page)).toBeLessThanOrEqual(1);
});

test('diagnoza i narzędzia linkują do przewodnika DRAC/VSSB', async ({ page }) => {
  await page.goto(BASE + '/diagnoza');
  const link = page.getByRole('link', { name: /DRAC\/VSSB — drzewko decyzyjne/ }).first();
  await expect(link).toHaveAttribute('href', '/poradniki/drac-vssb');
  await page.goto(BASE + '/narzedzia');
  const tool = page.getByRole('link', { name: /Kalkulator DIP DRAC\/VSSB/ }).first();
  await expect(tool).toHaveAttribute('href', '/poradniki/drac-vssb#kalkulator-dip');
});
