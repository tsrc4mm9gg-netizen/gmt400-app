import type { GuideGraphic, GuideNode, GuidePart, GuideTool, GuideValue } from './guide-tree';

/**
 * Przewodnik Światła 4-Hi + wiązka przekaźnikowa GMT400 — drzewko decyzyjne.
 * Treść własnymi słowami. Obwody, żarówki, masy i ustawianie z manuala
 * GM 1999 C/K Truck tom 4 (Lighting Systems): Bulb Usage s. 8-45–8-46,
 * schematy Cell 100/101/102 s. 8-48–8-54, Headlight System Check s. 8-133,
 * wymiana żarówek s. 8-182–8-184, ustawianie s. 8-185–8-187,
 * opis obwodu s. 8-215–8-218.
 * Wariant prosty (jeden przekaźnik) wg wątku forum gmt400.com
 * „4 Hi Headlight Mod” — streszczony własnymi słowami, bez kopiowania
 * tekstu i zdjęć. Przepisy PL: informacja ogólna, nie porada prawna.
 * Bez wymyślonych ASIN i cen — linki do wyszukiwania Amazon.
 */

export const SWIATLA_GRAPHICS: Record<string, GuideGraphic> = {
  schemat: {
    id: 'schemat',
    src: '/swiatla-4hi-illustrations/schemat-4hi.svg',
    alt: 'Ilustracja techniczna prostego moda 4-Hi: akumulator, bezpiecznik na przewodzie, jeden przekaźnik oraz reflektory mijania i drogowe połączone przewodami; przerywana linia to sygnał sterujący z obwodu drogowych',
    plate: '4-HI — 1 PRZEKAŹNIK',
    view: 'Schemat połączeń',
    caption: 'Prosty 4-Hi: pin 30 przekaźnika zasilany z akumulatora przez bezpiecznik, pin 87 zasila mijania (obwód 12, tan), pin 86 dostaje sygnał z drogowych (obwód 11, jasnozielony), pin 85 to masa. Fabryka przełącza mijania/drogowe zamiennie (tom 4, s. 8-133) — przekaźnik dokłada mijania tylko przy drogowych.',
    legend: ['Akumulator i bezpiecznik na przewodzie', 'Przekaźnik 30/85/86/87', 'Reflektory mijania HB4/9006', 'Reflektory drogowe HB3/9005 (sygnał na pin 86)'],
  },
  wiazka: {
    id: 'wiazka',
    src: '/swiatla-4hi-illustrations/wiazka-pelna.svg',
    alt: 'Ilustracja techniczna pełnej wiązki przekaźnikowej: akumulator, dwa bezpieczniki, dwa przekaźniki osobno dla mijania i drogowych, grube przewody zasilające do reflektorów oraz przerywane linie sygnałów sterujących z fabrycznej wiązki',
    plate: 'WIĄZKA — 2 PRZEKAŹNIKI',
    view: 'Schemat połączeń',
    caption: 'Pełna wiązka: osobny przekaźnik mijania i drogowych, zasilanie grubym przewodem wprost z akumulatora przez bezpieczniki, fabryczne przewody tylko sterują cewkami. Odciąża wyłącznik świateł z samoczynnym bezpiecznikiem 17 A (tom 4, s. 8-216) i skraca drogę prądu do żarówek.',
    legend: ['Akumulator i bezpieczniki', 'Przekaźnik mijania', 'Przekaźnik drogowych', 'Reflektory zasilane grubym przewodem'],
  },
  quad: {
    id: 'quad',
    src: '/swiatla-4hi-illustrations/reflektor-quad.svg',
    alt: 'Ilustracja techniczna przodu GMT400 z poczwórnymi reflektorami kompozytowymi: osobne lampy mijania i drogowe po obu stronach atrapy chłodnicy, strzałki pokazują strumień światła do przodu',
    plate: 'QUAD — PRZÓD',
    view: 'Widok z przodu',
    caption: '4-Hi ma sens przy osobnych lampach mijania i drogowych (quad/composite HB4 + HB3). Pojedynczy reflektor H6054 ma oba włókna w jednej bańce (35/65 W, tom 4, s. 8-46) — tam schematu 4-Hi nie stosuj.',
    legend: ['Mijania lewe HB4/9006', 'Drogowe lewe HB3/9005', 'Mijania prawe HB4/9006', 'Atrapa i pas przedni'],
  },
  ekran: {
    id: 'ekran',
    src: '/swiatla-4hi-illustrations/ustawienie-ekran.svg',
    alt: 'Ilustracja techniczna ustawiania reflektorów metodą ekranu: auto z boku na równym podłożu, stożek światła z reflektora na pionowy ekran, wymiar odległości na podłodze',
    plate: 'USTAWIANIE — EKRAN',
    view: 'Widok z boku',
    caption: 'Ustawianie wg manuala: ekran 7,62 m (25 ft) od reflektorów, równe podłoże, najwyżej pół baku, drzwi zamknięte, auto rozkołysane na boki; środek natężenia mijania w tolerancji 101,6 mm od osi reflektora (tom 4, s. 8-186–8-187). Regulacja śrubami T15 w pasie przednim (s. 8-185).',
    legend: ['Reflektor i stożek światła', 'Ekran / ściana', 'Równe podłoże i koła prosto', 'Poziom auta (maks. pół baku)'],
  },
};

export const SWIATLA_PARTS: GuidePart[] = [
  {
    id: 'przekaznik-40a', name: 'Przekaźnik samochodowy 12 V 40 A (4-pinowy)', number: 'przekaźnik 40 A 30/85/86/87',
    fitment: 'piny DIN: 85/86 cewka, 30 zasilanie, 87 wyjście; sprawdź schemat na obudowie, przy diodzie gaszącej 86 = +, 85 = masa',
    note: 'Jeden do prostego 4-Hi, dwa do pełnej wiązki. Nie kupuj przekaźnika bez oznaczeń pinów.',
    search: 'automotive relay 12V 40A 4 pin 30 85 86 87',
  },
  {
    id: 'gniazdo-przekaznika', name: 'Gniazdo przekaźnika z przewodami', number: 'gniazdo przekaźnika 40 A',
    fitment: 'przewody gniazda co najmniej tak grube jak wiązka, którą robisz; kolory gniazd nie są znormalizowane — licz piny, nie kolory',
    note: 'Gniazdo ułatwia wymianę przekaźnika i porządkuje montaż na błotniku.',
    search: 'relay socket harness 40A 12V automotive',
  },
  {
    id: 'bezpiecznik-inline', name: 'Oprawka bezpiecznika na przewodzie + bezpieczniki', number: 'bezpiecznik inline 15 A',
    fitment: 'oprawka wodoodporna przy akumulatorze; bezpiecznik dobierz do obciążenia i przekroju przewodu (mijania ok. 8,6 A, drogowe ok. 10,2 A — obliczenie w przewodniku)',
    note: 'Bezpiecznik jak najbliżej akumulatora: chroni przewód, nie żarówkę.',
    search: 'inline fuse holder waterproof automotive blade fuse',
  },
  {
    id: 'przewod-14awg', name: 'Przewód samochodowy 14 AWG (ok. 2,5 mm²)', number: 'przewód 14 AWG',
    fitment: 'zasilania pin 30 i wyjścia 87 oraz masy reflektorów w pełnej wiązce; sterowanie cewki może być cieńsze (16–18 AWG)',
    note: 'Wątek forum używa 16 AWG; grubszy przewód to mniejszy spadek napięcia na długim odcinku.',
    search: '14 AWG automotive primary wire copper',
  },
  {
    id: 'wiazka-gotowa', name: 'Gotowa wiązka przekaźnikowa 9005/9006', number: 'wiązka 9005/9006 relay harness',
    fitment: 'musi mieć osobne przekaźniki mijania i drogowych oraz wtyczki 9005/9006; sprawdź, czy producent przewidział DRL i czy wiązka robi też 4-Hi',
    note: 'Gotowy zestaw skraca pracę, ale jakość złączy i przekrój przewodów bywają słabe — obejrzyj przed montażem.',
    search: '9005 9006 relay wiring harness headlight GMT400',
  },
  {
    id: 'zarowka-9006', name: 'Żarówka mijania HB4 / 9006 55 W', number: 'HB4 / 9006',
    fitment: 'mijania w reflektorach kompozytowych; wg manuala szary czubek i żółta uszczelka u podstawy (tom 4, s. 8-183)',
    note: 'Wymieniaj parami i nie dotykaj bańki palcami (tom 4, s. 8-182).',
    search: '9006 HB4 halogen bulb 55W',
  },
  {
    id: 'zarowka-9005', name: 'Żarówka drogowa HB3 / 9005 65 W', number: 'HB3 / 9005',
    fitment: 'drogowe w reflektorach kompozytowych; wg manuala czerwona uszczelka (tom 4, s. 8-183)',
    note: '9005 w gnieździe 9006 to osobny temat przewodnika — nie jest zamiennikiem 1:1.',
    search: '9005 HB3 halogen bulb 65W',
  },
  {
    id: 'wtyczki-9005-9006', name: 'Wtyczki / pigtail 9005 i 9006', number: 'wtyczka 9005 / 9006',
    fitment: 'do naprawy przegrzanych złączy reflektorów i do budowy wiązki bez cięcia fabrycznych przewodów',
    note: 'Przegrzana, krucha wtyczka to częsta przyczyna słabego światła — sama żarówka jej nie naprawi.',
    search: '9005 9006 headlight connector pigtail',
  },
  {
    id: 'peszel', name: 'Peszel / osłona przewodów (split loom)', number: 'peszel samochodowy',
    fitment: 'średnica pod wiązkę 2–4 przewodów; prowadź z dala od ostrych krawędzi i gorących elementów',
    note: 'Wątek forum też przewiduje osłonę na przewody sterujące.',
    search: 'split wire loom tubing automotive',
  },
  {
    id: 'zlaczki', name: 'Złączki zaciskane, końcówki oczkowe, koszulki termokurczliwe', number: 'zestaw złączek i termokurczek',
    fitment: 'końcówki oczkowe pod śrubę masy i klemę akumulatora; złącza w komorze silnika uszczelnij termokurczką z klejem',
    note: 'Skręcanie przewodów i taśma izolacyjna to nie połączenie na lata w komorze silnika.',
    search: 'heat shrink butt connectors ring terminals kit automotive',
  },
  {
    id: 'wylacznik-4hi', name: 'Wyłącznik odcinający 4-Hi (opcjonalny)', number: 'wyłącznik 12 V wodoodporny',
    fitment: 'w szereg z masą cewki (pin 85) albo sygnałem pin 86; prąd cewki jest mały, ale wyłącznik ma być samochodowy i szczelny',
    note: 'Pozwala wrócić do fabrycznej logiki świateł bez demontażu, np. przed badaniem technicznym.',
    search: 'waterproof toggle switch 12V automotive',
  },
  {
    id: 'smar-dielektryczny', name: 'Smar dielektryczny do złączy', number: 'smar dielektryczny',
    fitment: 'cienka warstwa na uszczelki wtyczek reflektorów po oczyszczeniu styków; nie zastępuje naprawy skorodowanego styku',
    note: 'Pomaga przeciw wilgoci w złączach 9005/9006 po latach pracy.',
    search: 'dielectric grease electrical connector',
  },
];

