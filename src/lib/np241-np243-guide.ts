import type { GuideGraphic, GuideNode, GuidePart, GuideTool, GuideValue } from './guide-tree';

/**
 * Przewodnik Napęd 4x4 przed NVG 246: NP241 (NP2, dźwignia) i NP243
 * (NP1, przyciski) — drzewko decyzyjne GMT400.
 * Treść własnymi słowami. Fakty i wartości mają źródła faktycznie otwarte
 * w sesji budowy: manual GM 1999 tom 1 (strony przywołane za przewodnikiem
 * NVG 246 tej strony), biuletyn GM 76-43-01A (thermal actuator), instrukcja
 * obsługi C/K 1997 (procedury 4HI/4LO), opisy skrzynek 241/243 (przełożenie
 * 2,72:1, part-time bez dyferencjału międzyosiowego), diagnostyka enkodera
 * TCCM (DTC 2) oraz wątek forum gmt400.com streszczony własnymi słowami.
 * Ceny świadomie nie są pokazywane. ASIN-ów nie podano — linki afiliacyjne
 * prowadzą do wyszukiwania Amazon po nazwie/numerze (centralny helper affiliate);
 * części dobieraj po RPO NP2/NP1, tabliczce skrzynki i VIN.
 * Płyn 241/243 to Dexron III GM 12346143 — NIE AutoTrak II z 246.
 */

export const NP24_GRAPHICS: Record<string, GuideGraphic> = {
  uklad: {
    id: 'uklad',
    src: '/np241-np243-illustrations/uklad-przed-246.svg',
    alt: 'Ilustracja techniczna układu 4x4 przed NVG 246: skrzynia biegów, skrzynka rozdzielcza NP241 z dźwignią albo NP243 z silnikiem wyboru, wał przedni do przedniego mostu z siłownikiem zapinania, wał tylny oraz przyciski 2HI 4HI 4LO bez AUTO',
    plate: '4x4 PRZED NVG 246',
    view: 'Widok ogólny',
    caption: 'Dwa warunki napędu na przód: skrzynka (241 dźwignią, 243 silnikiem wyboru) musi napędzać wał przedni, a siłownik musi zapiąć przedni most. Brak jednego z nich = brak 4x4 mimo kontrolki.',
    legend: ['Skrzynka NP241 NP2 / NP243 NP1', 'Siłownik przedniego mostu', 'Dźwignia albo przyciski bez AUTO'],
  },
  thermal: {
    id: 'thermal',
    src: '/np241-np243-illustrations/thermal-actuator.svg',
    alt: 'Ilustracja techniczna siłownika termicznego przedniego mostu: grzałka podgrzewa element, trzpień wysuwa się powoli i przesuwa widełki z tuleją sprzęgającą półosie, a obok szybszy siłownik elektryczny z silnikiem z biuletynu GM 76-43-01A',
    plate: 'THERMAL ACTUATOR',
    view: 'Zasada działania',
    caption: 'Siłownik termiczny zapina most ciepłem: im zimniej, tym dłużej (sprawny 5–30 s wg biuletynu GM 76-43-01A). Elektryczny zamiennik z silnikiem nie zależy od temperatury, ale wymaga wiązki i dystansu.',
    legend: ['Grzałka i element termiczny', 'Trzpień, widełki i tuleja mostu', 'Zamiennik elektryczny z silnikiem'],
  },
  encoder: {
    id: 'encoder',
    src: '/np241-np243-illustrations/encoder-tccm.svg',
    alt: 'Ilustracja techniczna sterowania NP243: przyciski 2HI 4HI 4LO, moduł TCCM, dwukierunkowy silnik DC z przekładnią obracający wałek wyboru skrzynki oraz enkoder zgłaszający pozycję kanałami do TCCM',
    plate: 'ENKODER I TCCM NP243',
    view: 'Diagnostyka',
    caption: 'TCCM napędza silnik wyboru w obie strony i czyta enkoder. Powtarzalne błędne pozycje enkodera zapisują DTC 2, a moduł ogranicza przełączanie do 2HI i 4LO.',
    legend: ['Przyciski 2HI / 4HI / 4LO', 'TCCM — zasilanie, masy, kody', 'Silnik wyboru i enkoder pozycji'],
  },
  porownanie: {
    id: 'porownanie',
    src: '/np241-np243-illustrations/porownanie-reduktorow.svg',
    alt: 'Ilustracja techniczna porównania reduktorów: NP241 z dźwignią ręczną, NP243 z przyciskami i silnikiem wyboru oraz NVG 246 z trybem AUTO i sprzęgłem, wszystkie z reduktorem planetarnym 2,72 do 1 i napędem łańcuchowym przodu',
    plate: '241 · 243 · 246',
    view: 'Porównanie',
    caption: '241 i 243 to part-time bez AUTO i bez dyferencjału międzyosiowego, reduktor 2,72:1, płyn Dexron III. Dopiero 246 dokłada AUTO, sprzęgło i płyn 12378396.',
    legend: ['NP241 NP2 — dźwignia', 'NP243 NP1 — przyciski, enkoder, TCCM', 'NVG 246 NP8 — AUTO, inny płyn'],
  },
};

export const NP24_PARTS: GuidePart[] = [
  {
    id: 'plyn-dexron3', name: 'Płyn Dexron III do NP241/NP243', number: 'GM 12346143 · Dexron III', gmNumber: '12346143',
    fitment: 'tylko 241 NP2 i 243 NP1, ok. 2,3 l do dolnej krawędzi otworu wlewowego; nie do 246',
    note: 'Manual GM 1999 tom 1: NV241 i NV243 Dexron III GM P/N 12346143, ok. 2,3 l (s. 4-213, 4-234). AutoTrak II 12378396 jest wyłącznie do 246.',
    search: 'Dexron III automatic transmission fluid',
  },
  {
    id: 'zestaw-upgrade-silownika', name: 'Zestaw upgrade siłownika mostu termiczny → elektryczny', number: 'Dorman 600-490',
    fitment: 'starsze GMT400 z siłownikiem termicznym; zestaw z siłownikiem elektrycznym i wiązką — potwierdź rocznik i GVW',
    note: 'Biuletyn GM 76-43-01A: wymiana na siłownik z silnikiem plus wiązka; wyjątek 1988–1993 powyżej 8500 lb GVW — tam termiczny zostaje częścią serwisową.',
    search: 'Dorman 600-490 4WD actuator upgrade kit',
  },
  {
    id: 'silownik-elektryczny', name: 'Siłownik elektryczny przedniego mostu (zamiennik termicznego)', number: 'GM 26060073',
    fitment: 'numer z biuletynu GM 76-43-01A dla szybkiego siłownika z silnikiem; wymaga dystansu i wiązki, potwierdź po VIN',
    note: 'Uwaga: część sklepów opisuje ten numer błędnie jako termiczny. W biuletynie to nowy siłownik z silnikiem, niezależny od temperatury.',
    search: 'GM 26060073 front axle actuator',
  },
  {
    id: 'wiazka-silownika', name: 'Wiązka adaptacyjna siłownika mostu', number: 'Dorman 600-600',
    fitment: 'do konwersji termiczny → elektryczny; jedno wodoodporne połączenie w obwodzie zasilania wg rocznika',
    note: 'Instrukcja zestawu: dystans płaską stroną do widełek, siłownik dokręcony do osadzenia kołnierza, wiązka wzdłuż fabrycznej.',
    search: 'Dorman 600-600 4WD actuator wiring harness',
  },
  {
    id: 'silnik-enkoder-243', name: 'Silnik wyboru z enkoderem NP243', number: 'silnik + enkoder NP1',
    fitment: 'tylko przyciski bez AUTO (NP1); dobieraj po VIN, roczniku i numerze starego silnika — nie myl z NP8',
    note: 'Silnik DC z przekładnią obraca wałek wyboru w obie strony, enkoder zgłasza pozycję do TCCM. Korozja złącza udaje awarię silnika.',
    search: 'NP243 transfer case encoder shift motor',
  },
  {
    id: 'tccm-np1', name: 'Moduł TCCM skrzynki NP243', number: 'TCCM NP1',
    fitment: 'dobieraj po VIN i roczniku; moduł od NP8 (AUTO) to inny układ',
    note: 'TCCM wymieniaj na końcu: najpierw zasilanie, masy, bezpieczniki, przełącznik, złącza i kody DTC 1–4.',
    search: 'GMT400 transfer case control module TCCM NP243',
  },
  {
    id: 'przelacznik-243', name: 'Przełącznik 2HI/4HI/4LO (bez AUTO)', number: 'przełącznik NP1',
    fitment: 'trzy przyciski bez AUTO; wersja z AUTO należy do 246 NP8',
    note: 'Migające przyciski to zwykle niedokończone przełączenie, nie sam przełącznik — odczytaj kody TCCM.',
    search: '1997 Chevy Tahoe 4WD selector switch 2HI 4HI 4LO',
  },
  {
    id: 'tulejki-ciegna', name: 'Tulejki cięgna dźwigni NP241', number: 'tulejki cięgna 241',
    fitment: 'ręczna skrzynka NP2; zużyte tulejki dają luźną dźwignię i brak detentów',
    note: 'Jeśli dźwignia chodzi luźno, sprawdź połączenie pręta z dźwignią na skrzynce, zanim otworzysz skrzynkę.',
    search: 'NP241 transfer case shift linkage bushing kit',
  },
  {
    id: 'lancuch-zestaw', name: 'Łańcuch i zestaw naprawczy NP241/NP243', number: 'łańcuch 241/243',
    fitment: 'dobieraj po tabliczce skrzynki, liczbie wypustów wałka wejściowego i VIN',
    note: 'Rozciągnięty łańcuch: stuk przy ruszaniu i zmianie gazu, grzechot pod podłogą. Remont wnętrza to praca warsztatowa.',
    search: 'NP241 NP243 transfer case chain rebuild kit',
  },
  {
    id: 'uszczelniacze-korki', name: 'Uszczelniacze wyjść i korki skrzynki', number: 'uszczelniacze 241/243',
    fitment: 'dobieraj po tabliczce skrzynki; sprawdź też odpowietrznik przed wymianą uszczelniaczy',
    note: 'Rowek na piaście wału pod wargą uszczelniacza sprawi, że nowy uszczelniacz szybko znów zacznie cieknąć.',
    search: 'NP241 transfer case output seal kit',
  },
];

