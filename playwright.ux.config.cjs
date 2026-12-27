// Testy kluczowych ścieżek: Chromium + WebKit, telefon 390×844 i komputer 1280×800.
// Lokalnie bez WebKit: PW_CHROMIUM_PATH=/usr/bin/google-chrome PW_PROJECTS=chromium npx playwright test --config=playwright.ux.config.cjs
const { defineConfig } = require('@playwright/test');
const chromiumLaunch = process.env.PW_CHROMIUM_PATH ? { executablePath: process.env.PW_CHROMIUM_PATH } : {};
const mobile = { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true };
const desktop = { viewport: { width: 1280, height: 800 } };
const all = [
  { name: 'chromium-mobile', use: { browserName: 'chromium', launchOptions: chromiumLaunch, ...mobile } },
  { name: 'chromium-desktop', use: { browserName: 'chromium', launchOptions: chromiumLaunch, ...desktop } },
  { name: 'webkit-mobile', use: { browserName: 'webkit', ...mobile } },
  { name: 'webkit-desktop', use: { browserName: 'webkit', ...desktop } },
];
const only = (process.env.PW_PROJECTS || '').split(',').filter(Boolean);
const config = defineConfig({
  testDir: './tests',
  testMatch: ['ux-key-paths.spec.cjs', 'search-overlay.spec.cjs', 'my-car-rpo.spec.cjs', 'vin-full.spec.cjs', 'issues-ux.spec.cjs', 'guides.spec.cjs', 'home-v2.spec.cjs', 'ssr-lists.spec.cjs', 'diagnoza.spec.cjs', 'etap2.spec.cjs', 'diy-illustrations.spec.cjs', 'rpo-scan.spec.cjs', 'punkt4.spec.cjs', 'diy-brief.spec.cjs', 'vin-requests.spec.cjs', 'app-shell.spec.cjs', 'moje-auto.spec.cjs', 'przeglady.spec.cjs', 'search-results-pagination.spec.cjs', 'premium-schematy-garaz.spec.cjs', 'karty-silnikow-skrzyn.spec.cjs', 'kody-bledow.spec.cjs', 'przewodnik-zaplon.spec.cjs', 'przewodnik-paliwo.spec.cjs', 'przewodnik-egr.spec.cjs'],
  // Timeout 90 s: na obciążonym runnerze pojedynczy test drzewka (kilka klików
  // z czekaniem na hydratację) przekraczał 60 s mimo poprawnego działania strony.
  // Retries 1 tylko w CI: flaky klik WebKit ma się wykryć jako flaky, a nie
  // blokować merge. UWAGA: bramka w .github/workflows/mobile-webkit.yml odrzuca
  // stats.flaky > 0 — workflow trzeba zaktualizować (upload przez przeglądarkę,
  // API nie ma uprawnienia workflows), inaczej odzyskany flake nadal da czerwony check.
  // Workers zostają 2: przy 1 cały UX (~30 min przy 2) przekroczyłby limit joba 45 min.
  timeout: 90000, expect: { timeout: 10000 }, workers: 2, retries: process.env.CI ? 1 : 0,
  use: { trace: 'retain-on-failure', screenshot: 'only-on-failure' },
  projects: only.length ? all.filter(project => only.some(prefix => project.name.startsWith(prefix))) : all,
});
// Test przewodnika Uszczelek kolektora dopisany osobno do listy testMatch.
config.testMatch.push('przewodnik-uszczelki.spec.cjs');
// Test przewodnika Chłodzenie dopisany osobno do listy testMatch.
config.testMatch.push('przewodnik-chlodzenie.spec.cjs');
// Test przewodnika Skrzynia 4L60-E dopisany osobno do listy testMatch.
config.testMatch.push('przewodnik-skrzynia.spec.cjs');
config.testMatch.push('przewodnik-rozruch.spec.cjs');
config.testMatch.push('przewodnik-hamulce.spec.cjs');
config.testMatch.push('przewodnik-naped.spec.cjs');
config.testMatch.push('przewodnik-mpfi.spec.cjs');
config.testMatch.push('przewodnik-wnetrze.spec.cjs');
config.testMatch.push('przewodnik-zamiennosc.spec.cjs');
config.testMatch.push('przewodnik-gdzie-kupic.spec.cjs');
config.testMatch.push('przewodnik-hvac.spec.cjs');
config.testMatch.push('przewodnik-drzwi.spec.cjs');
config.testMatch.push('przewodnik-swiatla-4hi.spec.cjs');
config.testMatch.push('przewodnik-kierownica.spec.cjs');
config.testMatch.push('przewodnik-tylny-most.spec.cjs');
config.testMatch.push('przewodnik-pcm-0411.spec.cjs');
config.testMatch.push('przewodnik-wycieraczki.spec.cjs');
config.testMatch.push('przewodnik-przewody-oleju.spec.cjs');
config.testMatch.push('przewodnik-drac.spec.cjs');
config.testMatch.push('przewodnik-korozja.spec.cjs');
config.testMatch.push('przewodnik-felgi.spec.cjs');
config.testMatch.push('przewodnik-tuning.spec.cjs');
config.testMatch.push('przewodnik-ls-swap.spec.cjs');
config.testMatch.push('przewodnik-tips-tricks.spec.cjs');
// Indeks przewodników /poradniki + nawigacja i sekcja na stronie głównej.
config.testMatch.push('przewodniki-indeks.spec.cjs');
config.testMatch.push('przewodnik-tbi.spec.cjs');
config.testMatch.push('przewodnik-elektryka.spec.cjs');
config.testMatch.push('przewodnik-passlock-rke.spec.cjs');
config.testMatch.push('przewodnik-p1345.spec.cjs');
config.testMatch.push('przewodnik-np241-np243.spec.cjs');
config.testMatch.push('przewodnik-skrzynie-swapy.spec.cjs');
config.testMatch.push('przewodnik-zawieszenie.spec.cjs');
config.testMatch.push('przewodnik-diesel65.spec.cjs');
config.testMatch.push('przewodnik-evap-wydech.spec.cjs');
config.testMatch.push('przewodnik-zakup.spec.cjs');
config.testMatch.push('przewodnik-skaner.spec.cjs');
config.testMatch.push('przewodnik-historia-konwersje.spec.cjs');
// Audyt pkt 4: DIY jako skróty do drzewek + katalog części (Eksploatacja+Polecane).
config.testMatch.push('diy-katalog-czesci.spec.cjs');
config.testMatch.push('o-projekcie.spec.cjs');
config.testMatch.push('przewodnik-tempomat.spec.cjs');
config.testMatch.push('przewodnik-szyby-zamki.spec.cjs');
config.testMatch.push('przewodnik-sruby-kolektora.spec.cjs');
config.testMatch.push('przewodnik-holowanie.spec.cjs');
config.testMatch.push('przewodnik-klimatyzacja-r12.spec.cjs');
config.testMatch.push('przewodnik-konwersje-grille-deska.spec.cjs');
config.testMatch.push('przewodnik-przekladnia.spec.cjs');
config.testMatch.push('przewodnik-zbiornik-pompa.spec.cjs');
// Newsletter: formularz Buttondown, nieaktywny bez zmiennej właściciela.
config.testMatch.push('newsletter.spec.cjs');
config.testMatch.push('pr4-tools.spec.cjs');
config.testMatch.push('pr5-images.spec.cjs');
config.testMatch.push('pr6-content.spec.cjs');
config.testMatch.push('pr7-seo.spec.cjs');
config.testMatch.push('pr8-ctr-ssr.spec.cjs');
config.testMatch.push('pr9-final-grid.spec.cjs');
config.testMatch.push('pr10-thin-redirects.spec.cjs');
config.testMatch.push('pr12-audit-critical-fixes.spec.cjs');
config.testMatch.push('pr13-guides.spec.cjs');
config.testMatch.push('pr14-schematics.spec.cjs');
config.testMatch.push('pr15-dark-workshop.spec.cjs');
config.testMatch.push('pr16-fuses-ignition-ui.spec.cjs');
config.testMatch.push('pr17-cad-electrical.spec.cjs');
config.testMatch.push('pr18-cad-mechanical.spec.cjs');
module.exports = config;
