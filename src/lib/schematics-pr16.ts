/**
 * Etap 16 — dane wyłącznie ze źródeł GM faktycznie otwartych w tej sesji:
 * SM 1996 C/K Book 1–2 oraz SM 1999 C/K Vol. 2 i Vol. 4.
 * Roczniki 1996 i 1999 są rozdzielone celowo. Dla 1995 i 1997–1998
 * amperażu NIE podajemy — brak fabrycznego manuala w zbiorze.
 */

export type FuseAmpRow = {
  box: 'Kabina' | 'Pod maską';
  pos: string;
  name: string;
  amps: string;
  note?: string;
};

export type FuseAmpSet = {
  year: 1996 | 1999;
  source: string;
  rows: FuseAmpRow[];
};

const cabin1996: FuseAmpRow[] = [
  ['1', 'STOP/HAZ', '20 A'], ['2', 'T CASE', '20 A'], ['3', 'CTSY', '20 A'],
  ['4', 'GAUGES', '10 A'], ['5', 'RR HVAC', '10 A', 'tylko Utility/Suburban'],
  ['6', 'CRUISE', '10 A'], ['7', 'AUX PWR', '25 A'], ['8', 'CRANK', '10 A', 'DERM'],
  ['9', 'PARK LPS', '20 A'], ['10', 'AIR BAG', '10 A'], ['11', 'WIPER', '25 A'],
  ['12', 'HTR-A/C', '25 A'], ['13', 'CIG LTR', '20 A'], ['14', 'ILLUM', '10 A'],
  ['15', 'DRL/FOG', '20 A'], ['16', 'TURN-B/U', '20 A'], ['17', 'RADIO', '10 A'],
  ['18', 'BRAKE', '10 A'], ['19', 'RADIO BATT', '10 A'], ['20', 'TRANS', '10 A'],
  ['21', '—', 'puste'], ['22', '—', 'puste'],
  ['23', 'RR WIPER', '25 A', 'tylko Utility/Suburban'], ['24', '4WD', '25 A'],
  ['A', 'PWR ACCY', 'wyłącznik 20 A'], ['B', 'PWR WDOS', 'wyłącznik 30 A'],
].map(([pos, name, amps, note]) => ({ box: 'Kabina' as const, pos, name, amps, note }));

const underhood1996: FuseAmpRow[] = [
  ['M1-N1', '(SPARE)', '—'], ['M2-N2', 'STOP', '30 A MAXI', 'tylko pickup'],
  ['M3-N3', 'A/C', '50 A MAXI', 'dmuchawa hi + tylna (Suburban)'],
  ['M4-N4', 'ABS', '60 A MAXI'], ['M5-N5', 'IGN B', '50 A MAXI'],
  ['M6-N6', 'IGN A', '40 A MAXI'], ['M7-N7', 'BATTERY', '50 A MAXI'],
  ['M8-N8', 'LIGHTING', '50 A MAXI'], ['L12-K11', 'A/C COMP', '10 A'],
  ['J12-H11', 'HORN', '20 A'], ['G12-F11', 'ECM B', '20 A'],
  ['J10-H9', 'AUX FAN', '30 A'], ['G10-F9', 'RR-DEFOG', '30 A'],
  ['L8-K7', 'ENG I', '20 A'], ['J8-H7', 'ECM I', '20 A'],
  ['G8-F7', 'IGN E', '10 A'], ['G6-F5', 'FUSE SOL', '20 A', 'tylko diesel'],
  ['G4-F3', 'GLOW PLUGS', '10 A'], ['R7-P7', 'STUD A', '30 A', 'AUX A'],
  ['R8-P8', 'STUD B', '30 A', 'camper/trailer'],
].map(([pos, name, amps, note]) => ({ box: 'Pod maską' as const, pos, name, amps, note }));

