// Przewodnik Paliwo CSFI: drzewko decyzyjne od objawu do rozwiązania,
// grafiki blueprint, części z linkami afiliacyjnymi, linki do kodów.
// Brak przewijania w bok.
const { test, expect } = require('@playwright/test');
const BASE = process.env.UX_BASE || 'http://127.0.0.1:3100';
const noHScroll = page => page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);

test('przewodnik /poradniki/paliwo-csfi: hero, drzewko, grafiki, części', async ({ page }) => {
  const res = await page.goto(BASE + '/poradniki/paliwo-csfi');
  expect(res.status()).toBe(200);
  await expect(page.getByRole('heading', { level: 1, name: /Paliwo CSFI Vortec/ })).toBeVisible();
  await expect(page.getByTestId('guide-tree')).toBeVisible();
  await expect(page.getByTestId('guide-graphic').first()).toBeVisible();
  await expect(page.getByText('Schemat poglądowy (ilustracja techniczna, nie zdjęcie).').first()).toBeVisible();
  await expect(page.getByTestId('paliwo-parts-all').locator('a[href*="tag=gmt400pl-20"]')).toHaveCount(13);
  await expect(page.getByTestId('paliwo-tools-all').locator('a[href*="tag=gmt400pl-20"]')).toHaveCount(10);
  await expect(page.getByRole('heading', { name: 'Wartości zweryfikowane w manualu GM i biuletynie' })).toBeVisible();
  await expect(page.getByText('60–66 psi (415–455 kPa)').first()).toBeVisible();
  expect(await noHScroll(page)).toBeLessThanOrEqual(1);
});

test('drzewko: trudny rozruch → dobijanie → spadek ciśnienia → regulator z linkiem', async ({ page }) => {
  await page.goto(BASE + '/poradniki/paliwo-csfi');
  await page.getByTestId('guide-answer-A1').click();
  await page.getByTestId('guide-answer-H1').click();
  await page.getByTestId('guide-answer-C4').click();
  await expect(page.getByTestId('guide-node-title')).toContainText('spada po wyłączeniu');
  await page.getByTestId('guide-answer-R4').click();
  await expect(page.getByTestId('guide-node-title')).toContainText('regulator ciśnienia');
  await expect(page.getByTestId('guide-node-kind')).toContainText('Rozwiązanie');
  const part = page.getByTestId('guide-part-regulator');
  await expect(part).toHaveAttribute('href', /amazon\.de\/dp\/B005OVBYH8\?tag=gmt400pl-20/);
  await page.getByTestId('guide-back').click();
  await expect(page.getByTestId('guide-node-title')).toContainText('spada po wyłączeniu');
  expect(await noHScroll(page)).toBeLessThanOrEqual(1);
});

test('drzewko: kody P0171+P0174 → bilans wtrysków → poppet TSB → konwersja MFI', async ({ page }) => {
  await page.goto(BASE + '/poradniki/paliwo-csfi');
  await page.getByTestId('guide-answer-A4').click();
  await page.getByTestId('guide-answer-K1').click();
  await page.getByTestId('guide-answer-K2').click();
  await expect(page.getByTestId('guide-node-title')).toContainText('P0171 + P0174');
  await expect(page.getByTestId('guide-links').getByRole('link', { name: 'Kod P0171' })).toHaveAttribute('href', '/kody-obd/p0171');
  await page.getByTestId('guide-answer-C5').click();
  await expect(page.getByText('±1,5 psi (10 kPa) od średniej').first()).toBeVisible();
  await page.getByTestId('guide-answer-T1').click();
  await expect(page.getByTestId('guide-node-title')).toContainText('TSB 00-06-04-003B');
  await page.getByTestId('guide-answer-R5').click();
  await expect(page.getByTestId('guide-node-title')).toContainText('Konwersja CSFI');
  const mfi = page.getByTestId('guide-part-mfi-v8');
  await expect(mfi).toHaveAttribute('href', /amazon\.de\/dp\/B000NW8EU8\?tag=gmt400pl-20/);
  expect(await noHScroll(page)).toBeLessThanOrEqual(1);
});

test('diagnoza linkuje do przewodnika Paliwo CSFI', async ({ page }) => {
  await page.goto(BASE + '/diagnoza');
  const link = page.getByRole('link', { name: /Paliwo CSFI Vortec — drzewko decyzyjne/ });
  await expect(link).toHaveAttribute('href', '/poradniki/paliwo-csfi');
});

test('karta kodu P0171 linkuje do przewodnika Paliwo CSFI', async ({ page }) => {
  await page.goto(BASE + '/kody-obd/p0171');
  const link = page.getByRole('link', { name: /paliwo CSFI krok po kroku/i }).first();
  await expect(link).toHaveAttribute('href', '/poradniki/paliwo-csfi');
});
