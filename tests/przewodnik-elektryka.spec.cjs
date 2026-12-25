// Przewodnik Elektryka i masy: drzewko decyzyjne od objawu do planu,
// grafiki blueprint, części z linkami afiliacyjnymi. Brak przewijania w bok.
const { test, expect } = require('@playwright/test');
const BASE = process.env.UX_BASE || 'http://127.0.0.1:3100';
const { answer } = require('./helpers/guide.cjs');
const noHScroll = page => page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);

test('przewodnik /poradniki/elektryka-masy: hero, drzewko, grafiki, części', async ({ page }) => {
  const res = await page.goto(BASE + '/poradniki/elektryka-masy');
  expect(res.status()).toBe(200);
  await expect(page.getByRole('heading', { level: 1, name: /Elektryka i masy GMT400/ })).toBeVisible();
  await expect(page.getByTestId('guide-tree')).toBeVisible();
  await expect(page.getByTestId('guide-graphic').first()).toBeVisible();
  await expect(page.getByText('Schemat poglądowy (ilustracja techniczna, nie zdjęcie).').first()).toBeVisible();
  await expect(page.getByTestId('elektryka-parts-all').locator('a[href*="tag=gmt400pl-20"]')).toHaveCount(8);
  await expect(page.getByTestId('elektryka-tools-all').locator('a[href*="tag=gmt400pl-20"]')).toHaveCount(7);
  await expect(page.getByRole('heading', { name: 'Wartości i procedury ze źródłami' })).toBeVisible();
  await expect(page.getByText(/50 mA/).first()).toBeVisible();
  expect(await noHScroll(page)).toBeLessThanOrEqual(1);
});

test('drzewko: szalone wskazówki → licznik → plan', async ({ page }) => {
  await page.goto(BASE + '/poradniki/elektryka-masy');
  await answer(page, 'A1', 'Szalone wskazówki i licznik');
  await answer(page, 'C4', 'Licznik: zasilanie, masa, wtyczka');
  await answer(page, 'R1', 'Plan: szalone wskazówki');
  await expect(page.getByTestId('guide-node-kind')).toContainText('Rozwiązanie');
  expect(await noHScroll(page)).toBeLessThanOrEqual(1);
});

test('drzewko: słaby rozruch → spadek napięcia → masy główne', async ({ page }) => {
  await page.goto(BASE + '/poradniki/elektryka-masy');
  await answer(page, 'A2', 'Słaby rozruch mimo dobrego akumulatora');
  await answer(page, 'C1', 'Test spadku napięcia — metoda');
  await answer(page, 'C3', 'Masy silnik–rama–kabina: czyszczenie');
  await answer(page, 'R2', 'Plan: masy główne');
  const part = page.getByTestId('guide-part-tasma-masowa');
  await expect(part).toHaveAttribute('href', /amazon\.de\/s\?k=.*tag=gmt400pl-20/);
  expect(await noHScroll(page)).toBeLessThanOrEqual(1);
});

test('diagnoza linkuje do przewodnika elektryki i mas', async ({ page }) => {
  await page.goto(BASE + '/diagnoza');
  const link = page.getByRole('link', { name: /Elektryka i masy — drzewko decyzyjne/ }).first();
  await expect(link).toHaveAttribute('href', '/poradniki/elektryka-masy');
});
