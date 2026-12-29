export const DEFAULT_GA_MEASUREMENT_ID = 'G-JCYS68EBHD';
// v2: zakres zgody rozszerzony o Microsoft Clarity — wcześniejsza zgoda tylko na GA4 nie wystarcza,
// więc baner pokazuje się ponownie i użytkownik decyduje świadomie o obu narzędziach.
export const GA_CONSENT_STORAGE_KEY = 'gmt400-consent-v2';
export const GA_CONSENT_MAX_AGE_MS = 365 * 24 * 60 * 60 * 1000;
export const GA_SCRIPT_ID = 'ga4-gtag-script';
export const GA_SETTINGS_OPEN_EVENT = 'gmt400:open-cookie-settings';
export const CLARITY_SCRIPT_ID = 'microsoft-clarity-script';
export const CLARITY_COOKIE_NAMES = ['_clck', '_clsk'];

const KNOWN_COOKIE_DOMAINS = [undefined, 'gmt400.pl', '.gmt400.pl', 'www.gmt400.pl'];

export function getGaMeasurementId(envId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID) {
  if (typeof envId === 'string') {
    const trimmed = envId.trim();
    if (trimmed) return trimmed;
  }
  return DEFAULT_GA_MEASUREMENT_ID;
}

/**
 * Osobna bramka włączania mechanizmu GA4 i banera zgody (niezależna od shouldRenderAnalytics dla Vercel).
 * Wyłączona zawsze przy NEXT_PUBLIC_DISABLE_ANALYTICS==='1', a poza produkcją i w testach włączana jawną flagą testową.
 */
export function shouldEnableGaConsent({
  disableFlag = process.env.NEXT_PUBLIC_DISABLE_ANALYTICS,
  testModeFlag = process.env.NEXT_PUBLIC_GA_TEST_MODE,
  nodeEnv = process.env.NODE_ENV,
  isTestEnv = Boolean(
    process.env.VITEST || process.env.PLAYWRIGHT_TEST || process.env.NODE_TEST_CONTEXT,
  ),
} = {}) {
  if (disableFlag === '1') return false;
  if (testModeFlag === '1') return true;
  if (isTestEnv) return false;
  return nodeEnv === 'production';
}

export function getGaDisableFlagName(measurementId = DEFAULT_GA_MEASUREMENT_ID) {
  return `ga-disable-${getGaMeasurementId(measurementId)}`;
}

export function getGaCookieNames(measurementId = DEFAULT_GA_MEASUREMENT_ID) {
  const id = getGaMeasurementId(measurementId);
  const suffix = id.replace(/^G-/i, '');
  return ['_ga', `_ga_${suffix}`];
}

export function isConsentExpired(ts, now = Date.now()) {
  if (typeof ts !== 'number' || !Number.isFinite(ts) || ts <= 0) return true;
  return now - ts >= GA_CONSENT_MAX_AGE_MS;
}

export function parseStoredConsent(raw, now = Date.now()) {
  if (typeof raw !== 'string' || !raw.trim()) return null;
  try {
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return null;
    if (parsed.choice !== 'granted' && parsed.choice !== 'rejected') return null;
    if (isConsentExpired(parsed.ts, now)) return null;
    return { choice: parsed.choice, ts: parsed.ts };
  } catch {
    return null;
  }
}

export function serializeConsent(choice, ts = Date.now()) {
  if (choice !== 'granted' && choice !== 'rejected') {
    throw new Error(`Nieprawidłowy wybór zgody: ${String(choice)}`);
  }
  return JSON.stringify({ choice, ts });
}

export function readStoredConsent(storage, now = Date.now()) {
  if (!storage || typeof storage.getItem !== 'function') return null;
  try {
    return parseStoredConsent(storage.getItem(GA_CONSENT_STORAGE_KEY), now);
  } catch {
    return null;
  }
}