const cabin1999: FuseAmpRow[] = [
  ['1', 'STOP/HAZ', '20 A'], ['2', 'T CASE', '20 A'], ['3', 'CTSY', '20 A'],
  ['4', 'GAUGES', '10 A'], ['5', 'RR HVAC', '10 A', 'Suburban/Utility'],
  ['6', 'CRUISE', '10 A'], ['7', 'AUX PWR', '25 A'], ['8', 'CRANK', '10 A'],
  ['9', 'PARK LPS', '20 A'], ['10', 'AIR BAG', '10 A'], ['11', 'WIPER', '25 A'],
  ['12', 'HTR-A/C', '25 A'], ['13', 'CIG LTR', '20 A'], ['14', 'ILLUM', '10 A'],
  ['15', 'DRL/FOG', '20 A'], ['16', 'TURN-B/U', '20 A'], ['17', 'RADIO', '10 A'],
  ['18', 'BRAKE', '10 A'],
  ['19', 'RADIO BATT', 'NIEPEWNE', 'tabela 8-449: 15 A, schemat 8-351: 10 A — sprawdź pokrywę skrzynki'],
  ['20', 'TRANS', '10 A'], ['21', 'SECURITY/STRG', '10 A'],
  ['22', 'AUX', '20 A', 'Police: Spot Lamp; Luxury: AUX PWR Auto Headlamps'],
  ['23', 'RR WIPER', '25 A', 'Suburban/Utility'], ['24', '4WD', '20 A'],
  ['A', 'PWR ACCY', 'wyłącznik 20/30 A', '20 A Regular/Extended Cab, 30 A pozostałe (8-351/8-362); tabela 8-449 podaje tylko 30 A'],
  ['B', 'PWR WINDOWS', 'wyłącznik 30 A'],
].map(([pos, name, amps, note]) => ({ box: 'Kabina' as const, pos, name, amps, note }));

const underhood1999: FuseAmpRow[] = [
  ['M2-N2', 'STOP', '50 A MAXI', 'pickup/Luxury'], ['M3-N3', 'BLOWER', '50 A MAXI'],
  ['M4-N4', 'ABS', '60 A MAXI'], ['M5-N5', 'IGN B', '50 A MAXI'],
  ['M6-N6', 'IGN A', '40/50 A MAXI', '40 A benzyna / 50 A diesel (8-352); 8-350 podaje tylko 40 A'],
  ['M7-N7', 'BATTERY', '50 A MAXI'], ['M8-N8', 'LIGHTING', '50 A MAXI'],
  ['M1', 'SEATS', '40 A', 'z ZM9 lub Luxury (8-350); pozycja gniazda niepewna'],
  ['R7-P7', 'SEO (Stud A)', '30 A'], ['R8-P8', 'CAMP/TRAIL (Stud B)', '30 A'],
  ['L12-K11', 'A/C COMP', '10 A'], ['J12-H11', 'HORN', '20 A'],
  ['G12-F11', 'ECM-B', '20 A'], ['J10-H9', 'AUX FAN', '30 A'],
  ['G10-F9', 'RR DEFOG', '30 A'], ['L10-K9', 'HTD MIR', '10 A'],
  ['L8-K7', 'ENG-1', '20 A'], ['J8-H7', 'ECM-1', '20 A'],
  ['G8-F7', 'IGN-E', '10 A'], ['J6-H5', 'FRONT HEATED SEATS', '20 A'],
  ['L6-K5', 'REAR HEATED SEATS', '20 A', 'tylko Luxury'],
  ['MegaFuse', 'MegaFuse', '175 A', 'z ZM9 (8-350)'],
].map(([pos, name, amps, note]) => ({ box: 'Pod maską' as const, pos, name, amps, note }));

export const FUSE_AMP_SETS: FuseAmpSet[] = [
  {
    year: 1996,
    source: 'SM 1996 C/K Book 2, sekcja 8A Cell 11: kabina tabela 8A-11-1, pod maską tabela 8A-11-3 (rysunki 8A-11-0 i 8A-11-2)',
    rows: [...cabin1996, ...underhood1996],
  },
  {
    year: 1999,
    source: 'SM 1999 C/K Vol. 4: kabina tabela 8-449, pod maską schematy Power Distribution 8-350…8-361 i piny skrzynki 8-451/8-452',
    rows: [...cabin1999, ...underhood1999],
  },
];

