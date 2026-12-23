// Przewodnik LS swap: drzewko decyzyjne od decyzji do rozwiązania,
// grafiki blueprint, części z linkami afiliacyjnymi. Brak przewijania w bok.
const { test, expect } = require('@playwright/test');
const BASE = process.env.UX_BASE || 'http://127.0.0.1:3100';
const { answer } = require('./helpers/guide.cjs');
const noHScroll = page => page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);

test('przewodnik /poradniki/ls-swap: hero, drzewko, grafiki, części', async ({ page }) => {
  const res = await page.goto(BASE + '/poradniki/ls-swap');
  expect(res.status()).toBe(200);
  await expect(page.getByRole('heading', { level: 1, name: /LS swap w GMT400/ })).toBeVisible();
  await expect(page.getByTestId('guide-tree')).toBeVisible();
  await expect(page.getByTestId('guide-graphic').first()).toBeVisible();
  await expect(page.getByText('Schemat poglądowy (ilustracja techniczna, nie zdjęcie).').first()).toBeVisible();
  await expect(page.getByTestId('ls-swap-parts-all').locator('a[href*="tag=gmt400pl-20"]')).toHaveCount(15);
  await expect(page.getByTestId('ls-swap-tools-all').locator('a[href*="tag=gmt400pl-20"]')).toHaveCount(7);
  await expect(page.getByRole('heading', { name: /Wartości, koszty i niepewności/ })).toBeVisible();
  await expect(page.getByText(/58 psi/).first()).toBeVisible();
  expect(await noHScroll(page)).toBeLessThanOrEqual(1);
});

test('drzewko: silnik → identyfikacja dawcy → checklista zakupu', async ({ page }) => {
  await page.goto(BASE + '/poradniki/ls-swap');
  await answer(page, 'A2', 'Wybór silnika');
  await answer(page, 'T2', 'Identyfikacja dawcy');
  await answer(page, 'R5', 'Checklista zakupu kompletnego dawcy');
  await expect(page.getByTestId('guide-node-kind')).toContainText('Rozwiązanie');
  const part = page.getByTestId('guide-part-mocowania-2wd');
  await expect(part).toHaveAttribute('href', /amazon\.de\/s\?k=.*tag=gmt400pl-20/);
  expect(await noHScroll(page)).toBeLessThanOrEqual(1);
});

test('drzewko: koszty i formalności → formalności PL → odbiór', async ({ page }) => {
  await page.goto(BASE + '/poradniki/ls-swap');
  await answer(page, 'A7', 'Koszty i formalności w Polsce');
  await answer(page, 'T10', 'Formalności w Polsce');
  await answer(page, 'R8', 'Odbiór drogowy i formalności');
  await expect(page.getByTestId('guide-node-kind')).toContainText('Rozwiązanie');
  await expect(page.getByText(/nie porada prawna/).first()).toBeVisible();
  expect(await noHScroll(page)).toBeLessThanOrEqual(1);
});

test('diagnoza linkuje do przewodnika LS swap', async ({ page }) => {
  await page.goto(BASE + '/diagnoza');
  const link = page.getByRole('link', { name: /LS swap — drzewko decyzyjne/ }).first();
  await expect(link).toHaveAttribute('href', '/poradniki/ls-swap');
});