export function writeStoredConsent(storage, choice, ts = Date.now()) {
  if (!storage || typeof storage.setItem !== 'function') return null;
  const payload = { choice, ts };
  try {
    storage.setItem(GA_CONSENT_STORAGE_KEY, serializeConsent(choice, ts));
    return payload;
  } catch {
    return null;
  }
}

export function buildCookieDeletionStrings(
  cookieNames = getGaCookieNames(),
  currentPath = '/',
  hostname = '',
) {
  const paths = currentPath && currentPath !== '/' ? ['/', currentPath] : ['/'];
  const domains = [...KNOWN_COOKIE_DOMAINS];
  if (hostname && !domains.includes(hostname)) {
    domains.push(hostname);
  }
  const strings = [];
  for (const name of cookieNames) {
    for (const path of paths) {
      for (const domain of domains) {
        const domainAttr = domain ? `; domain=${domain}` : '';
        strings.push(
          `${name}=; Max-Age=0; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=${path}${domainAttr}; SameSite=Lax`,
        );
      }
    }
  }
  return strings;
}

export function clearGaCookies(
  measurementId = DEFAULT_GA_MEASUREMENT_ID,
  doc = typeof document !== 'undefined' ? document : null,
  loc = typeof location !== 'undefined' ? location : null,
) {
  if (!doc) return [];
  const names = getGaCookieNames(measurementId);
  const currentPath = loc && typeof loc.pathname === 'string' ? loc.pathname : '/';
  const hostname = loc && typeof loc.hostname === 'string' ? loc.hostname : '';
  const deletions = buildCookieDeletionStrings(names, currentPath, hostname);
  for (const cookieStr of deletions) {
    doc.cookie = cookieStr;
  }
  return deletions;
}

// Dokładna lista 12 kluczy zapytań (query string) z konfiguracji Data Redaction w panelu GA4.
export const GA_REDACT_QUERY_KEYS = [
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
];

const REDACT_QUERY_KEY_SET = new Set(GA_REDACT_QUERY_KEYS);
const EMAIL_PATTERN = /[a-zA-Z0-9._%+\-]+@[a-zA-Z0-9.\-]+\.[a-zA-Z]{2,}/g;
const VIN_PATH_SEGMENT_PATTERN = /^(?=.*\d)(?=.*[A-Za-z])[A-HJ-NPR-Za-hj-npr-z0-9]{17}$/;
const VIN_AFTER_SEGMENT_PATTERN = /^[A-Za-z0-9]{17}$/;
const INTERNAL_HOSTNAMES = new Set(['gmt400.pl', 'www.gmt400.pl', 'localhost', '127.0.0.1', 'placeholder.invalid']);
const REDACTED_MARKER = '(redacted)';

function maskEmails(value) {
  if (typeof value !== 'string' || !value) return value;
  EMAIL_PATTERN.lastIndex = 0;
  if (!EMAIL_PATTERN.test(value)) return value;
  EMAIL_PATTERN.lastIndex = 0;
  return value.replace(EMAIL_PATTERN, REDACTED_MARKER);
}

function isOutboundHostname(hostname) {
  if (!hostname) return false;
  const lower = hostname.toLowerCase();
  if (INTERNAL_HOSTNAMES.has(lower)) return false;
  if (lower.endsWith('.gmt400.pl')) return false;
  return true;
}

function maskVinInPathname(pathname, isOutbound) {
  if (typeof pathname !== 'string' || !pathname || !pathname.includes('/')) return pathname;
  const segments = pathname.split('/');
  let changed = false;
  for (let i = 0; i < segments.length; i += 1) {
    const seg = segments[i];
    if (!seg || seg === REDACTED_MARKER) continue;
    const prevLower = i > 0 ? segments[i - 1].toLowerCase() : '';
    const isAfterVinSegment = prevLower === 'vin' && VIN_AFTER_SEGMENT_PATTERN.test(seg);
    const isVinSegment = VIN_PATH_SEGMENT_PATTERN.test(seg);
    if (isAfterVinSegment || (isOutbound && isVinSegment)) {
      segments[i] = REDACTED_MARKER;
      changed = true;
    }
  }
  return changed ? segments.join('/') : pathname;
}