export type RelayRow = {
  name: string;
  location: string;
  fuse: string;
  note?: string;
};

export const RELAY_SETS: { year: 1996 | 1999; source: string; rows: RelayRow[] }[] = [
  {
    year: 1996,
    source: 'SM 1996 Book 2: rysunek skrzynki 8A-11-2 (gniazda bez nazw), Fig. 9 (8A-201-4), lokalizatory 8A-10-4 i 8A-11-24…26, Convenience Center 8A-11-4',
    rows: [
      { name: 'Fuel Pump (pompa paliwa)', location: 'skrzynka pod maską; dokładne gniazdo: NIEPEWNE (SM96 nie opisuje gniazd nazwami)', fuse: 'ECM B 20 A (styk)' },
      { name: 'A/C Compressor Clutch (sprzęgło sprężarki)', location: 'skrzynka pod maską; gniazdo NIEPEWNE', fuse: 'A/C COMP 10 A (styk), IGN E 10 A (cewka)' },
      { name: 'Horn (klakson)', location: 'NIEPEWNE: Fig. 9 wskazuje skrzynkę pod maską, lokalizator 8A-11-26 mówi Convenience Center, ale rysunek 8A-11-4 go nie pokazuje', fuse: 'HORN 20 A' },
      { name: 'Brake Lamp (światła stop)', location: 'skrzynka pod maską; gniazdo NIEPEWNE', fuse: 'STOP 30 A MAXI (pickup)' },
      { name: 'Auxiliary Cooling Fan (wentylator pomocniczy)', location: 'lewy tył komory silnika (lokalizator)', fuse: 'AUX FAN 30 A (styk), IGN E 10 A (cewka)' },
      { name: 'Starter (rozrusznik)', location: 'skrzynka pod maską (8A-10-4); gniazdo NIEPEWNE', fuse: 'IGN A 40 A MAXI (obwód 242)' },
      { name: 'A.I.R. Secondary (pompa powietrza)', location: 'skrzynka pod maską (8A-11-24); gniazdo NIEPEWNE', fuse: 'NIEPEWNE z Cell 10/11' },
      { name: 'Fog Lamp RLY 1 / DRL RLY 2 / Flasher / Chime', location: 'Convenience Center, kabina (8A-11-4)', fuse: 'DRL/FOG 20 A; PARK LPS 20 A (cewka fog)' },
      { name: 'Door Lock / Power Amplifier', location: 'poza skrzynkami (lokalizator)', fuse: 'CIG LTR 20 A' },
      { name: 'Aux Battery (dodatkowy akumulator)', location: 'poza skrzynkami (lokalizator)', fuse: '4WD 25 A (cewka)' },
      { name: 'Glow Plug (świece żarowe, diesel)', location: 'poza skrzynkami (lokalizator)', fuse: 'ENG I 20 A' },
      { name: 'Blower high / rear (dmuchawa)', location: 'poza skrzynkami (lokalizator)', fuse: 'A/C 50 A MAXI' },
    ],
  },
  {
    year: 1999,
    source: 'SM 1999 Vol. 4: wnęki pinów skrzynki 8-451/8-452, schematy 8-350…8-361, lokalizator 8-402…8-413',
    rows: [
      { name: 'Fuel Pump (pompa paliwa)', location: 'skrzynka pod maską, wnęki B1/B2/B3, wyjście A3', fuse: 'ECM-B 20 A' },
      { name: 'Horn (klakson)', location: 'skrzynka pod maską, wnęki C3/D3, cewka C1, wyjście D1', fuse: 'HORN 20 A' },
      { name: 'A/C Compressor Clutch (sprzęgło sprężarki)', location: 'skrzynka pod maską, wnęka B4, cewka A4/B6, wyjście A6', fuse: 'A/C COMP 10 A; IGN-E 10 A (cewka)' },
      { name: 'Starter (rozrusznik)', location: 'skrzynka pod maską, wnęki A9/B9, wyjście B7', fuse: 'IGN A 40/50 A MAXI' },
      { name: 'Brake Lamp (światła stop)', location: 'skrzynka pod maską, wnęki E7, D7/D9 (pickup/Luxury)', fuse: 'STOP 50 A MAXI' },
      { name: 'A.I.R. Pump (pompa powietrza, 7.4)', location: 'skrzynka pod maską, wnęki C6/D6, cewka C4, wyjście D4', fuse: 'IGN-E 10 A' },
      { name: 'Auxiliary Cooling Fan (wentylator pomocniczy)', location: 'poza skrzynką, lewa strona komory (lokalizator 8-403)', fuse: 'AUX FAN 30 A (styk); A/C COMP 10 A (cewka, 8-355)' },
      { name: 'Heated Mirror (podgrzewane lusterka)', location: 'wspornik deski rozdzielczej (8-408)', fuse: 'HTD MIR 10 A' },
      { name: 'DRL / Fog Lamp (Luxury) / moduł kierunkowskazów', location: 'Convenience Center (8-405, piny G1/G3/H6–H9)', fuse: 'DRL/FOG 20 A; PARK LPS 20 A' },
      { name: 'Aux Battery (dodatkowy akumulator)', location: 'przy skrzynce, na błotniku (8-402, 8-376)', fuse: '4WD 20 A (cewka); bezpieczniki topikowe (styk)' },
    ],
  },
];

