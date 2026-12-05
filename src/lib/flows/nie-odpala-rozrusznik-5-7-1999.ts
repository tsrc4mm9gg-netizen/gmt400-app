import type { Flow, FlowAnswer, FlowNode, FlowRequirement, FlowSafety, FlowSource } from '../diagnosis-flow';

/**
 * Ścieżka diagnostyczna (benzyna 5.7 Vortec L31, 8. znak VIN: R, 1999):
 * „Nie odpala: rozrusznik kręci wolno, tylko klika albo nie kręci”.
 * Zakres wersji: Suburban 1500, Suburban 2500, Tahoe i Yukon (2WD i 4WD), rok 1999, silnik L31.
 * Oparta na tabelach i procedurach rozdziałów Starting and Charging oraz Maintenance (Park/Neutral, Starter Switch Check)
 * w kopiach osób trzecich (Operation CHARM, LEMON Manuals — nie potwierdzenie GM).
 */

const VERSION = [
  {
    models: ['Suburban 1500', 'Suburban 2500', 'Tahoe 2-door', 'Tahoe 4-door', 'Yukon 2-door', 'Yukon 4-door'],
    yearFrom: 1999,
    yearTo: 1999,
    engines: ['L31'],
    drives: ['2WD', '4WD'],
  },
];

const VARIANTS: { path: string; models: string[]; drives: string[] }[] = [
  { path: 'Chevrolet/1999/K%201500%20Suburban%204WD%20V8-5.7L%20VIN%20R', models: ['Suburban 1500'], drives: ['4WD'] },
  { path: 'Chevrolet/1999/C%201500%20Suburban%202WD%20V8-5.7L%20VIN%20R', models: ['Suburban 1500'], drives: ['2WD'] },
  { path: 'Chevrolet/1999/C%202500%20Suburban%202WD%20V8-5.7L%20VIN%20R', models: ['Suburban 2500'], drives: ['2WD'] },
  { path: 'Chevrolet/1999/K%202500%20Suburban%204WD%20V8-5.7L%20VIN%20R', models: ['Suburban 2500'], drives: ['4WD'] },
  { path: 'Chevrolet/1999/C%20Tahoe%202WD%20V8-5.7L%20VIN%20R', models: ['Tahoe 2-door', 'Tahoe 4-door'], drives: ['2WD'] },
  { path: 'Chevrolet/1999/K%20Tahoe%204WD%20V8-5.7L%20VIN%20R', models: ['Tahoe 2-door', 'Tahoe 4-door'], drives: ['4WD'] },
  { path: 'GMC/1999/C%20Yukon%202WD%20V8-5.7L%20VIN%20R', models: ['Yukon 2-door', 'Yukon 4-door'], drives: ['2WD'] },
  { path: 'GMC/1999/K%20Yukon%2FDenali%204WD%20V8-5.7L%20VIN%20R', models: ['Yukon 2-door', 'Yukon 4-door'], drives: ['4WD'] },
  { path: 'GMC/1999/C%201500%20Suburban%202WD%20V8-5.7L%20VIN%20R', models: ['Suburban 1500'], drives: ['2WD'] },
  { path: 'GMC/1999/K%201500%20Suburban%204WD%20V8-5.7L%20VIN%20R', models: ['Suburban 1500'], drives: ['4WD'] },
  { path: 'GMC/1999/C%202500%20Suburban%202WD%20V8-5.7L%20VIN%20R', models: ['Suburban 2500'], drives: ['2WD'] },
  { path: 'GMC/1999/K%202500%20Suburban%204WD%20V8-5.7L%20VIN%20R', models: ['Suburban 2500'], drives: ['4WD'] },
];

const LEMON_C1500 = {
  path: 'Chevrolet/1999/C%201500%20Suburban%202WD%20V8-5.7L%20VIN%20R',
  models: ['Suburban 1500'],
  drives: ['2WD'],
};

const scope1999 = (models: string[], drives: string[]) => [
  { models, yearFrom: 1999, yearTo: 1999, engines: ['L31'], drives },
];

const makeSources = (title: string, relUrl: string, note: string, withLemon = true): FlowSource[] => {
  const list: FlowSource[] = VARIANTS.map(v => {
    const variant = v.path.replace(/%20/g, ' ').replace(/%2F/g, '/');
    return {
      label: `GM 1999 ${variant}: ${title} (kopia Operation CHARM)`,
      url: `https://charm.li/${v.path}/${relUrl}`,
      kind: 'kopia dokumentu',
      applicability: 'ustalona',
      applicabilityNote: `Kopia osoby trzeciej (Operation CHARM) opisana jako 1999 ${variant}. ${note} To zgodność kopii, nie potwierdzenie GM.`,
      scope: `${variant}, 1999, 5.7L (VIN R)`,
      vehicleScope: scope1999(v.models, v.drives),
    };
  });
  if (withLemon) {
    list.push({
      label: `GM 1999 Chevrolet C 1500 Suburban 2WD V8-5.7L VIN R: ${title} (kopia LEMON Manuals)`,
      url: `https://lemon-manuals.la/${LEMON_C1500.path}/${relUrl}`,
      kind: 'kopia dokumentu',
      applicability: 'ustalona',
      applicabilityNote: `Kopia LEMON Manuals dla 1999 C 1500 Suburban 2WD 5.7L VIN R, zgodna bajt w bajt z referencyjnym wariantem Operation CHARM. ${note}`,
      scope: 'Chevrolet/1999/C 1500 Suburban 2WD V8-5.7L VIN R, 1999, 5.7L (VIN R)',
      vehicleScope: scope1999(LEMON_C1500.models, LEMON_C1500.drives),
    });
  }
  return list;
};

