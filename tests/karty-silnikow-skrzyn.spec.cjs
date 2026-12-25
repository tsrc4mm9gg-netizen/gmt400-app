// Karty silników i skrzyń: indeks /silniki z filtrem, karty silnika i skrzyni,
// sekcje tematyczne, grafiki z licencją / kafelek typograficzny, cele ≥44 px, brak przewijania w bok.
const { test, expect } = require('@playwright/test');
const BASE = process.env.UX_BASE || 'http://127.0.0.1:3100';
const noHScroll = page => page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);

test('indeks /silniki: hero, 11 kafelków silników, filtr diesel, sekcja skrzyń', async ({ page }) => {
  await page.goto(BASE + '/silniki');
  await expect(page.getByRole('heading', { level: 1, name: /Karty silników i skrzyń/ })).toBeVisible();
  const tiles = page.getByTestId('engine-tiles').locator('> li');
  await expect(tiles).toHaveCount(11);
  await expect(page.getByTestId('gearbox-tiles').locator('> li')).toHaveCount(8);
  await expect(page.getByRole('link', { name: 'Punkty zmiany biegów 4L60-E i 4L80-E' }).first())
    .toHaveAttribute('href', '/skrzynie');

  await page.getByRole('button', { name: 'Diesel', exact: true }).click();
  await expect(tiles).toHaveCount(3);
  await expect(page.getByText('Pokazano 3 z 11 silników.')).toBeVisible();
  await page.getByRole('button', { name: 'Benzyna', exact: true }).click();
  await expect(tiles).toHaveCount(8);
  await page.getByRole('button', { name: 'Wszystkie', exact: true }).click();
  await expect(tiles).toHaveCount(11);

  const l31 = page.getByRole('link', { name: /Karta silnika 5\.7 Vortec 5700/ });
  await expect(l31).toHaveAttribute('href', '/silniki/5-7-vortec-l31');
  expect((await l31.boundingBox()).height).toBeGreaterThanOrEqual(43.5);
  expect(await noHScroll(page)).toBeLessThanOrEqual(1);
});

test('karta L31: sekcje tematyczne, dane 1998, części, schemat poglądowy, canonical', async ({ page }) => {
  const res = await page.goto(BASE + '/silniki/5-7-vortec-l31');
  expect(res.status()).toBe(200);
  await expect(page.getByRole('heading', { level: 1, name: /Silnik 5\.7 Vortec 5700/ })).toBeVisible();
  await expect(page.getByText(/Krótka odpowiedź:/)).toBeVisible();
  await expect(page.getByText('RPO: L31').first()).toBeVisible();
  // Brak licencjonowanego zdjęcia Vortec w repo = profesjonalna ilustracja techniczna blueprint, nie wymyślone zdjęcie.
  await expect(page.getByTestId('powertrain-schematic')).toBeVisible();
  await expect(page.getByTestId('powertrain-schematic').locator('img'))
    .toHaveAttribute('src', '/powertrain-illustrations/5-7-vortec-l31.svg');
  await expect(page.getByText('Schemat poglądowy (ilustracja techniczna, nie zdjęcie).')).toBeVisible();
  for (const heading of ['Dane techniczne', 'Modele z tym silnikiem', 'Skrzynie parowane z tym silnikiem', 'Typowe usterki i diagnoza',
    'Płyny, pojemności i momenty', 'Zweryfikowane części', 'Schematy dla tego silnika',
    'Jak rozpoznać ten silnik', 'Powiązane karty silników']) {
    await expect(page.getByRole('heading', { level: 2, name: heading })).toBeVisible();
  }
  await expect(page.getByTestId('engine-mech')).toContainText('1-8-4-3-6-5-7-2');
  await expect(page.getByRole('link', { name: /Kod P0300/ }).first()).toHaveAttribute('href', '/kody-obd/p0300');
  await expect(page.getByRole('link', { name: /Pojemność oleju/ }).first()).toHaveAttribute('href', '/pojemnosci#olej');
  // Po audycie: usterki z opisem, wartości płynów na karcie, link do karty skrzyni.
  await expect(page.getByText(/Uszczelka dolnego kolektora ssącego/)).toBeVisible();
  await expect(page.getByText(/CMP retard/).first()).toBeVisible();
  await expect(page.getByText(/4,8 l/).first()).toBeVisible();
  await expect(page.getByRole('link', { name: /Karta skrzyni 4L60-E/ })).toHaveAttribute('href', '/skrzynie/4l60-e');
  await expect(page.getByText('GF652').first()).toBeVisible();
  await expect(page.locator('link[rel="canonical"]'))
    .toHaveAttribute('href', 'https://www.gmt400.pl/silniki/5-7-vortec-l31');
  expect(await noHScroll(page)).toBeLessThanOrEqual(1);
});

