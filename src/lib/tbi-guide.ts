import type { GuideGraphic, GuideNode, GuidePart, GuideTool, GuideValue } from './guide-tree';

/**
 * Przewodnik TBI GMT400 1988–1995 — drzewko decyzyjne wtrysku
 * jednopunktowego (Throttle Body Injection): nie odpala, wysoki
 * jałowy, szarpanie, kody ALDL, zapłon bazowy EST oraz czujniki
 * IAC/TPS/MAP/CTS.
 *
 * Treść własnymi słowami. Fakty: listy kodów OBD-I na tej stronie
 * (instrukcje GM 1988–1995 przywołane w obd1-codes), dane silników
 * TBI z manuali 1988 (engine-mech-early), wątki forum gmt400.com
 * i materiały TBI otwarte w sesji budowy. Opinie właścicieli
 * oznaczamy jako opinie, a niepewności wprost jako NIEPEWNOŚĆ.
 * Kopie serwisowe osób trzecich to nie potwierdzenie producenta.
 * Bez wymyślonych ASIN i cen: linki afiliacyjne do wyszukiwania
 * Amazon po nazwie/numerze (tag gmt400pl-20).
 */

export const TBI_GRAPHICS: Record<string, GuideGraphic> = {
  jednostka: {
    id: 'jednostka',
    src: '/tbi-illustrations/jednostka-tbi.svg',
    alt: 'Ilustracja techniczna jednostki TBI z góry: okrągły filtr powietrza, dwa wtryskiwacze nad przepustnicami, regulator ciśnienia, TPS i IAC po bokach',
    plate: 'JEDNOSTKA TBI',
    view: 'Widok z góry',
    caption: 'TBI to „gaźnik z wtryskiem”: dwa wtryskiwacze rozpylają paliwo nad przepustnicami, a regulator w korpusie trzyma niskie ciśnienie 9–13 psi (4.3/5.0/5.7). TPS i IAC siedzą na korpusie przepustnicy.',
    legend: ['Dwa wtryskiwacze nad przepustnicami', 'Regulator ciśnienia w korpusie', 'TPS — czujnik położenia przepustnicy', 'IAC — silniczek biegu jałowego'],
  },
  paliwo: {
    id: 'paliwo',
    src: '/tbi-illustrations/paliwo-9-13-psi.svg',
    alt: 'Ilustracja techniczna układu paliwowego TBI: pompa w zbiorniku, filtr w linii, manometr na adapterze przy filtrze, zasilanie i powrót do zbiornika',
    plate: 'PALIWO 9–13 PSI',
    view: 'Pompa · filtr · powrót',
    caption: 'Fabrycznie nie ma króćca pomiarowego: ciśnienie mierzy się adapterem w linii przy filtrze paliwa. Za niskie to pompa, filtr albo zasilanie; za wysokie to regulator albo zatkany powrót.',
    legend: ['Pompa paliwa w zbiorniku', 'Filtr paliwa w linii', 'Manometr na adapterze (brak króćca fabrycznego)', 'Powrót paliwa do zbiornika'],
  },
  aldl: {
    id: 'aldl',
    src: '/tbi-illustrations/aldl-kody.svg',
    alt: 'Ilustracja techniczna złącza ALDL pod deską rozdzielczą ze zworką między stykami A i B oraz kontrolką SES migającą kodami',
    plate: 'ALDL · KODY',
    view: 'Zworka A–B',
    caption: 'Kody OBD-I czyta się bez skanera: zworka A–B w złączu ALDL, zapłon ON, silnik wyłączony, a kontrolka SES miga kodami. Kod 12 na początku to potwierdzenie trybu diagnostycznego, nie usterka.',
    legend: ['Złącze ALDL pod deską', 'Zworka między stykami A i B', 'Kontrolka SES / CHECK ENGINE', 'Kod 12 = tryb diagnostyczny działa'],
  },
  zaplon: {
    id: 'zaplon',
    src: '/tbi-illustrations/est-timing.svg',
    alt: 'Ilustracja techniczna rozdzielacza HEI TBI z lampą stroboskopową, znakami na kole pasowym i rozłączonym przewodem EST bypass',
    plate: 'EST · ZAPŁON BAZOWY',
    view: 'Rozdzielacz HEI',
    caption: 'Zapłon bazowy ustawia się lampą dopiero po rozłączeniu przewodu EST bypass — inaczej ECM dokłada wyprzedzenie i ustawiasz złą wartość. Po ustawieniu przewód wraca na miejsce, a kod 42 trzeba skasować.',
    legend: ['Rozdzielacz HEI z modułem ICM', 'Lampa stroboskopowa na 1. cylinder', 'Znaki na kole pasowym', 'Przewód EST bypass rozłączony na czas pomiaru'],
  },
};

export const TBI_PARTS: GuidePart[] = [
  {
    id: 'zestaw-uszczelek-tbi', name: 'Zestaw uszczelek / regeneracji jednostki TBI', number: 'zestaw uszczelek TBI GMT400',
    fitment: 'dobieraj pod silnik (4.3/5.0/5.7/7.4) i rocznik; uszczelka podstawy TBI to klasyczne źródło nieszczelności podciśnienia',
    note: 'Bez konkretnego numeru: zestawy różnią się rocznikiem i silnikiem, potwierdź u producenta części.',
    search: 'GM TBI throttle body rebuild gasket kit 5.7',
  },
  {
    id: 'iac', name: 'Silniczek biegu jałowego IAC', number: 'IAC TBI GMT400',
    fitment: 'dobieraj pod rocznik i silnik; przed wymianą wyczyść gniazdo i kanał IAC w korpusie',
    note: 'NIEPEWNOŚĆ: gwint i wtyczka różnią się między rocznikami — porównaj ze starą częścią.',
    search: 'GM TBI idle air control valve IAC 5.7 truck',
  },
  {
    id: 'tps', name: 'Czujnik położenia przepustnicy TPS', number: 'TPS TBI GMT400',
    fitment: 'dobieraj pod rocznik i silnik; po wymianie sprawdź napięcie na zamkniętej przepustnicy',
    note: 'TPS z martwymi punktami daje szarpanie przy lekkim gazie — najpierw pomiar, potem wymiana.',
    search: 'GM TBI throttle position sensor TPS 5.7 truck',
  },
  {
    id: 'map', name: 'Czujnik MAP', number: 'czujnik MAP GMT400 TBI',
    fitment: 'dobieraj pod rocznik i silnik; najpierw sprawdź wężyk podciśnienia do kolektora',
    note: 'Pęknięty wężyk MAP udaje uszkodzony czujnik i daje kody 33/34.',
    search: 'GM MAP sensor TBI truck 5.7',
  },
  {
    id: 'cts', name: 'Czujnik temperatury płynu CTS/ECT (dla ECM)', number: 'CTS/ECT TBI GMT400',
    fitment: 'czujnik dla sterownika, nie ten od wskaźnika na desce — dobieraj pod rocznik i silnik',
    note: 'CTS kłamiący „zimno” wzbogaca mieszankę i podnosi jałowy; kody 14/15.',
    search: 'GM coolant temperature sensor CTS TBI truck',
  },
  {
    id: 'filtr-paliwa-tbi', name: 'Filtr paliwa w linii', number: 'ACDelco GF481 (1995)',
    fitment: 'katalog strony: 1995 GF481, 1996–1999 GF626 — dla 1988–1994 potwierdź numer po roczniku i VIN',
    note: 'Zapchany filtr obniża ciśnienie pod obciążeniem i obciąża pompę w baku.',
    search: 'ACDelco GF481 fuel filter',
  },
  {
    id: 'pompa-paliwa-tbi', name: 'Pompa paliwa w zbiorniku (TBI, niskie ciśnienie)', number: 'pompa paliwa TBI 9–13 psi',
    fitment: 'pompa TBI pracuje na 9–13 psi — pompa Vortec/CSFI to inny zakres; dobieraj pod rocznik, zbiornik i silnik',
    note: 'Najpierw pomiar ciśnienia i napięcia na pompie, potem opuszczanie zbiornika.',
    search: 'GM TBI fuel pump in tank 5.7 truck 1994',
  },
  {
    id: 'rozdzielacz-1103952', name: 'Rozdzielacz zapłonu HEI TBI', number: 'ACDelco 1103952',
    fitment: 'katalog strony: 5.0/5.7/7.4 TBI do 1995 — potwierdź silnik i rocznik przed zakupem',
    note: 'Zużyty wałek rozdzielacza i pickup coil dają wypadanie zapłonu i problemy z EST.',
    search: 'ACDelco 1103952 distributor TBI',
  },
];

