// Przewodnik Felgi i opony: drzewko decyzyjne od decyzji do rozwiązania,
// grafiki blueprint, części z linkami afiliacyjnymi. Brak przewijania w bok.
const { test, expect } = require('@playwright/test');
const BASE = process.env.UX_BASE || 'http://127.0.0.1:3100';
const noHScroll = page => page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
const answer = async (page, id, title) => {
  await expect(async () => {
    const btn = page.getByTestId(`guide-answer-${id}`).first();
    if (await btn.isVisible().catch(() => false)) await btn.click({ timeout: 2000 }).catch(() => {});
    await expect(page.getByTestId('guide-node-title')).toContainText(title, { timeout: 2000 });
  }).toPass({ timeout: 30000 });
};

test('przewodnik /poradniki/felgi-opony: hero, drzewko, grafiki, części', async ({ page }) => {
  const res = await page.goto(BASE + '/poradniki/felgi-opony');
  expect(res.status()).toBe(200);
  await expect(page.getByRole('heading', { level: 1, name: /Felgi i opony/ })).toBeVisible();
  await expect(page.getByTestId('guide-tree')).toBeVisible();
  await expect(page.getByTestId('guide-graphic').first()).toBeVisible();
  await expect(page.getByText('Schemat poglądowy (ilustracja techniczna, nie zdjęcie).').first()).toBeVisible();
  await expect(page.getByTestId('felgi-opony-parts-all').locator('a[href*="tag=gmt400pl-20"]')).toHaveCount(6);
  await expect(page.getByTestId('felgi-opony-tools-all').locator('a[href*="tag=gmt400pl-20"]')).toHaveCount(7);
  await expect(page.getByRole('heading', { name: 'Wartości zweryfikowane w manualu GM 1999' })).toBeVisible();
  await expect(page.getByText(/170 N·m/).first()).toBeVisible();
  expect(await noHScroll(page)).toBeLessThanOrEqual(1);
});

test('drzewko: największa opona → 285 bez lifta → finał', async ({ page }) => {
  await page.goto(BASE + '/poradniki/felgi-opony');
  await answer(page, 'A4', 'Największa opona bez lifta');
  await answer(page, 'T5', '285/75R16 bez lifta');
  await answer(page, 'R4', '285/75R16 bez lifta');
  await expect(page.getByTestId('guide-node-kind')).toContainText('Rozwiązanie');
  expect(await noHScroll(page)).toBeLessThanOrEqual(1);
});

test('drzewko: montaż → momenty → finał z nakrętkami Dorman', async ({ page }) => {
  await page.goto(BASE + '/poradniki/felgi-opony');
  await answer(page, 'A6', 'Montaż, ciśnienie, rotacja i zapas');
  await answer(page, 'T10', 'Montaż koła i momenty');
  await answer(page, 'R7', 'montaż końcowy');
  await expect(page.getByTestId('guide-node-kind')).toContainText('Rozwiązanie');
  const part = page.getByTestId('guide-part-nakretki-dorman');
  await expect(part).toHaveAttribute('href', /amazon\.de\/s\?k=.*tag=gmt400pl-20/);
  expect(await noHScroll(page)).toBeLessThanOrEqual(1);
});

test('diagnoza linkuje do przewodnika Felgi i opony', async ({ page }) => {
  await page.goto(BASE + '/diagnoza');
  const link = page.getByRole('link', { name: /Felgi i opony — drzewko decyzyjne/ }).first();
  await expect(link).toHaveAttribute('href', '/poradniki/felgi-opony');
});

// Ponowny bieg CI Mobile WebKit po failure run 50556080823 (spec lokalnie zielony Chromium 8/8).
