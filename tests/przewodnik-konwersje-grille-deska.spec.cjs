// Przewodnik konwersji grille i deski: drzewko decyzyjne, grafiki blueprint,
// części z linkami afiliacyjnymi. Brak przewijania w bok.
const { test, expect } = require('@playwright/test');
const BASE = process.env.UX_BASE || 'http://127.0.0.1:3100';
const { answer } = require('./helpers/guide.cjs');
const noHScroll = page => page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);

test('przewodnik /poradniki/konwersje-grille-deska: hero, drzewko, grafiki, części', async ({ page }) => {
  const res = await page.goto(BASE + '/poradniki/konwersje-grille-deska');
  expect(res.status()).toBe(200);
  await expect(page.getByRole('heading', { level: 1, name: /Konwersje grille i deski GMT400/ })).toBeVisible();
  await expect(page.getByTestId('guide-tree')).toBeVisible();
  await expect(page.getByTestId('guide-graphic').first()).toBeVisible();
  await expect(page.getByText(/Schemat poglądowy \(ilustracja techniczna, nie zdjęcie/).first()).toBeVisible();
  await expect(page.getByTestId('konwersje-parts-all').locator('a[href*="tag=gmt400pl-20"]')).toHaveCount(12);
  await expect(page.getByTestId('konwersje-tools-all').locator('a[href*="tag=gmt400pl-20"]')).toHaveCount(8);
  await expect(page.getByRole('heading', { name: 'Zamienność i wartości ze źródłami' })).toBeVisible();
  await expect(page.getByRole('rowheader', { name: 'Core support' })).toBeVisible();
  expect(await noHScroll(page)).toBeLessThanOrEqual(1);
});

test('drzewko: grille generacje → core support → plan 1994+', async ({ page }) => {
  await page.goto(BASE + '/poradniki/konwersje-grille-deska');
  await answer(page, 'A2', 'Grille między generacjami: 1988–1993 ↔ 1994–1998');
  await answer(page, 'C2', 'Core support, filler i wsporniki zderzaka');
  await answer(page, 'R1', 'Plan: grille 1994–1998 na aucie 1988–1993');
  await expect(page.getByTestId('guide-node-kind')).toContainText('Rozwiązanie');
  const part = page.getByTestId('guide-part-filler-94');
  await expect(part).toHaveAttribute('href', /amazon\.de\/s\?k=.*tag=gmt400pl-20/);
  expect(await noHScroll(page)).toBeLessThanOrEqual(1);
});

test('drzewko: deska przez granicę → VIN → checklista dawcy', async ({ page }) => {
  await page.goto(BASE + '/poradniki/konwersje-grille-deska');
  await answer(page, 'A7', 'Bezpieczeństwo, VIN, prawo PL i koszty');
  await answer(page, 'C9', 'VIN plate: zakaz przenoszenia tabliczki i prawo PL ogólnie');
  await answer(page, 'C12', 'Checklista dawcy deski');
  await expect(page.getByRole('heading', { name: /Checklista dawcy deski/ }).first()).toBeVisible();
  expect(await noHScroll(page)).toBeLessThanOrEqual(1);
});

test('diagnoza i indeks linkują do przewodnika konwersji', async ({ page }) => {
  await page.goto(BASE + '/diagnoza');
  const link = page.getByRole('link', { name: /Konwersje grille i deski — drzewko decyzyjne/ }).first();
  await expect(link).toHaveAttribute('href', '/poradniki/konwersje-grille-deska');
  await page.goto(BASE + '/poradniki');
  const card = page.locator('[data-testid="guide-card"][data-guide-slug="konwersje-grille-deska"]');
  await expect(card).toHaveAttribute('href', '/poradniki/konwersje-grille-deska');
});
