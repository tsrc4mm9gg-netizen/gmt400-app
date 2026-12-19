// Przewodnik Skrzynia 4L60-E: drzewko decyzyjne od objawu do rozwiązania,
// grafiki blueprint, części z linkami afiliacyjnymi, linki do kodów.
// Brak przewijania w bok.
const { test, expect } = require('@playwright/test');
const BASE = process.env.UX_BASE || 'http://127.0.0.1:3100';
const noHScroll = page => page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
// Klik w odpowiedź drzewka z ponowieniem: na wolnym WebKit klik przed hydratacją
// Reacta ginie, więc ponawiamy, aż tytuł węzła się zmieni.
const answer = async (page, id, title) => {
  await expect(async () => {
    const btn = page.getByTestId(`guide-answer-${id}`).first();
    if (await btn.isVisible().catch(() => false)) await btn.click({ timeout: 2000 }).catch(() => {});
    await expect(page.getByTestId('guide-node-title')).toContainText(title, { timeout: 2000 });
  }).toPass({ timeout: 30000 });
};

test('przewodnik /poradniki/skrzynia-4l60e: hero, drzewko, grafiki, części', async ({ page }) => {
  const res = await page.goto(BASE + '/poradniki/skrzynia-4l60e');
  expect(res.status()).toBe(200);
  await expect(page.getByRole('heading', { level: 1, name: /Skrzynia 4L60-E/ })).toBeVisible();
  await expect(page.getByTestId('guide-tree')).toBeVisible();
  await expect(page.getByTestId('guide-graphic').first()).toBeVisible();
  await expect(page.getByText('Schemat poglądowy (ilustracja techniczna, nie zdjęcie).').first()).toBeVisible();
  await expect(page.getByTestId('skrzynia-parts-all').locator('a[href*="tag=gmt400pl-20"]')).toHaveCount(10);
  await expect(page.getByTestId('skrzynia-tools-all').locator('a[href*="tag=gmt400pl-20"]')).toHaveCount(8);
  await expect(page.getByRole('heading', { name: 'Wartości zweryfikowane w manualu GM 1999' })).toBeVisible();
  await expect(page.getByText(/130–800 obr\.\/min/).first()).toBeVisible();
  expect(await noHScroll(page)).toBeLessThanOrEqual(1);
});

test('drzewko: P1870 → pomiar poślizgu → naprawa etapami', async ({ page }) => {
  await page.goto(BASE + '/poradniki/skrzynia-4l60e');
  await answer(page, 'A2', 'P1870 i blokada konwertera');
  await answer(page, 'T1', 'Test drogowy ze skanerem');
  await answer(page, 'R3', 'P1870 / poślizg TCC');
  await expect(page.getByTestId('guide-node-kind')).toContainText('Rozwiązanie');
  const part = page.getByTestId('guide-part-solenoidy-tcc');
  await expect(part).toHaveAttribute('href', /amazon\.de\/s\?k=.*tag=gmt400pl-20/);
  await expect(async () => {
    const back = page.getByTestId('guide-back');
    if (await back.isVisible().catch(() => false)) await back.click({ timeout: 2000 }).catch(() => {});
    await expect(page.getByTestId('guide-node-title')).toContainText('Test drogowy ze skanerem', { timeout: 2000 });
  }).toPass({ timeout: 30000 });
  expect(await noHScroll(page)).toBeLessThanOrEqual(1);
});

test('drzewko: tylko 3. bieg → podstawy → solenoidy i zasilanie', async ({ page }) => {
  await page.goto(BASE + '/poradniki/skrzynia-4l60e');
  await answer(page, 'A3', 'Brak biegów');
  await answer(page, 'K1', 'Podstawy');
  await answer(page, 'R2', 'Solenoidy, wiązka i zasilanie');
  await expect(page.getByTestId('guide-node-kind')).toContainText('Rozwiązanie');
  expect(await noHScroll(page)).toBeLessThanOrEqual(1);
});

test('diagnoza linkuje do przewodnika Skrzynia 4L60-E', async ({ page }) => {
  await page.goto(BASE + '/diagnoza');
  const link = page.getByRole('link', { name: /Skrzynia 4L60-E — drzewko decyzyjne/ }).first();
  await expect(link).toHaveAttribute('href', '/poradniki/skrzynia-4l60e');
});
