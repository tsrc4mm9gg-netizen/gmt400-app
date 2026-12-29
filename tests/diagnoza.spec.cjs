// Narzędzie /diagnoza „Co się dzieje z moim autem?”: wybór objawu → pytania → lista przyczyn z linkami do wpisów.
// Chromium + WebKit, telefon 390×844 i komputer 1280×800 (dodatkowo sprawdzamy szerokość 768).
const { test, expect } = require('@playwright/test');
const path = require('node:path');
const { hydrated } = require('./helpers/hydration.cjs');
const BASE = process.env.UX_BASE || 'http://127.0.0.1:3100';
const NODATA_BASE = process.env.NODATA_BASE || 'http://127.0.0.1:3100';
const FIXTURE = path.join(__dirname, 'fixtures', 'notion-diagnoza.json');
const SYMPTOM_IDS = ['nie-odpala', 'szarpie-gasnie', 'check-engine', 'wycieki', 'halasy', 'hamulce', 'skrzynia', 'klima-ogrzewanie', 'elektryka', 'przegrzewanie', 'paliwo-dym'];

async function guard(page, { notion = 'fixture' } = {}) {
  const errors = [];
  const benign = message => /[?&]_rsc=.*access control checks/.test(message);
  page.on('pageerror', error => { if (!benign(error.message)) errors.push('pageerror: ' + error.message); });
  page.on('console', message => { if (message.type() === 'error' && !/Failed to load resource|_vercel\/insights\/script\.js|Refused to execute as script because "X-Content-Type-Options: nosniff"/.test(message.text()) && !benign(message.text())) errors.push('console: ' + message.text()); });
  await page.context().route(url => url.pathname.startsWith('/api/notion'), route => notion === 'fixture'
    ? route.fulfill({ path: FIXTURE, contentType: 'application/json' })
    : route.fulfill({ status: 502, contentType: 'application/json', body: '{"error":"test"}' }));
  return errors;
}
async function noHorizontalScroll(page) {
  expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(1);
}
async function open(page, query = '') {
  await page.goto(BASE + '/diagnoza' + query);
  await expect(page.getByTestId('diagnoza-tool')).toBeVisible();
  await hydrated(page.getByTestId('diagnoza-tool').locator('button').first());
}

test('/diagnoza: 11 kategorii objawów + „Inny objaw”, jeden H1, tytuł i canonical', async ({ page }) => {
  const errors = await guard(page);
  await open(page);
  await expect(page.locator('h1')).toHaveCount(1);
  await expect(page.locator('h1')).toHaveText('Co się dzieje z moim autem?');
  await expect(page).toHaveTitle(/Diagnoza objawów GMT400/);
  await expect(page.locator('link[rel=canonical]')).toHaveAttribute('href', 'https://www.gmt400.pl/diagnoza');
  for (const id of SYMPTOM_IDS) {
    const tile = page.getByTestId('symptom-' + id);
    await expect(tile).toBeVisible();
    expect((await tile.boundingBox()).height).toBeGreaterThanOrEqual(44);
  }
  await expect(page.getByTestId('symptom-other')).toHaveAttribute('href', '/szukaj');
  await expect(page.locator('[data-testid^=symptom-]:not([data-testid=symptom-other]):not([data-testid=symptom-picker]):not([data-testid=symptom-panel]):not([data-testid=symptom-selected]):not([data-testid=symptom-change])')).toHaveCount(11);
  await noHorizontalScroll(page);
  expect(errors).toEqual([]);
});

test('/diagnoza: nie odpala → diesel → rozrusznik: lista przyczyn, dopasowanie, linki do /baza/[id]', async ({ page }) => {
  const errors = await guard(page);
  await open(page);
  await page.getByTestId('symptom-nie-odpala').click();
  await expect(page.getByTestId('symptom-selected')).toHaveText('Nie odpala');
  await expect(page).toHaveURL(/\/diagnoza\?objaw=nie-odpala$/);
  await expect(page.getByTestId('question-silnik')).toBeVisible();
  const before = Number((await page.getByTestId('results-count').innerText()).replace(/\D/g, ''));
  expect(before).toBeGreaterThanOrEqual(5);

  const diesel = page.getByTestId('option-silnik-diesel');
  await diesel.click();
  await expect(diesel).toHaveAttribute('aria-pressed', 'true');
  await expect(page).toHaveURL(/silnik=diesel/);
  const afterDiesel = Number((await page.getByTestId('results-count').innerText()).replace(/\D/g, ''));
  expect(afterDiesel).toBeLessThan(before); // przyczyny „tylko benzyna” znikają

  const q = page.getByTestId('question-rozrusznik');
  await q.locator('button').first().click();
  await expect(page.locator('[data-testid=cause-list] [data-testid=cause-match]').first()).toContainText('Pasuje:');
  // pierwsza przyczyna to ta pasująca do odpowiedzi
  const firstCause = page.locator('[data-testid=cause-list] > li').first();
  await expect(firstCause.getByTestId('cause-match')).toHaveCount(1);
  await expect(firstCause).toContainText(/sprawdź w swoim aucie \/ manualu/i);
  const hrefs = await page.getByTestId('cause-link').evaluateAll(as => as.map(a => a.getAttribute('href')));
  expect(hrefs.length).toBeGreaterThan(3);
  expect(hrefs.some(h => /^\/baza\/[0-9a-f-]{36}$/.test(h))).toBe(true);
  // tytuły wpisów z Notion i tagi model/lata są widoczne w wierszach linków
  await expect(firstCause.getByTestId('cause-link').first()).toContainText(/Model:/);
  await expect(page.getByText('Ładowanie wpisu…')).toHaveCount(0);
  await noHorizontalScroll(page);
  expect(errors).toEqual([]);
});

