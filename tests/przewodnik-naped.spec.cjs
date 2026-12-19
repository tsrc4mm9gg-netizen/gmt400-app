// Przewodnik Napęd 4x4 NVG 246: drzewko decyzyjne od objawu do rozwiązania,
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

test('przewodnik /poradniki/naped-4x4: hero, drzewko, grafiki, części', async ({ page }) => {
  const res = await page.goto(BASE + '/poradniki/naped-4x4');
  expect(res.status()).toBe(200);
  await expect(page.getByRole('heading', { level: 1, name: /Napęd 4x4 NVG 246/ })).toBeVisible();
  await expect(page.getByTestId('guide-tree')).toBeVisible();
  await expect(page.getByTestId('guide-graphic').first()).toBeVisible();
  await expect(page.getByText('Schemat poglądowy (ilustracja techniczna, nie zdjęcie).').first()).toBeVisible();
  await expect(page.getByTestId('naped-4x4-parts-all').locator('a[href*="tag=gmt400pl-20"]')).toHaveCount(10);
  await expect(page.getByTestId('naped-4x4-tools-all').locator('a[href*="tag=gmt400pl-20"]')).toHaveCount(6);
  await expect(page.getByRole('heading', { name: 'Wartości zweryfikowane w manualu GM 1999' })).toBeVisible();
  await expect(page.getByText(/12378396/).first()).toBeVisible();
  expect(await noHScroll(page)).toBeLessThanOrEqual(1);
});

test('drzewko: brak napędu → siłownik mostu → naprawa siłownika', async ({ page }) => {
  await page.goto(BASE + '/poradniki/naped-4x4');
  await answer(page, 'A1', 'Brak napędu na przód');
  await answer(page, 'T6', 'Siłownik przedniego mostu');
  await answer(page, 'R3', 'Siłownik przedniego mostu, przekaźnik');
  await expect(page.getByTestId('guide-node-kind')).toContainText('Rozwiązanie');
  const part = page.getByTestId('guide-part-silownik-mostu');
  await expect(part).toHaveAttribute('href', /amazon\.de\/s\?k=.*tag=gmt400pl-20/);
  await expect(async () => {
    const back = page.getByTestId('guide-back').first();
    if (await back.isVisible().catch(() => false)) await back.click({ timeout: 2000 }).catch(() => {});
    await expect(page.getByTestId('guide-node-title')).toContainText('Siłownik przedniego mostu i wyłącznik Locked', { timeout: 2000 });
  }).toPass({ timeout: 30000 });
  expect(await noHScroll(page)).toBeLessThanOrEqual(1);
});

test('drzewko: AUTO bez korekcji → test poślizgu → płyn', async ({ page }) => {
  await page.goto(BASE + '/poradniki/naped-4x4');
  await answer(page, 'A4', 'AUTO nie reaguje na poślizg');
  await answer(page, 'T9', 'Test AUTO');
  await answer(page, 'R2', 'Płyn AutoTrak II');
  await expect(page.getByTestId('guide-node-kind')).toContainText('Rozwiązanie');
  expect(await noHScroll(page)).toBeLessThanOrEqual(1);
});

test('diagnoza linkuje do przewodnika Napęd 4x4', async ({ page }) => {
  await page.goto(BASE + '/diagnoza');
  const link = page.getByRole('link', { name: /Napęd 4x4 NVG 246 — drzewko decyzyjne/ }).first();
  await expect(link).toHaveAttribute('href', '/poradniki/naped-4x4');
});
