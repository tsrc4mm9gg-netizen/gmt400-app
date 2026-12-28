/**
 * Centralny helper linków Amazon — JEDYNE miejsce, w którym powstaje URL
 * Amazon i w którym żyje tag afiliacyjny.
 *
 * Zasada rynków (tag jest ważny tylko na rynku, który go wydał):
 * - US (amazon.com): tag domyślny `gmt400pl-20`, nadpisywalny przez
 *   NEXT_PUBLIC_AMAZON_US_TAG (pusta wartość wyłącza tag);
 * - DE (amazon.de): BRAK tagu domyślnego — parametr `tag` pojawia się
 *   wyłącznie, gdy ustawiono NEXT_PUBLIC_AMAZON_DE_TAG;
 * - PL (amazon.pl): BRAK tagu domyślnego — parametr `tag` pojawia się
 *   wyłącznie, gdy ustawiono NEXT_PUBLIC_AMAZON_PL_TAG.
 *
 * Amerykański tag `-20` nigdy nie trafia na amazon.de/amazon.pl.
 * Bez zweryfikowanego ASIN link prowadzi do wyszukiwania po numerze/frazie
 * i jest tak oznaczony w UI (amazonLinkLabel) — bez wymyślonych ASIN.
 */

export type AmazonMarketplace = 'de' | 'pl' | 'us';

export type AmazonLinkInput = {
  /** Tylko zweryfikowany ASIN konkretnego produktu. Brak = wyszukiwanie. */
  asin?: string;
  /** Fraza wyszukiwania (numer części / nazwa), gdy nie ma ASIN. */
  search?: string;
  /** Rynek docelowy; domyślnie DE (szybka dostawa do Polski). */
  marketplace?: AmazonMarketplace;
};

type AffiliateEnv = {
  NEXT_PUBLIC_AMAZON_US_TAG?: string;
  NEXT_PUBLIC_AMAZON_DE_TAG?: string;
  NEXT_PUBLIC_AMAZON_PL_TAG?: string;
};

const AMAZON_HOST: Record<AmazonMarketplace, string> = {
  de: 'www.amazon.de',
  pl: 'www.amazon.pl',
  us: 'www.amazon.com',
};

const AMAZON_DOMAIN_LABEL: Record<AmazonMarketplace, string> = {
  de: 'Amazon.de',
  pl: 'Amazon.pl',
  us: 'Amazon.com',
};

/** Domyślny tag wyłącznie dla rynku US; DE/PL celowo puste. */
const DEFAULT_TAG: Record<AmazonMarketplace, string> = {
  de: '',
  pl: '',
  us: 'gmt400pl-20',
};

function envTags(): AffiliateEnv {
  // Bezpośrednie odwołania do process.env.NEXT_PUBLIC_* — Next.js podmienia
  // je w bundlu przeglądarki; dynamiczny dostęp by tego nie zrobił.
  return {
    NEXT_PUBLIC_AMAZON_US_TAG: process.env.NEXT_PUBLIC_AMAZON_US_TAG,
    NEXT_PUBLIC_AMAZON_DE_TAG: process.env.NEXT_PUBLIC_AMAZON_DE_TAG,
    NEXT_PUBLIC_AMAZON_PL_TAG: process.env.NEXT_PUBLIC_AMAZON_PL_TAG,
  };
}

/**
 * Tag afiliacyjny dla rynku: wartość z env (przycięta) albo domyślna.
 * Pusty string = brak tagu (link bez parametru `tag`).
 */
export function amazonTag(
  marketplace: AmazonMarketplace = 'de',
  env: AffiliateEnv = envTags(),
): string {
  const fromEnv =
    marketplace === 'us'
      ? env.NEXT_PUBLIC_AMAZON_US_TAG
      : marketplace === 'pl'
        ? env.NEXT_PUBLIC_AMAZON_PL_TAG
        : env.NEXT_PUBLIC_AMAZON_DE_TAG;
  return (fromEnv ?? DEFAULT_TAG[marketplace]).trim();
}

/** Czy link na dany rynek jest w tej konfiguracji linkiem afiliacyjnym. */
export function isAmazonAffiliate(
  marketplace: AmazonMarketplace = 'de',
  env: AffiliateEnv = envTags(),
): boolean {
  return amazonTag(marketplace, env).length > 0;
}

function withTag(url: string, marketplace: AmazonMarketplace, env: AffiliateEnv): string {
  const tag = amazonTag(marketplace, env);
  if (!tag) return url;
  return `${url}${url.includes('?') ? '&' : '?'}tag=${encodeURIComponent(tag)}`;
}

/** Link do konkretnego produktu po zweryfikowanym ASIN. */
export function amazonProductHref(
  asin: string,
  marketplace: AmazonMarketplace = 'de',
  env: AffiliateEnv = envTags(),
): string {
  return withTag(`https://${AMAZON_HOST[marketplace]}/dp/${asin}`, marketplace, env);
}