test('/diagnoza: link do wpisu otwiera /baza/[id]; „Zmień” i przycisk wstecz wracają do wyboru objawu', async ({ page }) => {
  await guard(page);
  await open(page);
  await page.getByTestId('symptom-wycieki').click();
  await expect(page.getByTestId('symptom-panel')).toBeVisible();
  await page.getByTestId('symptom-change').click();
  await expect(page.getByTestId('symptom-picker')).toBeVisible();
  await page.goBack();
  await expect(page.getByTestId('symptom-panel')).toBeVisible();
  await expect(page.getByTestId('symptom-selected')).toHaveText('Wycieki');
  await page.goBack();
  await expect(page.getByTestId('symptom-picker')).toBeVisible();
  await page.goForward();
  const link = page.getByTestId('cause-link').first();
  const href = await link.getAttribute('href');
  const linkText = await link.innerText();
  await link.click();
  // Link prowadzi pod UUID, a strona wpisu przekierowuje stare adresy /baza/<uuid> na czytelny
  // slug (permanentRedirect w src/app/baza/[id]/page.tsx). Czy przekierowanie nastąpi, zależy
  // od tego, czy przeglądarka zdążyła pobrać link z wyprzedzeniem (prefetch) przed kliknięciem:
  // pobranie z wyprzedzeniem zwraca sam wpis, a zwykłe przejście — przekierowanie na slug.
  // Oba końcowe adresy są poprawne, więc akceptujemy UUID z linku albo slug z canonical.
  await expect(page).toHaveURL(/\/baza\//);
  const canonical = await page.locator('link[rel=canonical]').getAttribute('href');
  const expected = [BASE + href, canonical?.replace('https://www.gmt400.pl', BASE)];
  expect(expected).toContain(page.url());
  // Trafiliśmy na właściwy wpis, nie na przypadkową stronę /baza/.
  const h1 = await page.locator('h1').innerText();
  expect(linkText).toContain(h1);
});

test('/diagnoza: głęboki link ?objaw=…&odpowiedzi odtwarza stan; błędna wartość jest ignorowana', async ({ page }) => {
  const errors = await guard(page);
  await open(page, '?objaw=hamulce&objaw2=x');
  await expect(page.getByTestId('symptom-selected')).toHaveText('Hamulce');
  await page.goto(BASE + '/diagnoza?objaw=hamulce&kiedy=nie-ma-takiej');
  await expect(page.getByTestId('symptom-selected')).toHaveText('Hamulce');
  await expect(page.locator('[aria-pressed=true]')).toHaveCount(0);
  await page.goto(BASE + '/diagnoza?objaw=nie-ma');
  await expect(page.getByTestId('symptom-picker')).toBeVisible();
  expect(errors).toEqual([]);
});

test('/diagnoza: każdy z 11 objawów daje listę przyczyn z linkami; luka treści jest jawnie oznaczona', async ({ page }) => {
  const errors = await guard(page);
  await open(page);
  for (const id of SYMPTOM_IDS) {
    await page.getByTestId('symptom-' + id).click();
    await expect(page.locator('[data-testid=cause-list] > li').first()).toBeVisible();
    expect(await page.locator('[data-testid=cause-list] > li').count(), id).toBeGreaterThanOrEqual(3);
    expect(await page.getByTestId('cause-link').count(), id).toBeGreaterThanOrEqual(3);
    await expect(page.getByText('Ładowanie wpisu…')).toHaveCount(0);
    await noHorizontalScroll(page);
    await page.getByTestId('symptom-change').click();
  }
  await page.getByTestId('symptom-check-engine').click();
  await expect(page.getByTestId('gaps')).toContainText('Brak wpisu w bazie');
  expect(errors).toEqual([]);
});

test('/diagnoza: gdy Notion nie odpowiada, przyczyny nadal się pokazują z ogólnymi linkami do bazy (bez błędu strony)', async ({ page }) => {
  // Scenariusz awarii wymaga serwera BEZ danych Notion po stronie SSR (zwykły build, port 3100) — wtedy przeglądarka sama pobiera /api/notion.
  await guard(page, { notion: 'fail' });
  await page.goto(NODATA_BASE + '/diagnoza?objaw=nie-odpala');
  await expect(page.getByTestId('diagnoza-tool')).toBeVisible();
  await hydrated(page.getByTestId('diagnoza-tool').locator('button').first());
  const list = page.getByTestId('cause-list');
  await expect(list).toBeVisible();
  await expect(page.getByText('Wpis w bazie wiedzy').first()).toBeVisible({ timeout: 20000 });
  await expect(list.locator('> li').first()).toBeVisible();
});

test('/diagnoza: szerokość 768 — bez poziomego przewijania, kafelki w siatce', async ({ page }) => {
  await guard(page);
  await page.setViewportSize({ width: 768, height: 1024 });
  await open(page);
  await noHorizontalScroll(page);
  await page.getByTestId('symptom-elektryka').click();
  await expect(page.getByTestId('cause-list')).toBeVisible();
  await noHorizontalScroll(page);
  const boxes = await page.getByTestId('cause-list').locator('> li').evaluateAll(els => els.map(e => { const r = e.getBoundingClientRect(); return [r.left, r.right]; }));
  for (const [l, r] of boxes) { expect(l).toBeGreaterThanOrEqual(0); expect(r).toBeLessThanOrEqual(768); }
});

test('/diagnoza: paleta premium granat+bursztyn — brak czerwieni i żółci poza bursztynem', async ({ page }) => {
  await guard(page);
  await open(page, '?objaw=przegrzewanie');
  await expect(page.getByTestId('cause-list')).toBeVisible();
  for (const url of ['/diagnoza', '/diagnoza?objaw=przegrzewanie']) {
    await page.goto(BASE + url);
    await expect(page.getByTestId('diagnoza-tool')).toBeVisible();
    const bad = await page.evaluate(() => {
      const parse = value => { const m = value.match(/rgba?\(([\d.]+)[ ,]+([\d.]+)[ ,]+([\d.]+)(?:[ ,/]+([\d.]+))?/); return m ? [+m[1], +m[2], +m[3], m[4] === undefined ? 1 : +m[4]] : null; };
      const found = [];
      for (const el of document.querySelector('[data-testid=diagnoza-tool]').querySelectorAll('*')) {
        const cs = getComputedStyle(el);
        for (const prop of ['color', 'backgroundColor', 'borderTopColor', 'outlineColor']) {
          const c = parse(cs[prop]); if (!c || c[3] < 0.2) continue;
          const [r, g, b] = c.slice(0, 3).map(v => v / 255);
          const max = Math.max(r, g, b), min = Math.min(r, g, b), d = max - min;
          if (max < 0.25 || d / (max || 1) < 0.3) continue; // grafit / srebro / biel
          let h = d === 0 ? 0 : max === r ? ((g - b) / d) % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
          h = (h * 60 + 360) % 360;
          if ((h < 25 || (h >= 55 && h < 190) || h > 340)) found.push(`${el.tagName}.${prop}=${cs[prop]}`);
        }
      }
      return found;
    });
    expect(bad).toEqual([]);
  }
});

test('strona główna: wyraźny kafel „Co się dzieje z moim autem?” prowadzi do /diagnoza', async ({ page }) => {
  await guard(page);
  await page.goto(BASE + '/');
  const tile = page.getByTestId('home-diagnoza');
  await expect(tile).toBeVisible();
  expect((await tile.boundingBox()).height).toBeGreaterThanOrEqual(44);
  // Przycisk VIN jest w zwiniętym akordeonie „Dane serwisowe” (HomeStart); otwieramy go, aby sprawdzić działanie CTA.
  await page.getByRole('button', { name: 'Dane serwisowe' }).click();
  await hydrated(page.getByTestId('home-vin-cta'));
  await tile.click();
  await expect(page).toHaveURL(BASE + '/diagnoza');
  await expect(page.getByTestId('symptom-picker')).toBeVisible();
  await noHorizontalScroll(page);
});

test('/diagnoza: „karta kroku” — przyczyna rozwija się po kliknięciu, 2–4 kroki z wpisu, link do pełnego wpisu', async ({ page }) => {
  const errors = await guard(page);
  await open(page, '?objaw=klima-ogrzewanie');
  const cards = page.getByTestId('cause-list').locator('> li');
  const count = await cards.count();
  expect(count).toBeGreaterThanOrEqual(3);
  await expect(cards.first().locator('details[data-testid=cause-card]')).toHaveJSProperty('open', true); // tylko pierwsza otwarta
  await expect(cards.nth(1).locator('details[data-testid=cause-card]')).toHaveJSProperty('open', false);
  // znajdź przyczynę z krokami; zamknięta przyczyna ukrywa kroki, kliknięcie je pokazuje
  let target = -1;
  for (let i = 1; i < count && target < 0; i++) if (await cards.nth(i).getByTestId('step-list').count()) target = i;
  expect(target, 'klima/ogrzewanie powinno mieć co najmniej jedną przyczynę z krokami z wpisu').toBeGreaterThan(0);
  const card = cards.nth(target);
  await expect(card.getByTestId('step-list').first()).toBeHidden();
  await card.getByTestId('cause-toggle').click();
  const list = card.getByTestId('step-list').first();
  await expect(list).toBeVisible();
  const n = await list.locator('ol > li').count();
  expect(n).toBeGreaterThanOrEqual(2);
  expect(n).toBeLessThanOrEqual(4);
  for (const text of await list.locator('ol > li').allInnerTexts()) { expect(text.trim().length).toBeGreaterThan(7); expect(text.length).toBeLessThanOrEqual(140); }
  const full = list.getByTestId('step-full-link');
  await expect(full).toContainText('Pełny wpis');
  expect(await full.getAttribute('href')).toMatch(/^\/baza\/[0-9a-f-]{36}$/);
  await noHorizontalScroll(page);
  await card.getByTestId('cause-toggle').click();
  await expect(list).toBeHidden();
  // wpis bez ponumerowanych kroków pokazuje tylko link (bez wymyślonych kroków)
  const linkCount = await page.getByTestId('cause-link').count();
  const stepBlocks = await page.getByTestId('step-list').count();
  expect(linkCount).toBeGreaterThan(stepBlocks);
  expect(errors).toEqual([]);
});

test('/diagnoza: karta kroku po zmianie odpowiedzi — otwarta jest tylko najlepsza przyczyna, a zwijanie nie psuje układu (390/768/1280)', async ({ page }) => {
  const errors = await guard(page);
  for (const width of [390, 768, 1280]) {
    await page.setViewportSize({ width, height: 900 });
    await open(page, '?objaw=skrzynia&typ=automat&rodzaj=slizga');
    await expect(page.getByTestId('cause-list').locator('> li').first()).toBeVisible();
    const open1 = await page.locator('details[data-testid=cause-card][open]').count();
    expect(open1).toBe(1);
    await page.getByTestId('cause-toggle').nth(1).click();
    await expect(page.locator('details[data-testid=cause-card][open]')).toHaveCount(2);
    await noHorizontalScroll(page);
    const boxes = await page.getByTestId('cause-list').locator('> li').evaluateAll(els => els.map(e => { const r = e.getBoundingClientRect(); return [r.left, r.right]; }));
    for (const [l, r] of boxes) { expect(l).toBeGreaterThanOrEqual(0); expect(r).toBeLessThanOrEqual(width + 1); }
  }
  expect(errors).toEqual([]);
});

test('/diagnoza: „Kręci wolno, klika lub nie kręci” przełącza ścieżkę na rozrusznik 1999 L31 i pyta o skrzynię tylko na s5', async ({ page }) => {
  const errors = await guard(page);
  await open(page, '?objaw=nie-odpala');
  await expect(page.getByTestId('flow-confirm')).toBeVisible();
  await expect(page.getByTestId('legacy-heading')).toBeVisible();

  await page.getByTestId('option-rozrusznik-slabo').click();
  await expect(page).toHaveURL(/rozrusznik=slabo/);
  await page.getByTestId('flow-field-model').selectOption('Tahoe 4-door');
  await page.getByTestId('flow-field-year').selectOption('1999');
  await page.getByTestId('flow-field-drive').selectOption('4WD');
  await page.getByTestId('flow-field-engine').selectOption('L31');
  await expect(page.getByTestId('flow-coverage')).toContainText('Ścieżka pasuje do tej wersji auta');
  await page.getByTestId('flow-confirm-yes').click();

  await expect(page.getByTestId('flow-title')).toContainText('System Check - Starting');
  await expect(page.getByTestId('flow-safety')).toBeVisible();
  await page.getByTestId('flow-answer-zielone-i-ok').click();
  await page.getByTestId('flow-answer-cisza').click();

  await expect(page.getByTestId('flow-title')).toHaveText('Potrzebna dana do kroku');
  await page.getByTestId('flow-unavailable').getByRole('button', { name: 'Automatyczna (A/T)' }).click();
  await expect(page.getByTestId('flow-safety')).toBeVisible();
  await page.getByTestId('flow-answer-dziala-poza').click();

  await expect(page.getByTestId('flow-result')).toBeVisible();
  await expect(page.getByTestId('flow-title')).toHaveText('Do sprawdzenia w warsztacie: wyłącznik P/N lub sprzęgła');
  await expect(page.getByTestId('cause-list')).toBeVisible();
  await noHorizontalScroll(page);
  expect(errors).toEqual([]);
});

test('/diagnoza: ścieżka rozrusznika — stop „nie robię” oraz gałąź klika bez progów 9,5 V / 0,5 V', async ({ page }) => {
  const errors = await guard(page);
  await open(page, '?objaw=nie-odpala&rozrusznik=slabo');
  await page.getByTestId('flow-field-model').selectOption('Suburban 1500');
  await page.getByTestId('flow-field-year').selectOption('1999');
  await page.getByTestId('flow-field-drive').selectOption('2WD');
  await page.getByTestId('flow-field-engine').selectOption('L31');
  await page.getByTestId('flow-confirm-yes').click();

  await page.getByTestId('flow-answer-zielone-i-ok').click();
  await page.getByTestId('flow-answer-wolno').click();
  await page.getByTestId('flow-answer-nie-robie').click();
  await expect(page.getByTestId('flow-stop')).toBeVisible();

  await page.getByTestId('flow-back').click();
  await page.getByTestId('flow-back').click();
  await page.getByTestId('flow-answer-klika').click();
  await expect(page.getByTestId('flow-title')).toContainText('Tylko klikanie cewki');
  await page.getByTestId('flow-answer-sprawdzono-zasilanie').click();
  await expect(page.getByTestId('flow-result')).toBeVisible();
  await page.locator('[data-testid=flow-details] summary').click();
  await expect(page.getByTestId('flow-sources')).toContainText('Starter Solenoid Clicks, Engine Does Not Crank');
  await noHorizontalScroll(page);
  expect(errors).toEqual([]);
});

test('/diagnoza: ręcznie wybrana wersja auta zostaje zachowana po zmianie ścieżki na rozrusznik', async ({ page }) => {
  const errors = await guard(page);
  await open(page);
  await page.getByTestId('symptom-nie-odpala').click();
  await page.getByTestId('flow-field-model').selectOption('Suburban 1500');
  await page.getByTestId('flow-field-year').selectOption('1999');
  await page.getByTestId('flow-field-drive').selectOption('2WD');
  await page.getByTestId('flow-field-engine').selectOption('L31');
  await expect(page.getByTestId('flow-vehicle')).toContainText('Suburban 1500 · 1999 · L31 · 2WD');

  await page.getByTestId('option-rozrusznik-slabo').click();
  await expect(page.getByTestId('flow-field-model')).toHaveValue('Suburban 1500');
  await expect(page.getByTestId('flow-field-year')).toHaveValue('1999');
  await expect(page.getByTestId('flow-field-drive')).toHaveValue('2WD');
  await expect(page.getByTestId('flow-field-engine')).toHaveValue('L31');
  await expect(page.getByTestId('flow-vehicle')).toContainText('Suburban 1500 · 1999 · L31 · 2WD');
  await expect(page.getByTestId('flow-coverage')).toContainText('Ścieżka pasuje do tej wersji auta');
  await expect(page.getByTestId('flow-confirm-yes')).toBeVisible();
  await noHorizontalScroll(page);
  expect(errors).toEqual([]);
});

test('/diagnoza: ręcznie wybrana wersja — odświeżenie (reload) oraz otwarcie linku w nowej karcie bez sessionStorage', async ({ page, browser }) => {
  const errors = await guard(page);
  await open(page);
  await page.getByTestId('symptom-nie-odpala').click();
  await page.getByTestId('flow-field-model').selectOption('Suburban 1500');
  await page.getByTestId('flow-field-year').selectOption('1999');
  await page.getByTestId('flow-field-drive').selectOption('2WD');
  await page.getByTestId('flow-field-engine').selectOption('L31');
  await page.getByTestId('option-rozrusznik-slabo').click();
  await page.getByTestId('flow-confirm-yes').click();
  await page.getByTestId('flow-answer-zielone-i-ok').click();

  await expect(page).toHaveURL(/wm=Suburban\+1500/);
  await expect(page).toHaveURL(/wr=1999/);
  await expect(page).toHaveURL(/wn=2WD/);
  await expect(page).toHaveURL(/ws=L31/);
  await expect(page).toHaveURL(/sciezka=zielone-i-ok/);
  const sharedUrl = page.url();

  // Reload w tej samej karcie po potwierdzeniu pomija flow-confirm i odtwarza krok z parametru sciezka
  await page.reload();
  await expect(page.getByTestId('diagnoza-tool')).toBeVisible();
  await hydrated(page.getByTestId('flow-answer-wolno'));
  await expect(page.getByTestId('flow-confirm')).toHaveCount(0);
  await expect(page.getByTestId('flow-step')).toBeVisible();
  await expect(page.getByTestId('flow-title')).toContainText('co robi rozrusznik');
  await expect(page.getByTestId('flow-manual-note')).toContainText('nie jest weryfikacja auta');

  // Otwarcie tego samego linku w świeżym kontekście (brak sessionStorage)
  const freshContext = await browser.newContext();
  const freshPage = await freshContext.newPage();
  const freshErrors = await guard(freshPage);
  await freshPage.goto(sharedUrl);
  await expect(freshPage.getByTestId('diagnoza-tool')).toBeVisible();
  await hydrated(freshPage.getByTestId('flow-confirm-yes'));
  await expect(freshPage.getByTestId('flow-field-model')).toHaveValue('Suburban 1500');
  await expect(freshPage.getByTestId('flow-vehicle')).toContainText('Suburban 1500 · 1999 · L31 · 2WD');
  await freshPage.getByTestId('flow-confirm-yes').click();
  await expect(freshPage.getByTestId('flow-title')).toContainText('co robi rozrusznik');
  await freshContext.close();
  expect(freshErrors).toEqual([]);
  expect(errors).toEqual([]);
});

test('/diagnoza: Wstecz przeglądarki, Zmień i zmiana wersji w trakcie ścieżki (4WD Tahoe i 2WD Suburban)', async ({ page }) => {
  const errors = await guard(page);
  await open(page);
  await page.getByTestId('symptom-nie-odpala').click();
  await page.getByTestId('flow-field-model').selectOption('Tahoe 4-door');
  await page.getByTestId('flow-field-year').selectOption('1999');
  await page.getByTestId('flow-field-drive').selectOption('4WD');
  await page.getByTestId('flow-field-engine').selectOption('L31');
  await page.getByTestId('option-rozrusznik-slabo').click();
  await expect(page.getByTestId('flow-field-model')).toHaveValue('Tahoe 4-door');
  await expect(page.getByTestId('flow-field-drive')).toHaveValue('4WD');

  // „Zmień” wraca do wyboru objawu, a Wstecz przywraca objaw wraz z zapisaną wersją
  await page.getByTestId('symptom-change').click();
  await expect(page.getByTestId('symptom-picker')).toBeVisible();
  await page.goBack();
  await expect(page.getByTestId('flow-field-model')).toHaveValue('Tahoe 4-door');
  await expect(page.getByTestId('flow-field-drive')).toHaveValue('4WD');
  await expect(page.getByTestId('flow-coverage')).toContainText('Ścieżka pasuje do tej wersji auta');

  // Potwierdzenie -> 2 odpowiedzi -> zmiana wersji w trakcie czyści odpowiedzi
  await page.getByTestId('flow-confirm-yes').click();
  await page.getByTestId('flow-answer-zielone-i-ok').click();
  await page.getByTestId('flow-answer-wolno').click();
  await expect(page.getByTestId('flow-title')).toContainText('napięcie akumulatora');

  await page.getByTestId('flow-change-version').click();
  await page.getByTestId('flow-field-model').selectOption('Suburban 1500');
  await page.getByTestId('flow-field-drive').selectOption('2WD');
  await page.getByTestId('flow-confirm-yes').click();
  await expect(page.getByTestId('flow-title')).toContainText('System Check - Starting');
  await expect(page.getByTestId('flow-excluded')).toHaveCount(0);
  await expect(page).not.toHaveURL(/sciezka=/);
  await noHorizontalScroll(page);
  expect(errors).toEqual([]);
});

test('/diagnoza: gałąź cisza — A/T i M/T, Wstecz nie zeruje skrzyni, zmiana skrzyni przelicza kroki od s5', async ({ page }) => {
  const errors = await guard(page);
  await open(page, '?objaw=nie-odpala&rozrusznik=slabo');
  await page.getByTestId('flow-field-model').selectOption('Suburban 1500');
  await page.getByTestId('flow-field-year').selectOption('1999');
  await page.getByTestId('flow-field-drive').selectOption('2WD');
  await page.getByTestId('flow-field-engine').selectOption('L31');
  await page.getByTestId('flow-confirm-yes').click();

  await page.getByTestId('flow-answer-zielone-i-ok').click();
  await page.getByTestId('flow-answer-cisza').click();
  await page.getByTestId('flow-unavailable').getByRole('button', { name: 'Automatyczna (A/T)' }).click();
  await page.getByTestId('flow-answer-cisza-wszedzie').click();
  await page.getByTestId('flow-answer-brak-napiecia').click();
  await expect(page.getByTestId('flow-title')).toContainText('Brak napięcia na zacisku S');

  // „Wstecz” nie zeruje wybranej skrzyni
  await page.getByTestId('flow-back').click();
  await expect(page.getByTestId('flow-fact-skrzynia-automatyczna')).toHaveAttribute('aria-pressed', 'true');
  await expect(page.getByTestId('flow-title')).toContainText('napięcie na zacisku S rozrusznika');

  // Zmiana skrzyni w trakcie na M/T cofa do s5 i przelicza następne kroki od nowa
  await page.getByTestId('flow-fact-skrzynia-manualna').click();
  await expect(page.getByTestId('flow-fact-skrzynia-manualna')).toHaveAttribute('aria-pressed', 'true');
  await expect(page.getByTestId('flow-title')).toContainText('wyłącznika P/N (A/T) lub sprzęgła (M/T)');
  await page.getByTestId('flow-answer-cisza-wszedzie').click();
  await page.getByTestId('flow-answer-jest-napiecie').click();
  await expect(page.getByTestId('flow-result')).toBeVisible();
  await expect(page.getByTestId('flow-title')).toContainText('rozrusznik i jego powierzchnie styku');
  await noHorizontalScroll(page);
  expect(errors).toEqual([]);
});

test('/diagnoza: wersja spoza zakresu oraz tryb bez sessionStorage działają poprawnie bez błędów', async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(window, 'sessionStorage', {
      configurable: true,
      get() {
        throw new DOMException('blocked', 'SecurityError');
      },
    });
  });
  const errors = await guard(page);
  await open(page);
  await page.getByTestId('symptom-nie-odpala').click();
  await page.getByTestId('flow-field-model').selectOption('Suburban 1500');
  await page.getByTestId('flow-field-year').selectOption('1998');
  await page.getByTestId('flow-field-drive').selectOption('2WD');
  await page.getByTestId('flow-field-engine').selectOption('L31');
  await expect(page.getByTestId('flow-coverage')).toContainText('Brak ścieżki dla tej wersji auta');
  await expect(page.getByTestId('flow-confirm-yes')).toHaveCount(0);

  // Zmiana ścieżki bez sessionStorage zachowuje wersję spoza zakresu
  await page.getByTestId('option-rozrusznik-slabo').click();
  await expect(page.getByTestId('flow-field-year')).toHaveValue('1998');
  await expect(page.getByTestId('flow-confirm-yes')).toHaveCount(0);

  // Rok 1999 + silnik "inny / nie wiem" również spoza zakresu i zostaje w polach
  await page.getByTestId('flow-field-year').selectOption('1999');
  await page.getByTestId('flow-field-engine').selectOption('inny / nie wiem');
  await expect(page.getByTestId('flow-coverage')).toContainText('Brak ścieżki dla tej wersji auta');
  await page.getByTestId('option-rozrusznik-slabo').click();
  await expect(page.getByTestId('flow-field-engine')).toHaveValue('inny / nie wiem');
  await noHorizontalScroll(page);
  expect(errors).toEqual([]);
});

