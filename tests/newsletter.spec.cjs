// Strona /newsletter: formularz Buttondown. Bez NEXT_PUBLIC_BUTTONDOWN_USERNAME
// zapisy są nieaktywne i formularz niczego nie wysyła; z ustawioną zmienną
// action prowadzi do endpointu zapisu Buttondown. Brak przewijania w bok.
const { test, expect } = require('@playwright/test');
const BASE = process.env.UX_BASE || 'http://127.0.0.1:3100';
const noHScroll = page => page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);

test('strona /newsletter: formularz, zgoda, RODO', async ({ page }) => {
  const res = await page.goto(BASE + '/newsletter');
  expect(res.status()).toBe(200);
  await expect(page.getByRole('heading', { level: 1, name: /Newsletter/ })).toBeVisible();

  const form = page.getByTestId('newsletter-form');
  await expect(form).toBeVisible();
  await expect(form).toContainText('Buttondown');
  await expect(form).toContainText('double opt-in');

  const active = await form.getAttribute('data-signup-active');
  if (active === 'true') {
    await expect(form).toHaveAttribute(
      'action',
      /^https:\/\/buttondown\.com\/api\/emails\/embed-subscribe\/[a-z0-9_-]+$/i,
    );
    await expect(form.locator('input[name="email"]')).toHaveCount(1);
    await expect(form.locator('input[name="embed"]')).toHaveValue('1');
  } else {
    // Nieaktywny: brak action, próba zapisu kończy się komunikatem, bez wysyłki.
    await expect(form).not.toHaveAttribute('action', /.+/);
    await page.getByLabel('Adres e-mail').fill('test@example.pl');
    await form.getByRole('checkbox').check();
    await form.getByRole('button', { name: 'Zapisz mnie' }).click();
    await expect(form.getByRole('status')).toContainText('nie został wysłany ani zapisany');
    await expect(page).toHaveURL(/\/newsletter$/);
  }

  expect(await noHScroll(page)).toBeLessThanOrEqual(1);
});
