// Przewodnik Kierownica i zawieszenie: drzewko od objawu „auto pływa”
// przez test dry park do naprawy i geometrii, grafiki blueprint, części.
// Brak przewijania w bok.
const { test, expect } = require('@playwright/test');
const BASE = process.env.UX_BASE || 'http://127.0.0.1:3100';
const { answer } = require('./helpers/guide.cjs');
const noHScroll = page => page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);

test('przewodnik /poradniki/kierownica-zawieszenie: hero, drzewko, grafiki, części', async ({ page }) => {
  const res = await page.goto(BASE + '/poradniki/kierownica-zawieszenie');
  expect(res.status()).toBe(200);
  await expect(page.getByRole('heading', { level: 1, name: /Luz w układzie kierowniczym/ })).toBeVisible();
  await expect(page.getByTestId('guide-tree')).toBeVisible();
  await expect(page.getByTestId('guide-graphic').first()).toBeVisible();
  await expect(page.getByText('Schemat poglądowy (ilustracja techniczna, nie zdjęcie).').first()).toBeVisible();
  await expect(page.getByTestId('kierownica-parts-all').locator('a[href*="tag=gmt400pl-20"]')).toHaveCount(14);
  await expect(page.getByTestId('kierownica-tools-all').locator('a[href*="tag=gmt400pl-20"]')).toHaveCount(8);
  await expect(page.getByRole('heading', { name: 'Luzy graniczne, momenty i geometria ze źródeł' })).toBeVisible();
  await expect(page.getByText('max 2 mm (0,078 in)').first()).toBeVisible();
  expect(await noHScroll(page)).toBeLessThanOrEqual(1);
});

test('drzewko: luz → dry park → idler → wymiana', async ({ page }) => {
  await page.goto(BASE + '/poradniki/kierownica-zawieszenie');
  await answer(page, 'T1', 'Luz na kierownicy');
  await answer(page, 'A1', 'Test dry park');
  await answer(page, 'C1', 'Pitman i idler');
  await answer(page, 'R1', 'Wymiana pitmana i idlera');
  await expect(page.getByTestId('guide-node-kind')).toContainText('Rozwiązanie');
  expect(await noHScroll(page)).toBeLessThanOrEqual(1);
});

test('drzewko: stukanie → sworznie → warianty → geometria', async ({ page }) => {
  await page.goto(BASE + '/poradniki/kierownica-zawieszenie');
  await answer(page, 'T3', 'Stukanie i klikanie');
  await answer(page, 'C3', 'Sworznie wahaczy');
  await answer(page, 'R3', 'Sworznie: trzy warianty');
  await answer(page, 'R7', 'Geometria kół po naprawie');
  await expect(page.getByTestId('guide-node-kind')).toContainText('Rozwiązanie');
  expect(await noHScroll(page)).toBeLessThanOrEqual(1);
});

test('diagnoza linkuje do przewodnika Kierownica i zawieszenie', async ({ page }) => {
  await page.goto(BASE + '/diagnoza');
  const link = page.getByRole('link', { name: /Kierownica i zawieszenie — drzewko decyzyjne/ }).first();
  await expect(link).toHaveAttribute('href', '/poradniki/kierownica-zawieszenie');
});
