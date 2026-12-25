/**
 * Kanoniczny rejestr części zakupowych — JEDNO źródło prawdy dla numerów,
 * dopasowania i linków afiliacyjnych (audyt 2026-12-25).
 *
 * Zasady:
 * - przewodniki, strony eksploatacyjne i bloki kontekstowe biorą numer,
 *   fitment i ASIN wyłącznie stąd (nie wpisują własnych kopii);
 * - ASIN tylko zweryfikowany dla konkretnego produktu (źródło + data niżej),
 *   bez cen; brak ASIN = wyszukiwanie Amazon po numerze części;
 * - numery historyczne/zastąpione (GF626) i błędne dla GMT400 (131-122)
 *   są opisane w SUPERSEDED_OR_WRONG i nie wolno ich linkować jako zakupu.
 */
import type { GuidePart } from './guide-tree';

export const AFFILIATE_TAG = 'gmt400pl-20';
export const AFFILIATE_DISCLOSURE =
  'Linki afiliacyjne Amazon (tag gmt400pl-20) — nie płacisz więcej, a prowizja wspiera gmt400.pl. Cen nie pokazujemy.';

export type CanonicalPart = {
  id: string;
  name: string;
  /** Numer zakupowy pokazywany i klikalny. */
  number: string;
  gmNumber?: string;
  fitment: string;
  note?: string;
  /** Tylko zweryfikowany ASIN konkretnego produktu. */
  asin?: string;
  search: string;
  /** Skąd wiemy, że numer/ASIN jest właściwy (otwarte 2026-12-25). */
  source: string;
};

export type CanonicalPartId =
  | 'przewody-9718q'
  | 'przewody-9718d-tbi'
  | 'termostat-131-113'
  | 'filtr-gf652'
  | 'pompa-hamulcowa-18m1492'
  | 'silownik-hvac-604-107'
  | 'zestaw-drzwi-38416'
  | 'damper-rs77401'
  | 'bolty-klem-60307';

