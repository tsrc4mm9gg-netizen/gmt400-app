// Przewodnik Uszczelki kolektora: drzewko decyzyjne od objawu do rozwiązania,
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

test('przewodnik /poradniki/uszczelki-kolektora: hero, drzewko, grafiki, części', async ({ page }) => {
  const res = await page.goto(BASE + '/poradniki/uszczelki-kolektora');
  expect(res.status()).toBe(200);
  await expect(page.getByRole('heading', { level: 1, name: /Uszczelki kolektora Vortec/ })).toBeVisible();
  await expect(page.getByTestId('guide-tree')).toBeVisible();
  await expect(page.getByTestId('guide-graphic').first()).toBeVisible();
  await expect(page.getByText('Schemat poglądowy (ilustracja techniczna, nie zdjęcie).').first()).toBeVisible();
  await expect(page.getByTestId('uszczelki-parts-all').locator('a[href*="tag=gmt400pl-20"]')).toHaveCount(13);
  await expect(page.getByTestId('uszczelki-tools-all').locator('a[href*="tag=gmt400pl-20"]')).toHaveCount(10);
  await expect(page.getByRole('heading', { name: 'Wartości zweryfikowane w manualu GM 1999' })).toBeVisible();
  await expect(page.getByText('3 N·m → 12 N·m → 15 N·m').first()).toBeVisible();
  expect(await noHScroll(page)).toBeLessThanOrEqual(1);
});

test('drzewko: ubytek → test ciśnieniowy → kolektor → wymiana uszczelek', async ({ page }) => {
  await page.goto(BASE + '/poradniki/uszczelki-kolektora');
  await answer(page, 'A1', 'Ubytek płynu');
  await answer(page, 'C1', 'Test ciśnieniowy');
  await answer(page, 'D2', 'Wybór uszczelek');
  await answer(page, 'R1', 'Wymiana uszczelek');
  await expect(page.getByTestId('guide-node-kind')).toContainText('Rozwiązanie');
  const part = page.getByTestId('guide-part-ms98000t');
  await expect(part).toHaveAttribute('href', /amazon\.de\/s\?k=.*tag=gmt400pl-20/);
  await page.getByTestId('guide-back').click();
  await expect(page.getByTestId('guide-node-title')).toContainText('Wybór uszczelek');
  expect(await noHScroll(page)).toBeLessThanOrEqual(1);
});

test('drzewko: para z wydechu → block test → kompresja → głowica warsztat', async ({ page }) => {
  await page.goto(BASE + '/poradniki/uszczelki-kolektora');
  await answer(page, 'A4', 'Przegrzewanie');
  await answer(page, 'C4', 'block test');
  await answer(page, 'C5', 'Kompresja');
  await answer(page, 'R5', 'Uszczelka głowicy');
  expect(await noHScroll(page)).toBeLessThanOrEqual(1);
});

test('diagnoza linkuje do przewodnika Uszczelki kolektora', async ({ page }) => {
  await page.goto(BASE + '/diagnoza');
  const link = page.getByRole('link', { name: /Uszczelki kolektora Vortec — drzewko decyzyjne/ });
  await expect(link).toHaveAttribute('href', '/poradniki/uszczelki-kolektora');
});

test('karta kodu P0300 linkuje do przewodnika Uszczelki kolektora', async ({ page }) => {
  await page.goto(BASE + '/kody-obd/p0300');
  const link = page.getByRole('link', { name: /uszczelki kolektora krok po kroku/i }).first();
  await expect(link).toHaveAttribute('href', '/poradniki/uszczelki-kolektora');
});

// Ponowny przebieg CI po oblaniu Mobile WebKit bez czytelnej przyczyny w logach łącznika.
