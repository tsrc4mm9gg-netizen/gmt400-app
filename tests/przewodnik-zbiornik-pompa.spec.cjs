// Przewodnik Zbiornik i pompa paliwa: drzewko, grafiki blueprint, części afiliacyjne.
const { test, expect } = require('@playwright/test');
const BASE = process.env.UX_BASE || 'http://127.0.0.1:3100';
const { answer } = require('./helpers/guide.cjs');
const noHScroll = page => page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);

test('przewodnik /poradniki/zbiornik-pompa-paliwa: hero, drzewko, grafiki, części', async ({ page }) => {
  const res = await page.goto(BASE + '/poradniki/zbiornik-pompa-paliwa');
  expect(res.status()).toBe(200);
  await expect(page.getByRole('heading', { level: 1, name: /Zbiornik i pompa paliwa GMT400/ })).toBeVisible();
  await expect(page.getByTestId('guide-tree')).toBeVisible();
  await expect(page.getByTestId('guide-graphic').first()).toBeVisible();
  await expect(page.getByTestId('zbiornik-pompa-parts-all').locator('a[href*="tag=gmt400pl-20"]')).toHaveCount(12);
  await expect(page.getByTestId('zbiornik-pompa-tools-all').locator('a[href*="tag=gmt400pl-20"]')).toHaveCount(10);
  await expect(page.getByText(/P0461/).first()).toBeVisible();
  expect(await noHScroll(page)).toBeLessThanOrEqual(1);
});

test('drzewko: wskazówka → pomiar sendera → plan', async ({ page }) => {
  await page.goto(BASE + '/poradniki/zbiornik-pompa-paliwa');
  await answer(page, 'A1', 'Wskazówka paliwa kłamie albo kody P0461–P0463');
  await answer(page, 'B1', 'Pomiar sendera: 5 V, zworka i pływak');
  await answer(page, 'R1', 'Plan: wskazówka paliwa i sender');
  await expect(page.getByTestId('guide-node-kind')).toContainText('Rozwiązanie');
  await expect(page.getByTestId('guide-part-czujnik-poziomu')).toHaveAttribute('href', /amazon\.de\/s\?k=.*tag=gmt400pl-20/);
  expect(await noHScroll(page)).toBeLessThanOrEqual(1);
});

test('drzewko: wymiana modułu → opuszczanie baku → plan', async ({ page }) => {
  await page.goto(BASE + '/poradniki/zbiornik-pompa-paliwa');
  await answer(page, 'A4', 'Planuję wymianę pompy lub modułu');
  await answer(page, 'B6', 'Dostęp: opuszczanie baku krokami');
  await answer(page, 'R2', 'Plan: wymiana pompy / modułu');
  await expect(page.getByTestId('guide-node-kind')).toContainText('Rozwiązanie');
  await expect(page.getByText(/13 N·m/).first()).toBeVisible();
  expect(await noHScroll(page)).toBeLessThanOrEqual(1);
});

test('diagnoza linkuje do przewodnika Zbiornik i pompa paliwa', async ({ page }) => {
  await page.goto(BASE + '/diagnoza');
  const link = page.getByRole('link', { name: /Zbiornik i pompa paliwa — drzewko decyzyjne/ }).first();
  await expect(link).toHaveAttribute('href', '/poradniki/zbiornik-pompa-paliwa');
});