export const CANONICAL_PARTS: Record<CanonicalPartId, CanonicalPart> = {
  'przewody-9718q': {
    id: 'przewody-9718q',
    name: 'Komplet przewodów zapłonowych V8 Vortec (8 + przewód cewki)',
    number: 'ACDelco 9718Q',
    gmNumber: '88862381',
    fitment: 'V8 Vortec 5.0/5.7 1996–1999 (m.in. Suburban/Tahoe 1999 5.7); NIE do TBI i NIE zestaw 9746MM do V6 4.3',
    note: '9718D to inny zestaw — do TBI 1994–1995 (patrz rejestr niżej). Nie mieszaj Q z D.',
    asin: 'B000S2SRXC',
    search: 'ACDelco 9718Q spark plug wire set',
    source: 'Summit ADO-9718Q = GM 88862381, coil wire included; Belchers: C/K1500 i Suburban 1996–1999 5.0/5.7 (2026-12-25). ASIN z audytu afiliacji 2026-12-20.',
  },
  'przewody-9718d-tbi': {
    id: 'przewody-9718d-tbi',
    name: 'Komplet przewodów zapłonowych V8 TBI',
    number: 'ACDelco 9718D',
    gmNumber: '88862388',
    fitment: 'V8 TBI 1994–1995 (C/K, Suburban, Tahoe/Yukon); NIE do Vortec 1996+ — tam 9718Q',
    note: 'Wcześniej na stronie opisywany ogólnie jako „GMT400 V8” — to była niespójność, poprawiona 2026-12-25.',
    search: 'ACDelco 9718D spark plug wire set',
    source: 'Summit ADO-9718D = GM 88862388; lista zastosowań 1994–1995 C/K/Suburban/Tahoe (2026-12-25). Bez zweryfikowanego ASIN — wyszukiwanie.',
  },
  'termostat-131-113': {
    id: 'termostat-131-113',
    name: 'Termostat 195 °F (91 °C)',
    number: 'ACDelco 131-113',
    fitment: 'C/K 1500 1996–1999 5.0/5.7 Vortec — potwierdź po silniku i roczniku',
    note: '131-122 to termostat m.in. S10/Sonoma 2.2/2.8 — nie kupuj go do C/K Vortec tylko dlatego, że też ma 195 °F.',
    search: 'ACDelco 131-113 thermostat 195',
    source: 'Katalog części gmt400.pl (KBUSA 131-113); PartsGeek: 131-122 = S10/Sonoma 2.2/2.8 (2026-12-25). Bez zweryfikowanego ASIN — wyszukiwanie.',
  },
  'filtr-gf652': {
    id: 'filtr-gf652',
    name: 'Filtr paliwa w linii',
    number: 'ACDelco GF652',
    gmNumber: '25171792',
    fitment: 'Vortec 1996–2000; zastępuje fabryczny AC GF626 (instrukcja obsługi 1998/1999) i GF481',
    note: 'GF626 to numer fabryczny/historyczny, GF652 to późniejszy numer zakupowy (supersesja). Gwinty M16×1,5 z obu stron.',
    asin: 'B000C9SR90',
    search: 'ACDelco GF652 fuel filter',
    source: 'GM 25171792 = GF652, superseded 25055052/25121792 (Nielsen Chevy Parts); opis supersesji GF481/GF626 → GF652 dla OBS 1995–2000 (2026-12-25). ASIN z przewodnika Paliwo CSFI.',
  },
  'pompa-hamulcowa-18m1492': {
    id: 'pompa-hamulcowa-18m1492',
    name: 'Pompa hamulcowa główna (wariant vacuum JB5/JB6)',
    number: 'ACDelco 18M1492',
    gmNumber: '19176102',
    fitment: 'TYLKO C/K 1500 i Suburban/Tahoe/Yukon z serwem vacuum, układ JB5/JB6 (katalog: 1995–1999/2000); hydroboost i JB7/JB8/JD — inny numer, dobieraj po RPO i VIN',
    note: 'Przed montażem bench bleeding. Jeśli nie znasz kodu układu hamulcowego, nie zamawiaj z tego linku — najpierw sprawdź RPO.',
    asin: 'B001DRGBT8',
    search: 'ACDelco 18M1492 brake master cylinder',
    source: 'Summit ADO-18M1492 = GM 19176102; opis zastosowania JB5/JB6 vacuum 1500; ASIN B001DRGBT8 dla 18M1492 (2026-12-25).',
  },
  'silownik-hvac-604-107': {
    id: 'silownik-hvac-604-107',
    name: 'Siłownik klapy trybu/temperatury HVAC',
    number: 'Dorman 604-107',
    fitment: 'głównie 1995–1999 C/K, Tahoe, Suburban (tryb i temperatura); porównaj złącze i liczbę pinów ze starym — recyrkulacja może mieć inne złącze',
    note: 'Nie zamawiaj siłownika recyrkulacji z samego numeru 604-107.',
    asin: 'B001C6OYF8',
    search: 'Dorman 604-107 HVAC air door actuator',
    source: 'ASIN B001C6OYF8 = Dorman 604-107; PartsGeek: C2500/K3500 1995–2000, tryb/temperatura (2026-12-25).',
  },
  'zestaw-drzwi-38416': {
    id: 'zestaw-drzwi-38416',
    name: 'Zestaw sworzeń + tuleje zawiasu drzwi (1 sworzeń)',
    number: 'Dorman 38416',
    fitment: 'Chevrolet/GMC GMT400 1988–2000; zestaw = 1 sworzeń, 2 tuleje i klips — na jedne drzwi potrzeba 2 zestawy',
    note: 'Porównaj średnice tulei ze starymi przed montażem.',
    asin: 'B0002JMRXC',
    search: 'Dorman 38416 door hinge pin bushing kit',
    source: 'ASIN B0002JMRXC = Dorman 38416; PartsGeek: C1500 1988–1999, K3500 1988–2000 (2026-12-25).',
  },
  'damper-rs77401': {
    id: 'damper-rs77401',
    name: 'Amortyzator skrętu Rancho RS7MT',
    number: 'Rancho RS77401',
    fitment: 'tylko auta z fabrycznym mocowaniem damperu (m.in. K1500 1988–1998 wg listy producenta); zweryfikuj rocznik, napęd i mocowania',
    note: 'Damper maskuje luz, nie usuwa go — najpierw usuń luzy w układzie kierowniczym.',
    asin: 'B0BKLRWNKG',
    search: 'Rancho RS77401 steering damper',
    source: 'ASIN B0BKLRWNKG = Rancho RS77401, UPC 039703012331; Summit RAN-RS77401 (2026-12-25).',
  },
  'bolty-klem-60307': {
    id: 'bolty-klem-60307',
    name: 'Bolty klem bocznych akumulatora (para)',
    number: 'Dorman 60307',
    fitment: 'akumulator grupy 78 z klemami bocznymi; gwint 3/8-16, długość całkowita 1-1/8 in — zmierz stare bolty, dłuższy wariant to inny numer',
    note: 'Nie przeciągaj gwintu w ołowiu; moment klem wg manuala (przewodnik Rozruch).',
    asin: 'B000CO7DIQ',
    search: 'Dorman 60307 side terminal bolt',
    source: 'ASIN B000CO7DIQ = Dorman 60307 3/8-16, UPC 037495603072; Summit RNB-60307 (2026-12-25).',
  },
};