export const SWIATLA_TOOLS: GuideTool[] = [
  { name: 'Multimetr samochodowy', search: 'digital multimeter automotive', note: 'Pomiar napięcia na żarówce pod obciążeniem i spadków na masach — podstawa decyzji, czy w ogóle robić mod.' },
  { name: 'Lampka próbna 12 V', search: 'automotive test light 12V', note: 'Szybkie sprawdzenie, który przewód jest obwodem 11, a który 12, zanim cokolwiek przetniesz.' },
  { name: 'Zaciskarka do złączek', search: 'crimping tool wire terminals ratchet', note: 'Zacisk grzechotkowy daje powtarzalne połączenie; szczypce kombinerki to za mało.' },
  { name: 'Ściągacz izolacji', search: 'wire stripper automotive', note: 'Bez nacinania żył — nacięty przewód pęka od drgań.' },
  { name: 'Lutownica i cyna', search: 'soldering iron kit automotive wiring', note: 'Alternatywa dla złączek przy łączeniu z fabryczną wiązką; połączenie zawsze w termokurczce.' },
  { name: 'Opalarka / zapalniczka do termokurczek', search: 'heat gun mini shrink tubing', note: 'Koszulki z klejem uszczelniają połączenie przed wodą i solą.' },
  { name: 'Torx T15', search: 'T15 torx screwdriver', note: 'Śruby regulacji reflektorów kompozytowych w pasie przednim (manual tom 4, s. 8-185).' },
  { name: 'Zestaw nasadek i kluczy', search: 'socket wrench set metric automotive', note: 'Demontaż reflektora (2 długie śruby / piny mocujące, dokręcanie pinów 5 N·m wg tom 4, s. 8-184) i śruby masy.' },
];

export const SWIATLA_VALUES: GuideValue[] = [
  { label: 'Fabryczna logika świateł', value: 'mijania ON = drogowe OFF; drogowe ON = mijania OFF', source: 'GM 1999 tom 4, s. 8-133 (Headlight System Check)' },
  { label: 'Obwód mijania', value: 'CKT 12, przewód tan (jasnobrązowy)', source: 'GM 1999 tom 4, s. 8-216; schemat Cell 102, s. 8-50–8-52' },
  { label: 'Obwód drogowych', value: 'CKT 11, przewód jasnozielony (LT GRN); zasila też niebieską kontrolkę drogowych', source: 'GM 1999 tom 4, s. 8-216' },
  { label: 'Zasilanie przełącznika mijania/drogowe', value: 'CKT 10, przewód żółty (YEL) z wyłącznika świateł do przełącznika w kolumnie', source: 'GM 1999 tom 4, s. 8-216' },
  { label: 'Zabezpieczenie fabryczne', value: 'MaxiFuse LIGHTING (bezpiecznik 8) przez CKT 42 (czerwony) + samoczynny bezpiecznik 17 A w wyłączniku świateł', source: 'GM 1999 tom 4, s. 8-216' },
  { label: 'Żarówki kompozytowe (quad)', value: 'HB3 drogowe 65 W / HB4 mijania 55 W (odpowiedniki 9005 / 9006)', source: 'GM 1999 tom 4, s. 8-46; równoważność HB3=9005, HB4=9006: źródła wtórne w sekcji Źródła' },
  { label: 'Rozpoznanie żarówek', value: 'drogowa: czerwona uszczelka; mijania: szary czubek i żółta uszczelka', source: 'GM 1999 tom 4, s. 8-183–8-184' },
  { label: 'Pojedynczy reflektor (base)', value: 'H6054 dwuwłóknowa 35/65 W — 4-Hi nie stosować', source: 'GM 1999 tom 4, s. 8-46' },
  { label: 'Masy reflektorów', value: 'lewa CKT 150 (czarny) do G113, prawa CKT 250 (czarny) do G112', source: 'GM 1999 tom 4, s. 8-216' },
  { label: 'Piny przekaźnika (DIN)', value: '85/86 cewka (86 = +, 85 = masa przy diodzie), 30 zasilanie, 87 wyjście po załączeniu', source: 'norma DIN 72552 — źródła wtórne w sekcji Źródła' },
  { label: 'Prąd mijania (para 2×55 W)', value: 'ok. 8,6 A przy 12,8 V — obliczenie własne z mocy żarówek', source: 'obliczenie: 110 W / 12,8 V; moce z GM 1999 tom 4, s. 8-46' },
  { label: 'Prąd drogowych (para 2×65 W)', value: 'ok. 10,2 A przy 12,8 V — obliczenie własne', source: 'obliczenie: 130 W / 12,8 V; moce z GM 1999 tom 4, s. 8-46' },
  { label: 'Prąd razem w 4-Hi', value: 'ok. 18,8 A (240 W) — więcej niż 17 A bezpiecznika w wyłączniku, dlatego mijania zasila przekaźnik z akumulatora', source: 'obliczenie własne; 17 A z GM 1999 tom 4, s. 8-216' },
  { label: 'DRL (1999)', value: 'światła do jazdy dziennej to mijania; włączenie świateł głównych wyłącza DRL', source: 'GM 1999 tom 4, s. 8-133, 8-216–8-217' },
  { label: 'Przeciwmgłowe a drogowe', value: 'włączenie drogowych gasi przednie przeciwmgłowe (warianty z manuala)', source: 'GM 1999 tom 4, s. 8-217–8-218' },
  { label: 'Ustawianie reflektorów', value: 'ekran 7,62 m, tolerancja środka natężenia 101,6 mm, maks. pół baku, śruby T15', source: 'GM 1999 tom 4, s. 8-185–8-187' },
  { label: 'Piny mocujące reflektora (luxury)', value: '5 N·m (44 lb·in)', source: 'GM 1999 tom 4, s. 8-184' },
];

const GM4 = 'Manual serwisowy GM 1999 C/K Truck, tom 4 (Lighting Systems)';
const FORUM = 'Forum gmt400.com, wątek „4 Hi Headlight Mod” (opinie i opis właściciela, streszczone własnymi słowami): https://www.gmt400.com/threads/4-hi-headlight-mod.122/';
const PRAWO = 'Przepisy PL (informacja ogólna, nie porada prawna): Prawo o ruchu drogowym art. 51 oraz rozporządzenie o warunkach technicznych pojazdów (t.j. Dz.U. 2024 poz. 502), § 10 i załącznik nr 6 — źródła wtórne w sekcji Źródła strony';
const L = {
  swiatlaEu: { href: '/dla-wlasciciela/swiatla-eu', label: 'Światła europejskie i badanie' },
  homologacja: { href: '/dla-wlasciciela/homologacja', label: 'Homologacja i przegląd' },
  przeglady: { href: '/dla-wlasciciela/przeglady', label: 'Przeglądy i badanie techniczne' },
  rozruch: { href: '/poradniki/rozruch-ladowanie', label: 'Przewodnik: rozruch i ładowanie' },
  gdzieKupic: { href: '/poradniki/gdzie-kupic', label: 'Przewodnik: gdzie kupić części' },
  zamiennosc: { href: '/poradniki/zamiennosc', label: 'Przewodnik: zamienność części' },
  diagnoza: { href: '/diagnoza', label: 'Diagnoza objawów' },
  usterki: { href: '/usterki', label: 'Baza usterek' },
  modele: { href: '/modele', label: 'Modele GMT400' },
};

export const SWIATLA_START = 'E0';