test('karta 6.5 TD: grafika z autorem i licencją, diagnoza diesla', async ({ page }) => {
  await page.goto(BASE + '/silniki/6-5-turbodiesel-l56-l65');
  await expect(page.getByRole('heading', { level: 1, name: /6\.5 turbodiesel/ })).toBeVisible();
  const figure = page.locator('figure').first();
  await expect(figure).toBeVisible();
  await expect(figure).toContainText('Licencja:');
  await expect(figure).toContainText('domena publiczna');
  await expect(page.getByRole('link', { name: /Nie odpala \(diesel\)/ }))
    .toHaveAttribute('href', '/diagnoza?objaw=nie-odpala&silnik=diesel');
  expect(await noHScroll(page)).toBeLessThanOrEqual(1);
});

test('karta 4L60-E: przełożenia, kody P0700/P0740/P0751, części TF289/TOS18663', async ({ page }) => {
  await page.goto(BASE + '/skrzynie/4l60-e');
  await expect(page.getByRole('heading', { level: 1, name: /Skrzynia 4L60-E/ })).toBeVisible();
  await expect(page.getByText('3,059', { exact: true })).toBeVisible();
  await expect(page.getByText(/Dexron-III/).first()).toBeVisible();
  for (const code of ['p0700', 'p0740', 'p0751']) {
    await expect(page.locator(`a[href="/kody-obd/${code}"]`).first()).toBeVisible();
  }
  await expect(page.getByRole('link', { name: /Punkty zmiany biegów/ }).first())
    .toHaveAttribute('href', '/skrzynie');
  await expect(page.getByText('TF289').first()).toBeVisible();
  await expect(page.getByText('TOS18663').first()).toBeVisible();
  expect(await noHScroll(page)).toBeLessThanOrEqual(1);
});

test('karta NV4500: płyn Syntorq LT z numerem GM, modele i silniki, grafika K2500 z licencją', async ({ page }) => {
  await page.goto(BASE + '/skrzynie/nv4500');
  await expect(page.getByRole('heading', { level: 1, name: /Skrzynia NV4500/ })).toBeVisible();
  await expect(page.getByText(/75W-90 GL-4/).first()).toBeVisible();
  await expect(page.getByText(/12346190/).first()).toBeVisible();
  await expect(page.getByRole('heading', { level: 2, name: 'Modele z tą skrzynią' })).toBeVisible();
  await expect(page.getByRole('heading', { level: 2, name: 'Silniki parowane z tą skrzynią' })).toBeVisible();
  await expect(page.getByRole('link', { name: /Karta silnika 6\.5 turbodiesel/ })).toHaveAttribute('href', '/silniki/6-5-turbodiesel-l56-l65');
  await expect(page.locator('figure').first()).toContainText('Licencja:');
  expect(await noHScroll(page)).toBeLessThanOrEqual(1);
});