export const NP24_TOOLS: GuideTool[] = [
  { name: 'Multimetr cyfrowy', search: 'digital multimeter automotive', note: 'Zasilanie i masa siłownika mostu, silnika wyboru i TCCM pod obciążeniem, nie tylko „jest 12 V” na postoju.' },
  { name: 'Próbnik 12 V / lampa testowa', search: 'automotive test light 12v', note: 'Szybki test zasilania siłownika i bezpieczników 4WD; słabe świecenie = spadek napięcia.' },
  { name: 'Skaner z obsługą TCCM / kodów nadwozia', search: 'OBD2 scanner GM body chassis codes', note: 'Zwykły czytnik OBD silnika może nie widzieć TCCM; w NP243 kody DTC 1–4 da się też wymigać przyciskami.' },
  { name: 'Pompa do oleju / strzykawka warsztatowa', search: 'fluid transfer pump gear oil', note: 'Napełnianie skrzynki Dexronem III do dolnej krawędzi otworu wlewowego, ok. 2,3 l.' },
  { name: 'Podnośnik i podstawki warsztatowe', search: 'axle stands jack stands 3 ton', note: 'Test wału przedniego i oględziny cięgna/siłownika tylko na podpartym aucie, koła zabezpieczone.' },
  { name: 'Preparat do styków elektrycznych', search: 'electrical contact cleaner automotive', note: 'Złącza silnika enkodera i siłownika mostu: korozja i cofnięte piny to pierwsza kontrola.' },
];

export const NP24_VALUES: GuideValue[] = [
  { label: 'Identyfikacja', value: 'NP241 = RPO NP2, dźwignia podłogowa; NP243 = RPO NP1, przyciski 2HI/4HI/4LO bez AUTO; NVG 246 = RPO NP8, przycisk AUTO', source: 'Manual GM 1999 tom 1, s. 4-213, 4-234, 4-270 (za przewodnikiem NVG 246)' },
  { label: 'Reduktor 4LO', value: 'przełożenie 2,72:1, przekładnia planetarna sześciosatelitowa, napęd przodu łańcuchem, obudowa aluminiowa dwuczęściowa', source: 'Opisy skrzynek 241/243 otwarte w sesji (manual 1998 K1500 Suburban)' },
  { label: 'Part-time', value: 'brak dyferencjału międzyosiowego: w 4HI/4LO wały przód/tył są sprzęgnięte sztywno — suchy asfalt wiąże napęd', source: 'Opis 241: moment w 4HI/4LO undifferentiated; instrukcja C/K 1997 s. 2-24' },
  { label: 'Płyn 241/243', value: 'Dexron III GM 12346143, ok. 2,3 l, poziom do dolnej krawędzi otworu wlewowego; NIE AutoTrak II 12378396', source: 'Manual GM 1999 tom 1, s. 4-213, 4-234' },
  { label: 'Siłownik termiczny', value: 'sprawny zapina w 5–30 s; im zimniej, tym wolniej; biuletyn zaleca wymianę na elektryczny z wiązką', source: 'Biuletyn GM 76-43-01A, wrzesień 1998 (1988–1997 K, z wyjątkiem >8500 lb GVW 1988–1993)' },
  { label: 'Procedura 4LO (przyciski)', value: 'postój albo poniżej 3 mph (4,8 km/h), skrzynia w N, najlepiej toczenie 1–2 mph; czekaj, aż kontrolka przestanie migać', source: 'Instrukcja obsługi C/K 1997, s. 2-25–2-26' },
  { label: 'Procedura 4LO (dźwignia)', value: 'toczenie 1–3 mph, skrzynia w N albo sprzęgło wciśnięte, dźwignia jednym ruchem bez pauzy w N skrzynki', source: 'Instrukcja obsługi C/K 1997/1999, rozdz. 2 (napęd 4x4)' },
  { label: 'Enkoder DTC 2', value: 'po 8 błędnych pozycjach enkodera TCCM zapisuje DTC 2 i ogranicza przełączanie do 2HI ↔ 4LO', source: 'Diagnostyka enkodera TCCM otwarta w sesji (Encoder Switch Monitor Check)' },
  { label: 'Kody TCCM NP243', value: 'DTC 1 zasilanie pamięci, DTC 2 enkoder, DTC 3 obwód silnika, DTC 4 pamięć TCCM; wymigiwanie przyciskami po zwarciu pinu 13 DLC do masy', source: 'Diagnostyka NV243 otwarta w sesji — potwierdź procedurę dla swojego rocznika' },
  { label: 'Wałek wejściowy', value: 'wersje 27 wypustów (lżejsze) i 32 wypusty (cięższe, m.in. 4L80-E) — licz przed zakupem używanej skrzynki', source: 'Karty remanufactured NP243/NP241 otwarte w sesji' },
];

const GM99 = 'Manual serwisowy GM 1999 C/K Truck, tom 1 (GMT/99-CK-1)';
const TSB76 = 'Biuletyn GM 76-43-01A (09.1998): powolne/brak zapinania przedniego mostu';
const OM97 = 'Instrukcja obsługi Chevrolet C/K 1997, rozdz. 2 (napęd 4x4)';
const FORUM = 'Forum gmt400.com, wątek o usterce 4x4 (opinia właściciela, streszczona własnymi słowami)';
const L = {
  naped246: { href: '/poradniki/naped-4x4', label: 'Przewodnik: napęd 4x4 NVG 246 (AUTO)' },
  diagnoza: { href: '/diagnoza', label: 'Diagnoza objawów' },
  kody: { href: '/kody-obd', label: 'Kody błędów' },
  skrzynia: { href: '/poradniki/skrzynia-4l60e', label: 'Przewodnik: skrzynia 4L60-E' },
  zamiennosc: { href: '/poradniki/zamiennosc', label: 'Przewodnik: zamienność części' },
  gdzieKupic: { href: '/poradniki/gdzie-kupic', label: 'Gdzie kupić części' },
  rozruch: { href: '/poradniki/rozruch-ladowanie', label: 'Przewodnik: rozruch i ładowanie' },
  schematy: { href: '/schematy', label: 'Schematy i bezpieczniki' },
  rpo: { href: '/narzedzia/rpo', label: 'Dekoder RPO (NP2/NP1/NP8)' },
  pojemnosci: { href: '/pojemnosci', label: 'Pojemności i płyny' },
  tylnyMost: { href: '/poradniki/tylny-most', label: 'Przewodnik: tylny most i G80' },
  felgi: { href: '/poradniki/felgi-opony', label: 'Przewodnik: felgi i opony' },
};

export const NP24_START = 'E0';