export type IgnitionSet = {
  engine: string;
  order: string;
  leftBank: string;
  rightBank: string;
  source: string;
  note: string;
};

export const IGNITION_SETS: IgnitionSet[] = [
  {
    engine: '4.3 V6 L35',
    order: '1-6-5-4-3-2',
    leftBank: '1 · 3 · 5',
    rightBank: '2 · 4 · 6',
    source: 'SM 1996 Book 1: tabela 6A3-32 i opis bloku 6A4B-7 (w SM 1999 sekcji 4.3 nie ma)',
    note: 'Płaska kopułka crab-cap, wieżyczki poziome. Przy TDC cylindra 1 (suw sprężania) palec przy odlewanym wskaźniku „6” podstawy rozdzielacza (SM 1996 6D4-7–6D4-8).',
  },
  {
    engine: '5.0 V8 L30 / 5.7 V8 L31',
    order: '1-8-4-3-6-5-7-2',
    leftBank: '1 · 3 · 5 · 7',
    rightBank: '2 · 4 · 6 · 8',
    source: 'SM 1999 Vol. 2: L30 s. 6-21, L31 s. 6-23; SM 1996 Book 1: 6A4-32, banki 6A4-24 i 6A4-5',
    note: 'Crab-cap: wieżyczki prostopadle do osi silnika; przy TDC cylindra 1 palec przy wskaźniku „8” (SM 1999 6-796–6-797). Przy wsuwaniu rozdzielacza palec obraca się zgodnie z ruchem wskazówek zegara o ok. 42° (SM 1999 6-794).',
  },
  {
    engine: '7.4 V8 L29',
    order: '1-8-4-3-6-5-7-2',
    leftBank: '1 · 3 · 5 · 7',
    rightBank: '2 · 4 · 6 · 8',
    source: 'SM 1999 Vol. 2 s. 6-440; SM 1996 Book 1: 6A5-28, banki 6A5-21',
    note: 'Crab-cap jak small-block; montaż rozdzielacza SM 1999 6-799–6-805, obrót palca przy wsuwaniu ok. 42° zgodnie z ruchem wskazówek zegara (6-802).',
  },
  {
    engine: '6.5 TD L56/L65 (diesel)',
    order: '1-8-7-2-6-5-4-3',
    leftBank: '1 · 3 · 5 · 7',
    rightBank: '2 · 4 · 6 · 8',
    source: 'SM 1999 Vol. 2: kolejność wtrysku s. 6-230, banki s. 6-367; SM 1996 sekcja 6A6',
    note: 'To kolejność wtrysku (tabela GM nazywa ją „Firing Order”). Diesel nie ma rozdzielacza ani kopułki.',
  },
];

