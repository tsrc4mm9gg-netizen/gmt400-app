// Przewodnik Zapłon: drzewko decyzyjne od objawu do rozwiązania,
// grafiki blueprint, części z linkami afiliacyjnymi, linki do kodów.
// Brak przewijania w bok.
const { test, expect } = require('@playwright/test');
const BASE = process.env.UX_BASE || 'http://127.0.0.1:3100';
const noHScroll = page => page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);

test('przewodnik /poradniki/zaplon: hero, drzewko, grafiki, części', async ({ page }) => {
  const res = await page.goto(BASE + '/poradniki/zaplon');
  expect(res.status()).toBe(200);
  await expect(page.getByRole('heading', { level: 1, name: /Zapłon Vortec 5\.7 L31/ })).toBeVisible();
  await expect(page.getByTestId('guide-tree')).toBeVisible();
  await expect(page.getByTestId('guide-node-title')).toContainText('Co dzieje się z Twoim autem?');
  await expect(page.getByTestId('guide-graphic').first()).toBeVisible();
  await expect(page.getByText('Schemat poglądowy (ilustracja techniczna, nie zdjęcie).').first()).toBeVisible();
  await expect(page.getByTestId('zaplon-parts-all').locator('a[href*="tag=gmt400pl-20"]')).toHaveCount(13);
  await expect(page.getByRole('heading', { name: 'Wartości zweryfikowane w manualach GM' })).toBeVisible();
  expect(await noHScroll(page)).toBeLessThanOrEqual(1);
});

test('drzewko: objaw → kod P0300 → kopułka i palec z linkiem afiliacyjnym', async ({ page }) => {
  await page.goto(BASE + '/poradniki/zaplon');
  await page.getByTestId('guide-answer-W2').click();
  await expect(page.getByTestId('guide-node-title')).toContainText('Nierówna praca');
  await page.getByTestId('guide-answer-M1').click();
  await page.getByTestId('guide-answer-M7').click();
  await expect(page.getByTestId('guide-node-title')).toContainText('P0300');
  await page.getByTestId('guide-answer-R3').click();
  await expect(page.getByTestId('guide-node-title')).toContainText('Wymień kopułkę i palec');
  await expect(page.getByTestId('guide-node-kind')).toContainText('Rozwiązanie');
  const part = page.getByTestId('guide-part-zestaw-kopulka-palec');
  await expect(part).toHaveAttribute('href', /amazon\.de\/dp\/B01BGY73HQ\?tag=gmt400pl-20/);
  await expect(page.getByTestId('guide-links').getByRole('link', { name: 'Kod P0300' })).toHaveAttribute('href', '/kody-obd/p0300');
  await page.getByTestId('guide-back').click();
  await expect(page.getByTestId('guide-node-title')).toContainText('P0300');
  expect(await noHScroll(page)).toBeLessThanOrEqual(1);
});

test('drzewko: kod P1345 prowadzi do cam retard i montażu rozdzielacza', async ({ page }) => {
  await page.goto(BASE + '/poradniki/zaplon');
  await page.getByTestId('guide-answer-W4').click();
  await page.getByTestId('guide-answer-K1').click();
  await page.getByTestId('guide-answer-K2').click();
  await expect(page.getByTestId('guide-node-title')).toContainText('P1345');
  await expect(page.getByText('0° ± 2° przy 1000 obr/min').first()).toBeVisible();
  await page.getByTestId('guide-answer-R8').click();
  await expect(page.getByTestId('guide-node-title')).toContainText('Zamontuj rozdzielacz jeszcze raz');
  expect(await noHScroll(page)).toBeLessThanOrEqual(1);
});

test('diagnoza linkuje do przewodnika Zapłon', async ({ page }) => {
  await page.goto(BASE + '/diagnoza');
  const link = page.getByRole('link', { name: /Zapłon Vortec 5\.7 L31 — drzewko decyzyjne/ });
  await expect(link).toHaveAttribute('href', '/poradniki/zaplon');
});
