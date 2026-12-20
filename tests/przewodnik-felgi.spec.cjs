// Przewodnik Felgi i opony: drzewko decyzyjne od decyzji do rozwiązania,
// grafiki blueprint, części z linkami afiliacyjnymi. Brak przewijania w bok.
const { test, expect } = require('@playwright/test');
const BASE = process.env.UX_BASE || 'http://127.0.0.1:3100';
const noHScroll = page => page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
// Brak przewijania w bok sprawdzamy z ponowieniem: na wolnym WebKit fonty/grafiki
// potrafią chwilowo zmienić układ, docelowo ma być <= 1 px.
const expectNoHScroll = async page => {
  await expect.poll(() => noHScroll(page), { timeout: 10000 }).toBeLessThanOrEqual(1);
};
const answer = async (page, id, title) => {
  await expect(async () => {
    const btn = page.getByTestId(`guide-answer-${id}`).first();
    if (await btn.isVisible().catch(() => false)) await btn.click({ timeout: 2000 }).catch(() => {});
    await expect(page.getByTestId('guide-node-title')).toContainText(title, { timeout: 2000 });
  }).toPass({ timeout: 30000 });
};

test('przewodnik /poradniki/felgi-opony: hero, drzewko, grafiki, części', async ({ page }) => {
  const res = await page.goto(BASE + '/poradniki/felgi-opony', { waitUntil: 'domcontentloaded' });
  expect(res.status()).toBe(200);
  await expect(page.getByRole('heading', { level: 1, name: /Felgi i opony/ })).toBeVisible();
  await expect(page.getByTestId('guide-tree')).toBeVisible();
  await expect(page.getByTestId('guide-graphic').first()).toBeVisible();
  await expect(page.getByText('Schemat poglądowy (ilustracja techniczna, nie zdjęcie).').first()).toBeVisible();
  await expect(page.getByTestId('felgi-opony-parts-all').locator('a[href*="tag=gmt400pl-20"]')).toHaveCount(6);
  await expect(page.getByTestId('felgi-opony-tools-all').locator('a[href*="tag=gmt400pl-20"]')).toHaveCount(7);
  await expect(page.getByRole('heading', { name: 'Wartości zweryfikowane w manualu GM 1999' })).toBeVisible();
  await expect(page.getByText(/170 N·m/).first()).toBeVisible();
  await expectNoHScroll(page);
});

test('drzewko: największa opona → 285 bez lifta → finał', async ({ page }) => {
  await page.goto(BASE + '/poradniki/felgi-opony', { waitUntil: 'domcontentloaded' });
  await answer(page, 'A4', 'Największa opona bez lifta');
  await answer(page, 'T5', '285/75R16 bez lifta');
  await answer(page, 'R4', '285/75R16 bez lifta');
  await expect(page.getByTestId('guide-node-kind')).toContainText('Rozwiązanie');
  await expectNoHScroll(page);
});

test('drzewko: montaż → momenty → finał z nakrętkami Dorman', async ({ page }) => {
  await page.goto(BASE + '/poradniki/felgi-opony', { waitUntil: 'domcontentloaded' });
  await answer(page, 'A6', 'Montaż, ciśnienie, rotacja i zapas');
  await answer(page, 'T10', 'Montaż koła i momenty');
  await answer(page, 'R7', 'montaż końcowy');
  await expect(page.getByTestId('guide-node-kind')).toContainText('Rozwiązanie');
  const part = page.getByTestId('guide-part-nakretki-dorman');
  await expect(part).toHaveAttribute('href', /amazon\.de\/s\?k=.*tag=gmt400pl-20/);
  await expectNoHScroll(page);
});

test('diagnoza linkuje do przewodnika Felgi i opony', async ({ page }) => {
  await page.goto(BASE + '/diagnoza', { waitUntil: 'domcontentloaded' });
  const link = page.getByRole('link', { name: /Felgi i opony — drzewko decyzyjne/ }).first();
  await expect(link).toHaveAttribute('href', '/poradniki/felgi-opony');
});

// CI Mobile WebKit failure 2x (runy 50556080823, 50559346208) bez dostępu do logów:
// utwardzenie jak przewodniki naped/mpfi + poll noHScroll + domcontentloaded (load event
// na WebKit potrafi wisieć na lazy grafikach). Asercje bez zmian.