/** Numery, których nie wolno prezentować jako zakupowych dla GMT400 Vortec. */
export const SUPERSEDED_OR_WRONG: Record<string, { useInstead: CanonicalPartId; explanation: string }> = {
  GF626: {
    useInstead: 'filtr-gf652',
    explanation: 'GF626 to numer fabryczny z instrukcji obsługi; numer zakupowy po supersesji to GF652 (GM 25171792).',
  },
  '131-122': {
    useInstead: 'termostat-131-113',
    explanation: '131-122 pasuje m.in. do S10/Sonoma 2.2/2.8, nie jest termostatem C/K Vortec 1996–1999 — tam 131-113.',
  },
};

export function canonicalPart(id: CanonicalPartId): CanonicalPart {
  return CANONICAL_PARTS[id];
}

export function affiliateHref(part: Pick<CanonicalPart, 'asin' | 'search'>): string {
  return part.asin
    ? `https://www.amazon.de/dp/${part.asin}?tag=${AFFILIATE_TAG}`
    : `https://www.amazon.de/s?k=${encodeURIComponent(part.search)}&tag=${AFFILIATE_TAG}`;
}

/** Wpis przewodnika budowany z rejestru — przewodnik może dopisać tylko id/notatkę kontekstową. */
export function canonicalGuidePart(
  id: CanonicalPartId,
  overrides: Partial<GuidePart> = {},
): GuidePart {
  const p = CANONICAL_PARTS[id];
  return {
    id: overrides.id ?? p.id,
    name: overrides.name ?? p.name,
    number: p.number,
    gmNumber: p.gmNumber,
    fitment: overrides.fitment ?? p.fitment,
    note: overrides.note ?? p.note,
    asin: p.asin,
    search: p.search,
  };
}

/** Rozpoznaj numer wpisany ręcznie (np. PartLink) i zwróć kanoniczną część albo undefined. */
export function resolveCanonicalByNumber(raw: string): CanonicalPart | undefined {
  const key = raw.trim().toUpperCase().replace(/^AC ?DELCO\s+/, '');
  for (const part of Object.values(CANONICAL_PARTS)) {
    const num = part.number.toUpperCase().replace(/^ACDELCO\s+/, '').replace(/^(DORMAN|RANCHO)\s+/, '');
    if (key === num || key === part.number.toUpperCase()) return part;
  }
  const wrong = SUPERSEDED_OR_WRONG[key];
  if (wrong) return CANONICAL_PARTS[wrong.useInstead];
  return undefined;
}
