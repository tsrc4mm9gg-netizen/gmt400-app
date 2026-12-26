const { test, expect } = require('@playwright/test');
const { hydrated } = require('./helpers/hydration.cjs');
const BASE = process.env.UX_BASE || 'http://127.0.0.1:3100';
const noOverflow = async page => expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(1);

test('PR4 narzędzia: RPO panel SPID, VIN licznik, OBD badge, momenty mono', async ({ page }) => {
  await page.goto(BASE + '/narzedzia/rpo');
  await hydrated(page.getByRole('button', { name: 'Sprawdź kody' }));
  await page.getByLabel(/Kody RPO lub szukana fraza/).fill('G80 Z71');
  await page.getByRole('button', { name: 'Sprawdź kody' }).click();
  await expect(page.getByTestId('rpo-spid-panel')).toContainText('SERVICE PARTS IDENTIFICATION');
  await expect(page.getByRole('button', { name: 'Kopiuj listę kodów' })).toBeVisible();
  await expect(page.locator('[data-testid="rpo-result"][data-code="G80"]')).toBeVisible();
  await noOverflow(page);

  await page.goto(BASE + '/vin');
  await hydrated(page.getByLabel('Numer VIN do dekodowania'));
  await page.getByLabel('Numer VIN do dekodowania').fill('1GCEK19R');
  await expect(page.getByTestId('vin-length')).toContainText('8 / 17');
  await noOverflow(page);

  await page.goto(BASE + '/kody-obd/p0300');
  await expect(page.getByRole('button', { name: 'Kopiuj kod' })).toBeVisible();
  await noOverflow(page);

  await page.goto(BASE + '/momenty-dokrecania');
  await expect(page.getByTestId('torque-row').first()).toContainText('Nm');
  await noOverflow(page);
});
