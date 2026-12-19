import type { GuideGraphic, GuideNode, GuidePart, GuideTool, GuideValue } from './guide-tree';

/**
 * Przewodnik Paliwo CSFI — drzewko decyzyjne dla Vortec 4.3 L35 / 5.0 L30 /
 * 5.7 L31 (1996–2000), z naciskiem na rocznik 1999. Treść własnymi słowami
 * na podstawie manuala GM 1999 tom 2 i biuletynu TSB 00-06-04-003B (kopia);
 * przy wartościach podano dokument i stronę.
 * Ceny świadomie nie są pokazywane (nie zweryfikowano ich na Amazon.de).
 */

export const PALIWO_GRAPHICS: Record<string, GuideGraphic> = {
  uklad: {
    id: 'uklad',
    src: '/paliwo-illustrations/uklad-csfi.svg',
    alt: 'Ilustracja techniczna układu paliwowego CSFI: zbiornik z pompą, filtr w linii, przewody zasilania i powrotu, kolektor z centralnym wtryskiem i manometr na porcie testowym',
    plate: 'CSFI · UKŁAD PALIWOWY',
    view: 'Schemat układu',
    caption: 'Pompa w zbiorniku tłoczy paliwo przez filtr do centralnego korpusu CSFI; nadmiar wraca przewodem powrotnym do zbiornika.',
    legend: ['Zbiornik z pompą i pływakiem', 'Filtr paliwa w linii', 'Przewody zasilania i powrotu', 'Korpus CSFI i manometr na porcie testowym'],
  },
  pompa: {
    id: 'pompa',
    src: '/paliwo-illustrations/pompa-przekaznik.svg',
    alt: 'Ilustracja techniczna modułu pompy paliwa w zbiorniku z sitkiem i pływakiem oraz przekaźnika i bezpiecznika',
    plate: 'POMPA W ZBIORNIKU + PRZEKAŹNIK',
    view: 'Widok 3/4',
    caption: 'Moduł pompy z sitkiem i czujnikiem poziomu siedzi w zbiorniku; zasilanie idzie przez bezpiecznik ECM B i przekaźnik pompy.',
    legend: ['Moduł pompy z kołnierzem i złączem', 'Sitko (strainer) na ssaniu pompy', 'Pływak czujnika poziomu paliwa', 'Przekaźnik pompy i bezpiecznik ECM B'],
  },
  regulator: {
    id: 'regulator',
    src: '/paliwo-illustrations/regulator.svg',
    alt: 'Ilustracja techniczna przekroju korpusu CSFI z membranowym regulatorem ciśnienia, sprężyną i pierścieniem zabezpieczającym',
    plate: 'REGULATOR CIŚNIENIA CSFI',
    view: 'Przekrój poglądowy',
    caption: 'Regulator jest wkładką membranową w korpusie CSFI pod górnym kolektorem; trzyma go pierścień zabezpieczający.',
    legend: ['Korpus centralny CSFI', 'Wkładka regulatora z membraną i sprężyną', 'Pierścień zabezpieczający (retainer)', 'Przewody zasilania, powrotu i rurki wtrysków'],
  },
  poppet: {
    id: 'poppet',
    src: '/paliwo-illustrations/poppet-mfi.svg',
    alt: 'Ilustracja techniczna porównania wtrysku CSFI z zaworkami poppet i konwersji MFI z elektronicznymi wtryskiwaczami na końcach rurek',
    plate: 'POPPET CSFI vs KONWERSJA MFI',
    view: 'Plansza porównawcza',
    caption: 'Po lewej oryginał CSFI: rurki kończą się zaworkami poppet otwieranymi ciśnieniem. Po prawej konwersja MFI: na końcach rurek prawdziwe wtryskiwacze elektroniczne.',
    legend: ['CSFI — korpus centralny i rurki', 'Zaworek poppet: kulka i sprężyna (przekrój)', 'MFI — wtryskiwacze elektroniczne na końcach rurek', 'Kolektor dolotowy — ten sam przy konwersji'],
  },
};

export const PALIWO_PARTS: GuidePart[] = [
  {
    id: 'filtr-gf652', name: 'Filtr paliwa w linii', number: 'ACDelco GF652', gmNumber: '25171792',
    fitment: 'Vortec 1996–2000 (zastępuje GF626 i GF481)',
    note: 'Numer fabryczny z instrukcji obsługi 1998/1999 to AC GF626; GF652 to późniejszy zamiennik. Gwinty M16×1,5 z obu stron.',
    asin: 'B000C9SR90', search: 'ACDelco GF652 fuel filter',
  },
  {
    id: 'filtr-oring', name: 'O-ring przewodu filtra paliwa', number: 'GM 22514722',
    fitment: 'metalowe przewody przy filtrze paliwa',
    note: 'Wymień, gdy stary o-ring jest spłaszczony albo przewód cieknie po wymianie filtra. Numer z katalogów części.',
    search: 'GM 22514722 fuel filter o-ring',
  },
  {
    id: 'regulator', name: 'Zestaw regulatora ciśnienia paliwa z klipsami', number: 'GM 19210686',
    fitment: 'CSFI 4.3 / 5.0 / 5.7, 1996–2000',
    note: 'Regulator siedzi w korpusie CSFI pod górnym kolektorem — do wymiany trzeba zdjąć górny kolektor.',
    asin: 'B005OVBYH8', search: 'GM 19210686 fuel pressure regulator kit',
  },
  {
    id: 'mfi-v8', name: 'Zestaw konwersji MFI V8 (cały „pająk")', number: 'ACDelco 217-3029', gmNumber: '93441235 / 89060440',
    fitment: 'Vortec 5.0 L30 i 5.7 L31, 1996–2000',
    note: 'Konwersja CSFI→MFI z TSB 00-06-04-003B: wymienia się cały korpus, nie pojedyncze wtryski. Sprawdź, czy zestaw zawiera wspornik i uszczelki.',
    asin: 'B000NW8EU8', search: 'ACDelco 217-3029 fuel injector kit',
  },
  {
    id: 'mfi-v6', name: 'Zestaw konwersji MFI V6 (cały „pająk")', number: 'ACDelco 217-3028', gmNumber: '12568332 / 89060439',
    fitment: 'Vortec 4.3 L35, 1996–2000',
    note: 'Nie mylić z zestawem V8 217-3029 — inna liczba rurek i inny korpus.',
    asin: 'B000NW8ES0', search: 'ACDelco 217-3028 fuel injector kit',
  },
  {
    id: 'mfi-uszczelki-v8', name: 'Zestaw uszczelek konwersji MFI V8', number: 'GM 17113206',
    fitment: 'konwersja CSFI→MFI, V8 5.0/5.7',
    note: 'Numer z listy części TSB 00-06-04-003B. Część zestawów 217-3029 zawiera uszczelki — sprawdź zawartość przed dokupieniem.',
    search: 'GM 17113206 seal kit MFI',
  },
  {
    id: 'mfi-uszczelki-v6', name: 'Zestaw uszczelek konwersji MFI V6', number: 'GM 17113215',
    fitment: 'konwersja CSFI→MFI, V6 4.3',
    note: 'Numer z listy części TSB 00-06-04-003B.',
    search: 'GM 17113215 seal kit MFI',
  },
  {
    id: 'mfi-wspornik', name: 'Wspornik korpusu MFI', number: 'GM 93442096 (V8) / 88894355 (V6)',
    fitment: 'konwersja CSFI→MFI',
    note: 'Numery z TSB 00-06-04-003B. Zestawy ACDelco zwykle zawierają wspornik — sprawdź zawartość.',
    search: 'GM 93442096 bracket MFI injector',
  },
  {
    id: 'pompa-modul', name: 'Moduł pompy paliwa z czujnikiem poziomu', number: 'ACDelco MU1748',
    fitment: 'Suburban 1998–1999 5.7 (bez opcji K55)',
    note: 'Uwaga: numer zależy od nadwozia, zbiornika i opcji K55 — inne wersje (pickup, Tahoe, K55) mają inne moduły. Dopasuj po VIN i RPO, nie po samym silniku.',
    asin: 'B001S2TQ0O', search: 'ACDelco MU1748 fuel pump module',
  },
  {
    id: 'pompa-ep381', name: 'Sama pompa paliwa (wkład do zespołu nadawczego)', number: 'ACDelco EP381', gmNumber: '25163473',
    fitment: 'Vortec 1996–1997 (starszy zespół nadawczy)',
    note: 'Od 1998 zwykle wymienia się cały moduł „bucket" (np. MU1748 dla Suburbana). Sprawdź rocznik i budowę zespołu przed zamówieniem.',
    asin: 'B000C9SHOU', search: 'ACDelco EP381 electric fuel pump',
  },
  {
    id: 'przekaznik', name: 'Przekaźnik pompy paliwa', number: 'ACDelco D1786C',
    fitment: 'skrzynka bezpieczników/przekaźników pod maską (opis na pokrywie)',
    note: 'Porównaj oznaczenia i układ nóżek ze starym przekaźnikiem przed montażem. Numer z katalogów części, nie z manuala GM.',
    search: 'ACDelco D1786C relay GM',
  },
  {
    id: 'bezpiecznik-ecmb', name: 'Bezpiecznik ECM B 20 A', number: 'bezpiecznik 20 A',
    fitment: 'skrzynka pod maską, pozycja ECM B',
    note: 'Zasilanie obwodu pompy. Przepalony bezpiecznik wymieniaj dopiero po znalezieniu przyczyny zwarcia.',
    search: 'automotive blade fuse 20A assortment',
  },
  {
    id: 'uszczelka-plenum', name: 'Zestaw uszczelek górnego kolektora (plenum)', number: 'Fel-Pro MS90269',
    fitment: 'Vortec 5.0 / 5.7, 1996–2000',
    note: 'Potrzebny przy regulatorze i konwersji MFI — górny kolektor i tak schodzi. Dla 4.3 dobierz zestaw po silniku.',
    search: 'Fel-Pro MS90269 plenum gasket set',
  },
];

