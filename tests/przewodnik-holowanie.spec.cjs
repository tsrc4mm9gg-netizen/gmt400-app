// Przewodnik holowania i 14-bolt: drzewko decyzyjne, grafiki blueprint,
// części z linkami afiliacyjnymi. Brak przewijania w bok.
const { test, expect } = require('@playwright/test');
const BASE = process.env.UX_BASE || 'http://127.0.0.1:3100';
const { answer } = require('./helpers/guide.cjs');
const noHScroll = page => page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);

test('przewodnik /poradniki/holowanie-14-bolt: hero, drzewko, grafiki, części', async ({ page }) => {
  const res = await page.goto(BASE + '/poradniki/holowanie-14-bolt');
  expect(res.status()).toBe(200);
  await expect(page.getByRole('heading', { level: 1, name: /Holowanie i tylny most 14-bolt GMT400/ })).toBeVisible();
  await expect(page.getByTestId('guide-tree')).toBeVisible();
  await expect(page.getByTestId('guide-graphic').first()).toBeVisible();
  await expect(page.getByText('Schemat poglądowy (ilustracja techniczna, nie zdjęcie).').first()).toBeVisible();
  await expect(page.getByTestId('holowanie-parts-all').locator('a[href*="tag=gmt400pl-20"]')).toHaveCount(12);
  await expect(page.getByTestId('holowanie-tools-all').locator('a[href*="tag=gmt400pl-20"]')).toHaveCount(10);
  await expect(page.getByRole('heading', { name: 'Wartości i procedury ze źródłami' })).toBeVisible();
  await expect(page.getByText(/GCWR/).first()).toBeVisible();
  expect(await noHScroll(page)).toBeLessThanOrEqual(1);
});

test('drzewko: ile wolno → masy/GCWR → nacisk na hak', async ({ page }) => {
  await page.goto(BASE + '/poradniki/holowanie-14-bolt');
  await answer(page, 'A1', 'Ile wolno holować? Najpierw masy, potem przyczepa');
  await answer(page, 'C1', 'Masy, GCWR i RPO pakietu holowniczego');
  await answer(page, 'C2', 'Nacisk na hak i rozłożenie ładunku');
  expect(await noHScroll(page)).toBeLessThanOrEqual(1);
});

test('drzewko: swap → checklista dawcy → plan SF', async ({ page }) => {
  await page.goto(BASE + '/poradniki/holowanie-14-bolt');
  await answer(page, 'A5', 'Swap na 14-bolt: kiedy ma sens?');
  await answer(page, 'C10', 'Swap 10-bolt → 14-bolt SF: checklista dawcy');
  await answer(page, 'R3', 'Plan: swap na 14-bolt SF 6-śrubowy');
  await expect(page.getByTestId('guide-node-kind')).toContainText('Rozwiązanie');
  const part = page.getByTestId('guide-part-uszczelka-14sf');
  await expect(part).toHaveAttribute('href', /amazon\.de\/s\?k=.*tag=gmt400pl-20/);
  expect(await noHScroll(page)).toBeLessThanOrEqual(1);
});

test('diagnoza i indeks linkują do przewodnika holowania', async ({ page }) => {
  await page.goto(BASE + '/diagnoza');
  const link = page.getByRole('link', { name: /Holowanie i tylny most 14-bolt — drzewko decyzyjne/ }).first();
  await expect(link).toHaveAttribute('href', '/poradniki/holowanie-14-bolt');
  await page.goto(BASE + '/poradniki');
  const card = page.locator('[data-testid="guide-card"][data-guide-slug="holowanie-14-bolt"]');
  await expect(card).toHaveAttribute('href', '/poradniki/holowanie-14-bolt');
});