test('/skrzynie: sekcja kart na górze, dotychczasowa treść zachowana', async ({ page }) => {
  await page.goto(BASE + '/skrzynie');
  await expect(page.getByRole('heading', { level: 1, name: /Punkty zmiany biegów/ })).toBeVisible();
  await expect(page.getByTestId('gearbox-tiles').locator('> li')).toHaveCount(8);
  await expect(page.getByRole('heading', { name: 'Jak to działa' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Szybka diagnoza problemów' })).toBeVisible();
  expect(await noHScroll(page)).toBeLessThanOrEqual(1);
});

test('nawigacja: stopka i karta modelu linkują do kart silników', async ({ page }) => {
  await page.goto(BASE + '/silniki');
  const footerLink = page.locator('footer').getByRole('link', { name: 'Silniki i skrzynie' });
  await expect(footerLink).toHaveAttribute('href', '/silniki');

  await page.goto(BASE + '/modele/tahoe-4d');
  const engineLink = page.getByRole('link', { name: /Karta silnika 5\.7 Vortec 5700/ });
  await expect(engineLink).toHaveAttribute('href', '/silniki/5-7-vortec-l31');
  expect(await noHScroll(page)).toBeLessThanOrEqual(1);
});

test('nieznany slug karty = 404', async ({ page }) => {
  const res = await page.goto(BASE + '/silniki/nie-ma-takiego');
  expect(res.status()).toBe(404);
  const res2 = await page.goto(BASE + '/skrzynie/nie-ma-takiej');
  expect(res2.status()).toBe(404);
});


test('karta L49: wiersz pojemności 6.5 NA i dane mechaniczne 1994', async ({ page }) => {
  await page.goto(BASE + '/silniki/6-5-diesel-l49');
  await expect(page.getByText(/6\.5 diesel wolnossący \(L49\)/).first()).toBeVisible();
  await expect(page.getByTestId('engine-mech-early')).toContainText('21,3');
  expect(await noHScroll(page)).toBeLessThanOrEqual(1);
});

test('linki zwrotne do kart z pojemności i diagnozy', async ({ page }) => {
  await page.goto(BASE + '/pojemnosci');
  await expect(page.getByRole('link', { name: /Karty silników GMT400/ })).toHaveAttribute('href', '/silniki');
  await page.goto(BASE + '/diagnoza');
  await expect(page.getByRole('link', { name: /Karta NV4500/ })).toHaveAttribute('href', '/skrzynie/nv4500');
  expect(await noHScroll(page)).toBeLessThanOrEqual(1);
});


test('kompleksowo L31 i 6.5 TD: tematy manuali, błąd TP-1006, różnice rocznikowe 6.5', async ({ page }) => {
  await page.goto(BASE + '/silniki/5-7-vortec-l31');
  await expect(page.getByRole('heading', { name: 'Budowa, dane i diagnostyka z manuali GM' })).toBeVisible();
  await expect(page.getByTestId('manual-topics')).toContainText('TP-1006');
  await expect(page.getByTestId('manual-topics')).toContainText('błąd druku');
  await expect(page.getByTestId('manual-topics')).toContainText('Cam Retard Offset');
  expect(await noHScroll(page)).toBeLessThanOrEqual(1);

  await page.goto(BASE + '/silniki/6-5-turbodiesel-l56-l65');
  await expect(page.getByTestId('manual-topics')).toContainText('7,6 l');
  await expect(page.getByTestId('manual-topics')).toContainText('20,2:1');
  await expect(page.getByTestId('manual-topics')).toContainText('L56 vs L65');
  await expect(page.getByTestId('manual-topics')).toContainText('fuel solenoid driver');
  expect(await noHScroll(page)).toBeLessThanOrEqual(1);
});

test('kompleksowo LH6/LL4: różnice LH6 vs LL4 i części z katalogu GM', async ({ page }) => {
  await page.goto(BASE + '/silniki/6-2-diesel-lh6-ll4');
  await expect(page.getByTestId('manual-topics')).toContainText('LH6 vs LL4');
  await expect(page.getByTestId('manual-topics')).toContainText('17084728');
  await expect(page.getByText('5613738').first()).toBeVisible();
  await expect(page.getByText(/Katalog części GM Light Trucks/).first()).toBeVisible();
  expect(await noHScroll(page)).toBeLessThanOrEqual(1);
});

test('kompleksowo 4L80-E: budowa, sterowanie, failsafe, części MT1', async ({ page }) => {
  await page.goto(BASE + '/skrzynie/4l80-e');
  await expect(page.getByRole('heading', { name: 'Budowa, rozpoznanie i diagnostyka ze źródeł' })).toBeVisible();
  await expect(page.getByTestId('manual-topics')).toContainText('Tryb awaryjny (failsafe)');
  await expect(page.getByTestId('manual-topics')).toContainText('P1810');
  await expect(page.getByTestId('manual-topics')).toContainText('zestawy planetarne');
  await expect(page.getByText('8678757').first()).toBeVisible();
  expect(await noHScroll(page)).toBeLessThanOrEqual(1);
});

test('kompleksowo NV4500 i TH400: warianty MT8/MW3, wsteczny wtórny, części katalogowe', async ({ page }) => {
  await page.goto(BASE + '/skrzynie/nv4500');
  await expect(page.getByTestId('manual-topics')).toContainText('Warianty NV4500 MT8 / MW3');
  await expect(page.getByTestId('manual-topics')).toContainText('przełożeń NV4500 nie podają');
  await expect(page.getByText(/5,61 — źródło wtórne/).first()).toBeVisible();
  await expect(page.getByText('15635260').first()).toBeVisible();
  expect(await noHScroll(page)).toBeLessThanOrEqual(1);

  await page.goto(BASE + '/skrzynie/th400-3l80');
  await expect(page.getByTestId('manual-topics')).toContainText('Rozpoznanie TH400');
  await expect(page.getByText('12337210').first()).toBeVisible();
  expect(await noHScroll(page)).toBeLessThanOrEqual(1);
});

test('kompleksowo NV3500: RPO M50, pojemności 2,0/1,98 l, jawny brak części MG5', async ({ page }) => {
  await page.goto(BASE + '/skrzynie/nv3500');
  await expect(page.getByText(/MG5 \/ M50/).first()).toBeVisible();
  await expect(page.getByTestId('manual-topics')).toContainText('brak sekcji w manualu 1999');
  await expect(page.getByText(/2,0 l w manualach serwisowych/).first()).toBeVisible();
  await expect(page.getByText(/1,98 l/).first()).toBeVisible();
  await expect(page.getByText(/nie da się jednoznacznie przypisać numerów do NV3500/).first()).toBeVisible();
  expect(await noHScroll(page)).toBeLessThanOrEqual(1);
});

// Ponowny przebieg CI po lokalnej weryfikacji zestawu UX.