export const PALIWO_TOOLS: GuideTool[] = [
  { name: 'Manometr ciśnienia paliwa z przyłączem Schrader', search: 'fuel pressure gauge GM Schrader', note: 'Zakres do min. 100 psi; norma CSFI 60–66 psi.' },
  { name: 'Skaner OBD-II (kody, korekty paliwowe, liczniki misfire)', search: 'OBD2 scanner live data fuel trim' },
  { name: 'Miernik napięcia (multimetr)', search: 'digital multimeter automotive' },
  { name: 'Lampka testowa 12 V z przewodami', search: 'automotive test light 12V', note: 'Do testów zasilania przekaźnika i pompy.' },
  { name: 'Klucze do przewodów paliwowych (flare nut)', search: 'flare nut wrench set metric', note: 'Nakrętki filtra dokręca się na 27 N·m.' },
  { name: 'Gaśnica proszkowa klasy B', search: 'fire extinguisher class B', note: 'Manual GM wymaga jej przy pracy przy paliwie.' },
  { name: 'Pojemnik zatwierdzony na benzynę', search: 'approved gasoline container', note: 'Do odpowietrzania manometru i spuszczania paliwa.' },
  { name: 'Okulary ochronne i rękawice nitrylowe', search: 'safety glasses nitrile gloves automotive' },
  { name: 'Podnośnik i kobyłki / podpora zbiornika', search: 'transmission jack fuel tank support', note: 'Do opuszczania zbiornika przy wymianie pompy.' },
  { name: 'Zawory odcinające do izolacji ciśnienia (J 42873)', search: 'fuel line shut off adapter J 42873', note: 'Narzędzie specjalne GM do rozdzielenia strony zbiornika i silnika.' },
];

const GM99 = 'Manual serwisowy GM 1999 C/K Truck, tom 2 (GMT/99-CK-2)';
const TSB = 'Biuletyn GM TSB 00-06-04-003B z 30.01.2003 (kopia tekstu, streszczona własnymi słowami)';
const KATALOG = 'Katalogi części (numery części i ASIN zweryfikowane w indeksie wyszukiwarki, nie w manualu GM)';

