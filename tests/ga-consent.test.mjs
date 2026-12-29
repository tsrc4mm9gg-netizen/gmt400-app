import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  DEFAULT_GA_MEASUREMENT_ID,
  GA_CONSENT_MAX_AGE_MS,
  GA_CONSENT_STORAGE_KEY,
  GA_REDACT_QUERY_KEYS,
  GA_SCRIPT_ID,
  CLARITY_COOKIE_NAMES,
  CLARITY_SCRIPT_ID,
  activateGoogleAnalytics,
  activateMicrosoftClarity,
  buildCookieDeletionStrings,
  getGaCookieNames,
  getGaDisableFlagName,
  getClarityProjectId,
  getGaMeasurementId,
  isConsentExpired,
  parseStoredConsent,
  readStoredConsent,
  redactUrl,
  revokeGoogleAnalytics,
  revokeMicrosoftClarity,
  sanitizeGaParams,
  shouldEnableGaConsent,
  writeStoredConsent,
} from '../src/lib/ga-consent.mjs';

function createMemoryStorage(initial = {}) {
  const store = new Map(Object.entries(initial));
  return {
    getItem(key) {
      return store.has(key) ? store.get(key) : null;
    },
    setItem(key, value) {
      store.set(key, String(value));
    },
    _raw() {
      return store;
    },
  };
}

function createFakeDom(initialCookies = '') {
  const cookieMap = new Map();
  if (initialCookies) {
    for (const part of initialCookies.split(';')) {
      const [name, ...rest] = part.trim().split('=');
      if (name) cookieMap.set(name, rest.join('='));
    }
  }
  const cookieWrites = [];
  const headChildren = [];

  const doc = {
    head: {
      appendChild(el) {
        headChildren.push(el);
        return el;
      },
    },
    createElement(tag) {
      return { tagName: tag.toUpperCase(), id: '', async: false, src: '' };
    },
    getElementById(id) {
      return headChildren.find((el) => el.id === id) || null;
    },
    querySelector(selector) {
      const match = /^script\[src="(.+)"\]$/.exec(selector);
      if (!match) return null;
      return headChildren.find((el) => el.src === match[1]) || null;
    },
    get cookie() {
      return Array.from(cookieMap.entries())
        .map(([k, v]) => `${k}=${v}`)
        .join('; ');
    },
    set cookie(value) {
      cookieWrites.push(value);
      const eqIdx = value.indexOf('=');
      if (eqIdx === -1) return;
      const name = value.slice(0, eqIdx).trim();
      const rest = value.slice(eqIdx + 1);
      const semiIdx = rest.indexOf(';');
      const cookieVal = semiIdx === -1 ? rest : rest.slice(0, semiIdx);
      if (/Max-Age=0/i.test(value) || !cookieVal) {
        cookieMap.delete(name);
      } else {
        cookieMap.set(name, cookieVal);
      }
    },
  };

  return { doc, headChildren, cookieWrites, cookieMap };
}

function collectFilesRecursive(dir) {
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...collectFilesRecursive(full));
    } else if (/\.(ts|tsx|js|jsx|mjs|cjs)$/.test(entry.name)) {
      results.push(full);
    }
  }
  return results;
}

