// Układ premium: /schematy, /moj-samochod, /moje-kolekcje — karty, odznaki, puste stany, cele ≥44 px, brak przewijania w bok.
const { test, expect } = require('@playwright/test');
const BASE = process.env.UX_BASE || 'http://127.0.0.1:3100';
const noHScroll = page => page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);

test('schematy: karty premium, odznaki, źródło paper, dialog ≥44 px', async ({ page }) => {
  await page.goto(BASE + '/schematy');
  const card = page.getByTestId('schematic-card').first();
  await expect(card).toBeVisible();
  await expect(card).toHaveClass(/premium-card/);
  await expect(card.getByText('Rysunek poglądowy', { exact: true })).toBeVisible();
  await expect(card.getByText(/Model i lata:/).first()).toBeVisible();
  const source = page.getByTestId('schematic-source').first();
  await expect(source).toHaveClass(/premium-paper/);
  await expect(source.getByRole('link')).toBeVisible();
  expect((await source.getByRole('link').boundingBox()).height).toBeGreaterThanOrEqual(43.5);
  expect(await noHScroll(page)).toBeLessThanOrEqual(1);

  const open = page.getByRole('button', { name: /^Otwórz schemat na pełnym ekranie:/ }).first();
  await open.scrollIntoViewIfNeeded();
  await open.click();
  const dialog = page.getByTestId('schematic-dialog');
  await expect(dialog).toBeVisible();
  await expect(dialog.getByText('100%')).toBeVisible();
  for (const name of ['Pomniejsz', 'Powiększ', 'Dopasuj do ekranu', 'Zamknij schemat']) {
    const box = await dialog.getByRole('button', { name }).boundingBox();
    expect(box.width, name).toBeGreaterThanOrEqual(43.5);
    expect(box.height, name).toBeGreaterThanOrEqual(43.5);
  }
  await page.keyboard.press('Escape');
  await expect(dialog).toBeHidden();
});

test('moj-samochod: pusty stan z następnym krokiem', async ({ page }) => {
  await page.goto(BASE + '/moj-samochod');
  const empty = page.getByTestId('my-car-empty');
  await expect(empty).toBeVisible();
  await expect(empty).toHaveClass(/premium-paper/);
  await expect(empty.getByRole('link', { name: 'Przeglądaj modele' })).toHaveAttribute('href', '/modele');
  expect((await empty.getByRole('link', { name: 'Przeglądaj modele' }).boundingBox()).height).toBeGreaterThanOrEqual(43.5);
  await expect(page.getByTestId('my-car-form')).toBeVisible();
  expect(await noHScroll(page)).toBeLessThanOrEqual(1);
});

test('moje-kolekcje: karta kolekcji i pusty stan z następnym krokiem', async ({ page }) => {
  await page.goto(BASE + '/moje-kolekcje');
  const card = page.getByTestId('collection-card').first();
  await expect(card).toBeVisible();
  await expect(card).toHaveClass(/premium-card/);
  await expect(card.getByText(/Materiałów: \d+/)).toBeVisible();
  const empty = page.getByTestId('collection-empty').first();
  await expect(empty).toContainText('Brak materiałów w tej kolekcji.');
  await expect(empty.getByRole('link', { name: 'Przeglądaj modele' })).toHaveAttribute('href', '/modele');
  expect((await empty.getByRole('link', { name: 'Przeglądaj modele' }).boundingBox()).height).toBeGreaterThanOrEqual(43.5);
  expect(await noHScroll(page)).toBeLessThanOrEqual(1);
});
