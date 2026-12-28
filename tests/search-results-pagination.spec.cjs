// Stronicowanie wyników na /szukaj (dawniej: okno GlobalSearch, usunięte z interfejsu).
const { test, expect } = require('@playwright/test');
const BASE = process.env.UX_BASE || 'http://127.0.0.1:3100';
const TOTAL = 120;
const fixtures = Array.from({ length: TOTAL }, (_, index) => ({ id: `pagination-${String(index).padStart(3, '0')}`, Nazwa: `Materiał testowy ${String(index).padStart(3, '0')}`, Typ: 'Kod błędu', Model: 'Wszystkie', Opis: `Wspólna fraza testowa numer ${index}.` }));
const title = name => ({ name, exact: true });
async function open(page, count = TOTAL, q = 'wspolna fraza') {
  await page.route('**/api/notion', route => route.fulfill({ json: { results: fixtures.slice(0, count), count } }));
  await page.goto(`${BASE}/szukaj?q=${encodeURIComponent(q)}`);
  const status = page.getByTestId('search-status');
  await expect(status).toContainText('Materiały Notion załadowane.');
  await expect(status).toContainText(`Wyświetlanie ${count} wyników`);
  return status;
}
const links = page => page.getByRole('main').getByRole('link', { name: /^Materiał testowy \d{3}$/ });
const more = page => page.getByRole('button', title('Pokaż więcej wyników'));

test('shows first fifty and reveals results in pages', async ({ page }) => {
  const status = await open(page);
  await expect(status).toContainText('Pokazujemy 50 z 120.');
  await expect(page.getByRole('link', title('Materiał testowy 049'))).toBeVisible();
  await expect(page.getByRole('link', title('Materiał testowy 050'))).toHaveCount(0);
  await more(page).click();
  await expect(status).toContainText('Pokazujemy 100 z 120.');
  await expect(page.getByRole('link', title('Materiał testowy 099'))).toBeVisible();
  await more(page).click();
  await expect(status).toContainText('Pokazujemy wszystkie 120.');
  await expect(page.getByRole('link', title('Materiał testowy 119'))).toBeVisible();
  await expect(more(page)).toHaveCount(0);
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  expect(overflow, 'brak poziomego przewijania').toBeLessThanOrEqual(0);
});
test('keeps ranking order while expanding results', async ({ page }) => {
  await open(page);
  await expect(links(page)).toHaveText(fixtures.slice(0, 50).map(item => item.Nazwa));
  await more(page).click();
  await expect(links(page)).toHaveText(fixtures.slice(0, 100).map(item => item.Nazwa));
});
test('does not show pagination for exactly fifty results', async ({ page }) => {
  const status = await open(page, 50);
  await expect(status).not.toContainText('Pokazujemy');
  await expect(more(page)).toHaveCount(0);
  await expect(links(page)).toHaveCount(50);
});
test('resets pagination when the query changes', async ({ page }) => {
  await open(page);
  await more(page).click();
  await expect(page.getByRole('link', title('Materiał testowy 099'))).toBeVisible();
  const input = page.getByLabel('Kod, objaw lub nazwa materiału');
  await input.fill('wspolna testowa');
  await input.press('Enter');
  await expect(page).toHaveURL(/[?&]q=wspolna\+testowa/);
  const status = page.getByTestId('search-status');
  await expect(status).toContainText('Pokazujemy 50 z 120.');
  await expect(links(page)).toHaveCount(50);
  await expect(page.getByRole('link', title('Materiał testowy 050'))).toHaveCount(0);
  await expect(more(page)).toBeVisible();
});
test('keeps focus on the reveal control after expanding', async ({ page }) => {
  const status = await open(page);
  const button = more(page);
  await button.focus();
  await page.keyboard.press('Enter');
  await expect(status).toContainText('Pokazujemy 100 z 120.');
  await expect(button).toBeFocused();
});


