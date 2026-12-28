import type { GuideGraphic, GuideNode, GuidePart, GuideTool, GuideValue } from './guide-tree';

/**
 * Przewodnik Diesel 6.5 GMT400 — drzewko decyzyjne.
 * Zakres: PMD/FSD i relokacja, lift pump i OPS, świece żarowe i sterownik,
 * DB2 (1992–1993) vs DS4 (1994+), chłodzenie (pakiet 1997+), wastegate,
 * kody DS4 i powietrze w paliwie.
 * Granica: ogólne chłodzenie opisuje /poradniki/chlodzenie, rozruch
 * i ładowanie /poradniki/rozruch-ladowanie — tu tylko specyfika 6.5.
 * Fakty: źródła otwarte w sesji budowy 25.12.2026 (DieselHub: PMD, świece,
 * wastegate; The Diesel Page: podwójne termostaty; materiały o lift pump/OPS
 * i kodach DS4 z tej samej sesji). Fora streszczone własnymi słowami.
 * Części: wyłącznie wyszukiwanie Amazon przez centralny helper affiliate (tag tylko dla rynku, dla którego go ustawiono),
 * bez ASIN i bez cen (nie zweryfikowano konkretnych produktów).
 */

export const DIESEL65_GRAPHICS: Record<string, GuideGraphic> = {
  'pmd-relokacja': {
    id: 'pmd-relokacja', src: '/diesel65-illustrations/pmd-relokacja.svg',
    alt: 'Schemat blueprint silnika 6.5 z góry: pompa DS4 w dolinie silnika, fabryczny PMD na boku pompy oraz przeniesiony PMD na radiatorze przy zderzaku z wiązką przedłużającą',
    plate: 'Plansza 1', view: 'PMD/FSD: fabryczne miejsce i relokacja',
    caption: 'Schemat poglądowy (ilustracja techniczna, nie zdjęcie). Fabrycznie PMD siedzi na pompie DS4 w gorącej dolinie silnika; relokacja na radiator w chłodne miejsce usuwa główną przyczynę awarii.',
    legend: ['Pompa DS4 w dolinie (V) silnika, PMD na jej boku', 'Ciepło po zgaszeniu (heat soak) gotuje moduł bez przepływu paliwa', 'Relokacja: radiator + wiązka przedłużająca, np. za zderzak', 'Rezystor kalibracyjny #1–#9 musi zostać przy nowym PMD'],
  },
  'uklad-paliwa': {
    id: 'uklad-paliwa', src: '/diesel65-illustrations/uklad-paliwa.svg',
    alt: 'Schemat blueprint drogi paliwa 6.5: zbiornik, elektryczna pompa lift pump na ramie, filtr paliwa, pompa wtryskowa DS4 i powrót do zbiornika, z manometrem na wejściu pompy',
    plate: 'Plansza 2', view: 'Droga paliwa: lift pump → filtr → DS4',
    caption: 'Schemat poglądowy (ilustracja techniczna, nie zdjęcie). Słaby lift pump albo OPS imituje awarię drogiej pompy wtryskowej — ciśnienie mierzysz na wejściu DS4, za filtrem.',
    legend: ['Lift pump elektryczny wewnątrz ramy po stronie kierowcy', 'Filtr paliwa (filter manager) na silniku', 'Manometr 0–15 psi na wejściu pompy wtryskowej', 'Powrót paliwa do zbiornika; przezroczysty wąż pokazuje powietrze'],
  },
  'swiece-zarowe': {
    id: 'swiece-zarowe', src: '/diesel65-illustrations/swiece-zarowe.svg',
    alt: 'Schemat blueprint głowicy 6.5 z ośmioma świecami żarowymi, sterownikiem świec i przewodami bezpiecznikowymi do każdej świecy',
    plate: 'Plansza 3', view: 'Świece żarowe i sterownik',
    caption: 'Schemat poglądowy (ilustracja techniczna, nie zdjęcie). Osiem świec, sterownik/przekaźnik jako jeden zespół i fusible linki w wiązce — zimny start zależy od nich i od prędkości kręcenia.',
    legend: ['Świeca: pomiar oporu 0,8–1,8 Ω bez wykręcania', 'Sterownik świec: pre-heat i post-heat, lampka wait-to-start', 'Każda świeca ma własny fusible link w wiązce', 'Nigdy eter/samostart przy świecach żarowych'],
  },
  'chlodzenie-dual': {
    id: 'chlodzenie-dual', src: '/diesel65-illustrations/chlodzenie-dual.svg',
    alt: 'Schemat blueprint chłodzenia 6.5: pompa wody o dużym wydatku, obudowa z dwoma termostatami, chłodnica i wentylator ze sprzęgłem wiskozowym',
    plate: 'Plansza 4', view: 'Chłodzenie 1997+: HO pompa i dwa termostaty',
    caption: 'Schemat poglądowy (ilustracja techniczna, nie zdjęcie). Od 1997 GM dał pompę 130 GPM i dwa termostaty; mocniejsza pompa z jednym termostatem grozi kawitacją i skokami ciśnienia.',
    legend: ['1992–1996: pompa 87 GPM + jeden termostat blokujący bypass', '1997+: pompa 130 GPM + dwa termostaty (pakiet, nie pojedyncze części)', 'Czysty pakiet chłodnic (stack) i sprawne sprzęgło wentylatora', 'Powyżej ok. 210 °F (99 °C) pod obciążeniem: stop i diagnoza'],
  },
};

