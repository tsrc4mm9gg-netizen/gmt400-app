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
  { id: 'silnik-i-osprzet', label: 'Silnik i osprzęt', description: 'Zapłon, paliwo CSFI i TBI, LPG, chłodzenie, EGR, EVAP, diesel 6.5 i uszczelki — od objawu i pomiaru do przyczyny.' },
  { id: 'skrzynia-i-naped', label: 'Skrzynia i napęd', description: 'Skrzynie 700R4/4L60-E/4L80-E i manuale, napęd 4x4 NP241/NP243 i NVG 246 oraz tylny most z blokadą G80.' },
  { id: 'hamulce-kierownica-kola', label: 'Hamulce, kierownica i koła', description: 'Pedał hamulca i ABS, luz w kierownicy, zawieszenie i geometria oraz dobór felg i opon.' },
  { id: 'elektryka-i-elektronika', label: 'Elektryka i elektronika', description: 'Rozruch i ładowanie, masy, Passlock i piloty, skaner, sterowniki, licznik, światła, wycieraczki, tempomat oraz szyby i zamki.' },
  { id: 'nadwozie-i-wnetrze', label: 'Nadwozie i wnętrze', description: 'Drzwi, deska i tapicerka, ogrzewanie i klimatyzacja oraz korozja progów, ramy i przewodów.' },
  { id: 'modyfikacje-czesci-zakupy', label: 'Modyfikacje, części i zakupy', description: 'Tuning i LS swap bez mitów, zamienność części, zakup w Polsce, historia i wersje oraz triki właściciela.' },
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
  // Nowe przewodniki z nocy 25.12.2026 — wpisy dodane przy integracji;
  // /diagnoza, /poradniki, strona główna i sitemap biorą je wyłącznie stąd.
  {
    slug: 'tbi', title: 'TBI 1988–1995', treeTitle: 'TBI 1988–1995 — drzewko decyzyjne',
    description: 'Wtrysk jednopunktowy LB4/L03/L05/L19: nie odpala, wysoki jałowy, ciśnienie paliwa 9–13 psi, kody ALDL, zapłon EST i czujniki IAC/TPS/MAP/CTS.',
    scope: '9–13 psi · ALDL · EST', badgeLabel: 'Zakres przewodnika TBI', category: 'silnik-i-osprzet', keywords: 'tbi jednopunktowy lb4 l03 l05 l19 aldl est iac tps map cts wysoki jałowy',
  },
  {
    slug: 'elektryka-masy', title: 'Elektryka i masy', treeTitle: 'Elektryka i masy — drzewko decyzyjne',
    description: 'Masy silnik–rama–kabina, spadki napięcia, szalone wskazówki i licznik, pobór spoczynkowy oraz fusible links.',
    scope: '≤0,2 V · licznik · 50 mA', badgeLabel: 'Zakres przewodnika Elektryka i masy', category: 'elektryka-i-elektronika', keywords: 'masa masy ground spadek napięcia wskazówki licznik cluster pobór spoczynkowy fusible',
  },
  {
    slug: 'passlock-rke-bcm', title: 'Passlock + RKE/BCM', treeTitle: 'Passlock + RKE/BCM — drzewko decyzyjne',
    description: 'SECURITY, start-and-stall, relearn 3 × 10, P1626 i B3031, cylinder stacyjki, moduł EVO/Passlock i programowanie pilotów AU0. Bez obchodzenia zabezpieczenia.',
    scope: 'SECURITY · P1626 · AU0', badgeLabel: 'Zakres przewodnika Passlock RKE BCM', category: 'elektryka-i-elektronika', keywords: 'passlock security relearn pilot rke bcm au0 p1626 b3031 stacyjka',
  },
  {
    slug: 'p1345-cmp-retard', title: 'P1345 / CMP retard', treeTitle: 'P1345 / CMP retard — drzewko decyzyjne',
    description: 'Korelacja CKP/CMP w Vortec: pomiar i regulacja retard skanerem (0° ± 2° przy 1000 obr/min), montaż rozdzielacza na znaki i TDC, koło o 180°, czujniki CMP/CKP.',
    scope: 'P1345 · CMP retard · rozdzielacz', badgeLabel: 'Zakres przewodnika P1345', category: 'silnik-i-osprzet', keywords: 'p1345 cmp retard korelacja ckp rozdzielacz tdc cam retard',
  },
  {
    slug: 'naped-4x4-np241-np243', title: 'Napęd 4x4 NP241/NP243', treeTitle: 'Napęd 4x4 NP241/NP243 — drzewko decyzyjne',
    description: 'Przed NVG 246: dźwignia NP241 i przyciski NP243 bez AUTO. Thermal actuator zimą, enkoder i TCCM, kody DTC 1–4, cięgno, Dexron III, porównanie reduktorów.',
    scope: 'NP2 · NP1 · bez AUTO', badgeLabel: 'Zakres przewodnika Napęd 4x4 NP241 i NP243', category: 'skrzynia-i-naped', keywords: 'np241 np243 reduktor thermal actuator enkoder tccm dźwignia 4wd',
  },
  {
    slug: 'skrzynie-swapy', title: 'Skrzynie i swapy', treeTitle: 'Skrzynie i swapy — drzewko decyzyjne',
    description: '700R4 i linka TV (geometria, regulacja, test 2-1), swap 4L60-E na 4L80-E (belka, wał 32-spline, ISS, kalibracja) oraz konwersja na manual NV3500/NV4500.',
    scope: '700R4 · 4L80-E · NV4500', badgeLabel: 'Zakres przewodnika Skrzynie i swapy', category: 'skrzynia-i-naped', keywords: '700r4 tv cable 4l80-e swap manual nv3500 nv4500 skrzynia',
  },
  {
    slug: 'zawieszenie-geometria', title: 'Zawieszenie i geometria', treeTitle: 'Zawieszenie i geometria — drzewko decyzyjne',
    description: 'Torsion crank, lift IFS z diff drop, lowering 2WD/4x4, SAS, rebuild IFS i geometria caster/camber/toe z manuala GM.',
    scope: 'Crank · lift · SAS', badgeLabel: 'Zakres przewodnika Zawieszenie i geometria', category: 'hamulce-kierownica-kola', keywords: 'zawieszenie geometria crank lift ifs lowering sas caster camber toe drążki skrętne',
  },
  {
    slug: 'diesel-65', title: 'Diesel 6.5', treeTitle: 'Diesel 6.5 — drzewko decyzyjne',
    description: 'PMD/FSD i relokacja, lift pump i OPS, świece żarowe, DB2 vs DS4, chłodzenie 1997+ i wastegate.',
    scope: 'PMD · lift pump · świece 60G', badgeLabel: 'Zakres przewodnika Diesel 6.5', category: 'silnik-i-osprzet', keywords: 'diesel 6.5 pmd fsd lift pump świece żarowe db2 ds4 wastegate',
  },
  {
    slug: 'evap-wydech', title: 'EVAP i wydech', treeTitle: 'EVAP i wydech — drzewko decyzyjne',
    description: 'P0440–P0446 i test szczelności, P0420 i katalizator, sondy O2 Bank/Sensor, urwane śruby kolektora.',
    scope: 'P0440 · P0420 · sondy', badgeLabel: 'Zakres przewodnika EVAP i wydech', category: 'silnik-i-osprzet', keywords: 'evap wydech p0440 p0446 p0420 katalizator sonda o2 kolektor śruby',
  },
  {
    slug: 'zakup-w-polsce', title: 'Zakup GMT400 w Polsce', treeTitle: 'Zakup GMT400 w Polsce — drzewko decyzyjne',
    description: 'Polska, UE, USA czy projekt: budżet całkowity, Historia Pojazdu, oględziny korozji i mechaniki, umowa oraz formalności ogólnie — PCC-3, rejestracja, OC, akcyza.',
    scope: 'PCC · rejestracja · akcyza', badgeLabel: 'Zakres przewodnika zakupu GMT400 w Polsce', category: 'modyfikacje-czesci-zakupy', keywords: 'zakup kupić import pcc rejestracja akcyza oględziny budżet historia pojazdu',
  },
  {
    slug: 'skaner-diagnostyczny', title: 'Skaner diagnostyczny', treeTitle: 'Skaner diagnostyczny — drzewko decyzyjne',
    description: 'ALDL do 1995, OBD-II J1850 VPW od 1996: dongle, skaner ręczny, warsztatowy i Tech 2, enhanced ABS/SRS/skrzynia, cam retard i CASE relearn.',
    scope: 'ALDL · J1850 VPW · Tech 2', badgeLabel: 'Zakres przewodnika skanera diagnostycznego', category: 'elektryka-i-elektronika', keywords: 'skaner obd2 aldl j1850 vpw tech 2 dongle enhanced abs srs case relearn',
  },
  {
    slug: 'historia-wersje-konwersje', title: 'Historia, wersje i konwersje', treeTitle: 'Historia, wersje i konwersje — drzewko decyzyjne',
    description: 'Oś czasu 1988–2000, grille 1994+, deska 1995+, Escalade/Denali, tempomat, holowanie i most 14-bolt.',
    scope: 'grille · deska · 14-bolt', badgeLabel: 'Zakres przewodnika Historia, wersje i konwersje', category: 'modyfikacje-czesci-zakupy', keywords: 'historia wersje grille deska escalade denali tempomat holowanie 14-bolt roczniki',
  },
  {
    slug: 'tempomat', title: 'Tempomat (cruise control)', treeTitle: 'Tempomat (cruise control) — drzewko decyzyjne',
    description: 'Nie włącza się, wypada, nie trzyma prędkości, brak RESUME, nie rozłącza hamulcem. Manetka i przewody, włącznik stopu o dwóch kontaktach, moduł stepper i linka, diesel 6.5 przez PCM, kody P0567/P0568/P0571.',
    scope: 'K34 · stepper · 4000 PPM', badgeLabel: 'Zakres przewodnika Tempomat', category: 'elektryka-i-elektronika', keywords: 'tempomat cruise control k34 manetka stalk włącznik stopu brake switch stepper linka vss p0567 p0568 p0571 resume set coast',
  },
  {
    slug: 'szyby-elektryczne-zamki', title: 'Szyby elektryczne i zamki', treeTitle: 'Szyby elektryczne i zamki — drzewko decyzyjne',
    description: 'Martwa lub wolna szyba, centralny zamek, master switch i lockout, breakery 30 A, wiązka przelotu drzwi, pomiary napięć pod obciążeniem, regulator na nitach i siłowniki.',
    scope: 'Master szeregowo · 30 A', badgeLabel: 'Zakres przewodnika Szyby elektryczne i zamki', category: 'elektryka-i-elektronika', keywords: 'szyby elektryczne power windows zamki centralny zamek silniczek regulator master switch lockout siłownik wiązka drzwi wolna szyba',
  },
  {
    slug: 'sruby-kolektora-wydechowego', title: 'Urwane śruby kolektora wydechowego', treeTitle: 'Urwane śruby kolektora wydechowego — drzewko decyzyjne',
    description: 'Tykanie na zimno, demontaż bez urywania, ekstrakcja kikuta: szczypce, spawanie nakrętki, lewe wiertła, gwint 3/8-16, uszczelki i momenty Vortec/TBI/7.4 z manuali GM.',
    scope: 'Vortec 15→30 N·m · 3/8-16', badgeLabel: 'Zakres przewodnika śrub kolektora wydechowego', category: 'silnik-i-osprzet', keywords: 'kolektor wydechowy urwana śruba tykanie kikut spawanie nakrętki lewe wiertła gwint uszczelka moment vortec tbi 7.4',
  },
  {
    slug: 'holowanie-14-bolt', title: 'Holowanie i tylny most 14-bolt', treeTitle: 'Holowanie i tylny most 14-bolt — drzewko decyzyjne',
    description: 'Ile wolno holować: masy, GCWR, RPO VR4/Z82/KC4/KNP, hak i elektryka 7/13-pin, hamulec najazdowy, przygotowanie auta, 14-bolt SF 9,5 i FF 10,5, swap z 10-bolt, przepisy PL.',
    scope: 'VR4 · SF 9,5" · FF 10,5"', badgeLabel: 'Zakres przewodnika holowania i 14-bolt', category: 'skrzynia-i-naped', keywords: 'holowanie przyczepa hak gcwr vr4 z82 kc4 knp 14-bolt semi-float full-float swap nacisk na hak kemping laweta b+e kod 96',
  },
  {
    slug: 'klimatyzacja-r12-r134a', title: 'Klimatyzacja retrofit R12→R134a', treeTitle: 'Klimatyzacja retrofit R12→R134a — drzewko decyzyjne',
    description: 'Konwersja czynnika 1988–1993: rozpoznanie po etykiecie i portach, odzysk tylko przez uprawniony serwis, olej ester/PAG, akumulator, rurka rozprężna, oringi HNBR, próżnia, napełnienie wagą 80–90% masy R12, black death i słabe chłodzenie po konwersji.',
    scope: 'R12 · R134a · CCOT', badgeLabel: 'Zakres przewodnika klimatyzacji retrofit R12 R134a', category: 'nadwozie-i-wnetrze', keywords: 'klimatyzacja klima r12 r134a retrofit konwersja czynnik freon olej ester pag akumulator orifice tube hnbr proznia black death sprezarka r4',
  },
  {
    slug: 'konwersje-grille-deska', title: 'Konwersje grille i deski', treeTitle: 'Konwersje grille i deski — drzewko decyzyjne',
    description: 'Praktyczna zamienność: grille sealed beam/composite 1994+, Chevy↔GMC, core support i filler, deska 1988–1994 kontra 1995–1998, zegary, wiązka, HVAC, SIR, VIN, front clip Escalade/Denali.',
    scope: 'grille 94+ · deska 95+ · clip', badgeLabel: 'Zakres przewodnika konwersji grille i deski', category: 'modyfikacje-czesci-zakupy', keywords: 'konwersja grille deska sealed beam composite core support filler chevy gmc escalade denali front clip vin airbag swap przodu kokpit',
  },
  {
    slug: 'przekladnia-kierownicza', title: 'Przekładnia i wspomaganie', treeTitle: 'Przekładnia i wspomaganie — drzewko decyzyjne',
    description: 'Ciężki skręt, wycie pompy, wyciek i piana, ściąganie. Poziom i płyn GM 9985010, test ciśnienia 1350–1450 psi, odpowietrzanie 68 kPa, EVO, hydroboost, regulacja przekładni Saginaw na stole.',
    scope: '9985010 · EVO · hydroboost', badgeLabel: 'Zakres przewodnika Przekładnia i wspomaganie', category: 'hamulce-kierownica-kola', keywords: 'przekładnia wspomaganie pompa wyje ciężko kierownica płyn 9985010 ravenol psf-y evo hydroboost wyciek piana odpowietrzanie steering gear',
  },
  {
    slug: 'zbiornik-pompa-paliwa', title: 'Zbiornik i pompa paliwa', treeTitle: 'Zbiornik i pompa paliwa — drzewko decyzyjne',
    description: 'Moduł pompy i sender, wskazówka poziomu i P0461–P0463, wycieki przy baku, wlew i przewody, pasy 13 N·m, opuszczanie baku albo paka, czyszczenie zbiornika.',
    scope: 'P0461 · moduł · bak 98–166,6 l', badgeLabel: 'Zakres przewodnika Zbiornik i pompa paliwa', category: 'silnik-i-osprzet', keywords: 'zbiornik bak pompa paliwa modul sender wskazowka poziomu p0461 p0462 p0463 wlew pasy sitko strainer opuszczanie baku paka',
  },
  {
    slug: 'skrzynia-4l80e', title: 'Skrzynia 4L80-E', treeTitle: 'Skrzynia 4L80-E — drzewko decyzyjne',
    description: 'Cięższy automat MT1: identyfikacja kontra 4L60-E, DEXRON-III 7,3 l z miski, tylko 2. bieg w trybie awaryjnym, solenoidy, TCC i kody P07xx/P18xx z manuala GM 1999.',
    scope: 'MT1 · 2500/3500', badgeLabel: 'Zakres przewodnika Skrzynia 4L80-E', category: 'skrzynia-i-naped', keywords: '4l80e 4l80-e mt1 automat diesel 7.4 tcc solenoid atf tylko drugi bieg',
  },
  {
    slug: 'generacje-elektryki', title: 'Generacje elektryki 1988–2000', treeTitle: 'Generacje elektryki GMT400 — drzewko decyzyjne',
    description: '1988–1994 kontra przejściowy 1995 kontra 1996–2000: ALDL, pin 9, OBD-II VPW, deska 1995, TBI kontra Vortec, poduszki, Passlock i pułapki zamienności części.',
    scope: '1988–1994 · 1995 · 1996–2000', badgeLabel: 'Zakres przewodnika Generacje elektryki', category: 'elektryka-i-elektronika', keywords: 'rocznik 1995 przejściowy aldl obd2 deska tbi vortec generacje elektryka zamienność',
  },
  {
    slug: 'korozja-ramy-przewodow', title: 'Korozja ramy i przewodów', treeTitle: 'Korozja ramy, kabiny i przewodów — przewodnik warsztatowy',
    description: 'Praktyka warsztatowa: rama nad mostem, wieszaki resorów, mocowania kabiny, gniazda drążków skrętnych, progi, narożniki, core support oraz przewody hamulcowe i paliwowe wzdłuż lewej podłużnicy. Tabela oględzin i zasady konserwacji.',
    scope: 'Rama · kabina · przewody', badgeLabel: 'Zakres przewodnika korozji ramy i przewodów', category: 'nadwozie-i-wnetrze', keywords: 'korozja rdza rama progi narożniki cab corners core support przewody hamulcowe paliwowe konserwacja wosk baranek oględziny',
  },
  {
    slug: 'lpg-tbi-vortec', title: 'LPG: TBI vs Vortec', treeTitle: 'LPG w GMT400: TBI vs Vortec — przewodnik warsztatowy',
    description: 'Praktyka warsztatowa: architektura TBI 1988–1995 kontra Vortec CSFI/MPFI 1996–2000, zapłon, korekty STFT/LTFT, P0171/P0174/P0300, pompa paliwa i diagnostyka najpierw na benzynie. Bez marek instalacji.',
    scope: 'TBI · Vortec · LPG', badgeLabel: 'Zakres przewodnika LPG TBI Vortec', category: 'silnik-i-osprzet', keywords: 'lpg gaz instalacja gazowa tbi vortec csfi mpfi stft ltft p0171 p0174 p0300 zapłon pompa paliwa reduktor sekwencja mikser',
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