export const IGNITION_NOTE =
  'Numeracja od przodu silnika do tyłu: cylindry nieparzyste to bank lewy (LH), parzyste — prawy (RH). Stojąc przed autem i patrząc na silnik, bank 1-3-5-7 jest po Twojej prawej ręce — manuale opisują to raz od strony auta, raz „widziane z przodu”, stąd pozorne lustro w opisach. Manuały SM 1996/SM 1999 NIE opisują wieżyczek kopułki crab-cap numerami cylindrów, a ścieżki wewnątrz kopułki się krzyżują — dlatego nie rysujemy mapy wieżyczek. Przewody podłączaj wg numerów na kopułce i oznacz je przed zdjęciem.';

export type BeltPulley = { id: string; label: string; x: number; y: number; r: number; smooth?: boolean };
export type BeltSet = {
  id: string;
  label: string;
  source: string;
  sequence: string[];
  pulleys: BeltPulley[];
  note: string;
};

/**
 * Pozycje względne z podpisanych rysunków SM 1996 sekcji 6B (Fig. 40–42),
 * bez skali i średnic — manuale ich nie podają. Schemat topologiczny,
 * nie przerysowanie geometrii 1:1. [gł] = gładka strona paska.
 */
export const BELT_SETS: BeltSet[] = [
  {
    id: 'small-ac',
    label: '4.3 / 5.0 / 5.7 z A/C',
    source: 'SM 1996 Book 1 Fig. 40, s. 6B-36; topologia zgodna z SM 1999 Vol. 2 s. 6-47 (rys. 43859)',
    sequence: ['wal', 'napinacz', 'alternator', 'rolka', 'ac', 'wspomaganie', 'pompa-wody'],
    pulleys: [
      { id: 'alternator', label: 'Alternator', x: 79, y: 80, r: 34 },
      { id: 'rolka', label: 'Rolka [gł]', x: 190, y: 92, r: 24, smooth: true },
      { id: 'ac', label: 'Sprężarka A/C', x: 292, y: 118, r: 40 },
      { id: 'napinacz', label: 'Napinacz [gł]', x: 89, y: 180, r: 26, smooth: true },
      { id: 'pompa-wody', label: 'Pompa wody [gł]', x: 192, y: 206, r: 46, smooth: true },
      { id: 'wspomaganie', label: 'Wspomaganie', x: 312, y: 276, r: 46 },
      { id: 'wal', label: 'Wał korbowy', x: 162, y: 343, r: 54 },
    ],
    note: 'Wariant ze sprężarką A/C.',
  },
  {
    id: 'small-noac',
    label: '4.3 / 5.0 / 5.7 bez A/C',
    source: 'SM 1996 Book 1 Fig. 40, s. 6B-36; SM 1999 Vol. 2 s. 6-47 (rys. 43858)',
    sequence: ['wal', 'napinacz', 'alternator', 'rolka', 'ac', 'wspomaganie', 'pompa-wody'],
    pulleys: [
      { id: 'alternator', label: 'Alternator', x: 82, y: 77, r: 34 },
      { id: 'rolka', label: 'Rolka [gł]', x: 190, y: 92, r: 24, smooth: true },
      { id: 'ac', label: 'Rolka (bez A/C)', x: 292, y: 118, r: 30 },
      { id: 'napinacz', label: 'Napinacz [gł]', x: 92, y: 179, r: 26, smooth: true },
      { id: 'pompa-wody', label: 'Pompa wody [gł]', x: 192, y: 206, r: 46, smooth: true },
      { id: 'wspomaganie', label: 'Wspomaganie', x: 312, y: 276, r: 46 },
      { id: 'wal', label: 'Wał korbowy', x: 162, y: 343, r: 54 },
    ],
    note: 'Jak wersja z A/C, w miejscu sprężarki druga rolka prowadząca.',
  },
  {
    id: 'bb',
    label: '7.4 L29 (bez K19)',
    source: 'SM 1996 Book 1 Fig. 41, s. 6B-37 (geometria 7.4); SM 1999 Vol. 2 s. 6-463 reużywa rysunku small-blocka, więc geometrii 1999 nie dowodzi',
    sequence: ['wal', 'napinacz', 'alternator', 'rolka', 'ac', 'wspomaganie', 'pompa-wody'],
    pulleys: [
      { id: 'ac', label: 'Sprężarka A/C / rolka', x: 238, y: 62, r: 40 },
      { id: 'rolka', label: 'Rolka [gł]', x: 156, y: 118, r: 24, smooth: true },
      { id: 'alternator', label: 'Alternator', x: 64, y: 150, r: 34 },
      { id: 'wspomaganie', label: 'Wspomaganie', x: 296, y: 188, r: 46 },
      { id: 'pompa-wody', label: 'Pompa wody [gł]', x: 196, y: 228, r: 46, smooth: true },
      { id: 'napinacz', label: 'Napinacz [gł]', x: 85, y: 235, r: 26, smooth: true },
      { id: 'wal', label: 'Wał korbowy', x: 188, y: 330, r: 54 },
    ],
    note: 'Kolejność identyczna jak small-block, inna tylko geometria; bez A/C w miejscu sprężarki rolka.',
  },
  {
    id: 'bb-k19',
    label: '7.4 z K19 (tylko 1996)',
    source: 'SM 1996 Book 1 Fig. 41, s. 6B-37; K19 = Air Injection Reactor (lista RPO SM 1996). SM 1999 wariantu K19 przy pasku nie pokazuje',
    sequence: ['wal', 'air', 'napinacz', 'alternator', 'rolka', 'ac', 'wspomaganie', 'pompa-wody'],
    pulleys: [
      { id: 'ac', label: 'Sprężarka A/C / rolka', x: 252, y: 58, r: 38 },
      { id: 'rolka', label: 'Rolka [gł]', x: 168, y: 110, r: 22, smooth: true },
      { id: 'alternator', label: 'Alternator', x: 82, y: 138, r: 32 },
      { id: 'wspomaganie', label: 'Wspomaganie', x: 304, y: 182, r: 44 },
      { id: 'pompa-wody', label: 'Pompa wody [gł]', x: 204, y: 220, r: 44, smooth: true },
      { id: 'napinacz', label: 'Napinacz [gł]', x: 66, y: 252, r: 24, smooth: true },
      { id: 'air', label: 'Pompa A.I.R.', x: 92, y: 322, r: 30 },
      { id: 'wal', label: 'Wał korbowy', x: 196, y: 330, r: 52 },
    ],
    note: 'Wariant z A/C; bez A/C znika mała rolka między alternatorem a miejscem sprężarki.',
  },
  {
    id: 'diesel-1',
    label: '6.5 TD, jeden alternator',
    source: 'SM 1996 Book 1 Fig. 42, s. 6B-38; SM 1999 Vol. 2 s. 6-253–6-254 (rys. 240478)',
    sequence: ['wal', 'podcisnienie', 'alternator', 'napinacz', 'ac', 'wspomaganie', 'pompa-wody'],
    pulleys: [
      { id: 'alternator', label: 'Alternator', x: 100, y: 96, r: 34 },
      { id: 'napinacz', label: 'Napinacz [gł]', x: 164, y: 85, r: 26, smooth: true },
      { id: 'ac', label: 'Sprężarka A/C / rolka', x: 256, y: 102, r: 40 },
      { id: 'podcisnienie', label: 'Pompa podciśnienia', x: 42, y: 184, r: 36 },
      { id: 'pompa-wody', label: 'Pompa wody [gł]', x: 189, y: 194, r: 46, smooth: true },
      { id: 'wspomaganie', label: 'Wspomaganie', x: 319, y: 289, r: 46 },
      { id: 'wal', label: 'Wał korbowy', x: 171, y: 342, r: 54 },
    ],
    note: 'Bez A/C w miejscu sprężarki rolka.',
  },
  {
    id: 'diesel-2',
    label: '6.5 TD, dwa alternatory',
    source: 'SM 1996 Book 1 Fig. 42, s. 6B-38; SM 1999 Vol. 2 s. 6-253–6-254 (rys. 279365). Wariantu „dwa alternatory bez A/C” rysunki nie pokazują',
    sequence: ['wal', 'podcisnienie', 'alternator', 'napinacz', 'ac', 'rolka', 'alternator2', 'wspomaganie', 'pompa-wody'],
    pulleys: [
      { id: 'alternator', label: 'Alternator 1', x: 98, y: 91, r: 32 },
      { id: 'napinacz', label: 'Napinacz [gł]', x: 157, y: 78, r: 24, smooth: true },
      { id: 'ac', label: 'Sprężarka A/C', x: 238, y: 96, r: 38 },
      { id: 'alternator2', label: 'Alternator 2', x: 332, y: 140, r: 32 },
      { id: 'rolka', label: 'Rolka [gł]', x: 312, y: 222, r: 22, smooth: true },
      { id: 'podcisnienie', label: 'Pompa podciśnienia', x: 40, y: 182, r: 34 },
      { id: 'pompa-wody', label: 'Pompa wody [gł]', x: 183, y: 195, r: 44, smooth: true },
      { id: 'wspomaganie', label: 'Wspomaganie', x: 313, y: 294, r: 44 },
      { id: 'wal', label: 'Wał korbowy', x: 171, y: 341, r: 52 },
    ],
    note: 'Wariant z A/C i dwoma alternatorami.',
  },
];

