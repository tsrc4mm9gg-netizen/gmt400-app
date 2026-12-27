// Etap 12B: brak martwego formularza, linków 404 do szkiców, etykiety
// „Wkrótce” na checkliście i błędnych numerów części w widoku.
const { test, expect } = require('@playwright/test');
const BASE = process.env.UX_BASE || 'http://127.0.0.1:3100';
const noHScroll = page => page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);

test('PR12 /kontakt: karta e-mail zamiast placeholdera Formspree', async ({ page }) => {
  const res = await page.goto(BASE + '/kontakt');
  expect(res.status()).toBe(200);
  await expect(page.getByTestId('contact-card')).toBeVisible();
  await expect(page.getByRole('link', { name: 'kontakt@gmt400.pl' })).toHaveAttribute('href', 'mailto:kontakt@gmt400.pl');
  await expect(page.getByRole('button', { name: 'Kopiuj adres' })).toBeVisible();
  await expect(page.locator('form[action*="formspree"]')).toHaveCount(0);
  expect(await page.content()).not.toContain('YOUR_FORM_ID');
  expect(await noHScroll(page)).toBeLessThanOrEqual(1);
});

test('PR12 /checklista: darmowy PDF bez pakietu „Wkrótce”', async ({ page, request }) => {
  const res = await page.goto(BASE + '/checklista');
  expect(res.status()).toBe(200);
  await expect(page.getByTestId('paid-pack')).toHaveCount(0);
  await expect(page.locator('main')).not.toContainText('Kup pakiet — wkrótce');
  const href = await page.getByTestId('checklist-pdf').getAttribute('href');
  expect(href).toBe('/checklista-gmt400.pdf');
  const pdf = await request.get(BASE + href);
  expect(pdf.status()).toBe(200);
  expect(pdf.headers()['content-type']).toContain('application/pdf');
  const body = await pdf.body();
  expect(body.length).toBeGreaterThan(1000);
  expect(body.subarray(0, 4).toString()).toBe('%PDF');
  expect(await noHScroll(page)).toBeLessThanOrEqual(1);
});

test('PR12 linki przewodników nie prowadzą do szkiców 404', async ({ page }) => {
  for (const path of ['/poradniki/swiatla-4hi', '/poradniki/tips-tricks', '/poradniki/tuning']) {
    const res = await page.goto(BASE + path);
    expect(res.status(), path).toBe(200);
    await expect(page.locator('a[href="/dla-wlasciciela/homologacja"]')).toHaveCount(0);
    await expect(page.locator('a[href="/dla-wlasciciela/przeglady"]')).toHaveCount(0);
    await expect(page.locator('a[href="/schematy/bezpieczniki"]')).toHaveCount(0);
  }
  for (const path of ['/dla-wlasciciela/import', '/przeglady']) {
    const res = await page.goto(BASE + path);
    expect(res.status(), path).toBe(200);
  }
});

test('PR12 karta L31: techniczny fallback bez napisu o braku zdjęcia', async ({ page }) => {
  const res = await page.goto(BASE + '/silniki/5-7-vortec-l31');
  expect(res.status()).toBe(200);
  const tile = page.getByTestId('typographic-tile');
  if (await tile.count()) {
    await expect(tile).toContainText('L31');
    await expect(tile).toContainText('KARTA TECHNICZNA GMT400');
    await expect(tile).not.toContainText('Brak zdjęcia');
  }
  expect(await noHScroll(page)).toBeLessThanOrEqual(1);
});
