import type { GuideGraphic, GuideNode, GuidePart, GuideTool, GuideValue } from './guide-tree';

/**
 * Przewodnik Zapłon — drzewko decyzyjne dla Vortec 5.7 L31 (1996–2000),
 * z naciskiem na rocznik 1999. Treść własnymi słowami na podstawie szkicu v2
 * i manuali GM; przy wartościach podano dokument i stronę.
 * Ceny świadomie nie są pokazywane (Amazon.de blokował weryfikację cen EUR).
 */

export const ZAPLON_GRAPHICS: Record<string, GuideGraphic> = {
  uklad: {
    id: 'uklad',
    src: '/obd-illustrations/zaplon.svg',
    alt: 'Ilustracja techniczna układu zapłonowego V8: rozdzielacz, przewody, świece, cewka i czujnik CKP',
    plate: 'L31 · UKŁAD ZAPŁONOWY',
    view: 'Widok 3/4',
    caption: 'Klasyczny układ z rozdzielaczem: PCM liczy kąt zapłonu, rozdzielacz tylko rozdziela iskrę.',
    legend: ['Rozdzielacz z kopułką i palcem', 'Przewody zapłonowe do świec', 'Cewka i moduł zapłonowy ICM', 'Czujnik wału CKP i koło sygnałowe'],
  },
  kopulka: {
    id: 'kopulka',
    src: '/zaplon-illustrations/kopulka-palec.svg',
    alt: 'Ilustracja techniczna płaskiej kopułki rozdzielacza Vortec z ośmioma wieżyczkami przewodów i palcem rozdzielacza',
    plate: 'KOPUŁKA „CRAB CAP” + PALEC',
    view: 'Widok 3/4 z góry',
    caption: 'Płaska kopułka Vortec z wieżyczkami po bokach — najczęstszy winowajca wypadania zapłonów.',
    legend: ['Wieżyczki przewodów cylindrów', 'Styk centralny od cewki', 'Palec (rotor) rozdzielacza', 'Śruby kopułki — jednorazowe'],
  },
  cewka: {
    id: 'cewka',
    src: '/zaplon-illustrations/cewka-icm.svg',
    alt: 'Ilustracja techniczna zewnętrznej cewki zapłonowej i modułu ICM na wsporniku z radiatorem',
    plate: 'CEWKA + MODUŁ ICM',
    view: 'Widok 3/4',
    caption: 'Cewka jest zewnętrzna, na wsporniku przy kolektorze; obok niej moduł ICM z radiatorem.',
    legend: ['Wieża cewki — przewód do kopułki', 'Złącze cewki (zasilanie i sygnał)', 'Moduł ICM na radiatorze', 'Złącze ICM (sygnał z PCM, masa G104)'],
  },
  czujniki: {
    id: 'czujniki',
    src: '/zaplon-illustrations/czujniki-ckp-cmp.svg',
    alt: 'Ilustracja techniczna czujnika położenia wału CKP przy kole sygnałowym i czujnika wałka CMP w rozdzielaczu',
    plate: 'CZUJNIKI CKP + CMP',
    view: 'Plansza techniczna',
    caption: 'CKP daje bazę zapłonu i wtrysku, CMP w rozdzielaczu mówi PCM, który cylinder ma suw pracy.',
    legend: ['Czujnik CKP przy kole sygnałowym wału', 'Wtyczka i wiązka CKP (ciepło kolektora)', 'Czujnik CMP w podstawie rozdzielacza', 'Koło zębate rozdzielacza — 13 zębów'],
  },
};

export const ZAPLON_PARTS: GuidePart[] = [
  {
    id: 'swieca-oe', name: 'Świeca zapłonowa OE', number: 'AC 41-932', fitment: 'Vortec 4.3 / 5.0 / 5.7 / 7.4, 1996–2000',
    note: 'Numer fabryczny z manuala GM. Przerwa 0,060 in (1,52 mm).',
    search: 'ACDelco 41-932 spark plug',
  },
  {
    id: 'swieca-platyna', name: 'Świeca podwójna platyna (zamiennik z forów)', number: 'ACDelco 41-962', fitment: 'Vortec 5.7 L31',
    note: 'Polecana na forach jako zamiennik; oryginał wg manuala to 41-932.',
    asin: 'B07JBWS1WG', search: 'ACDelco 41-962 spark plug',
  },
  {
    id: 'przewody', name: 'Komplet przewodów zapłonowych V8 (8 + przewód cewki)', number: 'ACDelco 9718Q', gmNumber: '88862381',
    fitment: 'V8 1996–2003, m.in. Suburban 1999 5.7',
    note: 'Uwaga: zestaw 9746MM jest do V6 4.3 — nie do V8.',
    asin: 'B000S2SRXC', search: 'ACDelco 9718Q spark plug wire set',
  },
  {
    id: 'kopulka-d329a', name: 'Kopułka rozdzielacza', number: 'ACDelco D329A', gmNumber: '10452459',
    fitment: 'Vortec 1996–2002 (dopasuj po rozdzielaczu)',
    note: 'Wymieniaj razem z palcem. Śruby kopułki są jednorazowe.',
    asin: 'B000BYD3RC', search: 'ACDelco D329A distributor cap',
  },
  {
    id: 'kopulka-d328a', name: 'Kopułka rozdzielacza (wariant)', number: 'ACDelco D328A', gmNumber: '10452458',
    fitment: 'Silverado/Tahoe 1997+ wg sprzedawców',
    note: 'D328A i D329A występują równolegle — dopasuj po roczniku i starym rozdzielaczu.',
    search: 'ACDelco D328A distributor cap',
  },
  {
    id: 'palec', name: 'Palec rozdzielacza (rotor)', number: 'ACDelco D465', gmNumber: '10452457',
    fitment: 'Vortec 1996–2000',
    asin: 'B000BYGD2O', search: 'ACDelco D465 distributor rotor',
  },
  {
    id: 'zestaw-kopulka-palec', name: 'Zestaw kopułka + palec', number: 'ACDelco D329A + D465',
    fitment: 'Vortec 1996–2000',
    asin: 'B01BGY73HQ', search: 'ACDelco distributor cap rotor kit Vortec',
  },
  {
    id: 'cewka', name: 'Cewka zapłonowa zewnętrzna', number: 'ACDelco D577', gmNumber: '10489421',
    fitment: 'Vortec 1996–1999, m.in. Suburban 5.7',
    note: 'Numer z katalogów części, nie z manuala GM.',
    search: 'ACDelco D577 ignition coil',
  },
  {
    id: 'icm', name: 'Moduł zapłonowy ICM', number: 'ACDelco D1943A', gmNumber: '19179578',
    fitment: 'Vortec 1996–1999, montaż na wsporniku przy cewce',
    note: 'Pod nowy moduł pasta termoprzewodząca. Numer z katalogów części.',
    search: 'ACDelco D1943A ignition control module',
  },
  {
    id: 'ckp', name: 'Czujnik położenia wału CKP', number: 'GM 12596851',
    fitment: 'K1500 1996–1999 5.7 (zastępuje 10456607, 10456532, 12562910)',
    note: 'Od 1998 po wymianie procedura CKP Variation Learn skanerem.',
    search: 'GM 12596851 crankshaft position sensor',
  },
  {
    id: 'cmp', name: 'Czujnik położenia wałka CMP', number: 'GM 10485432',
    fitment: 'K1500 1996–1999 5.0/5.7 (ACDelco 213-920)',
    search: 'GM 10485432 camshaft position sensor',
  },
  {
    id: 'pasta', name: 'Pasta termoprzewodząca pod ICM', number: 'pasta termiczna',
    fitment: 'pod moduł ICM',
    note: 'Bez pasty moduł przegrzewa się i pada szybciej.',
    search: 'thermal paste ignition module',
  },
  {
    id: 'smar-dielektryczny', name: 'Smar dielektryczny do kapturków', number: 'smar dielektryczny',
    fitment: 'kapturki przewodów zapłonowych',
    search: 'dielectric grease spark plug boots',
  },
];