// Grupowanie wyników wg typu, odznaki typu i pusty stan z przykładami (/szukaj premium).
const mixedFixtures = [
  { id: 'grp-usterka', Nazwa: 'Wspólna fraza — usterka testowa', Typ: 'Usterka', Model: 'Wszystkie', Opis: 'Wspólna fraza testowa.' },
  { id: 'grp-porada', Nazwa: 'Wspólna fraza — porada testowa', Typ: 'Porada', Model: 'Wszystkie', Opis: 'Wspólna fraza testowa.' },
  { id: 'grp-kod', Nazwa: 'Wspólna fraza — kod testowy', Typ: 'Kod błędu', Model: 'Wszystkie', Opis: 'Wspólna fraza testowa.' },
  { id: 'grp-model', Nazwa: 'Wspólna fraza — model testowy', Typ: 'Model', Model: 'Wszystkie', Opis: 'Wspólna fraza testowa.' },
  { id: 'grp-poradnik', Nazwa: 'Wspólna fraza — poradnik testowy', Typ: 'Poradnik', Model: 'Wszystkie', Opis: 'Wspólna fraza testowa.' },
  { id: 'grp-inny', Nazwa: 'Wspólna fraza — wpis testowy', Typ: 'Schemat', Model: 'Wszystkie', Opis: 'Wspólna fraza testowa.' },
];
test('grupuje wyniki wg typu z nagłówkami grup i odznakami, ranking na czele', async ({ page }) => {
  await page.route('**/api/notion', route => route.fulfill({ json: { results: mixedFixtures, count: mixedFixtures.length } }));
  await page.goto(`${BASE}/szukaj?q=${encodeURIComponent('wspolna fraza')}`);
  const status = page.getByTestId('search-status');
  await expect(status).toContainText('Materiały Notion załadowane.');
  await expect(status).toContainText('Wyświetlanie 6 wyników');
  const groups = [
    ['usterki', 'Usterki', 'Wspólna fraza — usterka testowa'],
    ['diy', 'DIY / Porady', 'Wspólna fraza — porada testowa'],
    ['obd', 'Kody OBD', 'Wspólna fraza — kod testowy'],
    ['modele', 'Modele', 'Wspólna fraza — model testowy'],
    ['poradniki', 'Przewodniki', 'Wspólna fraza — poradnik testowy'],
    ['pozostale', 'Przewodniki i strony', 'Wspólna fraza — wpis testowy'],
  ];
  for (const [id, label, name] of groups) {
    const group = page.getByTestId(`search-group-${id}`);
    await expect(group).toBeVisible();
    await expect(group.getByRole('heading', { level: 2, name: new RegExp(`^${label}`) })).toBeVisible();
    await expect(group.getByRole('link', { name, exact: true })).toBeVisible();
  }
  // Odznaki typu przy każdym wyniku (nieznany Typ pokazuje się wprost, nic nie znika).
  const badges = page.getByTestId('search-result-type');
  await expect(badges).toHaveCount(6);
  expect((await badges.allTextContents()).map(text => text.trim()).sort())
    .toEqual(['Kod OBD', 'Model', 'Porada', 'Poradnik', 'Schemat', 'Usterka']);
  // Pierwsza grupa zawiera najlepszy wynik rankingu (pierwszy link wyniku na stronie).
  const firstResult = page.locator('main a[href^="/baza/grp-"]').first();
  const firstGroupFirstLink = page.locator('[data-testid^="search-group-"]').first().locator('a[href^="/baza/grp-"]').first();
  await expect(firstGroupFirstLink).toHaveText(await firstResult.textContent());
  const box = await firstResult.boundingBox();
  expect(box.height, 'cel dotykowy wyniku min. 44 px').toBeGreaterThanOrEqual(44);
});
test('pusty stan: klikalne przykłady zapytań jak w nakładce wyszukiwarki', async ({ page }) => {
  await page.route('**/api/notion', route => route.fulfill({ json: { results: [], count: 0 } }));
  await page.goto(`${BASE}/szukaj?q=${encodeURIComponent('qqzzxx brak')}`);
  const empty = page.getByTestId('search-empty');
  await expect(empty).toBeVisible();
  const chips = empty.getByTestId('search-empty-suggestion');
  await expect(chips).toHaveText(['P0300', 'nie odpala', 'pompa paliwa', 'VIN']);
  await expect(chips.nth(1)).toHaveAttribute('href', '/szukaj?q=nie%20odpala');
  const box = await chips.first().boundingBox();
  expect(box.height, 'cel dotykowy przykładu min. 44 px').toBeGreaterThanOrEqual(44);
  await chips.nth(1).click();
  await expect(page).toHaveURL(/[?&]q=nie(\+|%20)odpala/);
  await expect(page.getByTestId('search-status')).toBeVisible();
});
