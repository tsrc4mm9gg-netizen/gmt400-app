// Etap 15: ciemny sweep (bez białych boksów), baner praktyki warsztatowej,
// przewodniki korozji i LPG oraz pump rub w NP246. Overflow 0.
const { test, expect } = require('@playwright/test');
const BASE = process.env.UX_BASE || 'http://127.0.0.1:3100';
const noHScroll = page => page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
const BANNER = 'Praktyka warsztatowa — doświadczenia eksploatacyjne (poza fabrycznym manualem GM)';

test('pr15: /schematy bez białego boksu premium-paper', async ({ page }) => {
  await page.goto(BASE + '/schematy');
  const box = page.locator('#main-content .premium-paper').first();
  await expect(box).toBeVisible();
  const bg = await box.evaluate(el => getComputedStyle(el).backgroundColor);
  // Ciemna powierzchnia #0c1b30, nie jasny #f5f7fa.
  expect(bg).toBe('rgb(12, 27, 48)');
  expect(await noHScroll(page)).toBeLessThanOrEqual(1);
});

test('pr15: przewodnik korozji ramy i przewodów z banerem i tabelą', async ({ page }) => {
  await page.goto(BASE + '/poradniki/korozja-ramy-przewodow');
  await expect(page.getByRole('heading', { level: 1, name: /Korozja w GMT400/ })).toBeVisible();
  await expect(page.locator('#main-content').getByTestId('workshop-notice').getByText(BANNER)).toBeVisible();
  const row = page.getByText('Sztywne przewody hamulcowe').first();
  await row.scrollIntoViewIfNeeded();
  await expect(row).toBeVisible();
  await expect(page.getByRole('link', { name: /Checklista przed zakupem/ }).first())
    .toHaveAttribute('href', '/checklista');
  expect(await noHScroll(page)).toBeLessThanOrEqual(1);
});

test('pr15: przewodnik LPG TBI vs Vortec z banerem i linkami kodów', async ({ page }) => {
  await page.goto(BASE + '/poradniki/lpg-tbi-vortec');
  await expect(page.getByRole('heading', { level: 1, name: /Instalacja LPG w GMT400/ })).toBeVisible();
  await expect(page.locator('#main-content').getByTestId('workshop-notice').getByText(BANNER)).toBeVisible();
  await expect(page.getByText(/9–13 psi/).first()).toBeVisible();
  await expect(page.getByText(/60–66 psi/).first()).toBeVisible();
  await expect(page.getByRole('link', { name: 'Kod P0171' }).first())
    .toHaveAttribute('href', '/kody-obd/p0171');
  expect(await noHScroll(page)).toBeLessThanOrEqual(1);
});

test('pr15: NP246 pump rub jako praktyka warsztatowa', async ({ page }) => {
  await page.goto(BASE + '/poradniki/naped-4x4');
  const section = page.locator('#main-content').getByTestId('np246-pump-rub');
  await section.scrollIntoViewIfNeeded();
  await expect(section.getByText(BANNER)).toBeVisible();
  await expect(section.getByText(/przetarcia|przecierając|pump rub/).first()).toBeVisible();
  expect(await noHScroll(page)).toBeLessThanOrEqual(1);
});

test('pr15: indeks przewodników ma 51 kart, w tym nowe', async ({ page }) => {
  await page.goto(BASE + '/poradniki');
  await expect(page.getByText('51 przewodników decyzyjnych w 6 kategoriach.')).toBeVisible();
  await expect(page.getByTestId('guide-card')).toHaveCount(51);
  await expect(page.locator('[data-testid="guide-card"][data-guide-slug="korozja-ramy-przewodow"]')).toHaveCount(1);
  await expect(page.locator('[data-testid="guide-card"][data-guide-slug="lpg-tbi-vortec"]')).toHaveCount(1);
  expect(await noHScroll(page)).toBeLessThanOrEqual(1);
});