export const TBI_TOOLS: GuideTool[] = [
  { name: 'Manometr paliwa z adapterem TBI', search: 'TBI fuel pressure gauge adapter GM', note: 'Adapter w linii przy filtrze — fabrycznie nie ma króćca pomiarowego.' },
  { name: 'Multimetr cyfrowy', search: 'digital multimeter automotive', note: 'TPS, CTS, zasilanie pompy i spadki napięcia na masach.' },
  { name: 'Lampa stroboskopowa', search: 'timing light inductive', note: 'Zapłon bazowy po rozłączeniu EST bypass.' },
  { name: 'Pompka podciśnienia z manometrem', search: 'vacuum pump gauge brake bleeder kit', note: 'Test MAP, EGR i nieszczelności podciśnienia.' },
  { name: 'Próbnik napięcia 12 V', search: '12V test light automotive', note: 'Bezpieczniki, przekaźnik pompy, zasilanie wtryskiwaczy.' },
  { name: 'Środek do czyszczenia przepustnicy', search: 'throttle body cleaner spray', note: 'Kanał IAC i przepustnice; nie mocz TPS/IAC w rozpuszczalniku.' },
  { name: 'Skaner OBD-I / kabel ALDL', search: 'GM ALDL OBD1 scan cable', note: 'Dane na żywo (IAC counts, TPS, MAP) zamiast samego migania kodów.' },
];

export const TBI_VALUES: GuideValue[] = [
  { label: 'Ciśnienie paliwa TBI 4.3/5.0/5.7', value: '9–13 psi (62–90 kPa) przy pracującej pompie', source: 'procedura testu ciśnienia TBI przywołana w sesji (kopia serwisowa osoby trzeciej — nie potwierdzenie producenta); zgodna z zakresem podawanym dla 5.7 TBI' },
  { label: 'Ciśnienie paliwa TBI 7.4', value: 'wyższe niż w małych blokach — NIEPEWNOŚĆ: w sesji pojawiła się wartość 26–32 psi, potwierdź w manualu swojego rocznika przed pomiarem', source: 'zestawienie specyfikacji otwarte w sesji, bez potwierdzenia w manualu GM 7.4' },
  { label: 'Kod 12 (ALDL)', value: 'tryb diagnostyczny działa — to nie usterka; miga po zmostkowaniu A–B przy włączonym zapłonie', source: 'lista kodów OBD-I na tej stronie: instrukcje GM 1988 s. 3-8 i nast.' },
  { label: 'Kody TPS', value: '21 = napięcie za wysokie, 22 = za niskie (progi zależą od rocznika: 1988–1992 powyżej 2,5 V; 1993 poniżej 0,16 V / powyżej 4,88 V)', source: 'lista kodów OBD-I na tej stronie z instrukcji GM 1988–1995' },
  { label: 'Kody MAP / IAC / EGR', value: '33 = MAP za wysoki (niskie podciśnienie), 34 = MAP za niski, 35 = błąd IAC, 32 = EGR', source: 'lista kodów OBD-I na tej stronie z instrukcji GM 1988–1995' },
  { label: 'Kody CTS/ECT', value: '14 = wskazana wysoka temperatura, 15 = wskazana niska temperatura płynu', source: 'lista kodów OBD-I na tej stronie z instrukcji GM 1988–1995' },
  { label: 'Kody EST/ESC i pompy', value: '42 = obwód EST/bypass, 43 = ESC/czujnik stukowy, 44 = ubogo, 45 = bogato, 54 = za niskie napięcie pompy paliwa', source: 'lista kodów OBD-I na tej stronie z instrukcji GM 1988–1995' },
  { label: 'TPS na zamkniętej przepustnicy', value: 'orientacyjnie ok. 0,5 V, płynny wzrost do ok. 4,5 V na pełnym otwarciu — NIEPEWNOŚĆ: wartości z praktyki właścicieli, potwierdź dla rocznika', source: 'forum gmt400.com, wątek o IAC 1994 (0,5 V / 4,5 V) otwarty w sesji — opinie właścicieli' },
  { label: 'Zapłon bazowy TBI', value: 'ustawiany lampą po rozłączeniu EST bypass; NIEPEWNOŚĆ: typowa wartość to 0° dla wielu 5.7 TBI, ale zależy od silnika/rocznika — sprawdź naklejkę emisji pod maską', source: 'forum gmt400.com (ustawianie na 0° przy rozłączonym przewodzie) i materiały TBI z sesji — potwierdź na naklejce' },
  { label: 'Pompa paliwa: prime', value: 'po włączeniu zapłonu pompa pracuje ok. 2 s (20 s przy module paliwowym) — nasłuchuj przy zbiorniku', source: 'procedura testu ciśnienia TBI przywołana w sesji (kopia osoby trzeciej)' },
  { label: 'Filtr paliwa', value: '1995: GF481; 1996–1999: GF626 (Vortec) — starsze TBI potwierdź po VIN', source: 'katalog części na tej stronie (instrukcje GM 1995/1999)' },
  { label: 'Rozdzielacz TBI', value: 'ACDelco 1103952 — 5.0/5.7/7.4 TBI do 1995 wg katalogu strony', source: 'katalog części na tej stronie' },
];