export const NP24_NODES: Record<string, GuideNode> = {
  E0: {
    id: 'E0', kind: 'start',
    title: 'Co robi napęd 4x4 przed NVG 246?',
    short: 'Wybierz objaw. Najpierw ustal: dźwignia NP241 czy przyciski NP243 — i czy masz AUTO.',
    graphic: 'uklad',
    sections: [
      {
        heading: 'Zasada: dwa warunki, zero AUTO',
        body: [
          'Przed NVG 246 GMT400 miało part-time 4x4: ręczną NP241 (RPO NP2) albo elektryczną NP243 (RPO NP1) z przyciskami 2HI/4HI/4LO. Nie ma trybu AUTO ani dyferencjału międzyosiowego — w 4HI i 4LO przód i tył są sprzęgnięte sztywno, więc na suchym asfalcie napęd wiąże, opony się zużywają, a skrzynka gorzej się przełącza i hałasuje (instrukcja C/K 1997).',
          'Napęd na przód wymaga dwóch rzeczy naraz: skrzynka musi napędzać wał przedni i siłownik musi zapiąć przedni most. Diagnoza zaczyna się od rozdzielenia tych dwóch warunków, a nie od wymiany części.',
        ],
        bullets: [
          'Dźwignia podłogowa = NP241; przyciski bez AUTO = NP243; przycisk AUTO = NVG 246 — osobny przewodnik.',
          'Płyn 241/243 to Dexron III, nie AutoTrak II z 246.',
          'Starsze roczniki mają siłownik termiczny mostu: zimą zapina wolno albo wcale.',
        ],
      },
    ],
    links: [L.naped246, L.rpo, L.diagnoza],
    answers: [
      { label: 'Brak napędu na przód w 4HI/4LO', next: 'A1' },
      { label: 'Zimą zapina długo albo wcale', next: 'A2' },
      { label: 'Przyciski migają, NP243 nie przełącza', next: 'A3' },
      { label: 'Dźwignia NP241 luźna / 4LO nie wchodzi', next: 'A4' },
      { label: 'Hałas, wyciek albo wiązanie na asfalcie', next: 'A5' },
      { label: '241, 243 czy 246 — co mam i co lepsze?', next: 'A6' },
      { label: 'Jak działa part-time bez AUTO?', next: 'I1' },
    ],
    sources: [`${GM99}, s. 4-213 (241), 4-234 (243), 4-270 (246)`, OM97],
  },
  A1: {
    id: 'A1', kind: 'question',
    title: 'Brak napędu na przód — skrzynka czy przedni most?',
    short: 'Rozdziel dwa warunki: czy wał przedni się obraca i czy most jest zapięty.',
    graphic: 'uklad',
    sections: [
      {
        heading: 'Test rozdzielający w 5 minut',
        body: [
          'Na bezpiecznym, śliskim podłożu albo na podnośniku z podstawkami: wybierz 4HI i sprawdź, czy wał przedni jest napędzany. Wał się obraca, a przednie koła nie ciągną — problem jest w moście: siłownik, widełki/tuleja albo zasilanie siłownika. Wał stoi — problem jest w skrzynce: cięgno NP241 albo silnik/enkoder/TCCM w NP243.',
          'Z forum gmt400.com własnymi słowami: właściciel wymienił silnik wyboru, bo przy przycisku było cicho, a objawy zostały; winny okazał się niedawno wymieniony siłownik mostu. Wniosek: nowy element też może paść po kilku miesiącach — testuj, nie zgaduj.',
        ],
        bullets: [
          'Kontrolka 4x4 świeci ≠ most zapięty; kontrolka mówi o żądaniu/pozycji, nie o momencie na kołach.',
          'Sprawdź bezpieczniki 4WD i złącze siłownika mostu przed zakupem czegokolwiek.',
        ],
      },
    ],
    partIds: ['zestaw-upgrade-silownika', 'silnik-enkoder-243'],
    links: [L.diagnoza, L.schematy],
    answers: [
      { label: 'Wał przedni się obraca, koła nie ciągną', next: 'T3' },
      { label: 'Wał przedni stoi — mam przyciski NP243', next: 'T5' },
      { label: 'Wał przedni stoi — mam dźwignię NP241', next: 'T8' },
      { label: 'Nie wiem, którą mam skrzynkę', next: 'T1' },
    ],
    sources: [TSB76, FORUM, `${GM99}, s. 4-213, 4-234`],
  },
  A2: {
    id: 'A2', kind: 'question',
    title: 'Zimą zapina długo albo wcale — siłownik termiczny?',
    short: 'Klasyka starszych GMT400: ciepło zapina most, mróz wydłuża czas albo blokuje zapinanie.',
    graphic: 'thermal',
    sections: [
      {
        heading: 'Objaw zależny od temperatury',
        body: [
          'Siłownik termiczny zawiera grzałkę i element, który po podgrzaniu wysuwa trzpień przesuwający widełki mostu; po wyłączeniu stygnie i cofa się. Biuletyn GM 76-43-01A mówi wprost: im niższa temperatura, tym dłuższe zapinanie, aż do braku zapinania; sprawny siłownik zapina w 5–30 sekund.',
          'Jeśli latem działa, a przy mrozie kontrolka miga minutami albo przód nie ciągnie, to najpierw siłownik i jego zasilanie — nie skrzynka.',
        ],
        bullets: [
          'Dotyczy 1988–1997 K wg biuletynu; późniejsze elektryczne siłowniki nie mają tej wady.',
          'Wyjątek: 1988–1993 powyżej 8500 lb GVW — elektryczny zamiennik nie pasuje, termiczny zostaje.',
        ],
      },
    ],
    partIds: ['zestaw-upgrade-silownika', 'silownik-elektryczny'],
    links: [L.schematy, L.diagnoza],
    answers: [
      { label: 'Sprawdź siłownik i zasilanie', next: 'T3' },
      { label: 'Od razu plan upgrade na elektryczny', next: 'T4' },
      { label: 'To nie temperatura — brak przodu zawsze', next: 'A1' },
    ],
    sources: [TSB76],
  },
  A3: {
    id: 'A3', kind: 'question',
    title: 'Przyciski migają, NP243 nie przełącza trybów',
    short: 'Miganie = przełączenie niedokończone. Kody TCCM przed wymianą silnika.',
    graphic: 'encoder',
    sections: [
      {
        heading: 'Łańcuch: przycisk → TCCM → silnik → enkoder',
        body: [
          'W NP243 TCCM napędza dwukierunkowy silnik DC z przekładnią, który obraca wałek wyboru; enkoder zgłasza pozycję z powrotem. Gdy enkoder wielokrotnie zgłasza błędną pozycję, TCCM zapisuje DTC 2 i ogranicza przełączanie do 2HI i 4LO. Gdy silnik nie rusza, podejrzane są zasilanie, masy, przełącznik, złącza i dopiero potem silnik albo TCCM.',
          'Instrukcja obsługi: migająca kontrolka ma przestać migać po zakończeniu przełączenia; jeśli skrzynka nie może wykonać żądania, wraca do poprzedniego trybu. Do 4LO muszą być spełnione warunki prędkości i neutralnego biegu skrzyni.',
        ],
        bullets: [
          'Najpierw warunki 4LO: poniżej 3 mph i skrzynia w N — inaczej miganie 30 s i powrót to norma, nie awaria.',
          'Złącze silnika enkodera: korozja, woda, cofnięte piny — pierwsza kontrola pod autem.',
        ],
      },
    ],
    partIds: ['silnik-enkoder-243', 'przelacznik-243'],
    links: [L.kody, L.schematy, L.rozruch],
    answers: [
      { label: 'Odczytaj kody TCCM (DTC 1–4)', next: 'T6' },
      { label: 'Sprawdź enkoder i silnik wyboru', next: 'T5' },
      { label: 'Sprawdź przełącznik, bezpieczniki, złącza', next: 'T7' },
      { label: '4LO nie wchodzi mimo warunków', next: 'T9' },
    ],
    sources: [`${OM97}, s. 2-25–2-26`, 'Diagnostyka enkodera TCCM (DTC 2) otwarta w sesji'],
  },
  A4: {
    id: 'A4', kind: 'question',
    title: 'Dźwignia NP241 luźna albo 4LO nie wchodzi',
    short: 'Ręczna skrzynka: cięgno, tulejki, procedura i wiązanie napędu przed remontem.',
    graphic: 'uklad',
    sections: [
      {
        heading: 'Mechanika, nie elektronika',
        body: [
          'NP241 nie ma silnika wyboru ani TCCM — dźwignia porusza prętem połączonym z dźwignią na skrzynce. Zużyte tulejki tego połączenia dają luźny, „gumowy” ruch dźwigni, brak wyczuwalnych detentów i niedopchnięte pozycje, zwłaszcza 4LO.',
          'Jeśli dźwignia chodzi twardo i detenty czuć, a przodu brak, winny częściej jest siłownik mostu albo wyłącznik pozycji niż samo cięgno.',
        ],
        bullets: [
          '4LO: toczenie 1–3 mph, skrzynia w N, jeden ciągły ruch bez pauzy w neutralnym skrzynki.',
          'Po jeździe 4HI na suchym asfalcie napęd może wiązać i blokować przełączenie — cofnij prosto na śliskim albo rozładuj napięcia.',
        ],
      },
    ],
    partIds: ['tulejki-ciegna', 'zestaw-upgrade-silownika'],
    links: [L.diagnoza, L.skrzynia],
    answers: [
      { label: 'Sprawdź cięgno i tulejki', next: 'T8' },
      { label: 'Procedura 4LO i neutral krok po kroku', next: 'T9' },
      { label: 'Dźwignia OK, przodu brak', next: 'T3' },
    ],
    sources: [OM97, 'Opisy cięgna NP241 otwarte w sesji'],
  },
  A5: {
    id: 'A5', kind: 'question',
    title: 'Hałas, wyciek albo wiązanie na asfalcie',
    short: 'Stuk przy gazie, grzechot, czerwony płyn pod autem, szarpanie w zakręcie na suchym.',
    graphic: 'porownanie',
    sections: [
      {
        heading: 'Trzy różne sprawy',
        body: [
          'Wiązanie i szarpanie w zakręcie na suchym asfalcie w 4HI/4LO to cecha part-time bez dyferencjału międzyosiowego, nie awaria — wróć do 2HI. Stuk przy ruszaniu i zmianie gazu oraz grzechot pod podłogą mogą oznaczać rozciągnięty łańcuch albo zużyte widełki. Czerwony płyn to Dexron III ze skrzynki: uszczelniacze wyjść, korki, odpowietrznik albo pęknięta obudowa.',
          'Zacznij od poziomu i stanu płynu oraz magnesu korka: szara pasta to zużycie, błyszczące płatki aluminium to tarcie pompy/łańcucha o obudowę — wtedy nie jeździj dalej w 4x4.',
        ],
        bullets: [
          'Różne obwody opon przód/tył nasilają wiązanie i obciążają łańcuch.',
          'Niski poziom płynu przyspiesza zużycie łańcucha i łożysk.',
        ],
      },
    ],
    partIds: ['plyn-dexron3', 'lancuch-zestaw', 'uszczelniacze-korki'],
    links: [L.pojemnosci, L.felgi, L.tylnyMost],
    answers: [
      { label: 'Płyn: poziom, rodzaj, wymiana', next: 'T10' },
      { label: 'Wnętrze: łańcuch, pierścień, pompa', next: 'T11' },
      { label: 'To tylko wiązanie na suchym', next: 'R9' },
    ],
    sources: [`${GM99}, s. 4-213, 4-234`, OM97, 'Opisy usterek NP241C otwarte w sesji'],
  },
  A6: {
    id: 'A6', kind: 'question',
    title: '241, 243 czy 246 — co mam i co lepsze?',
    short: 'Identyfikacja po sterowaniu i RPO, porównanie bez mitów, swap bez złudzeń.',
    graphic: 'porownanie',
    sections: [
      {
        heading: 'Najpierw identyfikacja, potem opinie',
        body: [
          'Dźwignia = NP241 NP2, przyciski bez AUTO = NP243 NP1, AUTO = NVG 246 NP8. Potwierdź na naklejce SPID w schowku i okrągłej tabliczce na tylnej obudowie skrzynki (model, przełożenie reduktora, numer zespołu) — po latach skrzynka mogła być wymieniona i SPID opisuje fabrykę, nie stan obecny.',
          '241 wygrywa prostotą, 243 wygodą przycisków kosztem enkodera i TCCM, 246 dokłada AUTO i sprzęgło, ale inny płyn i więcej elektroniki. Żadna nie jest „pełnym napędem na asfalt” poza AUTO w 246.',
        ],
      },
    ],
    links: [L.rpo, L.naped246, L.zamiennosc],
    answers: [
      { label: 'Identyfikacja krok po kroku', next: 'T1' },
      { label: 'Pełne porównanie reduktorów', next: 'T12' },
      { label: 'Kupuję używaną skrzynkę', next: 'R7' },
      { label: 'Chcę zamienić 241 ↔ 243 albo na 246', next: 'R8' },
    ],
    sources: [`${GM99}, s. 4-213, 4-234, 4-270`, 'Opisy identyfikacji skrzynek otwarte w sesji'],
  },
  T1: {
    id: 'T1', kind: 'check', level: 'każdy',
    title: 'Identyfikacja skrzynki: NP2, NP1 czy NP8',
    short: 'Sterowanie na desce, SPID w schowku i tabliczka na skrzynce muszą się zgadzać.',
    graphic: 'porownanie',
    sections: [
      {
        heading: 'Trzy niezależne potwierdzenia',
        body: [
          '1) Deska: dźwignia podłogowa = 241, trzy przyciski bez AUTO = 243, przycisk AUTO = 246. 2) SPID: NP2 / NP1 / NP8. 3) Okrągła tabliczka na tylnej połowie obudowy: model, przełożenie 2,72:1 i numer zespołu. Rozjazd między nimi oznacza swap w przeszłości — wtedy części dobieraj do skrzynki fizycznie w aucie, a sterowanie do wiązki w kabinie.',
        ],
        bullets: [
          'Licz wypusty wałka wejściowego przy zakupie: 27 vs 32 to różne zastosowania.',
          'Sprawdź typ wyjścia przodu, czujnik prędkości i wyłącznik pozycji — warianty różnią się rocznikami.',
        ],
      },
    ],
    links: [L.rpo, L.zamiennosc, L.naped246],
    answers: [
      { label: 'Mam NP241 — objawy dźwigni', next: 'A4' },
      { label: 'Mam NP243 — objawy przycisków', next: 'A3' },
      { label: 'Mam AUTO / NP8 — inny przewodnik', next: 'T12' },
      { label: 'Porównaj reduktory szczegółowo', next: 'T12' },
    ],
    sources: [`${GM99}, s. 4-213, 4-234, 4-270`, 'Karty skrzynek NP241/NP243 otwarte w sesji'],
  },
  T2: {
    id: 'T2', kind: 'check', level: 'z narzędziami',
    title: 'Test dwóch warunków napędu na przód',
    short: 'Wał przedni napędzany? Most zapięty? Odpowiedź wskazuje winnego.',
    graphic: 'uklad',
    sections: [
      {
        heading: 'Bezpieczny test',
        body: [
          'Na śliskim, równym podłożu albo podnośniku z podstawkami i zabezpieczonymi kołami wybierz 4HI. Obserwuj wał przedni i przednie koła. Wał obraca się, koła nie ciągną: most/siłownik. Wał stoi: skrzynka/sterowanie. Oba działają, a auto nie ciągnie przodem na śliskim: sprawdź półosie, przeguby i to, czy jedno koło nie kręci się swobodnie przez otwarty dyferencjał mostu.',
        ],
        bullets: [
          'Nie testuj wiązania na suchym asfalcie długą jazdą w zakrętach.',
          'NIEPEWNOŚĆ: dokładny przebieg testu zależy od rocznika i wyposażenia — potwierdź w manualu swojego auta.',
        ],
      },
    ],
    links: [L.diagnoza, L.tylnyMost],
    answers: [
      { label: 'Most nie zapina — siłownik', next: 'T3' },
      { label: 'Skrzynka nie napędza wału (przyciski)', next: 'T5' },
      { label: 'Skrzynka nie napędza wału (dźwignia)', next: 'T8' },
    ],
    sources: [TSB76, FORUM],
  },
  T3: {
    id: 'T3', kind: 'check', level: 'z narzędziami',
    title: 'Siłownik przedniego mostu: zasilanie i czas zapinania',
    short: 'Termiczny ma zapinać w 5–30 s. Brak zasilania udaje martwy siłownik.',
    graphic: 'thermal',
    sections: [
      {
        heading: 'Pomiar przed wymianą',
        body: [
          'Wybierz 4HI i zmierz na złączu siłownika zasilanie i masę pod obciążeniem (lampa testowa albo multimetr z obciążeniem). Jest zasilanie, a most nie zapina po 30 s w cieple: siłownik albo mechanika widełek/tulei. Brak zasilania: bezpiecznik 4WD, wyłącznik pozycji skrzynki, wiązka i złącza. Siłownik wkręcony jest w obudowę mostu i przesuwa widełki; po demontażu sprawdź, czy trzpień chodzi i czy widełki nie są uszkodzone.',
          'Z forum własnymi słowami: nawet kilkumiesięczny zamiennik siłownika potrafi przestać działać, więc „nowy” nie zwalnia z pomiaru.',
        ],
        bullets: [
          'Korozja pinów i woda w złączu to częsta przyczyna przy objawach „raz działa”.',
          'Nie zasilaj siłownika na stole w sposób niezgodny z instrukcją zestawu — sprawdź zakres ruchu po montażu w moście.',
        ],
      },
    ],
    partIds: ['zestaw-upgrade-silownika', 'silownik-elektryczny', 'wiazka-silownika'],
    toolNames: ['Multimetr cyfrowy', 'Próbnik 12 V / lampa testowa'],
    links: [L.schematy, L.diagnoza],
    answers: [
      { label: 'Siłownik martwy / wolny — upgrade', next: 'T4' },
      { label: 'Brak zasilania siłownika', next: 'T7' },
      { label: 'Plan wymiany krok po kroku', next: 'R1' },
    ],
    sources: [TSB76, FORUM],
  },
  T4: {
    id: 'T4', kind: 'check', level: 'z narzędziami',
    title: 'Upgrade termiczny → elektryczny wg biuletynu GM',
    short: 'Siłownik z silnikiem, dystans i wiązka. Wyjątek ciężkich 1988–1993.',
    graphic: 'thermal',
    sections: [
      {
        heading: 'Co mówi biuletyn 76-43-01A',
        body: [
          'GM zalecał wymianę siłownika termicznego na elektryczny z silnikiem wraz z zestawem wiązki dla 1988–1997 K, z wyjątkiem 1988–1993 powyżej 8500 lb GVW, gdzie nowy siłownik nie może być zamontowany i termiczny pozostaje częścią serwisową. Nowy siłownik nie zależy od temperatury. Sprawny termiczny zapinający w 5–30 s nie wymagał wymiany gwarancyjnej — upgrade był na życzenie właściciela.',
          'Montaż zestawu: zdejmij osłonę mostu, oczyść okolice, odłącz złącze, wykręć stary siłownik, włóż dystans płaską stroną do widełek, wkręć nowy do osadzenia kołnierza, podłącz wiązkę i wykonaj jedno wodoodporne połączenie w obwodzie zasilania właściwym dla rocznika. Połączenia muszą być szczelne.',
        ],
        bullets: [
          'Jeśli siłownik klinuje przed osadzeniem, wyjmij go i dosadź dystans — nie dokręcaj na siłę.',
          'W mostach z żeliwną rurą (K3500) zadzior odlewniczy może ocierać o siłownik.',
        ],
      },
    ],
    partIds: ['zestaw-upgrade-silownika', 'silownik-elektryczny', 'wiazka-silownika'],
    links: [L.gdzieKupic, L.zamiennosc],
    answers: [
      { label: 'Plan wymiany siłownika', next: 'R1' },
      { label: 'Mój jest ciężki 1988–1993 >8500 lb', next: 'R1' },
      { label: 'Wróć do testu zasilania', next: 'T3' },
    ],
    sources: [TSB76, 'Instrukcja wiązki Dorman 600-600 otwarta w sesji'],
  },
  T5: {
    id: 'T5', kind: 'check', level: 'z narzędziami',
    title: 'Enkoder i silnik wyboru NP243',
    short: 'Silnik obraca wałek, enkoder raportuje pozycję. DTC 2 ogranicza tryby.',
    graphic: 'encoder',
    sections: [
      {
        heading: 'Jak to działa i jak pada',
        body: [
          'Silnik wyboru to dwukierunkowy silnik DC z przekładnią: TCCM podaje napięcie jedną polaryzacją dla ruchu w jedną stronę i odwraca ją dla ruchu powrotnego, a przekładnia obraca wałek poruszający widełkami trybu i zakresu. Enkoder w zespole silnika zgłasza pozycję; TCCM sprawdza kolejność pozycji podczas przełączania. Po 8 błędnych odczytach zapisuje DTC 2 (błąd enkodera) i pozwala tylko na przełączenia 2HI ↔ 4LO.',
          'Typowe przyczyny: korozja/woda w złączu, zużyte ścieżki enkodera, słaby silnik, wiązanie mechaniczne skrzynki. Silnik słychać, a pozycja się nie zmienia: enkoder albo przekładnia. Cisza przy przycisku: zasilanie, przełącznik, TCCM albo martwy silnik — rozstrzyga pomiar napięcia na silniku podczas żądania.',
        ],
        bullets: [
          'Napięcie na silniku podczas żądania + brak ruchu = silnik/mechanika.',
          'Brak napięcia = w górę łańcucha: przełącznik, TCCM, zasilanie, masy.',
        ],
      },
    ],
    partIds: ['silnik-enkoder-243'],
    toolNames: ['Multimetr cyfrowy', 'Preparat do styków elektrycznych'],
    links: [L.kody, L.schematy],
    answers: [
      { label: 'Kody TCCM i ich znaczenie', next: 'T6' },
      { label: 'Plan wymiany silnika enkodera', next: 'R2' },
      { label: 'Przełącznik i złącza najpierw', next: 'T7' },
    ],
    sources: ['Diagnostyka NV243 i enkodera TCCM otwarta w sesji', `${GM99}, s. 4-234`],
  },
  T6: {
    id: 'T6', kind: 'check', level: 'z narzędziami',
    title: 'TCCM NP243: kody DTC 1–4 i zasilanie',
    short: 'Moduł wymienia się na końcu. Kody wymigasz przyciskami albo skanerem TCCM.',
    graphic: 'encoder',
    sections: [
      {
        heading: 'Kody przed częściami',
        body: [
          'Diagnostyka NV243 opisuje kody: DTC 1 — utrata zasilania podtrzymania pamięci TCCM, DTC 2 — błąd silnika/enkodera podczas przełączania, DTC 3 — obwód silnika nie działa przy załączeniu/wyłączeniu, DTC 4 — pamięć RAM/ROM TCCM (wtedy moduł do wymiany). Kody można wymigać przyciskami po zwarciu pinu 13 złącza DLC do masy przy zapłonie włączonym po co najmniej 5 s przerwy; jedno mignięcie wszystkich przycisków oznacza brak kodów. NIEPEWNOŚĆ: potwierdź procedurę i pin dla swojego rocznika w manualu — nie zwieraj pinów na ślepo.',
          'Przed wymianą TCCM sprawdź bezpieczniki, stałe zasilanie, zasilanie po zapłonie i masy pod obciążeniem oraz złącza modułu. Słaby akumulator i masy potrafią udawać awarię sterowania.',
        ],
        bullets: [
          'DTC 2 kieruje do enkodera/silnika i złączy, nie od razu do TCCM.',
          'DTC 1 po odłączeniu akumulatora może być skutkiem, nie przyczyną.',
        ],
      },
    ],
    partIds: ['tccm-np1', 'silnik-enkoder-243'],
    toolNames: ['Skaner z obsługą TCCM / kodów nadwozia', 'Multimetr cyfrowy'],
    links: [L.kody, L.rozruch, L.schematy],
    answers: [
      { label: 'DTC 2 — enkoder', next: 'T5' },
      { label: 'DTC 3 — obwód silnika', next: 'T7' },
      { label: 'Plan: TCCM / przełącznik / wiązka', next: 'R3' },
    ],
    sources: ['Diagnostyka NV243 (DTC 1–4) otwarta w sesji', `${GM99}, s. 4-234`],
  },
  T7: {
    id: 'T7', kind: 'check', level: 'z narzędziami',
    title: 'Przełącznik, bezpieczniki, złącza i masy',
    short: 'Tanie przyczyny najpierw: zasilanie, korozja, cofnięte piny, słaba masa.',
    graphic: 'encoder',
    sections: [
      {
        heading: 'Kolejność kontroli',
        body: [
          'Sprawdź bezpieczniki układu 4WD/TCCM wg schematu rocznika, napięcie akumulatora i masy. Obejrzyj złącza: przełącznika na desce, TCCM, silnika enkodera pod autem i siłownika mostu. Zielona korozja, woda i cofnięty pin potrafią dać migające przyciski, brak zapinania mostu i fałszywe kody enkodera.',
          'Pomiar rób pod obciążeniem: samo 12 V na rozłączonym złączu nie dowodzi, że obwód przeniesie prąd silnika albo grzałki siłownika.',
        ],
        bullets: [
          'Przyciski bez reakcji i bez kontrolek: zasilanie/przełącznik/masa.',
          'Reakcja jest, przełączenie niedokończone: silnik, enkoder, mechanika, most.',
        ],
      },
    ],
    partIds: ['przelacznik-243', 'tccm-np1'],
    toolNames: ['Multimetr cyfrowy', 'Próbnik 12 V / lampa testowa', 'Preparat do styków elektrycznych'],
    links: [L.schematy, L.rozruch, L.kody],
    answers: [
      { label: 'Zasilanie OK — enkoder/silnik', next: 'T5' },
      { label: 'Zasilanie OK — siłownik mostu', next: 'T3' },
      { label: 'Plan naprawy sterowania', next: 'R3' },
    ],
    sources: [`${GM99}, s. 4-234`, 'Diagnostyka NV243 otwarta w sesji'],
  },
  T8: {
    id: 'T8', kind: 'check', level: 'z narzędziami',
    title: 'Cięgno NP241: tulejki, detenty, regulacja',
    short: 'Luźna dźwignia to zwykle połączenie pręta, nie wnętrze skrzynki.',
    graphic: 'uklad',
    sections: [
      {
        heading: 'Oględziny pod autem',
        body: [
          'Z pomocnikiem poruszającym dźwignią obserwuj pręt i dźwignię na skrzynce. Pręt wyskakujący z otworu, brakująca/rozpadająca się tulejka albo duży luz oznaczają, że ruch dźwigni nie dochodzi do wałka wyboru. Wymień tulejki, oczyść i nasmaruj połączenie, a potem sprawdź, czy pozycje dźwigni zgadzają się z detentami skrzynki 2H/4H/N/4L.',
          'Jeśli cięgno jest sztywne i detenty czuć, a 4LO nadal nie wchodzi, wróć do procedury (toczenie, neutralny skrzyni, jeden ruch) i wiązania napędu po jeździe na suchym.',
        ],
        bullets: [
          'Nie reguluj cięgna „na oko” bez ustawienia skrzynki w znanej pozycji detentu.',
          'Twarda dźwignia + brak przodu = siłownik mostu, nie cięgno.',
        ],
      },
    ],
    partIds: ['tulejki-ciegna'],
    links: [L.diagnoza, L.skrzynia],
    answers: [
      { label: 'Plan naprawy cięgna', next: 'R4' },
      { label: 'Procedura 4LO krok po kroku', next: 'T9' },
      { label: 'Cięgno OK — sprawdź most', next: 'T3' },
    ],
    sources: [OM97, 'Opisy cięgna NP241 otwarte w sesji'],
  },
  T9: {
    id: 'T9', kind: 'check', level: 'każdy',
    title: 'Procedura 4HI, 4LO, neutral i holowanie',
    short: '4HI w ruchu, 4LO prawie na postoju i w N. Neutral skrzynki = auto może się toczyć.',
    graphic: 'uklad',
    sections: [
      {
        heading: 'Z instrukcji obsługi C/K 1997',
        body: [
          'Przyciski NP243: 2HI ↔ 4HI można przełączać w ruchu; most zapina się automatycznie z opóźnieniem. Do 4LO i z 4LO: postój albo poniżej 3 mph (4,8 km/h), skrzynia w N, najlepiej toczenie 1–2 mph; poczekaj, aż kontrolka przestanie migać, zanim wrzucisz bieg. Żądanie 4LO na biegu albo za szybko miga 30 s i wraca do poprzedniego trybu.',
          'Dźwignia NP241: 2H ↔ 4H w ruchu (zdjęcie nogi z gazu pomaga, w silny mróz zwolnij/stań), do 4L/N toczenie 1–3 mph, skrzynia w N albo sprzęgło, jeden ciągły ruch bez pauzy w N skrzynki. Neutral skrzynki odłącza koła od silnika — auto toczy się mimo P skrzyni automatycznej; zaciągnij postojowy i zabezpiecz koła.',
        ],
        bullets: [
          '4HI/4LO na suchym asfalcie: szybsze zużycie opon, cięższe przełączanie, hałas.',
          'Holowanie: neutral skrzynki tylko wg instrukcji rocznika; NIEPEWNOŚĆ co do procedury przycisków — potwierdź w swojej instrukcji.',
        ],
      },
    ],
    links: [L.diagnoza, L.skrzynia, L.naped246],
    answers: [
      { label: 'Mimo procedury nie przełącza (przyciski)', next: 'A3' },
      { label: 'Mimo procedury nie przełącza (dźwignia)', next: 'A4' },
      { label: 'Zasady eksploatacji part-time', next: 'R9' },
    ],
    sources: [`${OM97}, s. 2-24–2-26`],
  },
  T10: {
    id: 'T10', kind: 'check', level: 'każdy',
    title: 'Płyn NP241/NP243: Dexron III, poziom, wymiana',
    short: 'Ok. 2,3 l Dexron III. AutoTrak II zostaw dla 246.',
    graphic: 'porownanie',
    sections: [
      {
        heading: 'Poziom i rodzaj',
        body: [
          'Manual GM 1999: NV241 i NV243 używają Dexron III GM 12346143, ok. 2,3 l, poziom do dolnej krawędzi otworu wlewowego. Nie wlewaj AutoTrak II 12378396 — to płyn sprzęgła NVG 246. Ciemny płyn, zapach spalenizny albo płatki metalu na magnesie korka mówią o zużyciu wnętrza, nie tylko o terminie wymiany.',
          'Przy wymianie najpierw odkręć korek wlewowy (żeby nie zostać ze spuszczonym płynem i zakleszczonym korkiem), potem spustowy. Sprawdź odpowietrznik: zatkanie wypycha płyn uszczelniaczami.',
        ],
        bullets: [
          'Czerwona plama pod środkiem auta to zwykle Dexron ze skrzynki, nie olej silnikowy.',
          'Poziom sprawdzaj na równym podłożu, auto podparte bezpiecznie.',
        ],
      },
    ],
    partIds: ['plyn-dexron3', 'uszczelniacze-korki'],
    toolNames: ['Pompa do oleju / strzykawka warsztatowa', 'Podnośnik i podstawki warsztatowe'],
    links: [L.pojemnosci, L.naped246],
    answers: [
      { label: 'Plan wymiany płynu i korków', next: 'R5' },
      { label: 'Metal w płynie / hałas', next: 'T11' },
      { label: 'Wyciek z wyjścia wału', next: 'R5' },
    ],
    sources: [`${GM99}, s. 4-213, 4-234, 4-270`],
  },
  T11: {
    id: 'T11', kind: 'check', level: 'warsztat',
    title: 'Wnętrze skrzynki: łańcuch, pierścień, pompa, widełki',
    short: 'Stuk, grzechot, wyskakiwanie z 4LO i metal w płynie to już remont, nie regulacja.',
    graphic: 'porownanie',
    sections: [
      {
        heading: 'Objawy zużycia mechanicznego',
        body: [
          'Rozciągnięty łańcuch napędza przód z luzem: stuk przy ruszaniu i zmianie gazu, klekot pod podłogą na lekkim gazie/wybiegu. Zużyte nakładki widełek i tuleje zakresu dają wyskakiwanie z 4LO albo niedopchnięte pozycje. Pęknięty pierścień osadczy wału wyjściowego pozwala wałowi wędrować i daje zgrzyt „pudełka kamieni”. Zużyta pompa oleju potrafi ocierać o aluminiową obudowę — płatki aluminium w płynie to sygnał stop.',
          'To hipotezy do potwierdzenia po otwarciu skrzynki, nie wyrok z objawu: podobne stuki dają krzyżaki wałów, luzy mostów i mocowania.',
        ],
        bullets: [
          'Najpierw płyn, magnes korka i luzy wałów/krzyżaków.',
          'Remont: łańcuch, łożyska, uszczelniacze, widełki i ocena obudowy w jednym otwarciu.',
        ],
      },
    ],
    partIds: ['lancuch-zestaw', 'uszczelniacze-korki', 'plyn-dexron3'],
    links: [L.skrzynia, L.tylnyMost, L.gdzieKupic],
    answers: [
      { label: 'Plan remontu warsztatowego', next: 'R6' },
      { label: 'Kupić używaną zamiast remontu', next: 'R7' },
      { label: 'Najpierw płyn i magnes', next: 'T10' },
    ],
    sources: ['Opisy usterek NP241C/NP243 otwarte w sesji', `${GM99}, s. 4-213, 4-234`],
  },
  T12: {
    id: 'T12', kind: 'check', level: 'każdy',
    title: 'Porównanie reduktorów: NP241 vs NP243 vs NVG 246',
    short: 'Ten sam reduktor 2,72:1, inne sterowanie, inny płyn tylko w 246.',
    graphic: 'porownanie',
    sections: [
      {
        heading: 'Tabela w punktach',
        body: [
          'Wspólne 241/243: part-time bez dyferencjału międzyosiowego, łańcuch na przód, planetarny reduktor 2,72:1, aluminiowa obudowa, Dexron III ok. 2,3 l, siłownik zapinania przedniego mostu (termiczny w starszych, elektryczny w późniejszych/po upgrade). Różnica to sterowanie: 241 dźwignią i cięgnem, 243 przyciskami, TCCM i silnikiem z enkoderem.',
        ],
        bullets: [
          'NP241 NP2: najprostsza, brak TCCM/enkodera; słabe punkty: tulejki cięgna, siłownik mostu, łańcuch.',
          'NP243 NP1: wygoda przycisków; słabe punkty: enkoder, silnik, TCCM, złącza, siłownik mostu.',
          'NVG 246 NP8: AUTO ze sprzęgłem i czujnikami wałów; płyn tylko 12378396; osobny przewodnik.',
          'Żadna z 241/243 nie nadaje się do stałej jazdy 4HI na suchym asfalcie.',
        ],
      },
    ],
    links: [L.naped246, L.rpo, L.zamiennosc],
    answers: [
      { label: 'Wybieram / kupuję skrzynkę', next: 'R7' },
      { label: 'Swap między typami', next: 'R8' },
      { label: 'Mam 246 — przejdź do jej objawów', next: 'A6' },
    ],
    sources: [`${GM99}, s. 4-213, 4-234, 4-270`, 'Opisy skrzynek 241/243 otwarte w sesji'],
  },
  R1: {
    id: 'R1', kind: 'solution', level: 'z narzędziami',
    title: 'Plan: siłownik mostu — upgrade na elektryczny',
    short: 'Zestaw z wiązką i dystansem, jedno szczelne połączenie, test zapinania.',
    graphic: 'thermal',
    sections: [
      {
        heading: 'Kroki',
        body: [],
        steps: [
          'Potwierdź, że masz siłownik termiczny i że auto nie jest wyjątkiem 1988–1993 powyżej 8500 lb GVW.',
          'Zdejmij osłonę mostu, oczyść okolice siłownika, odłącz złącze i wykręć stary siłownik.',
          'Włóż dystans z zestawu płaską stroną do widełek; wkręć nowy siłownik do osadzenia kołnierza, bez siłowego dokręcania przy klinowaniu.',
          'Podłącz wiązkę adaptacyjną, poprowadź ją wzdłuż fabrycznej i wykonaj jedno wodoodporne połączenie w obwodzie zasilania właściwym dla rocznika.',
          'Przetestuj 2HI ↔ 4HI kilka razy: zapinanie ma być szybkie i powtarzalne, także na zimno; sprawdź wycieki i kontrolkę.',
        ],
      },
    ],
    partIds: ['zestaw-upgrade-silownika', 'silownik-elektryczny', 'wiazka-silownika'],
    toolNames: ['Multimetr cyfrowy', 'Podnośnik i podstawki warsztatowe'],
    links: [L.gdzieKupic, L.diagnoza],
    answers: [
      { label: 'Po wymianie nadal brak przodu', next: 'T2' },
      { label: 'Zasady eksploatacji zimą', next: 'R9' },
    ],
    sources: [TSB76, 'Instrukcja wiązki Dorman 600-600 otwarta w sesji'],
  },
  R2: {
    id: 'R2', kind: 'solution', level: 'z narzędziami',
    title: 'Plan: wymiana silnika wyboru z enkoderem NP243',
    short: 'Po kodach i pomiarze, nie w ciemno. Porównaj stary silnik przed montażem.',
    graphic: 'encoder',
    sections: [
      {
        heading: 'Kroki',
        body: [],
        steps: [
          'Odczytaj kody TCCM i zmierz napięcie na silniku podczas żądania przełączenia; wymieniaj dopiero, gdy zasilanie i złącza są sprawne.',
          'Ustaw skrzynkę w znanej pozycji (np. 2HI, jeśli da się przełączyć) i odłącz akumulator.',
          'Odłącz złącze silnika, odkręć mocowanie i zdejmij zespół; porównaj wałek, złącze i numer ze starym.',
          'Zamontuj nowy zespół bez obracania wałka na siłę, podłącz złącze i zabezpiecz wiązkę przed wodą i temperaturą.',
          'Przetestuj 2HI → 4HI → 4LO wg procedury i ponownie odczytaj kody; miganie ma kończyć się stałą kontrolką.',
        ],
      },
    ],
    partIds: ['silnik-enkoder-243'],
    toolNames: ['Multimetr cyfrowy', 'Preparat do styków elektrycznych'],
    links: [L.kody, L.gdzieKupic],
    answers: [
      { label: 'Nadal migają przyciski', next: 'T6' },
      { label: 'Przód nie ciągnie mimo przełączenia', next: 'T3' },
    ],
    sources: ['Diagnostyka NV243 otwarta w sesji', FORUM],
  },
  R3: {
    id: 'R3', kind: 'solution', level: 'z narzędziami',
    title: 'Plan: TCCM, przełącznik i wiązka NP243',
    short: 'Zasilanie i masy pod obciążeniem, kody, dopiero potem moduł.',
    graphic: 'encoder',
    sections: [
      {
        heading: 'Kroki',
        body: [],
        steps: [
          'Odczytaj DTC 1–4 i zapisz je przed kasowaniem.',
          'Sprawdź bezpieczniki, stałe zasilanie, zasilanie po zapłonie i masy TCCM pod obciążeniem.',
          'Obejrzyj i oczyść złącza przełącznika, TCCM, silnika enkodera i siłownika mostu; napraw cofnięte piny i korozję.',
          'Jeśli DTC 4 wraca przy sprawnym zasilaniu, wymień TCCM na zgodny z VIN/rocznikiem NP1.',
          'Po naprawie wykonaj kilka przełączeń 2HI/4HI/4LO i potwierdź brak kodów.',
        ],
      },
    ],
    partIds: ['tccm-np1', 'przelacznik-243'],
    toolNames: ['Skaner z obsługą TCCM / kodów nadwozia', 'Multimetr cyfrowy'],
    links: [L.schematy, L.rozruch, L.kody],
    answers: [
      { label: 'Kody wskazują enkoder', next: 'R2' },
      { label: 'Brak zasilania siłownika mostu', next: 'T3' },
    ],
    sources: ['Diagnostyka NV243 (DTC 1–4) otwarta w sesji'],
  },
  R4: {
    id: 'R4', kind: 'solution', level: 'z narzędziami',
    title: 'Plan: cięgno NP241 — tulejki i regulacja',
    short: 'Nowe tulejki, czyste połączenie, detenty zgodne z dźwignią.',
    graphic: 'uklad',
    sections: [
      {
        heading: 'Kroki',
        body: [],
        steps: [
          'Podnieś i podeprzyj auto; zlokalizuj pręt cięgna i dźwignię na skrzynce.',
          'Usuń resztki starych tulejek, oczyść otwory i sprawdź, czy pręt nie jest wygięty.',
          'Wciśnij nowe tulejki równomiernie (pomaga zacisk), lekko nasmaruj i wepnij pręt do zatrzasku.',
          'Ustaw skrzynkę w znanym detencie i sprawdź zgodność pozycji dźwigni 2H/4H/N/4L; reguluj tylko wg manualu rocznika.',
          'Przetestuj 4HI w ruchu i 4LO wg procedury; dźwignia ma mieć wyraźne detenty bez luzu.',
        ],
      },
    ],
    partIds: ['tulejki-ciegna'],
    toolNames: ['Podnośnik i podstawki warsztatowe'],
    links: [L.diagnoza, L.gdzieKupic],
    answers: [
      { label: 'Dźwignia OK, przodu brak', next: 'T3' },
      { label: '4LO wyskakuje pod obciążeniem', next: 'T11' },
    ],
    sources: [OM97, 'Opisy cięgna NP241 otwarte w sesji'],
  },
  R5: {
    id: 'R5', kind: 'solution', level: 'każdy',
    title: 'Plan: płyn, korki, uszczelniacze i odpowietrznik',
    short: 'Dexron III ok. 2,3 l, najpierw korek wlewowy, magnes pod lupą.',
    graphic: 'porownanie',
    sections: [
      {
        heading: 'Kroki',
        body: [],
        steps: [
          'Rozgrzej napęd krótką jazdą w 2HI, postaw auto równo i podeprzyj bezpiecznie.',
          'Odkręć najpierw korek wlewowy, potem spustowy; obejrzyj płyn i magnes korka.',
          'Wymień zużyte uszczelniacze wyjść tylko po sprawdzeniu odpowietrznika i powierzchni piast wałów.',
          'Wlej Dexron III do dolnej krawędzi otworu wlewowego (ok. 2,3 l), dokręć korki bez narzędzia udarowego.',
          'Krótka jazda, kontrola wycieków i ponowny poziom.',
        ],
      },
    ],
    partIds: ['plyn-dexron3', 'uszczelniacze-korki'],
    toolNames: ['Pompa do oleju / strzykawka warsztatowa', 'Podnośnik i podstawki warsztatowe'],
    links: [L.pojemnosci, L.gdzieKupic],
    answers: [
      { label: 'Metal w płynie', next: 'T11' },
      { label: 'Hałas po wymianie płynu', next: 'A5' },
    ],
    sources: [`${GM99}, s. 4-213, 4-234`],
  },
  R6: {
    id: 'R6', kind: 'solution', level: 'warsztat',
    title: 'Plan: remont skrzynki 241/243 w warsztacie',
    short: 'Jedno otwarcie: łańcuch, łożyska, widełki, pierścień, pompa, obudowa.',
    graphic: 'porownanie',
    sections: [
      {
        heading: 'Zakres do ustalenia z warsztatem',
        body: [
          'Po potwierdzeniu objawów płynem i luzami warsztat otwiera skrzynkę i ocenia: łańcuch i koła zębate, nakładki widełek, tuleje zakresu, pierścień osadczy wału, pompę oleju i ślady tarcia o obudowę, łożyska oraz uszczelniacze. Sama wymiana łańcucha przy zużytych kołach albo porysowanej obudowie to pozorna oszczędność.',
        ],
        bullets: [
          'Ustal przed demontażem: części po tabliczce skrzynki, gwarancja, płyn Dexron III po remoncie.',
          'Po remoncie test wszystkich trybów i kontrola wycieków po rozgrzaniu.',
        ],
      },
    ],
    partIds: ['lancuch-zestaw', 'uszczelniacze-korki', 'plyn-dexron3'],
    links: [L.gdzieKupic, L.skrzynia],
    answers: [
      { label: 'Zamiast remontu używana skrzynka', next: 'R7' },
      { label: 'Objawy po remoncie', next: 'A5' },
    ],
    sources: ['Opisy usterek NP241C/NP243 otwarte w sesji'],
  },
  R7: {
    id: 'R7', kind: 'solution', level: 'z narzędziami',
    title: 'Plan: zakup używanej skrzynki 241/243 bez wtopy',
    short: 'Tabliczka, wypusty, wyjścia, czujniki i sterowanie muszą pasować do auta.',
    graphic: 'porownanie',
    sections: [
      {
        heading: 'Checklista przed zapłatą',
        body: [],
        bullets: [
          'Model z tabliczki zgodny ze sterowaniem auta: 241 do dźwigni, 243 do przycisków bez AUTO; 246 to inny układ i płyn.',
          'Liczba wypustów wałka wejściowego (27 vs 32) zgodna ze skrzynią biegów.',
          'Wyjście przednie po właściwej stronie, typ jarzma, czujnik prędkości i wyłącznik pozycji zgodne z rocznikiem.',
          'Luzy wałów, stan płynu/magnesu, pęknięcia obudowy, ślady tarcia pompy; obrót ręką bez zgrzytów.',
          'W NP243 dolicz ryzyko silnika enkodera — cena bez niego to inna oferta.',
        ],
      },
    ],
    partIds: ['lancuch-zestaw', 'silnik-enkoder-243', 'plyn-dexron3'],
    links: [L.zamiennosc, L.gdzieKupic, L.rpo],
    answers: [
      { label: 'Porównaj typy jeszcze raz', next: 'T12' },
      { label: 'Swap na inny typ sterowania', next: 'R8' },
    ],
    sources: ['Karty skrzynek NP241/NP243 otwarte w sesji', `${GM99}, s. 4-213, 4-234`],
  },
  R8: {
    id: 'R8', kind: 'solution', level: 'warsztat',
    title: 'Plan: konwersja 241 ↔ 243 albo na NVG 246',
    short: 'To nie jest plug-and-play: sterowanie, wiązka, płyn i most muszą grać razem.',
    graphic: 'porownanie',
    sections: [
      {
        heading: 'Co trzeba zmienić razem',
        body: [
          '241 → 243 wymaga przycisków, TCCM, wiązki, silnika enkodera i zgodnego siłownika mostu; 243 → 241 wymaga dźwigni, cięgna, otworu/tunelu i usunięcia lub obejścia sterowania elektrycznego. Przejście na 246 dokłada AUTO, sprzęgło, czujniki wałów, inny TCCM/przełącznik i płyn 12378396. Samo przykręcenie skrzynki do skrzyni biegów nie kończy konwersji.',
          'NIEPEWNOŚĆ: dokładny zakres wiązki i kalibracji zależy od rocznika, silnika i skrzyni — projektuj swap na schematach swojego auta, nie na forumowej liście części.',
        ],
        bullets: [
          'Sprawdź wypusty wałka wejściowego i długość wałów napędowych przed zakupem.',
          'Po swapie testuj zapinanie mostu, kontrolki i kody, nie tylko jazdę w 2HI.',
        ],
      },
    ],
    partIds: ['tccm-np1', 'przelacznik-243', 'silnik-enkoder-243', 'tulejki-ciegna'],
    links: [L.zamiennosc, L.naped246, L.schematy],
    answers: [
      { label: 'Zostaję przy swoim typie — zakup', next: 'R7' },
      { label: 'Porównanie typów', next: 'T12' },
    ],
    sources: [`${GM99}, s. 4-213, 4-234, 4-270`, 'Opisy zamienności skrzynek otwarte w sesji'],
  },
  R9: {
    id: 'R9', kind: 'solution', level: 'każdy',
    title: 'Plan: eksploatacja part-time w Polsce i zimą',
    short: '2HI na asfalt, 4HI na śliskie, 4LO na ciężki teren. Ćwicz przełączanie.',
    graphic: 'uklad',
    sections: [
      {
        heading: 'Zasady, które oszczędzają skrzynkę',
        body: [],
        bullets: [
          'Suchy asfalt i autostrady: 2HI. Śnieg, lód, błoto, piasek: 4HI. Stromizny, głęboki śnieg/błoto, powolne ciągnięcie: 4LO.',
          'Równe opony i ciśnienia przód/tył — różne obwody nasilają wiązanie i zużycie łańcucha.',
          'Raz w miesiącu przełącz 4HI na śliskim i 4LO wg procedury, żeby siłownik, silnik i cięgno nie zastygły.',
          'Przed zimą: płyn skrzynki, złącza siłownika/enkodera, test zapinania mostu na zimno.',
          'Po jeździe w 4HI na przyczepnym podłożu rozładuj wiązanie prostą jazdą na śliskim przed przełączeniem do 2HI.',
        ],
      },
    ],
    partIds: ['plyn-dexron3', 'zestaw-upgrade-silownika'],
    links: [L.felgi, L.diagnoza, L.naped246],
    answers: [
      { label: 'Zimą zapina wolno', next: 'A2' },
      { label: 'Jak działa part-time', next: 'I1' },
    ],
    sources: [OM97, TSB76],
  },
  I1: {
    id: 'I1', kind: 'info',
    title: 'Jak działa part-time 4x4 bez AUTO',
    short: 'Łańcuch na przód, reduktor 2,72:1, sztywne sprzęgnięcie wałów, most zapinany siłownikiem.',
    graphic: 'uklad',
    sections: [
      {
        heading: 'Przepływ momentu',
        body: [
          'W 2HI moment idzie tylko na wał tylny, a przedni most jest rozpięty siłownikiem, więc przednie koła nie napędzają wału przedniego. W 4HI skrzynka łańcuchem napędza też wał przedni, a siłownik zapina most tuleją na półosi. W 4LO planetarny reduktor dokłada przełożenie 2,72:1. Ponieważ nie ma dyferencjału międzyosiowego, przód i tył muszą obracać się razem — na śliskim to zaleta, na suchym asfalcie wiązanie.',
          'Sterowanie różni tylko sposób wyboru: ręka i cięgno w 241 albo przyciski, TCCM, silnik i enkoder w 243. Most zapina osobny siłownik — termiczny w starszych, elektryczny w późniejszych i po upgrade z biuletynu GM.',
        ],
      },
    ],
    links: [L.naped246, L.rpo, L.diagnoza],
    answers: [
      { label: 'Porównaj 241 / 243 / 246', next: 'T12' },
      { label: 'Brak napędu na przód', next: 'A1' },
      { label: 'Zasady eksploatacji', next: 'R9' },
    ],
    sources: ['Opisy skrzynek 241/243 otwarte w sesji', TSB76, OM97],
  },
};