const START_BASE = 'Repair%20and%20Diagnosis/Starting%20and%20Charging/';
const SRC_SYS_CHECK = makeSources(
  'System Check - Starting',
  `${START_BASE}Testing%20and%20Inspection/Component%20Tests%20and%20General%20Diagnostics/System%20Check%20-%20Starting/`,
  'Kroki 1-3 (hydrometr, klemy, rozruch).',
);
const SRC_YELLOW_DOT = makeSources(
  'Battery Hydrometer Displays Yellow Dot',
  `${START_BASE}Testing%20and%20Inspection/Symptom%20Related%20Diagnostic%20Procedures/Battery%20Hydrometer%20Displays%20Yellow%20Dot/`,
  'Kroki 1-11 przy żółtym oczku hydrometru.',
);
const SRC_BAT_CHECK = makeSources(
  'Battery Check',
  `${START_BASE}Testing%20and%20Inspection/Component%20Tests%20and%20General%20Diagnostics/Battery%20Check/`,
  'Kroki 1-5 oraz ostrzeżenia pracy przy akumulatorze.',
);
const SRC_BAT_TERM = makeSources(
  'Battery Terminal Check',
  `${START_BASE}Testing%20and%20Inspection/Component%20Tests%20and%20General%20Diagnostics/Battery%20Terminal%20Check/`,
  'Kroki 1-4 kontroli i czyszczenia klem.',
);
const SRC_CC_SLOW = makeSources(
  'Engine Cranks/Cranks Slowly, But Does Not Start',
  `${START_BASE}Testing%20and%20Inspection/Symptom%20Related%20Diagnostic%20Procedures/Engine%20Cranks%2FCranks%20Slowly%2C%20But%20Does%20Not%20Start/`,
  'Kroki 1-8 wraz z progami 9,5 V oraz 0,5 V.',
);
const SRC_SOL_CLICKS = makeSources(
  'Starter Solenoid Clicks, Engine Does Not Crank',
  `${START_BASE}Testing%20and%20Inspection/Symptom%20Related%20Diagnostic%20Procedures/Starter%20Solenoid%20Clicks%2C%20Engine%20Does%20Not%20Crank/`,
  'Kroki 1-11 bez wartości progowych w tabeli (rozbieżności kopii zachowane w szczegółach).',
);
const SRC_SOL_NO_CLICK = makeSources(
  'Starter Solenoid Does Not Click',
  `${START_BASE}Testing%20and%20Inspection/Symptom%20Related%20Diagnostic%20Procedures/Starter%20Solenoid%20Does%20Not%20Click/`,
  'Kroki 1-24 obwodu sterowania rozrusznika (rozbieżności numerów obwodów odnotowane przy schemacie).',
);
const SRC_NOISE = makeSources(
  'Starter Motor Noise Diagnosis',
  `${START_BASE}Testing%20and%20Inspection/Component%20Tests%20and%20General%20Diagnostics/Starter%20Motor%20Noise%20Diagnosis/`,
  'Kroki 1-10 objawów hałasu rozrusznika.',
);
const SRC_PN_ANNUAL = makeSources(
  'Park/Neutral, Starter Switch Check',
  'Repair%20and%20Diagnosis/Maintenance/Service%20Intervals/Routine%20Service/At%20Least%20Once%20A%20Year/Park%2FNeutral%2C%20Starter%20Switch%20Check/',
  'Coroczna próba blokady P/N (A/T) oraz pedału sprzęgła (M/T).',
);
const SRC_BAT_CABLE = makeSources(
  'Battery Cable Testing',
  `${START_BASE}Testing%20and%20Inspection/Component%20Tests%20and%20General%20Diagnostics/Battery%20Cable%20Testing/`,
  'Pomiar spadku napięcia kabli (0,5 V) i zasady wymiany przewodów.',
);
const SRC_BAT_LOAD = makeSources(
  'Battery Load Test',
  `${START_BASE}Testing%20and%20Inspection/Component%20Tests%20and%20General%20Diagnostics/Battery%20Load%20Test/`,
  'Test obciążeniowy akumulatora.',
);

const WS = 'warsztat' as const;
const NO_SELF: FlowAnswer = { id: 'nie-robie', label: 'Nie robię tego samodzielnie', next: '', stop: true };
const NO_PARTS = ' Ścieżka nie wskazuje części ani sposobu naprawy.';

const REQ_SKRZYNIA: FlowRequirement = {
  key: 'skrzynia',
  label: 'Jaka skrzynia biegów jest w aucie?',
  profileField: 'transmission',
  options: [
    { id: 'automatyczna', label: 'Automatyczna (A/T)' },
    { id: 'manualna', label: 'Manualna (M/T)' },
  ],
};

