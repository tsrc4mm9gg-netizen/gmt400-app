// Przewodnik Tips & tricks: drzewko decyzyjne od triku do planu, grafiki
// blueprint, części z linkami afiliacyjnymi. Brak przewijania w bok.
const { test, expect } = require('@playwright/test');
const BASE = process.env.UX_BASE || 'http://127.0.0.1:3100';
const { answer } = require('./helpers/guide.cjs');
const noHScroll = page => page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);

test('przewodnik /poradniki/tips-tricks: hero, drzewko, grafiki, części', async ({ page }) => {
  const res = await page.goto(BASE + '/poradniki/tips-tricks');
  expect(res.status()).toBe(200);
  await expect(page.getByRole('heading', { level: 1, name: /Tips & tricks GMT400/ })).toBeVisible();
  await expect(page.getByTestId('guide-tree')).toBeVisible();
  await expect(page.getByTestId('guide-graphic').first()).toBeVisible();
  await expect(page.getByText('Schemat poglądowy (ilustracja techniczna, nie zdjęcie).').first()).toBeVisible();
  await expect(page.getByTestId('tips-tricks-parts-all').locator('a[href*="tag=gmt400pl-20"]')).toHaveCount(8);
  await expect(page.getByTestId('tips-tricks-tools-all').locator('a[href*="tag=gmt400pl-20"]')).toHaveCount(7);
  await expect(page.getByRole('heading', { name: 'Wartości i procedury ze źródłami' })).toBeVisible();
  await expect(page.getByText(/B3031/).first()).toBeVisible();
  expect(await noHScroll(page)).toBeLessThanOrEqual(1);
});

test('drzewko: PassLock → relearn → diagnostyka', async ({ page }) => {
  await page.goto(BASE + '/poradniki/tips-tricks');
  await answer(page, 'A5', 'SECURITY miga, silnik gaśnie — PassLock');
  await answer(page, 'T7', 'PassLock relearn krok po kroku');
  await answer(page, 'T8', 'PassLock: relearn nie działa');
  expect(await noHScroll(page)).toBeLessThanOrEqual(1);
});

test('drzewko: co wozić → zestaw do wożenia', async ({ page }) => {
  await page.goto(BASE + '/poradniki/tips-tricks');
  await answer(page, 'A3', 'Co wozić w GMT400');
  await answer(page, 'R1', 'Plan: zestaw do wożenia w GMT400');
  await expect(page.getByTestId('guide-node-kind')).toContainText('Rozwiązanie');
  const part = page.getByTestId('guide-part-modul-icm');
  await expect(part).toHaveAttribute('href', /amazon\.de\/s\?k=.*tag=gmt400pl-20/);
  expect(await noHScroll(page)).toBeLessThanOrEqual(1);
});

test('diagnoza linkuje do przewodnika Tips & tricks', async ({ page }) => {
  await page.goto(BASE + '/diagnoza');
  const link = page.getByRole('link', { name: /Tips & tricks — drzewko decyzyjne/ }).first();
  await expect(link).toHaveAttribute('href', '/poradniki/tips-tricks');
});