test('/diagnoza: po potwierdzeniu zmiana ścieżki w obie strony wchodzi od razu w krok (A, D)', async ({ page }) => {
  const errors = await guard(page);
  await open(page);
  await page.getByTestId('symptom-nie-odpala').click();
  await page.getByTestId('flow-field-model').selectOption('Tahoe 4-door');
  await page.getByTestId('flow-field-year').selectOption('1999');
  await page.getByTestId('flow-field-drive').selectOption('4WD');
  await page.getByTestId('flow-field-engine').selectOption('L31');
  await page.getByTestId('flow-confirm-yes').click();
  await expect(page.getByTestId('flow-step')).toBeVisible();

  // Przełączenie KRECI -> ROZRUSZNIK bez powrotu do Potwierdź auto
  await page.getByTestId('option-rozrusznik-slabo').click();
  await expect(page.getByTestId('flow-confirm')).toHaveCount(0);
  await expect(page.getByTestId('flow-step')).toBeVisible();
  await expect(page.getByTestId('flow-title')).toContainText('System Check - Starting');
  await expect(page.getByTestId('flow-mode')).toContainText('Wersja: Tahoe 4-door · 1999 · L31 · 4WD');
  await expect(page.getByTestId('flow-manual-note')).toContainText('Wersja wybrana ręcznie');

  // Przełączenie ROZRUSZNIK -> KRECI (odkliknięcie „slabo”) również od razu pokazuje krok
  await page.getByTestId('option-rozrusznik-slabo').click();
  await expect(page.getByTestId('flow-confirm')).toHaveCount(0);
  await expect(page.getByTestId('flow-step')).toBeVisible();
  await expect(page.getByTestId('flow-title')).toContainText('Jak kręci rozrusznik?');
  await expect(page.getByTestId('flow-manual-note')).toContainText('nie jest weryfikacja auta');
  await noHorizontalScroll(page);
  expect(errors).toEqual([]);
});