export const DIESEL65_PARTS: GuidePart[] = [
  { id: 'pmd-czarny', name: 'PMD/FSD czarny (GM/ACDelco)', number: 'ACDelco 19209057', fitment: 'DS4 1994+; czarny i szary NIE są zamienne bez adaptera wiązki', search: 'ACDelco 19209057 PMD FSD 6.5 diesel', note: 'Numer z DieselHub (sesja 25.12.2026). Potwierdź kolor swojego modułu przed zakupem.' },
  { id: 'pmd-szary', name: 'PMD/FSD szary (Stanadyne)', number: 'Stanadyne 40736', fitment: 'DS4 1994+; wymaga adaptera do fabrycznej wiązki GM', search: 'Stanadyne 40736 PMD 6.5 diesel', note: 'Numer z DieselHub (sesja 25.12.2026). Szary moduł nie pasuje wprost do czarnej wiązki.' },
  { id: 'rezystor-pmd', name: 'Rezystor kalibracyjny PMD #1–#9', number: 'PMD calibration resistor', fitment: 'wartość jak w starym module; #5 to typowa średnia, #9 najwyższa', search: '6.5 diesel PMD calibration resistor number 5', note: 'Bez rezystora albo z inną wartością kalibracja paliwa się zmienia.' },
  { id: 'relokacja-pmd', name: 'Zestaw relokacji PMD: radiator + wiązka', number: 'PMD relocation kit heatsink', fitment: 'długość wiązki wg miejsca montażu (za zderzak potrzeba długiej)', search: '6.5 diesel PMD relocation kit heat sink extension harness', note: 'Radiator ma być prawdziwym radiatorem, nie blachą na kolektorze.' },
  { id: 'lift-pump', name: 'Pompa lift pump (transfer pump)', number: 'ACDelco EP309', fitment: 'elektryczna, na ramie; GM 25117340 dla 1994–1999 wg materiałów sesji', search: 'ACDelco EP309 6.5 diesel lift pump', note: 'NIEPEWNOŚĆ: dobór potwierdź po roczniku/VIN — najpierw pomiar ciśnienia i zasilania.' },
  { id: 'ops', name: 'Czujnik/włącznik ciśnienia oleju (OPS)', number: 'oil pressure switch 6.5 diesel', fitment: 'szczególnie przed 1996: zasila lift pump po zbudowaniu ciśnienia oleju', search: 'GM 6.5 diesel oil pressure switch lift pump', note: 'Wypalone styki OPS udają martwą pompę lift pump.' },
  { id: 'swiece-60g', name: 'Świece żarowe ACDelco 60G (komplet 8)', number: 'ACDelco 60G', fitment: 'GM 12563554; wymieniaj komplet, uważaj na podróbki bez logo na trzonie', search: 'ACDelco 60G glow plug 6.5 diesel', note: 'Numery z DieselHub (sesja 25.12.2026). Tanie zamienniki potrafią puchnąć w głowicy.' },
  { id: 'sterownik-swiec', name: 'Sterownik świec żarowych', number: 'ACDelco 212-366', fitment: '1994+; dla 1992–1993 ACDelco 212-367 wg DieselHub', search: 'ACDelco 212-366 glow plug controller 6.5 diesel', note: 'Sterownik i przekaźnik to jeden zespół, nie wymienia się osobno.' },
  { id: 'filtr-paliwa', name: 'Filtr paliwa 6.5 (filter manager)', number: 'fuel filter 6.5 diesel', fitment: 'wg rocznika; po wymianie odpowietrz układ niskiego ciśnienia', search: 'GM 6.5 diesel fuel filter', note: 'Zapchany filtr daje te same objawy co słaby lift pump.' },
  { id: 'solenoid-wastegate', name: 'Elektrozawór wastegate', number: 'ACDelco 214-637', fitment: '1994+ turbo; fabryczny ma zieloną kropkę (nie pomyl z EGR)', search: 'ACDelco 214-637 wastegate solenoid 6.5 diesel', note: 'Numer z DieselHub (sesja 25.12.2026). Najpierw pomiar podciśnienia.' },
  { id: 'termostat-195', name: 'Termostat 195 °F ACDelco', number: 'thermostat 195 6.5 diesel', fitment: 'jeden (do 1996) albo para (1997+); typ blokujący bypass wg rocznika', search: 'ACDelco 195 degree thermostat 6.5 diesel', note: 'NIEPEWNOŚĆ: dokładny numer zależy od obudowy — potwierdź po roczniku.' },
  { id: 'pompa-wody-ho', name: 'Pompa wody HO 130 GPM (pakiet 1997+)', number: 'high output water pump 6.5', fitment: 'tylko razem z obudową na dwa termostaty; mocowanie sprzęgła wg rocznika', search: '6.5 diesel high output water pump dual thermostat', note: 'Sama mocna pompa z jednym termostatem to błąd (kawitacja, skoki ciśnienia).' },
];

export const DIESEL65_TOOLS: GuideTool[] = [
  { name: 'Manometr paliwa 0–15 psi', search: 'fuel pressure gauge 0-15 psi diesel', note: 'Ciśnienie lift pump na wejściu pompy wtryskowej, za filtrem.' },
  { name: 'Multimetr cyfrowy', search: 'digital multimeter automotive', note: 'Opór świec, zasilanie PMD/lift pump, ciągłość fusible linków.' },
  { name: 'Cęgi prądowe DC', search: 'DC clamp meter automotive', note: 'Pobór świec w cyklu pre-heat bez rozpinania obwodu.' },
  { name: 'Wakuometr / pompka podciśnienia', search: 'vacuum gauge hand vacuum pump automotive', note: 'Test pompy podciśnienia, solenoidu i siłownika wastegate.' },
  { name: 'Przezroczysty wąż paliwowy (test)', search: 'clear fuel hose diesel test', note: 'Chwilowy odcinek na powrocie pokazuje bąble powietrza.' },
  { name: 'Skaner OBD1/OBD2 z danymi DS4', search: 'OBD scanner GM diesel live data', note: 'Kody i parametry pompy; pełny TDC offset learn wymaga Tech 2 lub odpowiednika.' },
  { name: 'Pojemnik i wężyk do testu wydajności', search: 'fuel pump volume test container hose', note: 'Test wydajności lift pump: ok. 0,24 l w 15 s wg procedury GM z materiałów sesji.' },
];

export const DIESEL65_VALUES: GuideValue[] = [
  { label: 'Pompa wtryskowa wg rocznika', value: '1992–1993 mechaniczna DB2; 1994+ elektroniczna DS4 z PMD', source: 'materiały o DB2/DS4 otwarte w sesji 25.12.2026' },
  { label: 'Rezystor kalibracyjny PMD', value: '#1–#9, #9 najwyższa kalibracja, #5 typowa średnia', source: 'DieselHub, PMD/FSD (sesja 25.12.2026)' },
  { label: 'Ciśnienie lift pump na wejściu pompy', value: 'NIEPEWNOŚĆ procedur: min. ok. 4 psi w pracy; starsza procedura 5,8–8,7 psi na wolnych; 1994+ test kręcenia min. 3 psi', source: 'materiały o lift pump/OPS otwarte w sesji; procedura zależy od rocznika — potwierdź w manualu' },
  { label: 'Wydajność lift pump', value: 'co najmniej ok. 0,24 l (1/2 pint) w 15 s', source: 'procedura GM przytoczona w materiałach sesji 25.12.2026' },
  { label: 'Sterowanie lift pump', value: 'przed 1996 głównie przez OPS po ciśnieniu oleju; 1996+ pompa pracuje też po włączeniu zapłonu', source: 'materiały o lift pump/OPS otwarte w sesji 25.12.2026' },
  { label: 'Opór świecy żarowej (zimna)', value: '0,8–1,8 Ω normalnie; nowa ACDelco ok. 0,8 Ω', source: 'DieselHub, świece żarowe (sesja 25.12.2026)' },
  { label: 'Pobór świec w pre-heat', value: 'ok. 40–50 A łącznie; ok. 6–10 A na świecę', source: 'DieselHub, test sterownika świec (sesja 25.12.2026)' },
  { label: 'Podciśnienie wastegate na wolnych', value: 'min. 15 inHg przy solenoidzie i siłowniku; dobra pompa 20–25 inHg', source: 'DieselHub, solenoid wastegate (sesja 25.12.2026)' },
  { label: 'Chłodzenie 1992–1996 vs 1997+', value: '87 GPM + 1 termostat → 130 GPM + 2 termostaty; przepływ przez blok/głowice +74%', source: 'The Diesel Page, podwójne termostaty (sesja 25.12.2026)' },
  { label: 'Temperatura płynu pod obciążeniem', value: 'orientacyjnie nie przekraczaj ok. 210 °F (99 °C) długotrwale; powyżej diagnozuj, nie jedź dalej', source: 'praktyka właścicieli 6.5 otwarta w sesji — to nie specyfikacja GM, NIEPEWNOŚĆ co do granicy' },
  { label: 'Kody DS4: P1216 / P1217', value: 'czas zamknięcia solenoidu paliwa za krótki (P1216, próg <0,75 ms) / za długi (P1217)', source: 'materiały o kodach DS4 otwarte w sesji 25.12.2026' },
  { label: 'Kody DS4: P0251 + P0370', value: 'często czujnik optyczny pompy — najpierw wyklucz powietrze w paliwie i zasilanie', source: 'materiały o kodach DS4 otwarte w sesji 25.12.2026' },
];

const SRC_PMD = 'DieselHub: PMD/FSD replacement & relocation (otwarte w sesji 25.12.2026)';
const SRC_GLOW = 'DieselHub: świece żarowe 6.5, testy i numery (otwarte w sesji 25.12.2026)';
const SRC_WG = 'DieselHub: solenoid wastegate i pomiar podciśnienia (otwarte w sesji 25.12.2026)';
const SRC_COOL = 'The Diesel Page: podwójne termostaty i pompa 130 GPM (otwarte w sesji 25.12.2026)';
const SRC_LIFT = 'Materiały o lift pump, OPS i procedurach ciśnienia otwarte w sesji 25.12.2026';
const SRC_DB = 'Materiały o DB2 (1992–1993) vs DS4 (1994+) otwarte w sesji 25.12.2026';
const SRC_CODES = 'Materiały o kodach DS4 (P0251/P0370/P1216/P1217) otwarte w sesji 25.12.2026';