export const PALIWO_NODES: Record<string, GuideNode> = {
  P0: {
    id: 'P0', kind: 'start',
    title: 'Co dzieje się z Twoim autem?',
    short: 'Wybierz objaw. Drzewko poprowadzi Cię pomiarem ciśnienia paliwa do rozwiązania.',
    graphic: 'uklad',
    sections: [
      {
        heading: 'Jak działa paliwo w CSFI (1996–2000)',
        body: [
          'Pompa elektryczna w zbiorniku tłoczy paliwo przez filtr w linii do centralnego korpusu CSFI („pająka") w kolektorze dolotowym. Z korpusu rurki prowadzą do zaworków poppet przy każdym cylindrze, a regulator w korpusie trzyma ciśnienie; nadmiar paliwa wraca do zbiornika.',
          'Układ jest bardzo wrażliwy na ciśnienie: zaworek poppet otwiera się dopiero przy ok. 40 psi, więc spadek z normy 60–66 psi szybko daje trudny rozruch, wypadanie zapłonów i kody ubogiej mieszanki.',
        ],
        bullets: [
          'Zakres: Vortec 4.3 L35, 5.0 L30 i 5.7 L31 z CSFI. Nie TBI 1988–1995 (niższe ciśnienie) i nie 7.4 L29 (inny wtrysk SFI).',
          'Zasada drzewka: najpierw manometr, potem część. Pompa, regulator i wtryski dają podobne objawy.',
          'Praca przy paliwie: gaśnica klasy B pod ręką, wentylacja, zero otwartego ognia, ciśnienie odciążone przed rozpinaniem przewodów.',
        ],
      },
    ],
    codes: ['P0171', 'P0174', 'P0300'],
    links: [
      { href: '/silniki/5-7-vortec-l31', label: 'Karta silnika L31 5.7 Vortec' },
      { href: '/silniki/5-0-vortec-l30', label: 'Karta silnika L30 5.0 Vortec' },
      { href: '/silniki/4-3-vortec-l35', label: 'Karta silnika L35 4.3 Vortec' },
      { href: '/poradniki/zaplon', label: 'Przewodnik: zapłon Vortec' },
      { href: '/diagnoza', label: 'Diagnoza objawów' },
    ],
    answers: [
      { label: 'Trudno odpala / długo kręci / nie odpala', next: 'A1' },
      { label: 'Nierówno pracuje, szarpie, wypada zapłon (misfire)', next: 'A2' },
      { label: 'Gaśnie, waha się przy przyspieszaniu, brak mocy', next: 'A3' },
      { label: 'Świeci Check Engine — mam kod', next: 'A4' },
    ],
    sources: [`${GM99}, s. 6-941 i 6-1546–6-1555 (opis CSFI)`],
  },
  A1: {
    id: 'A1', kind: 'question',
    title: 'Trudny rozruch — kiedy dokładnie?',
    short: 'Moment rozruchu zawęża przyczynę: po postoju, zawsze, czy z czarnym dymem.',
    sections: [
      {
        heading: 'Trzy różne historie',
        bullets: [
          'Długo kręci po postoju, potem pracuje normalnie — ciśnienie ucieka po wyłączeniu: zawór zwrotny pompy, regulator albo cieknący poppet.',
          'Nie odpala wcale — najpierw słychać, czy pompa pracuje przez 2 sekundy po włączeniu zapłonu.',
          'Odpala z czarnym dymem i zapachem benzyny — za dużo paliwa: cieknący regulator/poppet zalewa kolektor.',
        ],
      },
    ],
    links: [{ href: '/diagnoza', label: 'Diagnoza — ścieżka „Nie odpala"' }],
    answers: [
      { label: 'Długo kręci po postoju, potem OK', next: 'H1' },
      { label: 'Nie odpala wcale, kręci normalnie', next: 'E1' },
      { label: 'Czarny dym / zapach benzyny przy rozruchu', next: 'K5' },
      { label: 'Nie wiem — zmierzmy ciśnienie', next: 'C1' },
    ],
    sources: [`${GM99}, s. 6-1344 (tabela Hard Start) i 6-938 (obwód przekaźnika pompy)`],
  },
  A2: {
    id: 'A2', kind: 'info',
    title: 'Nierówna praca i wypadanie zapłonów',
    short: 'Misfire w CSFI to często paliwo, ale zapłon sprawdza się równolegle.',
    sections: [
      {
        heading: 'Objawy i kolejność',
        bullets: [
          'Nierówny bieg jałowy, szarpanie, czasem migająca kontrolka przy silnym wypadaniu.',
          'Zatkany zaworek poppet daje wypadanie zwłaszcza po zimnym starcie — to temat biuletynu TSB 00-06-04-003B.',
          'Niskie ciśnienie paliwa daje wypadanie losowe i kody ubogiej mieszanki jednocześnie.',
          'Nie pomijaj zapłonu: kopułka, palec, przewody i świece dają identyczne objawy.',
        ],
      },
    ],
    codes: ['P0300', 'P0171', 'P0174'],
    links: [
      { href: '/poradniki/zaplon', label: 'Przewodnik: zapłon Vortec (P0300)' },
      { href: '/diagnoza', label: 'Diagnoza objawów — szarpie, gaśnie' },
    ],
    answers: [
      { label: 'Odczytaj kody OBD', next: 'K1' },
      { label: 'Zmierz ciśnienie paliwa', next: 'C1' },
    ],
    sources: [TSB, `${GM99}, s. 6-941–6-947 (diagnostyka układu paliwowego)`],
  },
  A3: {
    id: 'A3', kind: 'info',
    title: 'Gaśnie, waha się, brak mocy',
    short: 'Rozstrzyga, czy problem jest na biegu jałowym, pod obciążeniem, czy na gorąco.',
    sections: [
      {
        heading: 'Wskazówki',
        bullets: [
          'Wahanie i gaśnięcie przy przyspieszaniu — ciśnienie spada pod obciążeniem: filtr, sitko pompy, słaba pompa albo spadek napięcia na pompie.',
          'Gaśnięcie na biegu jałowym — regulator, nieszczelność podciśnienia, IAC albo uboga mieszanka.',
          'Gaśnięcie tylko na gorąco i brak iskry — to częściej zapłon (ICM, cewka, CKP) niż paliwo.',
        ],
      },
    ],
    links: [{ href: '/poradniki/zaplon', label: 'Przewodnik: zapłon — gaśnie po nagrzaniu' }],
    answers: [{ label: 'Kiedy to się dzieje?', next: 'G1' }],
    sources: [`${GM99}, s. 6-1348 (Hesitation, Sag, Stumble) i 6-942 (ciśnienie pod obciążeniem)`],
  },
  A4: {
    id: 'A4', kind: 'info',
    title: 'Świeci Check Engine — mam kod błędu',
    short: 'Kod od razu zawęża drzewo. Zapisz kody i ramkę zamrożoną przed kasowaniem.',
    sections: [
      {
        heading: 'Kody paliwowe CSFI',
        bullets: [
          'P0171 / P0174 — uboga mieszanka, bank 1 / bank 2 (korekta paliwowa za wysoka).',
          'P0172 / P0175 — bogata mieszanka, bank 1 / bank 2.',
          'P0300 — wypadanie zapłonów losowe; skrajnie uboga mieszanka też je wywołuje.',
        ],
      },
    ],
    codes: ['P0171', 'P0174', 'P0172', 'P0175', 'P0300'],
    toolNames: ['Skaner OBD-II (kody, korekty paliwowe, liczniki misfire)'],
    answers: [{ label: 'Wybierz kod', next: 'K1' }],
    sources: [`${GM99}, s. 6-1123–6-1140 (P0171–P0175)`],
  },
  H1: {
    id: 'H1', kind: 'check', level: 'każdy',
    title: 'Długo kręci po postoju — test dobicia ciśnienia',
    short: 'Kilka cykli zapłonu przed rozruchem: pomaga czy nie?',
    sections: [
      {
        heading: 'Wykonanie',
        steps: [
          'Po dłuższym postoju włącz zapłon na 2 sekundy (pompa dobija ciśnienie), wyłącz i powtórz 2–3 razy.',
          'Dopiero potem kręć rozrusznikiem.',
          'Odpala od razu — ciśnienie uciekało po wyłączeniu silnika: zawór zwrotny pompy, regulator albo cieknący wtrysk/poppet.',
          'Bez poprawy — zmierz ciśnienie manometrem, przyczyna może być inna (iskra, czujnik ECT, kompresja).',
        ],
      },
      {
        heading: 'Dlaczego tak się dzieje',
        body: ['Uszkodzony zawór zwrotny pompy pozwala paliwu spłynąć z przewodów do zbiornika po zatrzymaniu silnika. Ten sam efekt daje cieknący regulator albo poppet, który nie domyka się po wyłączeniu — wtedy bywa też czarny dym przy rozruchu.'],
      },
    ],
    answers: [
      { label: 'Dobijanie pomaga — ciśnienie ucieka', next: 'C4' },
      { label: 'Bez poprawy — pomiar ciśnienia', next: 'C1' },
    ],
    sources: [`${GM99}, s. 6-1344 (zawór zwrotny pompy) i 6-941 (dobijanie 2 s)`],
  },
  G1: {
    id: 'G1', kind: 'question',
    title: 'Kiedy gaśnie albo traci moc?',
    short: 'Pod obciążeniem, na biegu jałowym, czy tylko na gorąco?',
    sections: [{ heading: 'Objawy', bullets: ['Wahanie przy przyspieszaniu.', 'Gaśnięcie na biegu jałowym.', 'Gaśnięcie po nagrzaniu.'] }],
    answers: [
      { label: 'Pod obciążeniem / przy przyspieszaniu', next: 'C1', note: 'ciśnienie spada przy przepływie' },
      { label: 'Na biegu jałowym', next: 'K2', note: 'uboga mieszanka i podciśnienie' },
      { label: 'Tylko na gorąco, potem nie odpala', next: 'R8', note: 'najpierw iskra na gorąco' },
    ],
    sources: [`${GM99}, s. 6-1348 i 6-942`],
  },
  E1: {
    id: 'E1', kind: 'check', level: 'każdy',
    title: 'Nie odpala — czy pompa pracuje po włączeniu zapłonu?',
    short: 'VCM włącza pompę na 2 sekundy po włączeniu zapłonu. Słychać ją przy zbiorniku.',
    graphic: 'pompa',
    sections: [
      {
        heading: 'Nasłuchiwanie i bezpiecznik',
        steps: [
          'W cichym miejscu włącz zapłon (bez rozruchu) i słuchaj przy zbiorniku: pompa ma pracować ok. 2 sekundy i ucichnąć.',
          'Uwaga: pompa pracuje też 2 sekundy po wyłączeniu zapłonu — to normalne zachowanie VCM, nie usterka.',
          'Pompy nie słychać: sprawdź bezpiecznik ECM B 20 A w skrzynce pod maską. Przepalony — nie wymieniaj w ciemno, najpierw znajdź zwarcie.',
          'Bezpiecznik cały: zamień przekaźnik pompy z identycznym przekaźnikiem z tej samej skrzynki (opis na pokrywie) i powtórz nasłuchiwanie.',
          'Pompa pracuje, a silnik nie zapala: zmierz ciśnienie — sama praca pompy nie znaczy, że daje 60–66 psi.',
        ],
      },
    ],
    values: [
      { label: 'Dobijanie pompy po włączeniu zapłonu', value: 'ok. 2 s', source: 'GM 1999 tom 2, s. 6-941' },
      { label: 'Bezpiecznik ECM B', value: '20 A', source: 'GM 1999 tom 2, s. 6-898' },
    ],
    partIds: ['bezpiecznik-ecmb', 'przekaznik'],
    toolNames: ['Lampka testowa 12 V z przewodami', 'Miernik napięcia (multimetr)'],
    links: [
      { href: '/diy/wymiana-przekaznika-pompy', label: 'DIY: wymiana przekaźnika pompy' },
      { href: '/diagnoza', label: 'Diagnoza — ścieżka „Nie odpala"' },
    ],
    answers: [
      { label: 'Pompa pracuje — zmierz ciśnienie', next: 'C1' },
      { label: 'Pompa milczy, bezpiecznik/przekaźnik OK', next: 'E2' },
      { label: 'Pompa pracuje bez przerwy przy wyłączonym zapłonie', next: 'E2', note: 'sklejony przekaźnik / zwarcie' },
    ],
    sources: [`${GM99}, s. 6-938–6-940 (obwód przekaźnika pompy) i 6-1428 (wymiana przekaźnika)`],
  },
  E2: {
    id: 'E2', kind: 'check', level: 'warsztat',
    title: 'Obwód pompy: zasilanie, sterowanie, masa',
    short: 'Testy lampką na gnieździe przekaźnika dzielą obwód na części — bez zgadywania.',
    graphic: 'pompa',
    sections: [
      {
        heading: 'Kolejność z manuala (własnymi słowami)',
        steps: [
          'Skanerem wymuś włączenie przekaźnika pompy. Pompa rusza — obwód jest sprawny, szukaj w ciśnieniu i wtrysku.',
          'Nie rusza: wyjmij przekaźnik i zmostkuj przewodem z bezpiecznikiem zacisk zasilania pompy z zaciskiem zasilania po zapłonie. Pompa rusza — zasilanie, pompa i jej masa są OK, winne sterowanie albo przekaźnik.',
          'Lampką testową sprawdź na gnieździe przekaźnika: zasilanie po zapłonie, sterowanie z VCM przy wymuszeniu skanerem oraz masę cewki przekaźnika.',
          'Sterowanie i masa są, a pompa nie rusza po mostku: sprawdź napięcie na złączu przy zbiorniku i masę pompy; dopiero potem samą pompę.',
          'Pompa pracuje przy wyłączonym zapłonie: wyjmij przekaźnik. Przestała — przekaźnik sklejony albo zwarcie sterowania. Pracuje dalej — zwarcie zasilania pompy do plusa.',
        ],
      },
      {
        heading: 'Uwagi',
        bullets: [
          'Niskie napięcie na pompie (skorodowane złącza, słaba masa) daje niskie ciśnienie mimo sprawnej pompy.',
          'Nie podawaj napięcia na pompę „na krótko" bez bezpiecznika w przewodzie mostkującym.',
        ],
      },
    ],
    partIds: ['przekaznik', 'bezpiecznik-ecmb'],
    toolNames: ['Lampka testowa 12 V z przewodami', 'Miernik napięcia (multimetr)', 'Skaner OBD-II (kody, korekty paliwowe, liczniki misfire)'],
    links: [{ href: '/diy/wymiana-przekaznika-pompy', label: 'DIY: wymiana przekaźnika pompy' }],
    answers: [
      { label: 'Winny przekaźnik / bezpiecznik / obwód', next: 'R2' },
      { label: 'Zasilanie i masa OK, pompa nie pracuje', next: 'R3' },
      { label: 'Brak sterowania z VCM / nie wiadomo', next: 'R9' },
    ],
    sources: [`${GM99}, s. 6-938–6-940`],
  },
  C1: {
    id: 'C1', kind: 'check', level: 'z narzędziami',
    title: 'Pomiar ciśnienia paliwa — test główny CSFI',
    short: 'Manometr na porcie testowym: 60–66 psi przy pracującej pompie, trzymanie 55–60 psi.',
    graphic: 'uklad',
    sections: [
      {
        heading: 'Bezpieczeństwo i odciążenie ciśnienia',
        steps: [
          'Gaśnica klasy B pod ręką, dobra wentylacja, okulary. Odłącz ujemny przewód akumulatora przy rozpinaniu przewodów.',
          'Poluzuj korek wlewu, żeby spuścić ciśnienie par ze zbiornika.',
          'Owiń przyłącze testowe szmatką, podepnij manometr, wężyk odpowietrzający włóż do pojemnika na benzynę i otwórz zawór manometru — tak odciążasz układ przed pracą.',
          'Pamiętaj: pompa dobija jeszcze 2 sekundy po wyłączeniu zapłonu. Przewody muszą być szczelne, zanim włączysz zapłon.',
        ],
      },
      {
        heading: 'Pomiar',
        steps: [
          'Podepnij manometr do portu testowego przy kolektorze, odpowietrz go do pojemnika.',
          'Włącz zapłon bez rozruchu (pompa pracuje 2 s) albo wymuś pompę skanerem. Przy pracującej pompie ma być 60–66 psi (415–455 kPa). Może trzeba włączyć zapłon kilka razy, żeby uzyskać maksimum.',
          'Po zatrzymaniu pompy ciśnienie może lekko opaść, potem ma trzymać się w zakresie 55–60 psi (379–413 kPa) i nie spadać dalej.',
          'Na rozgrzanym biegu jałowym ciśnienie jest niższe przez podciśnienie na regulatorze: norma z tabeli P0171 to 55–60 psi; szybkie otwarcie przepustnicy ma je podnieść w stronę górnej granicy zakresu.',
          'Nigdy nie przekraczaj 75 psi (517 kPa) przy testach — grozi uszkodzeniem regulatora.',
        ],
      },
    ],
    values: [
      { label: 'Ciśnienie przy pracującej pompie, silnik wyłączony', value: '60–66 psi (415–455 kPa)', source: 'GM 1999 tom 2, s. 6-941 i 6-1555' },
      { label: 'Trzymanie po zatrzymaniu pompy', value: '55–60 psi (379–413 kPa), bez dalszego spadku', source: 'GM 1999 tom 2, s. 6-943' },
      { label: 'Bieg jałowy, silnik rozgrzany', value: '55–60 psi (379–413 kPa)', source: 'GM 1999 tom 2, s. 6-1126' },
      { label: 'Maksimum przy testach', value: 'nie przekraczać 75 psi (517 kPa)', source: 'GM 1999 tom 2, s. 6-942' },
      { label: 'Otwarcie zaworka poppet', value: 'ok. 40 psi (280 kPa)', source: 'GM 1999 tom 2, s. 6-1555' },
    ],
    toolNames: ['Manometr ciśnienia paliwa z przyłączem Schrader', 'Gaśnica proszkowa klasy B', 'Pojemnik zatwierdzony na benzynę', 'Okulary ochronne i rękawice nitrylowe'],
    codes: ['P0171', 'P0174'],
    links: [
      { href: '/pojemnosci', label: 'Pojemności i płyny GMT400' },
      { href: '/baza/cisnienie-paliwa-tbi-csfi-sfi-wartosci-i-test-instrukcja-serwisowa-gm-1996-i-199', label: 'Baza wiedzy: ciśnienie paliwa TBI/CSFI/SFI' },
    ],
    answers: [
      { label: '60–66 psi i trzyma 55–60 psi', next: 'C5', note: 'ciśnienie OK — wtryski i korekty' },
      { label: 'Za niskie (poniżej 60 psi)', next: 'C2' },
      { label: 'Za wysokie (powyżej 66 psi)', next: 'C3' },
      { label: 'Dobija, ale spada po wyłączeniu pompy', next: 'C4' },
      { label: 'Brak ciśnienia / pompa nie pracuje', next: 'E1' },
    ],
    sources: [`${GM99}, s. 6-941–6-947 i 6-1428 (odciążenie ciśnienia)`],
  },
  C2: {
    id: 'C2', kind: 'check', level: 'warsztat',
    title: 'Ciśnienie za niskie — filtr, pompa czy regulator?',
    short: 'Poniżej 55 psi na jałowym silnik pracuje ubogo; poniżej ok. 44 psi zwykle gaśnie.',
    sections: [
      {
        heading: 'Trzy obszary z manuala',
        bullets: [
          'Ciśnienie regulowane, ale za niskie: za mało paliwa przy wtryskach — uboga mieszanka, trudny zimny rozruch, brak mocy, kody.',
          'Ograniczony przepływ: zapchany filtr, sitko pompy albo przewód. Objaw typowy: ciśnienie spada dopiero podczas jazdy, silnik szarpie i gaśnie.',
          'Nieszczelny albo zanieczyszczony regulator: układ nie osiąga ciśnienia regulowanego.',
        ],
      },
      {
        heading: 'Kolejność sprawdzeń',
        steps: [
          'Najpierw filtr paliwa i jego wiek: interwał fabryczny to 30 000 mil (48 000 km). Zapchany filtr sprawdź też od środka zbiornika — brud w filtrze znaczy brud w zbiorniku.',
          'Sprawdź napięcie i masę pompy pod obciążeniem oraz sitko pompy i przewód elastyczny w zbiorniku.',
          'Test rozstrzygający (warsztat): stopniowo ograniczaj powrót paliwa przy pracującej pompie. Ciśnienie rośnie powyżej 66 psi — pompa daje radę, winny regulator. Nie rośnie — pompa, jej zasilanie, sitko albo ograniczenie zasilania. Nie przekraczaj 75 psi.',
          'Sprawdź też, czy zamontowana pompa jest właściwa dla tego auta — pompa od TBI nie da ciśnienia CSFI.',
        ],
      },
    ],
    values: [
      { label: 'Za niskie na biegu jałowym', value: 'poniżej 55 psi (379 kPa) — praca uboga', source: 'GM 1999 tom 2, s. 6-942' },
      { label: 'Granica pracy silnika', value: 'ok. 44 psi (300 kPa) — zwykle gaśnie', source: 'GM 1999 tom 2, s. 6-942' },
      { label: 'Test ograniczenia powrotu', value: 'ciśnienie ma wzrosnąć powyżej 66 psi, max 75 psi', source: 'GM 1999 tom 2, s. 6-942 i 6-946' },
      { label: 'Interwał filtra paliwa', value: '30 000 mil (48 000 km)', source: 'Instrukcja obsługi Chevrolet 1999 (OM99)' },
    ],
    partIds: ['filtr-gf652'],
    toolNames: ['Manometr ciśnienia paliwa z przyłączem Schrader', 'Miernik napięcia (multimetr)'],
    answers: [
      { label: 'Filtr stary / zapchany', next: 'R1' },
      { label: 'Po ograniczeniu powrotu ciśnienie rośnie — regulator', next: 'R4' },
      { label: 'Ciśnienie nie rośnie — pompa / zasilanie / sitko', next: 'R3' },
      { label: 'Nie mogę wykonać testu powrotu', next: 'R9' },
    ],
    sources: [`${GM99}, s. 6-942 i 6-945–6-947`],
  },
  C3: {
    id: 'C3', kind: 'check', level: 'warsztat',
    title: 'Ciśnienie za wysokie — powrót czy regulator?',
    short: 'Powyżej 66 psi przy pracującej pompie: zatkany powrót albo uszkodzony regulator.',
    graphic: 'regulator',
    sections: [
      {
        heading: 'Rozdzielenie przyczyn',
        steps: [
          'Odciąż ciśnienie, odepnij przewód powrotny w komorze silnika i skieruj go wężykiem do pojemnika na benzynę.',
          'Wymuś pracę pompy i obserwuj manometr: ciśnienie wraca do 60–66 psi — ograniczenie jest w przewodzie powrotnym do zbiornika.',
          'Ciśnienie nadal za wysokie — obejrzyj wylot powrotu przy kolektorze; bez ograniczenia winny jest regulator.',
          'Za wysokie ciśnienie daje bogatą mieszankę, zapach paliwa i kody P0172/P0175.',
        ],
      },
    ],
    values: [{ label: 'Norma przy pracującej pompie', value: '60–66 psi (415–455 kPa)', source: 'GM 1999 tom 2, s. 6-941' }],
    toolNames: ['Manometr ciśnienia paliwa z przyłączem Schrader', 'Pojemnik zatwierdzony na benzynę'],
    codes: ['P0172', 'P0175'],
    answers: [
      { label: 'Ograniczenie przewodu powrotnego', next: 'R7' },
      { label: 'Powrót drożny — regulator', next: 'R4' },
    ],
    sources: [`${GM99}, s. 6-945 (kroki 13–18 diagnostyki paliwa)`],
  },
  C4: {
    id: 'C4', kind: 'check', level: 'warsztat',
    title: 'Ciśnienie spada po wyłączeniu pompy — gdzie ucieka?',
    short: 'Cztery możliwości: zespół nadawczy w zbiorniku, regulator, wtrysk CSFI albo przewód.',
    sections: [
      {
        heading: 'Izolacja zaworami odcinającymi (warsztat)',
        steps: [
          'Manual rozdziela układ zaworami odcinającymi J 42873 w miejscu filtra i na powrocie przy filtrze. To praca warsztatowa — bez tych zaworów nie zgaduj, tylko zleć izolację.',
          'Zamknięcie zasilania przy filtrze trzyma ciśnienie po stronie silnika — ucieczka jest po stronie zbiornika: zawór zwrotny / zespół nadawczy albo przewód zasilający.',
          'Ciśnienie trzyma dopiero po zamknięciu powrotu — winny regulator, który przepuszcza paliwo do powrotu.',
          'Nie trzyma mimo zamkniętego powrotu — cieknący wtrysk/poppet albo przewód po stronie silnika. Wtrysk sprawdza się testem bilansu i oględzinami przy ciśnieniu.',
          'Zanim rozbierzesz kolektor, obejrzyj przewody i złącza pod autem — wyciek zewnętrzny widać i czuć.',
        ],
      },
      {
        heading: 'Objawy towarzyszące',
        bullets: [
          'Długi rozruch po postoju bez dymu — częściej zawór zwrotny pompy.',
          'Czarny dym i zapach benzyny przy rozruchu — paliwo cieknie do kolektora: regulator albo poppet.',
          'Zapach benzyny pod autem — przewód albo złącze, napraw przed dalszą jazdą.',
        ],
      },
    ],
    values: [{ label: 'Trzymanie po zatrzymaniu pompy', value: '55–60 psi (379–413 kPa), bez dalszego spadku', source: 'GM 1999 tom 2, s. 6-943' }],
    toolNames: ['Manometr ciśnienia paliwa z przyłączem Schrader', 'Zawory odcinające do izolacji ciśnienia (J 42873)'],
    answers: [
      { label: 'Ucieczka po stronie zbiornika — pompa / zawór zwrotny', next: 'R3' },
      { label: 'Trzyma po zamknięciu powrotu — regulator', next: 'R4' },
      { label: 'Cieknący wtrysk / poppet', next: 'T1' },
      { label: 'Wyciek przewodu / złącza', next: 'R7' },
      { label: 'Nie mam zaworów odcinających', next: 'R9' },
    ],
    sources: [`${GM99}, s. 6-941 (przyczyny spadku) i 6-943–6-944 (izolacja)`],
  },
  K1: {
    id: 'K1', kind: 'question', level: 'z narzędziami',
    title: 'Wybierz kod, który pokazuje skaner',
    short: 'Oba banki naraz znaczą przyczynę wspólną; jeden bank — przyczynę miejscową.',
    sections: [
      {
        heading: 'Jak czytać kody korekt',
        bullets: [
          'P0171 + P0174 razem: przyczyna wspólna dla całego silnika — ciśnienie paliwa, MAF, nieszczelność dolotu, filtr.',
          'Tylko P0171 albo tylko P0174: przyczyna jednego banku — nieszczelność wydechu przed sondą, sonda, miejscowa nieszczelność podciśnienia, wtrysk.',
          'P0300 razem z kodami ubogiej mieszanki: najpierw usuń przyczynę ubogiej mieszanki, wypadanie może być skutkiem.',
          'Inne kody (MAF, ECT, sondy) diagnozuj przed kodami korekt — tak każe kolejność z manuala.',
        ],
      },
    ],
    codes: ['P0171', 'P0174', 'P0172', 'P0175', 'P0300'],
    toolNames: ['Skaner OBD-II (kody, korekty paliwowe, liczniki misfire)'],
    answers: [
      { label: 'P0171 + P0174 — oba banki ubogie', next: 'K2' },
      { label: 'Tylko P0171 albo tylko P0174', next: 'K3' },
      { label: 'P0300 — wypadanie zapłonów', next: 'K4' },
      { label: 'P0172 / P0175 — bogata mieszanka', next: 'K5' },
    ],
    sources: [`${GM99}, s. 6-1123–6-1140`],
  },
  K2: {
    id: 'K2', kind: 'check', level: 'z narzędziami',
    title: 'P0171 + P0174 — uboga mieszanka obu banków',
    short: 'Korekta długoterminowa powyżej +20% na jałowym potwierdza ubogą mieszankę.',
    sections: [
      {
        heading: 'Odczyt korekt',
        bullets: [
          'Na rozgrzanym biegu jałowym w pętli zamkniętej odczytaj LTFT obu banków. Powyżej +20% VCM dokłada paliwa, bo mieszanka jest uboga; kod ustawia się przy średniej korekcie krótkoterminowej z 120 sekund.',
          'Korekty wysokie na jałowym, a normalne pod obciążeniem — nieszczelność podciśnienia. Wysokie pod obciążeniem — za mało paliwa albo zaniżony odczyt MAF.',
        ],
      },
      {
        heading: 'Sprawdzenia z manuala (własnymi słowami)',
        steps: [
          'Węże podciśnienia: pęknięcia, zagięcia, złe podłączenie. Przepustnica, kolektor i zawór EGR pod kątem nieszczelności.',
          'Zawór PCV z sprężyną i o-ringiem, układ AIR (jeśli jest), masy VCM i czujników czyste i dokręcone.',
          'Filtr paliwa pod kątem zapchania, paliwo pod kątem wody i zanieczyszczeń.',
          'Ciśnienie paliwa manometrem: 60–66 psi przy pompie, 55–60 psi trzymania i na jałowym. Poza zakresem — gałąź ciśnienia tego drzewka.',
          'Ciśnienie w normie: test bilansu wtryskiwaczy.',
        ],
      },
    ],
    values: [
      { label: 'LTFT na jałowym — próg diagnozy', value: 'powyżej +20%', source: 'GM 1999 tom 2, s. 6-1125' },
      { label: 'Typowe korekty: kod ubogiej / bogatej', value: '+20% / −14% (zakres ±25%)', source: 'GM 1999 tom 2, s. 6-1124' },
      { label: 'Ciśnienie paliwa', value: '60–66 psi; jałowy i trzymanie 55–60 psi', source: 'GM 1999 tom 2, s. 6-1126' },
    ],
    codes: ['P0171', 'P0174'],
    toolNames: ['Skaner OBD-II (kody, korekty paliwowe, liczniki misfire)', 'Manometr ciśnienia paliwa z przyłączem Schrader'],
    links: [
      { href: '/diy/wymiana-uszczelki-kolektora', label: 'DIY: wymiana uszczelki kolektora' },
      { href: '/usterki', label: 'Usterki GMT400' },
    ],
    answers: [
      { label: 'Zmierz ciśnienie paliwa', next: 'C1' },
      { label: 'Ciśnienie w normie — test bilansu wtrysków', next: 'C5' },
      { label: 'Znalazłem nieszczelność dolotu / podciśnienia', next: 'R8' },
    ],
    sources: [`${GM99}, s. 6-1123–6-1127 (P0171) i 6-1132–6-1136 (P0174)`],
  },
  K3: {
    id: 'K3', kind: 'check', level: 'z narzędziami',
    title: 'Jeden bank ubogi — przyczyna miejscowa',
    short: 'Tylko P0171 albo tylko P0174: wydech, sonda, podciśnienie banku albo wtrysk.',
    sections: [
      {
        heading: 'Sprawdzenia',
        steps: [
          'Wydech tego banku przed sondą: nieszczelność wpuszcza tlen i sonda widzi ubogą mieszankę.',
          'Sonda banku: dokręcenie, złącze z dala od wydechu i przewodów zapłonowych, przebieg napięcia na skanerze.',
          'Nieszczelności podciśnienia działające tylko na ten bank.',
          'Ciśnienie paliwa i test bilansu wtryskiwaczy — słaby wtrysk jednego cylindra podnosi korektę całego banku.',
        ],
      },
    ],
    codes: ['P0171', 'P0174'],
    toolNames: ['Skaner OBD-II (kody, korekty paliwowe, liczniki misfire)'],
    links: [{ href: '/diy/wymiana-czujnika-o2', label: 'DIY: wymiana czujnika O2' }],
    answers: [
      { label: 'Test bilansu wtryskiwaczy', next: 'C5' },
      { label: 'Nieszczelność wydechu / sonda / podciśnienie', next: 'R8' },
      { label: 'Zmierz ciśnienie paliwa', next: 'C1' },
    ],
    sources: [`${GM99}, s. 6-1125 (krok 6 diagnozy P0171)`],
  },
  K4: {
    id: 'K4', kind: 'check', level: 'z narzędziami',
    title: 'P0300 — wypadanie zapłonów od strony paliwa',
    short: 'Skrajnie uboga mieszanka wywołuje misfire; zatkany poppet też.',
    sections: [
      {
        heading: 'Kolejność',
        steps: [
          'Odczytaj wszystkie kody i liczniki wypadania per cylinder. Kody P0171/P0174 diagnozuj najpierw.',
          'Zmierz ciśnienie paliwa: za niskie daje wypadanie losowe, zwłaszcza pod obciążeniem.',
          'Ciśnienie w normie, a wypadanie trzyma się cylindra albo pojawia się po zimnym starcie: test bilansu wtryskiwaczy i temat poppetów z TSB.',
          'Równolegle wyklucz zapłon: świece, przewody, kopułka i palec — przewodnik Zapłon prowadzi przez testy iskry.',
          'Wypadanie jednego cylindra po wykluczeniu zapłonu i paliwa: kompresja.',
        ],
      },
    ],
    codes: ['P0300', 'P0301', 'P0171', 'P0174'],
    toolNames: ['Skaner OBD-II (kody, korekty paliwowe, liczniki misfire)', 'Manometr ciśnienia paliwa z przyłączem Schrader'],
    links: [{ href: '/poradniki/zaplon', label: 'Przewodnik: zapłon Vortec (P0300–P0308)' }],
    answers: [
      { label: 'Zmierz ciśnienie paliwa', next: 'C1' },
      { label: 'Ciśnienie OK — test bilansu wtrysków', next: 'C5' },
      { label: 'Objawy jak zatkany poppet po zimnym starcie', next: 'T1' },
      { label: 'Zapłon wygląda na winny', next: 'R8' },
    ],
    sources: [`${GM99}, s. 6-1124 (związek P0171 i P0300)`, TSB],
  },
  K5: {
    id: 'K5', kind: 'check', level: 'z narzędziami',
    title: 'Bogata mieszanka — czarny dym, zapach benzyny, P0172/P0175',
    short: 'Za dużo paliwa: cieknący regulator albo poppet zalewa kolektor od środka.',
    graphic: 'regulator',
    sections: [
      {
        heading: 'Mechanizm',
        body: [
          'Regulator i korpus CSFI siedzą wewnątrz kolektora dolotowego. Nieszczelna membrana regulatora albo niedomykający się poppet wpuszcza benzynę prosto do kolektora — silnik dostaje paliwo poza wtryskiem, korekty idą w minus, a po postoju bywa czarny dym i długi rozruch.',
          'Nadmiar paliwa przy rozruchu manual wiąże też z cieknącymi poppetami; objawem bywa krótki czarny obłok z wydechu.',
        ],
      },
      {
        heading: 'Sprawdzenia',
        steps: [
          'Odczytaj LTFT: wyraźnie ujemne korekty potwierdzają bogatą mieszankę.',
          'Zmierz ciśnienie: za wysokie kieruje do powrotu i regulatora; spadające po wyłączeniu — do izolacji ucieczki.',
          'Obejrzyj świece: mokre, czarne świece jednego banku albo cylindra wskazują miejsce zalewania.',
          'Sprawdź też EVAP purge (zawór otwarty na stałe dokłada oparów) i czujnik ECT (zimny odczyt na ciepłym silniku wzbogaca mieszankę).',
        ],
      },
    ],
    codes: ['P0172', 'P0175'],
    toolNames: ['Skaner OBD-II (kody, korekty paliwowe, liczniki misfire)', 'Manometr ciśnienia paliwa z przyłączem Schrader'],
    answers: [
      { label: 'Zmierz ciśnienie paliwa', next: 'C1' },
      { label: 'Ciśnienie spada po wyłączeniu — izolacja', next: 'C4' },
      { label: 'Podejrzany poppet / korpus CSFI', next: 'T1' },
    ],
    sources: [`${GM99}, s. 6-938 (nadmiar paliwa, cieknące poppety) i 6-1128–6-1140 (P0172/P0175)`],
  },
  C5: {
    id: 'C5', kind: 'check', level: 'warsztat',
    title: 'Ciśnienie w normie — test bilansu wtryskiwaczy',
    short: 'Skaner pulsuje każdy wtrysk; spadek ciśnienia ma być równy dla wszystkich.',
    graphic: 'poppet',
    sections: [
      {
        heading: 'Zasada testu (Tech 2 / skaner z funkcją balance)',
        steps: [
          'Silnik chłodny: temperatura płynu poniżej 94 °C, inaczej wrzenie paliwa fałszuje odczyty.',
          'Manometr na porcie, pompa dobija do 60–66 psi, po zatrzymaniu trzyma 55–60 psi. Odczekaj ok. 3 minuty na stabilizację ciśnienia.',
          'Skaner kolejno pulsuje każdy wtrysk przez ten sam czas; zapisujesz ciśnienie przed i po impulsie.',
          'Spadek każdego wtrysku ma mieścić się w granicach 1,5 psi (10 kPa) od średniego spadku wszystkich wtrysków.',
          'Spadek za mały — wtrysk/poppet daje za mało paliwa (zatkany). Za duży — daje za dużo albo cieknie. Wynik poza normą powtórz po uruchomieniu silnika, żeby nie zalać kolektora.',
        ],
      },
      {
        heading: 'Interpretacja',
        bullets: [
          'Jeden wtrysk odbiega: jego poppet jest zatkany albo nieszczelny — temat TSB i konwersji MFI.',
          'Wszystkie równe, a objawy zostają: przyczyna poza wtryskiem — dolot, MAF, sondy, zapłon, kompresja.',
          'Bez skanera z funkcją balance testu nie wykonasz w domu — to zadanie warsztatowe.',
        ],
      },
    ],
    values: [
      { label: 'Dopuszczalne odchylenie spadku', value: '±1,5 psi (10 kPa) od średniej', source: 'GM 1999 tom 2, s. 6-1360' },
      { label: 'Temperatura płynu przy teście', value: 'poniżej 94 °C', source: 'GM 1999 tom 2, s. 6-1361' },
      { label: 'Stabilizacja ciśnienia', value: 'ok. 3 minuty', source: 'GM 1999 tom 2, s. 6-1360' },
    ],
    toolNames: ['Manometr ciśnienia paliwa z przyłączem Schrader', 'Skaner OBD-II (kody, korekty paliwowe, liczniki misfire)'],
    answers: [
      { label: 'Jeden wtrysk odbiega od średniej', next: 'T1' },
      { label: 'Wszystkie wtryski równe', next: 'R8' },
      { label: 'Nie mam skanera z funkcją balance', next: 'R9' },
    ],
    sources: [`${GM99}, s. 6-1360–6-1363 (Injector Balance Test)`],
  },
  T1: {
    id: 'T1', kind: 'check', level: 'warsztat',
    title: 'Zatkany albo cieknący poppet — biuletyn TSB 00-06-04-003B',
    short: 'Osady na kulce i gnieździe poppeta blokują go w pozycji otwartej albo zamkniętej.',
    graphic: 'poppet',
    sections: [
      {
        heading: 'Co mówi biuletyn (własnymi słowami)',
        bullets: [
          'Objaw: nierówny bieg jałowy po rozruchu i/lub kontrolka SES, wypadanie zapłonów. Dotyczy m.in. C/K 1996–2002 z silnikami 4.3/5.0/5.7.',
          'Przyczyna: osady na kulce i gnieździe zaworka poppet powodują zacinanie w pozycji otwartej lub zamkniętej.',
          'Wymiana pojedynczego wtrysku CSFI nie jest naprawą tego objawu — biuletyn wprost to wyklucza.',
          'Dwie drogi naprawy: warsztatowe odblokowanie i czyszczenie poppetów albo konwersja całego układu na MFI, która usuwa zaworki poppet.',
        ],
      },
      {
        heading: 'Czyszczenie a konwersja',
        bullets: [
          'Czyszczenie wg biuletynu to procedura warsztatowa: odblokowanie wysokim ciśnieniem (150 psi) specjalnym zestawem i praca silnika na roztworze czyszczącym. Nie rób tego domowymi sposobami pod ciśnieniem benzyny.',
          'Konwersja MFI wymienia cały korpus na zestaw z elektronicznymi wtryskiwaczami na końcach rurek. Pojedynczych wtrysków MFI nie wolno mieszać z korpusem CSFI.',
          'Jeśli poppety były już czyszczone i objaw wraca, GM zaleca konwersję na MFI zamiast kolejnego czyszczenia.',
        ],
      },
    ],
    values: [
      { label: 'Ciśnienie odblokowania poppetów (warsztat)', value: '150 psi, zestaw J 41413 + J 44466-10', source: 'TSB 00-06-04-003B (kopia)' },
      { label: 'Otwarcie zaworka poppet w pracy', value: 'ok. 40 psi (280 kPa)', source: 'GM 1999 tom 2, s. 6-1555' },
    ],
    codes: ['P0300'],
    links: [
      { href: '/baza/uklad-paliwowy-csfi-w-gmt400-czyszczenie-poppetow-i-konwersja-na-mfi-indeks', label: 'Baza wiedzy: CSFI — czyszczenie poppetów i konwersja MFI (indeks)' },
      { href: '/baza/csfi-pajak-nierowna-praca-po-zimnym-starcie-misfire-biuletyn-gm', label: 'Baza wiedzy: „pająk" CSFI i biuletyn GM' },
    ],
    answers: [
      { label: 'Konwersja na MFI (cały zestaw)', next: 'R5' },
      { label: 'Czyszczenie poppetów w warsztacie', next: 'R6' },
    ],
    sources: [TSB, `${GM99}, s. 6-1555 (budowa poppeta)`],
  },
  R1: {
    id: 'R1', kind: 'solution', level: 'z narzędziami',
    title: 'Wymień filtr paliwa',
    short: 'AC GF626 fabrycznie, zamiennik GF652. Nakrętki przewodów 27 N·m, strzałka przepływu do silnika.',
    sections: [
      {
        heading: 'Procedura',
        steps: [
          'Odłącz ujemny przewód akumulatora i odciąż ciśnienie paliwa (manometr, wężyk do pojemnika).',
          'Odepnij przewody zasilające przy filtrze, zdejmij obejmę filtra. Przygotuj pojemnik — z przewodów wycieknie benzyna.',
          'Nowy filtr w tej samej pozycji, strzałka przepływu w stronę silnika. Nakrętki przewodów dokręć na 27 N·m (20 lb-ft), przytrzymując filtr drugim kluczem.',
          'Sprawdź o-ringi przewodów; spłaszczone wymień (GM 22514722).',
          'Kontrola szczelności wg manuala: zapłon ON 2 s, OFF 10 s, ponownie ON — obejrzyj złącza.',
          'Zapchany filtr oznacza brud w zbiorniku: manual każe wtedy obejrzeć i wyczyścić wnętrze zbiornika.',
        ],
      },
    ],
    values: [
      { label: 'Nakrętki przewodów filtra', value: '27 N·m (20 lb-ft)', source: 'GM 1999 tom 2, s. 6-1436' },
      { label: 'Interwał wymiany', value: '30 000 mil (48 000 km)', source: 'Instrukcja obsługi Chevrolet 1999 (OM99)' },
    ],
    partIds: ['filtr-gf652', 'filtr-oring'],
    toolNames: ['Klucze do przewodów paliwowych (flare nut)', 'Pojemnik zatwierdzony na benzynę', 'Gaśnica proszkowa klasy B'],
    links: [{ href: '/pojemnosci', label: 'Pojemności i płyny — filtr GF626' }],
    answers: [],
    sources: [`${GM99}, s. 6-1434–6-1436`, KATALOG],
  },
  R2: {
    id: 'R2', kind: 'solution', level: 'każdy',
    title: 'Napraw obwód pompy: przekaźnik, bezpiecznik, złącza',
    short: 'Przekaźnik w skrzynce pod maską (opis na pokrywie), bezpiecznik ECM B 20 A.',
    graphic: 'pompa',
    sections: [
      {
        heading: 'Wymiana przekaźnika',
        steps: [
          'Odłącz ujemny przewód akumulatora.',
          'Zdejmij pokrywę skrzynki elektrycznej pod maską — położenie przekaźnika pompy jest opisane na pokrywie.',
          'Wyjmij stary przekaźnik, porównaj oznaczenia i nóżki z nowym, włóż nowy do oporu.',
          'Załóż pokrywę, podłącz akumulator i sprawdź dobijanie pompy przez 2 sekundy po włączeniu zapłonu.',
        ],
      },
      {
        heading: 'Bezpiecznik i złącza',
        bullets: [
          'Przepalony ECM B 20 A wymieniaj dopiero po usunięciu zwarcia — inaczej przepali się ponownie i może uszkodzić wiązkę.',
          'Skorodowane złącze przy zbiorniku i słaba masa pompy obniżają napięcie i ciśnienie. Czyść i zabezpieczaj złącza, nie omijaj ich drutem.',
          'Po naprawie zmierz ciśnienie: ma być 60–66 psi przy pracującej pompie.',
        ],
      },
    ],
    values: [{ label: 'Bezpiecznik ECM B', value: '20 A', source: 'GM 1999 tom 2, s. 6-898' }],
    partIds: ['przekaznik', 'bezpiecznik-ecmb'],
    toolNames: ['Lampka testowa 12 V z przewodami', 'Miernik napięcia (multimetr)'],
    links: [{ href: '/diy/wymiana-przekaznika-pompy', label: 'DIY: wymiana przekaźnika pompy' }],
    answers: [],
    sources: [`${GM99}, s. 6-1428 (wymiana przekaźnika) i 6-898 (skrzynka)`, KATALOG],
  },
  R3: {
    id: 'R3', kind: 'solution', level: 'warsztat',
    title: 'Wymień pompę / moduł w zbiorniku',
    short: 'Zawór zwrotny, sitko i sama pompa są w zbiorniku — opuszczasz zbiornik albo zdejmujesz pakę.',
    graphic: 'pompa',
    sections: [
      {
        heading: 'Zanim opuścisz zbiornik',
        bullets: [
          'Potwierdź diagnozę: zasilanie i masa pompy pod obciążeniem, ciśnienie, izolacja spadku ciśnienia. Opuszczanie zbiornika „na próbę" to droga pomyłka.',
          'Dobierz część po nadwoziu, zbiorniku i RPO: moduł MU1748 pasuje do Suburbana 1998–1999 bez K55; pickup, Tahoe i wersje K55 mają inne moduły. Roczniki 1996–1997 mają starszy zespół z samą pompą EP381.',
          'Przy okazji: nowe sitko, uszczelka zespołu nadawczego, obejrzyj wnętrze zbiornika i przewód elastyczny pompy.',
        ],
      },
      {
        heading: 'Wymiana (zarys z manuala)',
        steps: [
          'Odłącz akumulator, odciąż ciśnienie, spuść paliwo do zatwierdzonego pojemnika.',
          'Opuść zbiornik na podporze, odepnij przewody i złącze elektryczne zespołu nadawczego.',
          'Wyjmij zespół nadawczy; sitko zdejmuj obracając i ciągnąc, po oględzinach wyrzuć. Zanieczyszczone sitko = wyczyść zbiornik; brud na wlocie pompy = wymień pompę.',
          'Nowe sitko w tej samej pozycji, bez składania i skręcania — zagięte sitko ogranicza przepływ.',
          'Nowa uszczelka, zespół i pierścień blokujący z wycięciami na występach zbiornika, blokada obrócona zgodnie z ruchem wskazówek zegara.',
          'Po montażu kontrola szczelności: zapłon ON 2 s, OFF 10 s, ponownie ON. Potem pomiar ciśnienia 60–66 psi.',
        ],
      },
    ],
    partIds: ['pompa-modul', 'pompa-ep381', 'filtr-gf652'],
    toolNames: ['Podnośnik i kobyłki / podpora zbiornika', 'Manometr ciśnienia paliwa z przyłączem Schrader', 'Pojemnik zatwierdzony na benzynę', 'Gaśnica proszkowa klasy B'],
    links: [
      { href: '/diy/wymiana-pompy-paliwa', label: 'DIY: wymiana pompy paliwa' },
      { href: '/usterki', label: 'Usterki GMT400' },
    ],
    answers: [],
    sources: [`${GM99}, s. 6-1473–6-1474 (zespół nadawczy)`, KATALOG],
  },
  R4: {
    id: 'R4', kind: 'solution', level: 'warsztat',
    title: 'Wymień regulator ciśnienia paliwa',
    short: 'Wkładka w korpusie CSFI pod górnym kolektorem; zestaw GM 19210686 z klipsami.',
    graphic: 'regulator',
    sections: [
      {
        heading: 'Procedura (zarys z manuala)',
        steps: [
          'Odłącz akumulator, odciąż ciśnienie paliwa, zdejmij górny kolektor dolotowy.',
          'Zdejmij pierścień zabezpieczający regulatora, wyjmij wkładkę i o-ringi. O-ringi wyrzuć — zawsze nowe.',
          'Jeśli regulator miałby wrócić na miejsce, obejrzyj sitko filtrujące: zanieczyszczone oznacza wymianę regulatora.',
          'Nowe o-ringi nasmaruj czystym olejem silnikowym; kolejność: o-ring podkładowy, duży o-ring, filtr, mały o-ring.',
          'Złóż regulator rurką podciśnienia w dół w pierścień zabezpieczający, załóż górny kolektor na nowej uszczelce.',
          'Kontrola szczelności i pomiar ciśnienia: 60–66 psi przy pompie, 55–60 psi na jałowym i w trzymaniu.',
        ],
      },
      {
        heading: 'Uwaga praktyczna',
        body: ['Skoro górny kolektor i tak schodzi, oceń stan całego korpusu CSFI. Przy objawach poppetów z TSB sama wymiana regulatora nie usuwa zacinania zaworków — wtedy lepsza jest konwersja MFI z nowym regulatorem w zestawie.'],
      },
    ],
    partIds: ['regulator', 'uszczelka-plenum'],
    toolNames: ['Manometr ciśnienia paliwa z przyłączem Schrader', 'Gaśnica proszkowa klasy B'],
    links: [{ href: '/momenty-dokrecania', label: 'Momenty dokręcania GMT400' }],
    answers: [],
    sources: [`${GM99}, s. 6-1489–6-1490 (wymiana regulatora)`, KATALOG],
  },
  R5: {
    id: 'R5', kind: 'solution', level: 'warsztat',
    title: 'Konwersja CSFI → MFI (cały zestaw)',
    short: 'V8: ACDelco 217-3029; V6: 217-3028. Wymieniasz cały korpus, nie pojedyncze wtryski.',
    graphic: 'poppet',
    sections: [
      {
        heading: 'Na czym polega konwersja',
        bullets: [
          'Nowy korpus ma elektroniczne wtryskiwacze na końcach rurek zamiast zaworków poppet — znika element, który się zacina od osadów.',
          'Kolektor dolotowy zostaje ten sam, okablowanie bez przeróbek; potrzebny jest wspornik korpusu i zestaw uszczelek z listy TSB.',
          'Nie wolno wkładać pojedynczych wtrysków MFI do korpusu CSFI ani odwrotnie — wymiana tylko jako cały zespół.',
        ],
      },
      {
        heading: 'Montaż (zarys)',
        steps: [
          'Odłącz akumulator, odciąż ciśnienie, zdejmij górny kolektor.',
          'Wyjmij stary korpus CSFI z rurkami; poppety wypinaj ściskając zatrzaski, pilnuj kolejności cylindrów.',
          'Obejrzyj gniazda w dolnym kolektorze i usuń stare o-ringi, jeśli zostały w gniazdach — nowy wtrysk na starym o-ringu nie usiądzie i będzie ciekł.',
          'Załóż nowy korpus MFI na wsporniku, rurki z wtryskiwaczami wciśnij w gniazda do zatrzaśnięcia i sprawdź osadzenie każdego.',
          'Górny kolektor na nowej uszczelce, przewody paliwa na nowych o-ringach nasmarowanych olejem.',
          'Kontrola szczelności (zapłon ON 2 s, OFF 10 s, ON), pomiar ciśnienia 60–66 psi, kasowanie kodów i jazda próbna z odczytem korekt.',
        ],
      },
    ],
    partIds: ['mfi-v8', 'mfi-v6', 'mfi-uszczelki-v8', 'mfi-uszczelki-v6', 'mfi-wspornik', 'uszczelka-plenum'],
    toolNames: ['Manometr ciśnienia paliwa z przyłączem Schrader', 'Skaner OBD-II (kody, korekty paliwowe, liczniki misfire)', 'Gaśnica proszkowa klasy B'],
    links: [
      { href: '/baza/uklad-paliwowy-csfi-05-czyszczenie-poppetow-i-konwersja-na-mfi-etapy', label: 'Baza wiedzy: etapy czyszczenia i konwersji MFI' },
      { href: '/baza/uklad-paliwowy-csfi-02-roznice-csfi-i-mfi', label: 'Baza wiedzy: różnice CSFI i MFI' },
      { href: '/momenty-dokrecania', label: 'Momenty dokręcania GMT400' },
    ],
    answers: [],
    sources: [TSB, `${GM99}, s. 6-1491 (wymiana wtrysku, nakrętki płyty 3,0 N·m)`, KATALOG],
  },
  R6: {
    id: 'R6', kind: 'solution', level: 'warsztat',
    title: 'Czyszczenie poppetów wg TSB — tylko warsztat',
    short: 'Odblokowanie 150 psi specjalnym zestawem i praca na roztworze czyszczącym.',
    sections: [
      {
        heading: 'Dlaczego nie w domu',
        bullets: [
          'Procedura biuletynu używa stacji J 41413 z regulatorem J 44466-10 do odblokowania poppetów ciśnieniem 150 psi, a potem silnik pracuje na roztworze 10% środka czyszczącego i 90% benzyny.',
          'To praca z benzyną pod wysokim ciśnieniem — bez zestawu warsztatowego i doświadczenia jest niebezpieczna i nieskuteczna.',
          'Po czyszczeniu warsztat ma potwierdzić efekt testem bilansu wtryskiwaczy i odczytem korekt.',
          'Objaw wraca po czyszczeniu: GM zaleca konwersję na MFI zamiast powtarzania czyszczenia.',
        ],
      },
    ],
    values: [{ label: 'Ciśnienie odblokowania', value: '150 psi (zestaw J 41413 + J 44466-10)', source: 'TSB 00-06-04-003B (kopia)' }],
    links: [
      { href: '/baza/uklad-paliwowy-csfi-w-gmt400-czyszczenie-poppetow-i-konwersja-na-mfi-indeks', label: 'Baza wiedzy: CSFI — czyszczenie i konwersja (indeks)' },
      { href: '/usterki', label: 'Usterki GMT400' },
    ],
    answers: [{ label: 'Zamiast czyszczenia — konwersja MFI', next: 'R5' }],
    sources: [TSB],
  },
  R7: {
    id: 'R7', kind: 'solution', level: 'warsztat',
    title: 'Napraw przewód paliwowy (zasilanie albo powrót)',
    short: 'Ograniczenie powrotu podnosi ciśnienie, ograniczenie zasilania je obniża, wyciek je gubi.',
    sections: [
      {
        heading: 'Zasady z manuala',
        bullets: [
          'Uszkodzonych nylonowych przewodów paliwowych się nie naprawia — wymienia się je na nowe.',
          'Przed połączeniem złączy nakrętki i końce rur smaruj kilkoma kroplami czystego oleju silnikowego: o-ringi puchną w pracy i bez smarowania połączenie może nie usiąść i cieknąć.',
          'Złącza szybkie: po zatrzaśnięciu pociągnij obie strony, żeby potwierdzić zapięcie, i załóż osłonę przeciwkurzową.',
          'Po naprawie kontrola szczelności i pomiar ciśnienia w całym zakresie.',
        ],
      },
    ],
    partIds: ['filtr-oring'],
    toolNames: ['Klucze do przewodów paliwowych (flare nut)', 'Manometr ciśnienia paliwa z przyłączem Schrader', 'Gaśnica proszkowa klasy B'],
    links: [{ href: '/usterki', label: 'Usterki GMT400' }],
    answers: [],
    sources: [`${GM99}, s. 6-1429–6-1433 (złącza szybkie) i 6-945 (ograniczenie powrotu)`],
  },
  R8: {
    id: 'R8', kind: 'solution', level: 'warsztat',
    title: 'Paliwo w normie — przyczyna leży gdzie indziej',
    short: 'Ciśnienie i wtryski OK: zapłon, dolot, czujniki albo mechanika silnika.',
    sections: [
      {
        heading: 'Co dalej',
        bullets: [
          'Zapłon: kopułka, palec, przewody, świece, cewka, ICM i CKP — przewodnik Zapłon prowadzi testami iskry, także na gorąco.',
          'Dolot i podciśnienie: węże, uszczelki kolektora, PCV, EGR. Nieszczelność daje ubogą mieszankę przy sprawnym paliwie.',
          'Czujniki: MAF (zaniżony odczyt = ubogo), ECT (zimny odczyt = bogato), sondy O2, TPS i MAP — porównaj odczyty live z rzeczywistością.',
          'Mechanika: kompresja cylindra przy wypadaniu trzymającym się jednego cylindra.',
          'Nie kupuj pompy ani „pająka" na próbę, skoro pomiary paliwa są w normie.',
        ],
      },
    ],
    codes: ['P0300', 'P0171', 'P0174'],
    links: [
      { href: '/poradniki/zaplon', label: 'Przewodnik: zapłon Vortec krok po kroku' },
      { href: '/diagnoza', label: 'Diagnoza objawów GMT400' },
      { href: '/diy/wymiana-uszczelki-kolektora', label: 'DIY: wymiana uszczelki kolektora' },
      { href: '/usterki', label: 'Usterki GMT400' },
    ],
    answers: [],
    sources: [`${GM99}, s. 6-1125 (przyczyny ubogiej mieszanki poza paliwem)`],
  },
  R9: {
    id: 'R9', kind: 'solution', level: 'warsztat',
    title: 'Brakuje wyniku — potrzebny warsztat',
    short: 'Dotychczasowe odpowiedzi nie wskazują przyczyny i nie uzasadniają kupowania części.',
    sections: [
      {
        heading: 'Co zlecić',
        bullets: [
          'Pomiar ciśnienia manometrem: dobijanie, trzymanie, bieg jałowy i pod obciążeniem.',
          'Izolację spadku ciśnienia zaworami odcinającymi J 42873 (strona zbiornika kontra silnik).',
          'Test bilansu wtryskiwaczy skanerem z funkcją balance oraz odczyt korekt paliwowych.',
          'Wróć z wynikami — drzewko poprowadzi dalej od węzła pomiaru ciśnienia albo kodów.',
        ],
      },
    ],
    links: [{ href: '/diagnoza', label: 'Diagnoza objawów GMT400' }],
    answers: [
      { label: 'Mam wyniki pomiaru ciśnienia', next: 'C1' },
      { label: 'Mam kody i korekty ze skanera', next: 'K1' },
    ],
    sources: [`${GM99}, s. 6-941–6-947 i 6-1360–6-1363`],
  },
};

