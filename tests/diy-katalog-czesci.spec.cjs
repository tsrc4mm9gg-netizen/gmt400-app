// Audyt pkt 4: DIY jako skróty wykonawcze do drzewek + katalog części
// (Eksploatacja + Polecane połączone, stare adresy przekierowują).
// Telefon 390×844 i komputer 1280×800 (projekty z playwright.ux.config.cjs).
const { test, expect } = require('@playwright/test');
const path = require('node:path');
const { hydrated } = require('./helpers/hydration.cjs');
const BASE = process.env.UX_BASE || 'http://127.0.0.1:3100';
const FIXTURE = path.join(__dirname, 'fixtures', 'notion-ux.json');

async function guard(page) {
  const errors = [];
  const benign = message => /[?&]_rsc=.*access control checks/.test(message);
  page.on('pageerror', e => { if (!benign(e.message)) errors.push('pageerror: ' + e.message); });
  await page.context().route(u => u.pathname.startsWith('/api/notion'), r => r.fulfill({ path: FIXTURE, contentType: 'application/json' }));
  return errors;
}
const noHorizontalScroll = async page =>
  expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(1);

const DIY_SLUGS = [
  'kodowanie-pilota', 'odpowietrzanie-hamulcow', 'procedury', 'wymiana-alternatora',
  'wymiana-amortyzatorow', 'wymiana-czujnika-abs', 'wymiana-czujnika-ect', 'wymiana-czujnika-map',
  'wymiana-czujnika-o2', 'wymiana-czujnika-vss', 'wymiana-filtra-atf', 'wymiana-filtra-powietrza',
  'wymiana-klockow-hamulcowych', 'wymiana-koncowek-drazkow', 'wymiana-oleju-silnikowego',
  'wymiana-paska-klinowego', 'wymiana-pompy-paliwa', 'wymiana-pompy-wody', 'wymiana-przekaznika-pompy',
  'wymiana-rozrusznika', 'wymiana-silnika-dmuchawy', 'wymiana-swiec-zaplonowych', 'wymiana-termostatu',
  'wymiana-uszczelki-kolektora', 'wymiana-wlacznika-stop', 'wymiana-zaworu-egr',
];

test('/diy: skróty wykonawcze z linkiem do drzewka przy każdej pozycji, procedury na liście', async ({ page }) => {
  const errors = await guard(page);
  await page.goto(BASE + '/diy');
  await expect(page.getByText(/skróty wykonawcze/i).first()).toBeVisible();
  await expect(page.getByRole('link', { name: /Wszystkie przewodniki decyzyjne/ })).toHaveAttribute('href', '/poradniki');
  await expect(page.getByRole('link', { name: /katalogu części/i }).first()).toHaveAttribute('href', '/katalog-czesci');
  // 26 pozycji DIY (w tym procedury) i 26 linków do drzewek.
  await expect(page.getByTestId('diy-index-guide-link')).toHaveCount(26);
  await expect(page.locator('a[href="/diy/procedury"]').first()).toBeVisible();
  await noHorizontalScroll(page);
  expect(errors).toEqual([]);
});

test('każda z 26 podstron DIY ma baner skrótu z linkiem do przewodnika', async ({ page }) => {
  const errors = await guard(page);
  for (const slug of DIY_SLUGS) {
    await page.goto(`${BASE}/diy/${slug}`);
    const banner = page.getByTestId('diy-guide-shortcut');
    await expect(banner, slug).toHaveCount(1);
    await expect(banner, slug).toHaveAttribute('data-diy-slug', slug);
    const guideLink = banner.getByTestId('diy-guide-link').first();
    await expect(guideLink, slug).toBeVisible();
    await expect(guideLink, slug).toHaveAttribute('href', /^\/poradniki\//);
  }
  expect(errors).toEqual([]);
});

test('baner DIY prowadzi do właściwego drzewka (świece → Zapłon)', async ({ page }) => {
  const errors = await guard(page);
  await page.goto(BASE + '/diy/wymiana-swiec-zaplonowych');
  await expect(page.getByRole('heading', { level: 1, name: /Wymiana świec/ })).toBeVisible();
  const link = page.getByTestId('diy-guide-shortcut').getByTestId('diy-guide-link').first();
  await expect(link).toHaveAttribute('href', '/poradniki/zaplon');
  await hydrated(link);
  await link.click();
  await expect(page).toHaveURL(BASE + '/poradniki/zaplon');
  await noHorizontalScroll(page);
  expect(errors).toEqual([]);
});

test('/katalog-czesci: 43 produkty, wyszukiwarka i filtr kategorii', async ({ page }) => {
  const errors = await guard(page);
  await page.goto(BASE + '/katalog-czesci');
  await expect(page.getByRole('heading', { level: 1, name: /Katalog części GMT400/ })).toBeVisible();
  await expect(page.getByText(/43 produktów w 14 kategoriach/)).toBeVisible();
  await expect(page.getByTestId('katalog-product')).toHaveCount(43);
  // Produkty z obu dawnych stron obecne (Eksploatacja: wahacz; Polecane: manometr).
  await expect(page.locator('[data-product-id="wahacz"]')).toBeVisible();
  await expect(page.locator('[data-product-id="manometr-paliwa"]')).toBeVisible();
  // Jeden katalog: numery kanoniczne, błędny termostat 131-122 nie jest pozycją zakupową.
  await expect(page.locator('[data-product-id="termostat-131-122"]')).toHaveCount(0);
  await expect(page.locator('[data-product-id="termostat-131-113"]')).toBeVisible();
  await expect(page.locator('[data-product-id="gf652"]')).toBeVisible();
  await expect(page.locator('[data-product-id="przewody-9718q"]')).toBeVisible();

  const search = page.getByLabel('Szukaj części po nazwie lub numerze');
  await hydrated(search);
  await search.fill('PF52');
  await expect(page.getByTestId('katalog-product')).toHaveCount(1);
  await expect(page.getByText('Widoczne produkty: 1 z 43.')).toBeVisible();
  await search.fill('zzzzbrak');
  await expect(page.getByTestId('katalog-empty')).toBeVisible();
  await page.getByRole('button', { name: 'Pokaż wszystkie produkty' }).click();
  await expect(page.getByTestId('katalog-product')).toHaveCount(43);

  await page.getByRole('button', { name: 'Hamulce · 2' }).click();
  await expect(page.getByTestId('katalog-product')).toHaveCount(2);
  await noHorizontalScroll(page);
  expect(errors).toEqual([]);
});

test('stare adresy /eksploatacja i /polecane przekierowują do katalogu części', async ({ page }) => {
  const errors = await guard(page);
  for (const oldPath of ['/eksploatacja', '/polecane']) {
    await page.goto(BASE + oldPath);
    await expect(page).toHaveURL(BASE + '/katalog-czesci');
    await expect(page.getByRole('heading', { level: 1, name: /Katalog części GMT400/ })).toBeVisible();
  }
  expect(errors).toEqual([]);
});

test('stopka prowadzi do katalogu części zamiast dawnych dwóch stron', async ({ page }) => {
  const errors = await guard(page);
  await page.goto(BASE + '/');
  const footer = page.getByRole('navigation', { name: 'Nawigacja w stopce' });
  await expect(footer.getByRole('link', { name: 'Katalog części', exact: true })).toHaveAttribute('href', '/katalog-czesci');
  await expect(footer.getByRole('link', { name: 'Eksploatacja', exact: true })).toHaveCount(0);
  await expect(footer.getByRole('link', { name: 'Polecane', exact: true })).toHaveCount(0);
  expect(errors).toEqual([]);
});