export const ZAPLON_TOOLS: GuideTool[] = [
  { name: 'Tester iskry HEI / z regulowaną szczeliną', search: 'HEI spark tester adjustable', note: 'Do testów iskry TEST 1–4.' },
  { name: 'Skaner OBD-II (kody, cam retard, liczniki misfire)', search: 'OBD2 scanner live data', note: 'Cam retard odczytasz też aplikacją z adapterem Bluetooth.' },
  { name: 'Adapter Bluetooth OBD (DashCommand / CarGauge Pro)', search: 'Bluetooth OBD2 adapter', note: 'Tańsza alternatywa skanera do cam retard.' },
  { name: 'Miernik napięcia (multimetr)', search: 'digital multimeter automotive' },
  { name: 'Lampka testowa LED z przewodami', search: 'LED test light automotive', note: 'Do testów sygnału ICM/PCM (TEST 6–7).' },
  { name: 'Szczelinomierz drucikowy 0,060 in', search: 'wire spark plug gap gauge 0.060', note: 'Drucikowy, nie płaski.' },
  { name: 'Nasadka do świec 5/8 in z gumką', search: '5/8 spark plug socket' },
  { name: 'Klucz dynamometryczny (małe momenty)', search: 'torque wrench 1/4 inch Nm', note: 'Śruby kopułki i palca to tylko ok. 2–2,5 N·m.' },
  { name: 'Szczypce do kapturków przewodów', search: 'spark plug boot pliers' },
  { name: 'Manometr ciśnienia paliwa', search: 'fuel pressure gauge GM Schrader', note: 'Norma CSFI: 60–66 psi przy kluczyku ON.' },
  { name: 'Znacznik do oznaczania przewodów', search: 'paint marker automotive' },
];

const GM98 = 'Manual serwisowy GM 1998 GMT-98 C/K (oryginał)';
const GM99 = 'Manual serwisowy GM 1999 C/K Truck (GMT/99-CK)';
const FORUM = 'Forum gmt400.com (doświadczenia użytkowników, streszczone własnymi słowami)';
const EASY = 'easyautodiagnostics.com — testy misfire/brak iskry 4.3/5.0/5.7 1996–2004 (streszczone własnymi słowami)';

