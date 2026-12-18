// Karty silników i skrzyń biegów GMT400 (/silniki, /silniki/[slug], /skrzynie/[slug]).
// Silniki: dane podstawowe wyłącznie z verified-specs.ts (ENGINES + SOURCES),
// dane mechaniczne 1998 z engine-mech-1998.ts, modele z model-engines.ts (odwrócone),
// części wyłącznie ze statusem „potwierdzone”/„poprawione” z parts-catalog.ts.
// Skrzynie: dane z badań zweryfikowanych w zadaniu; źródła podane przy każdej karcie,
// kopie charm.li oznaczone jako kopie osób trzecich (nie potwierdzenie producenta).
// Gdzie brak zweryfikowanych danych — jawnie „do zweryfikowania”, bez dopowiadania.

import { ENGINES, SOURCES, type EngineSpec } from './verified-specs';
import { BODY_STYLES, bodyYears, type BodyStyle } from './body-styles';
import { enginesForBody } from './model-engines';
import { PARTS, type Part } from './parts-catalog';
import { TOPIC_PHOTOS } from './topic-photos';
import { ARMY_DRAWING, CUTAWAY_4L80, ENGINE_43, K2500_TD, type MediaFigure } from './entry-media';

export type { MediaFigure };

export type CardLink = { label: string; href: string; hint?: string };
export type CardSource = { label: string; url?: string };

export type EngineCard = {
  slug: string;
  spec: EngineSpec;
  /** Krótka odpowiedź / werdykt redakcyjny na górze karty. */
  verdict: string;
  fuel: 'benzyna' | 'diesel';
  fuelLabel: string;
  /** Zasilanie: TBI / Vortec CSFI / diesel. */
  feed: string;
  /** Typowe kierunki diagnozy — wyłącznie linki do istniejących tras. */
  faults: CardLink[];
  /** Tokeny numerów OEM z parts-catalog.ts (tylko status potwierdzone/poprawione). */
  partTokens: string[];
  recognition: string;
  relatedSlugs: string[];
};

const diagBenzyna: CardLink[] = [
  { label: 'Nie odpala (benzyna)', href: '/diagnoza?objaw=nie-odpala&silnik=benzyna', hint: 'pompa paliwa, zapłon, rozrusznik' },
  { label: 'Szarpie, gaśnie (benzyna)', href: '/diagnoza?objaw=szarpie-gasnie&silnik=benzyna', hint: 'zapłon, powietrze, paliwo' },
];
const diagDiesel: CardLink[] = [
  { label: 'Nie odpala (diesel)', href: '/diagnoza?objaw=nie-odpala&silnik=diesel', hint: 'pompa, PMD, świece żarowe' },
  { label: 'Szarpie, gaśnie (diesel)', href: '/diagnoza?objaw=szarpie-gasnie&silnik=diesel', hint: 'zasilanie paliwem, pompa wtryskowa' },
];
const obd1: CardLink = { label: 'Kody OBD-I (1988–1995)', href: '/kody-obd/obd1', hint: 'odczyt bez testera OBD-II' };
const p0300: CardLink = { label: 'Kod P0300 — wypadanie zapłonów', href: '/kody-obd/p0300' };
const swiece: CardLink = { label: 'Świece zapłonowe i przerwa', href: '/swiece' };
const halas: CardLink = { label: 'Hałasy silnika (wg GM)', href: '/diagnoza/halas-silnika' };
const olejWycieki: CardLink = { label: 'Zużycie oleju i wycieki (wg GM)', href: '/diagnoza/zuzycie-oleju-wycieki' };
const uszczelkaKolektora: CardLink = { label: 'DIY: wymiana uszczelki kolektora', href: '/diy/wymiana-uszczelki-kolektora' };

type EngineExtra = Omit<EngineCard, 'spec'>;

