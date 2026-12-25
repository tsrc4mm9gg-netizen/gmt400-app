// Katalog części GMT400 — połączone dawne strony /eksploatacja i /polecane
// (audyt, punkt 4) — JEDEN katalog zakupowy strony. Numery, fitment i ASIN
// pozycji objętych kanonicznym rejestrem (filtr paliwa, przewody zapłonowe,
// termostat) pochodzą wyłącznie z src/lib/parts-canonical.ts: GF652 zamiast
// historycznego GF626, 9718Q do Vortec i 9718D tylko do TBI 1994–1995,
// termostat 131-113 (131-122 to S10/Sonoma — nie jest tu pozycją zakupową).
// Duplikaty z obu dawnych stron (np. PF52, TF289, EP381) mają jeden wpis
// z polem `sources`. ASIN tylko zweryfikowany; reszta to wyszukiwanie po
// numerze części — bez wymyślania ASIN i cen.
import { AFFILIATE_TAG, CANONICAL_PARTS } from './parts-canonical';

export type CatalogSource = 'eksploatacja' | 'polecane';

export interface CatalogProduct {
  /** Stabilny identyfikator wpisu (kotwica/testy). */
  id: string;
  name: string;
  note: string;
  fitment?: string;
  /** Zweryfikowany wcześniej ASIN z dawnych stron; brak = wyszukiwanie po numerze. */
  asin?: string;
  /** Zapytanie wyszukiwania Amazon, gdy nie ma ASIN. */
  search?: string;
  /** Dawne strony, na których produkt występował. */
  sources: CatalogSource[];
}

export interface CatalogCategory {
  /** Kotwica /katalog-czesci#<id> — używana m.in. przez skróty DIY. */
  id: string;
  name: string;
  description: string;
  items: CatalogProduct[];
}

const E: CatalogSource[] = ['eksploatacja'];
const P: CatalogSource[] = ['polecane'];
const EP: CatalogSource[] = ['eksploatacja', 'polecane'];