describe('ga-consent helpers', () => {
  it('zwraca domyślny identyfikator pomiaru lub nadpisany z env', () => {
    assert.equal(getGaMeasurementId(undefined), DEFAULT_GA_MEASUREMENT_ID);
    assert.equal(getGaMeasurementId('   '), 'G-JCYS68EBHD');
    assert.equal(getGaMeasurementId(' G-TEST1234 '), 'G-TEST1234');
  });

  it('wylicza nazwy cookies i flagi wyłączenia GA4', () => {
    assert.deepEqual(getGaCookieNames('G-JCYS68EBHD'), ['_ga', '_ga_JCYS68EBHD']);
    assert.equal(getGaDisableFlagName('G-JCYS68EBHD'), 'ga-disable-G-JCYS68EBHD');
  });

  it('bramka shouldEnableGaConsent wyłącza GA domyślnie w testach i przy DISABLE_ANALYTICS=1', () => {
    assert.equal(
      shouldEnableGaConsent({
        disableFlag: '1',
        testModeFlag: '1',
        nodeEnv: 'production',
        isTestEnv: false,
      }),
      false,
    );
    assert.equal(
      shouldEnableGaConsent({
        disableFlag: undefined,
        testModeFlag: undefined,
        nodeEnv: 'production',
        isTestEnv: true,
      }),
      false,
    );
    assert.equal(
      shouldEnableGaConsent({
        disableFlag: undefined,
        testModeFlag: undefined,
        nodeEnv: 'development',
        isTestEnv: false,
      }),
      false,
    );
    assert.equal(
      shouldEnableGaConsent({
        disableFlag: undefined,
        testModeFlag: '1',
        nodeEnv: 'test',
        isTestEnv: true,
      }),
      true,
    );
    assert.equal(
      shouldEnableGaConsent({
        disableFlag: undefined,
        testModeFlag: undefined,
        nodeEnv: 'production',
        isTestEnv: false,
      }),
      true,
    );
  });

  it('parsuje zapisaną zgodę i egzekwuje wygaśnięcie po 12 miesiącach', () => {
    const now = 1_800_000_000_000;
    assert.equal(isConsentExpired(now - GA_CONSENT_MAX_AGE_MS + 1, now), false);
    assert.equal(isConsentExpired(now - GA_CONSENT_MAX_AGE_MS, now), true);
    assert.equal(parseStoredConsent(null, now), null);
    assert.equal(parseStoredConsent('{"choice":"other","ts":123}', now), null);
    assert.equal(
      parseStoredConsent(JSON.stringify({ choice: 'granted', ts: now - GA_CONSENT_MAX_AGE_MS }), now),
      null,
    );
    assert.deepEqual(
      parseStoredConsent(JSON.stringify({ choice: 'rejected', ts: now - 1000 }), now),
      { choice: 'rejected', ts: now - 1000 },
    );

    const storage = createMemoryStorage();
    writeStoredConsent(storage, 'granted', now);
    assert.deepEqual(readStoredConsent(storage, now + 500), { choice: 'granted', ts: now });
    assert.equal(readStoredConsent(storage, now + GA_CONSENT_MAX_AGE_MS), null);
  });
});

