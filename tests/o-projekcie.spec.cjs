// Strona /o-projekcie: kawa jako nieaktywny placeholder (bez linku płatności),
// jawna afiliacja Amazon i skrót do checklisty kupującego. Brak przewijania w bok.
const { test, expect } = require('@playwright/test');
const BASE = process.env.UX_BASE || 'http://127.0.0.1:3100';
const noHScroll = page => page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);

test('strona /o-projekcie: projekt, kawa placeholder, afiliacja, checklista', async ({ page }) => {
  const res = await page.goto(BASE + '/o-projekcie');
  expect(res.status()).toBe(200);
  await expect(page.getByRole('heading', { level: 1, name: 'O projekcie' })).toBeVisible();

  const coffee = page.getByTestId('coffee-placeholder');
  await expect(coffee).toBeVisible();
  await expect(coffee.getByText('Wkrótce', { exact: true })).toBeVisible();
  await expect(coffee.getByRole('button', { name: /Postaw kawę/ })).toBeDisabled();
  // Placeholder znaczy: żaden link płatności w karcie kawy.
  await expect(coffee.locator('a')).toHaveCount(0);

  const affiliate = page.getByTestId('affiliate-disclosure');
  await expect(affiliate).toContainText('gmt400pl-20');
  await expect(affiliate).toContainText('Nie płacisz więcej');
  await expect(affiliate.getByRole('link', { name: /Gdzie kupić części/ })).toHaveAttribute(
    'href',
    '/poradniki/gdzie-kupic',
  );

  const checklist = page.getByTestId('checklist-shortcut');
  await expect(checklist.getByRole('link', { name: 'Otwórz checklistę' })).toHaveAttribute(
    'href',
    '/poradnik-kupujacego',
  );

  await expect(
    page.locator('footer').getByRole('link', { name: 'O projekcie i wsparcie' }),
  ).toHaveAttribute('href', '/o-projekcie');

  expect(await noHScroll(page)).toBeLessThanOrEqual(1);
});

test('skrót checklisty prowadzi do poradnika kupującego', async ({ page }) => {
  await page.goto(BASE + '/o-projekcie');
  await page.getByTestId('checklist-shortcut').getByRole('link', { name: 'Otwórz checklistę' }).click();
  await expect(page).toHaveURL(/\/poradnik-kupujacego$/);
  await expect(page.getByRole('heading', { level: 1, name: /Poradnik kupującego/ })).toBeVisible();
  expect(await noHScroll(page)).toBeLessThanOrEqual(1);
});