const BATTERY_SAFETY: FlowSafety = {
  form: 'parafraza źródła',
  text: 'Według źródła akumulatory wytwarzają wybuchowe gazy, zawierają żrący kwas i dostarczają prąd zdolny spowodować oparzenia. Chroń oczy, nie pochylaj się nad akumulatorem, unikaj iskier i płomieni. Przed pracą przy przewodach ustaw zapłon OFF i wyłącz odbiorniki; przy kontakcie kwasu ze skórą lub oczami natychmiast płucz wodą i szukaj pomocy medycznej.',
};
const BATTERY_STOP: FlowSafety = {
  form: 'parafraza źródła',
  text: 'Źródło ostrzega przed wybuchowymi gazami, kwasem i wysokim prądem przy pracy przy akumulatorze i klemach. Nie rób tego samodzielnie: zleć kontrolę warsztatowi i wróć z wynikiem.',
};

const CRANKING_SAFETY: FlowSafety = {
  form: 'parafraza źródła',
  text: 'Według źródła próba rozruchu przy pomiarach prądowych i napięciowych wymaga unieruchomienia auta (P lub luz ze sprzęgłem, hamulec postojowy i kliny pod koła) oraz przerw na ostygnięcie rozrusznika (nie kręć dłużej niż 15 s bez co najmniej 2 minut przerwy), a odłączenie akumulatora robi się przy zapłonie OFF.',
};
const CRANKING_STOP: FlowSafety = {
  form: 'parafraza źródła',
  text: 'Pomiar przy kręceniu wymaga zabezpieczenia auta przed ruszeniem, pracy blisko pracującego rozruchu oraz wysokich prądów akumulatora. Nie rób tego samodzielnie: zleć test warsztatowi.',
};

const PN_SAFETY: FlowSafety = {
  form: 'parafraza źródła',
  text: 'Według źródła próba poza P/N lub z częściowo wciśniętym sprzęgłem grozi nagłym ruszeniem auta i obrażeniami albo szkodami. Zapewnij dużo wolnego miejsca wokół auta, mocno zaciągnij hamulec postojowy i trzymaj wciśnięty hamulec główny, nie dotykaj pedału gazu i bądź gotowy od razu wyłączyć zapłon.',
};
const PN_STOP: FlowSafety = {
  form: 'parafraza źródła',
  text: 'Sprawdzanie rozruchu poza normalną pozycją niesie ryzyko gwałtownego ruszenia pojazdu. Nie rób tego samodzielnie: zleć test wyłącznika P/N lub sprzęgła warsztatowi.',
};

const RELAY_SAFETY: FlowSafety = {
  form: 'parafraza źródła',
  text: 'Według źródła obwody styku 30 przekaźnika rozrusznika mają stałe zasilanie z bezpiecznika IGN A 40 A, a próby w pozycji START wymagają zabezpieczenia pojazdu i unikania zwarć sondą lub zworką.',
};
const RELAY_STOP: FlowSafety = {
  form: 'parafraza źródła',
  text: 'Pomiary gniazda przekaźnika i zacisku S przy rozruszniku wymagają dostępu pod autem i testów pod napięciem stałym. Nie rób tego samodzielnie: zleć diagnostykę warsztatowi.',
};

const result = (
  id: string,
  title: string,
  text: string,
  notChecked: string[],
  outcome: 'nieprawidłowy-wynik-testu' | 'konieczny-kolejny-test' | 'nierozstrzygnięte' | 'obserwacja' = 'konieczny-kolejny-test',
  sources: FlowSource[],
  details?: string,
): FlowNode => ({
  id,
  kind: 'result',
  outcome,
  title,
  text: `${text}${NO_PARTS}`,
  sources,
  parts: [],
  excluded: [],
  notChecked,
  ...(details ? { details } : {}),
});

