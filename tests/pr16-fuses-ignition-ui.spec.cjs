// Etap 16: amperaż/przekaźniki 1996 vs 1999, kolejność zapłonu, pasek SVG bez ASCII, szlify UI.
const { test, expect } = require('@playwright/test');
const BASE = process.env.UX_BASE || 'http://127.0.0.1:3100';
const noHScroll = page => page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);

test('pr16: schematy — bezpieczniki, zapłon, pasek, bez pigułek', async ({ page }) => {
  await page.goto(BASE + '/schematy');
  await expect(page.getByText('Spis schematów (21)')).toBeVisible();

  const fuses = page.locator('#main-content').getByTestId('fuses-relays-table');
  await fuses.scrollIntoViewIfNeeded();
  // domyślnie 1999: 4WD 20 A, RADIO BATT niepewne
  await expect(fuses.getByText('NIEPEWNE').first()).toBeVisible();
  await fuses.getByRole('button', { name: '1996', exact: true }).click();
  await expect(fuses.getByText('FUSE SOL')).toBeVisible();
  await expect(fuses.getByText(/gniazdo NIEPEWNE/).first()).toBeVisible();
  await fuses.getByLabel('Szukaj bezpiecznika lub przekaźnika').fill('klakson');
  await expect(fuses.getByText(/Horn \(klakson\)/)).toBeVisible();

  const ignition = page.locator('#main-content').getByTestId('ignition-order-table');
  await ignition.scrollIntoViewIfNeeded();
  await expect(ignition.getByText('1-8-4-3-6-5-7-2').first()).toBeVisible();
  await ignition.getByRole('button', { name: /4\.3 V6/ }).click();
  await expect(ignition.getByText('1-6-5-4-3-2').first()).toBeVisible();
  await expect(ignition.getByText(/nie rysujemy mapy wieżyczek/)).toBeVisible();

  const belt = page.locator('#main-content').getByTestId('belt-diagram');
  await belt.scrollIntoViewIfNeeded();
  await expect(belt.locator('svg')).toBeVisible();
  // rysunek CAD: metryczka, legenda, kody + tabela oznaczeń zamiast nazw w kółkach
  await expect(belt.getByText('WIDOK OD PRZODU SILNIKA')).toBeVisible();
  await expect(belt.getByText(/STRONA AUTA: BRAK OZN\./)).toBeVisible();
  await expect(belt.getByText('Oznaczenia kół (kolejność prowadzenia)')).toBeVisible();
  await expect(belt.getByText('TEN', { exact: true }).first()).toBeVisible();
  await expect(belt.getByText('Napinacz', { exact: true }).first()).toBeVisible();
  await expect(ignition.getByText('NUMERACJA CYLINDRÓW')).toBeVisible();
  await belt.getByRole('button', { name: /6\.5 TD, dwa/ }).click();
  await expect(belt.getByText(/Alternator 2/).first()).toBeVisible();

  // zero pigułek w sekcjach schematów
  const pills = await page.locator('#main-content .rounded-full').count();
  expect(pills).toBe(0);
  expect(await noHScroll(page)).toBeLessThanOrEqual(1);
});

test('pr16: DIY pasek bez ASCII, korozja etykiety poziomo', async ({ page }) => {
  await page.goto(BASE + '/diy/wymiana-paska-klinowego');
  await expect(page.getByTestId('belt-diagram').locator('svg')).toBeVisible();
  await expect(page.getByText('[ALT]')).toHaveCount(0);
  expect(await noHScroll(page)).toBeLessThanOrEqual(1);

  await page.goto(BASE + '/poradniki/korozja-ramy-przewodow');
  await expect(page.getByText('Rama · kabina', { exact: true })).toBeVisible();
  await expect(page.getByText('Praktyka (poza GM)', { exact: true })).toBeVisible();
  expect(await noHScroll(page)).toBeLessThanOrEqual(1);
});
