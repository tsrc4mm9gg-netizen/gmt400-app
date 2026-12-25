// Przewodnik urwanych śrub kolektora wydechowego: drzewko decyzyjne,
// grafiki blueprint, części z linkami afiliacyjnymi. Brak przewijania w bok.
const { test, expect } = require('@playwright/test');
const BASE = process.env.UX_BASE || 'http://127.0.0.1:3100';
const { answer } = require('./helpers/guide.cjs');
const noHScroll = page => page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);

test('przewodnik /poradniki/sruby-kolektora-wydechowego: hero, drzewko, grafiki, części', async ({ page }) => {
  const res = await page.goto(BASE + '/poradniki/sruby-kolektora-wydechowego');
  expect(res.status()).toBe(200);
  await expect(page.getByRole('heading', { level: 1, name: /Urwane śruby kolektora wydechowego GMT400/ })).toBeVisible();
  await expect(page.getByTestId('guide-tree')).toBeVisible();
  await expect(page.getByTestId('guide-graphic').first()).toBeVisible();
  await expect(page.getByText('Schemat poglądowy (ilustracja techniczna, nie zdjęcie).').first()).toBeVisible();
  await expect(page.getByTestId('sruby-parts-all').locator('a[href*="tag=gmt400pl-20"]')).toHaveCount(12);
  await expect(page.getByTestId('sruby-tools-all').locator('a[href*="tag=gmt400pl-20"]')).toHaveCount(10);
  await expect(page.getByRole('heading', { name: 'Wartości i procedury ze źródłami' })).toBeVisible();
  await expect(page.getByText(/15 N·m/).first()).toBeVisible();
  expect(await noHScroll(page)).toBeLessThanOrEqual(1);
});

test('drzewko: tykanie na zimno → potwierdzenie → demontaż', async ({ page }) => {
  await page.goto(BASE + '/poradniki/sruby-kolektora-wydechowego');
  await answer(page, 'A1', 'Tykanie na zimno, cichnie po rozgrzaniu');
  await answer(page, 'C1', 'Potwierdzenie wycieku: oględziny, sadza, papier');
  await answer(page, 'C2', 'Demontaż kolektora bez urywania kolejnych śrub');
  expect(await noHScroll(page)).toBeLessThanOrEqual(1);
});

test('drzewko: kikut na równo → spawanie nakrętki → gwint', async ({ page }) => {
  await page.goto(BASE + '/poradniki/sruby-kolektora-wydechowego');
  await answer(page, 'A5', 'Kikut na równo albo poniżej powierzchni głowicy');
  await answer(page, 'C4', 'Spawanie nakrętki na kikut (MIG)');
  await answer(page, 'C7', 'Gwint w głowicy: czyszczenie albo wkładka');
  await answer(page, 'C9', 'Montaż: kolejność, moment, threadlock czy anti-seize');
  await answer(page, 'R1', 'Plan: Vortec 5.0/5.7 (1996–2000)');
  await expect(page.getByTestId('guide-node-kind')).toContainText('Rozwiązanie');
  const part = page.getByTestId('guide-part-uszczelka-vortec');
  await expect(part).toHaveAttribute('href', /amazon\.de\/s\?k=.*tag=gmt400pl-20/);
  expect(await noHScroll(page)).toBeLessThanOrEqual(1);
});

test('diagnoza i EVAP linkują do przewodnika śrub kolektora', async ({ page }) => {
  await page.goto(BASE + '/diagnoza');
  const link = page.getByRole('link', { name: /Urwane śruby kolektora wydechowego — drzewko decyzyjne/ }).first();
  await expect(link).toHaveAttribute('href', '/poradniki/sruby-kolektora-wydechowego');
  await page.goto(BASE + '/poradniki/evap-wydech');
  await answer(page, 'A4', 'Tykanie kolektora na zimno, cichnie po rozgrzaniu');
  await expect(page.getByRole('link', { name: /urwane śruby kolektora \(pełna procedura\)/i }).first()).toHaveAttribute('href', '/poradniki/sruby-kolektora-wydechowego');
});