test('/diagnoza: potwierdzenie utrzymuje się przy Wstecz/Dalej, powrocie na /diagnoza i w krokach', async ({ page }) => {
  const errors = await guard(page);
  await open(page);
  await page.getByTestId('symptom-nie-odpala').click();
  await page.getByTestId('flow-field-model').selectOption('Tahoe 4-door');
  await page.getByTestId('flow-field-year').selectOption('1999');
  await page.getByTestId('flow-field-drive').selectOption('4WD');
  await page.getByTestId('flow-field-engine').selectOption('L31');
  await page.getByTestId('flow-confirm-yes').click();

  await page.getByTestId('option-rozrusznik-slabo').click();
  await expect(page.getByTestId('flow-step')).toBeVisible();
  await page.getByTestId('flow-answer-zielone-i-ok').click();
  await expect(page.getByTestId('flow-title')).toContainText('co robi rozrusznik');

  // Wstecz w obrębie kroków nie pokazuje flow-confirm
  await page.getByTestId('flow-back').click();
  await expect(page.getByTestId('flow-confirm')).toHaveCount(0);
  await expect(page.getByTestId('flow-title')).toContainText('System Check - Starting');

  // „Zmień” -> Wstecz przeglądarki -> Dalej -> Wstecz w tej samej karcie nie wymaga ponownego potwierdzenia
  await page.getByTestId('symptom-change').click();
  await expect(page.getByTestId('symptom-picker')).toBeVisible();
  await page.goBack();
  await expect(page.getByTestId('flow-confirm')).toHaveCount(0);
  await expect(page.getByTestId('flow-step')).toBeVisible();
  await page.goForward();
  await expect(page.getByTestId('symptom-picker')).toBeVisible();
  await page.goBack();
  await expect(page.getByTestId('flow-step')).toBeVisible();

  // Ponowne wejście na /diagnoza?objaw=nie-odpala w tej samej karcie omija flow-confirm
  await page.goto(BASE + '/diagnoza?objaw=nie-odpala');
  await expect(page.getByTestId('diagnoza-tool')).toBeVisible();
  await hydrated(page.getByTestId('flow-answer-normalnie'));
  await expect(page.getByTestId('flow-confirm')).toHaveCount(0);
  await expect(page.getByTestId('flow-step')).toBeVisible();
  expect(errors).toEqual([]);
});

