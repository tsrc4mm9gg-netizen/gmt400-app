// Karty kodów błędów z manuali GM: indeks z filtrami systemów, karta kodu
// skrzyni/ABS/poduszki z grafiką blueprint, źródłami i sekcjami tematycznymi,
// strona OBD-I z listami ABS. Brak przewijania w bok.
const { test, expect } = require('@playwright/test');
const BASE = process.env.UX_BASE || 'http://127.0.0.1:3100';
const noHScroll = page => page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);

test('indeks /kody-obd: komplet kart i filtry systemów', async ({ page }) => {
  await page.goto(BASE + '/kody-obd');
  await expect(page.getByRole('heading', { level: 1, name: /298 kart/ })).toBeVisible();
  await expect(page.getByText('Wyświetlanie 298 z 298 kodów.')).toBeVisible();
  await page.getByRole('link', { name: /ABS — 35/ }).click();
  await expect(page.getByText(/Wyświetlanie 35 z 298 kodów/)).toBeVisible();
  expect(await noHScroll(page)).toBeLessThanOrEqual(1);
});

for (const [code, graphic] of [['p1870', 'skrzynia.svg'], ['c0265', 'abs.svg'], ['b1021', 'srs.svg'], ['p0300', 'zaplon.svg']]) {
  test(`karta ${code.toUpperCase()}: grafika, objawy, testy, źródła`, async ({ page }) => {
    const res = await page.goto(`${BASE}/kody-obd/${code}`);
    expect(res.status()).toBe(200);
    await expect(page.getByTestId('code-graphic')).toBeVisible();
    await expect(page.getByTestId('code-graphic').locator('img')).toHaveAttribute('src', `/obd-illustrations/${graphic}`);
    await expect(page.getByText('Schemat poglądowy (ilustracja techniczna, nie zdjęcie).')).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Typowe objawy' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Kolejność diagnostyki' })).toBeVisible();
    await expect(page.getByTestId('obd-sources')).toContainText('GM 1999 C/K Truck Service Manual');
    expect(await noHScroll(page)).toBeLessThanOrEqual(1);
  });
}

test('OBD-I: grafika ALDL i listy ABS RWAL/4WAL oraz 4L80-E 1991', async ({ page }) => {
  await page.goto(BASE + '/kody-obd/obd1');
  await expect(page.getByTestId('obd1-graphic')).toBeVisible();
  await expect(page.getByRole('heading', { name: /ABS tylnej osi RWAL/ })).toBeVisible();
  await expect(page.getByRole('heading', { name: /ABS czterech kół 4WAL/ })).toBeVisible();
  await expect(page.getByRole('heading', { name: /Skrzynia 4L80-E wczesna 1991/ })).toBeVisible();
  expect(await noHScroll(page)).toBeLessThanOrEqual(1);
});

// Ponowny przebieg CI po oblaniu Mobile WebKit bez czytelnej przyczyny; lokalnie zestaw kodów 12/12.

test('Mode $06: progi monitorów, typ DTC i lista kodów dokumentu GM', async ({ page }) => {
  const res = await page.goto(BASE + '/kody-obd/mode-06');
  expect(res.status()).toBe(200);
  await expect(page.getByRole('heading', { level: 1, name: /Mode \$06 — progi monitorów/ })).toBeVisible();
  await expect(page.getByTestId('mode06-table')).toContainText('P0171');
  await expect(page.getByTestId('mode06-table')).toContainText('1,20');
  await expect(page.getByTestId('mode06-source')).toContainText('99t57R_LD_tE.doc');
  expect(await noHScroll(page), 'mode-06: document overflow = 0').toBe(0);
});

test('karta P0171: polski tytuł, linki ?krok= do przewodników i próg Mode $06', async ({ page }) => {
  await page.goto(BASE + '/kody-obd/p0171');
  await expect(page.getByRole('heading', { level: 1, name: /P0171 — Mieszanka zbyt uboga — bank 1/ })).toBeVisible();
  const guideLinks = page.getByTestId('obd-guide-links').locator('a');
  await expect(guideLinks.first()).toBeVisible();
  expect(await guideLinks.first().getAttribute('href')).toMatch(/^\/poradniki\/[a-z0-9-]+\?krok=/);
  await expect(page.getByTestId('obd-mode06')).toContainText('Typ DTC: B');
  expect(await noHScroll(page)).toBeLessThanOrEqual(1);
});

test('deep-link ?krok= otwiera wskazany węzeł drzewka przewodnika', async ({ page }) => {
  await page.goto(BASE + '/poradniki/zaplon?krok=M1');
  await expect(page.getByTestId('guide-node-title')).toHaveText('Odczytaj kody OBD — co pokazuje skaner?');
  await expect(page.getByTestId('guide-trail')).toBeVisible();
});