describe('Basic Consent Mode activation & revocation', () => {
  it('aktywuje GA4 z Basic Consent Mode (Arguments, consent default -> update, bez duplikacji)', () => {
    const { doc, headChildren } = createFakeDom();
    const win = {};

    const activated = activateGoogleAnalytics({ win, doc, redact: null });
    assert.equal(activated, true);
    assert.equal(win['ga-disable-G-JCYS68EBHD'], false);
    assert.equal(headChildren.length, 1);
    assert.equal(headChildren[0].id, GA_SCRIPT_ID);
    assert.equal(headChildren[0].async, true);
    assert.equal(
      headChildren[0].src,
      'https://www.googletagmanager.com/gtag/js?id=G-JCYS68EBHD',
    );

    // Każdy wpis w dataLayer musi być obiektem Arguments, a nie zwykłą tablicą.
    assert.equal(win.dataLayer.length, 4);
    for (const entry of win.dataLayer) {
      assert.equal(Array.isArray(entry), false);
      assert.equal(Object.prototype.toString.call(entry), '[object Arguments]');
    }

    assert.deepEqual(Array.from(win.dataLayer[0]), [
      'consent',
      'default',
      {
        ad_storage: 'denied',
        ad_user_data: 'denied',
        ad_personalization: 'denied',
        analytics_storage: 'denied',
      },
    ]);
    assert.deepEqual(Array.from(win.dataLayer[1]), [
      'consent',
      'update',
      { analytics_storage: 'granted' },
    ]);
    assert.equal(win.dataLayer[2][0], 'js');
    assert.equal(win.dataLayer[2][1] instanceof Date, true);
    assert.deepEqual(Array.from(win.dataLayer[3]), [
      'config',
      'G-JCYS68EBHD',
      {
        allow_google_signals: false,
        allow_ad_personalization_signals: false,
      },
    ]);

    // Ponowne wywołanie w tej samej sesji nie duplikuje skryptu ani config.
    activateGoogleAnalytics({ win, doc, redact: null });
    assert.equal(headChildren.length, 1);
    const configCalls = win.dataLayer.filter((item) => item[0] === 'config');
    const defaultCalls = win.dataLayer.filter(
      (item) => item[0] === 'consent' && item[1] === 'default',
    );
    assert.equal(configCalls.length, 1);
    assert.equal(defaultCalls.length, 1);
  });

  it('wycofanie zgody czyści wyłącznie cookies GA dla wariantów domen i ścieżek, zapisuje rejected, blokuje GA i przeładowuje stronę', () => {
    const storage = createMemoryStorage({
      'gmt400-vehicle-profile': '{"year":1999}',
      [GA_CONSENT_STORAGE_KEY]: JSON.stringify({ choice: 'granted', ts: 1000 }),
    });
    const { doc, headChildren, cookieWrites, cookieMap } = createFakeDom(
      '_ga=GA1.1.123.456; _ga_JCYS68EBHD=GS1.1.999; other_cookie=keep_me',
    );
    const win = {};
    let reloaded = false;

    activateGoogleAnalytics({ win, doc, redact: null });
    revokeGoogleAnalytics({
      storage,
      win,
      doc,
      loc: { pathname: '/polityka-prywatnosci', hostname: 'preview.gmt400.pl' },
      reloadFn: () => {
        reloaded = true;
      },
      now: 5000,
    });

    assert.equal(reloaded, true);
    assert.equal(win['ga-disable-G-JCYS68EBHD'], true);
    assert.deepEqual(JSON.parse(storage.getItem(GA_CONSENT_STORAGE_KEY)), {
      choice: 'rejected',
      ts: 5000,
    });
    assert.equal(storage.getItem('gmt400-vehicle-profile'), '{"year":1999}');

    // Pozostałe cookies nie są usunięte, cookies _ga* są usunięte.
    assert.equal(cookieMap.get('_ga'), undefined);
    assert.equal(cookieMap.get('_ga_JCYS68EBHD'), undefined);
    assert.equal(cookieMap.get('other_cookie'), 'keep_me');

    // Weryfikacja wariantów domen i obu atrybutów Max-Age=0 + expires.
    assert.ok(
      cookieWrites.some(
        (line) =>
          line.startsWith('_ga=; Max-Age=0; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/;') &&
          !line.includes('domain='),
      ),
    );
    for (const domain of ['gmt400.pl', '.gmt400.pl', 'www.gmt400.pl', 'preview.gmt400.pl']) {
      assert.ok(
        cookieWrites.some(
          (line) =>
            line.includes('_ga_JCYS68EBHD=;') &&
            line.includes('path=/polityka-prywatnosci') &&
            line.includes(`domain=${domain}`),
        ),
      );
    }

    // Ostatni wpis w dataLayer po wycofaniu ustawia analytics_storage: denied.
    const lastEntry = Array.from(win.dataLayer.at(-1));
    assert.deepEqual(lastEntry, ['consent', 'update', { analytics_storage: 'denied' }]);

    // Ponowna akceptacja w tej samej sesji cofa ga-disable=false bez duplikacji skryptu/config.
    activateGoogleAnalytics({ win, doc, redact: null });
    assert.equal(win['ga-disable-G-JCYS68EBHD'], false);
    assert.equal(headChildren.length, 1);
    assert.equal(win.dataLayer.filter((item) => item[0] === 'config').length, 1);
  });

  it('buildCookieDeletionStrings nie generuje zduplikowanej ścieżki dla "/"', () => {
    const strings = buildCookieDeletionStrings(['_ga'], '/', 'gmt400.pl');
    assert.equal(strings.length, 4);
  });
});