/** Ścieżka dla objawu „Nie odpala” z odpowiedzią „Kręci wolno, klika lub nie kręci” (1999, 5.7 Vortec L31). */
export const FLOW_NIE_ODPALA_ROZRUSZNIK: Flow = {
  id: 'nie-odpala-rozrusznik-5-7-1999',
  symptomId: 'nie-odpala',
  title: 'Nie odpala: rozrusznik kręci wolno, tylko klika albo nie kręci — benzyna 5.7 (1999)',
  scope: VERSION,
  start: 's1',
  nodes: {
    s1: {
      id: 's1',
      kind: 'check',
      level: 'każdy',
      title: 'Krok 1–2 System Check - Starting: oczko akumulatora i klemy',
      text: 'Zanim sprawdzisz reakcję rozrusznika, kontrola wstępna obejmuje wizualnie oczko hydrometru na akumulatorze (oraz obudowę) i pewność osadzenia klem. Co widać na oczku i połączeniach przy akumulatorze?',
      sources: [...SRC_SYS_CHECK, ...SRC_BAT_CHECK, ...SRC_BAT_TERM],
      parts: [],
      safety: BATTERY_SAFETY,
      stop: BATTERY_STOP,
      details:
        'Opis z tabeli System Check - Starting (kroki 1–2) oraz Battery Check i Battery Terminal Check: sprawdź, czy nie ma wycieków lub pękniętej obudowy, czy oczko hydrometru jest zielone oraz czy przewody nie dają się lekko obrócić palcami w prawo.',
      answers: [
        { id: 'zielone-i-ok', label: 'Oczko zielone (obudowa sucha), klemy czyste i sztywno siedzą', next: 's2' },
        {
          id: 'zolte-oczko',
          label: 'Oczko hydrometru jest żółte lub przezroczyste',
          next: 'r_akumulator_hydrometr',
          excludes: ['dalsze próby rozruchu przed obsługą akumulatora z niskim elektrolitem'],
        },
        { id: 'ciemne-oczko', label: 'Oczko hydrometru jest ciemne (brak zielonej kropki)', next: 'r_ciemne_oczko' },
        { id: 'klemy-luzne', label: 'Klema obraca się w palcach, jest luźna lub utleniona', next: 'r_klemy' },
        NO_SELF,
      ],
    },

    s2: {
      id: 's2',
      kind: 'question',
      title: 'Krok 3 System Check - Starting: co robi rozrusznik po przekręceniu na START?',
      text: 'Po potwierdzeniu stanu oczka i klem przekręć kluczyk na START (skrzynia w P/N lub pełne sprzęgło). Co dokładnie dzieje się z rozrusznikiem?',
      sources: SRC_SYS_CHECK,
      parts: [],
      details: 'Krok 3 System Check - Starting dzieli nieprawidłowe wyniki na 4 odrębne tabele objawowe. Każda z nich ma osobne sprawdzenia.',
      answers: [
        { id: 'wolno', label: 'Kręci silnikiem wolno (lub przerywa z klikaniem), ale nie odpala', next: 's3' },
        { id: 'klika', label: 'Słychać tylko kliknięcie elektromagnesu, wał nie kręci', next: 's3k' },
        { id: 'cisza', label: 'Zupełna cisza — brak kliknięcia i brak obrotu rozrusznika', next: 's5' },
        { id: 'halas', label: 'Kręci lub odpala, ale z rozrusznika słychać wycie, pisk lub łomot', next: 'r_halas' },
      ],
    },

    s3: {
      id: 's3',
      kind: 'check',
      level: WS,
      title: 'Wolne kręcenie: napięcie akumulatora po 15 s próby',
      text: 'Dla wolnego kręcenia tabela źródłowa podaje pomiar napięcia na biegunach w pełni naładowanego akumulatora po 15 s kręcenia (próg: 9,5 V). Jaki jest wynik pomiaru?',
      sources: SRC_CC_SLOW,
      parts: [],
      safety: CRANKING_SAFETY,
      stop: CRANKING_STOP,
      details:
        'Wartość 9,5 V pochodzi wyłącznie z kroku 1 tabeli Engine Cranks/Cranks Slowly, But Does Not Start (nie ma jej w tabeli Starter Solenoid Clicks, Engine Does Not Crank — tam kolumna Value(s) jest pusta). Pomiar wykonuje się na w pełni naładowanym akumulatorze podczas kręcenia.',
      answers: [
        {
          id: 'powyzej-9-5',
          label: 'Napięcie podczas kręcenia przekracza 9,5 V',
          next: 's4',
          excludes: ['zbyt duży spadek napięcia na samym akumulatorze poniżej 9,5 V podczas 15 s próby'],
        },
        { id: 'ponizej-9-5', label: 'Napięcie wynosi 9,5 V lub mniej', next: 's3_load' },
        NO_SELF,
      ],
    },

    s3_load: {
      id: 's3_load',
      kind: 'check',
      level: WS,
      title: 'Wolne kręcenie: test obciążeniowy akumulatora',
      text: 'Przy napięciu 9,5 V lub niższym po 15 s kręcenia tabela kieruje do testu obciążeniowego akumulatora (krok 3). Czy akumulator przeszedł ten test?',
      sources: [...SRC_CC_SLOW, ...SRC_BAT_LOAD],
      parts: [],
      safety: CRANKING_SAFETY,
      stop: CRANKING_STOP,
      details:
        'Krok 3 Engine Cranks/Cranks Slowly odsyła do Battery Load Test, skąd wynika przejście do kroku 6 (rozrusznik) lub kroku 7 (wymiana akumulatora). Tabela pomocnicza Battery Temperature Vs Voltage Drop zwraca HTTP 404 na obu wersjach 1999 GMC Yukon, dlatego nie jest użyta jako źródło potwierdzające dla Yukona.',
      answers: [
        { id: 'akumulator-zly', label: 'Nie — test obciążeniowy wykazał uszkodzony akumulator', next: 'r_akumulator_wymiana' },
        { id: 'akumulator-ok', label: 'Tak — akumulator przeszedł test obciążeniowy pomyślnie', next: 'r_rozrusznik_po_tescie' },
        NO_SELF,
      ],
    },

    s4: {
      id: 's4',
      kind: 'check',
      level: WS,
      title: 'Wolne kręcenie: spadki napięcia na kablu masowym i plusowym',
      text: 'Gdy po 15 s napięcie przekracza 9,5 V, tabela bada podczas kręcenia spadki napięcia na kablu masowym (minus–blok) oraz dodatnim CKT 1 (plus–zacisk B), przy progu 0,5 V. Czy któryś przekracza 0,5 V?',
      sources: [...SRC_CC_SLOW, ...SRC_BAT_CABLE],
      parts: [],
      safety: CRANKING_SAFETY,
      stop: CRANKING_STOP,
      details:
        'Próg 0,5 V pochodzi wyłącznie z kroków 2 i 5 tabeli Engine Cranks/Cranks Slowly, But Does Not Start (oraz kroku 4 Battery Cable Testing). Tabela Starter Solenoid Clicks nie zawiera tej wartości (pusta rubryka Value(s) oraz odwrócone pytanie „less than”) i nie jest źródłem dla tego kroku.',
      answers: [
        { id: 'minus-ponad-0-5', label: 'Spadek na kablu masowym (minus → blok silnika) przekracza 0,5 V', next: 'r_kabel_minus' },
        {
          id: 'plus-ponad-0-5',
          label: 'Masa ≤ 0,5 V, ale spadek na kablu plusowym CKT 1 (plus → zacisk B) przekracza 0,5 V',
          next: 'r_kabel_plus',
          excludes: ['zbyt duży spadek napięcia (> 0,5 V) na kablu masowym'],
        },
        {
          id: 'oba-ok',
          label: 'Oba spadki mieszczą się w 0,5 V (≤ 0,5 V)',
          next: 'r_rozrusznik_wolno',
          excludes: ['zbyt duży spadek napięcia (> 0,5 V) na kablu masowym', 'zbyt duży spadek napięcia (> 0,5 V) na kablu plusowym CKT 1'],
        },
        NO_SELF,
      ],
    },

    s3k: {
      id: 's3k',
      kind: 'check',
      level: WS,
      title: 'Tylko klikanie cewki: diagnostyka obwodu wysokoprądowego',
      text: 'Dla samego klikania cewki bez obrotu wału źródło prowadzi przez wykluczenie innej blokady silnika oraz pomiary akumulatora, zacisku B i masy (w tabeli brak liczb progowych). Co ustalił warsztat?',
      sources: SRC_SOL_CLICKS,
      parts: [],
      safety: CRANKING_SAFETY,
      stop: CRANKING_STOP,
      details:
        'UWAGA DO KOPII ŹRÓDŁA (Starter Solenoid Clicks, Engine Does Not Crank): kolumna Value(s) jest pusta we wszystkich krokach, kroki 2/4/8 wpisują „RH Battery” (układ dwóch akumulatorów diesla), krok 4 odwraca kierunek pytania („less than the value”), krok 7 ma literówkę „Stater Motor”, a krok 10 odsyła do procedury 28-MT (właściwy typ rozrusznika zależy od wersji silnika i wymaga potwierdzenia w Electrical Specifications). Z tego powodu nie przenoszono tu progów 9,5 V ani 0,5 V z innej tabeli.',
      answers: [
        { id: 'blokada-silnika', label: 'Jest inny objaw lub blokada silnika wpływająca na rozruch (krok 1)', next: 'r_klika_silnik' },
        {
          id: 'sprawdzono-zasilanie',
          label: 'Brak blokady — problem wskazuje akumulator albo zasilanie B (kroki 2–3, 6, 8, 11)',
          next: 'r_klika_zasilanie',
        },
        {
          id: 'masa-lub-rozrusznik',
          label: 'Brak blokady — zasilanie B i akumulator OK, wskazanie na masę lub rozrusznik (kroki 4–5, 7, 9–10)',
          next: 'r_klika_rozrusznik',
        },
        NO_SELF,
      ],
    },

    s5: {
      id: 's5',
      kind: 'check',
      level: 'z narzędziami',
      title: 'Brak klikania i cisza: próba wyłącznika P/N (A/T) lub sprzęgła (M/T)',
      text: 'Gdy rozrusznik całkowicie milczy, próba na postoju przy zaciągniętych hamulcach (bez gazu) sprawdza pracę w innych pozycjach dźwigni (A/T poza P i N) albo przy wciśniętym do połowy sprzęgle (M/T). Co następuje?',
      requires: [REQ_SKRZYNIA],
      sources: SRC_PN_ANNUAL,
      parts: [],
      safety: PN_SAFETY,
      stop: PN_STOP,
      details:
        'Procedura Park/Neutral, Starter Switch Check: dla A/T rozrusznik powinien kręcić wyłącznie w P lub N; dla M/T na luzie wyłącznie przy pedale sprzęgła wciśniętym całkowicie do podłogi.',
      answers: [
        {
          id: 'cisza-wszedzie',
          label: 'W P/N lub przy pełnym sprzęgle jest cisza i w innych położeniach również milczy',
          next: 's6',
        },
        {
          id: 'dziala-poza',
          label: 'W P/N lub przy pełnym sprzęgle jest cisza, ale rozrusznik działa w innej pozycji dźwigni lub bez pełnego sprzęgła',
          next: 'r_pn_switch',
        },
        NO_SELF,
      ],
    },

    s6: {
      id: 's6',
      kind: 'check',
      level: WS,
      title: 'Brak klikania: napięcie na zacisku S rozrusznika (CKT 6 PPL)',
      text: 'Gdy wszędzie jest cisza, pierwszy krok tabeli dla braku klikania sprawdza przy pozycji START napięcie na zacisku S cewki rozrusznika (CKT 6 PPL) względem masy silnika. Czy jest równe napięciu akumulatora?',
      sources: SRC_SOL_NO_CLICK,
      parts: [],
      safety: RELAY_SAFETY,
      stop: RELAY_STOP,
      details:
        'Krok 1 tabeli Starter Solenoid Does Not Click. Przy pełnym napięciu (krok 13) kopia podręcznika odsyła do inspekcji rozrusznika 28-MT — właściwy typ rozrusznika zależy od wersji silnika i wymaga potwierdzenia w Electrical Specifications przed dalszą procedurą. Przy braku napięcia warsztat przechodzi do gniazda przekaźnika rozrusznika.',
      answers: [
        { id: 'jest-napiecie', label: 'Tak — na zacisku S (CKT 6 PPL) jest napięcie równe akumulatorowi', next: 'r_solenoid_zacisk_s' },
        {
          id: 'brak-napiecia',
          label: 'Nie — brak napięcia akumulatora na zacisku S (CKT 6 PPL)',
          next: 's7',
          excludes: ['brak sterowania na styku S cewki rozrusznika nie wynika z samego uzwojenia przy dochodzącym zasilaniu'],
        },
        NO_SELF,
      ],
    },

    s7: {
      id: 's7',
      kind: 'check',
      level: WS,
      title: 'Brak napięcia na zacisku S: gałęzie przekaźnika, P/N lub stacyjki',
      text: 'Gdy na zacisku S (CKT 6 PPL) brakuje napięcia, warsztat sprawdza kolejno gniazdo przekaźnika rozrusznika (30, 87, 85, 86), obwód P/N lub sprzęgła oraz stacyjkę C266. Który obszar wskazał pomiar?',
      sources: SRC_SOL_NO_CLICK,
      parts: [],
      safety: RELAY_SAFETY,
      stop: RELAY_STOP,
      details:
        'ROZBIEŻNOŚCI W KOPII Starter Solenoid Does Not Click (kroki 2–24 vs schemat Electrical Schematics i Circuit Description): (1) krok 14 nazywa przewód z IGN A Fuse 6 (40 A) do styku 30 przekaźnika jako CKT 244 (RED), gdy schemat, Circuit Description i krok 24 podają CKT 242 (3 RED); (2) krok 21 dla A/T między wyłącznikiem TR (C1 G) a przekaźnikiem (86) podaje CKT 5 (YEL), gdy krok 10, schemat i Circuit Description wskazują CKT 1035 (PPL/WHT) — CKT 5 (YEL) biegnie ze stacyjki C266 D1 do CRANK Fuse 8 (10 A); (3) krok 19 dla M/T skraca kolor CKT 1035 do PPL zamiast PPL/WHT.',
      answers: [
        {
          id: 'przekaznik-lub-styk30',
          label: 'Gniazdo przekaźnika 30/87/85/86: zasilanie IGN A 6, przerwa CKT 6 lub CKT 150 (G105) albo przekaźnik (kroki 2–5, 14–17)',
          next: 'r_przekaznik_obwod',
        },
        {
          id: 'obwod-bezpieczenstwa',
          label: 'Brak napięcia sterującego z wyłącznika P/N lub sprzęgła na styk 86 (kroki 6–10, 18–21)',
          next: 'r_obwod_pn_cpp',
        },
        {
          id: 'stacyjka-i-crank',
          label: 'Brak napięcia przy stacyjce C266 (D5 / D1) lub za bezpiecznikiem CRANK Fuse 8 (kroki 11–12, 22–24)',
          next: 'r_stacyjka',
        },
        NO_SELF,
      ],
    },

    r_akumulator_hydrometr: result(
      'r_akumulator_hydrometr',
      'Obsługa lub wymiana akumulatora (żółte oczko hydrometru)',
      'Krok 1 System Check - Starting kieruje przy braku zielonego oczka do procedury Battery Hydrometer Displays Yellow Dot: lekkie opukanie uchwytem śrubokręta dla usunięcia pęcherzyków powietrza, a jeśli oczko pozostaje żółte (lub po sprawdzeniu ładowania nadal nie wraca zielone/ciemne), procedura wskazuje wymianę akumulatora.',
      ['próby rozruchu i pobór rozrusznika', 'test obciążeniowy po obsłudze akumulatora', 'Charging System Check (po ewentualnej wymianie)'],
      'nieprawidłowy-wynik-testu',
      [...SRC_SYS_CHECK, ...SRC_YELLOW_DOT],
    ),

    r_ciemne_oczko: result(
      'r_ciemne_oczko',
      'Akumulator rozładowany przed próbą rozruchu — naładuj i sprawdź obciążeniowo',
      'Według Battery Check (krok 3) i Battery Load Test ciemne oczko hydrometru (brak zielonej kropki) oznacza konieczność naładowania i sprawdzenia akumulatora w ramach procedur Battery Not Operating Properly oraz Charging System Check przed dalszą diagnozą rozrusznika.',
      ['test obciążeniowy po naładowaniu', 'Charging System Check', 'układ rozruchowy przy sprawnym zasilaniu'],
      'konieczny-kolejny-test',
      [...SRC_BAT_CHECK, ...SRC_BAT_LOAD],
    ),

    r_klemy: result(
      'r_klemy',
      'Poluzowane lub utlenione klemy akumulatora (do oczyszczenia i dokręcenia)',
      'Krok 2 System Check - Starting oraz Battery Terminal Check wymagają oczyszczenia styków, sprawdzenia śrub, gniazd i podkładek oraz prawidłowego dokręcenia według Fastener Tightening Specifications przed dalszą diagnozą rozruchu.',
      ['ponowna próba w kroku 3 System Check - Starting po poprawie styku klem', 'spadki napięcia na kablach pod obciążeniem'],
      'nieprawidłowy-wynik-testu',
      [...SRC_SYS_CHECK, ...SRC_BAT_TERM],
    ),

    r_halas: result(
      'r_halas',
      'Hałas rozrusznika podczas lub po rozruchu — osobna diagnoza hałasu',
      'Dla wycia, pisku albo łomotu z okolic rozrusznika krok 3 System Check - Starting odsyła do procedury Starter Motor Noise Diagnosis (kroki 1–10: ocena luzu między zębnikiem a wieńcem, sprzęgła jednokierunkowego oraz wyważenia wirnika).',
      ['kroki 1–10 Starter Motor Noise Diagnosis', 'inspekcja mechaniczna zębnika i wieńca koła zamachowego'],
      'konieczny-kolejny-test',
      [...SRC_SYS_CHECK, ...SRC_NOISE],
      'W krokach 8 i 10 tabeli Starter Motor Noise Diagnosis występuje odsyłacz do procedury 28-MT; właściwy typ rozrusznika zależy od wersji silnika i należy go potwierdzić w Electrical Specifications.',
    ),

    r_akumulator_wymiana: result(
      'r_akumulator_wymiana',
      'Do sprawdzenia/wymiany akumulator po nieudanym teście obciążeniowym',
      'Według kroku 7 tabeli Engine Cranks/Cranks Slowly, But Does Not Start niezaliczenie testu obciążeniowego przy napięciu ≤ 9,5 V po 15 s wskazuje na wymianę akumulatora i ponowną weryfikację w System Check - Starting (przy nawrocie objawu tabela kieruje dalej do kroku 8 — kabla plusowego).',
      ['Charging System Check po naprawie', 'kabel plusowy CKT 1 (krok 8 w razie nawrotu)'],
      'nieprawidłowy-wynik-testu',
      [...SRC_CC_SLOW, ...SRC_BAT_LOAD],
    ),

    r_rozrusznik_po_tescie: result(
      'r_rozrusznik_po_tescie',
      'Do weryfikacji w warsztacie: rozrusznik (akumulator OK w teście obciążeniowym)',
      'Według kroku 6 tabeli Engine Cranks/Cranks Slowly, But Does Not Start sprawny test obciążeniowy po spadku ≤ 9,5 V kieruje do naprawy lub wymiany rozrusznika, a przy nawrocie objawu — do kroku 7 (akumulator) i System Check - Starting.',
      ['ewentualna weryfikacja spadków kablowych w dalszym kroku', 'stan mechaniczny silnika (opory obrotu)'],
      'nieprawidłowy-wynik-testu',
      SRC_CC_SLOW,
    ),

    r_kabel_minus: result(
      'r_kabel_minus',
      'Nadmierny spadek napięcia na kablu masowym (> 0,5 V)',
      'Krok 4 tabeli Engine Cranks/Cranks Slowly wskazuje naprawę lub wymianę kabla masowego; procedura Battery Cable Testing zaleca najpierw rozłączenie i oczyszczenie styków, a w razie korozji lub przetarcia wymianę na przewód tej samej długości i przekroju. Po naprawie trzeba powtórzyć sprawdzenie kabla plusowego lub System Check - Starting.',
      ['spadek na kablu plusowym CKT 1 (krok 5 przy nawrocie objawu)', 'rozrusznik (krok 6 w razie utrzymywania się wolnego kręcenia)'],
      'nieprawidłowy-wynik-testu',
      [...SRC_CC_SLOW, ...SRC_BAT_CABLE],
    ),

    r_kabel_plus: result(
      'r_kabel_plus',
      'Nadmierny spadek napięcia na kablu plusowym CKT 1 (> 0,5 V)',
      'Krok 8 tabeli Engine Cranks/Cranks Slowly wskazuje wymianę lub oczyszczenie złączy kabla plusowego między akumulatorem a zaciskiem B rozrusznika (przy dokręcaniu Battery Cable Testing przypomina o uprzednim dokręceniu wewnętrznej nakrętki na trzpieniu elektromagnesu).',
      ['ponowna weryfikacja System Check - Starting po naprawie'],
      'nieprawidłowy-wynik-testu',
      [...SRC_CC_SLOW, ...SRC_BAT_CABLE],
    ),

    r_rozrusznik_wolno: result(
      'r_rozrusznik_wolno',
      'Do weryfikacji w warsztacie: rozrusznik (akumulator i oba kable w normie)',
      'Gdy po 15 s napięcie przekracza 9,5 V, a spadki na kablu masowym i plusowym mieszczą się w 0,5 V, krok 6 tabeli Engine Cranks/Cranks Slowly kieruje do weryfikacji, naprawy lub wymiany samego rozrusznika.',
      ['pobór prądu i stan mechaniczny rozrusznika (brak wiarygodnej tabeli No Load dla benzyny — typ i parametry należy potwierdzić w Electrical Specifications)', 'ewentualne opory mechaniczne silnika'],
      'konieczny-kolejny-test',
      SRC_CC_SLOW,
    ),

    r_klika_silnik: result(
      'r_klika_silnik',
      'Najpierw diagnoza wykrytej blokady lub problemu silnika',
      'Krok 1 tabeli Starter Solenoid Clicks, Engine Does Not Crank nakazuje wykluczyć lub usunąć inne usterki silnika mogące uniemożliwiać obrót wału zanim zacznie się diagnozę układu rozruchu.',
      ['układ rozruchowy po usunięciu usterki silnikowej'],
      'konieczny-kolejny-test',
      SRC_SOL_CLICKS,
    ),

    r_klika_zasilanie: result(
      'r_klika_zasilanie',
      'Do weryfikacji w warsztacie: akumulator lub obwód zasilania zacisku B (klikanie cewki)',
      'W tabeli Starter Solenoid Clicks (kroki 2–3, 6, 8, 11) przyczyną po stronie zasilania może być słaby akumulator w teście obciążeniowym albo przerwa/spadek na dodatnim przewodzie między akumulatorem a zaciskiem B. W samej tabeli brak wartości liczbowych.',
      ['przekrojowy pomiar napięcia i test obciążeniowy w warsztacie z progami z odrębnych procedur akumulatora/kabli'],
      'nieprawidłowy-wynik-testu',
      SRC_SOL_CLICKS,
    ),

    r_klika_rozrusznik: result(
      'r_klika_rozrusznik',
      'Do weryfikacji w warsztacie: masa obudowy, kabel masowy lub rozrusznik',
      'W tabeli Starter Solenoid Clicks (kroki 4–5, 7, 9–10) po potwierdzeniu zasilania na zacisku B i sprawnego akumulatora warsztat sprawdza przewód masowy, dodatkową masę obudowy rozrusznika (krok 9), czystość styków montażowych (krok 10) albo sam rozrusznik.',
      ['weryfikacja po oczyszczeniu powierzchni styku i sprawdzeniu rozrusznika po potwierdzeniu typu w Electrical Specifications (uwaga na literówkę „Stater” i odsyłacz 28-MT w źródle)'],
      'nieprawidłowy-wynik-testu',
      SRC_SOL_CLICKS,
    ),

    r_pn_switch: result(
      'r_pn_switch',
      'Do sprawdzenia w warsztacie: wyłącznik P/N lub sprzęgła',
      'Według Park/Neutral, Starter Switch Check jeśli w P/N (A/T) albo przy pełnym sprzęgle (M/T) jest cisza, a rozrusznik zaczyna działać w innej pozycji dźwigni lub bez pełnego wciśnięcia sprzęgła, wymagana jest naprawa układu wyłącznika rozruchu w warsztacie.',
      ['regulacja lub wymiana wyłącznika P/N (TR) albo CPP', 'dalszy obwód sterowania przekaźnikiem w razie nawrotu objawu'],
      'nieprawidłowy-wynik-testu',
      SRC_PN_ANNUAL,
    ),

    r_solenoid_zacisk_s: result(
      'r_solenoid_zacisk_s',
      'Do weryfikacji w warsztacie: rozrusznik i jego powierzchnie styku (napięcie na S jest OK)',
      'Krok 13 tabeli Starter Solenoid Does Not Click przy pełnym napięciu na zacisku S (CKT 6 PPL) wskazuje na oczyszczenie rozrusznika, jego powierzchni montażowych i śrub, a jeśli test nie przejdzie — naprawę lub wymianę rozrusznika oraz ponowny System Check - Starting.',
      ['kontrola rozrusznika po potwierdzeniu właściwego typu w Electrical Specifications (tabela podaje odsyłacz do procedury 28-MT)', 'stan wieńca koła zamachowego'],
      'nieprawidłowy-wynik-testu',
      SRC_SOL_NO_CLICK,
    ),

    r_przekaznik_obwod: result(
      'r_przekaznik_obwod',
      'Do naprawy w warsztacie: przekaźnik rozrusznika lub zasilanie / masa w gnieździe 30–87–85',
      'Kroki 14–17 tabeli Starter Solenoid Does Not Click obejmują przerwę zasilania styku 30 z bezpiecznika IGN A 40 A (na schemacie CKT 242 RED, nie CKT 244 z tekstu kroku 14), przerwę CKT 6 (PPL) do rozrusznika, masę CKT 150 (BLK) do G105 lub wymianę samego przekaźnika.',
      ['potwierdzenie ciągłości i numeru obwodu na schemacie 1999 przed naprawą wiązki', 'ponowny System Check - Starting'],
      'nieprawidłowy-wynik-testu',
      SRC_SOL_NO_CLICK,
    ),

    r_obwod_pn_cpp: result(
      'r_obwod_pn_cpp',
      'Do sprawdzenia w warsztacie: wyłącznik P/N (TR), sprzęgła (CPP) lub obwód do styku 86',
      'Kroki 18–21 tabeli Starter Solenoid Does Not Click wskazują regulację/wymianę wyłącznika CPP (M/T) albo TR (A/T) bądź przerwę na przewodzie do styku 86 przekaźnika (schemat i krok 10 wskazują CKT 1035 PPL/WHT, nie CKT 5 YEL z kroku 21).',
      ['weryfikacja ciągłości CKT 806 (PPL) i CKT 1035 (PPL/WHT) na schemacie 1999', 'ponowny System Check - Starting'],
      'nieprawidłowy-wynik-testu',
      SRC_SOL_NO_CLICK,
    ),

    r_stacyjka: result(
      'r_stacyjka',
      'Do sprawdzenia w warsztacie: stacyjka C266, bezpiecznik CRANK (10 A) lub wiązka przed wyłącznikiem P/N',
      'Kroki 22–24 tabeli Starter Solenoid Does Not Click obejmują zasilanie CKT 242 (RED) do złącza C266 D5, samą stacyjkę, wyjście CKT 5 (YEL) z C266 D1, bezpiecznik CRANK Fuse 8 (10 A) w tablicy IP oraz przewód CKT 806 (PPL) do wyłącznika P/N lub CPP.',
      ['pomiar napięcia po obu stronach bezpiecznika CRANK Fuse 8 i ciągłości wiązki w kolumnie', 'ponowny System Check - Starting'],
      'nieprawidłowy-wynik-testu',
      SRC_SOL_NO_CLICK,
    ),
  },
};
