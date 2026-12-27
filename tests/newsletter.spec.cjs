// Strona /newsletter: formularz Buttondown tylko przy ustawionej
// NEXT_PUBLIC_BUTTONDOWN_USERNAME. Bez zmiennej: brak martwego formularza,
// uczciwy komunikat i noindex. Z ustawioną: action do Buttondown.
const { test, expect } = require('@playwright/test');
const BASE = process.env.UX_BASE || 'http://127.0.0.1:3100';
const noHScroll = page => page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);

test('strona /newsletter: aktywny formularz albo czysty komunikat bez formularza', async ({ page }) => {
  const res = await page.goto(BASE + '/newsletter');
  expect(res.status()).toBe(200);
  await expect(page.getByRole('heading', { level: 1, name: /Newsletter/ })).toBeVisible();

  const form = page.getByTestId('newsletter-form');
  if (await form.count()) {
    await expect(form).toBeVisible();
    await expect(form).toContainText('Buttondown');
    await expect(form).toContainText('double opt-in');
    await expect(form).toHaveAttribute('data-signup-active', 'true');
    await expect(form).toHaveAttribute(
      'action',
      /^https:\/\/buttondown\.com\/api\/emails\/embed-subscribe\/[a-z0-9_-]+$/i,
    );
    await expect(form.locator('input[name="email"]')).toHaveCount(1);
    await expect(form.locator('input[name="embed"]')).toHaveValue('1');
  } else {
    await expect(page.getByTestId('newsletter-inactive')).toBeVisible();
    await expect(page.getByTestId('newsletter-inactive')).toContainText('nie są jeszcze aktywne');
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/);
    await expect(page.getByRole('link', { name: 'Newsletter', exact: true })).toHaveCount(0);
  }

  expect(await noHScroll(page)).toBeLessThanOrEqual(1);
});