// Klucz = kod RPO z ENGINES (dla LH6/LL4 i L56/L65 — pierwszy kod).
const ENGINE_EXTRA: Record<string, EngineExtra> = {
  LB4: {
    slug: '4-3-v6-tbi-lb4',
    verdict: 'Bazowy V6 do lżejszych pickupów: prosty TBI, skromna moc. Dobry, gdy liczy się prostota, nie osiągi.',
    fuel: 'benzyna', fuelLabel: 'Benzyna', feed: 'TBI (wtrysk jednopunktowy)',
    faults: [...diagBenzyna, obd1, swiece],
    partTokens: ['PF52', '213-1545', '213-324'],
    recognition: 'Kod LB4 na naklejce RPO w schowku; 8. znak VIN: Z. V6 zamiast V8 poznasz po liczbie przewodów zapłonowych; okrągły filtr powietrza i jednostka TBI pod nim. Wersja CPI (VIN W) to głównie S10/Blazer, nie pickup C/K.',
    relatedSlugs: ['4-3-vortec-l35', '5-0-v8-tbi-l03'],
  },
  L35: {
    slug: '4-3-vortec-l35',
    verdict: 'Vortec 4300: wyraźnie mocniejszy następca LB4, nadal tylko w pickupach. Zasilanie CSFI jak w V8 Vortec.',
    fuel: 'benzyna', fuelLabel: 'Benzyna', feed: 'Vortec CSFI (wtrysk centralny)',
    faults: [...diagBenzyna, p0300, swiece, uszczelkaKolektora],
    partTokens: ['PF52', '217-3028', '252-711', 'GF626', 'A1300C', '41-932', 'D577', '213-4581', 'AFS105', '213-243', '213-920', '213-324'],
    recognition: 'Kod L35 na naklejce RPO; 8. znak VIN: W; rocznik 1996+ i osłona silnika Vortec 4300.',
    relatedSlugs: ['4-3-v6-tbi-lb4', '5-0-vortec-l30'],
  },
  L03: {
    slug: '5-0-v8-tbi-l03',
    verdict: 'Mały V8 TBI: dźwięk V8 i prostota, ale moc bliższa V6. Rzadziej spotykany niż 5.7.',
    fuel: 'benzyna', fuelLabel: 'Benzyna', feed: 'TBI (wtrysk jednopunktowy)',
    faults: [...diagBenzyna, obd1, swiece],
    partTokens: ['PF1218', 'PF52', '1103952', '213-1545', '213-324'],
    recognition: 'Kod L03 na naklejce RPO; 8. znak VIN: H (5.7 TBI ma K). Z zewnątrz wygląda jak 5.7 TBI — nie zgaduj po wyglądzie.',
    relatedSlugs: ['5-7-v8-tbi-l05', '5-0-vortec-l30'],
  },
  L30: {
    slug: '5-0-vortec-l30',
    verdict: 'Vortec 5000: mocny jak dawne 5.7 TBI, z osprzętem Vortec. Sensowny, choć 5.7 Vortec jest popularniejsze.',
    fuel: 'benzyna', fuelLabel: 'Benzyna', feed: 'Vortec CSFI (wtrysk centralny)',
    faults: [...diagBenzyna, p0300, swiece, uszczelkaKolektora, halas],
    partTokens: ['PF1218', 'PF52', '41-932', 'D577', '10452459', '10452457', 'MS98000T', '252-711', 'GF626', 'A1300C', '131-113', '213-4581', 'AFS105', '213-243', '213-920', '213-324', 'EP381'],
    recognition: 'Kod L30 na naklejce RPO; 8. znak VIN: M; osłona Vortec 5000, rocznik 1996+.',
    relatedSlugs: ['5-7-vortec-l31', '5-0-v8-tbi-l03'],
  },
  L05: {
    slug: '5-7-v8-tbi-l05',
    verdict: 'Klasyczny 350 TBI: najczęstszy silnik wczesnych GMT400. Prosty, tani w częściach, umiarkowana moc.',
    fuel: 'benzyna', fuelLabel: 'Benzyna', feed: 'TBI (wtrysk jednopunktowy)',
    faults: [...diagBenzyna, obd1, swiece, olejWycieki],
    partTokens: ['PF1218', 'PF52', '1103952', '213-1545', '213-324'],
    recognition: 'Kod L05 na naklejce RPO; 8. znak VIN: K; okrągły filtr powietrza i jednostka TBI pod nim (do 1995).',
    relatedSlugs: ['5-7-vortec-l31', '5-0-v8-tbi-l03'],
  },
  L31: {
    slug: '5-7-vortec-l31',
    verdict: 'Vortec 5700: najpopularniejszy silnik GMT400 i najlepszy kompromis mocy, części i wiedzy w sieci.',
    fuel: 'benzyna', fuelLabel: 'Benzyna', feed: 'Vortec CSFI (wtrysk centralny)',
    faults: [...diagBenzyna, p0300, swiece, uszczelkaKolektora, halas, olejWycieki],
    partTokens: ['PF1218', 'PF52', '41-932', 'D577', '10452459', '10452457', 'MS98000T', '252-711', 'GF626', 'A1300C', '131-113', '213-4581', 'AFS105', '213-243', '213-920', '213-324', 'EP381'],
    recognition: 'Kod L31 na naklejce RPO; 8. znak VIN: R; osłona Vortec 5700, rocznik 1996+.',
    relatedSlugs: ['5-7-v8-tbi-l05', '5-0-vortec-l30', '7-4-vortec-l29'],
  },
  L19: {
    slug: '7-4-v8-tbi-l19',
    verdict: 'Big-block 454 TBI do ciężkich wersji i 454 SS: duży moment, duże spalanie. W 454 SS mocniejszy wariant.',
    fuel: 'benzyna', fuelLabel: 'Benzyna', feed: 'TBI (wtrysk jednopunktowy)',
    faults: [...diagBenzyna, obd1, swiece],
    partTokens: ['PF1218', 'PF52', '1103952', '213-1545', '213-324'],
    recognition: 'Kod L19 na naklejce RPO; 8. znak VIN: N; wyraźnie większy blok niż small-block 5.0/5.7.',
    relatedSlugs: ['7-4-vortec-l29', '5-7-v8-tbi-l05'],
  },
  L29: {
    slug: '7-4-vortec-l29',
    verdict: 'Vortec 7400: najmocniejsza benzyna w GMT400, do Suburbana 2500 i ciężkich pickupów. Holowanie tak, ekonomia nie.',
    fuel: 'benzyna', fuelLabel: 'Benzyna', feed: 'Vortec (wtrysk wielopunktowy)',
    faults: [...diagBenzyna, p0300, swiece, halas],
    partTokens: ['PF1218', 'PF52', '41-932', 'D577', '10452459', '10452457', 'GF626', 'A1300C', '213-4581', '213-243', '213-920', '213-324'],
    recognition: 'Kod L29 na naklejce RPO; 8. znak VIN: J; osłona Vortec 7400, rocznik 1996+.',
    relatedSlugs: ['7-4-v8-tbi-l19', '5-7-vortec-l31'],
  },
  LH6: {
    slug: '6-2-diesel-lh6-ll4',
    verdict: 'Wolnossący diesel 6.2 z wczesnych lat: ekonomiczny i prosty, ale słaby. Rzadki — części i wiedza trudniejsze.',
    fuel: 'diesel', fuelLabel: 'Diesel', feed: 'Diesel wolnossący (pompa wtryskowa)',
    faults: [...diagDiesel, obd1],
    partTokens: ['5613738', '6438384', '8996118', '14075347', '23500828', '10149549', '25055272', '15546658', '15546656', '15535678', '25011765', '25115224', '14022683', '3921988', '14090908', '15564999', '25036378', '10191433', '25095898', '23500358'],
    recognition: 'Kody LH6 / LL4 na naklejce RPO; 8. znak VIN: C / J zależnie od wersji; brak turbiny odróżnia go od 6.5 TD.',
    relatedSlugs: ['6-5-diesel-l49', '6-5-turbodiesel-l56-l65'],
  },
  L49: {
    slug: '6-5-diesel-l49',
    verdict: 'Wolnossący 6.5 tylko z lat 1994–1995: krok między 6.2 a 6.5 TD. Krótka produkcja = mało egzemplarzy.',
    fuel: 'diesel', fuelLabel: 'Diesel', feed: 'Diesel wolnossący (pompa wtryskowa)',
    faults: [...diagDiesel, olejWycieki],
    partTokens: ['PF1218', 'TP1006'],
    recognition: 'Kod L49 na naklejce RPO; 8. znak VIN: P; 6.5 bez turbiny, rocznik 1994–1995.',
    relatedSlugs: ['6-5-turbodiesel-l56-l65', '6-2-diesel-lh6-ll4'],
  },
  L56: {
    slug: '6-5-turbodiesel-l56-l65',
    verdict: '6.5 turbodiesel: jedyny diesel z sensownym momentem w GMT400. L56 do lżejszych, L65 do cięższych (GVWR).',
    fuel: 'diesel', fuelLabel: 'Diesel', feed: 'Turbodiesel (pompa wtryskowa, PMD)',
    faults: [...diagDiesel, olejWycieki],
    partTokens: ['PF1218', 'TP1006'],
    recognition: 'Kody L56 / L65 na naklejce RPO (próg GVWR 3856 kg / 8500 lb); 8. znak VIN: S (L56) / F (L65); turbina po stronie pasażera; w Tahoe/Yukon tylko 3-drzwiowe 4WD 1994–1999.',
    relatedSlugs: ['6-5-diesel-l49', '7-4-vortec-l29'],
  },
};