/**
 * Redaguje adres URL: zamienia wartości kluczy z GA_REDACT_QUERY_KEYS na (redacted),
 * zamienia 17-znakowy VIN w ścieżce na (redacted) (dla linków wychodzących i segmentów /vin/<VIN>)
 * oraz maskuje wykryte adresy e-mail w ścieżce, parametrach zapytania i fragmencie URL.
 * Opcja preserveSiteSearchParam pozwala nie naruszać parametru q na /szukaj przy wywołaniu
 * gtag config, aby Enhanced Measurement Site Search mogło odczytać zwykłą frazę (panel GA4
 * nadal redaguje q z page_location po swojej stronie).
 */
export function redactUrl(urlString, { preserveSiteSearchParam = false } = {}) {
  if (typeof urlString !== 'string' || !urlString) return urlString || '';
  try {
    const isAbsolute = /^https?:\/\//i.test(urlString);
    const url = new URL(urlString, 'https://placeholder.invalid');
    const isSiteSearchRoute = url.pathname === '/szukaj';
    const isOutbound = isAbsolute && isOutboundHostname(url.hostname);
    let changed = false;

    const pathWithMaskedVin = maskVinInPathname(url.pathname, isOutbound);
    if (pathWithMaskedVin !== url.pathname) {
      url.pathname = pathWithMaskedVin;
      changed = true;
    }

    const maskedPath = maskEmails(url.pathname);
    if (maskedPath !== url.pathname) {
      url.pathname = maskedPath;
      changed = true;
    }

    const params = url.searchParams;
    for (const key of [...params.keys()]) {
      const lowerKey = key.toLowerCase();
      if (preserveSiteSearchParam && isSiteSearchRoute && lowerKey === 'q') {
        const currentVal = params.get(key) || '';
        const maskedSearchVal = maskEmails(currentVal);
        if (maskedSearchVal !== currentVal) {
          params.set(key, maskedSearchVal);
          changed = true;
        }
        continue;
      }
      if (REDACT_QUERY_KEY_SET.has(lowerKey)) {
        if (params.get(key) !== REDACTED_MARKER) {
          params.set(key, REDACTED_MARKER);
          changed = true;
        }
      } else {
        const val = params.get(key) || '';
        const maskedVal = maskEmails(val);
        if (maskedVal !== val) {
          params.set(key, maskedVal);
          changed = true;
        }
      }
    }

    if (url.hash) {
      const maskedHash = maskEmails(url.hash);
      if (maskedHash !== url.hash) {
        url.hash = maskedHash;
        changed = true;
      }
    }

    if (!changed) return urlString;
    if (!isAbsolute) {
      return url.pathname + url.search + url.hash;
    }
    return url.href;
  } catch {
    return maskEmails(urlString);
  }
}

const URL_EVENT_PARAM_KEYS = [
  'page_location',
  'page_referrer',
  'page_path',
  'link_url',
  'video_url',
  'form_destination',
];

export function sanitizeGaParams(params, redact = redactUrl, options = {}) {
  if (!params || typeof params !== 'object' || typeof redact !== 'function') {
    return params;
  }
  const next = { ...params };
  for (const key of URL_EVENT_PARAM_KEYS) {
    if (typeof next[key] === 'string' && next[key]) {
      next[key] = redact(next[key], options);
    }
  }
  return next;
}