describe('Statyczne gwarancje wdrożenia GA4', () => {
  it('brak ręcznego gtag event page_view w src/', () => {
    const srcFiles = collectFilesRecursive(path.resolve('src'));
    for (const file of srcFiles) {
      const content = fs.readFileSync(file, 'utf8');
      assert.equal(
        /gtag\s*\(\s*['"]event['"]\s*,\s*['"]page_view['"]/.test(content),
        false,
        `Nieoczekiwane ręczne wywołanie page_view w ${file}`,
      );
    }
  });

  it('polityka prywatności nie przypisuje konkretnej spółki Google ani nie obiecuje braku jakichkolwiek danych w GA', () => {
    const policy = fs.readFileSync(
      path.resolve('src/app/polityka-prywatnosci/page.tsx'),
      'utf8',
    );
    assert.equal(/Google\s+(?:LLC|Ireland Limited)/i.test(policy), false);
    assert.equal(/nie\s+otrzyma\s+żadnych\s+danych\s+osobowych/i.test(policy), false);
    assert.match(policy, /2\s+miesiące/);
    assert.match(policy, /14\s+miesięcy/);
  });
});

describe('redactUrl — ochrona danych osobowych w adresach URL (dane syntetyczne)', () => {
  it('zawiera dokładną listę 12 kluczy z konfiguracji GA4 w panelu', () => {
    assert.deepEqual(GA_REDACT_QUERY_KEYS, [
      'vin',
      'q',
      's',
      'search',
      'query',
      'keyword',
      'email',
      'e-mail',
      'imie',
      'name',
      'phone',
      'tel',
    ]);
  });

  it('redaguje syntetyczne wartości dla wszystkich 12 kluczy zapytania i nie pozostawia wrażliwych znaków', () => {
    const url =
      'https://gmt400.pl/vin?vin=TEST00000000000X&q=testowa+fraza&s=s1&search=s2&query=s3&keyword=k1&email=user@example.test&e-mail=u2@example.test&imie=Jan&name=Kowalski&phone=500000000&tel=600000000&tab=dane';
    const result = redactUrl(url);
    assert.ok(!result.includes('TEST00000000000X'));
    assert.ok(!result.includes('testowa'));
    assert.ok(!result.includes('user@example.test'));
    assert.ok(!result.includes('u2@example.test'));
    assert.ok(!result.includes('Kowalski'));
    assert.ok(!result.includes('500000000'));
    assert.ok(!result.includes('600000000'));
    assert.ok(result.includes('tab=dane'));
    assert.ok(decodeURIComponent(result).includes('vin=(redacted)'));
    assert.ok(decodeURIComponent(result).includes('q=(redacted)'));
  });

  it('redaguje adresy e-mail w innych parametrach, ścieżce oraz fragmencie URL', () => {
    const result = redactUrl(
      'https://gmt400.pl/uzytkownik/user@example.test/kontakt?ref=user@example.test&tab=1#user@example.test',
    );
    assert.equal(result.includes('user@example.test'), false);
    assert.ok(result.includes('(redacted)'));
    assert.ok(result.includes('tab=1'));
  });

  it('sanitizeGaParams redaguje page_location, page_referrer, page_path, link_url i form_destination', () => {
    const sanitized = sanitizeGaParams({
      page_location: 'https://gmt400.pl/vin?vin=TEST00000000000X',
      page_referrer: 'https://gmt400.pl/szukaj?q=testowa+fraza',
      page_path: '/vin?vin=TEST00000000000X',
      link_url: 'https://example.test/lookup?email=user@example.test',
      form_destination: 'https://gmt400.pl/kontakt?phone=000000000',
      custom_flag: 'keep',
    });
    assert.equal(sanitized.custom_flag, 'keep');
    for (const field of ['page_location', 'page_referrer', 'page_path', 'link_url', 'form_destination']) {
      assert.equal(sanitized[field].includes('TEST00000000000X'), false);
      assert.equal(sanitized[field].includes('testowa'), false);
      assert.equal(sanitized[field].includes('user@example.test'), false);
      assert.equal(sanitized[field].includes('000000000'), false);
      assert.ok(decodeURIComponent(sanitized[field]).includes('(redacted)'));
    }
  });

  it('nie zmienia adresów bez wrażliwych parametrów', () => {
    const url = 'https://www.gmt400.pl/baza?tab=historia';
    assert.equal(redactUrl(url), url);
    assert.equal(
      redactUrl('https://www.gmt400.pl/baza/wymiana-pompy-wody'),
      'https://www.gmt400.pl/baza/wymiana-pompy-wody',
    );
  });

  it('redaguje 17-znakowy VIN w ścieżce linków wychodzących (np. cararam) w link_url i page_referrer', () => {
    const fakeVin = '1GCEK19R0TEST0001';
    const cararamUrl = `https://cararam.com/en/vin/${fakeVin}`;
    const redactedCararam = redactUrl(cararamUrl);
    assert.equal(redactedCararam, 'https://cararam.com/en/vin/(redacted)');
    assert.equal(redactedCararam.includes(fakeVin), false);

    const otherOutbound = redactUrl(`https://example.test/vehicles/${fakeVin}/report?ref=1`);
    assert.equal(otherOutbound, 'https://example.test/vehicles/(redacted)/report?ref=1');
    assert.equal(otherOutbound.includes(fakeVin), false);

    const sanitized = sanitizeGaParams({
      link_url: cararamUrl,
      page_referrer: cararamUrl,
      page_location: `https://www.gmt400.pl/vin?vin=${fakeVin}`,
    });
    assert.equal(sanitized.link_url, 'https://cararam.com/en/vin/(redacted)');
    assert.equal(sanitized.page_referrer, 'https://cararam.com/en/vin/(redacted)');
    assert.equal(sanitized.page_location.includes(fakeVin), false);
    assert.ok(decodeURIComponent(sanitized.page_location).includes('vin=(redacted)'));
  });

  it('obsługuje ścieżki względne i przypisanie kluczy bez względu na wielkość liter', () => {
    const rel = redactUrl('/vin?VIN=TEST00000000000X');
    assert.ok(rel.startsWith('/vin'));
    assert.equal(rel.includes('TEST00000000000X'), false);
    assert.ok(decodeURIComponent(rel).includes('(redacted)'));
  });

  it('nie łamie się przy pustym wejściu, null i undefined', () => {
    assert.equal(redactUrl(''), '');
    assert.equal(redactUrl(null), '');
    assert.equal(redactUrl(undefined), '');
  });

  it('activateGoogleAnalytics redaguje page_location przy starcie i przy SPA pushState bez duplikacji page_view', () => {
    const { doc } = createFakeDom();
    let currentHref = 'https://gmt400.pl/vin?vin=TEST00000000000X';
    const win = {
      location: {
        get href() {
          return currentHref;
        },
      },
      history: {
        pushState(_state, _title, nextUrl) {
          currentHref = `https://gmt400.pl${nextUrl}`;
        },
        replaceState(_state, _title, nextUrl) {
          currentHref = `https://gmt400.pl${nextUrl}`;
        },
      },
    };
    doc.referrer = 'https://gmt400.pl/kontakt?email=user@example.test';

    activateGoogleAnalytics({ win, doc });

    const initialConfig = Array.from(win.dataLayer[3]);
    assert.equal(initialConfig[0], 'config');
    assert.equal(initialConfig[1], 'G-JCYS68EBHD');
    assert.equal(initialConfig[2].page_location.includes('TEST00000000000X'), false);
    assert.equal(initialConfig[2].page_referrer.includes('user@example.test'), false);

    // Symulacja zmiany trasy SPA na /szukaj?q=testowa+fraza oraz z VINem.
    win.history.pushState({}, '', '/szukaj?q=testowa+fraza&vin=TEST00000000000X');

    const updateConfigCalls = win.dataLayer
      .map((entry) => Array.from(entry))
      .filter((entry) => entry[0] === 'config' && entry[2]?.update === true);
    assert.equal(updateConfigCalls.length, 1);
    assert.equal(updateConfigCalls[0][2].send_page_view, false);
    assert.equal(updateConfigCalls[0][2].page_location.includes('TEST00000000000X'), false);
    // Zwykła fraza wyszukiwania q na /szukaj zachowana dla Enhanced Measurement Site Search:
    assert.ok(updateConfigCalls[0][2].page_location.includes('testowa'));
  });
});

describe('microsoft-clarity consent helpers', () => {
  it('puste lub nieprawidłowe Project ID oznacza brak skryptu Clarity', () => {
    assert.equal(getClarityProjectId(undefined), null);
    assert.equal(getClarityProjectId(''), null);
    assert.equal(getClarityProjectId('   '), null);
    assert.equal(getClarityProjectId('zły/id?x=1'), null);
    assert.equal(getClarityProjectId(' abc123XYZ '), 'abc123XYZ');

    const { doc, headChildren } = createFakeDom();
    const win = {};
    assert.equal(activateMicrosoftClarity({ projectId: '', win, doc }), false);
    assert.equal(activateMicrosoftClarity({ projectId: null, win, doc }), false);
    assert.equal(headChildren.length, 0);
    assert.equal(win.clarity, undefined);
  });

  it('po zgodzie ładuje skrypt Clarity raz i kolejkuje consentv2 granted/denied z wielkim S', () => {
    const { doc, headChildren } = createFakeDom();
    const win = {};
    assert.equal(activateMicrosoftClarity({ projectId: 'testproj1', win, doc }), true);
    assert.equal(activateMicrosoftClarity({ projectId: 'testproj1', win, doc }), true);

    const scripts = headChildren.filter((el) => el.id === CLARITY_SCRIPT_ID);
    assert.equal(scripts.length, 1);
    assert.equal(scripts[0].src, 'https://www.clarity.ms/tag/testproj1');
    assert.equal(scripts[0].async, true);

    const queued = win.clarity.q.map((entry) => Array.from(entry));
    assert.ok(queued.length >= 1);
    assert.equal(queued[0][0], 'consentv2');
    assert.deepEqual(queued[0][1], { ad_Storage: 'denied', analytics_Storage: 'granted' });
  });

  it('wycofanie zgody wysyła consentv2 denied/denied i kasuje cookies _clck oraz _clsk', () => {
    const { doc, cookieMap, cookieWrites } = createFakeDom('_clck=abc; _clsk=def; _ga=keep');
    const calls = [];
    const win = { clarity: (...args) => calls.push(args) };
    const loc = { pathname: '/poradniki/hamulce-abs', hostname: 'www.gmt400.pl' };

    const deletions = revokeMicrosoftClarity({ win, doc, loc });

    assert.deepEqual(calls, [
      ['consentv2', { ad_Storage: 'denied', analytics_Storage: 'denied' }],
    ]);
    assert.deepEqual(CLARITY_COOKIE_NAMES, ['_clck', '_clsk']);
    assert.equal(cookieMap.has('_clck'), false);
    assert.equal(cookieMap.has('_clsk'), false);
    assert.equal(cookieMap.get('_ga'), 'keep');
    assert.ok(deletions.some((d) => d.startsWith('_clck=;') && d.includes('domain=.gmt400.pl')));
    assert.ok(deletions.some((d) => d.startsWith('_clsk=;') && d.includes('path=/')));
    assert.equal(cookieWrites.length, deletions.length);
  });

  it('klucz zgody ma wersję v2, bo zakres obejmuje też Microsoft Clarity', () => {
    assert.equal(GA_CONSENT_STORAGE_KEY, 'gmt400-consent-v2');
  });
});