const KODY = 'Lista kodów OBD-I na tej stronie (instrukcje GM 1988–1995): /kody-obd/obd1';
const FORUM_IAC = 'Forum gmt400.com, wątek „1994 k1500 IAC issue” (opinie właścicieli): https://www.gmt400.com/threads/1994-k1500-iac-issue.62538/';
const TBI_MAT = 'Materiały diagnostyczne TBI otwarte w sesji (ciśnienie 9–13 psi, ALDL, EST) — kopie osób trzecich, nie potwierdzenie producenta';
const SILNIKI = 'Dane silników TBI 1988 (LB4/L03/L05/L19) z manuali GM w danych strony';

const L = {
  diagnoza: { href: '/diagnoza', label: 'Diagnoza objawów' },
  kody: { href: '/kody-obd/obd1', label: 'Kody OBD-I (ALDL)' },
  zaplon: { href: '/poradniki/zaplon', label: 'Przewodnik: zapłon' },
  paliwo: { href: '/poradniki/paliwo-csfi', label: 'Przewodnik: paliwo CSFI (Vortec)' },
  rozruch: { href: '/poradniki/rozruch-ladowanie', label: 'Przewodnik: rozruch i ładowanie' },
  egr: { href: '/poradniki/egr', label: 'Przewodnik: EGR' },
  chlodzenie: { href: '/poradniki/chlodzenie', label: 'Przewodnik: chłodzenie' },
  uszczelki: { href: '/poradniki/uszczelki-kolektora', label: 'Przewodnik: uszczelki kolektora' },
  tuning: { href: '/poradniki/tuning', label: 'Przewodnik: tuning' },
  gdzie: { href: '/poradniki/gdzie-kupic', label: 'Przewodnik: gdzie kupić części' },
  zamiennosc: { href: '/poradniki/zamiennosc', label: 'Przewodnik: zamienność części' },
  bezpieczniki: { href: '/schematy/bezpieczniki', label: 'Bezpieczniki — pełne tabele' },
  rpo: { href: '/narzedzia/rpo', label: 'Dekoder RPO' },
  vin: { href: '/vin', label: 'Dekoder VIN' },
};

type Extra = Partial<GuideNode>;
const n = (
  id: string, kind: GuideNode['kind'], title: string, short: string,
  graphic: string | undefined, sections: GuideNode['sections'],
  answers: GuideNode['answers'], sources: string[], extra: Extra = {},
): GuideNode => ({ id, kind, title, short, graphic, sections, answers, sources, ...extra });

export const TBI_START = 'E0';

