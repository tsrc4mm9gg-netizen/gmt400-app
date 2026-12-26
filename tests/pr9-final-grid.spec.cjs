const { test, expect } = require('@playwright/test');
const BASE = process.env.UX_BASE || 'http://127.0.0.1:3100';

// Etap 9: sekcje pod StatBar w tej samej siatce max-w-7xl co hero,
// krótki placeholder RPO mieszczący się na 390px.
test('PR9: Wybierz model wyrównane do lewej krawędzi StatBar', async ({ page }) => {
  await page.goto(BASE + '/');
  const stat = page.getByLabel('Skala bazy wiedzy');
  const model = page.getByRole('region', { name: 'Wybór modelu' }).getByRole('heading', { name: 'Wybierz model' });
  await expect(stat).toBeVisible();
  await expect(model).toBeVisible();
  const statBox = await stat.boundingBox();
  const modelBox = await model.boundingBox();
  expect(Math.abs(statBox.x - modelBox.x)).toBeLessThanOrEqual(1);
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  expect(overflow).toBeLessThanOrEqual(1);
});

test('PR9: placeholder RPO krótki i pole dostępne po etykiecie', async ({ page }) => {
  await page.goto(BASE + '/narzedzia/rpo');
  const field = page.getByLabel(/Kody RPO lub szukana fraza/);
  await expect(field).toHaveAttribute('placeholder', 'G80 Z71 GU6 L31');
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  expect(overflow).toBeLessThanOrEqual(1);
});

// Retrigger CI po diagnozie flaky (etap 9, 26.12.2026).
