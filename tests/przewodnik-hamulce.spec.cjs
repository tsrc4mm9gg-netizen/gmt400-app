// Przewodnik Hamulce i ABS: drzewko decyzyjne od objawu do rozwiązania,
// grafiki blueprint, części z linkami afiliacyjnymi. Brak przewijania w bok.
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

test('przewodnik /poradniki/hamulce-abs: hero, drzewko, grafiki, części', async ({ page }) => {
  const res = await page.goto(BASE + '/poradniki/hamulce-abs');
  expect(res.status()).toBe(200);
  await expect(page.getByRole('heading', { level: 1, name: /Hamulce i ABS/ })).toBeVisible();
  await expect(page.getByTestId('guide-tree')).toBeVisible();
  await expect(page.getByTestId('guide-graphic').first()).toBeVisible();
  await expect(page.getByText('Schemat poglądowy (ilustracja techniczna, nie zdjęcie).').first()).toBeVisible();
  await expect(page.getByTestId('hamulce-abs-parts-all').locator('a[href*="tag=gmt400pl-20"]')).toHaveCount(12);
  await expect(page.getByTestId('hamulce-abs-tools-all').locator('a[href*="tag=gmt400pl-20"]')).toHaveCount(8);
  await expect(page.getByRole('heading', { name: 'Wartości zweryfikowane w manualu GM 1999' })).toBeVisible();
  await expect(page.getByText(/12377967/).first()).toBeVisible();
  expect(await noHScroll(page)).toBeLessThanOrEqual(1);
});

test('drzewko: miękki pedał → odpowietrzanie ręczne → weryfikacja', async ({ page }) => {
  await page.goto(BASE + '/poradniki/hamulce-abs');
  await answer(page, 'A1', 'Miękki pedał i duży skok');
  await answer(page, 'T4', 'Odpowietrzanie ręczne');
  await answer(page, 'R9', 'Bezpieczeństwo i weryfikacja');
  await expect(page.getByTestId('guide-node-kind')).toContainText('Rozwiązanie');
  const part = page.getByTestId('guide-part-plyn-dot3');
  await expect(part).toHaveAttribute('href', /amazon\.de\/s\?k=.*tag=gmt400pl-20/);
  await expect(async () => {
    const back = page.getByTestId('guide-back').first();
    if (await back.isVisible().catch(() => false)) await back.click({ timeout: 2000 }).catch(() => {});
    await expect(page.getByTestId('guide-node-title')).toContainText('Odpowietrzanie ręczne', { timeout: 2000 });
  }).toPass({ timeout: 30000 });
  expect(await noHScroll(page)).toBeLessThanOrEqual(1);
});

test('drzewko: kontrolka ABS → kody → czujniki kół', async ({ page }) => {
  await page.goto(BASE + '/poradniki/hamulce-abs');
  await answer(page, 'A3', 'Świeci BRAKE albo ABS');
  await answer(page, 'T7', 'Kody C0xxx');
  await answer(page, 'T8', 'Czujniki prędkości kół');
  await expect(page.getByText(/C0221/).first()).toBeVisible();
  expect(await noHScroll(page)).toBeLessThanOrEqual(1);
});

test('diagnoza linkuje do przewodnika Hamulce i ABS', async ({ page }) => {
  await page.goto(BASE + '/diagnoza');
  const link = page.getByRole('link', { name: /Hamulce i ABS — drzewko decyzyjne/ }).first();
  await expect(link).toHaveAttribute('href', '/poradniki/hamulce-abs');
});
