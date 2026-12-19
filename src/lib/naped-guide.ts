import type { GuideGraphic, GuideNode, GuidePart, GuideTool, GuideValue } from './guide-tree';

/**
 * Przewodnik Napęd 4x4 NVG 246 (NP8, Auto 4WD) — drzewko decyzyjne GMT400.
 * Treść własnymi słowami; przy wartościach dokument i strona manuala
 * GM 1999 tom 1, rozdział Driveline/Axle (s. 4-213–4-365).
 * Ceny świadomie nie są pokazywane. ASIN-ów nie podano — linki afiliacyjne
 * prowadzą do wyszukiwania Amazon po nazwie/numerze; części dobieraj po
 * RPO NP8/NP1/NP2 i VIN. Płyn 246 to Automatic Transfer Case Fluid
 * GM 12378396 (AutoTrak II) — nie Dexron.
 */

export const NAPED_GRAPHICS: Record<string, GuideGraphic> = {
  uklad: {
    id: 'uklad',
    src: '/naped-illustrations/uklad-napedu.svg',
    alt: 'Ilustracja techniczna układu napędu 4x4 GMT400: silnik, skrzynia 4L60-E lub 4L80-E, skrzynka rozdzielcza NVG 246 NP8 z silnikiem i enkoderem, wał przedni do przedniego mostu z siłownikiem, wał tylny oraz moduł TCCM z przełącznikiem 2HI AUTO 4HI 4LO',
    plate: 'UKŁAD NAPĘDU 4x4',
    view: 'Widok ogólny',
    caption: 'Skrzynka NVG 246 (NP8) dzieli moment między wał tylny i przedni; siłownik zapina przedni most, a TCCM steruje silnikiem wyboru i trybem AUTO na podstawie czujników prędkości wałów (tom 1, s. 4-365).',
    legend: ['Skrzynka NVG 246 NP8 i enkoder', 'Przedni most i siłownik zapinania', 'TCCM i przełącznik trybów', 'Tylny most'],
  },
  skrzynka: {
    id: 'skrzynka',
    src: '/naped-illustrations/skrzynka-przekroj.svg',
    alt: 'Ilustracja techniczna przekroju skrzynki NVG 246: przekładnia planetarna reduktora 4LO, łańcuch napędu przedniego wyjścia, sprzęgło wielopłytkowe dociskane silnikiem wyboru oraz silnik z enkoderem',
    plate: 'SKRZYNKA NVG 246',
    view: 'Przekrój schematyczny',
    caption: 'Reduktor planetarny daje 4LO, łańcuch napędza przednie wyjście, a sprzęgło wielopłytkowe dociskane przez silnik wyboru dozuje moment na przód w AUTO i 4HI. Płyn 12378396, ok. 2,3 l (tom 1, s. 4-270, 4-365).',
    legend: ['Przekładnia planetarna 4LO', 'Sprzęgło wielopłytkowe', 'Silnik wyboru i enkoder', 'Łańcuch przedniego wyjścia'],
  },
  enkoder: {
    id: 'enkoder',
    src: '/naped-illustrations/enkoder.svg',
    alt: 'Ilustracja techniczna silnika wyboru i enkodera NVG 246: silnik DC z przekładnią obracający wałek wyboru, enkoder z kanałami P A B C o progach On do 1 V i Off powyżej 3 V przy zasilaniu 8 V oraz moduł TCCM sterujący PWM silnika A/B i blokadą',
    plate: 'SILNIK I ENKODER',
    view: 'Diagnostyka',
    caption: 'Silnik DC z przekładnią obraca wałek wyboru w obie strony; enkoder czterema kanałami P/A/B/C zgłasza pozycję AUTO/2HI/4HI/N/4LO. On to maks. 1 V, Off powyżej 3 V, zasilanie odniesienia 8 V (tom 1, s. 4-272, 4-365).',
    legend: ['Silnik DC i przekładnia', 'Enkoder: kanały P/A/B/C', 'TCCM: PWM A/B i blokada silnika'],
  },
  slip: {
    id: 'slip',
    src: '/naped-illustrations/auto-poslizg.svg',
    alt: 'Ilustracja techniczna trybu AUTO NVG 246: wał przedni i tylny z czujnikami prędkości, różnica prędkości ATC Slip Speed oraz moduł TCCM zwiększający PWM silnika i docisk sprzęgła, z kodami C0374 po 10 sekundach bez korekcji i C0376 przy różnicy ponad 20 procent',
    plate: 'AUTO 4WD · POŚLIZG',
    view: 'Zasada działania',
    caption: 'Czujniki wałów przedniego i tylnego mierzą poślizg; TCCM zwiększa PWM silnika i docisk sprzęgła, aż prędkości się wyrównają. C0374: brak korekcji przez 10 s; C0376: różnica sygnałów ponad 20% (tom 1, s. 4-326–4-327).',
    legend: ['Czujniki prędkości wałów', 'ATC Slip Speed — różnica obr.', 'PWM silnika i docisk sprzęgła'],
  },
  porownanie: {
    id: 'porownanie',
    src: '/naped-illustrations/porownanie-241-243-246.svg',
    alt: 'Ilustracja techniczna porównania skrzynek NVG 241 NP2 z dźwignią ręczną, NVG 243 NP1 z przyciskami elektrycznymi i NVG 246 NP8 z trybem AUTO, wraz z płynami Dexron III dla 241 i 243 oraz 12378396 dla 246',
    plate: '241 · 243 · 246',
    view: 'Porównanie',
    caption: '241 (NP2) to dźwignia ręczna, 243 (NP1) przyciski bez AUTO, 246 (NP8) przyciski z AUTO 4WD. Płyny: 241/243 Dexron III, 246 tylko Automatic Transfer Case Fluid 12378396; pojemności ok. 2,3 l (tom 1, s. 4-213, 4-234, 4-270).',
    legend: ['NVG 241 NP2 — ręczna', 'NVG 243 NP1 — elektryczna', 'NVG 246 NP8 — AUTO 4WD'],
  },
};

export const NAPED_PARTS: GuidePart[] = [
  {
    id: 'plyn-autotrak', name: 'Płyn Automatic Transfer Case Fluid (AutoTrak II)', number: 'GM 12378396', gmNumber: '12378396',
    fitment: 'tylko NVG 246 NP8; ok. 2,3 l do dolnej krawędzi otworu wlewowego; nie zastępuj Dexronem',
    note: 'Manual: NV246 używa Automatic Transfer Case Fluid GM P/N 12378396, 2,3 l (tom 1, s. 4-270). Nazwa handlowa AutoTrak II — zweryfikuj na opakowaniu.',
    search: 'ACDelco Auto Trak II transfer case fluid 12378396',
  },
  {
    id: 'plyn-dexron3', name: 'Płyn Dexron III do NVG 241/243', number: 'GM 12346143 · Dexron III', gmNumber: '12346143',
    fitment: 'tylko skrzynki ręczna 241 NP2 i elektryczna 243 NP1, ok. 2,3 l; nie do 246',
    note: 'Manual: NV241 i NV243 Dexron III GM P/N 12346143, 2,3 l (tom 1, s. 4-213, 4-234).',
    search: 'Dexron III automatic transmission fluid',
  },
  {
    id: 'silnik-enkoder', name: 'Silnik wyboru z enkoderem NVG 246', number: 'silnik + enkoder NP8',
    fitment: 'dobieraj po RPO NP8 i VIN; enkoder wymienia się razem z silnikiem jako zespół',
    note: 'Trzy śruby i gumowa uszczelka do ponownego użycia; wyrównaj detent powierzchni i wałek wyboru (tom 1, s. 4-361). Moment: tabela 37 N·m, procedura 25 N·m — rozbieżność manuala.',
    search: 'NP246 transfer case encoder motor 1999 Suburban',
  },
  {
    id: 'tccm', name: 'Moduł TCCM skrzynki rozdzielczej', number: 'TCCM NP8',
    fitment: 'dobieraj po VIN; moduł używa VIN do kalibracji przełożenia mostu, skrzyni, opon i silnika',
    note: 'Bez informacji VIN moduł nie wie, której kalibracji użyć (tom 1, s. 4-365); kody C0550/C0611 dotyczą modułu i VIN.',
    search: '1999 Suburban transfer case control module TCCM NP8',
  },
  {
    id: 'przelacznik-trybow', name: 'Przełącznik trybów 2HI/AUTO/4HI/4LO', number: 'przełącznik AUTO 4WD',
    fitment: 'wersja z przyciskiem AUTO tylko dla NP8; zweryfikuj po VIN i desce rozdzielczej',
    note: 'Kod B2725 to usterka obwodu przełącznika trybów ATC (tom 1, s. 4-293).',
    search: '1999 Chevy Suburban 4WD selector switch AUTO',
  },
  {
    id: 'silownik-mostu', name: 'Siłownik zapinania przedniego mostu', number: 'siłownik przedniego mostu',
    fitment: 'dobieraj po VIN i roczniku; sprawdź też przekaźnik i bezpiecznik 4WD 20 A',
    note: 'Schemat: zasilanie siłownika przez bezpiecznik 4WD 20 A, sterowanie z TCCM, sprzężenie wyłącznikiem mostu (tom 1, s. 4-334).',
    search: '1999 Chevy Tahoe front axle actuator 4WD',
  },
  {
    id: 'czujnik-walu', name: 'Czujnik prędkości wału napędowego', number: 'czujnik wału NP8',
    fitment: 'osobne czujniki wału przedniego i tylnego oraz VSS; zweryfikuj pozycję i VIN; moment 31 N·m',
    note: 'Trzy czujniki na skrzynce: dwa na tylnym wyjściu (w tym VSS do PCM) i jeden na przednim (tom 1, s. 4-270, 4-365).',
    search: 'NP246 transfer case speed sensor',
  },
  {
    id: 'korki-uszczelniacze', name: 'Korki aluminiowe i uszczelniacze wyjść', number: 'korki alu + uszczelniacze NP8',
    fitment: 'korki spustowy i wlewowy tylko aluminiowe; stalowy korek niszczy magnezową obudowę korozją',
    note: 'Nie używaj narzędzia udarowego do korków; moment: tabela 20 N·m, procedura 47 N·m — rozbieżność manuala (tom 1, s. 4-270, 4-354).',
    search: 'NP246 transfer case drain fill plug seal kit',
  },
  {
    id: 'lancuch-zestaw', name: 'Łańcuch i zestaw naprawczy skrzynki NP8', number: 'łańcuch NP246',
    fitment: 'dobieraj po VIN i numerze skrzynki; wnętrze skrzynki opisuje osobny manual TURM',
    note: 'Hałas: zużyte łożysko lub łańcuch albo niski poziom płynu (tom 1, s. 4-353). Remont wnętrza to praca warsztatowa.',
    search: 'NP246 transfer case chain rebuild kit',
  },
  {
    id: 'waz-odpowietrznika', name: 'Wąż odpowietrznika skrzynki', number: 'odpowietrznik skrzynki',
    fitment: 'dobieraj po VIN; sprawdź zagięcie i zatkanie przed wymianą uszczelniaczy',
    note: 'Wyciek z odpowietrznika to zwykle przepełnienie; wycieki z wyjść przy zatkanym odpowietrzniku (tom 1, s. 4-353).',
    search: 'transfer case vent hose',
  },
];