test('/diagnoza: zmiana wersji po potwierdzeniu, wersja L05/1996 spoza zakresu i manipulacja URL unieważniają potwierdzenie (C, F)', async ({ page }) => {
  const errors = await guard(page);
  await open(page);
  await page.getByTestId('symptom-nie-odpala').click();
  await page.getByTestId('flow-field-model').selectOption('Tahoe 4-door');
  await page.getByTestId('flow-field-year').selectOption('1999');
  await page.getByTestId('flow-field-drive').selectOption('4WD');
  await page.getByTestId('flow-field-engine').selectOption('L31');
  await page.getByTestId('flow-confirm-yes').click();
  await page.getByTestId('option-rozrusznik-slabo').click();
  await page.getByTestId('flow-answer-zielone-i-ok').click();
  await page.getByTestId('flow-answer-cisza').click();
  await page.getByTestId('flow-unavailable').getByRole('button', { name: 'Automatyczna (A/T)' }).click();

  // Zmiana wersji unieważnia potwierdzenie i czyści odpowiedzi oraz fakt skrzyni
  await page.getByTestId('flow-change-version').click();
  await expect(page.getByTestId('flow-confirm')).toBeVisible();
  await expect(page).not.toHaveURL(/sciezka=|wf=/);
  await page.getByTestId('flow-field-drive').selectOption('2WD');
  await page.getByTestId('flow-confirm-yes').click();
  await page.getByTestId('flow-answer-zielone-i-ok').click();
  await page.getByTestId('flow-answer-cisza').click();
  await expect(page.getByTestId('flow-title')).toHaveText('Potrzebna dana do kroku');

  // Zmiana silnika na „inny / nie wiem” unieważnia potwierdzenie (brak ścieżki), po powrocie do L31 i potwierdzeniu zmiana ścieżki znów bez klikania
  await page.getByTestId('flow-change-version').click();
  await page.getByTestId('flow-field-engine').selectOption('inny / nie wiem');
  await expect(page.getByTestId('flow-coverage')).toContainText('Brak ścieżki dla tej wersji auta');
  await expect(page.getByTestId('flow-confirm-yes')).toHaveCount(0);
  await page.getByTestId('flow-field-engine').selectOption('L31');
  await page.getByTestId('flow-confirm-yes').click();
  await page.getByTestId('option-rozrusznik-slabo').click();
  await expect(page.getByTestId('flow-step')).toBeVisible();

  // Ręczna zmiana parametru w adresie (wn=4WD zamiast 2WD) unieważnia potwierdzenie
  await page.goto(BASE + '/diagnoza?objaw=nie-odpala&rozrusznik=slabo&wm=Tahoe+4-door&wr=1999&wn=4WD&ws=L31');
  await expect(page.getByTestId('diagnoza-tool')).toBeVisible();
  await hydrated(page.getByTestId('flow-confirm-yes'));
  await expect(page.getByTestId('flow-confirm')).toBeVisible();
  await expect(page.getByTestId('flow-field-drive')).toHaveValue('4WD');

  // Link z rokiem 1996 / silnikiem L05 pozostaje spoza zakresu bez możliwości przejścia dalej
  await page.goto(BASE + '/diagnoza?objaw=nie-odpala&rozrusznik=slabo&wm=C1500&wr=1996&wn=2WD&ws=L05');
  await expect(page.getByTestId('diagnoza-tool')).toBeVisible();
  await hydrated(page.getByTestId('flow-field-year'));
  await expect(page.getByTestId('flow-coverage')).toContainText('Brak ścieżki dla tej wersji auta');
  await expect(page.getByTestId('flow-confirm-yes')).toHaveCount(0);
  expect(errors).toEqual([]);
});