export const CATALOG_CATEGORIES: CatalogCategory[] = [
  {
    id: 'filtry', name: 'Filtry',
    description: 'Filtry oleju, powietrza, paliwa i skrzyni — sprawdzone numery do GMT400.',
    items: [
      { id: 'pf52', name: 'ACDelco PF52 — filtr oleju', asin: 'B000C9SU1A', note: 'Oryginalny filtr GM', fitment: '4.3/5.0/5.7/7.4 V8 1988–2000', sources: EP },
      { id: 'a1300c', name: 'ACDelco A1300C — filtr powietrza', search: 'ACDelco A1300C', note: 'Do Vortec 1996+', fitment: '5.7/7.4 Vortec', sources: EP },
      { id: 'gf652', name: `${CANONICAL_PARTS['filtr-gf652'].number} — filtr paliwa`, asin: CANONICAL_PARTS['filtr-gf652'].asin, note: 'Filtr w linii; zastępuje fabryczny GF626', fitment: CANONICAL_PARTS['filtr-gf652'].fitment, sources: EP },
      { id: 'tf289', name: 'ACDelco TF289 — filtr ATF 4L60-E', asin: 'B000C9QX50', note: 'Filtr skrzyni + uszczelka', fitment: '4L60-E 1993–1999', sources: EP },
    ],
  },
  {
    id: 'plyny', name: 'Płyny i oleje',
    description: 'Płyny o specyfikacjach GMT400: ATF, hamulcowy, chłodniczy i oleje silnikowe.',
    items: [
      { id: 'dexron-iii', name: 'MANNOL Dexron III ATF 1L', asin: 'B002K4OWDK', note: 'Spełnia GM Dexron III', fitment: '4L60-E, 4L80-E', sources: EP },
      { id: 'dot3', name: 'Płyn hamulcowy DOT 3', search: 'DOT 3 brake fluid', note: 'Specyfikacja z manuala GM (12377967); nie DOT 5', fitment: 'Wszystkie GMT400', sources: EP },
      { id: 'dex-cool', name: 'DEX-COOL płyn chłodniczy', search: 'DEX-COOL płyn chłodniczy', note: 'Oryginalny GM od 1996', fitment: 'Vortec 1996+', sources: EP },
      { id: 'olej-5w30', name: 'Olej 5W-30', search: '5W-30 engine oil', note: 'Silniki benzynowe', fitment: 'GMT400 benzyna', sources: P },
      { id: 'olej-10w30', name: 'Olej 10W-30', search: '10W-30 engine oil', note: 'Cieplejszy klimat', fitment: 'GMT400 benzyna', sources: P },
      { id: 'olej-15w40', name: 'Olej 15W-40', search: '15W-40 diesel oil', note: 'Diesel', fitment: '6.5 TD', sources: P },
    ],
  },
  {
    id: 'paliwo', name: 'Paliwo',
    description: 'Pompa paliwa i filtr w linii — przed wymianą zmierz ciśnienie w drzewku Paliwo CSFI.',
    items: [
      { id: 'ep381', name: 'Pompa paliwa EP381 (kompatybilna)', asin: 'B0F9D5BL3H', note: 'Zamienna do Tahoe/Yukon 5.7', fitment: 'GMT400 1996–1997', sources: EP },
    ],
  },
  {
    id: 'elektryka', name: 'Elektryka',
    description: 'Alternator, rozrusznik i akumulator — numery i zakresy z dawnej strony eksploatacyjnej.',
    items: [
      { id: 'alternator-335-1023', name: 'Alternator ACDelco 335-1023', search: 'Alternator ACDelco 335-1023', note: '105A, CS130', fitment: 'GMT400 1988–1995', sources: E },
      { id: 'rozrusznik-337-1018', name: 'Rozrusznik ACDelco 337-1018', search: 'Rozrusznik ACDelco 337-1018', note: 'Rozrusznik 12V', fitment: 'GMT400 1995–2000', sources: E },
      { id: 'akumulator', name: 'Akumulator samochodowy', search: 'Akumulator samochodowy', note: 'Akumulator 12V', fitment: 'Sprawdź rozmiar', sources: E },
    ],
  },
  {
    id: 'chlodzenie', name: 'Chłodzenie',
    description: 'Pompa wody, termostat i chłodnica. Termostat C/K Vortec to 131-113 — 131-122 z dawnej strony Eksploatacja to S10/Sonoma, nie kupuj go do GMT400.',
    items: [
      { id: 'pompa-wody-252-711', name: 'Pompa wody ACDelco 252-711', search: 'Pompa wody ACDelco 252-711', note: 'Pompa wody (GM 88926225)', fitment: '4.3/5.0/5.7 Vortec', sources: EP },
      { id: 'termostat-131-113', name: `Termostat ${CANONICAL_PARTS['termostat-131-113'].number}`, search: CANONICAL_PARTS['termostat-131-113'].search, note: CANONICAL_PARTS['termostat-131-113'].note ?? '', fitment: CANONICAL_PARTS['termostat-131-113'].fitment, sources: EP },
      { id: 'chlodnica', name: 'Chłodnica', search: 'Chłodnica', note: 'Chłodnica', fitment: 'Sprawdź pasowanie', sources: E },
    ],
  },
  {
    id: 'zaplon', name: 'Zapłon',
    description: 'Świece, przewody i cewka do Vortec — przed wymianą przejdź drzewko Zapłon.',
    items: [
      { id: 'swiece-41-932', name: 'Świece ACDelco 41-932', asin: 'B0012P3X9C', note: 'Platynowe, do Vortec', fitment: '5.0/5.7/7.4 Vortec 1996–1999', sources: EP },
      { id: 'przewody-9718q', name: `Przewody zapłonowe ${CANONICAL_PARTS['przewody-9718q'].number}`, asin: CANONICAL_PARTS['przewody-9718q'].asin, note: CANONICAL_PARTS['przewody-9718q'].note ?? '', fitment: CANONICAL_PARTS['przewody-9718q'].fitment, sources: EP },
      { id: 'przewody-9718d', name: `Przewody zapłonowe ${CANONICAL_PARTS['przewody-9718d-tbi'].number} (TBI)`, search: CANONICAL_PARTS['przewody-9718d-tbi'].search, note: CANONICAL_PARTS['przewody-9718d-tbi'].note ?? '', fitment: CANONICAL_PARTS['przewody-9718d-tbi'].fitment, sources: EP },
      { id: 'cewka-d577', name: 'Cewka zapłonowa ACDelco D577', asin: 'B000BYGD4W', note: 'Cewka (GM 10489421)', fitment: 'Vortec 1996+', sources: EP },
    ],
  },
  {
    id: 'hamulce', name: 'Hamulce',
    description: 'Klocki i tarcze przodu; płyn DOT3 znajdziesz w kategorii Płyny i oleje.',
    items: [
      { id: 'klocki-17d369mh', name: 'Klocki hamulcowe ACDelco 17D369MH', search: 'ACDelco 17D369MH brake pads', note: 'Semi-metallic, przód (numer z katalogu części)', fitment: 'C/K 1500 1988–1999, Tahoe/Yukon', sources: EP },
      { id: 'tarcze', name: 'Tarcze hamulcowe', search: 'Tarcze hamulcowe', note: 'Tarcze przednie', fitment: 'Sprawdź rozmiar', sources: E },
    ],
  },
  {
    id: 'zawieszenie', name: 'Zawieszenie',
    description: 'Amortyzatory, piasta i wahacz — pasowanie zależy od 2WD/4WD i strony.',
    items: [
      { id: 'amortyzatory-monroe', name: 'Amortyzatory Monroe', search: 'Amortyzatory Monroe', note: 'Amortyzatory przód/tył', fitment: 'Sprawdź pasowanie', sources: E },
      { id: 'piasta', name: 'Piasta koła z łożyskiem', search: 'Piasta koła z łożyskiem', note: 'Piasta przednia', fitment: 'Sprawdź 2WD/4WD', sources: E },
      { id: 'wahacz', name: 'Wahacz', search: 'Wahacz', note: 'Wahacz przedni', fitment: 'Sprawdź stronę', sources: E },
    ],
  },
  {
    id: 'oswietlenie', name: 'Oświetlenie',
    description: 'Żarówki reflektorów H4 i P21W do kierunkowskazów i świateł stop.',
    items: [
      { id: 'bosch-h4', name: 'Bosch H4 Pure Light 12V', asin: 'B003JY828G', note: 'Oryginalna jakość Bosch', fitment: 'Reflektory 12V', sources: EP },
      { id: 'osram-h4', name: 'Osram Cool Blue Intense H4', asin: 'B099X6S3BT', note: '+100% jasności, duo box', fitment: 'Reflektory 12V', sources: EP },
      { id: 'p21w', name: 'Żarówka P21W 12V', search: 'Żarówka P21W 12V', note: 'Kierunkowskazy, stop', fitment: 'Uniwersalna', sources: E },
    ],
  },
  {
    id: 'wycieraczki', name: 'Wycieraczki',
    description: 'Pióra 18" i 16" — rozmiar sprawdź na aucie, roczniki różnią się mocowaniem.',
    items: [
      { id: 'bosch-18a', name: 'Bosch 18A Icon 18"', asin: 'B005JU5UEW', note: 'ClearMax 365, all-weather', fitment: 'Przednie 18"', sources: EP },
      { id: 'bosch-16a', name: 'Bosch 16A Icon 16"', search: 'Bosch 16A Icon', note: 'ClearMax 365', fitment: 'Przednie 16"', sources: EP },
    ],
  },
  {
    id: 'uszczelki-i-drobne', name: 'Uszczelki i drobne',
    description: 'Uszczelka miski ATF i uszczelka obudowy termostatu.',
    items: [
      { id: 'tos18663', name: 'Fel-Pro TOS18663 — uszczelka miski ATF', search: 'Fel-Pro TOS18663', note: 'Uszczelka miski 4L60-E', fitment: '4L60-E', sources: E },
      { id: 'uszczelka-termostatu', name: 'Uszczelka termostatu', search: 'Uszczelka termostatu', note: 'Do obudowy termostatu', fitment: 'Uniwersalna', sources: E },
    ],
  },
  {
    id: 'naped-i-osprzet', name: 'Napęd i osprzęt',
    description: 'Pasek wielorowkowy napędu osprzętu — długość zależy od wyposażenia.',
    items: [
      { id: 'pasek-wielorowkowy', name: 'Pasek wielorowkowy', search: 'Pasek wielorowkowy', note: 'Pasek napędu osprzętu', fitment: 'Sprawdź długość', sources: E },
    ],
  },
  {
    id: 'diagnostyka', name: 'Diagnostyka',
    description: 'Skanery OBD2, multimetr i manometr paliwa z dawnej strony Polecane.',
    items: [
      { id: 'skaner-obd2-bt', name: 'Skaner OBD2 Bluetooth', asin: 'B0DGXVWWP2', note: 'Do odczytu kodów', fitment: 'OBD-II (1996+)', sources: P },
      { id: 'skaner-obd2-handheld', name: 'Skaner OBD2 z wyświetlaczem', search: 'OBD2 scanner handheld', note: 'Nie wymaga telefonu', sources: P },
      { id: 'multimetr', name: 'Multimetr cyfrowy', search: 'digital multimeter', note: 'Do pomiarów', sources: P },
      { id: 'manometr-paliwa', name: 'Manometr paliwa', search: 'fuel pressure gauge', note: 'Ciśnienie paliwa', sources: P },
    ],
  },
  {
    id: 'narzedzia', name: 'Narzędzia',
    description: 'Klucze dynamometryczne, nasadowe, podnośnik i podpory z dawnej strony Polecane.',
    items: [
      { id: 'klucz-dynamo-12', name: 'Klucz dynamometryczny 1/2"', search: 'torque wrench 1/2 inch', note: 'Do kół, zawieszenia', sources: P },
      { id: 'klucz-dynamo-38', name: 'Klucz dynamometryczny 3/8"', search: 'torque wrench 3/8 inch', note: 'Do mniejszych śrub', sources: P },
      { id: 'klucze-nasadowe', name: 'Zestaw kluczy nasadowych', search: 'socket set metric', note: 'Podstawowe narzędzia', sources: P },
      { id: 'podnosnik', name: 'Podnośnik hydrauliczny', search: 'hydraulic floor jack', note: 'Do podnoszenia', sources: P },
      { id: 'podpory', name: 'Podpory (jack stands)', search: 'jack stands', note: 'Bezpieczeństwo', sources: P },
    ],
  },
];

