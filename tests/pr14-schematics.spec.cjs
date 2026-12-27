// Etap 14: mapa mas, pinouty VCM, podciśnienia, pompa paliwa, Passlock — filtry rocznika/silnika, overflow 0.
const { test, expect } = require('@playwright/test');
const BASE = process.env.UX_BASE || 'http://127.0.0.1:3100';
const noHScroll = page => page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);

test('pr14: nowe tabele schematów z filtrami 1996/1999', async ({ page }) => {
  await page.goto(BASE + '/schematy');
  await expect(page.getByText('Spis schematów (21)')).toBeVisible();

  const grounds = page.locator('#main-content').getByTestId('grounds-table');
  await grounds.scrollIntoViewIfNeeded();
  await expect(grounds.getByText('G202')).toBeVisible();
  await grounds.getByRole('button', { name: '1996', exact: true }).click();
  await expect(grounds.getByText('G900')).toBeVisible();
  await expect(grounds.getByText('G202')).toHaveCount(0);

  const pins = page.locator('#main-content').getByTestId('pinout-table');
  await pins.scrollIntoViewIfNeeded();
  await expect(pins.getByText('C4-1', { exact: true })).toBeVisible();
  await pins.getByRole('button', { name: /1999 7\.4/ }).click();
  await expect(pins.getByText(/7\.4 Vortec L29/).first()).toBeVisible();
  await pins.getByLabel('Szukaj pinu VCM').fill('CKP');
  await expect(pins.getByText(/sygnał CKP/).first()).toBeVisible();

  const vacuum = page.locator('#main-content').getByTestId('vacuum-table');
  await vacuum.scrollIntoViewIfNeeded();
  await vacuum.getByRole('button', { name: /1999 7\.4/ }).click();
  await expect(vacuum.getByText(/Regulator ciśnienia paliwa/).first()).toBeVisible();

  const fuel = page.locator('#main-content').getByTestId('fuel-pump-table');
  await fuel.scrollIntoViewIfNeeded();
  await expect(fuel.getByText(/CKT 120/).first()).toBeVisible();
  await fuel.getByRole('button', { name: '1996', exact: true }).click();
  await expect(fuel.getByText(/backup \(tylko 1996\)/)).toBeVisible();

  await expect(page.locator('#main-content').getByTestId('passlock-table').getByText(/CKT 1807/).first()).toBeVisible();
  expect(await noHScroll(page)).toBeLessThanOrEqual(1);
});