export const TBI_NODES: Record<string, GuideNode> = {
  E0: n('E0', 'start', 'TBI GMT400 1988–1995 — co robi silnik?',
    'Wtrysk jednopunktowy LB4/L03/L05/L19: nie odpala, wysoki jałowy, szarpanie, kody ALDL, zapłon EST i czujniki IAC/TPS/MAP/CTS.',
    'jednostka',
    [
      { heading: 'Jak działa TBI i czym różni się od Vorteca', body: [
        'TBI (Throttle Body Injection) to dwa wtryskiwacze nad przepustnicami w korpusie przypominającym gaźnik. Ciśnienie paliwa jest niskie: 9–13 psi dla 4.3/5.0/5.7, a nie 60–66 psi jak w Vortec CSFI 1996+. Sterowanie to OBD-I: kody czyta się zworką ALDL, bez skanera OBD-II.',
        'Silniki: 4.3 LB4, 5.0 L03, 5.7 L05 i 7.4 L19. Większość usterek to drobiazgi: nieszczelność podciśnienia, brudny IAC, wężyk MAP, słaba pompa albo źle ustawiony zapłon bazowy.',
      ], bullets: [
        'Najpierw kody ALDL i ciśnienie paliwa, potem wymiana części.',
        'NIEPEWNOŚĆ oznaczamy wprost — zwłaszcza wartości zależne od rocznika.',
        'Bezpieczeństwo: paliwo pod ciśnieniem i gorący silnik — gaśnica pod ręką, żadnych iskier przy otwartych przewodach.',
      ] },
    ],
    [
      { label: 'Kręci, ale nie odpala', next: 'A1' },
      { label: 'Wysoki / nierówny bieg jałowy', next: 'A2' },
      { label: 'Szarpanie, brak mocy, ubogo/bogato', next: 'A3' },
      { label: 'Świeci SES — kody ALDL', next: 'A4' },
      { label: 'Zapłon bazowy i EST', next: 'A5' },
      { label: 'Czujniki IAC / TPS / MAP / CTS', next: 'A6' },
      { label: 'Konserwacja i regeneracja TBI', next: 'A7' },
      { label: 'Czego nie robić — mity TBI', next: 'I1' },
    ],
    [KODY, SILNIKI, TBI_MAT],
    { links: [L.kody, L.diagnoza, L.zaplon] }),

  A1: n('A1', 'question', 'Kręci, ale nie odpala — paliwo, iskra czy sterowanie?',
    'Rozdziel problem na trzy: czy wtryskiwacze rozpylają, czy jest iskra, czy ECM widzi obroty.',
    'paliwo',
    [{ heading: 'Szybki podział w 5 minut', steps: [
      'Zapłon ON: nasłuchuj pompy przy zbiorniku (ok. 2 s prime). Cisza → węzeł C1.',
      'Zdejmij obudowę filtra, kręć rozrusznikiem i patrz na wtryskiwacze: ma być równy stożek mgły z obu. Brak mgły → C1/C2; kapanie → C2.',
      'Sprawdź iskrę próbnikiem na przewodzie świecy. Brak iskry → C10 (ICM/cewka/pickup).',
      'Odczytaj kody ALDL (C9) — kod 54 kieruje do obwodu pompy, 42 do EST.',
    ] }],
    [
      { label: 'Pompa milczy / brak mgły z wtryskiwaczy', next: 'C1' },
      { label: 'Mgła jest, ale kapie albo jeden wtryskiwacz milczy', next: 'C2' },
      { label: 'Brak iskry', next: 'C10' },
      { label: 'Plan: nie odpala krok po kroku', next: 'R1' },
    ],
    [TBI_MAT, KODY], { links: [L.rozruch, L.zaplon, L.kody] }),

  A2: n('A2', 'question', 'Wysoki lub nierówny jałowy — za dużo powietrza czy zły sygnał?',
    'Klasyka TBI: nieszczelność podciśnienia, brudny/zawieszony IAC, TPS kłamiący o otwartej przepustnicy albo CTS „zimno”.',
    'jednostka',
    [{ heading: 'Kolejność przyczyn', bullets: [
      'Uszczelka podstawy TBI i wężyki podciśnienia — najczęstsza nieszczelność (opinie właścicieli).',
      'IAC zawieszony w pozycji otwartej albo brudny kanał IAC.',
      'TPS pokazujący otwarcie przy zamkniętej przepustnicy — ECM nie schodzi do jałowego.',
      'CTS wskazujący zimny silnik — ECM trzyma podwyższone obroty i bogatszą mieszankę.',
      'Linka gazu / przepustnice niedomykające się mechanicznie.',
    ] }],
    [
      { label: 'Szukam nieszczelności podciśnienia', next: 'C3' },
      { label: 'Sprawdzam IAC i minimalny jałowy', next: 'C4' },
      { label: 'Mierzę TPS', next: 'C5' },
      { label: 'Sprawdzam CTS', next: 'C7' },
      { label: 'Plan: wysoki jałowy krok po kroku', next: 'R2' },
    ],
    [FORUM_IAC, TBI_MAT], { links: [L.diagnoza, L.egr] }),

  A3: n('A3', 'question', 'Szarpanie, brak mocy, ubogo/bogato',
    'Pod obciążeniem TBI najczęściej głoduje (ciśnienie), albo MAP/TPS podają zły sygnał, albo EGR zostaje otwarty.',
    'paliwo',
    [{ heading: 'Objaw → kierunek', bullets: [
      'Słabnie pod górę / przy wyprzedzaniu, kod 44 (ubogo): ciśnienie paliwa pod obciążeniem (C1).',
      'Czarny dym, kod 45 (bogato), zapach benzyny: regulator, kapiący wtryskiwacz, CTS (C2/C12/C7).',
      'Szarpanie przy lekkim, stałym gazie: martwy punkt TPS (C5) albo EGR (C11).',
      'Falowanie i gaśnięcie na jałowym po rozgrzaniu: IAC, podciśnienie, zapłon (C4/C3/C10).',
    ] }],
    [
      { label: 'Mierzę ciśnienie paliwa', next: 'C1' },
      { label: 'Sprawdzam MAP i jego wężyk', next: 'C6' },
      { label: 'Sprawdzam EGR / PCV / dolot', next: 'C11' },
      { label: 'Plan: paliwo i ciśnienie', next: 'R3' },
    ],
    [KODY, TBI_MAT], { links: [L.paliwo, L.egr, L.diagnoza] }),

  A4: n('A4', 'question', 'Świeci SES — odczytaj kody ALDL',
    'Bez skanera: zworka A–B, zapłon ON, licz mignięcia. Kod 12 to nie usterka.',
    'aldl',
    [{ heading: 'Zasada', body: ['Każdy kod miga trzy razy, potem następny. Zapisz wszystkie przed kasowaniem — kasowanie przez odłączenie akumulatora kasuje też adaptacje IAC i utrudnia diagnozę. Pełna lista z progami dla roczników jest w kodach OBD-I na tej stronie.'] }],
    [
      { label: 'Procedura odczytu krok po kroku', next: 'C9' },
      { label: 'Kody 21/22, 33/34, 35, 14/15 — czujniki', next: 'A6' },
      { label: 'Kody 42/43 — EST i stukowy', next: 'A5' },
      { label: 'Plan: od kodu do naprawy', next: 'R7' },
    ],
    [KODY], { links: [L.kody, L.diagnoza] }),

  A5: n('A5', 'question', 'Zapłon bazowy i EST — dlaczego lampa kłamie bez rozłączenia bypass?',
    'ECM dokłada wyprzedzenie przez EST. Bazę ustawiasz tylko przy rozłączonym przewodzie bypass.',
    'zaplon',
    [{ heading: 'O co chodzi', body: [
      'Rozdzielacz HEI z modułem ICM pracuje w dwóch trybach: przy rozruchu i awarii EST zapłonem rządzi moduł (bypass), a po starcie ECM przejmuje wyprzedzenie sygnałem EST. Dlatego ustawianie lampą bez rozłączenia bypass daje zawyżony odczyt i źle ustawioną bazę.',
      'NIEPEWNOŚĆ: typowa baza dla wielu 5.7 TBI to 0°, ale wartość zależy od silnika i rocznika — decyduje naklejka emisji pod maską, nie forum.',
    ] }],
    [
      { label: 'Procedura ustawiania krok po kroku', next: 'C8' },
      { label: 'Brak iskry / ICM / cewka / pickup', next: 'C10' },
      { label: 'Plan: zapłon bazowy od A do Z', next: 'R6' },
    ],
    [FORUM_IAC, KODY], { links: [L.zaplon, L.kody] }),

  A6: n('A6', 'question', 'Czujniki IAC / TPS / MAP / CTS — który za co odpowiada?',
    'Cztery czujniki decydują o jałowym i mieszance. Każdy da się sprawdzić multimetrem i podciśnieniem.',
    'jednostka',
    [{ heading: 'Mapa czujników', bullets: [
      'IAC — silniczek krokowy omijający przepustnice; brud/zawieszenie = wysoki jałowy albo gaśnięcie, kod 35.',
      'TPS — położenie przepustnicy; martwe punkty = szarpanie, kody 21/22.',
      'MAP — ciśnienie w kolektorze; pęknięty wężyk = kody 33/34 i zła mieszanka.',
      'CTS/ECT — temperatura płynu dla ECM; kłamstwo „zimno” = bogato i wysoki jałowy, kody 14/15.',
    ] }],
    [
      { label: 'IAC: czyszczenie i reset', next: 'C4' },
      { label: 'TPS: pomiar napięcia', next: 'C5' },
      { label: 'MAP: wężyk i pomiar', next: 'C6' },
      { label: 'CTS: pomiar i porównanie', next: 'C7' },
      { label: 'Plan: czujniki w jednej sesji', next: 'R4' },
    ],
    [KODY, FORUM_IAC], { links: [L.kody, L.chlodzenie] }),

  A7: n('A7', 'question', 'Konserwacja i regeneracja jednostki TBI',
    'Uszczelki, czyszczenie kanału IAC, filtr paliwa i wężyki — tanio i skutecznie, zanim kupisz nową jednostkę.',
    'jednostka',
    [{ heading: 'Zakres sensownej regeneracji', bullets: [
      'Zestaw uszczelek: podstawa TBI, korpus wtryskiwaczy, regulator (membrana i sprężyna w zestawie zależnie od producenta).',
      'Czyszczenie przepustnic i kanału IAC; TPS/IAC nie mocz w rozpuszczalniku.',
      'Wymiana wszystkich wężyków podciśnienia na nowe — stare pękają od środka.',
      'Filtr paliwa i kontrola ciśnienia po regeneracji.',
    ] }],
    [
      { label: 'Regulator ciśnienia i powrót', next: 'C12' },
      { label: 'Plan: regeneracja TBI krok po kroku', next: 'R5' },
      { label: 'Plan: konserwacja roczna TBI', next: 'R8' },
    ],
    [TBI_MAT], { links: [L.gdzie, L.zamiennosc, L.uszczelki] }),

  I1: n('I1', 'info', 'Czego nie robić — mity i niebezpieczne skróty TBI',
    'Pompa Vortec, kręcenie śrubą jałowego, kasowanie kodów „na ślepo” i benzyna w dolot to klasyczne wtopy.',
    'paliwo',
    [{ heading: 'Mity', bullets: [
      '„Wstawię pompę Vortec, będzie mocniej” — regulator TBI i powrót nie są na 60 psi; grozi zalaniem i nieszczelnością.',
      '„Podkręcę śrubę minimalnego jałowego” — bez procedury IAC maskujesz nieszczelność i rozjeżdżasz TPS.',
      '„Odłączę akumulator, kody znikną” — zniknie też dowód usterki i adaptacje.',
      '„Wtryskiwacze czyści się drucikiem” — uszkodzisz dyszę; stożek mgły albo wymiana/regeneracja.',
      'Benzyna/eter w dolot przy kręceniu: ryzyko pożaru i cofnięcia płomienia — nie rób tego.',
    ] }],
    [
      { label: 'Wróć do objawów', next: 'E0' },
      { label: 'Plan: konserwacja zamiast mitów', next: 'R8' },
    ],
    [TBI_MAT, KODY], { links: [L.tuning, L.paliwo, L.diagnoza] }),

  C1: n('C1', 'check', 'Pompa, przekaźnik i ciśnienie 9–13 psi',
    'Prime 2 s, napięcie na pompie i pomiar manometrem na adapterze przy filtrze.',
    'paliwo',
    [
      { heading: 'Testy w kolejności', steps: [
        'Zapłon ON: pompa ma pracować ok. 2 s. Brak → bezpiecznik, przekaźnik pompy, masa i zasilanie (kod 54 = za niskie napięcie obwodu pompy).',
        'Podaj 12 V na złącze testowe pompy (jeśli występuje w roczniku): pompa rusza → obwód sterowania/przekaźnik; milczy → zasilanie, masa albo sama pompa.',
        'Manometr na adapterze przy filtrze: 9–13 psi (4.3/5.0/5.7) przy pracującej pompie i pod obciążeniem bez wyraźnego spadku.',
        'Za niskie: filtr, słaba pompa, nieszczelny wężyk w zbiorniku, niskie napięcie na pompie. Za wysokie: regulator albo zatkany powrót (C12).',
      ] },
      { heading: 'NIEPEWNOŚĆ', body: ['7.4 TBI pracuje na wyższym ciśnieniu niż małe bloki — w sesji pojawiło się 26–32 psi bez potwierdzenia w manualu 7.4. Dla 7.4 potwierdź wartość w manualu rocznika przed diagnozą. Czujnik ciśnienia oleju w części roczników zasila pompę równolegle do przekaźnika — NIEPEWNOŚĆ co do roczników, sprawdź schemat swojego auta.'] },
    ],
    [
      { label: 'Ciśnienie dobre, dalej nie odpala / szarpie', next: 'C2' },
      { label: 'Ciśnienie za wysokie', next: 'C12' },
      { label: 'Plan: paliwo i ciśnienie', next: 'R3' },
    ],
    [TBI_MAT, KODY],
    { level: 'z narzędziami', partIds: ['filtr-paliwa-tbi', 'pompa-paliwa-tbi'], toolNames: ['Manometr paliwa z adapterem TBI', 'Próbnik napięcia 12 V', 'Multimetr cyfrowy'], links: [L.bezpieczniki, L.paliwo] }),

  C2: n('C2', 'check', 'Wtryskiwacze: stożek mgły, kapanie, zamiana wtyczek',
    'Oba wtryskiwacze mają dawać równy stożek; kapanie po wyłączeniu to nieszczelność albo za wysokie ciśnienie.',
    'jednostka',
    [{ heading: 'Obserwacja i test zamiany', steps: [
      'Zdejmij obudowę filtra, kręć rozrusznikiem: porównaj stożki obu wtryskiwaczy.',
      'Tylko jeden rozpylą: zamień wtyczki wtryskiwaczy miejscami. Problem został przy wtryskiwaczu → wtryskiwacz; przeszedł z wtyczką → obwód sterowania/masa ECM.',
      'Po wyłączeniu silnika wtryskiwacz nie może kapać przy ciśnieniu w układzie — kapanie to uszkodzona dysza albo za wysokie ciśnienie (C12).',
      'Zasilanie wtryskiwaczy sprawdź próbnikiem przy zapłonie ON; sterowanie masą to impulsy ECM.',
    ] }],
    [
      { label: 'Plan: regeneracja / wymiana wtryskiwaczy', next: 'R5' },
      { label: 'Sprawdzam ciśnienie i regulator', next: 'C12' },
    ],
    [TBI_MAT], { level: 'każdy', links: [L.diagnoza, L.gdzie] }),

  C3: n('C3', 'check', 'Nieszczelności podciśnienia: podstawa TBI, wężyki, oś przepustnicy',
    'Dodatkowe powietrze za przepustnicami podnosi jałowy i uboży mieszankę.',
    'jednostka',
    [{ heading: 'Gdzie szukać', bullets: [
      'Uszczelka podstawy TBI — klasyk; luźne śruby korpusu i sparciała uszczelka.',
      'Wężyki: MAP, EGR, PCV, serwo hamulcowe, sterowanie ogrzewaniem — pęknięcia i luźne końcówki.',
      'Oś przepustnicy: zużyte tuleje po stronie linki dają nieszczelność i niestabilny jałowy (opinie właścicieli).',
      'Test: przy pracującym silniku krótkie psiknięcia środka do czyszczenia przepustnicy w podejrzane miejsca — zmiana obrotów wskazuje nieszczelność. Ostrożnie: środek jest palny, trzymaj z dala od gorącego wydechu.',
    ] }],
    [
      { label: 'Plan: wysoki jałowy', next: 'R2' },
      { label: 'Sprawdzam IAC', next: 'C4' },
    ],
    [FORUM_IAC, TBI_MAT], { level: 'każdy', partIds: ['zestaw-uszczelek-tbi'], toolNames: ['Środek do czyszczenia przepustnicy', 'Pompka podciśnienia z manometrem'], links: [L.uszczelki, L.egr] }),

  C4: n('C4', 'check', 'IAC: czyszczenie, reset i minimalny jałowy',
    'Brudny kanał IAC i zawieszony trzpień to połowa problemów z jałowym w TBI.',
    'jednostka',
    [
      { heading: 'Czyszczenie i reset', steps: [
        'Wykręć IAC, wyczyść trzpień i gniazdo/kanał w korpusie środkiem do przepustnicy; nie mocz silniczka.',
        'NIEPEWNOŚĆ: wysunięcie trzpienia nowego IAC ma wymiar montażowy — wkręcanie na siłę przy wysuniętym trzpieniu może uszkodzić przekładnię (opinie właścicieli z forum).',
        'Reset/minimalny jałowy (procedura właścicieli): rozgrzany silnik, zworka A–B ALDL, zapłon ON bez uruchamiania, odczekaj aż IAC się zamknie, odłącz wtyczkę IAC przy włączonym zapłonie, wyłącz zapłon, zdejmij zworkę, uruchom i ustaw minimalny jałowy śrubą ogranicznika, potem podłącz IAC i sprawdź TPS.',
        'Po resecie ECM uczy się jałowego — krótkie falowanie po pierwszym starcie jest możliwe.',
      ] },
      { heading: 'Kod 35', body: ['Kod 35 to błąd sterowania IAC, ale nie dowód, że silniczek jest martwy: winne bywają wtyczka, przewody i nieszczelność podciśnienia, przy której IAC nie ma już zakresu regulacji.'] },
    ],
    [
      { label: 'Plan: wysoki jałowy', next: 'R2' },
      { label: 'Mierzę TPS po resecie', next: 'C5' },
    ],
    [FORUM_IAC, KODY],
    { level: 'z narzędziami', partIds: ['iac'], toolNames: ['Środek do czyszczenia przepustnicy', 'Skaner OBD-I / kabel ALDL'], links: [L.kody] }),

  C5: n('C5', 'check', 'TPS: pomiar napięcia i martwe punkty',
    'Płynny wzrost napięcia bez przerw; ok. 0,5 V na zamkniętej przepustnicy (orientacyjnie).',
    'jednostka',
    [{ heading: 'Pomiar multimetrem', steps: [
      'Zapłon ON, silnik wyłączony. Zmierz napięcie sygnału TPS względem masy czujnika.',
      'Zamknięta przepustnica: orientacyjnie ok. 0,5 V (NIEPEWNOŚĆ: potwierdź dla rocznika; forum podaje 0,5 V i 4,5 V na pełnym otwarciu dla 1994 5.7).',
      'Otwieraj przepustnicę powoli ręką: napięcie ma rosnąć płynnie do ok. 4,5 V, bez skoków i zaników — przerwa to martwy punkt ścieżki.',
      'TPS pokazujący pełne otwarcie przy rozruchu może włączyć tryb clear-flood i odciąć paliwo (opinie właścicieli) — dlatego pomiar przed wymianą pompy.',
      'Kody: 21 za wysokie, 22 za niskie napięcie TPS.',
    ] }],
    [
      { label: 'Plan: czujniki w jednej sesji', next: 'R4' },
      { label: 'Sprawdzam MAP', next: 'C6' },
    ],
    [FORUM_IAC, KODY],
    { level: 'z narzędziami', partIds: ['tps'], toolNames: ['Multimetr cyfrowy'], links: [L.kody] }),

  C6: n('C6', 'check', 'MAP: wężyk najpierw, czujnik potem',
    'MAP musi widzieć pełne podciśnienie kolektora; pęknięty wężyk udaje awarię czujnika.',
    'jednostka',
    [{ heading: 'Test', steps: [
      'Obejrzyj wężyk MAP–kolektor: pęknięcia, luźne końcówki, zapadanie się miękkiego wężyka.',
      'Pompką podciśnienia podaj podciśnienie na MAP i obserwuj napięcie sygnału multimetrem: ma zmieniać się płynnie wraz z podciśnieniem.',
      'Kod 33: sygnał za wysoki (niskie podciśnienie — np. wężyk spadł). Kod 34: sygnał za niski.',
      'NIEPEWNOŚĆ: dokładne napięcia MAP dla danego podciśnienia zależą od czujnika/rocznika — porównuj płynność i reakcję, a wartości graniczne potwierdź w manualu.',
    ] }],
    [
      { label: 'Plan: czujniki w jednej sesji', next: 'R4' },
      { label: 'Szukam nieszczelności podciśnienia', next: 'C3' },
    ],
    [KODY, TBI_MAT],
    { level: 'z narzędziami', partIds: ['map'], toolNames: ['Pompka podciśnienia z manometrem', 'Multimetr cyfrowy'], links: [L.kody] }),

  C7: n('C7', 'check', 'CTS/ECT: czujnik temperatury dla ECM',
    'CTS kłamiący „zimno” daje bogatą mieszankę, wysoki jałowy i kody 14/15.',
    'jednostka',
    [{ heading: 'Test porównawczy', steps: [
      'Rozróżnij czujniki: CTS dla ECM (zwykle przy termostacie/kolektorze) to nie czujnik wskaźnika na desce.',
      'Zimny silnik po nocy: rezystancja CTS ma odpowiadać temperaturze otoczenia; rozgrzany: wyraźnie niższa. NIEPEWNOŚĆ: tabela rezystancji zależy od czujnika — potwierdź w manualu, tu liczy się kierunek i brak przerwy/zwarcia.',
      'Kod 15: przerwa w czujniku/złączu/przewodzie. Kod 14: zwarcie do masy.',
      'Skorodowana wtyczka CTS to częsty winowajca — wyczyść styki przed wymianą czujnika.',
    ] }],
    [
      { label: 'Plan: czujniki w jednej sesji', next: 'R4' },
      { label: 'Konserwacja i regeneracja TBI', next: 'A7' },
    ],
    [KODY],
    { level: 'z narzędziami', partIds: ['cts'], toolNames: ['Multimetr cyfrowy'], links: [L.chlodzenie, L.kody] }),

  C8: n('C8', 'check', 'Ustawianie zapłonu bazowego (EST bypass rozłączony)',
    'Rozgrzany silnik, bypass rozłączony, lampa na 1. cylinder, wartość z naklejki emisji.',
    'zaplon',
    [{ heading: 'Procedura', steps: [
      'Rozgrzej silnik do temperatury roboczej, wyłącz odbiorniki, skrzynia na P/N, hamulec ręczny.',
      'Rozłącz przewód EST bypass (zwykle brązowo-czarny przewód ze złączem w wiązce przy ścianie grodziowej / pod schowkiem — NIEPEWNOŚĆ: lokalizacja zależy od rocznika, potwierdź w manualu).',
      'Lampą stroboskopową na przewodzie 1. cylindra ustaw bazę obracając rozdzielaczem; typowo 0° dla wielu 5.7 TBI, ale decyduje naklejka emisji pod maską.',
      'Dokręć mocowanie rozdzielacza, sprawdź jeszcze raz, podłącz bypass.',
      'Skasuj kod 42 ustawiony przez rozłączenie bypass (odłączenie akumulatora kasuje też adaptacje — zapisz kody przedtem) i sprawdź jazdę próbną.',
    ] }],
    [
      { label: 'Plan: zapłon bazowy od A do Z', next: 'R6' },
      { label: 'Brak iskry / ICM', next: 'C10' },
    ],
    [FORUM_IAC, KODY, TBI_MAT],
    { level: 'z narzędziami', toolNames: ['Lampa stroboskopowa'], links: [L.zaplon, L.kody] }),

  C9: n('C9', 'check', 'Odczyt kodów ALDL zworką A–B',
    'Zapłon ON, silnik wyłączony, licz mignięcia SES; każdy kod trzy razy.',
    'aldl',
    [{ heading: 'Procedura', steps: [
      'Znajdź złącze ALDL pod deską po stronie kierowcy.',
      'Zmostkuj styki A i B (spinacz biurowy wystarczy), włącz zapłon, nie uruchamiaj silnika.',
      'Kod 12 (mignięcie, pauza, dwa mignięcia) powtarza się trzy razy — to potwierdzenie trybu, nie usterka.',
      'Potem migają zapisane kody, każdy trzy razy, na końcu znów 12. Zapisz kolejność.',
      'Znaczenia i progi dla roczników sprawdź w kodach OBD-I na tej stronie; kod wskazuje obwód, nie automatycznie część do wymiany.',
    ] }],
    [
      { label: 'Plan: od kodu do naprawy', next: 'R7' },
      { label: 'Czujniki IAC/TPS/MAP/CTS', next: 'A6' },
    ],
    [KODY], { level: 'każdy', toolNames: ['Skaner OBD-I / kabel ALDL'], links: [L.kody, L.diagnoza] }),

  C10: n('C10', 'check', 'Brak iskry: ICM, cewka, pickup coil, zasilanie',
    'Moduł ICM w rozdzielaczu HEI to klasyczna awaria TBI — zwłaszcza na gorąco.',
    'zaplon',
    [{ heading: 'Kolejność', steps: [
      'Sprawdź zasilanie cewki/modułu przy zapłonie ON i podczas kręcenia (próbnik 12 V).',
      'Obejrzyj kopułkę i rotor: wilgoć, pęknięcia, ślady przebicia, zużyty styk centralny.',
      'ICM: przy wymianie zawsze świeża pasta termoprzewodząca; moduł padający na gorąco i wracający po ostygnięciu to typowy objaw (opinie właścicieli).',
      'Pickup coil i wałek rozdzielacza: luzy, korozja, przerwa w uzwojeniu dają brak impulsów dla ECM — wtedy nie ma też sterowania wtryskiwaczami.',
      'Kod 42 kieruje do obwodu EST/bypass, kod 43 do ESC/czujnika stukowego.',
    ] }],
    [
      { label: 'Plan: nie odpala', next: 'R1' },
      { label: 'Ustawiam zapłon bazowy po naprawie', next: 'C8' },
    ],
    [KODY, TBI_MAT],
    { level: 'z narzędziami', partIds: ['rozdzielacz-1103952'], toolNames: ['Próbnik napięcia 12 V', 'Multimetr cyfrowy'], links: [L.zaplon, L.rozruch] }),

  C11: n('C11', 'check', 'EGR, PCV i dolot THERMAC',
    'EGR otwarty na jałowym dusi silnik; PCV i klapa ciepłego powietrza wpływają na zimną pracę.',
    'jednostka',
    [{ heading: 'Testy', bullets: [
      'Na jałowym EGR ma być zamknięty: podciśnienie na zaworze EGR na jałowym oznacza problem z elektrozaworem/sterowaniem.',
      'Zawór EGR zablokowany nagarem w pozycji otwartej daje nierówny jałowy i gaśnięcie; kod 32.',
      'PCV: zatkany albo nieszczelny zmienia jałowy i ciśnienie w skrzyni korbowej — tani element, wymieniaj planowo.',
      'THERMAC (klapa ciepłego powietrza w obudowie filtra): zablokowana na zimno pogarsza zimną pracę i oblodzenie przepustnic w wilgotny mróz.',
    ] }],
    [
      { label: 'Plan: wysoki / nierówny jałowy', next: 'R2' },
      { label: 'Szarpanie i brak mocy — inne przyczyny', next: 'A3' },
    ],
    [KODY, TBI_MAT],
    { level: 'z narzędziami', toolNames: ['Pompka podciśnienia z manometrem'], links: [L.egr, L.kody] }),

  C12: n('C12', 'check', 'Regulator ciśnienia, sprężyna i powrót paliwa',
    'Za wysokie ciśnienie: regulator albo zatkany powrót. Za niskie przy dobrej pompie: słaba sprężyna regulatora.',
    'paliwo',
    [{ heading: 'Rozróżnienie', steps: [
      'Zmierz ciśnienie (C1). Powyżej 13 psi (małe bloki): sprawdź drożność powrotu do zbiornika — zatkany powrót podnosi ciśnienie mimo sprawnego regulatora.',
      'Procedura z materiałów TBI: odłącz powrót do pojemnika na paliwo (ostrożnie, paliwo!) — ciśnienie wraca do normy = ograniczenie w powrocie; dalej wysokie = regulator.',
      'Pęknięta membrana regulatora: paliwo w korpusie, bogata mieszanka, kapanie wtryskiwaczy.',
      'Złamana/zmęczona sprężyna regulatora daje za niskie ciśnienie mimo dobrej pompy (opinie właścicieli).',
      'Nigdy nie zaciskaj powrotu całkowicie i nie przekraczaj ciśnienia specyfikacji — uszkodzisz regulator.',
    ] }],
    [
      { label: 'Plan: paliwo i ciśnienie', next: 'R3' },
      { label: 'Plan: regeneracja TBI', next: 'R5' },
    ],
    [TBI_MAT], { level: 'warsztat', partIds: ['zestaw-uszczelek-tbi'], toolNames: ['Manometr paliwa z adapterem TBI'], links: [L.paliwo, L.gdzie] }),

  R1: n('R1', 'solution', 'Plan: kręci, nie odpala — kolejność naprawy',
    'Pompa i ciśnienie → mgła wtryskiwaczy → iskra → kody. Bez zgadywania części.',
    'paliwo',
    [{ heading: 'Plan', steps: [
      'Kody ALDL zapisz przed kasowaniem (C9).',
      'Prime pompy i ciśnienie 9–13 psi (C1); brak ciśnienia naprawiaj w obwodzie pompy, nie w ECM.',
      'Mgła z obu wtryskiwaczy i test zamiany wtyczek (C2).',
      'Iskra: zasilanie, kopułka/rotor, ICM, pickup (C10).',
      'Po naprawie: zapłon bazowy (C8), jazda próbna, ponowny odczyt kodów.',
    ] }],
    [{ label: 'Wróć do startu', next: 'E0' }],
    [KODY, TBI_MAT],
    { partIds: ['filtr-paliwa-tbi', 'pompa-paliwa-tbi'], links: [L.rozruch, L.zaplon, L.kody] }),

  R2: n('R2', 'solution', 'Plan: wysoki / nierówny jałowy — kolejność naprawy',
    'Nieszczelność → IAC → TPS → CTS → EGR. Śruba jałowego na samym końcu.',
    'jednostka',
    [{ heading: 'Plan', steps: [
      'Wężyki i uszczelka podstawy TBI (C3); wymień sparciałe wężyki kompletami.',
      'Czyszczenie kanału IAC i reset/minimalny jałowy (C4).',
      'TPS ok. 0,5 V na zamkniętej przepustnicy, płynny wzrost (C5).',
      'CTS: brak kodu 14/15 i sensowna rezystancja zimny/gorący (C7).',
      'EGR zamknięty na jałowym, PCV sprawny (C11). Dopiero potem korekta śruby ogranicznika w procedurze C4.',
    ] }],
    [{ label: 'Wróć do startu', next: 'E0' }],
    [FORUM_IAC, KODY],
    { partIds: ['zestaw-uszczelek-tbi', 'iac', 'tps'], links: [L.diagnoza, L.egr] }),

  R3: n('R3', 'solution', 'Plan: paliwo i ciśnienie 9–13 psi',
    'Filtr, pompa, zasilanie, regulator i powrót — w tej kolejności kosztu.',
    'paliwo',
    [{ heading: 'Plan', steps: [
      'Pomiar ciśnienia na adapterze przy filtrze, także pod obciążeniem (C1).',
      'Za niskie: filtr paliwa, napięcie/masa pompy, pompa i wężyk w zbiorniku.',
      'Za wysokie: drożność powrotu, potem regulator/membrana (C12).',
      '7.4: potwierdź wyższą specyfikację w manualu rocznika (NIEPEWNOŚĆ 26–32 psi).',
      'Po naprawie: brak kapania wtryskiwaczy, kod 44/45 nie wraca.',
    ] }],
    [{ label: 'Wróć do startu', next: 'E0' }],
    [TBI_MAT, KODY],
    { partIds: ['filtr-paliwa-tbi', 'pompa-paliwa-tbi', 'zestaw-uszczelek-tbi'], toolNames: ['Manometr paliwa z adapterem TBI'], links: [L.paliwo, L.gdzie] }),

  R4: n('R4', 'solution', 'Plan: czujniki IAC/TPS/MAP/CTS w jednej sesji',
    'Multimetr, pompka podciśnienia i kody ALDL — godzina pracy zamiast czterech wymian na ślepo.',
    'jednostka',
    [{ heading: 'Plan', steps: [
      'Zapisz kody ALDL (C9): 21/22 TPS, 33/34 MAP, 35 IAC, 14/15 CTS.',
      'TPS: płynny wzrost napięcia bez przerw (C5).',
      'MAP: wężyk i reakcja na podciśnienie (C6).',
      'CTS: rezystancja zimny/gorący i wtyczka (C7).',
      'IAC: czyszczenie kanału i reset (C4). Wymieniaj tylko czujnik, który nie przeszedł testu.',
    ] }],
    [{ label: 'Wróć do startu', next: 'E0' }],
    [KODY, FORUM_IAC],
    { partIds: ['iac', 'tps', 'map', 'cts'], toolNames: ['Multimetr cyfrowy', 'Pompka podciśnienia z manometrem'], links: [L.kody, L.gdzie] }),

  R5: n('R5', 'solution', 'Plan: regeneracja jednostki TBI',
    'Zestaw uszczelek, czyszczenie, wężyki, filtr i kontrola ciśnienia po złożeniu.',
    'jednostka',
    [{ heading: 'Plan', steps: [
      'Zestaw uszczelek dobrany pod silnik/rocznik; zdjęcia wężyków przed rozebraniem.',
      'Czyszczenie przepustnic i kanału IAC; TPS/IAC odłóż na bok, nie mocz.',
      'Membrana/sprężyna regulatora z zestawu, jeśli producent je przewiduje; dokręcanie korpusu równomiernie.',
      'Nowe wężyki podciśnienia, filtr paliwa, uszczelka podstawy.',
      'Po złożeniu: ciśnienie 9–13 psi, stożki wtryskiwaczy, reset IAC, TPS, kody ALDL.',
    ] }],
    [{ label: 'Wróć do startu', next: 'E0' }],
    [TBI_MAT],
    { partIds: ['zestaw-uszczelek-tbi', 'filtr-paliwa-tbi'], toolNames: ['Środek do czyszczenia przepustnicy', 'Manometr paliwa z adapterem TBI'], links: [L.gdzie, L.zamiennosc] }),

  R6: n('R6', 'solution', 'Plan: zapłon bazowy EST od A do Z',
    'Naklejka emisji, bypass rozłączony, lampa, kasowanie kodu 42, jazda próbna.',
    'zaplon',
    [{ heading: 'Plan', steps: [
      'Odczytaj wartość bazy z naklejki emisji pod maską (NIEPEWNOŚĆ: 0° to typowa, nie uniwersalna).',
      'Rozgrzej silnik, rozłącz EST bypass, ustaw lampą (C8).',
      'Podłącz bypass, skasuj kod 42 po zapisaniu kodów.',
      'Jazda próbna: brak stukania pod obciążeniem, brak kodu 42/43 po jeździe.',
      'Stukanie mimo dobrej bazy: ESC/czujnik stukowy, uboga mieszanka, nagar — nie cofaj zapłonu „na oko”.',
    ] }],
    [{ label: 'Wróć do startu', next: 'E0' }],
    [KODY, FORUM_IAC],
    { partIds: ['rozdzielacz-1103952'], toolNames: ['Lampa stroboskopowa'], links: [L.zaplon, L.kody] }),

  R7: n('R7', 'solution', 'Plan: od kodu ALDL do naprawy',
    'Kod wskazuje obwód. Testuj obwód, wymieniaj część dopiero po teście.',
    'aldl',
    [{ heading: 'Plan', steps: [
      'Odczytaj i zapisz kody (C9), sprawdź znaczenia dla rocznika w kodach OBD-I.',
      '21/22 → TPS (C5); 33/34 → MAP i wężyk (C6); 35 → IAC i podciśnienie (C4/C3); 14/15 → CTS (C7).',
      '42 → EST/bypass (C8/C10); 43 → ESC; 44/45 → ciśnienie i mieszanka (C1/C12); 54 → obwód pompy (C1); 32 → EGR (C11).',
      'Po naprawie skasuj kody, przejedź cykl jazdy i odczytaj ponownie — kod, który nie wraca, zamyka temat.',
    ] }],
    [{ label: 'Wróć do startu', next: 'E0' }],
    [KODY],
    { toolNames: ['Skaner OBD-I / kabel ALDL', 'Multimetr cyfrowy'], links: [L.kody, L.diagnoza] }),

  R8: n('R8', 'solution', 'Plan: konserwacja roczna TBI',
    'Filtr, wężyki, czyszczenie IAC/przepustnic, kody i ciśnienie — raz w roku.',
    'jednostka',
    [{ heading: 'Plan', bullets: [
      'Filtr paliwa i oględziny przewodów/powrotu.',
      'Wężyki podciśnienia: wymiana sparciałych, końcówki na wcisk bez luzu.',
      'Czyszczenie przepustnic i kanału IAC, kontrola uszczelki podstawy.',
      'Kody ALDL i ciśnienie paliwa 9–13 psi jako punkt odniesienia na przyszłość.',
      'Kopułka, rotor i świece wg stanu; zapłon bazowy tylko po pracach przy rozdzielaczu.',
    ] }],
    [{ label: 'Wróć do startu', next: 'E0' }],
    [TBI_MAT, KODY],
    { partIds: ['filtr-paliwa-tbi', 'zestaw-uszczelek-tbi'], links: [L.gdzie, L.zaplon, L.kody] }),
};