export function activateGoogleAnalytics({
  measurementId = getGaMeasurementId(),
  win = typeof window !== 'undefined' ? window : null,
  doc = typeof document !== 'undefined' ? document : null,
  redact = redactUrl,
} = {}) {
  if (!win || !doc) return false;
  const id = getGaMeasurementId(measurementId);
  const disableKey = getGaDisableFlagName(id);
  const configuredMapKey = '__gmt400GaConfiguredIds';
  const consentInitKey = '__gmt400GaConsentInitialized';

  win.dataLayer = win.dataLayer || [];
  if (typeof win.gtag !== 'function') {
    win.gtag = function gtag() {
      // Google Tag wymaga obiektu Arguments w dataLayer, nie zwykłej tablicy.
      win.dataLayer.push(arguments);
    };
  }

  if (!win[consentInitKey]) {
    win.gtag('consent', 'default', {
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied',
      analytics_storage: 'denied',
    });
    win[consentInitKey] = true;
  }

  win.gtag('consent', 'update', {
    analytics_storage: 'granted',
  });

  win[disableKey] = false;

  win[configuredMapKey] = win[configuredMapKey] || {};
  if (!win[configuredMapKey][id]) {
    win.gtag('js', new Date());

    // Redagujemy page_location i page_referrer przy konfiguracji; przy /szukaj zachowujemy q,
    // aby nie zablokować natywnego view_search_results (q w dl podlega redakcji panelu GA4).
    const configObj = {
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
    };
    if (typeof redact === 'function') {
      try {
        const loc = win.location;
        if (loc && loc.href) {
          configObj.page_location = redact(loc.href, { preserveSiteSearchParam: true });
        }
        if (doc.referrer) {
          configObj.page_referrer = redact(doc.referrer);
        }
      } catch {
        /* bezpieczne — domyślne wartości GA */
      }
    }
    win.gtag('config', id, configObj);
    win[configuredMapKey][id] = true;
  }

  // Aktualizacja page_location przy zmianie trasy SPA (pushState/replaceState) z update: true i send_page_view: false,
  // aby aktualizować stan konfiguracji bez duplikowania odsłon page_view z Enhanced Measurement.
  const hookKey = '__gmt400GaHistoryHooked';
  if (typeof redact === 'function' && !win[hookKey] && win.history) {
    const syncSpaLocation = () => {
      try {
        const href = win.location?.href;
        if (!href) return;
        const safeUrl = redact(href, { preserveSiteSearchParam: true });
        win.gtag('set', 'page_location', safeUrl);
        win.gtag('config', id, {
          update: true,
          send_page_view: false,
          page_location: safeUrl,
        });
      } catch {
        /* bezpieczne */
      }
    };
    const origPushState = win.history.pushState;
    const origReplaceState = win.history.replaceState;
    if (typeof origPushState === 'function') {
      win.history.pushState = function pushStateWithGaRedaction(...args) {
        const result = origPushState.apply(this, args);
        syncSpaLocation();
        return result;
      };
    }
    if (typeof origReplaceState === 'function') {
      win.history.replaceState = function replaceStateWithGaRedaction(...args) {
        const result = origReplaceState.apply(this, args);
        syncSpaLocation();
        return result;
      };
    }
    win[hookKey] = true;
  }

  const src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`;
  const existing =
    (typeof doc.getElementById === 'function' ? doc.getElementById(GA_SCRIPT_ID) : null) ||
    (typeof doc.querySelector === 'function' ? doc.querySelector(`script[src="${src}"]`) : null);

  if (!existing) {
    const script = doc.createElement('script');
    script.id = GA_SCRIPT_ID;
    script.async = true;
    script.src = src;
    const container = doc.head || doc.documentElement || doc.body;
    if (container && typeof container.appendChild === 'function') {
      container.appendChild(script);
    }
  }

  return true;
}

export function revokeGoogleAnalytics({
  measurementId = getGaMeasurementId(),
  storage = typeof localStorage !== 'undefined' ? localStorage : null,
  win = typeof window !== 'undefined' ? window : null,
  doc = typeof document !== 'undefined' ? document : null,
  loc = typeof location !== 'undefined' ? location : null,
  reloadFn,
  now = Date.now(),
} = {}) {
  const id = getGaMeasurementId(measurementId);
  writeStoredConsent(storage, 'rejected', now);

  if (win) {
    win[getGaDisableFlagName(id)] = true;
    if (typeof win.gtag === 'function') {
      win.gtag('consent', 'update', { analytics_storage: 'denied' });
    }
  }

  clearGaCookies(id, doc, loc);

  if (reloadFn !== false) {
    if (typeof reloadFn === 'function') {
      reloadFn();
    } else if (win && win.location && typeof win.location.reload === 'function') {
      win.location.reload();
    }
  }

  return true;
}

/**
 * Microsoft Clarity: Project ID pochodzi wyłącznie ze zmiennej środowiskowej
 * NEXT_PUBLIC_CLARITY_PROJECT_ID. Pusta lub nieprawidłowa wartość = brak skryptu
 * i brak żądań do clarity.ms (wdrożenie może wejść przed utworzeniem projektu).
 */
export function getClarityProjectId(envId = process.env.NEXT_PUBLIC_CLARITY_PROJECT_ID) {
  if (typeof envId !== 'string') return null;
  const trimmed = envId.trim();
  if (!trimmed || !/^[A-Za-z0-9_-]+$/.test(trimmed)) return null;
  return trimmed;
}

export function clearClarityCookies(
  doc = typeof document !== 'undefined' ? document : null,
  loc = typeof location !== 'undefined' ? location : null,
) {
  if (!doc) return [];
  const currentPath = loc && typeof loc.pathname === 'string' ? loc.pathname : '/';
  const hostname = loc && typeof loc.hostname === 'string' ? loc.hostname : '';
  const deletions = buildCookieDeletionStrings(CLARITY_COOKIE_NAMES, currentPath, hostname);
  for (const cookieStr of deletions) {
    doc.cookie = cookieStr;
  }
  return deletions;
}

/**
 * Ładuje skrypt Clarity wyłącznie po zgodzie analitycznej (wywołujący odpowiada za bramkę).
 * Sygnał consentv2 kolejkujemy przed wstawieniem skryptu: analityka granted, reklamy denied
 * (brak Microsoft Ads i brak udostępniania danych reklamowo). Uwaga: klucze ad_Storage /
 * analytics_Storage mają wielkie S — tak wymaga API Microsoftu.
 * Clarity samo wykrywa zmiany trasy SPA przez History API, więc nie trzeba hooków routingu.
 */
export function activateMicrosoftClarity({
  projectId = getClarityProjectId(),
  win = typeof window !== 'undefined' ? window : null,
  doc = typeof document !== 'undefined' ? document : null,
} = {}) {
  const id = getClarityProjectId(projectId);
  if (!id || !win || !doc) return false;

  if (typeof win.clarity !== 'function') {
    win.clarity = function clarity() {
      (win.clarity.q = win.clarity.q || []).push(arguments);
    };
  }
  win.clarity('consentv2', { ad_Storage: 'denied', analytics_Storage: 'granted' });

  const src = `https://www.clarity.ms/tag/${encodeURIComponent(id)}`;
  const existing =
    (typeof doc.getElementById === 'function' ? doc.getElementById(CLARITY_SCRIPT_ID) : null) ||
    (typeof doc.querySelector === 'function' ? doc.querySelector(`script[src="${src}"]`) : null);
  if (!existing) {
    const script = doc.createElement('script');
    script.id = CLARITY_SCRIPT_ID;
    script.async = true;
    script.src = src;
    const container = doc.head || doc.documentElement || doc.body;
    if (container && typeof container.appendChild === 'function') {
      container.appendChild(script);
    }
  }
  return true;
}

/**
 * Wycofanie zgody: sygnał denied/denied (Clarity kasuje cookies, kończy sesję i przechodzi
 * w tryb bez zgody) oraz jawne usunięcie _clck i _clsk na wypadek, gdyby skrypt się nie załadował.
 */
export function revokeMicrosoftClarity({
  win = typeof window !== 'undefined' ? window : null,
  doc = typeof document !== 'undefined' ? document : null,
  loc = typeof location !== 'undefined' ? location : null,
} = {}) {
  if (win && typeof win.clarity === 'function') {
    win.clarity('consentv2', { ad_Storage: 'denied', analytics_Storage: 'denied' });
  }
  return clearClarityCookies(doc, loc);
}