const firstRpo = (rpo: string) => rpo.split(/[\s/(]/)[0];

export const ENGINE_CARDS: EngineCard[] = ENGINES.map(spec => {
  const extra = ENGINE_EXTRA[firstRpo(spec.rpo)];
  if (!extra) throw new Error(`Brak karty silnika dla RPO ${spec.rpo}`);
  return { spec, ...extra };
});

export const findEngineCard = (slug: string) => ENGINE_CARDS.find(c => c.slug === slug) ?? null;
export const engineCardHref = (card: EngineCard) => `/silniki/${card.slug}`;

/** Karta silnika dla kodu RPO z tabeli modelu (np. „L31”, „L56 (GVWR…) / L65”). */
export function engineCardForRpo(rpo: string): EngineCard | null {
  return ENGINE_CARDS.find(c => firstRpo(c.spec.rpo) === firstRpo(rpo)) ?? null;
}

export type CardModel = { body: BodyStyle; years: string; href: string };

/** Modele, w których występował silnik — odwrócenie mapowania model-engines.ts. */
export function modelsForEngine(card: EngineCard): CardModel[] {
  const code = firstRpo(card.spec.rpo);
  return BODY_STYLES.flatMap(body => {
    const match = enginesForBody(body.id, body.from, body.to).find(e => firstRpo(e.rpo) === code);
    return match ? [{ body, years: match.years, href: `/modele/${body.id}` }] : [];
  });
}

export const bodyLabel = (m: CardModel) => `${m.body.name} (${bodyYears(m.body)})`;

/** Zweryfikowane części karty (status potwierdzone/poprawione) wg tokenów OEM. */
export function verifiedParts(tokens: string[]): Part[] {
  return tokens.flatMap(token =>
    PARTS.filter(p => p.status !== 'niezweryfikowane' && p.oem.includes(token)),
  );
}

export function engineSources(card: EngineCard): CardSource[] {
  const main = SOURCES[card.spec.src];
  const list: CardSource[] = main ? [{ label: main.label, url: main.url }] : [];
  if (card.spec.src !== 'W1') list.push({ label: SOURCES.W1.label, url: SOURCES.W1.url });
  return list;
}

// ---------------------------------------------------------------------------
// Skrzynie biegów
// ---------------------------------------------------------------------------

export type GearboxCard = {
  slug: string;
  name: string;
  /** Inne oznaczenia tej samej skrzyni. */
  aka: string;
  rpo: string;
  years: string;
  kind: 'automat' | 'manual';
  kindLabel: string;
  verdict: string;
  /** Przełożenia: [bieg, wartość] — tylko zweryfikowane. */
  ratios: [string, string][];
  ratiosNote?: string;
  /** Płyn/olej — tylko zweryfikowane; brak = „do zweryfikowania”. */
  fluid: string;
  recognition: string;
  faults: CardLink[];
  partTokens: string[];
  sources: CardSource[];
  relatedSlugs: string[];
};

const W1: CardSource = { label: SOURCES.W1.label, url: SOURCES.W1.url };
const GM96: CardSource = { label: 'GM Owner’s Manual 1995 C/K (assets.gm.com) — płyny i pojemności', url: 'https://assets.gm.com/manuals/chevrolet/1995_chevrolet_1500_owners.pdf' };
const TURBO_HYDRAMATIC: CardSource = { label: 'Wikipedia: Turbo Hydra-Matic (TH400/700R4/4L60-E/4L80-E)', url: 'https://en.wikipedia.org/wiki/Turbo_Hydra-Matic' };
const SM465_WIKI: CardSource = { label: 'Wikipedia: Muncie SM465 transmission', url: 'https://en.wikipedia.org/wiki/Muncie_SM465_transmission' };
const DRIVE_MANUALS: CardSource = { label: 'Manuale GM z folderu „Dokumenty GMT400” na Dysku (rok/strona przy wartościach na karcie)' };
const CHARM: CardSource = { label: 'charm.li — kopia instrukcji osób trzecich, nie potwierdzenie producenta' };
// Uwaga: dla NV3500/NV4500/HM290 nie znaleziono osobnego artykułu Wikipedii w tej sesji —
// źródła to manuale GM z Dysku (rok/strona) i forum (doświadczenie użytkowników), bez wymyślonych URL.

const diagSkrzynia: CardLink = { label: 'Diagnoza skrzyni', href: '/diagnoza?objaw=skrzynia', hint: 'ślizganie, szarpanie, brak biegu' };
const punktyZmiany: CardLink = { label: 'Punkty zmiany biegów 4L60-E i 4L80-E', href: '/skrzynie' };
const kodyElektroniczne: CardLink[] = [
  { label: 'Kod P0700 — usterka sterowania skrzynią', href: '/kody-obd/p0700' },
  { label: 'Kod P0740 — sprzęgło blokujące konwertera (TCC)', href: '/kody-obd/p0740' },
  { label: 'Kod P0751 — solenoid zmiany biegów A', href: '/kody-obd/p0751' },
];

export const GEARBOX_CARDS: GearboxCard[] = [
  {
    slug: 'th400-3l80',
    name: 'TH400 / 3L80',
    aka: 'Turbo-Hydramatic 400',
    rpo: 'M40',
    years: '1988–1990',
    kind: 'automat', kindLabel: 'Automat 3-biegowy',
    verdict: 'Ciężki 3-biegowy automat bez nadbiegu: bardzo wytrzymały, ale na trasie wysokie obroty. Tylko wczesne roczniki.',
    ratios: [['1', '2,48'], ['2', '1,48'], ['3', '1,00'], ['Wsteczny', '2,07']],
    fluid: 'ATF Dexron II, GM 1051855 (specyfikacja GM 1988–1991); pojemność: miska 4,0 l / remont 10,0 l',
    recognition: 'Kod M40 na naklejce RPO; miska oleju w kształcie „nerki” na 13 śrub (nie 17 — to 4L80-E); modulator podciśnieniowy z boku, elektryczny kickdown, brak linki TV; brak nadbiegu (pozycje P-R-N-D-2-1). RPO mówi, z czym auto wyjechało z fabryki — po swapach potwierdzaj fizycznie.',
    faults: [diagSkrzynia, obd1],
    partTokens: ['6259423', '12337210', '8633208', '1363951', '8629523', '8655625', '8655020', '8655026', '8665830', '8670283', '8654716', '8623978', '8655031', '3932255', '8624709', '8616504', '8629942', '3035519', '8629944', '8629947', '8623983', '23500822', '8629935', '8655291', '8655315', '8623463'],
    sources: [W1, TURBO_HYDRAMATIC, DRIVE_MANUALS, CHARM],
    relatedSlugs: ['700r4-4l60', '4l80-e'],
  },
  {
    slug: '700r4-4l60',
    name: '700R4 / 4L60',
    aka: 'TH700-R4',
    rpo: 'MD8',
    years: '1988–1992',
    kind: 'automat', kindLabel: 'Automat 4-biegowy z nadbiegiem',
    verdict: 'Hydrauliczny 4-biegowy automat z nadbiegiem. Kluczowa jest regulacja linki TV — zła regulacja szybko niszczy skrzynię.',
    ratios: [['1', '3,059'], ['2', '1,625'], ['3', '1,00'], ['4 (nadbieg)', '0,696'], ['Wsteczny', '2,294']],
    fluid: 'ATF Dexron II, GM 1051855 (1988–1991); pojemność: miska 4,7 l / remont 10,9 l (1988–1991)',
    recognition: 'Kod MD8 na naklejce RPO; linka TV przy przepustnicy; prostokątna miska oleju na 16 śrub; brak dużego złącza elektronicznego (to odróżnia ją od 4L60-E).',
    faults: [diagSkrzynia, obd1],
    partTokens: ['TOS18663', '24202535'],
    sources: [W1, TURBO_HYDRAMATIC, { label: 'Szkolenie GM STG 700R4 (folder „Dokumenty GMT400”) + forum gmt400.com: 700R4 Information Thread', url: 'https://www.gmt400.com/threads/700r4-information-thread.65715/page-6' }, CHARM],
    relatedSlugs: ['4l60-e', 'th400-3l80'],
  },
  {
    slug: '4l60-e',
    name: '4L60-E',
    aka: 'elektroniczna wersja 700R4/4L60',
    rpo: 'M30',
    years: '1993–2000',
    kind: 'automat', kindLabel: 'Automat 4-biegowy z nadbiegiem, sterowany elektronicznie',
    verdict: 'Najczęstszy automat GMT400 (głównie 1500): PCM steruje zmianami, więc diagnoza zaczyna się od kodów i poziomu ATF.',
    ratios: [['1', '3,059'], ['2', '1,625'], ['3', '1,00'], ['4 (nadbieg)', '0,696'], ['Wsteczny', '2,294']],
    fluid: 'ATF Dexron-III (specyfikacja epokowa)',
    recognition: 'Kod M30 na naklejce RPO; okrągłe złącze elektryczne od góry po stronie pasażera; prostokątna miska oleju na 16 śrub; brak linki TV.',
    faults: [diagSkrzynia, punktyZmiany, ...kodyElektroniczne],
    partTokens: ['TF289', 'TOS18663', '24230298', '24203876', '24202535'],
    sources: [W1, TURBO_HYDRAMATIC, GM96, { label: 'Forum gmt400.com: 4L60E Information Thread (doświadczenie użytkowników)', url: 'https://www.gmt400.com/threads/4l60e-information-thread.63091/page-2' }, CHARM],
    relatedSlugs: ['700r4-4l60', '4l80-e'],
  },
  {
    slug: '4l80-e',
    name: '4L80-E',
    aka: 'ciężki automat elektroniczny',
    rpo: 'MT1',
    years: '1991–2000',
    kind: 'automat', kindLabel: 'Automat 4-biegowy z nadbiegiem, sterowany elektronicznie',
    verdict: 'Mocniejszy automat do 2500/3500, 7.4 i diesla: niższe przełożenie jedynki niż 4L60-E, większy zapas wytrzymałości.',
    ratios: [['1', '2,482'], ['2', '1,482'], ['3', '1,00'], ['4 (nadbieg)', '0,750'], ['Wsteczny', '2,077']],
    fluid: 'ATF Dexron-III (specyfikacja epokowa)',
    recognition: 'Kod MT1 (też MN8) na naklejce RPO; prostokątna miska ścięta z tyłu, na 17 śrub; okrągłe złącze z boku po stronie kierowcy; napis 4L80 na obudowie dzwonu; większa obudowa niż 4L60-E.',
    faults: [diagSkrzynia, punktyZmiany, ...kodyElektroniczne],
    partTokens: ['24203876', '8675545', '8678757', '8656613', '8677743', '8679931', '8685921', '8654701', '8661628', '8683265', '8661818', '8678638', '8678639', '8676530', '8661834', '8661709', '8661715', '8677782', '8654716', '8661602', '8677463', '8675730', '8675731', '8661297', '8657163'],
    sources: [W1, TURBO_HYDRAMATIC, GM96, { label: 'Forum gmt400.com: 4L80E Information Thread (doświadczenie użytkowników)', url: 'https://www.gmt400.com/threads/4l80e-information-thread.68695/post-1451908' }, CHARM],
    relatedSlugs: ['4l60-e', 'th400-3l80'],
  },
  {
    slug: 'sm465',
    name: 'SM465',
    aka: 'Muncie SM465, żeliwna obudowa',
    rpo: 'MM4',
    years: '1988–1991',
    kind: 'manual', kindLabel: 'Manual 4-biegowy (1. bieg pełzający)',
    verdict: 'Żeliwny manual z bardzo niską jedynką do pracy i terenu. Brak nadbiegu — na trasie głośno i wysoko na obrotach.',
    ratios: [['1 (pełzający)', '6,55'], ['2', '3,58'], ['3', '1,57'], ['4', '1,00'], ['Wsteczny', '6,09']],
    ratiosNote: 'Przełożenia wg literatury warsztatowej (źródło wtórne — katalogi GM identyfikują skrzynię jako RPO M20, nazwy SM465 nie używają); 3. bieg poprawiono z 1,70 na 1,57, do weryfikacji w manualu rocznika.',
    fluid: 'Olej przekładniowy SAE 80W-90 wg GM dla rocznika (1988: GL-5, GM 1052271; 1989: GM 12345577); pojemność 4,0 l. Nie Synchromesh.',
    recognition: 'Kod MM4 na naklejce RPO (w tabelach płynów GM jako M20); żeliwna obudowa i osobny dzwon sprzęgła; 4 biegi z „L” (pełzająca jedynka) na gałce; jedyna 4-biegowa manualna do ok. 1991.',
    faults: [diagSkrzynia],
    partTokens: ['8672106', '8672105', '8672072', '8672073', '8672945', '8672946', '8672987', '8672187', '3987937', '8672161', '8672160', '15521967', '15592354', '15595878', '23046310', '8640496', '15552866', '15613306'],
    sources: [W1, SM465_WIKI, DRIVE_MANUALS, CHARM],
    relatedSlugs: ['nv4500', 'hm290-5lm60'],
  },
  {
    slug: 'hm290-5lm60',
    name: 'Getrag HM290 / 5LM60',
    aka: '5-biegowy manual Getrag',
    rpo: 'MG5',
    years: '1988–1992',
    kind: 'manual', kindLabel: 'Manual 5-biegowy z nadbiegiem',
    verdict: 'Wczesny 5-biegowy manual do lżejszych wersji. Płyn ma znaczenie — fabrycznie GM Synchromesh, nie zwykły olej przekładniowy.',
    ratios: [['1', '4,02'], ['2', '2,32'], ['3', '1,40'], ['4', '1,00'], ['5 (nadbieg)', '0,73'], ['Wsteczny', '3,74']],
    fluid: 'GM Synchromesh, nr 1052931',
    recognition: 'Kod MG5 na naklejce RPO i rocznik 1988–1992 (później MG5 oznacza NV3500 — decyduje rocznik); aluminiowa obudowa z integralnym dzwonem, zewnętrzne korki spustowe/wlewowe na klucz (NV3500 ma wewnętrzne 17 mm).',
    faults: [diagSkrzynia],
    partTokens: ['8672952', '23049841', '23049814', '23049496', '23049636', '23049572', '15548812', '3738198', '8672413', '8654750', '8673299', '8672237', '14094368', '23049797', '15613306', '15693390', '15616089', '15585417', '15679697', '8672207'],
    sources: [W1, DRIVE_MANUALS, { label: 'Forum gmt400.com: rozpoznanie manuali (doświadczenie użytkowników)', url: 'https://www.gmt400.com/threads/what-5-speed-do-i-have.33407/' }, CHARM],
    relatedSlugs: ['nv3500', 'sm465'],
  },
  {
    slug: 'nv3500',
    name: 'NV3500',
    aka: 'New Venture 3500',
    rpo: 'MG5 / M50',
    years: '1993–1998',
    kind: 'manual', kindLabel: 'Manual 5-biegowy z nadbiegiem',
    verdict: 'Następca HM290 w lżejszych pickupach: te same przełożenia biegów do przodu, inny wsteczny i inny numer płynu.',
    ratios: [['1', '4,02'], ['2', '2,32'], ['3', '1,40'], ['4', '1,00'], ['5 (nadbieg)', '0,73'], ['Wsteczny', '3,55']],
    fluid: 'GM Synchromesh (P/N 9985648 / GM 12345349; późniejszy nr 12377916); pojemność 2,0 l wg manuali serwisowych 1996/1997/1999 oraz 1,98 l wg Unit Repair Manual 1995 — poziom do dolnej krawędzi korka wlewowego',
    recognition: 'Kody MG5 (RWD) / M50 (4WD) na naklejce RPO i rocznik 1993–1998 (wcześniej MG5 oznacza HM290/5LM60 — decyduje rocznik); dwuczęściowa aluminiowa obudowa z dzwonem, korki wewnętrzne 17 mm (imbus). W manualu 1999 nie ma sekcji NV3500 — dane z manuali 1996/1997.',
    faults: [diagSkrzynia],
    partTokens: [],
    sources: [W1, DRIVE_MANUALS, { label: 'Forum gmt400.com: utrzymanie NV3500 (doświadczenie użytkowników)', url: 'https://www.gmt400.com/threads/maintaining-a-nv3500.31766/page-2' }, CHARM],
    relatedSlugs: ['hm290-5lm60', 'nv4500'],
  },
  {
    slug: 'nv4500',
    name: 'NV4500',
    aka: 'New Venture 4500',
    rpo: 'MT8 / MW3',
    years: '1992–2000',
    kind: 'manual', kindLabel: 'Manual 5-biegowy z nadbiegiem (ciężki)',
    verdict: 'Ciężki manual do 2500/3500 i diesla: niska jedynka i nadbieg. Wymaga specjalnego płynu — zły olej niszczy synchronizatory.',
    ratios: [['1', '5,61'], ['2', '3,04'], ['3', '1,67'], ['4', '1,00'], ['5 (nadbieg)', '0,73'], ['Wsteczny (MW3 do ok. 1997)', '5,61 — źródło wtórne']],
    ratiosNote: 'Tabela pokazuje późniejszy wariant MW3. Wczesny MT8 (ok. 1992–1994): 6,34 / 3,44 / 1,71 / 1,00 / 0,73, wsteczny 6,34; późny MW3 wsteczny 5,61, od ok. 1997/1998 — 5,04. Manuale serwisowe GM przełożeń NV4500 nie podają (remont w osobnym Unit Repair Manual), więc przełożenia poza 1. biegiem MT8 6,34 z katalogu ilustracji GM są źródłem wtórnym do weryfikacji — szczegóły w sekcji źródeł poniżej.',
    fluid: 'GM 12346190 lub odpowiednik SAE 75W-90 GL-4 wg GM 1999 (sekcja skrzyni: Castrol Syntorq LT); pojemność 3,78 l (4 qt). Nie Synchromesh, nie ATF, nie GL-5.',
    recognition: 'Kody MT8 (katalogi do 1993) / MW3 (manuale 1996–1999) na naklejce RPO; żeliwna obudowa, pokrywy PTO po obu stronach, „L” na gałce i nadbieg; występuje w cięższych seriach i z dieslem, w 1500 rzadka opcja — nie zakładaj „1500 = NV3500” bez sprawdzenia.',
    faults: [diagSkrzynia],
    partTokens: ['15627134', '15638937', '15627135', '15960763', '15635260', '15635281', '15635334', '8640496', '15581915', '14094368', '15552866', '15613306', '15693390', '15635279', '15635195', '12542903'],
    sources: [W1, DRIVE_MANUALS, { label: 'Forum gmt400.com: płyn NV4500 (doświadczenie użytkowników)', url: 'https://www.gmt400.com/threads/94-to-96-nv4500-oil-out-of-the-shifter-hole-too-much-oil-wrong-oil-or-getting-to-hot-and-going-to-crap.55854/' }, CHARM],
    relatedSlugs: ['sm465', 'nv3500'],
  },
];

export const findGearboxCard = (slug: string) => GEARBOX_CARDS.find(c => c.slug === slug) ?? null;
export const gearboxCardHref = (card: GearboxCard) => `/skrzynie/${card.slug}`;

// ---------------------------------------------------------------------------
// Grafiki kart: wyłącznie istniejące zasoby repo o potwierdzonej licencji
// (topic-photos.ts / entry-media.ts, autor i licencja przy zdjęciu).
// Karta bez pasującej grafiki = kafelek typograficzny z ikoną (w szablonie),
// nigdy wymyślone zdjęcie ani grafika innego silnika/skrzyni.
// ---------------------------------------------------------------------------


const ENGINE_FIGURES: Record<string, MediaFigure> = {
  // 4.3 V6 (egzemplarz S-10 Blazer wg Commons — podpis mówi o tym wprost).
  '4-3-v6-tbi-lb4': ENGINE_43,
  '4-3-vortec-l35': ENGINE_43,
  // Komora V8 TBI C1500 1990 — tylko karty V8 TBI small-block.
  '5-0-v8-tbi-l03': TOPIC_PHOTOS.engine,
  '5-7-v8-tbi-l05': TOPIC_PHOTOS.engine,
  // Rysunek techniczny 6.2/6.5 diesel (domena publiczna).
  '6-2-diesel-lh6-ll4': ARMY_DRAWING,
  '6-5-diesel-l49': ARMY_DRAWING,
  '6-5-turbodiesel-l56-l65': ARMY_DRAWING,
  // Vortec benzyna i 7.4 TBI: brak licencjonowanego zdjęcia w repo — kafelek typograficzny.
};

const GEARBOX_FIGURES: Record<string, MediaFigure> = {
  '4l80-e': CUTAWAY_4L80,
  // K2500 6.5 TD z NV4500 wg opisu Commons — zdjęcie poglądowe auta z tą skrzynią.
  nv4500: K2500_TD,
  // Pozostałe skrzynie: brak licencjonowanego zdjęcia w repo — kafelek typograficzny.
};

export const engineFigure = (card: EngineCard): MediaFigure | null => ENGINE_FIGURES[card.slug] ?? null;
export const gearboxFigure = (card: GearboxCard): MediaFigure | null => GEARBOX_FIGURES[card.slug] ?? null;

/** Schematy z /schematy pasujące zakresem do karty (zakresy wg schematics.ts). */
export function engineSchematics(card: EngineCard): CardLink[] {
  const fuel: CardLink = { label: 'Schemat: układ paliwowy TBI / CSFI / SFI', href: '/schematy#fuel-system' };
  const fluids: CardLink = { label: 'Schemat: tabela płynów 1995 vs 1999', href: '/schematy#fluids-1995-1999' };
  if (card.fuel === 'diesel') {
    return card.slug === '6-5-turbodiesel-l56-l65'
      ? [fluids, { label: 'Schemat: punkty masy 1996 (też diesel)', href: '/schematy#ground-points' }]
      : [fluids];
  }
  if (card.feed.startsWith('TBI')) {
    return [
      fuel,
      { label: 'Schemat: zapłon HEI-EST vs Enhanced Ignition', href: '/schematy#ignition-hei-vortec', hint: 'zakres: 5.7 TBI 1995 i benzyna 1996 — sprawdź w manualu' },
      { label: 'Schemat: złącze ALDL 12-pin (OBD-I)', href: '/schematy#aldl-12-pin' },
    ];
  }
  const links: CardLink[] = [
    fuel,
    { label: 'Schemat: chłodzenie benzyna 1996–2000', href: '/schematy#vortec-cooling' },
    { label: 'Schemat: złącze OBD-II 16-pin', href: '/schematy#obd-ii-16-pin' },
  ];
  if (card.slug === '5-0-vortec-l30' || card.slug === '5-7-vortec-l31') {
    links.push({ label: 'Schemat: uszczelki kolektora Vortec 5.0/5.7', href: '/schematy#vortec-intake-gaskets' });
  }
  if (card.slug !== '4-3-vortec-l35') {
    links.push({ label: 'Schemat: zapłon HEI-EST vs Enhanced Ignition', href: '/schematy#ignition-hei-vortec', hint: 'zakres: benzyna 5.0/5.7/7.4 1996 — sprawdź w manualu' });
  }
  return links;
}

export function gearboxSchematics(card: GearboxCard): CardLink[] {
  const fluids: CardLink = { label: 'Schemat: tabela płynów 1995 vs 1999', href: '/schematy#fluids-1995-1999' };
  if (card.slug === '4l60-e') {
    return [
      { label: 'Schemat: wymiana ATF i filtra 4L60-E krok po kroku', href: '/schematy#4l60e-atf-filter' },
      fluids,
    ];
  }
  // Tabela płynów dotyczy lat 1995/1999 — tylko skrzynie z tych lat.
  return ['4l80-e', 'nv3500', 'nv4500'].includes(card.slug) ? [fluids] : [];
}