export const PALIWO_START = 'P0';

export const PALIWO_VALUES: GuideValue[] = [
  { label: 'Ciśnienie przy pracującej pompie, silnik wyłączony', value: '60–66 psi (415–455 kPa)', source: 'GM 1999 tom 2, s. 6-941 i 6-1555' },
  { label: 'Trzymanie po zatrzymaniu pompy', value: '55–60 psi (379–413 kPa), bez dalszego spadku', source: 'GM 1999 tom 2, s. 6-943' },
  { label: 'Bieg jałowy, silnik rozgrzany', value: '55–60 psi (379–413 kPa)', source: 'GM 1999 tom 2, s. 6-1126' },
  { label: 'Maksimum przy testach', value: 'nie przekraczać 75 psi (517 kPa)', source: 'GM 1999 tom 2, s. 6-942' },
  { label: 'Otwarcie zaworka poppet', value: 'ok. 40 psi (280 kPa)', source: 'GM 1999 tom 2, s. 6-1555' },
  { label: 'Dobijanie pompy po włączeniu i wyłączeniu zapłonu', value: 'ok. 2 s', source: 'GM 1999 tom 2, s. 6-941' },
  { label: 'Bezpiecznik ECM B', value: '20 A', source: 'GM 1999 tom 2, s. 6-898' },
  { label: 'Test bilansu: odchylenie spadku wtrysku', value: '±1,5 psi (10 kPa) od średniej', source: 'GM 1999 tom 2, s. 6-1360' },
  { label: 'Test bilansu: temperatura płynu', value: 'poniżej 94 °C', source: 'GM 1999 tom 2, s. 6-1361' },
  { label: 'LTFT — próg diagnozy ubogiej mieszanki', value: 'powyżej +20% na jałowym', source: 'GM 1999 tom 2, s. 6-1125' },
  { label: 'Nakrętki przewodów filtra paliwa', value: '27 N·m (20 lb-ft)', source: 'GM 1999 tom 2, s. 6-1436' },
  { label: 'Nakrętki płyty mocującej wtryski CSFI', value: '3,0 N·m (27 lb-in)', source: 'GM 1999 tom 2, s. 6-1491' },
  { label: 'Interwał filtra paliwa', value: '30 000 mil (48 000 km)', source: 'Instrukcja obsługi Chevrolet 1999 (OM99)' },
  { label: 'Odblokowanie poppetów wg TSB (warsztat)', value: '150 psi, zestaw J 41413 + J 44466-10', source: 'TSB 00-06-04-003B (kopia)' },
];
