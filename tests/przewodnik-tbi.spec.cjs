// Przewodnik TBI: drzewko decyzyjne od objawu do planu, grafiki
// blueprint, części z linkami afiliacyjnymi. Brak przewijania w bok.
const { test, expect } = require('@playwright/test');
const BASE = process.env.UX_BASE || 'http://127.0.0.1:3100';
const { answer } = require('./helpers/guide.cjs');
const noHScroll = page => page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);

test('przewodnik /poradniki/tbi: hero, drzewko, grafiki, części', async ({ page }) => {
  const res = await page.goto(BASE + '/poradniki/tbi');
  expect(res.status()).toBe(200);
  await expect(page.getByRole('heading', { level: 1, name: /TBI GMT400 1988–1995/ })).toBeVisible();
  await expect(page.getByTestId('guide-tree')).toBeVisible();
  await expect(page.getByTestId('guide-graphic').first()).toBeVisible();
  await expect(page.getByText('Schemat poglądowy (ilustracja techniczna, nie zdjęcie).').first()).toBeVisible();
  await expect(page.getByTestId('tbi-parts-all').locator('a[href*="tag=gmt400pl-20"]')).toHaveCount(8);
  await expect(page.getByTestId('tbi-tools-all').locator('a[href*="tag=gmt400pl-20"]')).toHaveCount(7);
  await expect(page.getByRole('heading', { name: 'Wartości i procedury ze źródłami' })).toBeVisible();
  await expect(page.getByText(/9–13 psi/).first()).toBeVisible();
  expect(await noHScroll(page)).toBeLessThanOrEqual(1);
});

test('drzewko: wysoki jałowy → IAC → plan', async ({ page }) => {
  await page.goto(BASE + '/poradniki/tbi');
  await answer(page, 'A2', 'Wysoki lub nierówny jałowy');
  await answer(page, 'C4', 'IAC: czyszczenie, reset i minimalny jałowy');
  await answer(page, 'R2', 'Plan: wysoki / nierówny jałowy');
  await expect(page.getByTestId('guide-node-kind')).toContainText('Rozwiązanie');
  expect(await noHScroll(page)).toBeLessThanOrEqual(1);
});

test('drzewko: nie odpala → ciśnienie paliwa → plan', async ({ page }) => {
  await page.goto(BASE + '/poradniki/tbi');
  await answer(page, 'A1', 'Kręci, ale nie odpala');
  await answer(page, 'C1', 'Pompa, przekaźnik i ciśnienie 9–13 psi');
  await answer(page, 'R3', 'Plan: paliwo i ciśnienie 9–13 psi');
  const part = page.getByTestId('guide-part-filtr-paliwa-tbi');
  await expect(part).toHaveAttribute('href', /amazon\.de\/s\?k=.*tag=gmt400pl-20/);
  expect(await noHScroll(page)).toBeLessThanOrEqual(1);
});

test('diagnoza linkuje do przewodnika TBI', async ({ page }) => {
  await page.goto(BASE + '/diagnoza');
  const link = page.getByRole('link', { name: /TBI 1988–1995 — drzewko decyzyjne/ }).first();
  await expect(link).toHaveAttribute('href', '/poradniki/tbi');
});
