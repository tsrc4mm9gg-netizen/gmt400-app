// Indeks przewodników decyzyjnych (drzewek) GMT400 — jedno źródło prawdy dla
// strony /poradniki, sekcji przewodników na stronie głównej, listy na /diagnoza
// i sitemapy. Tytuły, opisy i zakresy pochodzą z dotychczasowej listy na
// /diagnoza (zweryfikowane względem stron /poradniki/<slug>); dodanie nowego
// przewodnika = jeden wpis tutaj + strona w src/app/poradniki/<slug>/.

export type GuideCategoryId =
  | 'silnik-i-osprzet'
  | 'skrzynia-i-naped'
  | 'hamulce-kierownica-kola'
  | 'elektryka-i-elektronika'
  | 'nadwozie-i-wnetrze'
  | 'modyfikacje-czesci-zakupy';

export interface GuideCategory {
  id: GuideCategoryId;
  label: string;
  description: string;
}

export const GUIDE_CATEGORIES: GuideCategory[] = [
  { id: 'silnik-i-osprzet', label: 'Silnik i osprzęt', description: 'Zapłon, paliwo, chłodzenie, EGR i uszczelki — od objawu i pomiaru do przyczyny.' },
  { id: 'skrzynia-i-naped', label: 'Skrzynia i napęd', description: 'Automat 4L60-E, napęd 4x4 NVG 246 i tylny most z blokadą G80.' },
  { id: 'hamulce-kierownica-kola', label: 'Hamulce, kierownica i koła', description: 'Pedał hamulca i ABS, luz w kierownicy i zawieszeniu oraz dobór felg i opon.' },
  { id: 'elektryka-i-elektronika', label: 'Elektryka i elektronika', description: 'Rozruch i ładowanie, sterowniki, licznik, światła i wycieraczki.' },
  { id: 'nadwozie-i-wnetrze', label: 'Nadwozie i wnętrze', description: 'Drzwi, deska i tapicerka, ogrzewanie i klimatyzacja oraz korozja progów.' },
  { id: 'modyfikacje-czesci-zakupy', label: 'Modyfikacje, części i zakupy', description: 'Tuning i LS swap bez mitów, zamienność części, zakupy i triki właściciela.' },
];

export interface DecisionGuide {
  slug: string;
  /** Krótki tytuł karty (bez dopisku „drzewko decyzyjne”). */
  title: string;
  /** Pełny tytuł używany na liście /diagnoza. */
  treeTitle: string;
  description: string;
  /** Zakres: silniki/roczniki albo kluczowe podzespoły (odznaka na karcie). */
  scope: string;
  /** Etykieta odznaki zakresu na /diagnoza (dostępność). */
  badgeLabel: string;
  category: GuideCategoryId;
  /** Dodatkowe hasła do wyszukiwarki indeksu (objawy, kody, synonimy). */
  keywords: string;
  /** Wyróżniony na stronie głównej (najczęstsze problemy właścicieli). */
  featured?: boolean;
}

