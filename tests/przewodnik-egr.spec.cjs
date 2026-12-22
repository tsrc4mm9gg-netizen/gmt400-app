// Przewodnik EGR: drzewko decyzyjne od kodu do rozwiązania,
// grafiki blueprint, części z linkami afiliacyjnymi, linki do kodów.
// Brak przewijania w bok.
const { test, expect } = require('@playwright/test');
const BASE = process.env.UX_BASE || 'http://127.0.0.1:3100';
const { answer, back } = require('./helpers/guide.cjs');
const noHScroll = page => page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);

test('przewodnik /poradniki/egr: hero, drzewko, grafiki, części', async ({ page }) => {
  const res = await page.goto(BASE + '/poradniki/egr');
  expect(res.status()).toBe(200);
  await expect(page.getByRole('heading', { level: 1, name: /EGR Vortec/ })).toBeVisible();
  await expect(page.getByTestId('guide-tree')).toBeVisible();
  await expect(page.getByTestId('guide-graphic').first()).toBeVisible();
  await expect(page.getByText('Schemat poglądowy (ilustracja techniczna, nie zdjęcie).').first()).toBeVisible();
  await expect(page.getByTestId('egr-parts-all').locator('a[href*="tag=gmt400pl-20"]')).toHaveCount(9);
  await expect(page.getByTestId('egr-tools-all').locator('a[href*="tag=gmt400pl-20"]')).toHaveCount(8);
  await expect(page.getByRole('heading', { name: 'Wartości zweryfikowane w manualu GM 1999' })).toBeVisible();
  await expect(page.getByText('10 N·m → 25 N·m (18 lb-ft)').first()).toBeVisible();
  expect(await noHScroll(page)).toBeLessThanOrEqual(1);
});

test('drzewko: P0401 → odczyt kodów → test przepływu → kanały → czyszczenie', async ({ page }) => {
  await page.goto(BASE + '/poradniki/egr');
  await answer(page, 'A1');
  await answer(page, 'K1');
  await expect(page.getByTestId('guide-node-title')).toContainText('freeze frame');
  await answer(page, 'C1');
  await expect(page.getByTestId('guide-node-title')).toContainText('Test przepływu');
  await answer(page, 'C4');
  await expect(page.getByTestId('guide-node-title')).toContainText('Inspekcja kanałów');
  await answer(page, 'R1');
  await expect(page.getByTestId('guide-node-title')).toContainText('Czyszczenie kanałów');
  await expect(page.getByTestId('guide-node-kind')).toContainText('Rozwiązanie');
  const part = page.getByTestId('guide-part-uszczelka-kolnierza');
  await expect(part).toHaveAttribute('href', /amazon\.de\/s\?k=.*tag=gmt400pl-20/);
  await back(page);
  await expect(page.getByTestId('guide-node-title')).toContainText('Inspekcja kanałów');
  expect(await noHScroll(page)).toBeLessThanOrEqual(1);
});

test('drzewko: delete → prawo → pełna instrukcja', async ({ page }) => {
  await page.goto(BASE + '/poradniki/egr');
  await answer(page, 'A5');
  await answer(page, 'D2');
  await expect(page.getByTestId('guide-node-title')).toContainText('konsekwencje prawne');
  await answer(page, 'R4');
  await expect(page.getByTestId('guide-node-title')).toContainText('pełna instrukcja');
  expect(await noHScroll(page)).toBeLessThanOrEqual(1);
});

test('diagnoza linkuje do przewodnika EGR', async ({ page }) => {
  await page.goto(BASE + '/diagnoza');
  const link = page.getByRole('link', { name: /EGR Vortec — drzewko decyzyjne/ });
  await expect(link).toHaveAttribute('href', '/poradniki/egr');
});

test('karta kodu P0401 linkuje do przewodnika EGR', async ({ page }) => {
  await page.goto(BASE + '/kody-obd/p0401');
  const link = page.getByRole('link', { name: /EGR krok po kroku/i }).first();
  await expect(link).toHaveAttribute('href', '/poradniki/egr');
});