export const NAPED_TOOLS: GuideTool[] = [
  { name: 'Skaner diagnostyczny z obsługą ATC/TCCM', search: 'OBD2 scanner GM transfer case bidirectional', note: 'Kody, dane enkodera, prędkości wałów i Slip Adapt PWM odczytasz skanerem przez DLC, zapłon RUN (tom 1, s. 4-270–4-272).' },
  { name: 'Multimetr cyfrowy', search: 'digital multimeter automotive', note: 'Kanały enkodera On ≤1 V / Off >3 V, zasilanie 8 V, obwody silnika A/B i masy (tom 1, s. 4-272).' },
  { name: 'Pompa do oleju / strzykawka warsztatowa', search: 'fluid transfer pump gear oil', note: 'Napełnianie skrzynki do dolnej krawędzi otworu wlewowego, ok. 2,3 l (tom 1, s. 4-354).' },
  { name: 'Klucz dynamometryczny ok. 10–60 N·m', search: 'torque wrench 10-60 Nm', note: 'Silnik/enkoder, czujnik wału 31 N·m, skrzynka do skrzyni 50 N·m; przy korkach uważaj na rozbieżność manuala (tom 1, s. 4-270).' },
  { name: 'Podnośnik i podstawki warsztatowe', search: 'axle stands jack stands 3 ton', note: 'Wymiana płynu, silnika enkodera i oględziny wycieków wymagają uniesionego, podpartego auta.' },
  { name: 'Zestaw adapterów do terminali złączy', search: 'connector terminal test adapter kit automotive', note: 'Manualowy J 35616-A: pomiar bez uszkadzania terminali i ocena nacisku styku (tom 1, s. 4-290).' },
];

export const NAPED_VALUES: GuideValue[] = [
  { label: 'Płyn NVG 246 (NP8)', value: 'Automatic Transfer Case Fluid GM 12378396 (AutoTrak II), ok. 2,3 l (2,4 qt), poziom do dolnej krawędzi korka wlewowego', source: 'GM 1999 tom 1, s. 4-270, 4-354' },
  { label: 'Płyn NVG 241/243', value: 'Dexron III GM 12346143, ok. 2,3 l — inny płyn niż 246, nie mieszaj procedur', source: 'GM 1999 tom 1, s. 4-213, 4-234' },
  { label: 'Korki spustowy/wlewowy 246', value: 'tylko aluminiowe, bez narzędzia udarowego; moment: tabela 20 N·m, procedura wymiany płynu 47 N·m — rozbieżność manuala', source: 'GM 1999 tom 1, s. 4-270, 4-354' },
  { label: 'Silnik/enkoder — śruby', value: '3 śruby, gumowa uszczelka do ponownego użycia; moment: tabela 37 N·m, procedura 25 N·m — rozbieżność manuala', source: 'GM 1999 tom 1, s. 4-270, 4-361' },
  { label: 'Momenty skrzynki', value: 'czujnik prędkości 31 N·m, skrzynka do adaptera/skrzyni 50 N·m, osłona 20 N·m, wspornik 50 N·m', source: 'GM 1999 tom 1, s. 4-270' },
  { label: 'Kontrolka SERVICE 4WD', value: 'przy zapłonie RUN miga/świeci ok. 2 s i gaśnie przy teście; bieżący kod zapala ją na stałe', source: 'GM 1999 tom 1, s. 4-291–4-292' },
  { label: 'Kody bieżące i historyczne', value: 'bieżące kasuje wyłączenie zapłonu (przechodzą do historii); historia kasuje się skanerem albo po 100 cyklach zapłonu bez usterki', source: 'GM 1999 tom 1, s. 4-291, 4-294' },
  { label: 'Enkoder P/A/B/C', value: 'On = maks. 1 V, Off = powyżej 3 V; zasilanie odniesienia 8 V (obwód 431)', source: 'GM 1999 tom 1, s. 4-272, 4-289' },
  { label: 'C0374 / C0376', value: 'C0374: TCCM nie koryguje poślizgu przez 10 s; C0376: różnica sygnałów wałów ponad 20% przy ponad 512 obr./min wału i ponad 10 mph', source: 'GM 1999 tom 1, s. 4-326–4-327' },
  { label: 'Dane skanera (postój)', value: 'prędkości wałów i ATC Slip Speed 0 obr./min, Slip Adapt PWM 0%, Ignition 3 = napięcie akumulatora, przedni most Locked w AUTO/4WD', source: 'GM 1999 tom 1, s. 4-271' },
  { label: 'Siłownik przedniego mostu', value: 'zasilanie przez bezpiecznik 4WD 20 A; w AUTO i 4WD wyłącznik mostu ma zgłaszać Locked', source: 'GM 1999 tom 1, s. 4-334, 4-342' },
];

const GM99_1 = 'Manual serwisowy GM 1999 C/K Truck, tom 1 (GMT/99-CK-1)';
const L = {
  diagnoza: { href: '/diagnoza', label: 'Diagnoza objawów' },
  usterki: { href: '/usterki', label: 'Baza usterek' },
  kody: { href: '/kody-obd', label: 'Kody OBD i C03xx' },
  hamulce: { href: '/poradniki/hamulce-abs', label: 'Przewodnik: hamulce i ABS' },
  skrzynia: { href: '/poradniki/skrzynia-4l60e', label: 'Przewodnik: skrzynia 4L60-E' },
  karta4l60: { href: '/skrzynie/4l60-e', label: 'Karta skrzyni 4L60-E' },
  karta4l80: { href: '/skrzynie/4l80-e', label: 'Karta skrzyni 4L80-E' },
  rozruch: { href: '/poradniki/rozruch-ladowanie', label: 'Przewodnik: rozruch i ładowanie' },
  momenty: { href: '/momenty-dokrecania', label: 'Momenty dokręcania' },
  pojemnosci: { href: '/pojemnosci', label: 'Pojemności i płyny' },
  schematy: { href: '/schematy', label: 'Schematy i bezpieczniki' },
  rpo: { href: '/narzedzia/rpo', label: 'Dekoder RPO (NP8/NP1/NP2)' },
  diyVss: { href: '/diy/wymiana-czujnika-vss', label: 'DIY: wymiana czujnika VSS' },
};

export const NAPED_START = 'E0';

