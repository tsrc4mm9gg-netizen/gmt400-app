// Przewodnik Chłodzenie: drzewko decyzyjne od objawu do rozwiązania,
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

test('przewodnik /poradniki/chlodzenie: hero, drzewko, grafiki, części', async ({ page }) => {
  const res = await page.goto(BASE + '/poradniki/chlodzenie');
  expect(res.status()).toBe(200);
  await expect(page.getByRole('heading', { level: 1, name: /Chłodzenie i przegrzewanie/ })).toBeVisible();
  await expect(page.getByTestId('guide-tree')).toBeVisible();
  await expect(page.getByTestId('guide-graphic').first()).toBeVisible();
  await expect(page.getByText('Schemat poglądowy (ilustracja techniczna, nie zdjęcie).').first()).toBeVisible();
  await expect(page.getByTestId('chlodzenie-parts-all').locator('a[href*="tag=gmt400pl-20"]')).toHaveCount(10);
  await expect(page.getByTestId('chlodzenie-tools-all').locator('a[href*="tag=gmt400pl-20"]')).toHaveCount(8);
  await expect(page.getByRole('heading', { name: 'Wartości zweryfikowane w manualu GM 1999' })).toBeVisible();
  await expect(page.getByText('103 kPa (15 psi); wrzenie ok. 125 °C').first()).toBeVisible();
  expect(await noHScroll(page)).toBeLessThanOrEqual(1);
});

test('drzewko: korek → podstawy → sprzęgło → wymiana sprzęgła', async ({ page }) => {
  await page.goto(BASE + '/poradniki/chlodzenie');
  await answer(page, 'A1', 'Przegrzewa się w korku');
  await answer(page, 'K1', 'Podstawy');
  await answer(page, 'T3', 'Test sprzęgła');
  await answer(page, 'R3', 'Wymiana sprzęgła');
  await expect(page.getByTestId('guide-node-kind')).toContainText('Rozwiązanie');
  const part = page.getByTestId('guide-part-sprzeglo-wentylatora');
  await expect(part).toHaveAttribute('href', /amazon\.de\/s\?k=.*tag=gmt400pl-20/);
  await page.getByTestId('guide-back').click();
  await expect(page.getByTestId('guide-node-title')).toContainText('Test sprzęgła');
  expect(await noHScroll(page)).toBeLessThanOrEqual(1);
});

test('drzewko: ubytek → test ciśnieniowy → korek i węże', async ({ page }) => {
  await page.goto(BASE + '/poradniki/chlodzenie');
  await answer(page, 'A4', 'Ubywa płynu');
  await answer(page, 'T1', 'Test ciśnieniowy');
  await answer(page, 'R5', 'Korek, węże');
  await expect(page.getByTestId('guide-node-kind')).toContainText('Rozwiązanie');
  expect(await noHScroll(page)).toBeLessThanOrEqual(1);
});

test('diagnoza linkuje do przewodnika Chłodzenie', async ({ page }) => {
  await page.goto(BASE + '/diagnoza');
  const link = page.getByRole('link', { name: /Chłodzenie i przegrzewanie — drzewko decyzyjne/ });
  await expect(link).toHaveAttribute('href', '/poradniki/chlodzenie');
});
