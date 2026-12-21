// Przewodnik Wnętrze: drzewko decyzyjne od objawu do rozwiązania,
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

test('przewodnik /poradniki/wnetrze: hero, drzewko, grafiki, części', async ({ page }) => {
  const res = await page.goto(BASE + '/poradniki/wnetrze');
  expect(res.status()).toBe(200);
  await expect(page.getByRole('heading', { level: 1, name: /Wnętrze/ })).toBeVisible();
  await expect(page.getByTestId('guide-tree')).toBeVisible();
  await expect(page.getByTestId('guide-graphic').first()).toBeVisible();
  await expect(page.getByText('Schemat poglądowy (ilustracja techniczna, nie zdjęcie).').first()).toBeVisible();
  await expect(page.getByTestId('wnetrze-parts-all').locator('a[href*="tag=gmt400pl-20"]')).toHaveCount(12);
  await expect(page.getByTestId('wnetrze-tools-all').locator('a[href*="tag=gmt400pl-20"]')).toHaveCount(8);
  await expect(page.getByRole('heading', { name: 'Wartości i momenty z manuala GM 1999 tom 4' })).toBeVisible();
  await expect(page.getByText(/55 N·m/).first()).toBeVisible();
  expect(await noHScroll(page)).toBeLessThanOrEqual(1);
});

test('drzewko: pęknięta deska → ocena → nakładka finał', async ({ page }) => {
  await page.goto(BASE + '/poradniki/wnetrze');
  await answer(page, 'A1', 'Pęknięta deska');
  await answer(page, 'T2', 'Ocena deski');
  await answer(page, 'R1', 'nakładka formowana');
  await expect(page.getByTestId('guide-node-kind')).toContainText('Rozwiązanie');
  const part = page.getByTestId('guide-part-nakladka-dashskin');
  await expect(part).toHaveAttribute('href', /amazon\.de\/s\?k=.*tag=gmt400pl-20/);
  expect(await noHScroll(page)).toBeLessThanOrEqual(1);
});

test('drzewko: demontaż deski z SIR → finał LMC', async ({ page }) => {
  await page.goto(BASE + '/poradniki/wnetrze');
  await answer(page, 'A1', 'Pęknięta deska');
  await answer(page, 'T3', 'Demontaż deski');
  await expect(page.getByText(/10 minut/).first()).toBeAttached();
  await answer(page, 'R3', 'nowa deska LMC');
  await expect(page.getByTestId('guide-node-kind')).toContainText('Rozwiązanie');
  expect(await noHScroll(page)).toBeLessThanOrEqual(1);
});

test('diagnoza linkuje do przewodnika Wnętrze', async ({ page }) => {
  await page.goto(BASE + '/diagnoza');
  const link = page.getByRole('link', { name: /Wnętrze — drzewko decyzyjne/ }).first();
  await expect(link).toHaveAttribute('href', '/poradniki/wnetrze');
});