export const NAPED_NODES: Record<string, GuideNode> = {
  E0: {
    id: 'E0', kind: 'start',
    title: 'Co robi napęd 4x4 NVG 246?',
    short: 'Wybierz objaw. Najpierw ustal, czy masz NP8 z AUTO, potem kody i dane skanera.',
    graphic: 'uklad',
    sections: [
      {
        heading: 'Zasada: identyfikacja, kontrolka, kody, dane',
        body: [
          'Manual każe zaczynać każdą diagnostykę ATC od testu systemowego: kontrolka SERVICE 4WD, komunikacja skanera z TCCM i kody bieżące/historyczne (tom 1, s. 4-291). Dopiero potem tabele objawów i kodów. To chroni przed wymianą silnika enkodera, gdy winny jest bezpiecznik, złącze albo siłownik przedniego mostu.',
          'Zakres główny: NVG 246 NP8 z trybem AUTO (AutoTrac) w GMT400 końca produkcji. Różnice względem ręcznej 241 i elektrycznej 243 omawia osobny węzeł — płyny i sterowanie są inne.',
        ],
        bullets: [
          'Przycisk AUTO na desce = NP8; sama dźwignia podłogowa = 241; przyciski bez AUTO = 243.',
          'Płyn 246 to 12378396, nie Dexron — pomyłka płynu to częsty błąd po zakupie auta.',
          '4HI/4LO na suchym asfalcie wiąże napęd; do codziennej jazdy służy 2HI albo AUTO — zasada eksploatacyjna, potwierdź w instrukcji obsługi swojego rocznika.',
        ],
      },
    ],
    links: [L.rpo, L.kody, L.diagnoza, L.hamulce],
    answers: [
      { label: 'Brak napędu na przód w 4HI/AUTO', next: 'A1' },
      { label: 'Nie przełącza trybów / przyciski migają', next: 'A2' },
      { label: 'Świeci SERVICE 4WD', next: 'A3' },
      { label: 'AUTO nie reaguje na poślizg / szarpie', next: 'A4' },
      { label: 'Hałas, wibracje albo wyciek ze skrzynki', next: 'A5' },
      { label: '4LO nie wchodzi / neutral i holowanie', next: 'A6' },
      { label: '241, 243 czy 246 — co mam?', next: 'T12' },
      { label: 'Jak działa AUTO 4WD?', next: 'I1' },
    ],
    sources: [`${GM99_1}, s. 4-291–4-293 (test systemowy i kody), s. 4-365 (opis układu)`],
  },
  A1: {
    id: 'A1', kind: 'question',
    title: 'Brak napędu na przód — skrzynka czy przedni most?',
    short: 'Napęd na przód wymaga dwóch rzeczy: momentu ze skrzynki i zapiętego przedniego mostu.',
    graphic: 'uklad',
    sections: [
      {
        heading: 'Dwa warunki napędu na przód',
        body: [
          'Silnik wyboru dociska sprzęgło w skrzynce i napędza wał przedni, a siłownik zapina przedni most; wyłącznik mostu zgłasza TCCM stan Locked. W AUTO i 4WD most ma być zapięty, a prędkości wałów przedniego i tylnego przy tej samej jeździe w 4WD mają być w przybliżeniu równe (tom 1, s. 4-342).',
          'Tabela „przedni most nie zapina” prowadzi przez zasilanie siłownika z bezpiecznika 4WD 20 A, przekaźnik, sterowanie z TCCM i sprzężenie wyłącznika (s. 4-334–4-336). Kod C0367 to obwód sterowania przedniego mostu.',
        ],
        bullets: [
          'Skaner: Front Axle Switch = Locked? Encoder Gear Position zgodna z przyciskiem?',
          'Wał przedni obraca się, a koła nie ciągną = most/siłownik; wał stoi = skrzynka/silnik enkodera.',
        ],
      },
    ],
    codes: ['C0367', 'C0374', 'C0387'],
    partIds: ['silownik-mostu', 'silnik-enkoder'],
    links: [L.kody, L.schematy, L.diagnoza],
    answers: [
      { label: 'Test systemowy i kody', next: 'T2' },
      { label: 'Siłownik i wyłącznik przedniego mostu', next: 'T6' },
      { label: 'Silnik wyboru i enkoder', next: 'T4' },
      { label: 'Test AUTO i poślizgu wałów', next: 'T9' },
    ],
    sources: [`${GM99_1}, s. 4-334–4-336 (most nie zapina), s. 4-342 (brak korekcji poślizgu)`],
  },
  A2: {
    id: 'A2', kind: 'question',
    title: 'Nie przełącza trybów, przyciski migają albo nie świecą',
    short: 'Miganie = przełączanie w toku albo usterka. Sprawdź enkoder, silnik i przełącznik.',
    graphic: 'enkoder',
    sections: [
      {
        heading: 'Co mówi manual o lampkach przycisków',
        body: [
          'Test systemowy sprawdza kolejno: czy wszystkie przyciski ustawiają właściwą pozycję enkodera (hamulec, silnik pracuje, skrzynia w N), czy lampki migają ciągle i czy świecą po naciśnięciu (tom 1, s. 4-292). Osobne tabele obsługują miganie ciągłe, świecenie dwóch lub więcej lampek i brak świecenia (s. 4-343–4-348).',
          'Kod C0387 oznacza, że TCCM nie mógł wykonać przełączenia; B2725 to obwód przełącznika trybów, a C0327 obwód enkodera. Blokada silnika trzyma sprzęgło w pozycji i zwalnia się dopiero przy korekcji poślizgu w AUTO (s. 4-365).',
        ],
        bullets: [
          'Przełączanie do 4LO wymaga neutralnego biegu skrzyni — manualowy test robi to w N przy wciśniętym hamulcu (s. 4-292).',
          'Zanieczyszczone lub skorodowane złącze silnika/enkodera to pierwsza kontrola przy słabym przełączaniu w 243 i ta sama zasada obowiązuje w 246 (s. 4-255).',
        ],
      },
    ],
    codes: ['C0327', 'C0387', 'B2725'],
    partIds: ['silnik-enkoder', 'przelacznik-trybow'],
    links: [L.kody, L.schematy],
    answers: [
      { label: 'Enkoder i silnik wyboru: pomiary', next: 'T4' },
      { label: 'Przełącznik trybów i lampki', next: 'T7' },
      { label: 'Kody C03xx — mapa', next: 'T3' },
      { label: 'Zasilania, masy i złącza', next: 'T11' },
    ],
    sources: [`${GM99_1}, s. 4-255 (złącze silnika 243), s. 4-292–4-293 (test i kody), s. 4-343–4-348 (lampki), s. 4-365 (blokada silnika)`],
  },
  A3: {
    id: 'A3', kind: 'question',
    title: 'Świeci SERVICE 4WD — odczytaj kody, nie kasuj w ciemno',
    short: 'Kontrolka ok. 2 s przy RUN to test. Świecąca stale = bieżący kod w TCCM.',
    sections: [
      {
        heading: 'Bieżący kontra historyczny',
        body: [
          'Bieżący kod zapala SERVICE 4WD; wyłączenie zapłonu przenosi go do historii. Historyczny oznacza usterkę naprawioną bez kasowania albo przerywaną: zapisz go, skasuj skanerem, zrób jazdę z próbą zapięcia AWD i sprawdź ponownie (tom 1, s. 4-291, 4-293). Historia kasuje się też po 100 cyklach zapłonu bez usterki (s. 4-294).',
          'Sam obwód kontrolki ma kod B0768 (za wysokie napięcie obwodu lampki), a tabele obsługują kontrolkę świecącą stale i nieświecącą wcale (s. 4-293, 4-349–4-352).',
        ],
        bullets: [
          'Nie odłączaj akumulatora „na reset” — stracisz kontekst, a historia i tak zostaje w EEPROM (s. 4-291).',
          'Po każdej naprawie powtórz test systemowy (s. 4-291).',
        ],
      },
    ],
    codes: ['B0768', 'B2725', 'C0300', 'C0327', 'C0374', 'C0387'],
    toolNames: ['Skaner diagnostyczny z obsługą ATC/TCCM'],
    links: [L.kody, L.diagnoza],
    answers: [
      { label: 'Test systemowy krok po kroku', next: 'T2' },
      { label: 'Mapa kodów C03xx i Bxxxx', next: 'T3' },
      { label: 'Weryfikacja po naprawie', next: 'R9' },
    ],
    sources: [`${GM99_1}, s. 4-291–4-294 (kody i kontrolka), s. 4-349–4-352 (tabele kontrolki)`],
  },
  A4: {
    id: 'A4', kind: 'question',
    title: 'AUTO nie reaguje na poślizg albo napęd szarpie i wiąże',
    short: 'Czujniki wałów, docisk sprzęgła i płyn. Kody C0374 i C0376 mówią najwięcej.',
    graphic: 'slip',
    sections: [
      {
        heading: 'Jak AUTO koryguje poślizg',
        body: [
          'TCCM porównuje prędkości wałów przedniego i tylnego; przy poślizgu zwalnia blokadę silnika i silnikiem wyboru dociska sprzęgło, dozując moment na przód proporcjonalnie do potrzeb (tom 1, s. 4-365). Skaner pokazuje ATC Slip Speed, Slip Adapt PWM i najwyższe PWM ostatniej korekcji (s. 4-271–4-272).',
          'C0374: moduł nie skorygował poślizgu przez 10 s. C0376: różnica sygnałów wałów ponad 20% przy wale ponad 512 obr./min i prędkości ponad 10 mph — wtedy AUTO się wyłącza do końca cyklu zapłonu (s. 4-326–4-327). Różne rozmiary opon przód/tył potrafią wywołać C0376 — hipoteza do sprawdzenia pomiarem obwodów kół.',
        ],
        bullets: [
          'Tabela braku korekcji: most Locked w 4WD i AUTO, potem porównanie obr. wałów; nierówne = mechanika mostu/skrzynki, równe = TCCM (s. 4-342).',
          'Stary lub zły płyn w 246 zmienia pracę sprzęgła — sprawdź poziom i rodzaj płynu, zanim wymienisz elektronikę.',
        ],
      },
    ],
    codes: ['C0374', 'C0376', 'C0300', 'C0305'],
    partIds: ['plyn-autotrak', 'czujnik-walu'],
    links: [L.kody, L.pojemnosci],
    answers: [
      { label: 'Test poślizgu i danych skanera', next: 'T9' },
      { label: 'Czujniki prędkości wałów', next: 'T5' },
      { label: 'Płyn AutoTrak II: poziom i wymiana', next: 'T8' },
      { label: 'Mechanika skrzynki i mostu', next: 'T10' },
    ],
    sources: [`${GM99_1}, s. 4-271–4-272 (dane), s. 4-326–4-327 (C0374/C0376), s. 4-342 (brak korekcji), s. 4-365 (AUTO)`],
  },
  A5: {
    id: 'A5', kind: 'question',
    title: 'Hałas, wibracje albo wyciek ze skrzynki rozdzielczej',
    short: 'Manualowa diagnostyka mechaniczna: odpowietrznik, uszczelniacze, łańcuch, wały.',
    sections: [
      {
        heading: 'Tabela mechaniczna manuala',
        bullets: [
          'Olej z węża odpowietrznika: skrzynka przepełniona — spuść do prawidłowego poziomu (s. 4-353).',
          'Wyciek z wyjść przedniego/tylnego: zagięty lub zatkany odpowietrznik albo uszkodzony uszczelniacz (s. 4-353).',
          'Wyciek z połówek obudowy/adaptera: luźne śruby skrzynki; korek cieknący: wykręć, oczyść gwint, taśma uszczelniająca, moment wg specyfikacji (s. 4-353).',
          'Hałas skrzynki: zużyte łożysko lub łańcuch, niski poziom oleju (s. 4-353).',
          'Wibracje napędu: wygięty/niewyważony wał, zużyty przegub CV wału przedniego (s. 4-353).',
        ],
        body: [
          'Zacznij od poziomu i rodzaju płynu oraz oględzin odpowietrznika — to najtańsze przyczyny, a niski poziom szybko niszczy łańcuch i sprzęgło.',
        ],
      },
    ],
    partIds: ['plyn-autotrak', 'korki-uszczelniacze', 'waz-odpowietrznika', 'lancuch-zestaw'],
    links: [L.pojemnosci, L.momenty, L.usterki],
    answers: [
      { label: 'Poziom i wymiana płynu', next: 'T8' },
      { label: 'Diagnostyka mechaniczna krok po kroku', next: 'T10' },
      { label: 'Uszczelniacze, korki, odpowietrznik', next: 'R7' },
      { label: 'Łańcuch i wnętrze — warsztat', next: 'R8' },
    ],
    sources: [`${GM99_1}, s. 4-353 (diagnostyka mechaniczna skrzynki)`],
  },
  A6: {
    id: 'A6', kind: 'question',
    title: '4LO nie wchodzi, neutral skrzynki i holowanie',
    short: '4LO wymaga N i hamulca. Neutral istnieje w pozycjach enkodera, ale holowanie sprawdź w instrukcji obsługi.',
    graphic: 'enkoder',
    sections: [
      {
        heading: 'Warunki przełączenia zakresu',
        body: [
          'Enkoder zgłasza pozycje AUTO, 2HI, 4HI, neutral i 4LO oraz stany przejściowe (tom 1, s. 4-365). Manualowy test przełączania robi się przy pracującym silniku, wciśniętym hamulcu i skrzyni w Neutral, obserwując Encoder Gear Position dla każdego przycisku (s. 4-292). Kod C0357 to obwód wyłącznika Park, C0362 wyjście dyskretne 4LO, a C0387 brak wykonania przełączenia (s. 4-293).',
          'Neutral skrzynki rozdzielczej służy m.in. do holowania, ale dopuszczalny sposób holowania zależy od rocznika i wyposażenia — zweryfikuj w instrukcji obsługi auta, nie zgaduj z tego przewodnika.',
        ],
        bullets: [
          'Silnik wyboru jest dwukierunkowy: z 2HI/4HI do neutral i 4LO obraca wałek w przeciwną stronę (s. 4-365).',
          'Brak 4LO przy sprawnym 4HI kieruje diagnostykę na wyłącznik Park/N, obwód 4LO i enkoder.',
        ],
      },
    ],
    codes: ['C0357', 'C0362', 'C0387', 'C0327'],
    links: [L.kody, L.skrzynia, L.diagnoza],
    answers: [
      { label: 'Enkoder i silnik: pomiary', next: 'T4' },
      { label: 'Test systemowy przełączania', next: 'T2' },
      { label: 'Mapa kodów', next: 'T3' },
    ],
    sources: [`${GM99_1}, s. 4-292–4-293 (test i kody), s. 4-365 (pozycje enkodera i silnik)`],
  },
  T1: {
    id: 'T1', kind: 'check', level: 'każdy',
    title: 'Identyfikacja skrzynki: NP8, NP1 czy NP2',
    short: 'Przycisk AUTO i RPO NP8 = 246. Bez tego nie dobieraj płynu ani części.',
    graphic: 'porownanie',
    sections: [
      {
        heading: 'Trzy skrzynki GMT400',
        bullets: [
          'NVG 246 NP8: przyciski 2HI/AUTO/4HI/4LO, płyn 12378396, ok. 2,3 l (s. 4-270).',
          'NVG 243 NP1: przyciski 2HI/4HI/4LO bez AUTO, Dexron III, ok. 2,3 l (s. 4-234).',
          'NVG 241 NP2: dźwignia ręczna, Dexron III, ok. 2,3 l (s. 4-213).',
        ],
        body: [
          'Sprawdź RPO na naklejce wyposażenia i tabliczkę na skrzynce; po latach skrzynka mogła być wymieniona, więc przycisk AUTO plus RPO plus tabliczka mają się zgadzać. Rozbieżność oznacz jako do zweryfikowania przed zakupem części.',
        ],
      },
    ],
    links: [L.rpo, L.pojemnosci],
    answers: [
      { label: 'Mam NP8 — test systemowy', next: 'T2' },
      { label: 'Różnice 241/243/246 szczegółowo', next: 'T12' },
      { label: 'Płyn do mojej skrzynki', next: 'T8' },
    ],
    sources: [`${GM99_1}, s. 4-213 (241), s. 4-234 (243), s. 4-270 (246)`],
  },
  T2: {
    id: 'T2', kind: 'check', level: 'z narzędziami',
    title: 'Test systemowy ATC: kontrolka, skaner, przełączanie',
    short: 'Start każdej diagnostyki: SERVICE ok. 2 s, komunikacja, kody, pozycja enkodera.',
    sections: [
      {
        heading: 'Procedura manuala',
        steps: [
          'Zapłon RUN: czy SERVICE 4WD się zapala? Nie — tabela kontrolki nieświecącej (s. 4-292, 4-351).',
          'Skaner do DLC, zapłon RUN: czy TCCM odpowiada? Nie — diagnostyka linii danych.',
          'Kody bieżące? Tak — tabele kodów. Tylko historyczne? Zapisz, skasuj, jazda z próbą AWD, sprawdź ponownie.',
          'Brak kodów: hamulec postojowy, silnik pracuje, hamulec wciśnięty, skrzynia N — każdy przycisk ma ustawić właściwą Encoder Gear Position.',
          'Lampki przycisków: miganie ciągłe albo brak świecenia mają osobne tabele.',
          'Zapłon OFF/RUN: SERVICE świeci ok. 2 s i gaśnie; jazda próbna z odtworzeniem objawu i ponowny odczyt kodów (s. 4-292–4-293).',
        ],
      },
    ],
    toolNames: ['Skaner diagnostyczny z obsługą ATC/TCCM'],
    links: [L.kody, L.schematy],
    answers: [
      { label: 'Są kody — mapa C03xx', next: 'T3' },
      { label: 'Nie przełącza — enkoder/silnik', next: 'T4' },
      { label: 'Brak komunikacji — zasilania/masy', next: 'T11' },
      { label: 'Wszystko OK — weryfikacja', next: 'R9' },
    ],
    sources: [`${GM99_1}, s. 4-291–4-293 (test systemowy ATC)`],
  },
  T3: {
    id: 'T3', kind: 'check', level: 'z narzędziami',
    title: 'Mapa kodów NVG 246: C03xx i Bxxxx',
    short: 'Czujniki, silnik, enkoder, most, poślizg, moduł. Najpierw kody czujników wałów.',
    sections: [
      {
        heading: 'Kody wg manuala (s. 4-293)',
        bullets: [
          'B0768 obwód kontrolki SERVICE za wysoki; B2725 obwód przełącznika trybów ATC.',
          'C0300 tylny czujnik prędkości; C0305 przedni czujnik prędkości.',
          'C0308/C0309/C0310 obwód silnika A/B: niski / wysoki / przerwa; C0315 masa silnika przerwa.',
          'C0323/C0324 obwód blokady skrzynki niski/wysoki; C0327 obwód enkodera.',
          'C0357 wyłącznik Park za wysoki; C0362 wyjście 4LO za wysokie; C0367 sterowanie przedniego mostu za wysokie.',
          'C0374 usterka ogólna (brak korekcji poślizgu); C0376 niezgodność prędkości wałów; C0387 brak przełączenia.',
          'C0550 usterka modułu; C0611 błąd informacji VIN; kody U — linia danych.',
        ],
        body: [
          'Przy C0374 manual każe najpierw zrobić diagnostykę C0300/C0305, jeśli też występują (s. 4-326). Kolejność ma znaczenie: zły sygnał wału udaje usterkę sprzęgła.',
        ],
      },
    ],
    codes: ['B0768', 'B2725', 'C0300', 'C0305', 'C0308', 'C0310', 'C0315', 'C0323', 'C0327', 'C0357', 'C0362', 'C0367', 'C0374', 'C0376', 'C0387', 'C0550', 'C0611'],
    links: [L.kody],
    answers: [
      { label: 'C0300/C0305/C0376: czujniki wałów', next: 'T5' },
      { label: 'C0308–C0327/C0387: silnik i enkoder', next: 'T4' },
      { label: 'C0367: przedni most', next: 'T6' },
      { label: 'C0374: poślizg AUTO', next: 'T9' },
      { label: 'C0550/C0611: moduł TCCM', next: 'R6' },
    ],
    sources: [`${GM99_1}, s. 4-293 (lista kodów ATC), s. 4-326 (kolejność przy C0374)`],
  },
  T4: {
    id: 'T4', kind: 'check', level: 'z narzędziami',
    title: 'Silnik wyboru i enkoder: kanały P/A/B/C',
    short: 'On maks. 1 V, Off ponad 3 V, zasilanie 8 V. Silnik PWM A/B, blokada trzyma pozycję.',
    graphic: 'enkoder',
    sections: [
      {
        heading: 'Jak to działa',
        body: [
          'Silnik DC z przekładnią po lewej stronie skrzynki obraca wałek wyboru w obie strony, sterowany PWM z TCCM na obwodach Motor A i Motor B. Enkoder na zespole silnika zamienia pozycję wałka na cztery kanały P/A/B/C; moduł rozpoznaje AUTO/2HI/4HI/N/4LO i stany przejściowe. Blokada silnika trzyma sprzęgło; w AUTO zwalnia się tylko na czas korekcji poślizgu (tom 1, s. 4-365).',
        ],
      },
      {
        heading: 'Pomiary i złącza',
        bullets: [
          'Skaner: Encoder Circuit P/A/B/C On/Off; On = maks. 1 V, Off = ponad 3 V; zasilanie odniesienia enkodera 8 V obwodem 431 (s. 4-272, 4-289).',
          'Złącze silnika C1: A obwód 1552 zasilanie silnika CW, B 1553 CCW, C 1640 zasilanie akumulatorowe, D 1569 blokada; C2: powrót 1554 i sygnały enkodera 1555–1558 (s. 4-289).',
          'Przy C0374 manual komenduje skanerem silnik A/B i nasłuchuje pracy (buczenie), potem komenduje pozycje i obserwuje Encoder Gear Position (s. 4-326).',
          'Złącze czyste, bez korozji i dobrze osadzone — pierwsza kontrola przy słabym przełączaniu (s. 4-255).',
        ],
      },
    ],
    codes: ['C0308', 'C0309', 'C0310', 'C0315', 'C0323', 'C0324', 'C0327', 'C0387'],
    values: [
      { label: 'Progi enkodera', value: 'On ≤1 V · Off >3 V · zasilanie odniesienia 8 V', source: 'GM 1999 tom 1, s. 4-272' },
    ],
    partIds: ['silnik-enkoder'],
    toolNames: ['Multimetr cyfrowy', 'Skaner diagnostyczny z obsługą ATC/TCCM', 'Zestaw adapterów do terminali złączy'],
    links: [L.kody, L.schematy],
    answers: [
      { label: 'Silnik/enkoder do wymiany', next: 'R1' },
      { label: 'Zasilania i wiązka', next: 'T11' },
      { label: 'Przełącznik trybów', next: 'T7' },
    ],
    sources: [`${GM99_1}, s. 4-255 (złącze), s. 4-272 (progi), s. 4-289 (złącza silnika), s. 4-326 (komendy skanera), s. 4-365 (opis)`],
  },
  T5: {
    id: 'T5', kind: 'check', level: 'z narzędziami',
    title: 'Czujniki prędkości wałów: C0300, C0305, C0376',
    short: 'Generatory PM: sygnał AC rośnie z prędkością. Trzy czujniki: przód, tył i VSS.',
    graphic: 'slip',
    sections: [
      {
        heading: 'Budowa i dane',
        body: [
          'Na skrzynce są trzy czujniki: dwa na tylnym wyjściu i jeden na przednim. Każdy to generator z magnesem trwałym — pulsujące napięcie AC rośnie z prędkością wału. Jeden tylny to VSS do PCM, który przekazuje prędkość pojazdu do TCCM magistralą Class 2 (tom 1, s. 4-365). Skaner pokazuje prędkości wałów 0–8192 obr./min i różnicę ATC Slip Speed (s. 4-272).',
          'C0376 wykrywa ponad 20% różnicy sygnałów, gdy wał przekracza 512 obr./min i prędkość pojazdu 10 mph; moduł patrzy na czujniki razem tylko w 4HI, 4LO i AUTO. Skutek: AUTO wyłączone do końca cyklu zapłonu i SERVICE na stałe (s. 4-327).',
        ],
        bullets: [
          'Porównaj obr. wałów w 4WD przy stałej prędkości — mają być w przybliżeniu równe (s. 4-342).',
          'Sprawdź złącza czujników i wiązkę przy skrzynce; moment czujnika 31 N·m (s. 4-270).',
          'Różne obwody opon przód/tył to hipoteza przy C0376 bez kodów czujników — zmierz koła.',
        ],
      },
    ],
    codes: ['C0300', 'C0305', 'C0376'],
    partIds: ['czujnik-walu'],
    toolNames: ['Skaner diagnostyczny z obsługą ATC/TCCM', 'Multimetr cyfrowy'],
    links: [L.kody, L.diyVss, L.hamulce],
    answers: [
      { label: 'Czujnik wału do wymiany', next: 'R4' },
      { label: 'Test poślizgu AUTO', next: 'T9' },
      { label: 'Wiązka i złącza', next: 'T11' },
    ],
    sources: [`${GM99_1}, s. 4-270 (moment), s. 4-272 (dane), s. 4-327 (C0376), s. 4-342 (porównanie wałów), s. 4-365 (czujniki)`],
  },
  T6: {
    id: 'T6', kind: 'check', level: 'z narzędziami',
    title: 'Siłownik przedniego mostu i wyłącznik Locked',
    short: 'Bezpiecznik 4WD 20 A, przekaźnik, siłownik, sprzężenie. W AUTO most ma być Locked.',
    graphic: 'uklad',
    sections: [
      {
        heading: 'Obwód zapinania mostu',
        body: [
          'Siłownik dostaje zasilanie przez bezpiecznik 4WD 20 A (obwód 241), sterowanie z TCCM i masę; przekaźnik skrzynki i wyłącznik przedniego mostu zamykają układ sprzężenia (tom 1, s. 4-283, 4-334). Skaner pokazuje Front Axle Switch Locked/Unlocked i czy TCCM żąda zapięcia (s. 4-271).',
          'Tabele manuala: most nie zapina (s. 4-334–4-336) i most nie rozpinana (s. 4-337–4-339). Kod C0367 to za wysokie napięcie obwodu sterowania mostu.',
        ],
        bullets: [
          'W 4WD i AUTO wyłącznik ma zgłaszać Locked; brak Locked w AUTO kieruje do tabeli mostu (s. 4-342).',
          'Sprawdź bezpiecznik, przekaźnik, złącze siłownika przy moście i masę, zanim wymienisz siłownik.',
        ],
      },
    ],
    codes: ['C0367'],
    partIds: ['silownik-mostu'],
    toolNames: ['Multimetr cyfrowy', 'Skaner diagnostyczny z obsługą ATC/TCCM'],
    links: [L.schematy, L.kody],
    answers: [
      { label: 'Siłownik/przekaźnik do wymiany', next: 'R3' },
      { label: 'Zasilania i masy', next: 'T11' },
      { label: 'Test AUTO po naprawie mostu', next: 'T9' },
    ],
    sources: [`${GM99_1}, s. 4-271 (dane mostu), s. 4-283 (przekaźnik i siłownik), s. 4-334–4-339 (tabele mostu), s. 4-342 (Locked w AUTO)`],
  },
  T7: {
    id: 'T7', kind: 'check', level: 'z narzędziami',
    title: 'Przełącznik trybów i lampki przycisków',
    short: 'B2725 to obwód przełącznika. Lampki migające, podwójne i martwe mają osobne tabele.',
    sections: [
      {
        heading: 'Diagnostyka przełącznika',
        body: [
          'Skaner pokazuje Mode Switch Selector oraz lampki 2HI/AUTO/4HI/4LO/Neutral i SERVICE (tom 1, s. 4-271). Tabela niedziałającego przełącznika zakresu/trybu (s. 4-340–4-341) rozdziela przełącznik, wiązkę i TCCM; kod B2725 oznacza usterkę obwodu przełącznika ATC, a B0768 obwód kontrolki SERVICE (s. 4-293).',
          'W 243 manual rozpisuje obwody przycisków 2HI/4HI/4LO i powrót enkodera przy lampkach świecących podwójnie lub wcale (s. 4-255) — w 246 zasada jest ta sama, ale numery obwodów bierz ze schematu NP8, nie z 243.',
        ],
        bullets: [
          'Przełącznik wyjmuje się z deski po ściśnięciu zaczepów z tyłu i odpięciu złącza (s. 4-362).',
          'Po wymianie przełącznika powtórz test systemowy przełączania w N (s. 4-292).',
        ],
      },
    ],
    codes: ['B2725', 'B0768'],
    partIds: ['przelacznik-trybow'],
    toolNames: ['Multimetr cyfrowy', 'Skaner diagnostyczny z obsługą ATC/TCCM'],
    links: [L.kody, L.schematy],
    answers: [
      { label: 'Przełącznik do wymiany', next: 'R5' },
      { label: 'Enkoder zgłasza złą pozycję', next: 'T4' },
      { label: 'Test systemowy', next: 'T2' },
    ],
    sources: [`${GM99_1}, s. 4-255 (lampki 243), s. 4-271 (dane), s. 4-293 (kody), s. 4-340–4-348 (tabele przełącznika i lampek), s. 4-362 (wymiana)`],
  },
  T8: {
    id: 'T8', kind: 'check', level: 'każdy',
    title: 'Płyn AutoTrak II: poziom, rodzaj i wymiana',
    short: '246: tylko 12378396, ok. 2,3 l do krawędzi korka. Korki aluminiowe, bez udaru.',
    sections: [
      {
        heading: 'Wymiana płynu wg manuala',
        steps: [
          'Unieś i podeprzyj auto; najpierw wykręć korek wlewowy, potem spustowy nad pojemnik.',
          'Korek spustowy aluminiowy, bez narzędzia udarowego — stalowy korek korozją niszczy magnezową obudowę.',
          'Napełnij płynem 12378396 do dolnej krawędzi otworu wlewowego (ok. 2,3 l).',
          'Korek wlewowy też aluminiowy; momenty: tabela 20 N·m, procedura 47 N·m — rozbieżność manuala, dokręcaj z wyczuciem do uszczelnienia i nie przekraczaj bez powodu.',
        ],
        body: [
          '241 i 243 używają Dexron III 12346143 (s. 4-213, 4-234) — nie przenoś tego na 246. Po zakupie auta z nieznaną historią wymiana płynu na właściwy to pierwszy krok przy objawach AUTO.',
        ],
      },
    ],
    values: [
      { label: 'Płyn i ilość 246', value: 'GM 12378396, ok. 2,3 l, do dolnej krawędzi korka wlewowego', source: 'GM 1999 tom 1, s. 4-270, 4-354' },
    ],
    partIds: ['plyn-autotrak', 'plyn-dexron3', 'korki-uszczelniacze'],
    toolNames: ['Pompa do oleju / strzykawka warsztatowa', 'Podnośnik i podstawki warsztatowe'],
    links: [L.pojemnosci, L.momenty],
    answers: [
      { label: 'Wymiana płynu jako naprawa', next: 'R2' },
      { label: 'Wyciek z korków/uszczelniaczy', next: 'R7' },
      { label: 'AUTO nadal nie koryguje', next: 'T9' },
    ],
    sources: [`${GM99_1}, s. 4-213, 4-234 (Dexron 241/243), s. 4-270 (płyn 246), s. 4-354 (wymiana i korki)`],
  },
  T9: {
    id: 'T9', kind: 'check', level: 'z narzędziami',
    title: 'Test AUTO: poślizg, PWM i prędkości wałów',
    short: 'Most Locked w AUTO, wały równe w 4WD, Slip Adapt PWM rośnie przy poślizgu.',
    graphic: 'slip',
    sections: [
      {
        heading: 'Tabela braku korekcji poślizgu',
        steps: [
          'Skaner, silnik pracuje, tryb 4WD: Front Axle Switch ma być Locked; nie — tabela mostu.',
          'Przełącz na AUTO: wyłącznik mostu nadal Locked; nie — dalsza diagnostyka tabeli.',
          'Wróć do 4WD i jedź krótko, obserwując prędkości wałów przedniego i tylnego przy tej samej prędkości.',
          'Obr. wałów w przybliżeniu równe — manual każe wymienić TCCM; nierówne — mechanika przedniego mostu/skrzynki (s. 4-342).',
        ],
        body: [
          'Dane postojowe: wały i slip 0 obr./min, Slip Adapt PWM 0%, tryb adaptacji wyłączony (s. 4-271). Przy C0374 najpierw wyklucz C0300/C0305, potem komenduj silnik A/B skanerem i pozycje enkodera (s. 4-326).',
        ],
      },
    ],
    codes: ['C0374', 'C0376'],
    toolNames: ['Skaner diagnostyczny z obsługą ATC/TCCM'],
    links: [L.kody, L.diagnoza],
    answers: [
      { label: 'Most nie Locked — siłownik', next: 'T6' },
      { label: 'Wały nierówne — mechanika', next: 'T10' },
      { label: 'Wały równe — moduł TCCM', next: 'R6' },
      { label: 'Płyn do wymiany najpierw', next: 'R2' },
    ],
    sources: [`${GM99_1}, s. 4-271–4-272 (dane), s. 4-326 (C0374), s. 4-342 (brak korekcji poślizgu)`],
  },
  T10: {
    id: 'T10', kind: 'check', level: 'z narzędziami',
    title: 'Mechanika skrzynki: łańcuch, łożyska, wały, wycieki',
    short: 'Poziom płynu, odpowietrznik, uszczelniacze, hałas łańcucha i wibracje wałów.',
    graphic: 'skrzynka',
    sections: [
      {
        heading: 'Kolejność oględzin',
        bullets: [
          'Poziom i rodzaj płynu; hałas przy niskim poziomie to ostrzeżenie przed zużyciem łańcucha/łożysk (s. 4-353).',
          'Odpowietrznik: zagięcie/zatkanie daje wycieki z uszczelniaczy wyjść; przepełnienie daje olej z odpowietrznika (s. 4-353).',
          'Śruby połówek i adaptera: luźne dają wyciek; momenty skrzynki do skrzyni/adaptera 50 N·m (s. 4-270, 4-353).',
          'Wibracje: wał wygięty lub niewyważony, zużyty przegub CV wału przedniego (s. 4-353).',
          'Wnętrze skrzynki (łańcuch, sprzęgło, planetarna) opisuje osobny manual TURM GMPT/99-TURM — ten przewodnik nie zastępuje remontu.',
        ],
      },
    ],
    partIds: ['lancuch-zestaw', 'korki-uszczelniacze', 'waz-odpowietrznika'],
    toolNames: ['Podnośnik i podstawki warsztatowe'],
    links: [L.momenty, L.usterki],
    answers: [
      { label: 'Uszczelniacze i odpowietrznik', next: 'R7' },
      { label: 'Łańcuch/wnętrze — warsztat', next: 'R8' },
      { label: 'Płyn i poziom najpierw', next: 'T8' },
    ],
    sources: [`${GM99_1}, s. 4-270 (momenty), s. 4-353 (diagnostyka mechaniczna)`],
  },
  T11: {
    id: 'T11', kind: 'check', level: 'z narzędziami',
    title: 'Zasilania, masy i złącza TCCM oraz silnika',
    short: 'Obwód 1640 akumulator, Ignition 3 z bezpiecznika 4WD, korozja i cofnięte terminale.',
    sections: [
      {
        heading: 'Zasilania modułu i silnika',
        body: [
          'Bezpośrednie zasilanie akumulatorowe obwodem 1640 zasila moduł i obwody silnika; zapłon Ignition 3 idzie do TCCM przez bezpiecznik 4WD (tom 1, s. 4-291, 4-365). Skaner pokazuje Ignition 3 jako napięcie akumulatora na postoju (s. 4-271).',
          'Większość usterek przerywanych to złącza: słabe osadzenie, brud i korozja terminali, uszkodzona obudowa złącza, złe zaciski, przetarta izolacja i przewód przerwany w izolacji. Do pomiaru terminali używaj adapterów J 35616-A, żeby nie uszkodzić styków (s. 4-290).',
        ],
        bullets: [
          'Sprawdź złącza TCCM pod deską, silnika/enkodera przy skrzynce i siłownika mostu; wilgoć przy skrzynce to częsty ślad.',
          'Masy G103/G104/G105/G200 zależą od silnika i rocznika — lokalizacje w tabeli komponentów (s. 4-278–4-279).',
        ],
      },
    ],
    toolNames: ['Multimetr cyfrowy', 'Zestaw adapterów do terminali złączy'],
    links: [L.schematy, L.rozruch],
    answers: [
      { label: 'Test systemowy po naprawie wiązki', next: 'T2' },
      { label: 'Silnik/enkoder pomiary', next: 'T4' },
      { label: 'Moduł TCCM podejrzany', next: 'R6' },
    ],
    sources: [`${GM99_1}, s. 4-271 (Ignition 3), s. 4-278–4-279 (masy), s. 4-290 (złącza), s. 4-291, 4-365 (zasilania)`],
  },
  T12: {
    id: 'T12', kind: 'check', level: 'każdy',
    title: 'Różnice NVG 241, 243 i 246',
    short: 'Dźwignia, przyciski, przyciski+AUTO. Płyny: Dexron III, Dexron III, 12378396.',
    graphic: 'porownanie',
    sections: [
      {
        heading: 'Porównanie z manuala',
        bullets: [
          'NVG 241 NP2 (Two Speed Manual): dźwignia podłogowa, Dexron III 12346143, 2,3 l; korki 25 N·m, regulacja drążka 15 N·m (s. 4-213).',
          'NVG 243 NP1 (Two Speed Selectable): przyciski 2HI/4HI/4LO, silnik/enkoder, Dexron III, 2,3 l; śruby silnika 25 N·m, moduł 8 N·m (s. 4-234).',
          'NVG 246 NP8 (Two Speed Automatic): przyciski z AUTO, sprzęgło dociskane silnikiem, czujniki wałów, płyn 12378396, 2,3 l (s. 4-270).',
        ],
        body: [
          'Tylko 246 koryguje poślizg automatycznie i tylko ona ma kody C0300–C0387 w tej postaci. Części elektryczne 243 i 246 wyglądają podobnie, ale sterowanie i kalibracje są inne — dobieraj po RPO i VIN, nie po wyglądzie.',
        ],
      },
    ],
    partIds: ['plyn-autotrak', 'plyn-dexron3'],
    links: [L.rpo, L.pojemnosci],
    answers: [
      { label: 'Mam 246 — diagnostyka AUTO', next: 'A4' },
      { label: 'Mam 241/243 — płyn i podstawy', next: 'T8' },
      { label: 'Identyfikacja po RPO', next: 'T1' },
    ],
    sources: [`${GM99_1}, s. 4-213 (241), s. 4-234 (243), s. 4-270 (246)`],
  },
  R1: {
    id: 'R1', kind: 'solution', level: 'z narzędziami',
    title: 'Silnik wyboru z enkoderem: wymiana',
    short: 'Trzy śruby, gumowa uszczelka zostaje, wyrównaj detent i wałek. Moment z rozbieżnością manuala.',
    graphic: 'enkoder',
    sections: [
      {
        heading: 'Wymiana wg manuala',
        steps: [
          'Zdejmij osłony skrzynki i odpinaj złącza wiązki od silnika/enkodera.',
          'Wykręć trzy śruby mocujące silnik z uszczelką; gumową uszczelkę zachowaj do ponownego użycia.',
          'Montaż: silnik ma wejść równo na wałek wyboru, detent powierzchni silnika zgodny z detentem skrzynki.',
          'Śruby: tabela specyfikacji 37 N·m, procedura 25 N·m — rozbieżność manuala; dokręcaj równomiernie i nie przekraczaj bez powodu.',
          'Podepnij złącza, załóż osłonę i powtórz test systemowy przełączania (s. 4-292, 4-361–4-362).',
        ],
      },
    ],
    codes: ['C0327', 'C0387'],
    partIds: ['silnik-enkoder'],
    toolNames: ['Klucz dynamometryczny ok. 10–60 N·m', 'Podnośnik i podstawki warsztatowe'],
    links: [L.kody, L.momenty],
    answers: [
      { label: 'Pomiary enkodera przed wymianą', next: 'T4' },
      { label: 'Weryfikacja po wymianie', next: 'R9' },
    ],
    sources: [`${GM99_1}, s. 4-270 (moment w tabeli), s. 4-292 (test), s. 4-361–4-362 (wymiana silnika)`],
  },
  R2: {
    id: 'R2', kind: 'solution', level: 'każdy',
    title: 'Płyn AutoTrak II: wymiana jako naprawa',
    short: 'Właściwy płyn 12378396 i poziom do krawędzi korka często przywracają AUTO.',
    sections: [
      {
        heading: 'Dlaczego płyn ma znaczenie',
        body: [
          'Sprzęgło wielopłytkowe 246 pracuje w płynie Automatic Transfer Case Fluid 12378396; Dexron z 241/243 to inny płyn do innej skrzynki (tom 1, s. 4-213, 4-234, 4-270). Stary, przegrzany lub zły płyn zmienia charakterystykę sprzęgła i potrafi dawać szarpanie AUTO oraz kody poślizgu — to wniosek warsztatowy, potwierdź go jazdą próbną po wymianie.',
        ],
        bullets: [
          'Ok. 2,3 l, poziom do dolnej krawędzi korka wlewowego (s. 4-354).',
          'Korki aluminiowe, bez udaru; moment z rozbieżnością manuala 20/47 N·m — patrz węzeł T8.',
          'Po wymianie skasuj kody i zrób test AUTO z danymi skanera.',
        ],
      },
    ],
    partIds: ['plyn-autotrak', 'korki-uszczelniacze'],
    toolNames: ['Pompa do oleju / strzykawka warsztatowa'],
    links: [L.pojemnosci],
    answers: [
      { label: 'Procedura wymiany płynu', next: 'T8' },
      { label: 'Test AUTO po wymianie', next: 'T9' },
      { label: 'Weryfikacja końcowa', next: 'R9' },
    ],
    sources: [`${GM99_1}, s. 4-270 (płyn), s. 4-354 (wymiana)`],
  },
  R3: {
    id: 'R3', kind: 'solution', level: 'z narzędziami',
    title: 'Siłownik przedniego mostu, przekaźnik i bezpiecznik',
    short: 'Bezpiecznik 4WD 20 A najpierw, potem przekaźnik, złącze i siłownik.',
    graphic: 'uklad',
    sections: [
      {
        heading: 'Kolejność naprawy zapinania mostu',
        bullets: [
          'Bezpiecznik 4WD 20 A i zasilanie obwodu 241 do siłownika (s. 4-334).',
          'Przekaźnik skrzynki przy siłowniku i wyłączniku mostu (s. 4-283).',
          'Złącze siłownika: korozja, wilgoć, cofnięte terminale (zasada z s. 4-290).',
          'Siłownik wymieniaj, gdy zasilanie i sterowanie są, a most nie zapina albo wyłącznik nie zgłasza Locked.',
        ],
        body: [
          'Po naprawie skaner ma pokazywać Front Axle Switch Locked w 4WD i AUTO, a test braku korekcji poślizgu ma przejść dalej niż krok mostu (s. 4-342).',
        ],
      },
    ],
    codes: ['C0367'],
    partIds: ['silownik-mostu'],
    toolNames: ['Multimetr cyfrowy', 'Skaner diagnostyczny z obsługą ATC/TCCM'],
    links: [L.schematy, L.kody],
    answers: [
      { label: 'Diagnostyka siłownika', next: 'T6' },
      { label: 'Test AUTO', next: 'T9' },
      { label: 'Weryfikacja końcowa', next: 'R9' },
    ],
    sources: [`${GM99_1}, s. 4-283 (przekaźnik/siłownik), s. 4-290 (złącza), s. 4-334–4-336 (most nie zapina), s. 4-342 (Locked)`],
  },
  R4: {
    id: 'R4', kind: 'solution', level: 'z narzędziami',
    title: 'Czujnik prędkości wału: wymiana',
    short: 'Przód, tył i VSS to osobne pozycje. Moment 31 N·m, potem test wałów.',
    graphic: 'slip',
    sections: [
      {
        heading: 'Wymiana i weryfikacja',
        bullets: [
          'Ustal, który czujnik zgłasza kod: C0300 tył, C0305 przód; VSS tylny zasila też PCM (s. 4-293, 4-365).',
          'Moment czujnika prędkości 31 N·m (s. 4-270); obejrzyj złącze i wiązkę przy skrzynce.',
          'Po wymianie porównaj obr. wałów w 4WD i sprawdź ATC Slip Speed w AUTO (s. 4-272, 4-342).',
        ],
      },
    ],
    codes: ['C0300', 'C0305', 'C0376'],
    partIds: ['czujnik-walu'],
    toolNames: ['Skaner diagnostyczny z obsługą ATC/TCCM', 'Klucz dynamometryczny ok. 10–60 N·m'],
    links: [L.kody, L.diyVss, L.momenty],
    answers: [
      { label: 'Diagnostyka czujników wałów', next: 'T5' },
      { label: 'Weryfikacja końcowa', next: 'R9' },
    ],
    sources: [`${GM99_1}, s. 4-270 (moment), s. 4-272 (dane), s. 4-293 (kody), s. 4-365 (trzy czujniki)`],
  },
  R5: {
    id: 'R5', kind: 'solution', level: 'każdy',
    title: 'Przełącznik trybów: wymiana',
    short: 'Zaczepy z tyłu przełącznika, złącze, wersja z AUTO tylko do NP8.',
    sections: [
      {
        heading: 'Wymiana wg manuala',
        steps: [
          'Ściśnij zaczepy z tyłu przełącznika w desce i wysuń go prosto do siebie.',
          'Odpiąć złącze elektryczne; montaż w odwrotnej kolejności, przełącznik ma zatrzasnąć się w desce (s. 4-362).',
          'Powtórz test systemowy: każdy przycisk ustawia właściwą pozycję enkodera przy skrzyni w N (s. 4-292).',
        ],
      },
    ],
    codes: ['B2725'],
    partIds: ['przelacznik-trybow'],
    links: [L.kody, L.schematy],
    answers: [
      { label: 'Diagnostyka przełącznika i lampek', next: 'T7' },
      { label: 'Weryfikacja końcowa', next: 'R9' },
    ],
    sources: [`${GM99_1}, s. 4-292 (test), s. 4-362 (wymiana przełącznika)`],
  },
  R6: {
    id: 'R6', kind: 'solution', level: 'warsztat',
    title: 'Moduł TCCM: wymiana i kalibracja VIN',
    short: 'Moduł czyta VIN do kalibracji mostu, skrzyni, opon i silnika. C0550/C0611 to jego kody.',
    sections: [
      {
        heading: 'Zanim wymienisz TCCM',
        body: [
          'Manualowa tabela braku korekcji poślizgu kończy się wymianą TCCM dopiero, gdy most jest Locked, a prędkości wałów w 4WD są równe (tom 1, s. 4-342). Przy C0374 wymiana modułu następuje po wykluczeniu czujników wałów i komend silnika skanerem (s. 4-326). Zasilania, masy i złącza wyklucz wcześniej (węzeł T11).',
          'TCCM używa informacji VIN do kalibracji zależnych od przełożenia mostu, skrzyni, rozmiaru opon i silnika; bez VIN nie wie, której kalibracji użyć (s. 4-365). Dlatego moduł dobieraj i programuj pod konkretne auto — C0611 to błąd informacji VIN, C0550 usterka modułu (s. 4-293).',
        ],
      },
    ],
    codes: ['C0550', 'C0611', 'C0374'],
    partIds: ['tccm'],
    toolNames: ['Skaner diagnostyczny z obsługą ATC/TCCM'],
    links: [L.kody, L.schematy],
    answers: [
      { label: 'Test poślizgu przed wymianą modułu', next: 'T9' },
      { label: 'Zasilania i masy TCCM', next: 'T11' },
      { label: 'Weryfikacja końcowa', next: 'R9' },
    ],
    sources: [`${GM99_1}, s. 4-293 (kody modułu), s. 4-326 (C0374), s. 4-342 (wymiana TCCM), s. 4-365 (VIN i kalibracje)`],
  },
  R7: {
    id: 'R7', kind: 'solution', level: 'z narzędziami',
    title: 'Uszczelniacze wyjść, korki i odpowietrznik',
    short: 'Najpierw odpowietrznik i poziom; uszczelniacz wymieniaj, gdy cieknie mimo drożnego odpowietrznika.',
    sections: [
      {
        heading: 'Kolejność przy wyciekach',
        bullets: [
          'Olej z odpowietrznika: przepełnienie — poziom do krawędzi korka wlewowego (s. 4-353–4-354).',
          'Wyciek z wyjść: sprawdź zagięcie/zatkanie węża odpowietrznika, potem uszczelniacz (s. 4-353).',
          'Korek cieknący: wykręć, oczyść gwint, taśma uszczelniająca, korek aluminiowy bez udaru (s. 4-353–4-354).',
          'Wyciek z połówek/adaptera: dokręć śruby skrzynki; do skrzyni/adaptera 50 N·m (s. 4-270, 4-353).',
        ],
      },
    ],
    partIds: ['korki-uszczelniacze', 'waz-odpowietrznika', 'plyn-autotrak'],
    toolNames: ['Podnośnik i podstawki warsztatowe', 'Klucz dynamometryczny ok. 10–60 N·m'],
    links: [L.momenty, L.pojemnosci],
    answers: [
      { label: 'Poziom i wymiana płynu', next: 'T8' },
      { label: 'Mechanika skrzynki', next: 'T10' },
      { label: 'Weryfikacja końcowa', next: 'R9' },
    ],
    sources: [`${GM99_1}, s. 4-270 (momenty), s. 4-353–4-354 (wycieki, korki, poziom)`],
  },
  R8: {
    id: 'R8', kind: 'solution', level: 'warsztat',
    title: 'Łańcuch i wnętrze skrzynki: remont warsztatowy',
    short: 'Hałas łańcucha/łożysk i nierówne wały to wnętrze. Manual TURM, nie zgadywanie.',
    graphic: 'skrzynka',
    sections: [
      {
        heading: 'Kiedy wnętrze, a kiedy nie',
        body: [
          'Manual diagnostyki mechanicznej wiąże hałas skrzynki ze zużytym łożyskiem lub łańcuchem i niskim poziomem oleju, a wibracje z wałami i przegubem CV (tom 1, s. 4-353). Nierówne prędkości wałów w 4WD przy zapiętym moście wskazują mechanikę mostu/skrzynki (s. 4-342).',
          'Rozbiórkę wnętrza skrzynek opisuje osobny Transmission/Transaxle/Transfer Case Unit Repair Manual (TURM) GMPT/99-TURM. Ten przewodnik kończy się na diagnozie; remont łańcucha, sprzęgła i planetarnej zlecaj warsztatowi z manualem TURM albo wymieniaj skrzynkę na zweryfikowaną.',
        ],
        bullets: [
          'Przed remontem: płyn właściwy i na poziomie, kody odczytane, most Locked, wały porównane.',
          'Skrzynka do skrzyni/adaptera 50 N·m, osłona 20 N·m, wspornik 50 N·m (s. 4-270).',
        ],
      },
    ],
    partIds: ['lancuch-zestaw', 'plyn-autotrak'],
    links: [L.momenty, L.skrzynia, L.karta4l60],
    answers: [
      { label: 'Diagnostyka mechaniczna', next: 'T10' },
      { label: 'Test wałów w 4WD', next: 'T9' },
      { label: 'Weryfikacja po remoncie', next: 'R9' },
    ],
    sources: [`${GM99_1}, s. 4-270 (momenty), s. 4-342 (wały), s. 4-353 (hałas i wibracje)`],
  },
  R9: {
    id: 'R9', kind: 'solution', level: 'każdy',
    title: 'Weryfikacja napędu po naprawie',
    short: 'Test systemowy, przełączanie w N, jazda z AUTO/4WD i ponowny odczyt kodów.',
    sections: [
      {
        heading: 'Weryfikacja wg manuala',
        steps: [
          'Zapłon RUN: SERVICE świeci ok. 2 s i gaśnie; skaner komunikuje się z TCCM, brak kodów bieżących.',
          'Hamulec, silnik pracuje, skrzynia N: każdy przycisk ustawia właściwą pozycję enkodera, lampki nie migają ciągle.',
          'Jazda próbna z odtworzeniem objawu, próba zapięcia AWD/4WD, potem ponowny odczyt kodów ATC (s. 4-292–4-293).',
          'Poziom płynu do krawędzi korka, brak wycieków z korków, uszczelniaczy i odpowietrznika.',
        ],
        body: [
          'Historyczny kod po naprawie skasuj skanerem i sprawdź, czy nie wraca; historia sama kasuje się po 100 cyklach bez usterki, ale weryfikacja ma być od razu (s. 4-293–4-294).',
        ],
      },
    ],
    partIds: ['plyn-autotrak'],
    toolNames: ['Skaner diagnostyczny z obsługą ATC/TCCM'],
    links: [L.kody, L.diagnoza, L.hamulce],
    answers: [
      { label: 'Wszystko OK — wróć do objawów', next: 'E0' },
      { label: 'Kod wraca — mapa kodów', next: 'T3' },
      { label: 'AUTO nadal nie koryguje', next: 'A4' },
    ],
    sources: [`${GM99_1}, s. 4-291–4-294 (test systemowy i historia kodów)`],
  },
  I1: {
    id: 'I1', kind: 'info',
    title: 'Jak działa NVG 246 i tryb AUTO 4WD',
    short: 'Sprzęgło dociskane silnikiem, czujniki wałów, blokada silnika i kalibracja VIN.',
    graphic: 'slip',
    sections: [
      {
        heading: 'AUTO krok po kroku',
        body: [
          'W AUTO przedni most jest zapięty, a sprzęgło w skrzynce czeka z blokadą silnika włączoną. Czujniki wałów wykrywają poślizg tyłu względem przodu; TCCM zwalnia blokadę i silnikiem wyboru dociska sprzęgło, dozując moment na wał przedni proporcjonalnie do poślizgu, aż prędkości się wyrównają (tom 1, s. 4-365). Skaner pokazuje to jako ATC Slip Speed i Slip Adapt PWM (s. 4-271–4-272).',
          'W 4HI sprzęgło jest dociskane na stałe, w 4LO dochodzi redukcja planetarna, w 2HI przód jest odłączony. Moduł dobiera kalibrację z VIN: przełożenie mostu, skrzynia, rozmiar opon i silnik (s. 4-365).',
        ],
      },
    ],
    links: [L.kody, L.rpo, L.hamulce, L.skrzynia],
    answers: [
      { label: 'AUTO nie reaguje — diagnostyka', next: 'A4' },
      { label: 'Różnice 241/243/246', next: 'T12' },
      { label: 'Test poślizgu skanerem', next: 'T9' },
    ],
    sources: [`${GM99_1}, s. 4-271–4-272 (dane AUTO), s. 4-365 (opis działania)`],
  },
};