export const CATALOG_PRODUCT_COUNT = CATALOG_CATEGORIES.reduce((sum, cat) => sum + cat.items.length, 0);


/** Link produktu: ASIN tylko zweryfikowany wcześniej, inaczej wyszukiwanie po numerze. */
export function catalogProductLink(item: CatalogProduct): string {
  if (item.asin) return `https://www.amazon.de/dp/${item.asin}?tag=${AFFILIATE_TAG}`;
  return `https://www.amazon.de/s?k=${encodeURIComponent(item.search || item.name)}&tag=${AFFILIATE_TAG}`;
}

const normalize = (text: string) =>
  text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ł/g, 'l');

/** Wyszukiwanie w katalogu po nazwie, notatce, pasowaniu i kategorii (bez polskich znaków też). */
export function searchCatalog(query: string, categoryId: string = 'wszystkie'): CatalogCategory[] {
  const words = normalize(query.trim()).split(/\s+/).filter(Boolean);
  return CATALOG_CATEGORIES
    .filter(cat => categoryId === 'wszystkie' || cat.id === categoryId)
    .map(cat => ({
      ...cat,
      items: cat.items.filter(item => {
        if (!words.length) return true;
        const haystack = normalize(`${cat.name} ${item.name} ${item.note} ${item.fitment ?? ''} ${item.search ?? ''}`);
        return words.every(word => haystack.includes(word));
      }),
    }))
    .filter(cat => cat.items.length > 0);
}