export const DIESEL65_START = 'S';

export const DIESEL65_NODES: Record<string, GuideNode> = {
  S: {
    id: 'S', kind: 'start', title: 'Co robi Twój diesel 6.5?', short: 'Wybierz objaw — w 6.5 najpierw paliwo i PMD, droga pompa wtryskowa na końcu.',
    graphic: 'pmd-relokacja',
    sections: [
      { heading: 'Zasada tego przewodnika', body: [
        'GM 6.5 to V8 IDI (wtrysk do komory wstępnej) z pompą rotacyjną Stanadyne: mechaniczną DB2 w latach 1992–1993 i elektroniczną DS4 od 1994. Większość „awarii pompy” w DS4 to w rzeczywistości PMD/FSD, słaby lift pump, wypalony OPS, powietrze w paliwie albo świece. Kolejność diagnozy chroni portfel.',
        'Granica zakresu: ogólne chłodzenie, rozruch i ładowanie mają własne przewodniki. Tutaj jest specyfika 6.5: PMD, lift pump/OPS, świece, DB2 vs DS4, chłodzenie 1997+ i wastegate.',
      ] },
      { heading: 'Zanim zaczniesz', bullets: [
        'Ustal rocznik i pompę: DB2 nie ma PMD, DS4 ma. Bez tego diagnoza jest zgadywaniem (A8).',
        'Dwa dobre akumulatory i szybkie kręcenie to warunek zimnego startu; wolne kręcenie udaje awarię świec.',
        'Nigdy nie używaj eteru/samostartu przy świecach żarowych — grozi poważnym uszkodzeniem silnika.',
      ] },
    ],
    links: [
      { href: '/poradniki/chlodzenie', label: 'Przewodnik: chłodzenie' },
      { href: '/poradniki/rozruch-ladowanie', label: 'Przewodnik: rozruch i ładowanie' },
      { href: '/kody-obd', label: 'Kody OBD' },
      { href: '/diagnoza', label: 'Diagnoza objawów' },
    ],
    answers: [
      { label: 'Gaśnie na ciepło / nie odpala ciepły', next: 'A1' },
      { label: 'Ciężki zimny start, biały dym', next: 'A2' },
      { label: 'Szarpie pod obciążeniem / brak mocy', next: 'A3' },
      { label: 'Kręci i nie odpala wcale', next: 'A4' },
      { label: 'Przegrzewa się, zwłaszcza z przyczepą', next: 'A5' },
      { label: 'Czarny dym, słaby boost', next: 'A6' },
      { label: 'Mam kody P0251/P0370/P1216/P1217', next: 'A7' },
      { label: 'DB2 czy DS4? Który mam silnik?', next: 'A8' },
      { label: 'Jak działa 6.5 i co go zabija?', next: 'O1' },
    ],
    sources: [SRC_DB, SRC_PMD],
  },
  A1: {
    id: 'A1', kind: 'question', title: 'Gaśnie na ciepło, odpala po ostygnięciu', short: 'Klasyczny podpis umierającego PMD/FSD — ale potwierdź zasilanie paliwa.',
    graphic: 'pmd-relokacja',
    sections: [
      { heading: 'Czytaj objaw', bullets: [
        'Silnik gaśnie jak po przekręceniu kluczyka, ciepły nie chce odpalić, po 15–30 min stygnięcia odpala: PMD w gorącej dolinie silnika.',
        'Szarpie/„gryzie” (fish-biting) pod obciążeniem, a nie gaśnie czysto: częściej lift pump/OPS niż PMD (A3).',
        'DB2 (1992–1993) nie ma PMD — tam szukaj paliwa, powietrza i solenoidu gaszenia, nie elektroniki pompy.',
      ] },
    ],
    links: [{ href: '/kody-obd', label: 'Kody OBD' }],
    answers: [
      { label: 'PMD: test, wymiana i relokacja', next: 'C1' },
      { label: 'Najpierw ciśnienie lift pump', next: 'C2' },
      { label: 'Plan: PMD raz a dobrze', next: 'R1' },
    ],
    sources: [SRC_PMD],
  },
  A2: {
    id: 'A2', kind: 'question', title: 'Ciężki zimny start i biały dym', short: 'Biały dym przy kręceniu = paliwo bez spalania: świece, sterownik albo wolne kręcenie.',
    graphic: 'swiece-zarowe',
    sections: [
      { heading: 'Rozdziel objaw', bullets: [
        'Biały dym i długie kręcenie na zimno, ciepły odpala normalnie: świece żarowe / sterownik / fusible linki.',
        'Brak dymu przy kręceniu: silnik nie dostaje paliwa — idź do A4, nie do świec.',
        'Lampka wait-to-start nie świeci albo gaśnie od razu: sterownik, jego zasilanie albo czujnik temperatury.',
        'Kręci wolno: akumulatory, kable i rozrusznik najpierw (przewodnik rozruchu), świece potem.',
      ] },
    ],
    links: [{ href: '/poradniki/rozruch-ladowanie', label: 'Przewodnik: rozruch i ładowanie' }],
    answers: [
      { label: 'Pomiar świec: opór i pobór prądu', next: 'C4' },
      { label: 'Sterownik świec i fusible linki', next: 'C5' },
      { label: 'Plan: zimny start', next: 'R2' },
    ],
    sources: [SRC_GLOW],
  },
  A3: {
    id: 'A3', kind: 'question', title: 'Szarpie pod obciążeniem, brak mocy', short: 'Głód paliwa pod obciążeniem: lift pump, OPS, filtr albo powietrze — nie od razu PMD.',
    graphic: 'uklad-paliwa',
    sections: [
      { heading: 'Dlaczego najpierw zasilanie', body: ['Pompa DS4 potrzebuje pewnego niskiego ciśnienia na wejściu. Słaby lift pump, wypalone styki OPS, zapchany filtr albo nieszczelność ssąca powietrze dają szarpanie, utratę mocy i gaśnięcie pod obciążeniem. DieselHub wprost ostrzega: szarpanie pod obciążeniem zwykle wskazuje lift pump/OPS, a nie PMD.'] },
    ],
    answers: [
      { label: 'Pomiar ciśnienia i wydajności lift pump', next: 'C2' },
      { label: 'OPS i obwód zasilania pompy', next: 'C3' },
      { label: 'Powietrze w paliwie i filtr', next: 'C6' },
      { label: 'Plan: zasilanie paliwem', next: 'R3' },
    ],
    sources: [SRC_LIFT, SRC_PMD],
  },
  A4: {
    id: 'A4', kind: 'question', title: 'Kręci i nie odpala wcale', short: 'Dym czy brak dymu przy kręceniu dzieli diagnozę na pół.',
    sections: [
      { heading: 'Pierwsze rozwidlenie', bullets: [
        'Biały dym: paliwo dociera, brakuje ciepła/kompresji — świece (A2), prędkość kręcenia, ewentualnie kompresja (warsztat).',
        'Brak dymu: brak paliwa albo brak sterowania — lift pump/OPS, filtr, powietrze, PMD (DS4), solenoid gaszenia (DB2).',
        'Po wymianie filtra albo jeździe do pustego baku: najpierw odpowietrzenie układu niskiego ciśnienia (C6).',
        'Sprawdź bezpieczniki i zasilanie PMD (DS4) oraz masy, zanim kupisz pompę wtryskową.',
      ] },
    ],
    links: [{ href: '/poradniki/rozruch-ladowanie', label: 'Przewodnik: rozruch i ładowanie' }, { href: '/diagnoza', label: 'Diagnoza objawów' }],
    answers: [
      { label: 'Brak dymu: lift pump i OPS', next: 'C2' },
      { label: 'Powietrze w paliwie / odpowietrzanie', next: 'C6' },
      { label: 'PMD i jego zasilanie (DS4)', next: 'C1' },
      { label: 'Biały dym: świece żarowe', next: 'C4' },
    ],
    sources: [SRC_GLOW, SRC_LIFT, SRC_PMD],
  },
  A5: {
    id: 'A5', kind: 'question', title: 'Przegrzewa się, zwłaszcza z przyczepą', short: '6.5 nie lubi ciepła: pakiet chłodnic, sprzęgło wentylatora i rocznik układu chłodzenia.',
    graphic: 'chlodzenie-dual',
    sections: [
      { heading: 'Czytaj objaw', bullets: [
        'Temperatura rośnie tylko pod obciążeniem/przyczepą, na płasko jest OK: wydajność chłodzenia na granicy (brudny stack, słabe sprzęgło, stary układ przed 1997).',
        'Rośnie też bez obciążenia: termostat, pompa wody, wentylator, poziom płynu — ogólna diagnoza w przewodniku chłodzenia.',
        'Nie słychać ryku wentylatora, gdy jest gorąco: sprzęgło wiskozowe nie załącza.',
        'Powyżej ok. 210 °F (99 °C) długotrwale nie ciągnij dalej — głowice i uszczelki 6.5 płacą za przegrzanie. NIEPEWNOŚĆ: to praktyczna granica właścicieli, nie specyfikacja GM.',
      ] },
    ],
    links: [{ href: '/poradniki/chlodzenie', label: 'Przewodnik: chłodzenie' }],
    answers: [
      { label: 'Pakiet 1997+: HO pompa i dwa termostaty', next: 'C7' },
      { label: 'Plan: chłodzenie pod przyczepę', next: 'R4' },
    ],
    sources: [SRC_COOL],
  },
  A6: {
    id: 'A6', kind: 'question', title: 'Czarny dym i słaby boost', short: 'Wastegate 6.5 trzyma podciśnienie: bez niego klapka otwarta i turbo nie pompuje.',
    sections: [
      { heading: 'Mechanika objawu', body: ['W DS4-turbo siłownik wastegate nie ma sprężyny domykającej: klapkę trzyma zamkniętą podciśnienie z pompy przez elektrozawór sterowany przez PCM. Brak podciśnienia = wastegate otwarty pod przepływem spalin = brak boostu, czarny dym i słaba moc, często z kodem P0236.'] },
    ],
    links: [{ href: '/kody-obd', label: 'Kody OBD' }, { href: '/poradniki/egr', label: 'Przewodnik: EGR' }],
    answers: [
      { label: 'Test podciśnienia wastegate', next: 'C8' },
      { label: 'Plan: brak mocy i boostu', next: 'R5' },
      { label: 'A może głód paliwa?', next: 'C2' },
    ],
    sources: [SRC_WG],
  },
  A7: {
    id: 'A7', kind: 'question', title: 'Kody DS4: P0251, P0370, P1216, P1217', short: 'Kody pompy nie zawsze oznaczają pompę: powietrze i zasilanie potrafią je wywołać.',
    sections: [
      { heading: 'Co mówią kody', bullets: [
        'P1216/P1217: czas zamknięcia solenoidu paliwa za krótki/za długi — PMD, zasilanie, powietrze, sama pompa.',
        'P0251 + P0370 razem: często czujnik optyczny wewnątrz DS4; wymiana samego PMD zwykle nie pomaga.',
        'Powietrze w paliwie (niski poziom baku, ostre manewry, jazda do sucha) potrafi ustawić P0251/P0370/P1216 przejściowo — odpowietrz i przetestuj ponownie.',
        'Najpierw: ciśnienie lift pump, filtr, powietrze, zasilanie/masy PMD. Pompa na końcu.',
      ] },
    ],
    links: [{ href: '/kody-obd', label: 'Kody OBD' }],
    answers: [
      { label: 'Powietrze w paliwie i filtr', next: 'C6' },
      { label: 'Ciśnienie lift pump', next: 'C2' },
      { label: 'Czujnik optyczny i TDC offset: granica warsztatu', next: 'C10' },
      { label: 'Plan: kody DS4', next: 'R6' },
    ],
    sources: [SRC_CODES, SRC_LIFT],
  },
  A8: {
    id: 'A8', kind: 'question', title: 'DB2 czy DS4? Który mam silnik?', short: 'Rocznik i osprzęt pompy mówią wszystko; swap pompy to nie jest wymiana plug-and-play.',
    sections: [
      { heading: 'Rozpoznanie', bullets: [
        '1992–1993: mechaniczna DB2, linka gazu, brak PMD, brak elektronicznego sterowania dawką.',
        '1994+: elektroniczna DS4, PMD na boku pompy, czujnik optyczny, PCM steruje dawką i kątem.',
        'Wolnyossący L56 występował też później z DB2 w niektórych zastosowaniach — NIEPEWNOŚĆ: weryfikuj po pompie i VIN, nie tylko po roczniku.',
        'Po latach swapów rocznik nadwozia nie gwarantuje pompy; patrz na samą pompę i wiązkę.',
      ] },
    ],
    links: [{ href: '/narzedzia/rpo', label: 'Dekoder RPO' }, { href: '/poradniki/zamiennosc', label: 'Przewodnik: zamienność części' }],
    answers: [
      { label: 'DB2 vs DS4: porównanie i granice swapu', next: 'C9' },
      { label: 'Mam DS4 i gaśnie na ciepło', next: 'A1' },
      { label: 'Jak działa 6.5?', next: 'O1' },
    ],
    sources: [SRC_DB],
  },
  C1: {
    id: 'C1', kind: 'check', title: 'PMD/FSD: test, wymiana, relokacja', short: 'Bez PMD DS4 nie poda paliwa; ciepło w dolinie silnika jest jego głównym zabójcą.',
    graphic: 'pmd-relokacja',
    level: 'z narzędziami',
    sections: [
      { heading: 'Jak to działa', body: ['PMD wzmacnia sygnał PCM do solenoidu paliwa w pompie DS4. Fabrycznie siedzi na boku pompy w dolinie silnika i ma być chłodzony przepływem paliwa — po zgaszeniu gorącego silnika przepływ ustaje i moduł „gotuje się” w cieple. Cykle grzania/chłodzenia są powszechnie uznawane za główną przyczynę awarii.'] },
      { heading: 'Kroki', steps: [
        'Potwierdź objaw: gaśnie na ciepło / nie odpala ciepły, odpala po ostygnięciu. Szarpanie pod obciążeniem najpierw kieruj na lift pump/OPS (C2, C3).',
        'Sprawdź zasilanie i masę PMD oraz stan wtyczki; skorodowane styki imitują awarię modułu.',
        'Ustal kolor modułu: czarny GM i szary Stanadyne nie są zamienne bez adaptera wiązki.',
        'Nowy PMD montuj od razu na radiatorze w chłodnym miejscu (np. za zderzakiem) z wiązką przedłużającą; stary zostaw na pompie, jeśli nie chcesz zdejmować kolektora.',
        'Przenieś/zapewnij rezystor kalibracyjny #1–#9 o tej samej wartości; bez niego kalibracja dawki się zmienia.',
        'Po wymianie test: gorący restart po 20–30 min postoju i jazda pod obciążeniem.',
      ] },
    ],
    partIds: ['pmd-czarny', 'pmd-szary', 'rezystor-pmd', 'relokacja-pmd'],
    toolNames: ['Multimetr cyfrowy'],
    answers: [
      { label: 'Plan: PMD raz a dobrze', next: 'R1' },
      { label: 'Objaw bardziej jak głód paliwa', next: 'C2' },
    ],
    sources: [SRC_PMD],
  },
  C2: {
    id: 'C2', kind: 'check', title: 'Lift pump: ciśnienie i wydajność', short: 'Manometr 0–15 psi na wejściu pompy, za filtrem; sam przepływ bez ciśnienia nie wystarczy.',
    graphic: 'uklad-paliwa',
    level: 'z narzędziami',
    sections: [
      { heading: 'Pomiar', steps: [
        'Wepnij manometr na wejściu pompy wtryskowej (za filtrem), nie przed filtrem — mierzysz to, co widzi DS4/DB2.',
        'Silnik pracuje: orientacyjnie co najmniej ok. 4 psi; starsze procedury podają 5,8–8,7 psi na wolnych obrotach. NIEPEWNOŚĆ: próg zależy od rocznika i procedury — potwierdź w manualu swojego auta.',
        'Test wydajności: co najmniej ok. 0,24 l w 15 s do bezpiecznego pojemnika (procedura GM z materiałów sesji).',
        'Niskie ciśnienie: najpierw napięcie i masa na pompie pod obciążeniem oraz filtr paliwa, dopiero potem sama pompa. Dobra pompa na niskim napięciu też pokaże niskie ciśnienie.',
        'Po naprawie powtórz pomiar; bez tego nie wiesz, czy naprawiłeś przyczynę.',
      ] },
    ],
    partIds: ['lift-pump', 'filtr-paliwa'],
    toolNames: ['Manometr paliwa 0–15 psi', 'Multimetr cyfrowy', 'Pojemnik i wężyk do testu wydajności'],
    answers: [
      { label: 'Brak zasilania pompy: OPS i obwód', next: 'C3' },
      { label: 'Plan: zasilanie paliwem', next: 'R3' },
    ],
    sources: [SRC_LIFT],
  },
  C3: {
    id: 'C3', kind: 'check', title: 'OPS i obwód zasilania lift pump', short: 'Przed 1996 prąd pompy idzie przez styki OPS; wypalony OPS udaje martwą pompę.',
    level: 'z narzędziami',
    sections: [
      { heading: 'Jak to działa', bullets: [
        'Przed 1996 lift pump rusza głównie dopiero po zbudowaniu ciśnienia oleju, przez OPS niosący prąd pompy — styki się wypalają i napięcie na pompie siada.',
        'Od 1996 pompa pracuje też po włączeniu zapłonu (priming), co usuwa jedną zmienną diagnostyczną.',
        'Zdrowa pompa przy martwym OPS będzie cicha; pompa z napięciem, ale słabym ciśnieniem, to inna usterka (C2).',
      ] },
      { heading: 'Kroki', steps: [
        'Zmierz napięcie na wtyczce lift pump pod obciążeniem (pompa podłączona), w warunkach właściwych dla rocznika.',
        'Brak/niski napięcie: OPS, przekaźnik, bezpiecznik, wiązka i masa — w tej kolejności, nie pompa.',
        'Rozważ wiązkę z przekaźnikiem: OPS steruje tylko przekaźnikiem, pompa dostaje własny zabezpieczony plus. Zachowaj funkcję wyłączania przy braku ciśnienia oleju.',
        'Po naprawie pomiar ciśnienia na wejściu pompy wtryskowej (C2).',
      ] },
    ],
    partIds: ['ops', 'lift-pump'],
    toolNames: ['Multimetr cyfrowy', 'Manometr paliwa 0–15 psi'],
    answers: [
      { label: 'Plan: zasilanie paliwem', next: 'R3' },
      { label: 'Ciśnienie nadal niskie', next: 'C6' },
    ],
    sources: [SRC_LIFT],
  },
  C4: {
    id: 'C4', kind: 'check', title: 'Świece żarowe: pomiar bez wykręcania', short: 'Opór 0,8–1,8 Ω i pobór ok. 40–50 A w pre-heat mówią prawie wszystko.',
    graphic: 'swiece-zarowe',
    level: 'z narzędziami',
    sections: [
      { heading: 'Pomiar oporu', steps: [
        'Zimny silnik, zapłon wyłączony. Zdejmij konektor świecy i mierz między zaciskiem świecy a jej korpusem/dobrą masą silnika.',
        'Normalnie 0,8–1,8 Ω; nowa ACDelco ok. 0,8 Ω. Rozwarcie (OL) albo wysoki opór = świeca do wymiany.',
        'Wymieniaj komplet 8: sąsiednie świece są zwykle w podobnym wieku, a spuchnięte końcówki tanich zamienników potrafią utknąć lub odpaść do komory.',
        'Nowe świece: lekka warstwa smaru wysokotemperaturowego na gwint, dokręcaj „na wyczucie”, nie na siłę.',
      ] },
      { heading: 'Pomiar poboru', body: ['Cęgami DC na kablu minus akumulatora w cyklu pre-heat: ok. 40–50 A łącznie (ok. 6–10 A na świecę). Niski pobór przy dobrych świecach kieruje na sterownik, zasilanie i fusible linki (C5).'] },
    ],
    partIds: ['swiece-60g'],
    toolNames: ['Multimetr cyfrowy', 'Cęgi prądowe DC'],
    answers: [
      { label: 'Świece dobre, pobór niski: sterownik', next: 'C5' },
      { label: 'Plan: zimny start', next: 'R2' },
    ],
    sources: [SRC_GLOW],
  },
  C5: {
    id: 'C5', kind: 'check', title: 'Sterownik świec i fusible linki', short: 'Sterownik/przekaźnik to jeden zespół; wiązka świec jest w dużej części fusible linkiem.',
    level: 'z narzędziami',
    sections: [
      { heading: 'Objawy i test', bullets: [
        'Lampka wait-to-start nie działa, cykl za krótki, „klekotanie” przekaźnika: sterownik, zasilanie, masa albo świece.',
        'Pre-heat po włączeniu zapłonu, post-heat krótkimi impulsami 1–2 s po starcie na zimno — to normalne działanie, nie awaria.',
        'Sprawdź napięcie na głównym zacisku sterownika (gruby czerwony przewód) i napięcie wyjściowe w cyklu; wejście OK + brak wyjścia = sterownik.',
        'Oglądaj nadtopienia i korozję przy zaciskach sterownika oraz bezpiecznik obwodu.',
      ] },
      { heading: 'Fusible linki', body: ['Każda świeca ma w wiązce fusible link; mierz ciągłość od konektora świecy do sterownika. Uszkodzony odcinek wymieniaj na fusible link o tym samym przekroju i długości — zwykły przewód jako „naprawa na stałe” usuwa zabezpieczenie.'] },
    ],
    partIds: ['sterownik-swiec', 'swiece-60g'],
    toolNames: ['Multimetr cyfrowy', 'Cęgi prądowe DC'],
    answers: [
      { label: 'Plan: zimny start', next: 'R2' },
      { label: 'Pomiar samych świec', next: 'C4' },
    ],
    sources: [SRC_GLOW],
  },
  C6: {
    id: 'C6', kind: 'check', title: 'Powietrze w paliwie, filtr i odpowietrzanie', short: 'Nieszczelność po stronie ssącej wpuszcza powietrze bez kapania paliwa na zewnątrz.',
    graphic: 'uklad-paliwa',
    level: 'z narzędziami',
    sections: [
      { heading: 'Gdzie wchodzi powietrze', bullets: [
        'Uszczelka filtra / filter manager, czujnik wody w paliwie, zawór spustowy, przewody i złącza między bakiem a pompą.',
        'Objawy: długie kręcenie po postoju, start i gaśnięcie, nierówna praca, kody DS4 po jeździe na niskim poziomie baku.',
        'Sucha obudowa filtra nie dowodzi szczelności: po stronie ssącej powietrze wchodzi do środka.',
      ] },
      { heading: 'Test przezroczystym wężem', steps: [
        'Wstaw chwilowo przezroczysty odcinek na powrocie z pompy wtryskowej i obserwuj bąble na wolnych i wyższych obrotach.',
        'Stały strumień bąbli = nieszczelność do znalezienia; pojedyncze bąble po otwarciu układu mogą być resztką odpowietrzania.',
        'Po wymianie filtra odpowietrz układ niskiego ciśnienia procedurą dla rocznika; nie kręć rozrusznikiem w nieskończoność.',
        'Po naprawie: zimny start po nocy i ponowny odczyt kodów.',
      ] },
    ],
    partIds: ['filtr-paliwa'],
    toolNames: ['Przezroczysty wąż paliwowy (test)', 'Manometr paliwa 0–15 psi'],
    answers: [
      { label: 'Plan: zasilanie paliwem', next: 'R3' },
      { label: 'Kody DS4 mimo szczelnego układu', next: 'C10' },
    ],
    sources: [SRC_LIFT, SRC_CODES],
  },
  C7: {
    id: 'C7', kind: 'check', title: 'Chłodzenie 1997+: HO pompa i dwa termostaty', short: 'Pakiet GM działa jako całość; mieszanie części potrafi zaszkodzić.',
    graphic: 'chlodzenie-dual',
    level: 'warsztat',
    sections: [
      { heading: 'Co zmienił GM', body: ['Do końca 1996: pompa 87 GPM i jeden termostat blokujący bypass. Od 1997: pompa 130 GPM i dwa termostaty; przepływ przez blok i głowice wzrósł o 74%, przez chłodnicę o 9%. Celem było usunięcie gorących punktów i ograniczenie pękania głowic. Jeden termostat przepuszcza ok. 90 GPM, więc mocna pompa z jednym termostatem grozi kawitacją, skokami ciśnienia, wyciekami i luzowaniem zaślepek.'] },
      { heading: 'Kolejność przed zakupami', steps: [
        'Wyczyść pakiet chłodnic (stack) z zewnątrz: chłodnica, skraplacz klimatyzacji, chłodnice oleju — brud między nimi zabija przepływ powietrza.',
        'Potwierdź sprzęgło wentylatora: na gorąco ma być słychać wyraźny ryk wentylatora.',
        'Termostaty ACDelco 195 °F we właściwej obudowie; nie „lecz” przegrzania zimniejszym termostatem.',
        'Upgrade starszego auta rób jako pakiet: pompa HO + obudowa na dwa termostaty + właściwe sprzęgło/wentylator wg rocznika.',
        'Ogólne przyczyny przegrzania (poziom, korek, węże, uszczelka) sprawdź w przewodniku chłodzenia.',
      ] },
    ],
    partIds: ['pompa-wody-ho', 'termostat-195'],
    links: [{ href: '/poradniki/chlodzenie', label: 'Przewodnik: chłodzenie' }],
    answers: [
      { label: 'Plan: chłodzenie pod przyczepę', next: 'R4' },
    ],
    sources: [SRC_COOL],
  },
  C8: {
    id: 'C8', kind: 'check', title: 'Wastegate: test podciśnienia', short: '15 inHg na wolnych przy solenoidzie i siłowniku; dobra pompa daje 20–25 inHg.',
    level: 'z narzędziami',
    sections: [
      { heading: 'Pomiar krok po kroku', steps: [
        'Sprawdź, czy cięgno wastegate porusza się swobodnie; zablokowane cięgno to problem turbo, nie solenoidu.',
        'Wakuometr na przewodzie od pompy podciśnienia do solenoidu, silnik na wolnych: min. 15 inHg, dobra pompa zwykle 20–25 inHg.',
        'Wakuometr na przewodzie przy siłowniku wastegate: ta sama wartość na wolnych obrotach.',
        'Pompa OK, przy siłowniku za mało: solenoid wastegate albo pęknięty przewód. Pompa za słaba: pompa podciśnienia albo duża nieszczelność.',
        'Fabryczny solenoid wastegate ma zieloną kropkę; nie pomyl go z solenoidem EGR w autach z EGR.',
      ] },
    ],
    partIds: ['solenoid-wastegate'],
    toolNames: ['Wakuometr / pompka podciśnienia'],
    links: [{ href: '/poradniki/egr', label: 'Przewodnik: EGR' }, { href: '/kody-obd', label: 'Kody OBD' }],
    answers: [
      { label: 'Plan: brak mocy i boostu', next: 'R5' },
    ],
    sources: [SRC_WG],
  },
  C9: {
    id: 'C9', kind: 'check', title: 'DB2 vs DS4: porównanie i granice swapu', short: 'DB2 prostota i brak PMD; DS4 precyzja, diagnostyka i elektronika, która się starzeje.',
    sections: [
      { heading: 'Porównanie', bullets: [
        'DB2 (1992–1993): w pełni mechaniczna, linka gazu, brak PMD i czujnika optycznego; prosta i trwała, mniej precyzyjna.',
        'DS4 (1994+): elektroniczne sterowanie dawką i kątem, PMD, czujnik optyczny, kody diagnostyczne; lepsza kontrola, więcej punktów awarii.',
        'Obie zasilają mechaniczne wtryskiwacze „pop” do komór wstępnych; to nadal IDI, nie common rail.',
      ] },
      { heading: 'Swap pompy', body: ['Zamiana DS4 na DB2 (albo odwrotnie) to projekt: sterowanie gazem, wiązka, PCM, skrzynia automatyczna i diagnostyka muszą się zgadzać. NIEPEWNOŚĆ: zakres zależy od rocznika, skrzyni i osprzętu — nie traktuj tego jako wymiany plug-and-play i nie kupuj pompy bez planu całego układu. Dla większości aut tańsza jest naprawa DS4: PMD z relokacją, zasilanie paliwa i szczelność.'] },
    ],
    links: [{ href: '/poradniki/zamiennosc', label: 'Przewodnik: zamienność części' }, { href: '/narzedzia/rpo', label: 'Dekoder RPO' }],
    answers: [
      { label: 'Zostaję przy DS4: plan PMD', next: 'R1' },
      { label: 'Mity i bezpieczeństwo 6.5', next: 'O2' },
    ],
    sources: [SRC_DB, SRC_PMD],
  },
  C10: {
    id: 'C10', kind: 'check', title: 'Czujnik optyczny, kąt i TDC offset: granica warsztatu', short: 'P0251+P0370 po wykluczeniu powietrza zwykle oznacza wnętrze pompy DS4.',
    level: 'warsztat',
    sections: [
      { heading: 'Co możesz potwierdzić sam', bullets: [
        'Ciśnienie i wydajność lift pump, nowy filtr, brak bąbli na powrocie, zasilanie/masy PMD i wtyczki pompy.',
        'Kody po odpowietrzeniu i jeździe próbnej: przejściowe kody od powietrza nie powinny wracać przy pełnym baku i szczelnym układzie.',
        'Czy objaw zależy od temperatury (PMD) czy występuje zawsze (czujnik optyczny/pompa)?',
      ] },
      { heading: 'Czego nie zgaduj', body: ['Czujnik optyczny jest wewnątrz DS4 i nie jest osobno serwisowany w warunkach domowych. Wymiana pompy wymaga ustawienia kąta i procedury TDC offset learn skanerem klasy Tech 2. NIEPEWNOŚĆ: dokładna procedura i wartości zależą od rocznika — warsztat z doświadczeniem w DS4 i danymi na żywo, nie wymiana części na ślepo.'] },
    ],
    toolNames: ['Skaner OBD1/OBD2 z danymi DS4'],
    links: [{ href: '/kody-obd', label: 'Kody OBD' }, { href: '/poradniki/gdzie-kupic', label: 'Gdzie kupić części' }],
    answers: [
      { label: 'Plan: kody DS4', next: 'R6' },
    ],
    sources: [SRC_CODES],
  },
  R1: {
    id: 'R1', kind: 'solution', title: 'Plan: PMD raz a dobrze', short: 'Potwierdź objaw → kolor modułu → nowy PMD na radiatorze poza doliną → rezystor → gorący test.',
    graphic: 'pmd-relokacja',
    sections: [
      { heading: 'Kolejność', steps: [
        'Wyklucz głód paliwa: ciśnienie lift pump i OPS (C2, C3), zwłaszcza przy szarpaniu pod obciążeniem.',
        'Ustal kolor PMD (czarny/szary) i wartość rezystora kalibracyjnego.',
        'Montuj nowy PMD na prawdziwym radiatorze w chłodnym miejscu z wiązką przedłużającą; nie na kolektorze ssącym „bo blisko”.',
        'Zabezpiecz wiązkę przed ciepłem i przetarciem; wtyczki mają zatrzasnąć się pewnie.',
        'Test: gorący restart po postoju, jazda pod obciążeniem, odczyt kodów.',
        'Stary sprawny moduł albo drugi nowy woź jako zapas — PMD potrafi paść bez zapowiedzi.',
      ] },
    ],
    partIds: ['pmd-czarny', 'pmd-szary', 'rezystor-pmd', 'relokacja-pmd'],
    links: [{ href: '/kody-obd', label: 'Kody OBD' }, { href: '/poradniki/gdzie-kupic', label: 'Gdzie kupić części' }],
    answers: [{ label: 'Wróć do startu', next: 'S' }],
    sources: [SRC_PMD],
  },
  R2: {
    id: 'R2', kind: 'solution', title: 'Plan: zimny start', short: 'Kręcenie → lampka i pobór świec → opór świec → sterownik/fusible linki → komplet 60G.',
    graphic: 'swiece-zarowe',
    sections: [
      { heading: 'Kolejność', steps: [
        'Potwierdź szybkie kręcenie: dwa akumulatory, kable, masy, rozrusznik (przewodnik rozruchu).',
        'Obserwuj lampkę wait-to-start i zmierz pobór świec cęgami: ok. 40–50 A w pre-heat.',
        'Zmierz opór każdej świecy: 0,8–1,8 Ω; rozwarcie/wysoki opór = wymiana kompletu.',
        'Pobór niski przy dobrych świecach: zasilanie sterownika, wyjście sterownika, fusible linki wiązki.',
        'Wymieniaj na ACDelco 60G komplet 8; uważaj na podróbki bez logo na trzonie świecy.',
        'W mrozie poniżej 0 °C grzałka bloku na kilka godzin pomaga i ogranicza rozrzedzanie oleju paliwem; pamiętaj o napięciu grzałki (O3).',
        'Nigdy eter/samostart przy świecach żarowych.',
      ] },
    ],
    partIds: ['swiece-60g', 'sterownik-swiec'],
    links: [{ href: '/poradniki/rozruch-ladowanie', label: 'Przewodnik: rozruch i ładowanie' }],
    answers: [{ label: 'Wróć do startu', next: 'S' }],
    sources: [SRC_GLOW],
  },
  R3: {
    id: 'R3', kind: 'solution', title: 'Plan: zasilanie paliwem (lift pump, OPS, filtr, powietrze)', short: 'Ciśnienie na wejściu pompy → zasilanie elektryczne → filtr → szczelność → ponowny pomiar.',
    graphic: 'uklad-paliwa',
    sections: [
      { heading: 'Kolejność', steps: [
        'Manometr na wejściu pompy wtryskowej za filtrem + test wydajności ok. 0,24 l/15 s.',
        'Napięcie i masa lift pump pod obciążeniem; przed 1996 szczególnie OPS i jego styki.',
        'Filtr paliwa i uszczelnienia filter managera; odpowietrzenie po wymianie.',
        'Przezroczysty wąż na powrocie: bąble oznaczają nieszczelność do znalezienia, nie „taki urok”.',
        'Wymieniaj pompę dopiero, gdy zasilanie i filtr są pewne, a ciśnienie nadal niskie.',
        'Po naprawie powtórz pomiar ciśnienia i jazdę pod obciążeniem.',
      ] },
    ],
    partIds: ['lift-pump', 'ops', 'filtr-paliwa'],
    links: [{ href: '/poradniki/gdzie-kupic', label: 'Gdzie kupić części' }],
    answers: [{ label: 'Wróć do startu', next: 'S' }],
    sources: [SRC_LIFT],
  },
  R4: {
    id: 'R4', kind: 'solution', title: 'Plan: chłodzenie pod przyczepę', short: 'Czysty stack → sprzęgło wentylatora → termostaty → pakiet 1997+ jako całość → test z obciążeniem.',
    graphic: 'chlodzenie-dual',
    sections: [
      { heading: 'Kolejność', steps: [
        'Ogólne podstawy z przewodnika chłodzenia: poziom, korek, węże, wycieki, odpowietrzenie.',
        'Wyczyść pakiet chłodnic z zewnątrz i potwierdź ryk sprzęgła wentylatora na gorąco.',
        'Termostaty ACDelco 195 °F właściwe dla obudowy; nie obniżaj temperatury otwarcia jako „naprawy”.',
        'Auto przed 1997 pracujące ciężko: rozważ pakiet HO 130 GPM + dwa termostaty jako całość, nie pojedyncze części.',
        'Test z przyczepą i obserwacją temperatury; długotrwale powyżej ok. 210 °F (99 °C) zatrzymaj się i diagnozuj.',
        'Przy holowaniu rozważ dodatkowe wskaźniki (EGT/boost) — NIEPEWNOŚĆ granic: dobierz z warsztatem znającym 6.5, nie z forumowych rekordów.',
      ] },
    ],
    partIds: ['pompa-wody-ho', 'termostat-195'],
    links: [{ href: '/poradniki/chlodzenie', label: 'Przewodnik: chłodzenie' }],
    answers: [{ label: 'Wróć do startu', next: 'S' }],
    sources: [SRC_COOL],
  },
  R5: {
    id: 'R5', kind: 'solution', title: 'Plan: brak mocy i boostu', short: 'Paliwo najpierw, potem podciśnienie wastegate, na końcu turbo.',
    sections: [
      { heading: 'Kolejność', steps: [
        'Ciśnienie lift pump i filtr (C2): głód paliwa daje brak mocy bez dymu albo z szarpaniem.',
        'Czarny dym przy przyspieszaniu: podciśnienie wastegate (C8) — pompa, solenoid, przewody, siłownik, cięgno.',
        'Kody, zwłaszcza P0236, odczytaj przed wymianą części; solenoid z zieloną kropką nie jest solenoidem EGR.',
        'Turbo oceniaj na końcu: swobodny obrót, brak ocierania wirnika, luzy — przy wątpliwości warsztat.',
        'Po naprawie jazda próbna pod obciążeniem i ponowny odczyt kodów.',
      ] },
    ],
    partIds: ['solenoid-wastegate', 'lift-pump', 'filtr-paliwa'],
    links: [{ href: '/kody-obd', label: 'Kody OBD' }, { href: '/poradniki/egr', label: 'Przewodnik: EGR' }],
    answers: [{ label: 'Wróć do startu', next: 'S' }],
    sources: [SRC_WG, SRC_LIFT],
  },
  R6: {
    id: 'R6', kind: 'solution', title: 'Plan: kody DS4 bez kupowania pompy na ślepo', short: 'Powietrze i zasilanie → PMD → dopiero wnętrze pompy i TDC offset w warsztacie.',
    sections: [
      { heading: 'Kolejność', steps: [
        'Zapisz kody i warunki; nie kasuj ich przed diagnozą.',
        'Filtr, ciśnienie/wydajność lift pump, OPS, przezroczysty wąż na powrocie, odpowietrzenie.',
        'Zasilanie, masa i wtyczki PMD; objaw zależny od temperatury kieruje na PMD i relokację (R1).',
        'P0251+P0370 wracające przy szczelnym, dobrze zasilanym układzie: czujnik optyczny/pompa — warsztat DS4, dane na żywo, TDC offset learn po wymianie pompy.',
        'Po każdej naprawie jazda próbna w warunkach, które ustawiały kody, i ponowny odczyt.',
      ] },
    ],
    partIds: ['filtr-paliwa', 'lift-pump', 'pmd-czarny'],
    links: [{ href: '/kody-obd', label: 'Kody OBD' }, { href: '/poradniki/gdzie-kupic', label: 'Gdzie kupić części' }],
    answers: [{ label: 'Wróć do startu', next: 'S' }],
    sources: [SRC_CODES, SRC_LIFT, SRC_PMD],
  },
  O1: {
    id: 'O1', kind: 'info', title: 'Jak działa 6.5 i co go zabija', short: 'IDI, pompa rotacyjna i ciepło: PMD, głód paliwa, przegrzanie i zaniedbane świece.',
    sections: [
      { heading: 'Konstrukcja w skrócie', bullets: [
        'V8 diesel IDI: wtrysk do komory wstępnej, mechaniczne wtryskiwacze, pompa rotacyjna DB2 albo DS4.',
        'Turbo w większości GMT400; wastegate sterowane podciśnieniem (DS4) albo mechanicznie w starszych układach.',
        'Świece żarowe są kluczowe na zimno; kompresja sama przy wolnym kręceniu nie wystarczy.',
      ] },
      { heading: 'Cztery zabójcy', bullets: [
        'Ciepło na PMD w dolinie silnika (DS4) — relokacja rozwiązuje większość problemu.',
        'Głód paliwa: słaby lift pump/OPS/filtr obciąża pompę wtryskową i imituje jej awarię.',
        'Przegrzanie pod obciążeniem: głowice, uszczelki i blok nie wybaczają jazdy „do czerwonego”.',
        'Zaniedbane świece i wolne kręcenie zimą, czasem „leczone” eterem — to droga do uszkodzenia silnika.',
      ] },
    ],
    links: [{ href: '/poradniki/chlodzenie', label: 'Przewodnik: chłodzenie' }, { href: '/poradniki/tuning', label: 'Przewodnik: tuning' }],
    answers: [
      { label: 'DB2 vs DS4', next: 'C9' },
      { label: 'Mity i bezpieczeństwo', next: 'O2' },
      { label: 'Wróć do startu', next: 'S' },
    ],
    sources: [SRC_DB, SRC_PMD, SRC_COOL],
  },
  O2: {
    id: 'O2', kind: 'info', title: 'Mity i bezpieczeństwo 6.5', short: 'Eter, rezystor #9, czarny/szary PMD i „zimniejszy termostat” — cztery pułapki.',
    sections: [
      { heading: 'Mity', bullets: [
        '„Samostart pomoże na zimno”: nigdy przy świecach żarowych; niekontrolowane spalanie grozi poważnym uszkodzeniem.',
        '„Rezystor #9 to darmowa moc”: #9 to najwyższa kalibracja dawki, nie naprawa; zmieniaj świadomie, nie jako lekarstwo na gaśnięcie.',
        '„PMD to PMD”: czarny GM i szary Stanadyne nie są zamienne bez adaptera wiązki.',
        '„Zimniejszy termostat wyleczy przegrzanie”: maskuje objaw; wydajność chłodzenia i pakiet 1997+ leczą przyczynę.',
        '„Kody pompy = nowa pompa”: powietrze, filtr i lift pump potrafią ustawić kody DS4.',
      ] },
      { heading: 'Bezpieczeństwo', bullets: [
        'Paliwo pod ciśnieniem w przewodach wtryskowych: nie rozkręcaj na pracującym silniku; uraz od strumienia paliwa to nagły wypadek medyczny.',
        'Gorący płyn chłodniczy i wentylator: testy chłodzenia rób z dystansem i na zimnym układzie przy otwieraniu korka.',
        'Gaśnięcie na ciepło w ruchu to zagrożenie (wspomaganie kierownicy/hamulców): nie odkładaj diagnozy PMD/zasilania.',
      ] },
    ],
    answers: [
      { label: 'Eksploatacja w Polsce i co wozić', next: 'O3' },
      { label: 'Wróć do startu', next: 'S' },
    ],
    sources: [SRC_GLOW, SRC_PMD, SRC_COOL, SRC_CODES],
  },
  O3: {
    id: 'O3', kind: 'info', title: '6.5 w Polsce: eksploatacja i zestaw awaryjny', short: 'Zapasowy PMD, filtr, świece 60G i uwaga na napięcie grzałki bloku.',
    sections: [
      { heading: 'Co wozić', bullets: [
        'Zapasowy PMD z rezystorem (właściwy kolor) — wymiana przy relokacji trwa minuty, bez relokacji godziny.',
        'Filtr paliwa i podstawowe narzędzia do odpowietrzania układu niskiego ciśnienia.',
        'Bezpieczniki, multimetr, latarka; numery części zapisane w telefonie.',
      ] },
      { heading: 'Polska zima', bullets: [
        'Dwa sprawne akumulatory i czyste kable/masy przed zimą; wolne kręcenie zabija zimny start skuteczniej niż mróz.',
        'Grzałka bloku pomaga poniżej 0 °C, ale fabryczna jest zwykle na 110 V — NIEPEWNOŚĆ egzemplarza: potwierdź napięcie na tabliczce/wtyczce, nie podłączaj wprost do 230 V bez transformatora.',
        'Paliwo zimowe i sprawny filtr; woda w paliwie i zapchany filtr wracają jako „awaria pompy”.',
        'Części 6.5 w Polsce są niszowe: zamawiaj po numerach i roczniku, z wyprzedzeniem, nie na ostatnią chwilę.',
      ] },
    ],
    partIds: ['pmd-czarny', 'filtr-paliwa', 'swiece-60g'],
    links: [{ href: '/poradniki/gdzie-kupic', label: 'Gdzie kupić części' }, { href: '/poradniki/tips-tricks', label: 'Przewodnik: Tips & tricks' }],
    answers: [
      { label: 'Checklista niezawodności', next: 'O4' },
      { label: 'Wróć do startu', next: 'S' },
    ],
    sources: [SRC_PMD, SRC_GLOW],
  },
  O4: {
    id: 'O4', kind: 'info', title: 'Checklista niezawodności 6.5', short: 'PMD poza doliną, ciśnienie paliwa zmierzone, świece komplet, chłodzenie pod kontrolą.',
    sections: [
      { heading: 'Raz a dobrze', bullets: [
        'DS4: PMD przeniesiony na radiator w chłodne miejsce, rezystor właściwy, zapasowy moduł w aucie.',
        'Ciśnienie i wydajność lift pump zmierzone na wejściu pompy; OPS i zasilanie pewne (przed 1996 szczególnie).',
        'Filtr paliwa świeży, układ szczelny (brak bąbli na powrocie), odpowietrzanie opanowane.',
        'Świece ACDelco 60G komplet, sterownik i fusible linki sprawdzone przed zimą.',
        'Chłodzenie: czysty stack, sprzęgło wentylatora, termostaty 195 °F; ciężka praca = pakiet 1997+ jako całość.',
        'Wastegate: podciśnienie min. 15 inHg na wolnych, cięgno swobodne, brak P0236.',
        'Kody odczytane i zrozumiane; P0251+P0370 po wykluczeniu powietrza kieruj do warsztatu DS4.',
      ] },
    ],
    links: [{ href: '/diagnoza', label: 'Diagnoza objawów' }, { href: '/kody-obd', label: 'Kody OBD' }],
    answers: [{ label: 'Wróć do startu', next: 'S' }],
    sources: [SRC_PMD, SRC_LIFT, SRC_GLOW, SRC_COOL, SRC_WG],
  },
};
