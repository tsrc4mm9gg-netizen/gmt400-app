// Indeks przewodników /poradniki, nawigacja „Przewodniki” i sekcja na stronie głównej.
// Telefon 390×844 i komputer 1280×800 (projekty z playwright.ux.config.cjs).
const { test, expect } = require('@playwright/test');
const path = require('node:path');
const { hydrated } = require('./helpers/hydration.cjs');
const BASE = process.env.UX_BASE || 'http://127.0.0.1:3100';
const FIXTURE = path.join(__dirname, 'fixtures', 'notion-ux.json');

async function guard(page) {
  const errors = [];
  // WebKit: przerwane prefetche RSC Next.js to szum środowiska testowego, nie błąd strony.
  const benign = message => /[?&]_rsc=.*access control checks/.test(message);
  page.on('pageerror', e => { if (!benign(e.message)) errors.push('pageerror: ' + e.message); });
  await page.context().route(u => u.pathname.startsWith('/api/notion'), r => r.fulfill({ path: FIXTURE, contentType: 'application/json' }));
  return errors;
}
const noHorizontalScroll = async page =>
  expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(1);
const isMobile = testInfo => testInfo.project.use.viewport.width < 768;

test('/poradniki: indeks 43 przewodników w kategoriach, wyszukiwarka i filtry, wpisy Notion poniżej', async ({ page }) => {
  const errors = await guard(page);
  await page.goto(BASE + '/poradniki');
  await expect(page.locator('h1')).toHaveCount(1);
  await expect(page.getByRole('heading', { level: 1, name: /Przewodniki GMT400/ })).toBeVisible();
  await expect(page.getByText('43 przewodników decyzyjnych w 6 kategoriach.')).toBeVisible();

  const cards = page.getByTestId('guide-card');
  await expect(cards).toHaveCount(43);
  for (const slug of ['skrzynia-4l60e', 'zaplon', 'hamulce-abs', 'ls-swap', 'tips-tricks']) {
    await expect(page.locator(`[data-testid="guide-card"][data-guide-slug="${slug}"]`))
      .toHaveAttribute('href', `/poradniki/${slug}`);
  }
  for (const category of ['Silnik i osprzęt', 'Skrzynia i napęd', 'Hamulce, kierownica i koła', 'Elektryka i elektronika', 'Nadwozie i wnętrze', 'Modyfikacje, części i zakupy']) {
    await expect(page.getByRole('heading', { level: 2, name: new RegExp(category.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')) })).toBeVisible();
  }
  // Wpisy z bazy Notion zostają na stronie, pod indeksem przewodników.
  await expect(page.getByRole('heading', { level: 2, name: 'Wpisy z bazy wiedzy' })).toBeVisible();
  await noHorizontalScroll(page);

  // Wyszukiwarka po objawie (bez polskich znaków też działa).
  const search = page.getByLabel('Szukaj przewodnika po objawie, układzie lub kodzie');
  await hydrated(search);
  await search.fill('miekki pedal');
  await expect(cards).toHaveCount(1);
  await expect(cards.first()).toHaveAttribute('data-guide-slug', 'hamulce-abs');
  await expect(page.getByText('Widoczne przewodniki: 1 z 43.')).toBeVisible();

  // Brak wyników: pusty stan z drogą powrotną.
  await search.fill('zzzzbrak');
  await expect(page.getByTestId('guide-index-empty')).toBeVisible();
  await page.getByRole('button', { name: 'Pokaż wszystkie przewodniki' }).click();
  await expect(cards).toHaveCount(43);

  // Filtr kategorii.
  await page.getByRole('button', { name: 'Skrzynia i napęd · 6' }).click();
  await expect(cards).toHaveCount(6);
  await page.getByRole('button', { name: 'Wszystkie · 43' }).click();
  await expect(cards).toHaveCount(43);
  await noHorizontalScroll(page);
  expect(errors).toEqual([]);
});

test('/poradniki: karta przewodnika otwiera drzewko, okruszki wracają do indeksu', async ({ page }) => {
  const errors = await guard(page);
  await page.goto(BASE + '/poradniki');
  const card = page.locator('[data-testid="guide-card"][data-guide-slug="hamulce-abs"]');
  await card.scrollIntoViewIfNeeded();
  await card.click();
  await expect(page).toHaveURL(BASE + '/poradniki/hamulce-abs');
  await expect(page.locator('h1').first()).toBeVisible();
  const crumbs = page.getByRole('navigation', { name: 'Okruszki' });
  await expect(crumbs.getByRole('link', { name: 'Przewodniki', exact: true })).toHaveAttribute('href', '/poradniki');
  await noHorizontalScroll(page);
  expect(errors).toEqual([]);
});

test('nawigacja: „Przewodniki” w menu głównym i mobilnym prowadzi do indeksu', async ({ page }, testInfo) => {
  const errors = await guard(page);
  await page.goto(BASE + '/');
  if (isMobile(testInfo)) {
    await hydrated(page.getByTestId('header-menu-toggle'));
    await page.getByTestId('header-menu-toggle').click();
    const menu = page.getByRole('navigation', { name: 'Menu mobilne' });
    await menu.getByRole('link', { name: 'Przewodniki', exact: true }).click();
  } else {
    const nav = page.getByRole('navigation', { name: 'Nawigacja główna' });
    const link = nav.getByRole('link', { name: 'Przewodniki', exact: true });
    await expect(link).toBeVisible();
    // Jeden rząd nawigacji na desktopie: wszystkie pozycje mają tę samą współrzędną Y.
    const ys = await nav.getByRole('link').evaluateAll(links => links.map(a => Math.round(a.getBoundingClientRect().y)));
    expect(new Set(ys).size, `pozycje nawigacji w ${new Set(ys).size} rzędach`).toBe(1);
    await link.click();
  }
  await expect(page).toHaveURL(BASE + '/poradniki');
  await expect(page.getByRole('heading', { level: 1, name: /Przewodniki GMT400/ })).toBeVisible();
  await noHorizontalScroll(page);
  expect(errors).toEqual([]);
});

test('strona główna: statystyki 43 przewodników i 298 kodów OBD oraz sekcja przewodników', async ({ page }) => {
  const errors = await guard(page);
  await page.goto(BASE + '/');
  const stats = page.getByLabel('Skala bazy wiedzy');
  await expect(stats).toContainText('43');
  await expect(stats).toContainText('przewodników');
  await expect(stats).toContainText('298');
  await expect(stats).toContainText('kart kodów OBD');

  const section = page.getByTestId('home-guides');
  await section.scrollIntoViewIfNeeded();
  await expect(section.getByRole('heading', { level: 2, name: '43 przewodników krok po kroku' })).toBeVisible();
  await expect(section.getByTestId('home-guide-card')).toHaveCount(6);
  await expect(section.getByRole('link', { name: /Wszystkie 43 przewodników/ })).toHaveAttribute('href', '/poradniki');
  await expect(section.getByRole('link', { name: /298 kart kodów OBD/ })).toHaveAttribute('href', '/kody-obd');
  await expect(section.getByRole('link', { name: /Silnik i osprzęt/ })).toHaveAttribute('href', '/poradniki#kategoria-silnik-i-osprzet');
  await noHorizontalScroll(page);

  await section.getByRole('link', { name: /Wszystkie 43 przewodników/ }).click();
  await expect(page).toHaveURL(BASE + '/poradniki');
  expect(errors).toEqual([]);
});