export const ZAPLON_NODES: Record<string, GuideNode> = {
  W0: {
    id: 'W0', kind: 'start',
    title: 'Co dzieje się z Twoim autem?',
    short: 'Wybierz objaw, który pasuje. Drzewko poprowadzi Cię pomiarami do rozwiązania.',
    graphic: 'uklad',
    sections: [
      {
        heading: 'Jak działa zapłon w Vortec 5.7',
        body: [
          'Klasyczny układ z rozdzielaczem: rozdzielacz z czujnikiem wałka CMP, zewnętrzna cewka z modułem ICM na wsporniku, kopułka, palec, przewody i świece.',
          'Kąt zapłonu liczy wyłącznie komputer PCM. Rozdzielacza nie „przestawia się" jak w starszych silnikach — reguluje się tylko jego ustawienie (cam retard), żeby iskra nie przeskakiwała między cylindrami.',
        ],
        bullets: [
          'Najczęstsi winowajcy: moduł ICM, cewka, kopułka i przewody.',
          'Nie mylić z Optispark z LT1 (Corvette/Camaro) — Vortec w ciężarówkach ma klasyczny rozdzielacz.',
          'Zasada drzewka: ufaj pomiarowi, nie zgadywaniu. Najpierw test, potem część.',
        ],
      },
    ],
    codes: ['P0300', 'P1345'],
    links: [
      { href: '/silniki/5-7-vortec-l31', label: 'Karta silnika L31 5.7 Vortec' },
      { href: '/silniki/5-0-vortec-l30', label: 'Karta silnika L30 5.0 Vortec' },
      { href: '/diagnoza', label: 'Diagnoza objawów' },
      { href: '/swiece', label: 'Świece zapłonowe — dobór' },
    ],
    answers: [
      { label: 'Nie odpala — kręci, ale nie zapala', next: 'W1' },
      { label: 'Nierówno pracuje / szarpie / brak mocy', next: 'W2' },
      { label: 'Gaśnie po nagrzaniu albo ciężko odpala', next: 'W3' },
      { label: 'Świeci Check Engine — mam kod', next: 'W4' },
    ],
    sources: [GM98, GM99],
  },
  W1: {
    id: 'W1', kind: 'question',
    title: 'Nie odpala — rozrusznik kręci normalnie',
    short: 'Ten objaw zaczyna się od ścieżki „Nie odpala" w Diagnozie, a brak iskry prowadzi tutaj.',
    sections: [
      {
        heading: 'Kolejność',
        steps: [
          'Przejdź ścieżkę „Nie odpala" w Diagnozie (tabela GM: silnik kręci, ale nie pracuje).',
          'Jej krok sprawdzenia iskry na dwóch przewodach rozstrzyga: iskra jest — przyczyna nie leży w zapłonie, szukaj w paliwie i wtryskach.',
          'Iskry brak — to drzewko jest dalszą procedurą: wejdź w węzeł Z1.',
        ],
      },
    ],
    links: [
      { href: '/diagnoza', label: 'Diagnoza — ścieżka „Nie odpala"' },
      { href: '/kody-obd/p0336', label: 'Kod P0336 — czujnik wału' },
    ],
    answers: [
      { label: 'Brak iskry na przewodzie świecy', next: 'Z1' },
      { label: 'Iskra jest, a silnik nie zapala', next: 'R9', note: 'paliwo / wtryski, nie zapłon' },
    ],
    sources: [GM99],
  },
  W2: {
    id: 'W2', kind: 'info',
    title: 'Nierówna praca, szarpanie, brak mocy',
    short: 'Typowe wypadanie zapłonów. Zacznij od kodów OBD.',
    sections: [
      {
        heading: 'Objawy',
        bullets: ['Nierówna praca silnika i szarpanie.', 'Brak mocy, zwłaszcza pod obciążeniem.', 'Często świeci Check Engine, czasem miga przy silnym wypadaniu.'],
      },
    ],
    codes: ['P0300', 'P0301'],
    links: [{ href: '/diagnoza', label: 'Diagnoza objawów — szarpie, gaśnie' }],
    answers: [{ label: 'Odczytaj kody OBD', next: 'M1' }],
    sources: [GM98],
  },
  W3: {
    id: 'W3', kind: 'info',
    title: 'Gaśnie po nagrzaniu albo ciężko odpala',
    short: 'Rozstrzyga moment: na gorąco czy na zimno.',
    sections: [
      {
        heading: 'Dlaczego moment ma znaczenie',
        body: ['Gaśnięcie po nagrzaniu często wskazuje elektronikę zapłonu (ICM, cewka, CKP) — test iskry trzeba zrobić od razu, na gorącym silniku. Długie kręcenie na zimno częściej łączy zapłon z ciśnieniem paliwa.'],
      },
    ],
    answers: [{ label: 'Kiedy to się dzieje?', next: 'G1' }],
    sources: [GM98],
  },
  W4: {
    id: 'W4', kind: 'info',
    title: 'Świeci Check Engine — mam kod błędu',
    short: 'Kod od razu zawęża drzewo. Wybierz go z listy.',
    sections: [
      {
        heading: 'Zasada',
        body: ['Zapisz kody przed czyszczeniem — kasowanie usuwa też dane ramki zamrożonej, które pomagają w diagnozie.'],
      },
    ],
    codes: ['P0300', 'P1345', 'P0320', 'P0340'],
    toolNames: ['Skaner OBD-II (kody, cam retard, liczniki misfire)'],
    answers: [{ label: 'Wybierz kod', next: 'K1' }],
    sources: [GM99],
  },
  Z1: {
    id: 'Z1', kind: 'check', level: 'z narzędziami',
    title: 'Brak iskry na przewodzie świecy',
    short: 'Sprawdź iskrę na kopułce, potem na wieży cewki. To dzieli układ na trzy części.',
    graphic: 'kopulka',
    sections: [
      {
        heading: 'Test iskry — bezpieczeństwo',
        bullets: [
          'Iskra ma kilkadziesiąt tysięcy woltów — nie trzymaj testera ani przewodów w ręku podczas kręcenia rozrusznikiem.',
          'Uziem tester przewodem do silnika albo ujemnego zacisku akumulatora.',
          'Ręce z dala od ruchomych części.',
        ],
      },
    ],
    toolNames: ['Tester iskry HEI / z regulowaną szczeliną'],
    answers: [
      { label: 'Iskra jest na kopułce', next: 'R2', note: 'winny przewód zapłonowy' },
      { label: 'Iskry brak na kopułce, jest na wieży cewki', next: 'R3', note: 'kopułka + palec' },
      { label: 'Iskry brak nawet na wieży cewki', next: 'M6', note: 'sygnał PCM / ICM / cewka' },
    ],
    sources: [EASY],
  },
  M1: {
    id: 'M1', kind: 'question', level: 'z narzędziami',
    title: 'Odczytaj kody OBD — co pokazuje skaner?',
    short: 'P0301–P0308 to konkretny cylinder, P0300 to wypadanie losowe.',
    sections: [
      {
        heading: 'Jak czytać kody wypadania',
        bullets: [
          'Ostatnia cyfra P0301–P0308 to numer cylindra.',
          'P0300 — wypadanie losowe, bez jednego cylindra; częściej kopułka, przewody, świece albo przyczyna poza zapłonem.',
          'Zapisz kody i ramkę zamrożoną przed kasowaniem.',
        ],
      },
    ],
    codes: ['P0300', 'P0301', 'P0308'],
    toolNames: ['Skaner OBD-II (kody, cam retard, liczniki misfire)'],
    answers: [
      { label: 'P0301–P0308 — konkretny cylinder', next: 'M2' },
      { label: 'P0300 — wypadanie losowe', next: 'M7' },
      { label: 'Brak kodów', next: 'M8' },
      { label: 'Inny kod (P0320, P0336–P0339, P1336, P0340, P1345…)', next: 'K1' },
    ],
    sources: [GM99],
  },
  M2: {
    id: 'M2', kind: 'check', level: 'z narzędziami',
    title: 'Wypada jeden cylinder — sprawdź iskrę na jego przewodzie',
    short: 'Tester iskry na przewodzie cylindra wskazanego przez kod.',
    sections: [
      {
        heading: 'Wykonanie',
        steps: [
          'Zdejmij kapturek przewodu cylindra z kodu i podepnij tester iskry uziemiony do silnika.',
          'Kręć rozrusznikiem albo uruchom silnik i obserwuj iskrę testera.',
          'Iskra jest — przewód i kopułka doprowadzają napięcie, winna świeca. Iskry brak — idź wyżej: kopułka, potem wieża cewki.',
        ],
      },
    ],
    toolNames: ['Tester iskry HEI / z regulowaną szczeliną'],
    answers: [
      { label: 'Iskra jest', next: 'M3' },
      { label: 'Iskry brak', next: 'M4' },
    ],
    sources: [EASY],
  },
  M3: {
    id: 'M3', kind: 'check', level: 'z narzędziami',
    title: 'Iskra jest — sprawdź świecę tego cylindra',
    short: 'Przerwa 0,060 in (1,52 mm), stan elektrod, ślady zużycia.',
    sections: [
      {
        heading: 'Przerwa świecy — co jest fabryczne',
        body: [
          'Dla L31 obowiązuje 0,060 in. Biuletyn GM TSB 03-06-04-060 z przerwą 0,040 in dotyczy silników LS w GMT800, nie Vortec L31 — nie stosuj ani 0,045, ani 0,040 in.',
          'Wartość 0,035 in z niektórych poradników dotyczy 4.3 V6 z 1994 r., nie Vortec 5.7.',
        ],
      },
    ],
    values: [
      { label: 'Przerwa świecy L31', value: '0,060 in (1,52 mm)', source: 'GM 1998, CK-1 s. 0-44; GM 1999 tom 1, s. 0-46' },
      { label: 'Świeca OE', value: 'AC 41-932', source: 'GM 1998, CK-1 s. 0-44; GM 1999' },
    ],
    partIds: ['swieca-oe', 'swieca-platyna'],
    toolNames: ['Szczelinomierz drucikowy 0,060 in', 'Nasadka do świec 5/8 in z gumką'],
    links: [{ href: '/swiece', label: 'Świece zapłonowe — dobór i momenty' }],
    answers: [{ label: 'Świeca zużyta / przerwa poza normą', next: 'R1' }],
    sources: [GM98, GM99],
  },
  M4: {
    id: 'M4', kind: 'check', level: 'z narzędziami',
    title: 'Iskry brak na przewodzie — sprawdź iskrę na kopułce',
    short: 'Tester na wieżyczce kopułki tego cylindra.',
    graphic: 'kopulka',
    sections: [
      {
        heading: 'Interpretacja',
        bullets: [
          'Iskra na kopułce jest, a na przewodzie nie — przewód zapłonowy tego cylindra.',
          'Iskry brak także na kopułce — sprawdź wieżę cewki.',
        ],
      },
    ],
    toolNames: ['Tester iskry HEI / z regulowaną szczeliną'],
    answers: [
      { label: 'Iskra jest na kopułce', next: 'R2' },
      { label: 'Iskry brak na kopułce', next: 'M5' },
    ],
    sources: [EASY],
  },
  M5: {
    id: 'M5', kind: 'check', level: 'z narzędziami',
    title: 'Iskry brak na kopułce — sprawdź wieżę cewki',
    short: 'Tester prosto na wieży cewki, przez krótki przewód podciśnieniowy dla stabilności.',
    graphic: 'cewka',
    sections: [
      {
        heading: 'Interpretacja',
        bullets: [
          'Iskra na wieży jest — cewka działa, napięcie ginie w kopułce/palcu albo przewodzie cewka–kopułka.',
          'Iskry brak na wieży — zasilanie, sygnał ICM albo sama cewka: gałąź M6.',
        ],
      },
    ],
    toolNames: ['Tester iskry HEI / z regulowaną szczeliną'],
    answers: [
      { label: 'Iskra jest na wieży cewki', next: 'R3' },
      { label: 'Iskry brak na wieży cewki', next: 'M6' },
    ],
    sources: [EASY],
  },
  M6: {
    id: 'M6', kind: 'check', level: 'warsztat',
    title: 'Brak iskry na wieży — zasilanie, ICM, cewka (testy 4–7)',
    short: 'Cztery pomiary rozstrzygają: cewka, ICM, czujnik CKP czy obwód.',
    graphic: 'cewka',
    sections: [
      {
        heading: 'Budowa, którą testujesz',
        body: ['Cewka jest zewnętrzna, na wsporniku przy kolektorze dolotowym, połączona z rozdzielaczem osobnym przewodem. W rozdzielaczu nie ma cewki — jest czujnik CMP i palec.'],
      },
      {
        heading: 'Obwody na wtyczkach',
        bullets: [
          'Cewka pin A: zasilanie +12 V (różowy) przy kluczyku ON.',
          'ICM pin A: zasilanie +12 V (różowy); pin B: sygnał wyzwalający z PCM (biały); pin C: masa (czarno-biały); pin D: sygnał przełączający do cewki (biało-czarny).',
          'Cewka i ICM mają wspólne zasilanie — bez niego nie działa ani jedno, ani drugie.',
        ],
      },
      {
        heading: 'Testy krok po kroku',
        steps: [
          'TEST 4 — iskra prosto na wieży cewki: jest, a na kopułce nie ma → przewód cewka–kopułka (R2). Brak → dalej.',
          'TEST 5 — zasilanie cewki: miernik na pin A wtyczki cewki, kluczyk ON, silnik wyłączony. Ma być 10–12 V. Brak napięcia → przerwa w obwodzie zasilania, nie wymieniaj cewki na próbę.',
          'TEST 6 — sygnał ICM→cewka: lampka LED między pin C wtyczki cewki a plus akumulatora, kręć rozrusznikiem. Dioda miga, a iskry brak → cewka uszkodzona (R4). Nie miga → dalej.',
          'TEST 7 — sygnał PCM→ICM: lampka LED na pin B wtyczki ICM (biały). Dioda miga → ICM nie przekazuje sygnału (R5). Nie miga → PCM nie wysyła sygnału, najczęściej czujnik CKP (R6), rzadziej wiązka albo PCM.',
        ],
      },
      {
        heading: 'Dlaczego ICM i cewka padają',
        bullets: [
          'ICM w Vortec ma osobną masę do punktu G104 — sprawdź masy G104 i G103: czyste i dokręcone.',
          'Pod nowym ICM musi być pasta termoprzewodząca.',
          'Zużyte świece z dużą przerwą wymuszają iskrę 20–25 kV zamiast 5–10 kV — przebija to cewkę i niszczy obwody ICM.',
        ],
      },
    ],
    partIds: ['cewka', 'icm', 'pasta'],
    toolNames: ['Tester iskry HEI / z regulowaną szczeliną', 'Miernik napięcia (multimetr)', 'Lampka testowa LED z przewodami'],
    codes: ['P0320', 'P0336'],
    answers: [
      { label: 'Sygnał dochodzi, iskry brak — cewka', next: 'R4' },
      { label: 'PCM wysyła sygnał, ICM nie przekazuje', next: 'R5' },
      { label: 'Brak sygnału z czujnika CKP', next: 'R6' },
      { label: 'Brak sygnału z czujnika CMP (P0340)', next: 'R7' },
      { label: 'Nie wiadomo / brak wyniku', next: 'R10' },
    ],
    sources: [GM98, EASY, FORUM],
  },
  M7: {
    id: 'M7', kind: 'check', level: 'każdy',
    title: 'P0300 — wypadanie losowe: kopułka, palec, przewody, świece',
    short: 'Po kolei obejrzyj kopułkę i palec, potem przewody i świece.',
    graphic: 'kopulka',
    sections: [
      {
        heading: 'Kopułka „crab cap" przepala się na dwa sposoby',
        bullets: [
          'Przepalony palec: iskra przechodzi przez palec do metalowego wałka rozdzielacza i do masy — brak iskry na wszystkich 8 cylindrach. Z zewnątrz niewidoczne.',
          'Przepalona kopułka do ścieżki cylindra nr 3: ścieżka biegnie przez całą kopułkę obok styku centralnego, wszystkie iskry lądują na cylindrze nr 3 — nagła utrata 7 z 8 cylindrów.',
          'Szybki test przy drodze: odepnij przewód świecy cylindra nr 3. Silnik odpala i pracuje na 7 cylindrach → kopułka przepalona, wymień kopułkę z palcem.',
        ],
      },
      {
        heading: 'Oględziny',
        bullets: [
          'Ślady przeskoków iskry (ścieżki), rdza, wilgoć, dokręcenie i szczelność kopułki.',
          'Potem test iskry na kilku przewodach i przerwa świec 0,060 in.',
          'Ważne: wypadanie to nie zawsze zapłon — winne bywają wtryski CSFI, nieszczelne podciśnienie i uszczelki kolektora.',
        ],
      },
    ],
    codes: ['P0300'],
    partIds: ['zestaw-kopulka-palec', 'przewody', 'swieca-oe'],
    answers: [
      { label: 'Kopułka / palec uszkodzone', next: 'R3' },
      { label: 'Przewód bez iskry', next: 'R2' },
      { label: 'Świece zużyte', next: 'R1' },
      { label: 'Zapłon wygląda dobrze', next: 'R9', note: 'CSFI, podciśnienie, uszczelki' },
    ],
    sources: [GM98, FORUM],
  },
  M8: {
    id: 'M8', kind: 'check', level: 'każdy',
    title: 'Brak kodów, a silnik nierówno pracuje',
    short: 'Oględziny kopułki i palca, potem test iskry na przewodzie, kopułce i wieży.',
    sections: [
      {
        heading: 'Kolejność',
        steps: [
          'Obejrzyj kopułkę i palec: ścieżki przeskoków, rdza, wilgoć.',
          'Test iskry: przewód → kopułka → wieża cewki (węzły M2, M4, M5).',
          'Zapłon w porządku — wypadanie może pochodzić z CSFI, podciśnienia albo uszczelek kolektora.',
        ],
      },
    ],
    answers: [
      { label: 'Test wskazał świecę', next: 'R1' },
      { label: 'Test wskazał przewód', next: 'R2' },
      { label: 'Test wskazał kopułkę i palec', next: 'R3' },
      { label: 'Zapłon w porządku', next: 'R9' },
    ],
    sources: [GM98, EASY],
  },
  G1: {
    id: 'G1', kind: 'question',
    title: 'Kiedy gaśnie albo ciężko odpala?',
    short: 'Na gorąco, na zimno, czy nie odpala w ogóle?',
    sections: [{ heading: 'Objawy', bullets: ['Trudny rozruch.', 'Gaśnięcie silnika po nagrzaniu.'] }],
    answers: [
      { label: 'Gaśnie po nagrzaniu', next: 'G2' },
      { label: 'Zimny silnik, długo kręci', next: 'G3' },
      { label: 'Nie odpala w ogóle, kręci normalnie', next: 'W1' },
    ],
    sources: [GM98],
  },
  G2: {
    id: 'G2', kind: 'check', level: 'z narzędziami',
    title: 'Gaśnie po nagrzaniu — sprawdź iskrę na gorąco',
    short: 'Test iskry od razu po zgaśnięciu, zanim silnik ostygnie.',
    sections: [
      {
        heading: 'Wykonanie',
        steps: [
          'Zaraz po zgaśnięciu zrób test iskry na przewodzie, kopułce i wieży cewki.',
          'Obejrzyj kopułkę i palec: wilgoć, ścieżki przeskoków.',
          'Odczytaj kody czujnika wału CKP (P0336–P0339).',
        ],
      },
    ],
    codes: ['P0336', 'P0337', 'P0338', 'P0339'],
    toolNames: ['Tester iskry HEI / z regulowaną szczeliną', 'Skaner OBD-II (kody, cam retard, liczniki misfire)'],
    answers: [
      { label: 'Iskry brak na gorąco', next: 'M6', note: 'ICM / cewka / CKP' },
      { label: 'Iskra jest', next: 'R9', note: 'paliwo, CSFI' },
    ],
    sources: [GM98, EASY],
  },
  G3: {
    id: 'G3', kind: 'check', level: 'z narzędziami',
    title: 'Długo kręci na zimno — iskra i ciśnienie paliwa',
    short: 'Ciśnienie paliwa CSFI: 60–66 psi przy kluczyku ON i silniku wyłączonym.',
    sections: [
      {
        heading: 'Dwa pomiary',
        steps: [
          'Test iskry na przewodzie, kopułce i wieży cewki.',
          'Manometr na listwie: kluczyk ON, silnik wyłączony — norma 60–66 psi (415–455 kPa).',
          'Iskra jest, a ciśnienie poza zakresem — to paliwo, nie zapłon.',
        ],
      },
    ],
    values: [{ label: 'Ciśnienie paliwa CSFI', value: '60–66 psi (415–455 kPa), kluczyk ON', source: 'GM 1998, CK-3 s. 6-1733–6-1735' }],
    toolNames: ['Tester iskry HEI / z regulowaną szczeliną', 'Manometr ciśnienia paliwa'],
    links: [{ href: '/pojemnosci', label: 'Pojemności i płyny GMT400' }, { href: '/diagnoza', label: 'Diagnoza — układ paliwowy' }],
    answers: [
      { label: 'Iskry brak', next: 'M4' },
      { label: 'Iskra jest, ciśnienie poza zakresem', next: 'R9' },
      { label: 'Iskra i ciśnienie w normie', next: 'M7', note: 'dalej jak wypadanie losowe' },
    ],
    sources: [GM98],
  },
  K1: {
    id: 'K1', kind: 'question', level: 'z narzędziami',
    title: 'Wybierz kod, który pokazuje skaner',
    short: 'Każdy kod ma własną kartę z objawami, testami i źródłem z manuala.',
    sections: [
      {
        heading: 'Kody zapłonu i powiązane',
        bullets: [
          'P0300–P0308 — wypadanie zapłonów.',
          'P1345 — korelacja CKP/CMP, ustawienie rozdzielacza.',
          'P0320 — obwód zapłonu / rozdzielacza.',
          'P0336–P0339 — czujnik wału CKP; P1336 — brak uczenia wariacji CKP (od 1998).',
          'P0340 — czujnik wałka CMP.',
          'P0420 i P0325 nie są kodami zapłonu, tylko wskazówkami o pracy silnika.',
        ],
      },
    ],
    codes: ['P0300', 'P1345', 'P0320', 'P0336', 'P1336', 'P0340', 'P0420', 'P0325'],
    answers: [
      { label: 'P0300–P0308 — wypadanie zapłonów', next: 'M1' },
      { label: 'P1345 — korelacja CKP/CMP', next: 'K2' },
      { label: 'P0320 — obwód zapłonu', next: 'M6' },
      { label: 'P0336–P0339 / P1336 — czujnik CKP', next: 'R6' },
      { label: 'P0340 — czujnik CMP', next: 'R7' },
    ],
    sources: [GM99],
  },
  K2: {
    id: 'K2', kind: 'check', level: 'warsztat',
    title: 'P1345 — rozdzielacz ustawiony źle, sprawdź cam retard',
    short: 'Skaner, rozgrzany silnik, 1000 obr/min. Prawidłowo 0° ± 2°.',
    graphic: 'czujniki',
    sections: [
      {
        heading: 'Regulacja cam retard',
        steps: [
          'Podłącz skaner do złącza DLC i odczytaj Camshaft Retard Offset przy rozgrzanym silniku i 1000 obr/min (poniżej odczyt jest niedokładny).',
          'Prawidłowo 0° ± 2°. Poza zakresem: poluzuj śrubę klamry i obróć rozdzielacz — odczyt ujemny w lewo, dodatni w prawo.',
          'Dokręć klamrę 25 N·m i sprawdź ponownie przy 1000 obr/min.',
        ],
      },
      {
        heading: 'Pułapki montażu',
        bullets: [
          'Nieprzestawna klamra z V6 4.3 zamiast przestawnej z V8 — cam retard nie da się ustawić; użyj starej klamry.',
          'Rozdzielacz o jeden ząb źle — wyjmij, przestaw napęd pompy oleju śrubokrętem, włóż o ząb dalej.',
          'Koło zębate rozdzielacza (13 zębów) założone o 180° odwrotnie — odczyt skacze np. +7°/−7° i nie da się go ustawić; wybij sworzeń, obróć koło o 180°.',
          'Kod P1345 zapala się dopiero przy dużej rozbieżności (ok. 26° w latach 1998–2000), więc kilka stopni odchyłki pogarsza pracę bez kontrolki.',
          'Rozdzielacz nie był ruszany, a kod jest — podejrzane zużyte koło zębate albo łańcuch rozrządu.',
        ],
      },
    ],
    values: [
      { label: 'Cam retard', value: '0° ± 2° przy 1000 obr/min', source: 'GM 1998, CK-3 s. 6-2148; GM 1999' },
      { label: 'Śruba klamry rozdzielacza', value: '25 N·m (18 lb-ft)', source: 'GM 1998, CK-3; GM 1999' },
    ],
    codes: ['P1345'],
    toolNames: ['Skaner OBD-II (kody, cam retard, liczniki misfire)', 'Adapter Bluetooth OBD (DashCommand / CarGauge Pro)'],
    links: [{ href: '/poradniki/p1345-cmp-retard', label: 'Przewodnik: P1345 / CMP retard krok po kroku' }],
    answers: [{ label: 'Ustaw cam retard / zamontuj rozdzielacz jeszcze raz', next: 'R8' }],
    sources: [GM98, GM99, FORUM],
  },
  R1: {
    id: 'R1', kind: 'solution', level: 'z narzędziami',
    title: 'Wymień świecę',
    short: 'OE AC 41-932, przerwa 0,060 in. Wkręcaj najpierw ręcznie.',
    sections: [
      {
        heading: 'Procedura',
        steps: [
          'Pracuj na zimnym silniku, odłącz ujemny przewód akumulatora.',
          'Sprawdź szczelinomierzem drucikowym przerwę 0,060 in (1,52 mm).',
          'Wkręcaj świecę najpierw ręcznie, żeby nie uszkodzić gwintu.',
          'Moment: nowe głowice 30 N·m; kolejne montaże 15 N·m dla 5.0/5.7 i 20 N·m dla 7.4 (manual 1998 podaje 20 N·m bez rozróżnienia, manual 1999 doprecyzowuje podział).',
          'Po wymianie jazda próbna i kontrola kodów.',
        ],
      },
      {
        heading: 'Dobór',
        bullets: [
          'Oryginał wg manuala: AC 41-932 dla 4.3/5.0/5.7/7.4.',
          'ACDelco 41-962 (podwójna platyna) to polecany na forach zamiennik, nie numer fabryczny.',
          'Długość gwintu fabrycznej głowicy L31: 0,689 in (17,5 mm).',
          'Interwał fabryczny: wymiana świec i przegląd przewodów co 100 000 mil (166 000 km).',
        ],
      },
    ],
    values: [
      { label: 'Przerwa', value: '0,060 in (1,52 mm)', source: 'GM 1998 CK-1 s. 0-44; GM 1999 tom 1 s. 0-46' },
      { label: 'Moment — nowe głowice', value: '30 N·m', source: 'GM 1998 CK-3; GM 1999' },
      { label: 'Moment — kolejne montaże', value: '15 N·m (5.0/5.7), 20 N·m (7.4)', source: 'GM 1999; GM 1998 podaje 20 N·m' },
    ],
    partIds: ['swieca-oe', 'swieca-platyna', 'smar-dielektryczny'],
    toolNames: ['Szczelinomierz drucikowy 0,060 in', 'Nasadka do świec 5/8 in z gumką', 'Klucz dynamometryczny (małe momenty)'],
    links: [
      { href: '/swiece', label: 'Świece zapłonowe — dobór' },
      { href: '/momenty-dokrecania', label: 'Momenty dokręcania GMT400' },
      { href: '/diy/wymiana-swiec-zaplonowych', label: 'DIY: wymiana świec zapłonowych' },
      { href: '/kody-obd/p0300', label: 'Kod P0300 — wypadanie zapłonów' },
    ],
    answers: [],
    sources: [GM98, GM99],
  },
  R2: {
    id: 'R2', kind: 'solution', level: 'każdy',
    title: 'Wymień przewód zapłonowy (albo komplet)',
    short: 'Komplet V8 to ACDelco 9718Q. Zestaw 9746MM jest do V6 — nie kupuj do V8.',
    sections: [
      {
        heading: 'Procedura',
        steps: [
          'Oznacz przewody i kolejność zapłonu 1-8-4-3-6-5-7-2 przed zdjęciem.',
          'Wymieniaj po jednym przewodzie, dopasuj długość, bez zagięć i bez dotykania kolektora wydechowego.',
          'Kapturki dociskaj do wyczuwalnego kliknięcia, cienka warstwa smaru dielektrycznego pomaga przy następnym demontażu.',
          'Po montażu jazda próbna i kontrola kodów.',
        ],
      },
      {
        heading: 'Dobór',
        bullets: [
          '9718Q: komplet 9 przewodów (8 + przewód cewki) do V8 1996–2003, GM 88862381.',
          '9746MM: zestaw 7 przewodów do V6 4.3 — nie pasuje do V8.',
          'Na forach polecane też Packard, Taylor i Summit cięte własnoręcznie.',
        ],
      },
    ],
    partIds: ['przewody', 'smar-dielektryczny'],
    toolNames: ['Szczypce do kapturków przewodów', 'Znacznik do oznaczania przewodów'],
    links: [{ href: '/kody-obd/p0301', label: 'Kod P0301 — wypadanie cylindra 1' }],
    answers: [],
    sources: [GM98, FORUM],
  },
  R3: {
    id: 'R3', kind: 'solution', level: 'każdy',
    title: 'Wymień kopułkę i palec rozdzielacza',
    short: 'Zawsze w parze, OE lub ACDelco. Śruby kopułki jednorazowe, moment ok. 2,5 N·m.',
    graphic: 'kopulka',
    sections: [
      {
        heading: 'Procedura',
        steps: [
          'Oznacz przewody i kolejność zapłonu, zdejmij kopułkę i palec.',
          'Załóż nowy palec, śruby palca dokręć na 2 N·m.',
          'Nowa kopułka na nowych śrubach, moment ok. 2,4 N·m (21 in·lb; tabela manuala podaje 2,5 N·m, a manuale 1996/1997 aż 5 N·m — stosuj niższą, późniejszą wartość, podstawa jest plastikowa).',
          'Przewody w kolejności 1-8-4-3-6-5-7-2, palec obraca się zgodnie z ruchem wskazówek zegara.',
          'Jazda próbna i kontrola kodów.',
        ],
      },
      {
        heading: 'Uwagi',
        bullets: [
          'Unikaj najtańszych zamienników — tanie kopułki przepalają się szybciej.',
          'Wymiana kopułki i palca nie zawsze naprawia wypadanie — to nie zawsze zapłon.',
          'Fabryka nie podaje interwału wymiany kopułki i palca; zużywają się szybciej przy przerwie świec 0,060 in.',
        ],
      },
    ],
    values: [
      { label: 'Śruby kopułki', value: 'ok. 2,4 N·m (21 in·lb), śruby jednorazowe', source: 'GM 1999 tom 2, s. 6-795; tabela 2,5 N·m s. 6-732' },
      { label: 'Śruby palca', value: '2 N·m', source: 'GM 1998 CK-3 s. 6-991' },
      { label: 'Kolejność zapłonu', value: '1-8-4-3-6-5-7-2', source: 'GM 1999' },
    ],
    partIds: ['zestaw-kopulka-palec', 'kopulka-d329a', 'kopulka-d328a', 'palec'],
    toolNames: ['Klucz dynamometryczny (małe momenty)', 'Znacznik do oznaczania przewodów'],
    links: [
      { href: '/momenty-dokrecania', label: 'Momenty dokręcania GMT400' },
      { href: '/kody-obd/p0300', label: 'Kod P0300 — wypadanie zapłonów' },
    ],
    answers: [],
    sources: [GM98, GM99, FORUM],
  },
  R4: {
    id: 'R4', kind: 'solution', level: 'z narzędziami',
    title: 'Wymień cewkę zapłonową',
    short: 'Zewnętrzna, na wsporniku przy kolektorze. ACDelco D577 (GM 10489421).',
    graphic: 'cewka',
    sections: [
      {
        heading: 'Zanim wymienisz',
        bullets: [
          'Wymiana ma sens po testach z węzła M6: zasilanie 10–12 V jest, sygnał ICM miga, a iskry na wieży brak.',
          'Sprawdź też przewód cewka–kopułka i masy G103/G104.',
          'Zużyte świece z dużą przerwą niszczą cewkę — wymień świece razem z cewką, jeśli są stare.',
        ],
      },
      {
        heading: 'Wymiana',
        steps: [
          'Odłącz ujemny przewód akumulatora, zdejmij przewód wysokiego napięcia z wieży i wtyczkę cewki.',
          'Odkręć cewkę od wspornika i zamontuj nową w tym samym położeniu.',
          'Podłącz wtyczkę i przewód do kopułki, sprawdź iskrę testerem.',
        ],
      },
    ],
    partIds: ['cewka', 'swieca-oe'],
    toolNames: ['Tester iskry HEI / z regulowaną szczeliną', 'Miernik napięcia (multimetr)'],
    codes: ['P0320'],
    answers: [],
    sources: [GM98, EASY],
  },
  R5: {
    id: 'R5', kind: 'solution', level: 'z narzędziami',
    title: 'Sprawdź albo wymień moduł ICM',
    short: 'ACDelco D1943A (GM 19179578). Pasta termiczna i masa G104 obowiązkowe.',
    graphic: 'cewka',
    sections: [
      {
        heading: 'Zanim wymienisz',
        bullets: [
          'Test z węzła M6: PCM wysyła sygnał (dioda na pinie B miga), a ICM nie przekazuje go do cewki.',
          'Kod P0320 też prowadzi tutaj — sprawdź obwód sygnału IC i obrotomierza pod kątem zwarcia do masy.',
          'Nowy ICM też bywa wadliwy — jeśli wymiana nie pomogła, sprawdź drugi egzemplarz.',
        ],
      },
      {
        heading: 'Wymiana',
        steps: [
          'Odłącz akumulator i wtyczkę ICM, odkręć moduł od radiatora/wspornika.',
          'Oczyść powierzchnię, nałóż pastę termoprzewodzącą pod nowy moduł.',
          'Dokręć, podłącz wtyczkę, sprawdź masę G104 i iskrę testerem.',
        ],
      },
    ],
    partIds: ['icm', 'pasta'],
    toolNames: ['Lampka testowa LED z przewodami', 'Tester iskry HEI / z regulowaną szczeliną'],
    codes: ['P0320'],
    answers: [],
    sources: [GM98, EASY, FORUM],
  },
  R6: {
    id: 'R6', kind: 'solution', level: 'warsztat',
    title: 'Wymień czujnik położenia wału CKP',
    short: 'GM 12596851. Od 1998 po wymianie procedura uczenia skanerem, inaczej P1336.',
    graphic: 'czujniki',
    sections: [
      {
        heading: 'Zanim wymienisz',
        bullets: [
          'Sprawdź wtyczkę i wiązkę CKP — znany przypadek: nowy czujnik nie pomógł, pomogła nowa wtyczka. Wiązka bywa uszkodzona ciepłem kolektora wydechowego.',
          'Cała baza zapłonu pochodzi z CKP — uszkodzony sygnał psuje i zapłon, i wtrysk.',
          'W benzynowym L31 nie ma kodu P0335 — to kod diesla 6.5. Kody CKP benzyny to P0336–P0339.',
        ],
      },
      {
        heading: 'Wymiana i uczenie',
        steps: [
          'Wymień czujnik, śrubę dokręć na 8 N·m (71 in·lb).',
          'Roczniki 1996–1997: brak kodu P1336 i brak procedury nauki — nic więcej nie trzeba.',
          'Od 1998: wykonaj CKP System Variation Learn skanerem (silnik rozgrzany min. 65 °C, przyspieszenie do ok. 4000 obr/min do odcięcia paliwa). Bez tego VCM zapisze P1336 i zapali kontrolkę.',
        ],
      },
    ],
    values: [{ label: 'Śruba czujnika CKP', value: '8 N·m (71 in·lb)', source: 'GM 1999 tom 2, s. 6-1499' }],
    partIds: ['ckp'],
    toolNames: ['Skaner OBD-II (kody, cam retard, liczniki misfire)'],
    codes: ['P0336', 'P0337', 'P0338', 'P0339', 'P1336'],
    answers: [],
    sources: [GM98, GM99, FORUM],
  },
  R7: {
    id: 'R7', kind: 'solution', level: 'z narzędziami',
    title: 'Wymień czujnik położenia wałka CMP',
    short: 'GM 10485432, siedzi w rozdzielaczu. Śruby 2,2 N·m, potem cam retard 0°.',
    graphic: 'czujniki',
    sections: [
      {
        heading: 'Wymiana',
        steps: [
          'Zdejmij kopułkę i palec, odłącz wtyczkę czujnika CMP w podstawie rozdzielacza.',
          'Wymień czujnik, śruby dokręć na 2,2 N·m (20 lb-in).',
          'Złóż kopułkę i palec, sprawdź cam retard skanerem: 0° ± 2° przy 1000 obr/min.',
        ],
      },
    ],
    values: [
      { label: 'Śruby czujnika CMP', value: '2,2 N·m (20 lb-in)', source: 'GM 1998 CK-3 s. 6-991' },
      { label: 'Cam retard po montażu', value: '0° ± 2° przy 1000 obr/min', source: 'GM 1998 CK-3 s. 6-2148; GM 1999' },
    ],
    partIds: ['cmp', 'zestaw-kopulka-palec'],
    toolNames: ['Skaner OBD-II (kody, cam retard, liczniki misfire)'],
    codes: ['P0340', 'P1345'],
    answers: [],
    sources: [GM98, GM99],
  },
  R8: {
    id: 'R8', kind: 'solution', level: 'warsztat',
    title: 'Zamontuj rozdzielacz jeszcze raz i ustaw cam retard',
    short: 'Dwa warianty montażu, skaner obowiązkowy. Klamra 25 N·m.',
    graphic: 'kopulka',
    sections: [
      {
        heading: 'Demontaż',
        steps: [
          'Wyłącz zapłon, zdejmij przewody świec z kopułki i przewód cewki, odłącz wtyczkę u podstawy rozdzielacza.',
          'Odkręć dwie śruby kopułki (do wyrzucenia) i zdejmij kopułkę.',
          'Zaznacz położenie palca względem obudowy i obudowy względem kolektora.',
          'Odkręć klamrę i wyjmij rozdzielacz — palec obróci się w lewo o ok. 42°, zaznacz drugie położenie.',
        ],
      },
      {
        heading: 'Montaż — wał nie był obracany',
        steps: [
          'Przenieś oba zaznaczenia na nowy rozdzielacz, ustaw palec na drugim zaznaczeniu.',
          'Wsuń rozdzielacz — palec obróci się w prawo o ok. 42° i ma trafić w pierwsze zaznaczenie. Nie trafia: zęby o ząb źle, wyjmij i powtórz.',
          'Nowa kopułka i nowe śruby ok. 2,4 N·m, klamra 25 N·m, podłącz wtyczkę i przewody.',
          'Kod P1345 po montażu oznacza błąd — użyj wariantu drugiego.',
        ],
      },
      {
        heading: 'Montaż — ruszano kolektor, głowicę lub rozrząd',
        steps: [
          'Ustaw cylinder nr 1 w GMP suwu sprężania.',
          'Złóż rozdzielacz tak, by strzałka w obudowie, sworzeń koła i wgłębienie koła się zgrały (koło o 180° odwrotnie = brak rozruchu i ryzyko uszkodzenia).',
          'Śrubokrętem ustaw rowek wałka pompy oleju pod końcówkę wałka rozdzielacza.',
          'Wsuń rozdzielacz tak, by wieżyczki kopułki były prostopadle do osi silnika; palec ma wskazywać odlewany wskaźnik z cyfrą 6 lub 8.',
        ],
      },
      {
        heading: 'Regulacja końcowa',
        body: ['Skaner do DLC, rozgrzany silnik, 1000 obr/min, cam retard 0° ± 2°. Zapłonu się nie reguluje — tylko ustawienie rozdzielacza. Po wymianie czujnika CKP dodatkowo procedura CKP Variation Learn (od 1998).'],
      },
    ],
    values: [
      { label: 'Klamra rozdzielacza', value: '25 N·m (18 lb-ft)', source: 'GM 1998 CK-3; GM 1999' },
      { label: 'Cam retard', value: '0° ± 2° przy 1000 obr/min', source: 'GM 1998 CK-3 s. 6-2148' },
      { label: 'Kolejność zapłonu', value: '1-8-4-3-6-5-7-2', source: 'GM 1999' },
    ],
    partIds: ['zestaw-kopulka-palec', 'cmp'],
    toolNames: ['Skaner OBD-II (kody, cam retard, liczniki misfire)', 'Znacznik do oznaczania przewodów'],
    codes: ['P1345'],
    links: [{ href: '/momenty-dokrecania', label: 'Momenty dokręcania GMT400' }],
    answers: [],
    sources: [GM98, GM99, FORUM],
  },
  R9: {
    id: 'R9', kind: 'solution', level: 'warsztat',
    title: 'Zapłon w porządku — przyczyna leży gdzie indziej',
    short: 'Wypadanie to nie zawsze zapłon: CSFI, podciśnienie, uszczelki kolektora, paliwo.',
    sections: [
      {
        heading: 'Co dalej',
        bullets: [
          'Wtryskiwacze CSFI: biuletyn GM TSB 00-06-04-003B — osady na zaworkach wtryskiwaczy blokują wtrysk, objawy jak wypadanie zapłonu po zimnym starcie. Naprawa: czyszczenie zaworków albo wymiana wtryskiwacza na wersję MFI.',
          'Nieszczelne podciśnienie i uszczelki kolektora dolotowego.',
          'Ciśnienie paliwa poza 60–66 psi — pompa, filtr, regulator.',
          'Nie kupuj części zapłonu na próbę, skoro pomiary są w normie.',
        ],
      },
    ],
    codes: ['P0300', 'P0171', 'P0174'],
    links: [
      { href: '/poradniki/paliwo-csfi', label: 'Przewodnik: paliwo CSFI krok po kroku' },
      { href: '/diagnoza', label: 'Diagnoza objawów — paliwo i dolot' },
      { href: '/usterki', label: 'Usterki GMT400' },
      { href: '/diy/wymiana-uszczelki-kolektora', label: 'DIY: wymiana uszczelki kolektora' },
      { href: '/pojemnosci', label: 'Pojemności i płyny' },
    ],
    answers: [],
    sources: [GM98, 'Biuletyn GM TSB 00-06-04-003B (CSFI, kopia)'],
  },
  R10: {
    id: 'R10', kind: 'solution', level: 'warsztat',
    title: 'Brakuje wyniku — potrzebny warsztat',
    short: 'Dotychczasowe odpowiedzi nie wskazują przyczyny i nie uzasadniają kupowania części.',
    sections: [
      {
        heading: 'Co zlecić',
        bullets: [
          'Testy zasilania i sygnału z węzła M6 (testy 4–7) miernikiem i lampką LED.',
          'Pomiar ciśnienia paliwa i odczyt liczników wypadania per cylinder skanerem.',
          'Wróć z wynikiem — drzewko poprowadzi dalej od węzła M6 albo M1.',
        ],
      },
    ],
    links: [{ href: '/diagnoza', label: 'Diagnoza objawów GMT400' }],
    answers: [
      { label: 'Mam wyniki testów zasilania i sygnału', next: 'M6' },
      { label: 'Mam kody ze skanera', next: 'M1' },
    ],
    sources: [EASY],
  },
};

