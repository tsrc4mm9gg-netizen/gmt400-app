// Przewodnik Konwersja CSFI→MPFI: drzewko decyzyjne od objawu do montażu,
// grafiki blueprint, części z linkami afiliacyjnymi, linki zwrotne.
// Brak przewijania w bok.
const { test, expect } = require('@playwright/test');
const BASE = process.env.UX_BASE || 'http://127.0.0.1:3100';
const noHScroll = page => page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);

test('przewodnik /poradniki/konwersja-mpfi: hero, drzewko, grafiki, części', async ({ page }) => {
  const res = await page.goto(BASE + '/poradniki/konwersja-mpfi');
  expect(res.status()).toBe(200);
  await expect(page.getByRole('heading', { level: 1, name: /Konwersja CSFI→MPFI/ })).toBeVisible();
  await expect(page.getByTestId('guide-tree')).toBeVisible();
  await expect(page.getByTestId('guide-graphic').first()).toBeVisible();
  await expect(page.getByText('Schemat poglądowy (ilustracja techniczna, nie zdjęcie).').first()).toBeVisible();
  await expect(page.getByTestId('mpfi-parts-all').locator('a[href*="tag=gmt400pl-20"]')).toHaveCount(13);
  await expect(page.getByTestId('mpfi-tools-all').locator('a[href*="tag=gmt400pl-20"]')).toHaveCount(10);
  await expect(page.getByText('5 N·m → 10 N·m (44 → 89 lb-in)').first()).toBeVisible();
  expect(await noHScroll(page)).toBeLessThanOrEqual(1);
});

test('drzewko: objawy → kody → ciśnienie → bilans → TSB → zestaw V8', async ({ page }) => {
  await page.goto(BASE + '/poradniki/konwersja-mpfi');
  await page.getByTestId('guide-answer-A1').click();
  await page.getByTestId('guide-answer-K1').click();
  await expect(page.getByTestId('guide-node-title')).toContainText('P0300, P0171, P0174');
  await page.getByTestId('guide-answer-C1').click();
  await expect(page.getByTestId('guide-tree').locator('td', { hasText: '60–66 psi (415–455 kPa)' }).first()).toBeVisible();
  await page.getByTestId('guide-answer-C2').click();
  await expect(page.getByTestId('guide-tree').locator('td', { hasText: '±1,5 psi (10 kPa) od średniej' }).first()).toBeVisible();
  await page.getByTestId('guide-answer-D1').click();
  await expect(page.getByTestId('guide-node-title')).toContainText('najpierw czyszczenie');
  await page.getByTestId('guide-answer-D2').click();
  await page.getByTestId('guide-answer-Z1').click();
  const part = page.getByTestId('guide-part-mpfi-v8');
  await expect(part).toHaveAttribute('href', /amazon\.de\/dp\/B000NW8EU8\?tag=gmt400pl-20/);
  expect(await noHScroll(page)).toBeLessThanOrEqual(1);
});

test('drzewko: montaż → momenty → rozruch → skan → finał', async ({ page }) => {
  await page.goto(BASE + '/poradniki/konwersja-mpfi');
  await page.getByTestId('guide-answer-Z1').click();
  await page.getByTestId('guide-answer-Z2').click();
  await page.getByTestId('guide-answer-P1').click();
  await page.getByTestId('guide-answer-P2').click();
  await page.getByTestId('guide-answer-R1').click();
  await page.getByTestId('guide-answer-R2').click();
  await page.getByTestId('guide-answer-R3').click();
  await page.getByTestId('guide-answer-W1').click();
  await page.getByTestId('guide-answer-W2').click();
  await page.getByTestId('guide-answer-W3').click();
  await expect(page.getByTestId('guide-node-title')).toContainText('Momenty dokręcania');
  await page.getByTestId('guide-answer-W4').click();
  await page.getByTestId('guide-answer-S1').click();
  await page.getByTestId('guide-answer-S2').click();
  await page.getByTestId('guide-answer-F1').click();
  await expect(page.getByTestId('guide-node-kind')).toContainText('Rozwiązanie');
  expect(await noHScroll(page)).toBeLessThanOrEqual(1);
});

test('diagnoza i przewodnik Paliwo linkują do konwersji MPFI', async ({ page }) => {
  await page.goto(BASE + '/diagnoza');
  const link = page.getByRole('link', { name: /Konwersja CSFI→MPFI — drzewko decyzyjne/ });
  await expect(link).toHaveAttribute('href', '/poradniki/konwersja-mpfi');
  await page.goto(BASE + '/poradniki/paliwo-csfi');
  const back = page.getByRole('link', { name: 'Przewodnik: konwersja CSFI→MPFI' }).first();
  await expect(back).toHaveAttribute('href', '/poradniki/konwersja-mpfi');
});