/** Link do wyszukiwania Amazon po numerze części / frazie (bez ASIN). */
export function amazonSearchHref(
  search: string,
  marketplace: AmazonMarketplace = 'de',
  env: AffiliateEnv = envTags(),
): string {
  return withTag(
    `https://${AMAZON_HOST[marketplace]}/s?k=${encodeURIComponent(search)}`,
    marketplace,
    env,
  );
}

/**
 * Główny helper: ASIN (zweryfikowany) → produkt, inaczej wyszukiwanie.
 * Rynek domyślnie DE, więc bez NEXT_PUBLIC_AMAZON_DE_TAG link nie ma `tag`.
 */
export function amazonHref(
  input: AmazonLinkInput,
  env: AffiliateEnv = envTags(),
): string {
  const marketplace = input.marketplace ?? 'de';
  return input.asin
    ? amazonProductHref(input.asin, marketplace, env)
    : amazonSearchHref(input.search ?? '', marketplace, env);
}

/**
 * Normalizuje istniejący URL Amazon (np. zapisany w danych źródłowych)
 * przez centralny helper: zachowuje ASIN albo frazę `k`, usuwa obce
 * parametry (w tym cudzy/stary `tag`) i dokłada tag właściwy dla rynku.
 * URL spoza Amazon zwraca bez zmian.
 */
export function amazonHrefFromUrl(url: string, env: AffiliateEnv = envTags()): string {
  let parsed: URL;
  try {
    parsed = new URL(url);
  } catch {
    return url;
  }
  const marketplace = (Object.keys(AMAZON_HOST) as AmazonMarketplace[]).find(
    (key) => parsed.hostname === AMAZON_HOST[key] || parsed.hostname === AMAZON_HOST[key].replace('www.', ''),
  );
  if (!marketplace) return url;
  const asin = parsed.pathname.match(/\/dp\/([A-Z0-9]{10})/i)?.[1];
  if (asin) return amazonProductHref(asin.toUpperCase(), marketplace, env);
  const search = parsed.searchParams.get('k');
  if (search) return amazonSearchHref(search, marketplace, env);
  return withTag(`https://${AMAZON_HOST[marketplace]}${parsed.pathname}`, marketplace, env);
}

/**
 * rel dla linku Amazon: `sponsored` tylko, gdy link faktycznie niesie tag
 * afiliacyjny (rynek z ustawionym tagiem albo URL z parametrem `tag`).
 * Link DE/PL bez tagu to zwykły link zewnętrzny — bez `sponsored`.
 */
export function amazonRel(
  target: AmazonMarketplace | string = 'de',
  env: AffiliateEnv = envTags(),
): string {
  const sponsored =
    target === 'de' || target === 'pl' || target === 'us'
      ? isAmazonAffiliate(target, env)
      : /[?&]tag=[^&]+/.test(target);
  return sponsored ? 'noopener noreferrer sponsored' : 'noopener noreferrer';
}

/**
 * Uczciwa etykieta linku: zweryfikowany produkt (ASIN) vs wyszukiwanie.
 * Chip pokazuje numer części + tę etykietę jako dyskretny dopisek.
 */
export function amazonLinkLabel(input: AmazonLinkInput = {}): string {
  const marketplace = input.marketplace ?? 'de';
  return input.asin
    ? 'Sprawdź na Amazon'
    : `Szukaj na ${AMAZON_DOMAIN_LABEL[marketplace]}`;
}

/** Etykieta dla istniejącego URL Amazon (ASIN w ścieżce = produkt). */
export function amazonLinkLabelFromUrl(url: string): string {
  return /\/dp\/[A-Z0-9]{10}/i.test(url) ? 'Sprawdź na Amazon' : 'Szukaj na Amazon.de';
}

/**
 * Jawne oznaczenie afiliacji zgodne z faktyczną konfiguracją rynku:
 * bez tagu DE/PL nie twierdzimy, że link jest afiliacyjny.
 */
export function affiliateDisclosure(
  marketplace: AmazonMarketplace = 'de',
  env: AffiliateEnv = envTags(),
): string {
  const domain = AMAZON_DOMAIN_LABEL[marketplace];
  return isAmazonAffiliate(marketplace, env)
    ? `Linki afiliacyjne ${domain} (tag ${amazonTag(marketplace, env)}) — nie płacisz więcej, a prowizja wspiera gmt400.pl. Cen nie pokazujemy; konkretny produkt tylko przy zweryfikowanym ASIN, inaczej wyszukiwanie po numerze.`
    : `Linki do ${domain} — konkretny produkt tylko przy zweryfikowanym ASIN, inaczej wyszukiwanie po numerze. Bez ustawionego tagu dla tego rynku nie są to linki afiliacyjne. Cen nie pokazujemy.`;
}

/** Domyślne oznaczenie dla rynku DE (rynek chipów w przewodnikach). */
export const AFFILIATE_DISCLOSURE = affiliateDisclosure('de');