export const ZAPLON_START = 'W0';

export const ZAPLON_VALUES: GuideValue[] = [
  { label: 'Przerwa świec L31', value: '0,060 in (1,52 mm)', source: 'GM 1998 CK-1 s. 0-44; GM 1999 tom 1 s. 0-46' },
  { label: 'Świeca OE', value: 'AC 41-932', source: 'GM 1998 CK-1 s. 0-44; GM 1999' },
  { label: 'Moment świec — nowe głowice', value: '30 N·m', source: 'GM 1998 CK-3; GM 1999' },
  { label: 'Moment świec — kolejne montaże', value: '15 N·m (5.0/5.7), 20 N·m (7.4)', source: 'GM 1999; GM 1998: 20 N·m' },
  { label: 'Śruby kopułki', value: 'ok. 2,4 N·m (21 in·lb), jednorazowe', source: 'GM 1999 tom 2, s. 6-795; 1996/1997: 5 N·m' },
  { label: 'Śruby palca', value: '2 N·m', source: 'GM 1998 CK-3 s. 6-991' },
  { label: 'Klamra rozdzielacza', value: '25 N·m (18 lb-ft)', source: 'GM 1998 CK-3; GM 1999' },
  { label: 'Śruby czujnika CMP', value: '2,2 N·m (20 lb-in)', source: 'GM 1998 CK-3 s. 6-991' },
  { label: 'Śruba czujnika CKP', value: '8 N·m (71 in·lb)', source: 'GM 1999 tom 2, s. 6-1499' },
  { label: 'Cam retard', value: '0° ± 2° przy 1000 obr/min', source: 'GM 1998 CK-3 s. 6-2148; GM 1999' },
  { label: 'Kolejność zapłonu', value: '1-8-4-3-6-5-7-2', source: 'GM 1999' },
  { label: 'Ciśnienie paliwa CSFI', value: '60–66 psi (415–455 kPa), kluczyk ON', source: 'GM 1998 CK-3 s. 6-1733–6-1735' },
  { label: 'Interwał świec i przewodów', value: '100 000 mil (166 000 km)', source: 'Instrukcja obsługi Chevrolet 1999, rozdz. 7' },
];