export const SWIATLA_NODES: Record<string, GuideNode> = {
  E0: {
    id: 'E0', kind: 'start',
    title: 'Światła 4-Hi — mijania razem z drogowymi?',
    short: 'Jeden przekaźnik albo pełna wiązka, pomiary przed modem i zastrzeżenie o przepisach w Polsce.',
    graphic: 'schemat',
    sections: [
      {
        heading: 'O co chodzi w 4-Hi',
        body: [
          'Fabrycznie GMT400 przełącza światła zamiennie: przy mijania drogowe są wyłączone, a po włączeniu drogowych mijania gasną (manual GM 1999 tom 4, s. 8-133). Na nieoświetlonej drodze zostaje wtedy jasny środek daleko przed autem, ale ciemniej tuż przed maską i po bokach.',
          'Mod 4-Hi dokłada mijania z powrotem, gdy świecą drogowe: jeden przekaźnik, którego cewkę steruje obwód drogowych, zasila obwód mijania wprost z akumulatora przez bezpiecznik. Wariant pełny to dwa przekaźniki i grube przewody dla obu obwodów — przy okazji odciąża fabryczny wyłącznik świateł.',
        ],
        bullets: [
          'Tylko osobne lampy mijania i drogowe (quad/composite). Pojedynczy H6054 odpada.',
          'Najpierw pomiar napięcia: słabe światła to często masa albo złącze, nie brak moda.',
          'Przeczytaj zastrzeżenie o przepisach i homologacji w Polsce, zanim przetniesz pierwszy przewód.',
        ],
      },
      {
        heading: 'Bezpieczeństwo pracy',
        bullets: [
          'Odłącz ujemną klemę akumulatora przed pracą przy wiązce (wątek forum odłącza obie).',
          'Każdy nowy przewód zasilający z akumulatora ma własny bezpiecznik przy akumulatorze.',
          'Halogeny są pod ciśnieniem i gorące: nie dotykaj bańki, chroń oczy (tom 4, s. 8-182).',
        ],
      },
    ],
    links: [L.swiatlaEu, L.rozruch, L.diagnoza, L.modele],
    answers: [
      { label: 'Chcę 4-Hi: który wariant wybrać?', next: 'A1' },
      { label: 'Czy to legalne w Polsce? Homologacja i przegląd', next: 'A2' },
      { label: 'Światła świecą słabo — najpierw diagnoza', next: 'A3' },
      { label: 'Żarówki 9005 w mijania, LED, HID', next: 'A4' },
      { label: 'DRL, Twilight Sentinel, przeciwmgłowe', next: 'A5' },
      { label: 'Ustawienie świateł i test po montażu', next: 'A6' },
    ],
    sources: [`${GM4}, s. 8-133 (logika przełączania), 8-216 (obwody 10/11/12)`, FORUM, PRAWO],
  },
  A1: {
    id: 'A1', kind: 'question',
    title: 'Który wariant: prosty, pełna wiązka czy gotowy zestaw?',
    short: 'Prosty = tylko 4-Hi. Pełna wiązka = 4-Hi + pełne napięcie i odciążony wyłącznik.',
    graphic: 'wiazka',
    sections: [
      {
        heading: 'Trzy drogi do tego samego efektu',
        bullets: [
          'Prosty 4-Hi (1 przekaźnik): mijania przy drogowych zasilane z akumulatora, ale na co dzień mijania i drogowe nadal idą fabryczną drogą przez wyłącznik i cienkie przewody. Najmniej pracy, odwracalny.',
          'Pełna wiązka (2 przekaźniki): oba obwody zasilane grubym przewodem z akumulatora, fabryka tylko steruje cewkami. Mniejszy spadek napięcia i wyłącznik świateł nie dźwiga już ok. 10 A drogowych.',
          'Gotowy zestaw 9005/9006: ta sama idea bez lutowania, ale sprawdź przekrój przewodów, jakość wtyczek i czy zestaw faktycznie robi 4-Hi, a nie tylko przekaźniki.',
        ],
      },
      {
        heading: 'Jak wybrać',
        body: [
          'Jeśli pomiary pokażą dobre napięcie na żarówkach i chcesz tylko mijania przy drogowych — prosty wariant wystarczy. Jeśli napięcie na żarówce jest wyraźnie niższe niż na akumulatorze, wyłącznik świateł grzeje się albo światła przygasają — pełna wiązka rozwiązuje przyczynę, a prosty mod tylko objaw przy drogowych.',
        ],
      },
    ],
    links: [L.gdzieKupic, L.zamiennosc],
    answers: [
      { label: 'Najpierw: jakie mam reflektory?', next: 'T1' },
      { label: 'Jak działa fabryczny obwód?', next: 'I1' },
      { label: 'Wolę gotowy zestaw wiązki', next: 'R3' },
      { label: 'Rezygnuję / chcę wrócić do fabryki', next: 'R6' },
    ],
    sources: [`${GM4}, s. 8-216 (17 A w wyłączniku, obwody)`, FORUM],
  },
  A2: {
    id: 'A2', kind: 'question',
    title: 'Przepisy w Polsce: homologacja, przegląd, odpowiedzialność',
    short: 'Mijania z drogowymi to co innego niż niehomologowana lampa albo żarówka LED.',
    sections: [
      {
        heading: 'Zastrzeżenie — przeczytaj w całości',
        body: [
          'To informacja ogólna, nie porada prawna i nie gwarancja przejścia badania technicznego. Ostatecznie decydują przepisy w aktualnym brzmieniu, diagnosta na stacji kontroli pojazdów i stan konkretnego auta. Modyfikację robisz na własną odpowiedzialność.',
        ],
      },
      {
        heading: 'Co mówią źródła',
        bullets: [
          'Prawo o ruchu drogowym (art. 51 ust. 3) dopuszcza używanie świateł drogowych od zmierzchu do świtu na nieoświetlonych drogach zamiast mijania lub łącznie z nimi, o ile nie oślepiasz innych. Samo jednoczesne świecenie mijania i drogowych nie jest więc z zasady zakazane.',
          'Warunki techniczne (załącznik nr 6) opisują połączenia elektryczne świateł; źródła wtórne przytaczają zasadę, że światła mijania mogą pozostać włączone razem z drogowymi, a przełączenie na mijania musi gasić wszystkie drogowe. 4-Hi spełnia tę logikę: drogowe gasną przełącznikiem jak fabrycznie.',
          'Osobna sprawa to homologacja lamp i źródeł światła: § 10 warunków technicznych wymaga znaku homologacji E dla elementów oświetlenia. Amerykańskie reflektory DOT bez znaku E, żarówki LED/HID w reflektorze halogenowym i zmiana koloru światła to inne ryzyko niż sam przekaźnik — patrz przewodnik o światłach europejskich.',
          'Diagnosta ocenia też ustawienie i światłość. Źle ustawione mijania po modzie oślepiają tak samo jak przed modem — ustaw światła po montażu.',
          'Po wypadku lub kolizji ubezpieczyciel i rzeczoznawca mogą badać zgodność oświetlenia z homologacją. Zachowaj dokumentację przeróbki i możliwość szybkiego powrotu do fabryki (wyłącznik odcinający).',
        ],
      },
    ],
    links: [L.swiatlaEu, L.homologacja, L.przeglady],
    answers: [
      { label: 'Dodam wyłącznik odcinający 4-Hi', next: 'R9' },
      { label: 'LED/HID i 9005 w mijania — osobne ryzyko', next: 'I3' },
      { label: 'Nie ryzykuję: powrót do fabryki', next: 'R6' },
    ],
    sources: [PRAWO, `${GM4}, s. 8-133 (fabryczna logika przełączania)`],
  },
  A3: {
    id: 'A3', kind: 'question',
    title: 'Światła świecą słabo — diagnoza przed modem',
    short: 'Spadek napięcia, masa i złącza potrafią zjeść więcej światła niż da 4-Hi.',
    graphic: 'quad',
    sections: [
      {
        heading: 'Dlaczego najpierw pomiar',
        body: [
          'Żarówka halogenowa traci jasność szybciej, niż spada napięcie na jej stykach. Fabryczna droga prądu jest długa: akumulator, MaxiFuse LIGHTING, wyłącznik świateł z bezpiecznikiem 17 A, przełącznik w kolumnie, cienkie przewody obwodów 11/12 i masy G112/G113 (tom 4, s. 8-216). Każde skorodowane złącze dokłada opór.',
          '4-Hi bez naprawy słabej masy da dwie słabe pary lamp zamiast jednej. Pomiar zajmuje kwadrans i mówi, czy potrzebujesz pełnej wiązki, naprawy złączy, czy tylko prostego przekaźnika.',
        ],
      },
    ],
    toolNames: ['Multimetr samochodowy', 'Lampka próbna 12 V'],
    links: [L.rozruch, L.usterki],
    answers: [
      { label: 'Mierzę napięcie na żarówce', next: 'T2' },
      { label: 'Sprawdzam masy G112/G113', next: 'T4' },
      { label: 'Oglądam złącza i wtyczki reflektorów', next: 'T5' },
    ],
    sources: [`${GM4}, s. 8-216 (droga zasilania i masy)`, FORUM],
  },
  A4: {
    id: 'A4', kind: 'question',
    title: 'Żarówki: 9005 w gnieździe 9006, LED i HID',
    short: 'HB3/9005 i HB4/9006 wyglądają podobnie, ale nie są zamiennikami 1:1.',
    sections: [
      {
        heading: 'Różnice, które mają znaczenie',
        bullets: [
          'Mijania HB4/9006: 55 W, szary czubek bańki i żółta uszczelka. Drogowe HB3/9005: 65 W i czerwona uszczelka (tom 4, s. 8-46, 8-183).',
          'Trzonki P20d (9005) i P22d (9006) mają lustrzanie ustawione wypustki blokujące — żarówka nie siada w cudzym gnieździe bez piłowania wypustki, o czym pisze raport forumowy (dodatkowy o-ring). Po piłowaniu żarnik nie stoi tam, gdzie projektował go reflektor: granica światła się rozmywa i rośnie olśnienie.',
          '65 W w lampie projektowanej na 55 W to więcej ciepła dla odbłyśnika, klosza i wtyczki. W 4-Hi mijania i tak dokładają swoje światło bez przeciążania lampy mijania.',
        ],
      },
    ],
    partIds: ['zarowka-9006', 'zarowka-9005'],
    links: [L.swiatlaEu, L.zamiennosc],
    answers: [
      { label: 'LED/HID w halogenowym reflektorze', next: 'I3' },
      { label: 'Wymieniam żarówki na właściwe', next: 'R5' },
      { label: 'Jakie mam reflektory?', next: 'T1' },
    ],
    sources: [`${GM4}, s. 8-46 (moce HB3/HB4), 8-183 (uszczelki)`, FORUM],
  },
  A5: {
    id: 'A5', kind: 'question',
    title: 'DRL, Twilight Sentinel i przeciwmgłowe a 4-Hi',
    short: 'DRL to mijania; drogowe gaszą przeciwmgłowe. Mod nie ma tego zmieniać.',
    sections: [
      {
        heading: 'Współpraca układów wg manuala 1999',
        bullets: [
          'DRL: przy wyłączonych światłach głównych i zwolnionym hamulcu postojowym świecą mijania jako światła dzienne; włączenie świateł głównych wyłącza DRL (s. 8-133).',
          'W wariancie Twilight Sentinel/DRL mijania idą przez przekaźnik DRL (obwód 359, fioletowy) — miejsce wpięcia moda ma znaczenie, patrz sprawdzenie DRL.',
          'Przednie przeciwmgłowe gasną po włączeniu drogowych (s. 8-217–8-218). 4-Hi dokłada mijania, nie przeciwmgłowe — nie omijaj tej logiki.',
          'Niebieska kontrolka drogowych jest zasilana z obwodu 11 (s. 8-216), więc po modzie działa jak fabrycznie.',
        ],
      },
    ],
    links: [L.diagnoza, L.swiatlaEu],
    answers: [
      { label: 'Sprawdzam wariant DRL w moim aucie', next: 'T7' },
      { label: 'Jak działa fabryczny obwód?', next: 'I1' },
      { label: 'Po modzie coś działa inaczej', next: 'R8' },
    ],
    sources: [`${GM4}, s. 8-133 (DRL), 8-216–8-218 (Twilight, przeciwmgłowe)`],
  },
  A6: {
    id: 'A6', kind: 'question',
    title: 'Ustawienie świateł i test końcowy',
    short: 'Ekran 7,62 m, tolerancja 101,6 mm i pełny test przełączania.',
    graphic: 'ekran',
    sections: [
      {
        heading: 'Po co ustawiać po modzie',
        body: [
          'Sam przekaźnik nie zmienia ustawienia lamp, ale demontaż reflektora, wymiana żarówek i praca przy pasie przednim już tak. Manual każe ustawiać reflektory do wymagań lokalnych przepisów, metodą ekranu albo przyrządem (s. 8-185–8-187). W Polsce o ustawieniu decyduje badanie techniczne — ekran w garażu to wstęp, nie zastępstwo ławy diagnostycznej.',
        ],
      },
    ],
    toolNames: ['Torx T15'],
    links: [L.przeglady, L.swiatlaEu],
    answers: [
      { label: 'Sprawdzam ustawienie na ekranie', next: 'T8' },
      { label: 'Test końcowy przełączania', next: 'T9' },
      { label: 'Reguluję reflektory krok po kroku', next: 'R7' },
    ],
    sources: [`${GM4}, s. 8-185–8-187 (ustawianie)`],
  },
  T1: {
    id: 'T1', kind: 'check',
    title: 'Sprawdzenie: jakie masz reflektory?',
    short: 'Quad/composite HB3+HB4, poczwórne sealed beam czy pojedynczy H6054?',
    graphic: 'quad',
    level: 'każdy',
    sections: [
      {
        heading: 'Rozpoznanie w minutę',
        steps: [
          'Policz lampy z przodu: osobne klosze mijania i drogowych po każdej stronie to quad/composite — schemat 4-Hi z tego przewodnika jest dla Ciebie.',
          'Wyjmij żarówkę mijania (obrót w lewo od strony komory silnika, s. 8-182): żółta uszczelka i szary czubek to HB4/9006; czerwona uszczelka to HB3/9005 drogowych.',
          'Jeden duży reflektor na stronę z żarówką H6054 35/65 W to wersja base — oba włókna w jednej bańce, 4-Hi odpada.',
          'Małe poczwórne sealed beam (wczesne roczniki) mają inną logikę włókien — nie stosuj schematu HB3/HB4 wprost, sprawdź schemat swojego rocznika.',
        ],
      },
    ],
    values: [
      { label: 'Quad/composite', value: 'HB4 mijania 55 W + HB3 drogowe 65 W', source: 'GM 1999 tom 4, s. 8-46' },
      { label: 'Base pojedynczy', value: 'H6054 35/65 W dwuwłóknowa', source: 'GM 1999 tom 4, s. 8-46' },
    ],
    links: [L.modele, L.zamiennosc],
    answers: [
      { label: 'Quad/composite — idę dalej', next: 'T3' },
      { label: 'Sealed beam albo pojedynczy H6054', next: 'I4' },
      { label: 'Nie robię moda', next: 'R6' },
    ],
    sources: [`${GM4}, s. 8-46 (żarówki), 8-182–8-183 (wymiana i uszczelki)`],
  },
  T2: {
    id: 'T2', kind: 'check',
    title: 'Sprawdzenie: napięcie na żarówce pod obciążeniem',
    short: 'Porównaj napięcie na akumulatorze i na stykach świecącej żarówki.',
    level: 'z narzędziami',
    sections: [
      {
        heading: 'Pomiar krok po kroku',
        steps: [
          'Silnik uruchomiony, światła mijania włączone. Zmierz napięcie na klemach akumulatora.',
          'Zmierz napięcie bezpośrednio na stykach żarówki mijania (wtyczka podłączona, żarówka świeci — pomiar „na sucho” bez obciążenia kłamie).',
          'Powtórz dla drogowych i dla drugiej strony. Zapisz różnice: akumulator minus żarówka to spadek na całej drodze zasilania i masy.',
          'Mały spadek (rzędu kilku dziesiątych wolta) to zdrowa instalacja. Wyraźnie większy spadek, różnica między stronami albo przygasanie przy poruszeniu wiązką wskazują złącze, masę albo wyłącznik — najpierw naprawa albo pełna wiązka.',
        ],
      },
      {
        heading: 'Interpretacja bez zgadywania',
        body: [
          'Przewodnik nie podaje fabrycznej granicy spadku, bo manual jej dla tego obwodu nie określa. Decyzja jest porównawcza: im większa różnica między akumulatorem a żarówką, tym więcej światła odzyska pełna wiązka przekaźnikowa. Po montażu powtórz pomiar w tych samych warunkach — to dowód, czy mod pomógł.',
        ],
      },
    ],
    toolNames: ['Multimetr samochodowy'],
    links: [L.rozruch],
    answers: [
      { label: 'Duży spadek: pełna wiązka', next: 'R2' },
      { label: 'Sprawdzam masy G112/G113', next: 'T4' },
      { label: 'Naprawiam złącza i masy', next: 'R4' },
    ],
    sources: [`${GM4}, s. 8-216 (droga zasilania obwodów 11/12)`],
  },
  T3: {
    id: 'T3', kind: 'check',
    title: 'Sprawdzenie: kolory przewodów TAN i LT GRN',
    short: 'Obwód 12 tan = mijania, obwód 11 jasnozielony = drogowe. Potwierdź pomiarem.',
    level: 'z narzędziami',
    sections: [
      {
        heading: 'Kolory wg manuala, weryfikacja w aucie',
        bullets: [
          'Mijania: obwód 12, przewód tan (jasnobrązowy; na forum opisywany jako brązowy).',
          'Drogowe: obwód 11, przewód jasnozielony (LT GRN).',
          'Masa reflektora: czarny, obwód 150 (lewa, G113) i 250 (prawa, G112).',
          'Kolory mogą się różnić między rocznikami i nadwoziami — przed cięciem potwierdź lampką próbną albo multimetrem: przewód mijania ma napięcie tylko na mijania, drogowych tylko na drogowych.',
        ],
      },
      {
        heading: 'Gdzie się wpinać',
        body: [
          'Wątek forum wpina się przy reflektorze pasażera, po zdjęciu lampy (2 śruby od góry). To wygodne miejsce: oba obwody i masa są w jednym miejscu, a przekaźnik ląduje na błotniku przy akumulatorze. W pełnej wiązce fabryczne wtyczki stają się tylko sygnałami sterującymi, bez cięcia.',
        ],
      },
    ],
    toolNames: ['Lampka próbna 12 V', 'Multimetr samochodowy'],
    links: [L.diagnoza],
    answers: [
      { label: 'Kolory potwierdzone: prosty 4-Hi', next: 'R1' },
      { label: 'Liczę obciążenie i bezpiecznik', next: 'T6' },
    ],
    sources: [`${GM4}, s. 8-216 (obwody 11/12, masy), schemat Cell 102 s. 8-50–8-52`, FORUM],
  },
  T4: {
    id: 'T4', kind: 'check',
    title: 'Sprawdzenie: masy G112 i G113',
    short: 'Lewa masa G113, prawa G112. Korozja masy przygasza obie lampy strony.',
    level: 'z narzędziami',
    sections: [
      {
        heading: 'Pomiar spadku na masie',
        steps: [
          'Światła włączone. Multimetr między ujemną klemą akumulatora a stykiem masy żarówki: odczyt bliski zeru to dobra masa, wyraźne napięcie to opór na drodze masy.',
          'Obejrzyj punkty G112 (prawa) i G113 (lewa): śruba, oczko przewodu, blacha pod spodem. Zielony nalot i luźna śruba to typowe znaleziska.',
          'Czyść do gołego metalu, skręć pewnie, zabezpiecz przed wilgocią. Powtórz pomiar po naprawie.',
        ],
      },
    ],
    toolNames: ['Multimetr samochodowy', 'Zestaw nasadek i kluczy'],
    links: [L.rozruch, L.usterki],
    answers: [
      { label: 'Masa do naprawy', next: 'R4' },
      { label: 'Masy dobre: pełna wiązka', next: 'R2' },
    ],
    sources: [`${GM4}, s. 8-216 (G112/G113, obwody 150/250)`],
  },
  T5: {
    id: 'T5', kind: 'check',
    title: 'Sprawdzenie: złącza, wtyczki i ślady przegrzania',
    short: 'Kruchy plastik, stopione gniazdo i zaśniedziałe styki zjadają napięcie.',
    level: 'każdy',
    sections: [
      {
        heading: 'Na co patrzeć',
        bullets: [
          'Wtyczki 9005/9006: przebarwienia, stopiony plastik, luźne styki, ślady wody. Przegrzane złącze wymień na pigtail, nie podginaj styków „na chwilę”.',
          'Przewody przy reflektorze: popękana izolacja, wcześniejsze skrętki i taśma po poprzednim właścicielu.',
          'Wyłącznik świateł: ciepły w dotyku po jeździe na drogowych i samoczynne gaśnięcie świateł to objawy przeciążenia bezpiecznika 17 A — pełna wiązka odciąża wyłącznik.',
          'Odbłyśnik i klosz: matowy, łuszczący się odbłyśnik albo żółty klosz ograniczają światło niezależnie od napięcia.',
        ],
      },
    ],
    partIds: ['wtyczki-9005-9006', 'smar-dielektryczny'],
    links: [L.usterki],
    answers: [
      { label: 'Naprawiam złącza i masy', next: 'R4' },
      { label: 'Wymieniam żarówki parami', next: 'R5' },
    ],
    sources: [`${GM4}, s. 8-182–8-184 (żarówki i złącza), 8-216 (17 A)`],
  },
  T6: {
    id: 'T6', kind: 'check',
    title: 'Sprawdzenie: obciążenie, bezpiecznik i przekrój przewodu',
    short: 'Razem ok. 18,8 A — dlatego mijania zasila przekaźnik, nie wyłącznik 17 A.',
    level: 'z narzędziami',
    sections: [
      {
        heading: 'Rachunek z mocy żarówek',
        bullets: [
          'Mijania: 2 × 55 W = 110 W, przy 12,8 V ok. 8,6 A.',
          'Drogowe: 2 × 65 W = 130 W, przy 12,8 V ok. 10,2 A.',
          'Razem w 4-Hi: 240 W, ok. 18,8 A. Fabryczny bezpiecznik w wyłączniku świateł ma 17 A (s. 8-216), więc dokładanie mijania przez fabryczną drogę grozi samoczynnym wyłączaniem świateł. Przekaźnik zasilany z akumulatora omija ten limit, a wyłącznik dźwiga tylko drogowe (prosty wariant) albo same cewki (pełna wiązka).',
        ],
      },
      {
        heading: 'Dobór warsztatowy',
        bullets: [
          'Bezpiecznik na przewodzie przy akumulatorze: 15 A dla obwodu mijania i 15 A dla drogowych w pełnej wiązce (powyżej prądu pracy, poniżej obciążalności przewodu 14 AWG).',
          'Przewód zasilający i wyjściowy: 14 AWG (ok. 2,5 mm²); forum używa 16 AWG — grubszy to mniejszy spadek napięcia. Sterowanie cewki: 16–18 AWG wystarczy, cewka pobiera ułamek ampera.',
          'Bezpiecznik chroni przewód przed zwarciem do masy. Bezpiecznik „na zapas” 30 A przy cienkim przewodzie nie chroni niczego.',
        ],
      },
    ],
    values: [
      { label: 'Mijania 2×55 W', value: 'ok. 8,6 A przy 12,8 V', source: 'obliczenie własne; moce GM 1999 tom 4, s. 8-46' },
      { label: 'Drogowe 2×65 W', value: 'ok. 10,2 A przy 12,8 V', source: 'obliczenie własne; moce GM 1999 tom 4, s. 8-46' },
      { label: 'Bezpiecznik w wyłączniku świateł', value: '17 A, samoczynny (termiczny)', source: 'GM 1999 tom 4, s. 8-216' },
    ],
    partIds: ['bezpiecznik-inline', 'przewod-14awg', 'przekaznik-40a'],
    answers: [
      { label: 'Montuję prosty 4-Hi', next: 'R1' },
      { label: 'Montuję pełną wiązkę', next: 'R2' },
      { label: 'Ciepło i obciążenie lamp', next: 'I2' },
    ],
    sources: [`${GM4}, s. 8-46 (moce), 8-216 (17 A)`, FORUM],
  },
  T7: {
    id: 'T7', kind: 'check',
    title: 'Sprawdzenie: wariant DRL i miejsce wpięcia',
    short: 'Base, DRL i Twilight Sentinel różnią się drogą obwodu mijania.',
    level: 'z narzędziami',
    sections: [
      {
        heading: 'Trzy warianty z manuala 1999',
        bullets: [
          'Export/base (Cell 100): przełącznik w kolumnie zasila wprost obwody 12 (mijania) i 11 (drogowe).',
          'DRL (Cell 102): moduł i przekaźnik DRL dokładają mijania jako światła dzienne; włączenie świateł głównych wyłącza DRL (s. 8-133, 8-216).',
          'Twilight Sentinel/luxury (Cell 101): moduł sterowania światłami zasila obwód 10, a mijania idą przez przekaźnik DRL obwodem 359 (fioletowy) do lamp (s. 8-217).',
        ],
      },
      {
        heading: 'Wniosek praktyczny',
        body: [
          'Wpinać się przy reflektorze, na przewodach tuż przy lampach mijania i drogowych, po potwierdzeniu pomiarem, który przewód świeci kiedy. Wtedy mod działa niezależnie od wariantu DRL, a sygnał drogowych na pin 86 pojawia się tylko przy prawdziwych drogowych, nie przy DRL. Po montażu przetestuj DRL: zapłon ON, światła OFF, hamulec postojowy zwolniony — mijania mają świecić jako dzienne, drogowe nie.',
        ],
      },
    ],
    toolNames: ['Lampka próbna 12 V'],
    links: [L.diagnoza],
    answers: [
      { label: 'Wpinać się przy reflektorze: prosty 4-Hi', next: 'R1' },
      { label: 'DRL działa inaczej po modzie', next: 'R8' },
    ],
    sources: [`${GM4}, schematy Cell 100/101/102 s. 8-48–8-54, opis s. 8-216–8-217`],
  },
  T8: {
    id: 'T8', kind: 'check',
    title: 'Sprawdzenie: ustawienie na ekranie 7,62 m',
    short: 'Równe podłoże, pół baku, środek natężenia w tolerancji 101,6 mm.',
    graphic: 'ekran',
    level: 'z narzędziami',
    sections: [
      {
        heading: 'Warunki pomiaru wg manuala',
        steps: [
          'Ekran lub gładka ściana co najmniej 1,52 m wysokości i 3,66 m szerokości, auto 7,62 m (25 ft) od ekranu do czoła reflektorów, podłoga równoległa do ekranu.',
          'Najwyżej pół baku, drzwi zamknięte, wszystkie elementy na miejscu, auto rozkołysane na boki, oś auta ustawiona na środek ekranu.',
          'Zaznacz na ekranie osie reflektorów mijania (wysokość i położenie boczne). Włącz mijania i oceń środek natężenia: góra i lewa krawędź strefy jasnej w granicach 101,6 mm (4 cale) od przecięcia osi.',
          'Regulacja śrubami T15 w otworach pasa przedniego (s. 8-185): jedna śruba pion, druga poziom, osobno dla każdej lampy.',
        ],
      },
      {
        heading: 'Zastrzeżenie',
        body: [
          'Manual odsyła do wymagań lokalnych przepisów. Ekran w garażu wykryje grubą odchyłkę po demontażu lampy, ale ustawienie na badanie techniczne w Polsce potwierdź na ławie diagnostycznej.',
        ],
      },
    ],
    toolNames: ['Torx T15'],
    links: [L.przeglady],
    answers: [
      { label: 'Reguluję reflektory', next: 'R7' },
      { label: 'Ustawienie dobre: test końcowy', next: 'T9' },
    ],
    sources: [`${GM4}, s. 8-185–8-187 (ustawianie)`],
  },
  T9: {
    id: 'T9', kind: 'check',
    title: 'Test końcowy przełączania po montażu',
    short: 'Mijania, drogowe z mijania, kontrolka, DRL, przeciwmgłowe, powrót na mijania.',
    level: 'każdy',
    sections: [
      {
        heading: 'Sekwencja testu',
        steps: [
          'Światła OFF, zapłon ON, hamulec postojowy zwolniony: DRL (mijania dzienne) działa jak przed modem, drogowe nie świecą.',
          'Pozycyjne: świecą pozycyjne, mijania i drogowe wyłączone.',
          'Mijania: świecą tylko mijania, niebieska kontrolka drogowych zgaszona.',
          'Drogowe: świecą drogowe i mijania razem (4-Hi), kontrolka niebieska świeci, przeciwmgłowe gasną.',
          'Powrót na mijania: drogowe gasną od razu, mijania zostają. Wyłączenie świateł gasi wszystko — nic nie świeci „na lewo” po wyjęciu kluczyka.',
          'Po kilku minutach na drogowych dotknij przekaźnika, oprawki bezpiecznika i złączy: mają być co najwyżej lekko ciepłe. Gorące złącze to opór do naprawy.',
        ],
      },
    ],
    links: [L.diagnoza, L.przeglady],
    answers: [
      { label: 'Coś nie działa jak trzeba', next: 'R8' },
      { label: 'Ustawiam reflektory na ekranie', next: 'R7' },
      { label: 'Dokładam wyłącznik odcinający', next: 'R9' },
    ],
    sources: [`${GM4}, s. 8-133 (system check), 8-216–8-218 (DRL, przeciwmgłowe)`],
  },
  I1: {
    id: 'I1', kind: 'info',
    title: 'Jak działa fabryczny obwód świateł GMT400',
    short: 'Akumulator → MaxiFuse LIGHTING → wyłącznik 17 A → przełącznik w kolumnie → obwody 11/12.',
    graphic: 'schemat',
    sections: [
      {
        heading: 'Droga prądu krok po kroku',
        steps: [
          'Napięcie jest stale na wyłączniku świateł z MaxiFuse LIGHTING (bezpiecznik 8) przewodem CKT 42 (czerwony). W wyłączniku siedzi samoczynny bezpiecznik termiczny 17 A.',
          'Pozycja HEAD podaje napięcie obwodem CKT 10 (żółty) do przełącznika mijania/drogowe w kolumnie kierownicy (część przełącznika zespolonego).',
          'Mijania: napięcie obwodem CKT 12 (tan) do lamp mijania; masy G113 (lewa) i G112 (prawa).',
          'Drogowe: napięcie obwodem CKT 11 (jasnozielony) do lamp drogowych i niebieskiej kontrolki; mijania gasną, bo przełącznik zasila tylko jeden obwód naraz.',
        ],
      },
      {
        heading: 'Dlaczego to ważne dla moda',
        body: [
          'Cały prąd lamp idzie przez wyłącznik i przełącznik w kolumnie. Prosty 4-Hi zdejmuje z nich mijania przy drogowych, pełna wiązka zdejmuje oba obwody. Dlatego mod to nie tylko „więcej światła”, ale też odciążenie styków, które po 25+ latach bywają wypalone.',
        ],
      },
    ],
    values: [
      { label: 'CKT 42 (czerwony)', value: 'zasilanie wyłącznika z MaxiFuse LIGHTING', source: 'GM 1999 tom 4, s. 8-216' },
      { label: 'CKT 10 (żółty)', value: 'wyłącznik świateł → przełącznik w kolumnie', source: 'GM 1999 tom 4, s. 8-216' },
      { label: 'CKT 12 (tan) / CKT 11 (jasnozielony)', value: 'mijania / drogowe + kontrolka', source: 'GM 1999 tom 4, s. 8-216' },
    ],
    links: [L.diagnoza, L.rozruch],
    answers: [
      { label: 'Jakie mam reflektory?', next: 'T1' },
      { label: 'Potwierdzam kolory przewodów', next: 'T3' },
    ],
    sources: [`${GM4}, s. 8-216 (opis obwodu), schematy Cell 100/102 s. 8-48–8-52`],
  },
  I2: {
    id: 'I2', kind: 'info',
    title: 'Ciepło i obciążenie: czy lampy wytrzymają 4-Hi?',
    short: 'Osobne klosze quad: tak. Jedna bańka H6054 albo 9005 w mijania: nie.',
    graphic: 'quad',
    sections: [
      {
        heading: 'Gdzie ciepło jest problemem, a gdzie nie',
        bullets: [
          'Quad/composite: mijania i drogowe to osobne lampy z osobnymi żarówkami. W 4-Hi każda lampa pracuje mocą, do której została zaprojektowana (55 W i 65 W) — rośnie tylko łączny pobór prądu auta, nie temperatura pojedynczej lampy.',
          'Pojedynczy H6054: oba włókna (35/65 W) w jednej bańce i jednym odbłyśniku. Jednoczesne zasilanie to przegrzewanie bańki i skrócone życie żarówki — nie rób tego.',
          '9005 (65 W) w lampie mijania 9006 (55 W): więcej ciepła w lampie i wtyczce projektowanej na mniej, plus żarnik nie w ognisku odbłyśnika.',
          'Alternator i akumulator: dodatkowe ok. 110 W przy drogowych to obciążenie porównywalne z innymi odbiornikami; przy sprawnym ładowaniu nie jest problemem, przy słabym alternatorze najpierw napraw ładowanie.',
        ],
      },
    ],
    links: [L.rozruch],
    answers: [
      { label: 'Pełna wiązka z grubymi przewodami', next: 'R2' },
      { label: 'Rezygnuję z moda', next: 'R6' },
    ],
    sources: [`${GM4}, s. 8-46 (moce HB3/HB4/H6054)`, FORUM],
  },
  I3: {
    id: 'I3', kind: 'info',
    title: 'LED i HID w reflektorze halogenowym',
    short: 'Inne źródło światła niż homologowane to osobne ryzyko prawne i optyczne.',
    sections: [
      {
        heading: 'Dlaczego przewodnik tego nie poleca',
        bullets: [
          'Reflektor GMT400 projektowano pod żarnik halogenu w konkretnym miejscu. Zamiennik LED/HID z diodami lub łukiem w innym miejscu zmienia rozkład światła: granica mijania się rozmywa, rośnie olśnienie, a na drodze bywa ciemniej mimo „białego” światła.',
          'Homologacja lampy dotyczy źródła światła, dla którego ją zatwierdzono. Żarówka LED bez homologacji do tego reflektora nie staje się legalna przez pasujący trzonek 9006.',
          'Elektronika LED potrafi współpracować z DRL i przekaźnikami nieprzewidywalnie (migotanie, świecenie po wyłączeniu, błędy). 4-Hi z halogenami jest przewidywalny i odwracalny.',
          'Jeśli zależy Ci na homologowanych światłach w Polsce, zacznij od przewodnika o światłach europejskich (znak E, asymetryczne mijania), a nie od wymiany źródła światła.',
        ],
      },
    ],
    links: [L.swiatlaEu, L.homologacja],
    answers: [
      { label: 'Wracam do właściwych halogenów', next: 'R5' },
      { label: 'Rezygnuję z przeróbek świateł', next: 'R6' },
    ],
    sources: [PRAWO, `${GM4}, s. 8-46 (przewidziane żarówki HB3/HB4)`],
  },
  I4: {
    id: 'I4', kind: 'info',
    title: 'Sealed beam i pojedynczy reflektor — inny temat',
    short: 'Schemat HB3/HB4 nie pasuje wprost do wczesnych sealed beam ani H6054.',
    sections: [
      {
        heading: 'Co wiadomo, a czego nie zgadujemy',
        bullets: [
          'Wersja base z pojedynczym reflektorem H6054 35/65 W (s. 8-46): oba włókna w jednej bańce. Łączenie ich razem przegrzewa żarówkę — 4-Hi w tej formie odpada.',
          'Wczesne poczwórne sealed beam mają osobne lampy, ale logika włókien i kolory przewodów zależą od rocznika. Przewodnik o światłach europejskich podaje H4703 (mijania, zewnętrzne) i H4701 (drogowe, wewnętrzne) dla 1988–89 — to dane z wątków, nie z manuala 1999, więc przed przeróbką potwierdź schemat swojego rocznika w manualu z tych lat.',
          'Bezpieczna alternatywa dla tych wersji: sprawne masy, czyste złącza, właściwe żarówki i ustawienie lamp. Pełna wiązka przekaźnikowa (bez dokładania mijania) też odciąża wyłącznik, ale projektuj ją pod schemat swojego rocznika.',
        ],
      },
    ],
    links: [L.swiatlaEu, L.modele, L.zamiennosc],
    answers: [
      { label: 'Zostaję przy fabryce i naprawach', next: 'R6' },
      { label: 'Sprawdzam kolory przewodów u siebie', next: 'T3' },
    ],
    sources: [`${GM4}, s. 8-46 (H6054)`, 'Przewodnik gmt400.pl o światłach europejskich (H4701/H4703, dane z wątków — do potwierdzenia w manualu rocznika)'],
  },
  R1: {
    id: 'R1', kind: 'solution',
    title: 'Rozwiązanie: prosty 4-Hi na jednym przekaźniku',
    short: 'Pin 30 z akumulatora przez bezpiecznik, 87 na mijania, 86 z drogowych, 85 masa.',
    graphic: 'schemat',
    level: 'z narzędziami',
    sections: [
      {
        heading: 'Montaż krok po kroku (własnymi słowami, wg wątku forum i manuala)',
        steps: [
          'Odłącz ujemną klemę akumulatora. Zdejmij reflektor pasażera (2 długie śruby od góry pasa przedniego) albo osłonę, żeby dostać się do przewodów przy lampach.',
          'Zidentyfikuj przewody przy lampach i potwierdź pomiarem: tan/brązowy to mijania (obwód 12), jasnozielony to drogowe (obwód 11), czarny to masa.',
          'Zamontuj przekaźnik na błotniku przy akumulatorze, stykami w dół, z dala od wody i gorących elementów. Gniazdo przekaźnika ułatwi późniejszą wymianę.',
          'Pin 85 połącz z pewną masą (śruba błotnika oczyszczona do metalu albo punkt masy). Pin 86 połącz z przewodem drogowych (jasnozielony) — to tylko sygnał sterujący cewką.',
          'Pin 87 połącz z przewodem mijania (tan). Połączenia z fabryczną wiązką lutuj albo zaciskaj i uszczelniaj termokurczką z klejem; nie używaj skrętek z taśmą.',
          'Pin 30 połącz przewodem 14 AWG z dodatnią klemą akumulatora, z oprawką bezpiecznika 15 A jak najbliżej akumulatora. Przewody w peszlu, z dala od ostrych krawędzi.',
          'Podłącz akumulator i wykonaj test końcowy przełączania, zanim złożysz reflektor na stałe. Piny mocujące reflektora dokręć z wyczuciem; dla wersji luxury manual podaje 5 N·m.',
        ],
      },
      {
        heading: 'Dlaczego to działa i co zostaje fabryczne',
        body: [
          'Na mijania przekaźnik śpi, a mijania zasilane są fabrycznie. Po włączeniu drogowych napięcie obwodu 11 załącza cewkę, styk 30–87 podaje napięcie z akumulatora na obwód mijania i obie pary świecą. Powrót na mijania gasi drogowe i cewkę, mijania zostają na fabrycznym zasilaniu. Kontrolka, DRL i przeciwmgłowe zachowują fabryczną logikę.',
        ],
      },
    ],
    partIds: ['przekaznik-40a', 'gniazdo-przekaznika', 'bezpiecznik-inline', 'przewod-14awg', 'peszel', 'zlaczki'],
    toolNames: ['Lampka próbna 12 V', 'Zaciskarka do złączek', 'Ściągacz izolacji', 'Opalarka / zapalniczka do termokurczek'],
    links: [L.swiatlaEu, L.diagnoza],
    answers: [
      { label: 'Test końcowy przełączania', next: 'T9' },
      { label: 'Dokładam wyłącznik odcinający', next: 'R9' },
    ],
    sources: [FORUM, `${GM4}, s. 8-133, 8-182–8-184, 8-216`],
  },
  R2: {
    id: 'R2', kind: 'solution',
    title: 'Rozwiązanie: pełna wiązka przekaźnikowa 2 przekaźniki + 4-Hi',
    short: 'Osobne przekaźniki mijania i drogowych, grube zasilanie z akumulatora, fabryka steruje.',
    graphic: 'wiazka',
    level: 'z narzędziami',
    sections: [
      {
        heading: 'Budowa wiązki',
        steps: [
          'Dwa przekaźniki 40 A w gniazdach na błotniku przy akumulatorze: jeden mijania, jeden drogowych. Oznacz je, żeby za rok było wiadomo, który jest który.',
          'Zasilanie: osobny przewód 14 AWG z akumulatora do pinu 30 każdego przekaźnika, każdy z własnym bezpiecznikiem 15 A przy akumulatorze.',
          'Wyjścia: pin 87 przekaźnika mijania na przewody mijania obu lamp, pin 87 przekaźnika drogowych na przewody drogowych obu lamp. Użyj nowych wtyczek 9005/9006, a fabryczne wtyczki zostaw jako sygnały sterujące — wtedy wiązka jest odwracalna bez cięcia.',
          'Sterowanie: pin 86 przekaźnika mijania z fabrycznego obwodu mijania (tan), pin 86 przekaźnika drogowych z fabrycznego obwodu drogowych (jasnozielony), piny 85 do masy.',
          '4-Hi w pełnej wiązce: cewkę przekaźnika mijania zasilaj tak, żeby załączała się i na mijania, i na drogowych — np. dodatkowy przewód z obwodu drogowych przez diodę separującą do pinu 86 przekaźnika mijania, albo trzeci mały przekaźnik logiki. Dioda musi przenieść prąd cewki i być skierowana tak, by drogowe nie zasilały wstecznie obwodu mijania w fabrycznej wiązce. Jeśli nie masz pewności co do diody, zrób prosty 4-Hi osobnym przekaźnikiem obok pełnej wiązki.',
          'Masy lamp: nowe przewody masowe 14 AWG z wtyczek reflektorów do oczyszczonych punktów masy, zamiast polegać wyłącznie na starych masach G112/G113.',
          'Całość w peszlu, złącza w termokurczkach z klejem, bezpieczniki dostępne bez demontażu lampy.',
        ],
      },
      {
        heading: 'Efekt i weryfikacja',
        body: [
          'Wyłącznik świateł i przełącznik w kolumnie dźwigają tylko prądy cewek, a żarówki dostają napięcie krótką, grubą drogą z akumulatora. Zweryfikuj pomiarem napięcia na żarówce przed i po, w tych samych warunkach, oraz pełnym testem przełączania z DRL.',
        ],
      },
    ],
    partIds: ['przekaznik-40a', 'gniazdo-przekaznika', 'bezpiecznik-inline', 'przewod-14awg', 'wtyczki-9005-9006', 'peszel', 'zlaczki'],
    toolNames: ['Multimetr samochodowy', 'Zaciskarka do złączek', 'Lutownica i cyna', 'Opalarka / zapalniczka do termokurczek'],
    links: [L.rozruch, L.gdzieKupic],
    answers: [
      { label: 'Test końcowy przełączania', next: 'T9' },
    ],
    sources: [`${GM4}, s. 8-216 (obwody i 17 A), 8-133 (DRL)`, FORUM],
  },
  R3: {
    id: 'R3', kind: 'solution',
    title: 'Rozwiązanie: gotowy zestaw wiązki 9005/9006',
    short: 'Kupuj po przekroju przewodów i logice 4-Hi, nie po zdjęciu w ogłoszeniu.',
    level: 'każdy',
    sections: [
      {
        heading: 'Checklista przed zakupem i montażem',
        bullets: [
          'Osobne przekaźniki mijania i drogowych, bezpieczniki na zasilaniu, wtyczki 9005 i 9006 pasujące do Twoich lamp.',
          'Przewody zasilające co najmniej 14 AWG; cienkie przewody w zestawie zniweczą sens wiązki.',
          'Czy zestaw robi 4-Hi, czy tylko przekaźniki? Jeśli tylko przekaźniki, dokładasz prosty mod 4-Hi osobno.',
          'Czy producent przewidział DRL? Po montażu przetestuj światła dzienne i Twilight Sentinel, jeśli masz.',
          'Obejrzyj złącza przed montażem: luźne styki i brak uszczelnień to powód do zwrotu, nie do montażu „jakoś to będzie”.',
        ],
      },
    ],
    partIds: ['wiazka-gotowa', 'przekaznik-40a', 'bezpiecznik-inline'],
    links: [L.gdzieKupic, L.zamiennosc],
    answers: [
      { label: 'Test końcowy przełączania', next: 'T9' },
    ],
    sources: [`${GM4}, s. 8-46 (HB3/HB4), 8-216 (obwody)`, FORUM],
  },
  R4: {
    id: 'R4', kind: 'solution',
    title: 'Rozwiązanie: naprawa mas i złączy zamiast moda',
    short: 'Czyste masy G112/G113, nowe wtyczki, pewne złącza — często to wystarcza.',
    level: 'z narzędziami',
    sections: [
      {
        heading: 'Naprawa krok po kroku',
        steps: [
          'Odłącz ujemną klemę. Zdejmij reflektory i obejrzyj wtyczki 9005/9006 oraz przewody przy lampach.',
          'Przegrzane lub kruche wtyczki wymień na pigtail 9005/9006: lutowanie albo zacisk + termokurczka z klejem, kolory i funkcje przewodów zachowaj.',
          'Masy G112 i G113 rozkręć, oczyść oczka i blachę do gołego metalu, skręć pewnie i zabezpiecz przed wilgocią.',
          'Styki w dobrych wtyczkach oczyść, na uszczelki nałóż cienko smar dielektryczny.',
          'Powtórz pomiar napięcia na żarówce i spadku na masie. Dopiero gdy instalacja jest zdrowa, decyduj o 4-Hi.',
        ],
      },
    ],
    partIds: ['wtyczki-9005-9006', 'zlaczki', 'smar-dielektryczny'],
    toolNames: ['Multimetr samochodowy', 'Zaciskarka do złączek', 'Zestaw nasadek i kluczy'],
    links: [L.usterki, L.rozruch],
    answers: [
      { label: 'Test końcowy przełączania', next: 'T9' },
    ],
    sources: [`${GM4}, s. 8-216 (masy G112/G113), 8-182–8-184 (złącza żarówek)`],
  },
  R5: {
    id: 'R5', kind: 'solution',
    title: 'Rozwiązanie: właściwe żarówki HB4 i HB3, wymieniane parami',
    short: 'Mijania 9006/HB4 55 W, drogowe 9005/HB3 65 W. Bez piłowania wypustek.',
    level: 'każdy',
    sections: [
      {
        heading: 'Wymiana wg manuala',
        steps: [
          'Wyłącznik świateł OFF, żarówka zimna, ochrona oczu. Halogen jest pod ciśnieniem.',
          'Żarówkę wyjmij obrotem w lewo od strony komory silnika albo po wysunięciu reflektora (2 długie śruby / piny mocujące).',
          'Nową żarówkę trzymaj tylko za podstawę. Dotkniętą bańkę oczyść alkoholem i wysusz (s. 8-182).',
          'Mijania: HB4/9006, szary czubek i żółta uszczelka. Drogowe: HB3/9005, czerwona uszczelka. Włóż obrotem w prawo, złącze skierowane w dół.',
          'Wymieniaj parami: stara żarówka po drugiej stronie ma podobny przebieg i padnie niedługo po pierwszej.',
        ],
      },
    ],
    partIds: ['zarowka-9006', 'zarowka-9005'],
    links: [L.gdzieKupic, L.swiatlaEu],
    answers: [
      { label: 'Ustawiam reflektory po wymianie', next: 'T8' },
    ],
    sources: [`${GM4}, s. 8-46 (moce), 8-182–8-184 (wymiana, uszczelki)`],
  },
  R6: {
    id: 'R6', kind: 'solution',
    title: 'Rozwiązanie: rezygnacja albo powrót do fabryki',
    short: 'Odłącz zasilanie przekaźnika, zaizoluj wpięcia, przetestuj fabryczną logikę.',
    level: 'każdy',
    sections: [
      {
        heading: 'Bezpieczny demontaż moda',
        steps: [
          'Odłącz ujemną klemę akumulatora. Wyjmij bezpiecznik z przewodu zasilającego pin 30 — od tej chwili mod nie ma zasilania.',
          'Odłącz przewody przekaźnika od obwodów 11 i 12. Miejsca wpięcia w fabrycznej wiązce napraw: lutowanie albo zacisk + termokurczka z klejem, żadnej gołej miedzi i taśmy jako jedynej izolacji.',
          'Przewód zasilający z akumulatora usuń w całości albo odłącz od klemy i zabezpiecz końcówkę. Luźny przewód pod napięciem w komorze silnika to zwarcie w przyszłości.',
          'Podłącz akumulator i wykonaj test fabryczny: mijania bez drogowych, drogowe bez mijania, kontrolka, DRL, przeciwmgłowe.',
        ],
      },
      {
        heading: 'Kiedy to najlepsza decyzja',
        body: [
          'Pojedynczy reflektor H6054, niepewny stan wiązki, wątpliwości co do badania technicznego albo auto sprzedawane dalej — fabryczna logika świateł jest w pełni sprawnym rozwiązaniem. Mod ma pomagać, nie być obowiązkiem.',
        ],
      },
    ],
    partIds: ['zlaczki', 'peszel'],
    toolNames: ['Zaciskarka do złączek', 'Opalarka / zapalniczka do termokurczek'],
    links: [L.swiatlaEu, L.przeglady, L.diagnoza],
    answers: [],
    sources: [`${GM4}, s. 8-133 (fabryczna logika), 8-216 (obwody)`, PRAWO],
  },
  R7: {
    id: 'R7', kind: 'solution',
    title: 'Rozwiązanie: regulacja reflektorów śrubami T15',
    short: 'Ekran 7,62 m, tolerancja 101,6 mm, osobno pion i poziom każdej lampy.',
    graphic: 'ekran',
    level: 'z narzędziami',
    sections: [
      {
        heading: 'Regulacja krok po kroku',
        steps: [
          'Przygotuj ekran i auto jak w sprawdzeniu ustawienia: 7,62 m, równe podłoże, maks. pół baku, drzwi zamknięte, auto rozkołysane.',
          'Zaznacz osie reflektorów mijania na ekranie. Włącz mijania.',
          'Śruby regulacji są w otworach pasa przedniego i słabo je widać; kręć bitem T15 (s. 8-185). Jedna śruba ustawia pion, druga poziom.',
          'Ustaw środek natężenia każdej lampy mijania w tolerancji 101,6 mm od przecięcia osi. Nie podnoś mijania „żeby dalej świeciły” — to olśnienie dla innych i powód do negatywnego badania.',
          'Sprawdź drogowe: środek strumienia ma być na osi lampy. Po regulacji potwierdź ustawienie na ławie diagnostycznej, zwłaszcza przed badaniem technicznym.',
        ],
      },
    ],
    toolNames: ['Torx T15'],
    links: [L.przeglady, L.swiatlaEu],
    answers: [
      { label: 'Test końcowy przełączania', next: 'T9' },
    ],
    sources: [`${GM4}, s. 8-185–8-187 (ustawianie, T15, ekran, tolerancja)`],
  },
  R8: {
    id: 'R8', kind: 'solution',
    title: 'Rozwiązanie: diagnostyka po montażu 4-Hi',
    short: 'Mijania świecą cały czas, nie świecą wcale, DRL zwariowało — sprawdź po kolei.',
    level: 'z narzędziami',
    sections: [
      {
        heading: 'Objaw → przyczyna → sprawdzenie',
        bullets: [
          'Mijania świecą także po wyłączeniu świateł: sklejony styk przekaźnika albo pin 87 podłączony do stałego plusa. Wyjmij bezpiecznik moda — jeśli mijania gasną, winny jest przekaźnik lub jego zasilanie.',
          'Przy drogowych mijania nie dokładają: brak napięcia na pinie 86 (zły przewód, wpięcie w obwód mijania zamiast drogowych), brak masy na pinie 85, przepalony bezpiecznik pinu 30 albo uszkodzona cewka. Lampka próbna na pinach 86 i 30 przy włączonych drogowych rozstrzyga w minutę.',
          'Świeci tylko jedna strona: wpięcie za uszkodzonym odcinkiem wiązki, masa jednej lampy albo żarówka. Porównaj napięcia na obu lampach.',
          'DRL świeci drogowymi albo nie działa: sygnał sterujący wzięty ze złego miejsca (np. sprzed modułu DRL). Przenieś wpięcie przy reflektor, na przewody tuż przy lampach, i powtórz test DRL.',
          'Światła gasną po chwili na drogowych: samoczynny bezpiecznik 17 A w wyłączniku albo gorące złącze. Prosty mod odciąża mijania, ale drogowe nadal idą fabrycznie — rozważ pełną wiązkę i naprawę złączy.',
          'Przekaźnik brzęczy: słaba masa cewki albo napięcie sterujące „pływające” przez żarówkę. Pewna masa pinu 85 i wpięcie pinu 86 wprost w obwód 11 przy lampie.',
        ],
      },
    ],
    toolNames: ['Lampka próbna 12 V', 'Multimetr samochodowy'],
    partIds: ['przekaznik-40a', 'bezpiecznik-inline'],
    links: [L.diagnoza, L.usterki],
    answers: [
      { label: 'Wracam do fabryki', next: 'R6' },
    ],
    sources: [`${GM4}, s. 8-133 (system check), 8-216–8-218 (obwody, DRL, 17 A)`, FORUM],
  },
  R9: {
    id: 'R9', kind: 'solution',
    title: 'Rozwiązanie: wyłącznik odcinający 4-Hi',
    short: 'Jeden szczelny wyłącznik w masie cewki przywraca fabryczną logikę świateł.',
    level: 'z narzędziami',
    sections: [
      {
        heading: 'Montaż i użycie',
        steps: [
          'Wstaw wodoodporny wyłącznik samochodowy w szereg z przewodem masy cewki (pin 85) albo sygnału sterującego (pin 86). Prąd cewki jest mały, więc wyłącznik nie dźwiga prądu lamp.',
          'Umieść go tak, by dało się go przełączyć bez demontażu, ale nie przypadkowo: przy przekaźniku na błotniku albo w kabinie, z opisem.',
          'Wyłącznik OFF = fabryczna logika (drogowe bez mijania). ON = 4-Hi. Przetestuj obie pozycje pełną sekwencją przełączania.',
          'Wyłącznik nie zastępuje homologacji lamp ani ustawienia świateł. To tylko szybki powrót do fabryki, np. przed badaniem technicznym albo gdy diagnosta ma wątpliwości.',
        ],
      },
    ],
    partIds: ['wylacznik-4hi', 'zlaczki', 'peszel'],
    toolNames: ['Zaciskarka do złączek', 'Lampka próbna 12 V'],
    links: [L.przeglady, L.swiatlaEu],
    answers: [
      { label: 'Test końcowy w obu pozycjach', next: 'T9' },
    ],
    sources: [PRAWO, `${GM4}, s. 8-133 (fabryczna logika)`],
  },
};
