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
