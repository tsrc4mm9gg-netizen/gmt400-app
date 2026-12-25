// Przewodnik HVAC: drzewko decyzyjne od objawu do rozwiązania,
// grafiki blueprint, części z linkami afiliacyjnymi. Brak przewijania w bok.
const { test, expect } = require('@playwright/test');
const BASE = process.env.UX_BASE || 'http://127.0.0.1:3100';
const { answer } = require('./helpers/guide.cjs');
const noHScroll = page => page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);

test('przewodnik /poradniki/hvac: hero, drzewko, grafiki, części', async ({ page }) => {
  const res = await page.goto(BASE + '/poradniki/hvac');
  expect(res.status()).toBe(200);
  await expect(page.getByRole('heading', { level: 1, name: /HVAC/ })).toBeVisible();
  await expect(page.getByTestId('guide-tree')).toBeVisible();
  await expect(page.getByTestId('guide-graphic').first()).toBeVisible();
  await expect(page.getByText('Schemat poglądowy (ilustracja techniczna, nie zdjęcie).').first()).toBeVisible();
  await expect(page.getByTestId('hvac-parts-all').locator('a[href*="tag=gmt400pl-20"]')).toHaveCount(12);
  await expect(page.getByTestId('hvac-tools-all').locator('a[href*="tag=gmt400pl-20"]')).toHaveCount(8);
  await expect(page.getByRole('heading', { name: 'Wartości i momenty z manuala GM 1999 tom 1' })).toBeVisible();
  await expect(page.getByText(/604-107/).first()).toBeVisible();
  expect(await noHScroll(page)).toBeLessThanOrEqual(1);
});

test('drzewko: klikanie → test siłownika → wymiana finał', async ({ page }) => {
  await page.goto(BASE + '/poradniki/hvac');
  await answer(page, 'A1', 'Klikanie pod deską');
  await answer(page, 'T2', 'Test siłownika');
  await answer(page, 'T3', 'Wymiana siłownika');
  await answer(page, 'R1', 'siłownik trybu/temperatury wymieniony');
  await expect(page.getByTestId('guide-node-kind')).toContainText('Rozwiązanie');
  const part = page.getByTestId('guide-part-silownik-604107');
  await expect(part).toHaveAttribute('href', 'https://www.amazon.de/dp/B001C6OYF8?tag=gmt400pl-20');
  expect(await noHScroll(page)).toBeLessThanOrEqual(1);
});

test('drzewko: nie grzeje → test ogrzewania → nagrzewnica finał', async ({ page }) => {
  await page.goto(BASE + '/poradniki/hvac');
  await answer(page, 'A3', 'Nie grzeje');
  await answer(page, 'T5', 'Test ogrzewania');
  await answer(page, 'T6', 'Nagrzewnica: zapchana');
  await answer(page, 'R5', 'nagrzewnica przepłukana');
  await expect(page.getByTestId('guide-node-kind')).toContainText('Rozwiązanie');
  expect(await noHScroll(page)).toBeLessThanOrEqual(1);
});

test('diagnoza linkuje do przewodnika HVAC', async ({ page }) => {
  await page.goto(BASE + '/diagnoza');
  const link = page.getByRole('link', { name: /HVAC — drzewko decyzyjne/ }).first();
  await expect(link).toHaveAttribute('href', '/poradniki/hvac');
});