export const DECISION_GUIDES: DecisionGuide[] = [
  {
    slug: 'skrzynia-4l60e', title: 'Skrzynia 4L60-E', treeTitle: 'Skrzynia 4L60-E — drzewko decyzyjne',
    description: 'Ślizganie, P1870 i poślizg TCC, tylko trzeci bieg, twarde zmiany, płyn i filtr. Ciśnienie liniowe, solenoidy A/B/PC/TCC, miska, różnice 4L80-E.',
    scope: 'M30 · L35/L30/L31', badgeLabel: 'Zakres przewodnika Skrzynia 4L60-E', category: 'skrzynia-i-naped', keywords: 'automat bieg ślizga szarpie tcc solenoid atf limp mode', featured: true,
  },
  {
    slug: 'zaplon', title: 'Zapłon Vortec 5.7 L31', treeTitle: 'Zapłon Vortec 5.7 L31 — drzewko decyzyjne',
    description: 'Nie odpala, wypadanie zapłonów P0300–P0308, gaśnięcie po nagrzaniu, P1345 i cam retard. Testy iskry, kopułka, cewka, ICM, CKP/CMP.',
    scope: 'L31 · 1996–2000', badgeLabel: 'Zakres przewodnika Zapłon', category: 'silnik-i-osprzet', keywords: 'iskra świece kopułka palec cewka misfire p0300 nie odpala', featured: true,
  },
  {
    slug: 'uszczelki-kolektora', title: 'Uszczelki kolektora Vortec', treeTitle: 'Uszczelki kolektora Vortec — drzewko decyzyjne',
    description: 'Ubytek płynu, wyciek w narożnikach kolektora, płyn w oleju, misfire, przegrzewanie. Test ciśnieniowy, block test, DEX-COOL, momenty 3→12→15 N·m.',
    scope: 'L30/L31 · 1996–2000', badgeLabel: 'Zakres przewodnika Uszczelki kolektora', category: 'silnik-i-osprzet', keywords: 'kolektor dolotowy wyciek płynu chłodzącego dexcool',
  },
  {
    slug: 'chlodzenie', title: 'Chłodzenie i przegrzewanie', treeTitle: 'Chłodzenie i przegrzewanie — drzewko decyzyjne',
    description: 'Przegrzewanie w korku i w trasie, brak ogrzewania, ubytek płynu, P0128. Test ciśnieniowy, termostat 87–97 °C, sprzęgło wentylatora, pompa, chłodnica, korek 103 kPa, DEX-COOL.',
    scope: 'L30/L31/L29 · 1996–2000', badgeLabel: 'Zakres przewodnika Chłodzenie', category: 'silnik-i-osprzet', keywords: 'termostat pompa wody chłodnica temperatura gotuje', featured: true,
  },
  {
    slug: 'paliwo-csfi', title: 'Paliwo CSFI Vortec', treeTitle: 'Paliwo CSFI Vortec — drzewko decyzyjne',
    description: 'Trudny rozruch, misfire, gaśnięcie, kody P0171/P0174 i P0300. Ciśnienie paliwa 60–66 psi, pompa, regulator, filtr, przekaźnik, poppety i konwersja MFI.',
    scope: 'L35/L30/L31 · 1996–2000', badgeLabel: 'Zakres przewodnika Paliwo CSFI', category: 'silnik-i-osprzet', keywords: 'pompa paliwa ciśnienie wtrysk spider poppet p0171', featured: true,
  },
  {
    slug: 'egr', title: 'EGR Vortec', treeTitle: 'EGR Vortec — drzewko decyzyjne',
    description: 'Kody P0401/P0404/P1404, nierówny bieg jałowy, gaśnięcie, stukanie. Test zaworu liniowego skanerem, czyszczenie kanałów, wymiana 10→25 N·m, delete uczciwie.',
    scope: 'L30/L31/L29 · 1996–2000', badgeLabel: 'Zakres przewodnika EGR', category: 'silnik-i-osprzet', keywords: 'zawór egr p0401 spaliny emisje',
  },
  {
    slug: 'rozruch-ladowanie', title: 'Rozruch i ładowanie', treeTitle: 'Rozruch i ładowanie — drzewko decyzyjne',
    description: 'Nie kręci, klika i kręci wolno, akumulator pada na postoju, kontrolka ładowania. Test akumulatora, spadki napięcia 0,5 V, ładowanie 13–16 V, pobór RC/4, masy.',
    scope: 'L35/L30/L31/L29 · 1996–2000', badgeLabel: 'Zakres przewodnika Rozruch i ładowanie', category: 'elektryka-i-elektronika', keywords: 'akumulator rozrusznik alternator nie kręci klika masa', featured: true,
  },
  {
    slug: 'hamulce-abs', title: 'Hamulce i ABS', treeTitle: 'Hamulce i ABS — drzewko decyzyjne',
    description: 'Miękki pedał, opadanie pedału, kontrolki BRAKE/ABS, ściąganie, postojowy. Skok pedału 80/110 mm, odpowietrzanie i ABS bleed, kody C0xxx, DOT 3.',
    scope: 'ABS 4WAL · JB/JD', badgeLabel: 'Zakres przewodnika Hamulce i ABS', category: 'hamulce-kierownica-kola', keywords: 'pedał miękki hamulcowy odpowietrzanie pompa hamulcowa bębny', featured: true,
  },
  {
    slug: 'naped-4x4', title: 'Napęd 4x4 NVG 246', treeTitle: 'Napęd 4x4 NVG 246 — drzewko decyzyjne',
    description: 'Brak napędu na przód, przyciski migają, SERVICE 4WD, AUTO nie koryguje poślizgu. Kody C03xx, enkoder, siłownik mostu, płyn AutoTrak II.',
    scope: 'NVG 246 · NP8 · AUTO', badgeLabel: 'Zakres przewodnika Napęd 4x4', category: 'skrzynia-i-naped', keywords: 'reduktor 4wd autotrac enkoder service 4wd',
  },
  {
    slug: 'tylny-most', title: 'Tylny most i G80 Gov-Loc', treeTitle: 'Tylny most i G80 Gov-Loc — drzewko decyzyjne',
    description: 'Jedno koło się kręci, wycie z tyłu, wyciek, jaki mam most i przełożenie. G80 bez friction modifier, swap 14-bolt SF, hałasy drive/float/coast.',
    scope: '10-bolt · 14-bolt · G80', badgeLabel: 'Zakres przewodnika Tylny most i G80', category: 'skrzynia-i-naped', keywords: 'most dyferencjał przełożenie blokada wycie olej',
  },
  {
    slug: 'konwersja-mpfi', title: 'Konwersja CSFI→MPFI', treeTitle: 'Konwersja CSFI→MPFI — drzewko decyzyjne',
    description: 'Czy poppety są winne, który zestaw wybrać i jak go zamontować. Pomiary, TSB 00-06-04-003B, momenty 5→10 N·m, rozruch i skan po montażu.',
    scope: 'L35/L30/L31 · 1996–2000', badgeLabel: 'Zakres przewodnika Konwersja CSFI MPFI', category: 'silnik-i-osprzet', keywords: 'mpfi mfi spider wtryskiwacze poppety',
  },
  {
    slug: 'wnetrze', title: 'Wnętrze', treeTitle: 'Wnętrze — drzewko decyzyjne',
    description: 'Pęknięta deska, kolor ze SPID, fotele, panele, podsufitka, dywan. Nakładka czy LMC 39-2442/39-2443, SIR, momenty 55 N·m.',
    scope: 'Deska · SPID · SIR', badgeLabel: 'Zakres przewodnika Wnętrze', category: 'nadwozie-i-wnetrze', keywords: 'deska rozdzielcza tapicerka fotele podsufitka dywan kolor',
  },
  {
    slug: 'drzwi', title: 'Opadające drzwi', treeTitle: 'Opadające drzwi — drzewko decyzyjne',
    description: 'Drzwi opadają, grzechoczą, nie trzymają pozycji. Sworznie i tuleje, rolka i sprężyna, zamek i striker, zawiasy spawane, szczeliny z manuala.',
    scope: 'Zawiasy · striker · zamek', badgeLabel: 'Zakres przewodnika Opadające drzwi', category: 'nadwozie-i-wnetrze', keywords: 'zawias sworzeń tuleja zamek klamka opadają',
  },
  {
    slug: 'zamiennosc', title: 'Zamienność części', treeTitle: 'Zamienność części — drzewko decyzyjne',
    description: 'Czy część z innego rocznika/modelu pasuje? VIN i SPID/RPO, numer OE, epoki TBI/1995/Vortec, werdykt: pasuje, z przeróbką, nie pasuje, zweryfikuj numer.',
    scope: '1988–2000 · VIN/RPO', badgeLabel: 'Zakres przewodnika Zamienność części', category: 'modyfikacje-czesci-zakupy', keywords: 'pasuje rocznik dawca numer oe rpo vin',
  },
  {
    slug: 'gdzie-kupic', title: 'Gdzie kupić części', treeTitle: 'Gdzie kupić części — drzewko decyzyjne',
    description: 'Numer OE, VIN/RPO, sklepy PL/EU/USA, status RockAuto, cło/VAT ogólnie, zwroty i czerwone flagi sprzedawcy.',
    scope: 'PL · EU · USA', badgeLabel: 'Zakres przewodnika Gdzie kupić części', category: 'modyfikacje-czesci-zakupy', keywords: 'sklep rockauto zakup cło vat import części',
  },
  {
    slug: 'hvac', title: 'HVAC', treeTitle: 'HVAC — drzewko decyzyjne',
    description: 'Klika pod deską, powietrze tylko na szybę, nie grzeje, nie chłodzi, dmuchawa tylko na HI. Siłowniki klap, nagrzewnica, parownik, rezystor, tylny układ C69.',
    scope: 'Siłowniki · nagrzewnica · parownik', badgeLabel: 'Zakres przewodnika HVAC', category: 'nadwozie-i-wnetrze', keywords: 'klimatyzacja ogrzewanie dmuchawa klapy nagrzewnica klima',
  },
  {
    slug: 'swiatla-4hi', title: 'Światła 4-Hi', treeTitle: 'Światła 4-Hi — drzewko decyzyjne',
    description: 'Mijania razem z drogowymi: jeden przekaźnik albo pełna wiązka. Obwody 11/12, masy G112/G113, HB3/HB4, DRL, homologacja w Polsce.',
    scope: '9005/9006 · przekaźnik', badgeLabel: 'Zakres przewodnika Światła 4-Hi', category: 'elektryka-i-elektronika', keywords: 'reflektory mijania drogowe przekaźnik żarówki',
  },
  {
    slug: 'kierownica-zawieszenie', title: 'Kierownica i zawieszenie', treeTitle: 'Kierownica i zawieszenie — drzewko decyzyjne',
    description: 'Luz na kierownicy, auto pływa, ściąga, stuka, zjada opony. Test dry park, pitman/idler, drążki, sworznie, rag joint, geometria i momenty z manuala.',
    scope: '1988–2000 · dry park', badgeLabel: 'Zakres przewodnika Kierownica i zawieszenie', category: 'hamulce-kierownica-kola', keywords: 'luz pitman idler drążki sworznie geometria pływa',
  },
  {
    slug: 'pcm-0411', title: 'Swap PCM 0411', treeTitle: 'Swap PCM 0411 — drzewko decyzyjne',
    description: 'PCM 12200411 zamiast Black Box 1996–2000: czy warto, własna tabela pinów z manuali GM, kalibracja, Passlock i CKP learn P1336.',
    scope: '12200411 · 1996–2000', badgeLabel: 'Zakres przewodnika Swap PCM 0411', category: 'elektryka-i-elektronika', keywords: 'pcm sterownik black box pinout kalibracja passlock',
  },
  {
    slug: 'wycieraczki', title: 'Wycieraczki', treeTitle: 'Wycieraczki — drzewko decyzyjne',
    description: 'Parkują gdzie popadnie, nie wyłączają się, brak trybu przerywanego i spryskiwacza. Zimne luty płytki pulse board: przelutowanie zamiast wymiany, pomiary pinów, warianty 1988–1990 i 1991+.',
    scope: 'Pulse board · zimne luty', badgeLabel: 'Zakres przewodnika Wycieraczki', category: 'elektryka-i-elektronika', keywords: 'pulse board spryskiwacz parkowanie przerywany',
  },
  {
    slug: 'przewody-chlodnicy-oleju', title: 'Przewody chłodnicy oleju', treeTitle: 'Przewody chłodnicy oleju — drzewko decyzyjne',
    description: 'Plama pod przodem, wycieki na zagniotach, plastikowe klipsy szybkozłączy, nagła utrata ciśnienia. Przewody fabryczne, AN/PTFE albo delete z konsekwencjami przy holowaniu.',
    scope: 'Zagnioty · klipsy · AN/PTFE · delete', badgeLabel: 'Zakres przewodnika przewodów chłodnicy oleju', category: 'silnik-i-osprzet', keywords: 'wyciek oleju przewody zagniot klips ciśnienie oleju',
  },
  {
    slug: 'drac-vssb', title: 'DRAC/VSSB i kalkulator DIP', treeTitle: 'DRAC/VSSB — drzewko decyzyjne i kalkulator DIP',
    description: 'Licznik kłamie po zmianie opon lub mostu. Kalkulator DIP 1992–1995, licznik 88–91, PCM 96+, test czujnika VSS i korekta GPS.',
    scope: 'Kalkulator DIP · VSS · GPS', badgeLabel: 'Zakres przewodnika DRAC VSSB', category: 'elektryka-i-elektronika', keywords: 'prędkościomierz licznik kalibracja opony vss dip',
  },
  {
    slug: 'korozja-progow', title: 'Korozja progów', treeTitle: 'Korozja progów — drzewko decyzyjne',
    description: 'Bąble pod lakierem, miękki próg i narożnik kabiny, woda w kabinie, ocena przed zakupem. Panele Sherman/OER, spawanie, wosk do profili, drożne dreny.',
    scope: 'Progi · narożniki · zima', badgeLabel: 'Zakres przewodnika Korozja progów', category: 'nadwozie-i-wnetrze', keywords: 'rdza progi narożniki kabiny spawanie zabezpieczenie',
  },
  {
    slug: 'felgi-opony', title: 'Felgi i opony', treeTitle: 'Felgi i opony — drzewko decyzyjne',
    description: 'Rozmiar fabryczny ze SPID, ET i backspacing, 285 bez lifta, ocieranie przy skręcie. Moment kół 170 N·m, ciśnienia, rotacja.',
    scope: '6×139,7 · M14×1,5', badgeLabel: 'Zakres przewodnika Felgi i opony', category: 'hamulce-kierownica-kola', keywords: 'koła rozmiar et backspacing 285 ciśnienie rotacja',
  },
  {
    slug: 'tuning', title: 'Tuning', treeTitle: 'Tuning — drzewko decyzyjne',
    description: 'Vortec i TBI bez mitów: PCM tune Black Box vs 0411, wałek i limit wzniosu głowic, headers, dolot, głowice, kompresor/turbo, chip-boxy i przepisy PL.',
    scope: 'L31 · L05 · 0411', badgeLabel: 'Zakres przewodnika Tuning', category: 'modyfikacje-czesci-zakupy', keywords: 'moc wałek headers dolot turbo kompresor chip',
  },
  {
    slug: 'ls-swap', title: 'LS swap', treeTitle: 'LS swap — drzewko decyzyjne',
    description: 'Dawca 4.8/5.3/6.0, skrzynia, mocowania, wiązka i PCM, paliwo 58 psi, zegary. Koszty USD/PLN i formalności w Polsce.',
    scope: '5.3 · 6.0 · 4L60-E/4L80-E', badgeLabel: 'Zakres przewodnika LS swap', category: 'modyfikacje-czesci-zakupy', keywords: 'ls 5.3 6.0 dawca mocowania wiązka koszty',
  },
  {
    slug: 'tips-tricks', title: 'Tips & tricks', treeTitle: 'Tips & tricks — drzewko decyzyjne',
    description: 'Ukryte funkcje kabiny, tanie naprawy najpierw (masy, klemy, ICM, ECM-B), zestaw do wożenia, zima w Polsce i PassLock relearn bez obchodzenia zabezpieczenia.',
    scope: 'DOME OVERRIDE · ICM · PassLock', badgeLabel: 'Zakres przewodnika Tips & tricks', category: 'modyfikacje-czesci-zakupy', keywords: 'triki ukryte funkcje zima zestaw passlock relearn',
  },
];

export const guideHref = (guide: DecisionGuide) => `/poradniki/${guide.slug}`;

export const featuredGuides = DECISION_GUIDES.filter(guide => guide.featured);

export function guidesInCategory(category: GuideCategoryId): DecisionGuide[] {
  return DECISION_GUIDES.filter(guide => guide.category === category);
}

const normalize = (text: string) =>
  text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ł/g, 'l');

/** Wyszukiwanie w indeksie: każde słowo zapytania musi wystąpić w tytule, opisie, zakresie lub hasłach. */
export function searchGuides(query: string, category: GuideCategoryId | 'wszystkie' = 'wszystkie'): DecisionGuide[] {
  const words = normalize(query.trim()).split(/\s+/).filter(Boolean);
  return DECISION_GUIDES.filter(guide => {
    if (category !== 'wszystkie' && guide.category !== category) return false;
    if (!words.length) return true;
    const haystack = normalize(`${guide.title} ${guide.treeTitle} ${guide.description} ${guide.scope} ${guide.keywords}`);
    return words.every(word => haystack.includes(word));
  });
}