/**
 * Ścieżka paska po stycznych do obwodów kół (nie od środka do środka):
 * odcinek prosty między punktami styczności + łuk opasania na obwodzie
 * każdego koła. Koła rowkowane leżą wewnątrz pętli (łuk zgodnie z ruchem
 * wskazówek zegara na rysunku), koła [gł] na zewnątrz pętli — pasek opasa
 * je grzbietem, łuk w przeciwną stronę. Dzięki temu widać, którą stroną
 * (górą/dołem) pasek idzie po rolkach gładkich i pompie wody.
 */
/** Krótkie kody CAD na rysunku paska — pełne nazwy są w tabeli oznaczeń pod rysunkiem. */
export const BELT_PULLEY_CODES: Record<string, string> = {
  wal: 'CRK', alternator: 'ALT', alternator2: 'ALT2', ac: 'A/C',
  wspomaganie: 'PS', 'pompa-wody': 'WP', rolka: 'IDL', napinacz: 'TEN',
  air: 'AIR', podcisnienie: 'VAC',
};

export function beltPath(set: BeltSet): {
  d: string;
  sweeps: { id: string; deg: number }[];
  /** Groty kierunku biegu paska: środek odcinka prostego + kąt w stopniach. */
  arrows: { x: number; y: number; angle: number }[];
} {
  const byId = new Map(set.pulleys.map(p => [p.id, p]));
  const seq = set.sequence.map(id => byId.get(id)).filter((p): p is BeltPulley => Boolean(p));
  const sign = (p: BeltPulley) => (p.smooth ? -1 : 1);
  // Punkt styczności odcinka a→b na kole a (pa) i na kole b (pb):
  // normalna n spełnia n·(b−a) = s(a)·r(a) − s(b)·r(b), kierunek zgodny z sekwencją.
  const tangent = (a: BeltPulley, b: BeltPulley) => {
    const dx = b.x - a.x, dy = b.y - a.y, dist = Math.hypot(dx, dy);
    const ux = dx / dist, uy = dy / dist;
    const k = (sign(a) * a.r - sign(b) * b.r) / dist;
    const h = Math.sqrt(Math.max(0, 1 - k * k));
    for (const sgn of [1, -1]) {
      const nx = k * ux - sgn * h * uy, ny = k * uy + sgn * h * ux;
      if (-ny * dx + nx * dy > 0) {
        return {
          n: { x: nx, y: ny },
          pa: { x: a.x + sign(a) * a.r * nx, y: a.y + sign(a) * a.r * ny },
          pb: { x: b.x + sign(b) * b.r * nx, y: b.y + sign(b) * b.r * ny },
        };
      }
    }
    return { n: { x: ux, y: uy }, pa: { x: a.x, y: a.y }, pb: { x: b.x, y: b.y } };
  };
  const segs = seq.map((p, i) => tangent(p, seq[(i + 1) % seq.length]));
  const fmt = (v: number) => Math.round(v * 10) / 10;
  const sweeps: { id: string; deg: number }[] = [];
  let d = `M ${fmt(segs[0].pa.x)} ${fmt(segs[0].pa.y)}`;
  seq.forEach((p, i) => {
    const next = seq[(i + 1) % seq.length];
    const inc = segs[i], out = segs[(i + 1) % seq.length];
    d += ` L ${fmt(inc.pb.x)} ${fmt(inc.pb.y)}`;
    const s = sign(next);
    const a1 = Math.atan2(s * inc.n.y, s * inc.n.x);
    const a2 = Math.atan2(s * out.n.y, s * out.n.x);
    const turn = next.smooth
      ? -(((a1 - a2) % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI))
      : ((a2 - a1) % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI);
    sweeps.push({ id: next.id, deg: Math.round(Math.abs(turn) * 180 / Math.PI) });
    d += ` A ${next.r} ${next.r} 0 ${Math.abs(turn) > Math.PI ? 1 : 0} ${next.smooth ? 0 : 1} ${fmt(out.pa.x)} ${fmt(out.pa.y)}`;
  });
  // Groty na 3 najdłuższych odcinkach prostych, zgodnie z kolejnością
  // prowadzenia (wał korbowy obraca się zgodnie z ruchem wskazówek zegara
  // patrząc od przodu — SM 1999, procedury ustawiania wału, np. s. 6-207).
  const arrows = segs
    .map(s => ({
      x: Math.round(((s.pa.x + s.pb.x) / 2) * 10) / 10,
      y: Math.round(((s.pa.y + s.pb.y) / 2) * 10) / 10,
      angle: Math.round(Math.atan2(s.pb.y - s.pa.y, s.pb.x - s.pa.x) * 180 / Math.PI),
      len: Math.hypot(s.pb.x - s.pa.x, s.pb.y - s.pa.y),
    }))
    .sort((a, b) => b.len - a.len)
    .slice(0, 3)
    .map(({ x, y, angle }) => ({ x, y, angle }));
  return { d: `${d} Z`, sweeps, arrows };
}

export const BELT_NOTE =
  'Układ jak na rysunkach GM (alternator po lewej stronie schematu) — rysunki nie mają znacznika strony auta, więc nie twierdzimy, która to strona nadwozia. [gł] = pasek pracuje gładką stroną (koło na zewnątrz pętli), pozostałe koła stroną rowkowaną. Średnic kół i długości pasków manuale w tych sekcjach nie podają. Procedura SM 1999: napęd 3/8" na napinacz, obrót przeciwnie do ruchu wskazówek zegara, pasek najpierw na wszystkie koła oprócz napinacza, na końcu na napinacz, powolne zwolnienie i kontrola osadzenia (5.0/5.7 s. 6-47–6-48; 7.4 s. 6-463–6-464; 6.5 s. 6-253–6-255). SM 1996 (6B-35–6B-36): 1/2" breaker na śrubę osi rolki napinacza, nie pozwolić napinaczowi „strzelić” w pozycję swobodną. Zawsze porównaj z naklejką pod maską swojego auta.';
