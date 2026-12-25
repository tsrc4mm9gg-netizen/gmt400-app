import type { GuideGraphic, GuideNode, GuidePart, GuideTool, GuideValue } from './guide-tree';

/**
 * Przewodnik Szyby elektryczne i zamki GMT400 — drzewko decyzyjne.
 * Treść własnymi słowami. Obwody, diagnostyka i momenty z manuala
 * GM 1999 C/K Truck tom 4, rozdział 8 Doors: specyfikacje s. 8-1001,
 * system check s. 8-1037–8-1038, regulator s. 8-1104–8-1106,
 * opis działania s. 8-1122–8-1125; bezpieczniki/breakery s. 8-449.
 * Forum gmt400.com tylko jako doświadczenie właścicieli (przerwane
 * przewody w przelocie drzwi, test pod obciążeniem, przełączniki
 * połączone szeregowo, wolna szyba) — streszczone, z linkami.
 * Mechanika zawiasów/zamka/strikera jest w przewodniku Drzwi,
 * masy i spadki napięcia w Elektryka i masy — tu tylko linki.
 * Numery części z katalogów wtórnych otwartych 25.12.2026.
 * Bez wymyślonych ASIN i cen — linki do wyszukiwania Amazon.
 */

export const SZYBY_GRAPHICS: Record<string, GuideGraphic> = {
  drzwi: {
    id: 'drzwi',
    src: '/szyby-zamki-illustrations/drzwi-regulator.svg',
    alt: 'Ilustracja techniczna drzwi GMT400 w przekroju: szyba w prowadnicach, regulator nożycowy z silniczkiem, siłownik zamka z cięgnami, przełączniki w panelu i wiązka w gumowym przelocie do słupka',
    plate: 'DRZWI — REGULATOR I ZAMEK',
    view: 'Przekrój drzwi',
    caption: 'Silniczek z regulatorem podnosi szybę w prowadnicach, siłownik porusza cięgnami zamka, a cała wiązka przechodzi przez gumowy przelot między drzwiami a słupkiem — to tam przewody pękają od cykli otwierania (manual GM 1999 tom 4, s. 8-1104; forum gmt400.com).',
    legend: ['Szyba i prowadnice (run channel)', 'Regulator z silniczkiem (nity fabryczne)', 'Siłownik zamka i cięgna', 'Wiązka w przelocie drzwi–słupek'],
  },
  obwod: {
    id: 'obwod',
    src: '/szyby-zamki-illustrations/obwod-master.svg',
    alt: 'Ilustracja techniczna obwodu szyb: breaker 30 A, przełącznik główny kierowcy połączony szeregowo z przełącznikami pasażerów, silniczki o odwracanej polaryzacji i wspólna masa przez master switch',
    plate: 'OBWÓD SZYB — MASTER SZEREGOWO',
    view: 'Zasilanie i masa',
    caption: 'Zasilanie po zapłonie (CKT 343, żółty) idzie przez breaker PWR WDO 30 A do master switcha; przełączniki pasażerów dostają prąd przez lockout (CKT 1307), a masa wszystkich silniczków wraca przez master switch do G202 (CKT 150). Dlatego odpięty przełącznik pasażera potrafi unieruchomić szybę także z mastera (s. 8-1123).',
    legend: ['Breaker PWR WDO 30 A (samoczynny)', 'Master switch kierowcy + lockout', 'Przełączniki pasażerów szeregowo', 'Masa G202 przez master switch'],
  },
  wiazka: {
    id: 'wiazka',
    src: '/szyby-zamki-illustrations/wiazka-przelot.svg',
    alt: 'Ilustracja techniczna wiązki w gumowym przelocie drzwi: pęknięte żyły miedziane wewnątrz nieuszkodzonej izolacji, pomiar lampką próbną i żarówką reflektora jako obciążeniem',
    plate: 'WIĄZKA DRZWI — PRZERWANE ŻYŁY',
    view: 'Przelot i test obciążenia',
    caption: 'Klasyka GMT400: miedź pęka wewnątrz izolacji w przelocie drzwi kierowcy. Multimetr pokaże 12 V na kilku włóknach, ale silniczek nie ruszy — rozstrzyga pomiar pod obciążeniem, np. żarówką reflektora (forum gmt400.com).',
    legend: ['Pęknięte żyły pod całą izolacją', 'Gumowy przelot drzwi–słupek', 'Test pod obciążeniem (żarówka)', 'Połączenia poza strefą zginania'],
  },
  zamek: {
    id: 'zamek',
    src: '/szyby-zamki-illustrations/zamek-przekaznik.svg',
    alt: 'Ilustracja techniczna centralnego zamka: przełączniki drzwi, przekaźnik zamka odwracający polaryzację na obwodach 294 i 295, siłowniki w drzwiach oraz wariant luxury z modułem inwersji i BCM',
    plate: 'ZAMEK — PRZEKAŹNIK I POLARYZACJA',
    view: 'LOCK / UNLOCK',
    caption: 'LOCK podaje napięcie na CKT 295 (szary), UNLOCK na CKT 294 (brązowy) — drugi przewód jest wtedy masą. W wersji base przełączniki sterują cewkami przekaźnika (CKT 195/194), w luxury sygnał idzie przez moduł inwersji do BCM (s. 8-1124–8-1125).',
    legend: ['Przełączniki zamka (oba przody)', 'Przekaźnik zamka / BCM (luxury)', 'CKT 295 LOCK · CKT 294 UNLOCK', 'Siłowniki drzwi i cargo'],
  },
};

export const SZYBY_PARTS: GuidePart[] = [
  {
    id: 'regulator-lewy-przod', name: 'Regulator z silniczkiem, przód lewy', number: 'Dorman 741-655',
    fitment: 'zespół regulator+silniczek przednich lewych drzwi, katalogowo 1988–2000 C/K, Tahoe/Yukon; strona i nadwozie do potwierdzenia przed zakupem',
    note: 'Manual 1999 każe wymieniać silniczek w komplecie z regulatorem (s. 8-1104). UWAGA pułapka katalogowa: Dorman 741-644 to GMT800 (Silverado/Suburban 1999–2007), nie GMT400.',
    search: 'Dorman 741-655 window regulator motor GMT400 front left',
  },
  {
    id: 'silniczek-742-142', name: 'Silniczek szyby (sam motor)', number: 'Dorman 742-142',
    fitment: 'katalogowo przód lewy 1988–1999 C1500; katalog ostrzega, że numery bywają odwrócone w niektórych modelach — porównaj stary silniczek i złącze',
    note: 'Sam silniczek to droga tańsza niż komplet, ale manual GM przewiduje wymianę zespołu; regulator z luzami i tak trzeba wymienić w całości.',
    search: 'Dorman 742-142 power window motor Chevrolet C1500',
  },
  {
    id: 'silniczek-742-141', name: 'Silniczek szyby, pozostałe pozycje', number: 'Dorman 742-141',
    fitment: 'katalogowo m.in. tył lewy C1500/Suburban 1995 oraz inne pozycje zależnie od modelu; pozycję potwierdź po starym silniczku, nie z samego rocznika',
    note: 'Tył Suburbana/crew caba bywa trudniejszy w zamiennikach niż przód — najpierw zmierz napięcie na silniczku, potem szukaj części.',
    search: 'Dorman 742-141 power window motor Suburban Tahoe',
  },
  {
    id: 'silownik-zamka-746-014', name: 'Siłownik centralnego zamka', number: 'Dorman 746-014',
    fitment: 'katalogowo m.in. C1500 1988–1995 i 1997–1999 oraz Suburban 1992–1999; wariant zależny od rocznika i pozycji — potwierdź złącze i cięgno',
    note: 'Dla rocznika 1996 katalogi wtórne pokazują inny numer (746-017) — NIEPEWNE, rozstrzyga porównanie starego siłownika i wtyczki.',
    search: 'Dorman 746-014 door lock actuator GMT400 Suburban',
  },
  {
    id: 'master-switch', name: 'Przełącznik główny kierowcy (master + lockout)', number: 'master switch wg rocznika',
    fitment: 'warianty 1988–1994 (stara deska) i 1995+ różnią się obudową i złączami; wersja 4-drzwiowa ma przyciski tylnych szyb — dobieraj po liczbie przycisków i wtyczkach',
    note: 'Master jest w szeregu z pozostałymi szybami i ich masą: jego awaria potrafi wyłączyć kilka szyb naraz (s. 8-1123).',
    search: 'GMT400 master power window switch driver door lockout',
  },
  {
    id: 'przelacznik-pasazera', name: 'Przełącznik szyby pasażera / tylny', number: 'przełącznik wg pozycji',
    fitment: 'osobne warianty przód prawy i tył, inne przed i po 1995; porównaj złącze i kształt klawisza ze starym',
    note: 'Odpięty lub uszkodzony przełącznik pasażera blokuje też sterowanie tą szybą z mastera — obwód jest szeregowy (forum).',
    search: 'GMT400 passenger power window switch rear door',
  },
  {
    id: 'przelacznik-zamka', name: 'Przełącznik centralnego zamka', number: 'przełącznik zamka wg rocznika',
    fitment: 'często wspólny panel z przełącznikiem szyby; wariant zależy od rocznika i wyposażenia (lusterka, lockout)',
    note: 'Zanim kupisz: zamki z drugiego przełącznika i z pilota mówią, czy winny jest klawisz, czy obwód za nim.',
    search: 'GMT400 power door lock switch driver passenger',
  },
  {
    id: 'breaker-30a', name: 'Bezpiecznik samoczynny 30 A (circuit breaker)', number: 'breaker 30 A typ GM',
    fitment: 'srebrny, wtykany jak bezpiecznik: PWR WDO (szyby) i PWR ACC (zamki) w bloku bezpieczników deski, 1999 po 30 A (s. 8-449)',
    note: 'Breaker sam wraca po ostygnięciu. Jeśli wyłącza się cyklicznie, szukaj zwarcia/przeciążenia, a nie większego breakera.',
    search: 'GM circuit breaker 30 amp power window door lock fuse type',
  },
  {
    id: 'przekaznik-zamka', name: 'Przekaźnik centralnego zamka', number: 'przekaźnik zamka wg schematu',
    fitment: 'wersja base: cewki LOCK/UNLOCK sterowane CKT 195/194; luxury steruje BCM — potwierdź wersję wyposażenia przed zakupem',
    note: 'Klikający przekaźnik bez ruchu siłowników kieruje pomiary na CKT 294/295 i masę, nie na wymianę w ciemno.',
    search: 'GMT400 door lock relay Suburban Tahoe C1500',
  },
  {
    id: 'klipsy-panelu', name: 'Klipsy panelu drzwi i folia wodna', number: 'klipsy panelu GMT400',
    fitment: 'klipsy łamią się przy zdejmowaniu panelu; folia wodna (water deflector) ma wrócić szczelna, inaczej woda idzie na dywan',
    note: 'Kup klipsy przed rozbiórką drzwi — panel na połowie klipsów brzęczy i wpuszcza wodę.',
    search: 'GMT400 door panel clips retainers Suburban Tahoe',
  },
  {
    id: 'smar-prowadnice', name: 'Smar silikonowy do prowadnic i rolek', number: 'smar silikonowy w sprayu',
    fitment: 'do filcowych prowadnic szyby (run channel) i rolek regulatora po czyszczeniu; nie zalewaj gumowych uszczelek olejem mineralnym',
    note: 'Wolna szyba to często tarcie, nie silniczek: czyste prowadnice + lekki smar silikonowy (forum, s. 8-1001 momenty kanałów).',
    search: 'silicone spray lubricant window run channel tracks',
  },
  {
    id: 'wiazka-naprawcza', name: 'Przewód naprawczy i złączki do wiązki drzwi', number: 'przewód samochodowy + termokurcz',
    fitment: 'przekrój jak oryginał, połączenia poza strefą zginania przelotu, koszulki termokurczliwe z klejem; kolory zgodne z obwodem ułatwią następną diagnozę',
    note: 'Nie lutuj sztywnego odcinka w samym przelocie — pęknie obok. Wyciągnij zapas z obu stron i łącz tam, gdzie przewód nie pracuje (forum).',
    search: 'automotive wire heat shrink butt connectors door harness repair',
  },
];

export const SZYBY_TOOLS: GuideTool[] = [
  { name: 'Multimetr', search: 'digital multimeter automotive voltage', note: 'Napięcia CKT 343/1307/150 i spadki pod obciążeniem; sam odczyt 12 V bez obciążenia niczego nie dowodzi.' },
  { name: 'Lampka próbna', search: 'automotive test light 12v', note: 'Manual diagnozuje zamki i szyby lampką J 34142-8 — obciąża obwód bardziej niż multimetr.' },
  { name: 'Żarówka reflektora jako obciążenie', search: 'H4 headlight bulb test load automotive', note: 'Forumowy test wiązki: żarówka na wtyczce silniczka pokazuje, czy przewody przenoszą prąd, nie tylko napięcie.' },
  { name: 'Narzędzia do paneli i klipsów', search: 'door panel trim removal tool set', note: 'Panel, folia wodna i moduł drzwi zdejmuj bez łamania klipsów i zaczepów.' },
  { name: 'Wiertarka i wiertła do nitów', search: 'drill bits rivet removal set', note: 'Fabryczny regulator trzymają nity — rozwiercasz je przy wymianie (s. 8-1104).' },
  { name: 'Nitownica / śruby zamienne regulatora', search: 'rivet gun large rivets window regulator bolts', note: 'Manual przewiduje nitownicę J 34940; zamienniki często montuje się na śruby z zestawu.' },
  { name: 'Taśma do podtrzymania szyby', search: 'painters tape window glass hold', note: 'Szybę unieruchom taśmą przez ramę drzwi, zanim odłączysz regulator.' },
  { name: 'Szczotka i środek do styków', search: 'electrical contact cleaner spray', note: 'Styki przełączników i złącza w drzwiach korodują od wilgoci — czyszczenie przed wymianą części.' },
];

export const SZYBY_VALUES: GuideValue[] = [
  { label: 'Breaker szyb PWR WDO (Circuit Breaker B)', value: '30 A, samoczynny', source: 'GM 1999 tom 4, s. 8-449' },
  { label: 'Breaker zamków PWR ACC (Circuit Breaker A)', value: '30 A, samoczynny', source: 'GM 1999 tom 4, s. 8-449' },
  { label: 'Bezpiecznik CIG LTR #13 (przełącznik i przekaźnik zamka)', value: '20 A', source: 'GM 1999 tom 4, s. 8-449' },
  { label: 'Zasilanie master switcha szyb', value: 'CKT 343 (żółty), gorący w RUN', source: 'GM 1999 tom 4, s. 8-1123' },
  { label: 'Zasilanie przełączników pasażerów (przez lockout)', value: 'CKT 1307 (ciemnoniebieski)', source: 'GM 1999 tom 4, s. 8-1123' },
  { label: 'Masa szyb (przez master switch)', value: 'CKT 150 (czarny) do G202', source: 'GM 1999 tom 4, s. 8-1123' },
  { label: 'Silniczek szyby kierowcy', value: 'CKT 164 góra / 165 dół', source: 'GM 1999 tom 4, s. 8-1123' },
  { label: 'Zamek: LOCK / UNLOCK na siłownikach', value: 'CKT 295 (szary) / 294 (brązowy)', source: 'GM 1999 tom 4, s. 8-1124' },
  { label: 'Cewki przekaźnika zamka (base)', value: 'CKT 195 LOCK / 194 UNLOCK', source: 'GM 1999 tom 4, s. 8-1125' },
  { label: 'Automatyczne zamknięcie po zamknięciu drzwi', value: 'ok. 5 s po ostatnich drzwiach', source: 'GM 1999 tom 4, s. 8-1038' },
  { label: 'Śruba zespołu zamka i siłownika', value: '9 N·m', source: 'GM 1999 tom 4, s. 8-1001' },
  { label: 'Śruba kanału szyby (sash channel) / wkręt prowadnicy', value: '6 N·m / 2 N·m', source: 'GM 1999 tom 4, s. 8-1001' },
];

const M = 'Manual GM 1999 C/K Truck tom 4, rozdział 8 Doors';
const F = 'Forum gmt400.com — doświadczenie właścicieli, streszczone własnymi słowami';

export const SZYBY_NODES: Record<string, GuideNode> = {
  S: {
    id: 'S', kind: 'start', title: 'Szyby elektryczne i zamki — co nie działa?',
    short: 'Wybierz objaw. Najpierw test funkcji z manuala, potem pomiary — części kupuj na końcu.',
    graphic: 'drzwi',
    sections: [
      { heading: 'Zasada tego przewodnika', body: ['Szyby i zamki GMT400 to proste obwody odwracanej polaryzacji, ale połączone szeregowo przez przełącznik kierowcy. Dlatego jeden odpięty klawisz albo pęknięty przewód w przelocie drzwi potrafi udawać awarię silniczka. Idziemy od objawu przez pomiary pod obciążeniem do finału.'], bullets: ['Mechanika drzwi (zawiasy, striker, opadanie) jest w przewodniku Drzwi — tu elektryka i regulator.', 'Masy nadwozia i spadki napięcia ogólnie opisuje Elektryka i masy.', 'Pilot i programowanie RKE opisuje Passlock + RKE/BCM.'] },
      { heading: 'Bezpieczeństwo', bullets: ['Przy pracy wewnątrz drzwi kierowcy odłącz przełącznik szyby: funkcja express down opuszcza szybę bardzo szybko i może przyciąć rękę (ostrzeżenie manuala).', 'Przed rozwiercaniem nitów regulatora unieruchom szybę taśmą i odłącz minus akumulatora.', 'Nie trzymaj klawisza zamka/szyby wciśniętego na siłę: wbudowany breaker silniczka otworzy obwód i wróci po ostygnięciu — to ochrona, nie usterka.'] },
    ],
    links: [
      { href: '/poradniki/drzwi', label: 'Przewodnik: opadające drzwi i mechanika zamka' },
      { href: '/poradniki/elektryka-masy', label: 'Przewodnik: elektryka i masy' },
      { href: '/diagnoza', label: 'Diagnoza objawów' },
    ],
    answers: [
      { label: 'A1 · Żadna szyba nie działa', next: 'A1' },
      { label: 'A2 · Jedna szyba martwa', next: 'A2' },
      { label: 'A3 · Szyba działa wolno / staje', next: 'A3' },
      { label: 'A4 · Zamki nie działają wcale', next: 'A4' },
      { label: 'A5 · Jeden zamek słaby lub martwy', next: 'A5' },
      { label: 'A6 · Działa tylko z jednego przełącznika', next: 'A6' },
      { label: 'A7 · Szyba opada, hałasuje, express/RAP', next: 'A7' },
      { label: 'I1 · Jak działa układ szyb', next: 'I1' },
    ],
    sources: [`${M}, s. 8-1037 (system check), 8-1122–8-1123 (działanie)`],
  },
  A1: {
    id: 'A1', kind: 'question', title: 'Żadna szyba nie działa',
    short: 'Wspólne zasilanie, breaker 30 A, master switch albo jego masa. Zamki działają?',
    level: 'każdy', graphic: 'obwod',
    sections: [
      { heading: 'Co jest wspólne dla wszystkich szyb', bullets: ['Breaker PWR WDO 30 A i zasilanie CKT 343 (żółty) gorące w RUN.', 'Master switch kierowcy — przez niego idzie też masa wszystkich silniczków do G202 (CKT 150).', 'Wiązka drzwi kierowcy w przelocie do słupka.'] },
      { heading: 'Pierwsze rozróżnienie', body: ['Jeśli zamki i lusterka działają, a szyby nie — podejrzenie pada na breaker szyb, CKT 343 i master. Jeśli martwe jest wszystko w drzwiach kierowcy, najpierw wiązka przelotu. Pamiętaj, że szyby fabrycznie działają po zapłonie (RUN); w wersjach z RAP mogą działać jeszcze po wyłączeniu do otwarcia drzwi — brak działania na wyłączonym zapłonie to nie awaria.'] },
    ],
    answers: [
      { label: 'T2 · Sprawdź breakery i bezpieczniki', next: 'T2' },
      { label: 'T1 · Test funkcji krok po kroku', next: 'T1' },
      { label: 'T4 · Podejrzewam wiązkę przelotu', next: 'T4' },
    ],
    sources: [`${M}, s. 8-449, 8-1123`],
  },
  A2: {
    id: 'A2', kind: 'question', title: 'Jedna szyba martwa, reszta działa',
    short: 'Przełącznik tej szyby, jej silniczek albo przewody do tych drzwi. Czy słychać silniczek?',
    level: 'każdy', graphic: 'drzwi',
    sections: [
      { heading: 'Szybkie rozróżnienie', bullets: ['Działa z mastera, nie działa z własnego klawisza (albo odwrotnie) → przełącznik/lockout, idź do A6.', 'Cisza z obu klawiszy → napięcie na wtyczce silniczka pod obciążeniem (T3), potem test silniczka (T5).', 'Silniczek buczy/warcży, szyba stoi → mechanika regulatora albo zerwane zęby, idź do T6.', 'Działa po poruszeniu drzwiami/przelotem → pęknięte żyły wiązki (T4).'] },
      { heading: 'Pułapka szeregowego obwodu', body: ['Przełącznik pasażera jest w szeregu z masterem: odpięty albo uszkodzony klawisz pasażera blokuje sterowanie tą szybą także z drzwi kierowcy. Zanim wymienisz silniczek, upewnij się, że oba przełączniki są wpięte i sprawne — właściciele opisują dokładnie taki przypadek po wymianie części w ciemno.'] },
    ],
    answers: [
      { label: 'T3 · Pomiar napięcia na silniczku', next: 'T3' },
      { label: 'A6 · Działa tylko z jednego klawisza', next: 'A6' },
      { label: 'T6 · Silniczek słychać, szyba stoi', next: 'T6' },
      { label: 'T4 · Reaguje na ruch drzwi', next: 'T4' },
    ],
    sources: [`${M}, s. 8-1037, 8-1123`, F],
  },
  A3: {
    id: 'A3', kind: 'question', title: 'Wolna szyba — w górę wolniej niż w dół',
    short: 'Tarcie prowadnic, spadek napięcia na stykach/wiązce albo zużyty silniczek. Mierz, nie zgaduj.',
    level: 'z narzędziami', graphic: 'drzwi',
    sections: [
      { heading: 'Trzy przyczyny, jeden test', body: ['Właściciele opisują szyby schodzące 15–20 s. Sam grubszy przewód nie pomaga: winne bywa tarcie rolek i prowadnic, opór styków przełączników i wiązki oraz zużyty silniczek. Rozstrzyga pomiar napięcia na silniczku pod obciążeniem porównany z napięciem akumulatora oraz próba po czyszczeniu prowadnic.'] },
      { heading: 'Kolejność prac', bullets: ['Zmierz napięcie na wtyczce silniczka podczas ruchu (T3). Duży spadek względem akumulatora = opór w drodze: styki, przełączniki, wiązka.', 'Wyczyść i lekko nasmaruj prowadnice oraz rolki regulatora (T6).', 'Dopiero gdy napięcie jest dobre, a szyba dalej wolna — silniczek/regulator (R4).'] },
    ],
    answers: [
      { label: 'T3 · Pomiar napięcia pod obciążeniem', next: 'T3' },
      { label: 'T6 · Prowadnice, rolki, smarowanie', next: 'T6' },
      { label: 'I1 · Dlaczego master ma znaczenie', next: 'I1' },
    ],
    sources: [`${M}, s. 8-1122–8-1123`, F],
  },
  A4: {
    id: 'A4', kind: 'question', title: 'Centralny zamek nie działa wcale',
    short: 'Breaker PWR ACC 30 A, bezpiecznik CIG LTR #13, przekaźnik/BCM albo wspólna masa.',
    level: 'każdy', graphic: 'zamek',
    sections: [
      { heading: 'Zasilania zamka (1999)', bullets: ['Siłowniki zasila breaker PWR ACC 30 A przez przekaźnik (CKT 540, pomarańczowy).', 'Przełączniki i moduł zamka zasila bezpiecznik CIG LTR #13 20 A (CKT 640, pomarańczowy) — wspólny m.in. z zapalniczką.', 'Dlatego martwa zapalniczka + martwe zamki to wskazówka, nie zbieg okoliczności.'] },
      { heading: 'Co słychać', bullets: ['Klik przekaźnika bez ruchu → pomiary CKT 294/295 na siłowniku (T8).', 'Cisza z obu przełączników i pilota → zasilania i masa przekaźnika/BCM (T2, T8).', 'Działa z pilota, nie z klawiszy (lub odwrotnie) → rozróżnij wersję base/luxury (I2).'] },
    ],
    answers: [
      { label: 'T2 · Breakery i bezpieczniki', next: 'T2' },
      { label: 'T8 · Pomiary obwodu zamka', next: 'T8' },
      { label: 'I2 · Base czy luxury (BCM)?', next: 'I2' },
    ],
    sources: [`${M}, s. 8-449, 8-1124–8-1125`],
  },
  A5: {
    id: 'A5', kind: 'question', title: 'Jeden zamek słaby, buczy albo martwy',
    short: 'Siłownik, cięgna/zamek mechaniczny albo przewody do tych drzwi. Ręcznie działa lekko?',
    level: 'z narzędziami', graphic: 'zamek',
    sections: [
      { heading: 'Najpierw mechanika', body: ['Jeśli bolec zamka ręcznie chodzi ciężko, siłownik nie ma szans — najpierw zamek, cięgna i striker z przewodnika Drzwi. Jeśli ręcznie lekko, a elektrycznie słabo: napięcie na siłowniku pod obciążeniem i test bezpośredniego zasilania (T9).'] },
      { heading: 'Objawy siłownika', bullets: ['Buczenie bez ruchu, ruch tylko w jedną stronę, działanie po kilku próbach — typowy zużyty siłownik albo opór cięgien.', 'Działa po poruszeniu przelotem drzwi — wiązka (T4).', 'Tylne drzwi cargo: siłownik działa tylko przy w pełni zamkniętych drzwiach, przez kontaktory na słupku (I2).'] },
    ],
    links: [{ href: '/poradniki/drzwi', label: 'Przewodnik: mechanika zamka i striker' }],
    answers: [
      { label: 'T9 · Test siłownika na stole', next: 'T9' },
      { label: 'T8 · Pomiary CKT 294/295', next: 'T8' },
      { label: 'T4 · Wiązka przelotu drzwi', next: 'T4' },
    ],
    sources: [`${M}, s. 8-1037–8-1038, 8-1124`],
  },
  A6: {
    id: 'A6', kind: 'question', title: 'Działa tylko z jednego przełącznika',
    short: 'Lockout włączony, styki klawisza albo szeregowy obwód master–pasażer.',
    level: 'każdy', graphic: 'obwod',
    sections: [
      { heading: 'Lockout najpierw', body: ['Przycisk blokady szyb (lockout) w master switchu odcina zasilanie CKT 1307 przełączników pasażerów — szyby pasażerów działają wtedy tylko z drzwi kierowcy. To funkcja, nie awaria; sprawdź ją, zanim rozbierzesz drzwi.'] },
      { heading: 'Gdy lockout jest wyłączony', bullets: ['Z mastera działa, z własnego klawisza nie → zasilanie CKT 1307 albo styki klawisza pasażera (T7).', 'Z własnego działa, z mastera nie → styki mastera dla tej szyby; masa i tak wraca przez master (T7).', 'Po wymianie/odpięciu klawisza przestała działać też z mastera → obwód szeregowy: klawisz musi być wpięty (A2).'] },
    ],
    answers: [
      { label: 'T7 · Test przełączników i lockoutu', next: 'T7' },
      { label: 'T3 · Pomiary napięć CKT 343/1307', next: 'T3' },
    ],
    sources: [`${M}, s. 8-1123`, F],
  },
  A7: {
    id: 'A7', kind: 'question', title: 'Szyba opada, hałasuje, express down i RAP',
    short: 'Luzy regulatora, krzywa szyba, a czasem normalna funkcja. Rozróżnij przed rozbiórką.',
    level: 'z narzędziami', graphic: 'drzwi',
    sections: [
      { heading: 'Mechaniczne objawy', bullets: ['Szyba opada sama albo przekrzywia się przy podnoszeniu → rolki, ramiona regulatora, prowadnice (T6, R9).', 'Stukanie w drzwiach przy ruchu szyby → luźne nity/śruby regulatora, urwane mocowanie kanału szyby.', 'Zgrzyt i zatrzymywanie w jednym miejscu → przeszkoda w prowadnicy albo wygięty regulator; wbudowany breaker silniczka otworzy obwód przy przeciążeniu i wróci po ostygnięciu.'] },
      { heading: 'Funkcje, które udają awarię', bullets: ['Express down: szyba kierowcy zjeżdża sama po mocniejszym wciśnięciu klawisza — przy pracy w drzwiach odłącz przełącznik (ostrzeżenie manuala).', 'RAP (wersje z BCM): szyby i radio mogą działać po wyłączeniu zapłonu do otwarcia drzwi. Jeśli działają zawsze, szukaj zwarcia/zasilania, nie silniczka.'] },
    ],
    answers: [
      { label: 'T6 · Mechanika regulatora i prowadnic', next: 'T6' },
      { label: 'R9 · Regulacja szyby i prowadnic', next: 'R9' },
      { label: 'I3 · Warianty rocznikowe i wyposażenie', next: 'I3' },
    ],
    sources: [`${M}, s. 8-1122, ostrzeżenie Express Window Down`],
  },
  I1: {
    id: 'I1', kind: 'info', title: 'Jak działa układ szyb GMT400',
    short: 'Odwracana polaryzacja, master szeregowo, masa przez master, breaker w każdym silniczku.',
    graphic: 'obwod',
    sections: [
      { heading: 'Zasada', body: ['Każdą szybę napędza silniczek o magnesach trwałych. Kierunek zależy od polaryzacji: przełącznik podaje napięcie na jeden przewód silniczka, drugi łączy z masą. Dla szyby kierowcy manual 1999 podaje CKT 164 (góra) i 165 (dół); prawy przód 666/667, a obwody po stronie mastera 166/167.'] },
      { heading: 'Master szeregowo', bullets: ['Zasilanie: breaker PWR WDO 30 A → CKT 343 (żółty, RUN) → master switch.', 'Pasażerowie: zasilanie przez lockout CKT 1307 (ciemnoniebieski).', 'Masa wszystkich silniczków wraca przez styki mastera do G202 (CKT 150, czarny) — dlatego master i jego wiązka są krytyczne dla każdej szyby.', 'W spoczynku oba przewody silniczka pasażera są umasowane przez styki obu przełączników; ruch zaczyna się, gdy jeden z nich poda napięcie.'] },
      { heading: 'Ochrona', body: ['Każdy silniczek ma wbudowany breaker: otwiera obwód przy przeszkodzie albo trzymaniu klawisza po dojechaniu do końca i sam wraca po ostygnięciu. Cykliczne wyłączanie co kilkanaście sekund przy trzymanym klawiszu to zwykle ta ochrona albo zwarcie — rozróżnij pomiarem.'] },
    ],
    links: [
      { href: '/schematy', label: 'Schematy i bezpieczniki' },
      { href: '/poradniki/elektryka-masy', label: 'Przewodnik: elektryka i masy' },
    ],
    answers: [
      { label: 'T1 · Test funkcji z manuala', next: 'T1' },
      { label: 'I2 · Jak działają zamki', next: 'I2' },
      { label: 'S · Wróć do objawów', next: 'S' },
    ],
    sources: [`${M}, s. 8-1122–8-1123`],
  },
  I2: {
    id: 'I2', kind: 'info', title: 'Jak działają zamki: base i luxury',
    short: 'Ta sama polaryzacja 294/295, inne sterowanie: przekaźnik albo BCM.',
    graphic: 'zamek',
    sections: [
      { heading: 'Wspólna część', body: ['LOCK podaje napięcie na CKT 295 (szary), masa wraca CKT 294 (brązowy); UNLOCK odwraca polaryzację. Siłowniki mają wbudowane breakery — trzymanie klawisza zamka otworzy obwód do ostygnięcia. Ręczne zamykanie każdego zamka działa niezależnie.'] },
      { heading: 'Base (bez BCM)', bullets: ['Przełączniki zasilane z CIG LTR #13 (CKT 640) sterują cewkami przekaźnika zamka: CKT 195 (jasnoniebieski) LOCK, 194 (biały) UNLOCK.', 'Przekaźnik dostaje moc z breakera PWR ACC (CKT 540), masę z G202; moduł zamka (cargo) masę z G400.', 'Moduł zamka domyka drzwi cargo po ich zamknięciu, jeśli komenda LOCK padła przy otwartych.'] },
      { heading: 'Luxury (BCM)', bullets: ['Przełączniki idą do modułu inwersji, który zamienia sygnał napięciowy na masowy dla BCM (CKT 244/245).', 'BCM steruje przekaźnikiem (cewki CKT 780/781), osobno odblokowuje drzwi kierowcy (CKT 694) i cargo (przekaźnik cargo, CKT 253).', 'Lockout mode: przy kluczyku w stacyjce i otwartych drzwiach kierowcy BCM nie pozwoli zamknąć drzwi klawiszem — to funkcja przeciw zatrzaśnięciu kluczyków (system check s. 8-1038).'] },
      { heading: 'Drzwi cargo', body: ['Siłownik jest w prawych drzwiach cargo i działa tylko przy w pełni zamkniętych drzwiach — prąd idzie przez kontaktory na otworze nadwozia i drzwiach. Brudne/utlenione kontaktory to osobny, prosty punkt kontroli.'] },
    ],
    links: [
      { href: '/poradniki/passlock-rke-bcm', label: 'Przewodnik: Passlock + RKE/BCM (pilot)' },
      { href: '/schematy', label: 'Schematy i bezpieczniki' },
    ],
    answers: [
      { label: 'T8 · Pomiary obwodu zamka', next: 'T8' },
      { label: 'I3 · Warianty rocznikowe', next: 'I3' },
      { label: 'S · Wróć do objawów', next: 'S' },
    ],
    sources: [`${M}, s. 8-1037–8-1038, 8-1124–8-1125`],
  },
  I3: {
    id: 'I3', kind: 'info', title: 'Warianty: roczniki, nadwozia, wyposażenie',
    short: '1988–1994 stara deska, 1995+ nowa; 2 czy 4 drzwi; base czy luxury. Dobieraj części po aucie.',
    sections: [
      { heading: 'Co się zmienia', bullets: ['Przełączniki i panele drzwi różnią się między starą deską 1988–1994 a nową 1995+ — kształt klawiszy i złącza nie są wymienne bez przeróbek.', 'Wiązka drzwi 2-drzwiowych różni się od 4-drzwiowej (tylne szyby, lockout) — dawca wiązki musi mieć tę samą liczbę drzwi (forum).', 'Breakery szyb/zamków w bloku deski właściciele wskazują od 1995; we wcześniejszych autach szukaj ich wg schematu rocznika — NIEPEWNE bez schematu konkretnego auta.', 'Luxury (BCM, RAP, lockout mode, osobne odblokowanie kierowcy) diagnozuj inaczej niż base z samym przekaźnikiem (I2).'] },
      { heading: 'Pułapki katalogowe', bullets: ['Dorman 741-644/741-645 to regulatory GMT800 (1999–2007), nie GMT400 — rocznik 1999 w katalogu dotyczy Silverado, nie C/K.', 'Numery silniczków 742-141/742-142 bywają odwrócone pozycjami — porównaj stary silniczek.', 'Siłownik zamka dla 1996 katalogi pokazują inny niż dla sąsiednich lat — rozstrzyga wtyczka i cięgno.'] },
    ],
    links: [
      { href: '/poradniki/zamiennosc', label: 'Przewodnik: zamienność części' },
      { href: '/poradniki/gdzie-kupic', label: 'Przewodnik: gdzie kupić części' },
      { href: '/katalog-czesci', label: 'Katalog części' },
    ],
    answers: [
      { label: 'T1 · Test funkcji', next: 'T1' },
      { label: 'S · Wróć do objawów', next: 'S' },
    ],
    sources: [`${M}, s. 8-1124–8-1125`, F, 'Katalogi wtórne otwarte 25.12.2026 (Dorman 741-644/655, 742-141/142, 746-014/017)'],
  },
  T1: {
    id: 'T1', kind: 'check', title: 'Test funkcji (system check z manuala)',
    short: 'Każda szyba z mastera i z własnego klawisza; zamki z obu stron. Zapisz wynik.',
    level: 'każdy',
    sections: [
      { heading: 'Szyby', steps: ['Zapłon w RUN. Każdą szybę opuść i podnieś z master switcha kierowcy — ruch ma być cichy i płynny, bez zacinania i hałasów mechanicznych.', 'Powtórz każdą szybą z jej własnego przełącznika (lockout wyłączony).', 'Zanotuj: która szyba, z którego klawisza, w którą stronę, czy słychać silniczek.'] },
      { heading: 'Zamki', steps: ['Zamknij wszystkie drzwi. LOCK i UNLOCK z przełącznika kierowcy, potem pasażera — wszystkie siłowniki mają pracować razem.', 'Wersja z cargo: po komendzie przy otwartych drzwiach cargo zamki domykają się ok. 5 s po zamknięciu ostatnich drzwi.', 'Luxury: kluczyk w stacyjce + otwarte drzwi kierowcy = klawisz LOCK nie zamknie drzwi (lockout mode).'] },
    ],
    answers: [
      { label: 'Żadna szyba — T2 zasilania', next: 'T2' },
      { label: 'Jedna szyba — T3 pomiary', next: 'T3' },
      { label: 'Wolna/hałasuje — T6 mechanika', next: 'T6' },
      { label: 'Zamki martwe — T8 pomiary', next: 'T8' },
      { label: 'Wszystko działa — finał R1', next: 'R1' },
    ],
    sources: [`${M}, s. 8-1037–8-1038`],
  },
  T2: {
    id: 'T2', kind: 'check', title: 'Breakery i bezpieczniki: PWR WDO, PWR ACC, CIG LTR',
    short: 'Srebrne breakery 30 A wyglądają jak bezpieczniki i same wracają po ostygnięciu.',
    level: 'każdy', graphic: 'obwod',
    sections: [
      { heading: 'Co sprawdzić (1999)', bullets: ['PWR WDO Circuit Breaker B 30 A — szyby.', 'PWR ACC Circuit Breaker A 30 A — zamki, keyless, fotel elektryczny.', 'CIG LTR #13 20 A — przełącznik i przekaźnik zamka, zapalniczka.', 'Napięcie po obu stronach breakera lampką próbną, zapłon w RUN dla szyb.'] },
      { heading: 'Interpretacja', bullets: ['Breaker gorący i cyklicznie wyłączający obwód = przeciążenie/zwarcie w drzwiach, nie „słaby breaker”. Nie zakładaj większego.', 'Brak napięcia przed breakerem = zasilanie bloku bezpieczników, idź do Elektryka i masy / schematów.', 'Po ostygnięciu obwód wraca na chwilę i znów gaśnie przy ruchu szyby = silniczek bierze za dużo prądu albo przewód zwiera w przelocie (T4/T5).'] },
    ],
    partIds: ['breaker-30a'],
    toolNames: ['Lampka próbna', 'Multimetr'],
    links: [
      { href: '/schematy', label: 'Schematy i bezpieczniki' },
      { href: '/poradniki/elektryka-masy', label: 'Przewodnik: elektryka i masy' },
    ],
    answers: [
      { label: 'Zasilanie wraca — finał R1', next: 'R1' },
      { label: 'Wyłącza się cyklicznie — T4 wiązka', next: 'T4' },
      { label: 'Zasilanie jest, szyby martwe — T3', next: 'T3' },
    ],
    sources: [`${M}, s. 8-449`, F],
  },
  T3: {
    id: 'T3', kind: 'check', title: 'Pomiary napięć pod obciążeniem',
    short: 'Multimetr bez obciążenia kłamie. Lampka/żarówka na wtyczce silniczka rozstrzyga.',
    level: 'z narzędziami', graphic: 'wiazka',
    sections: [
      { heading: 'Dlaczego pod obciążeniem', body: ['Pęknięty przewód trzymany na kilku włóknach pokaże multimetrowi 12 V, ale prądu dla silniczka nie przeniesie. Właściciele używają żarówki reflektora jako obciążenia na wtyczce silniczka: świeci jasno przy klawiszu góra/dół = obwód przenosi prąd; przygasa/nie świeci = opór w drodze.'] },
      { heading: 'Punkty pomiaru', steps: ['Master: CKT 343 (żółty) do masy — napięcie akumulatora w RUN.', 'Masa mastera: CKT 150 (czarny) do G202 — spadek pod obciążeniem ma być mały; duży = masa/styki.', 'Pasażerowie: CKT 1307 za lockoutem; brak przy wyłączonym lockoucie = master/lockout.', 'Wtyczka silniczka: napięcie między oboma przewodami przy ruchu góra i dół (polaryzacja się odwraca), porównaj z napięciem akumulatora w tej samej chwili.'] },
      { heading: 'Wnioski', bullets: ['Pełne napięcie na silniczku + cisza = silniczek (T5/R4).', 'Napięcie wyraźnie niższe pod obciążeniem = styki przełączników, wiązka przelotu albo masa (T4/T7).', 'Brak napięcia tylko w jedną stronę = styk klawisza dla tego kierunku.'] },
    ],
    toolNames: ['Multimetr', 'Lampka próbna', 'Żarówka reflektora jako obciążenie'],
    answers: [
      { label: 'Napięcie dobre, silniczek milczy — T5', next: 'T5' },
      { label: 'Duży spadek napięcia — T4 wiązka', next: 'T4' },
      { label: 'Brak CKT 1307 / jedna strona — T7', next: 'T7' },
    ],
    sources: [`${M}, s. 8-1123`, F],
  },
  T4: {
    id: 'T4', kind: 'check', title: 'Wiązka drzwi: gumowy przelot do słupka',
    short: 'Najczęstszy winowajca martwych szyb i zamków drzwi kierowcy. Żyły pękają pod izolacją.',
    level: 'z narzędziami', graphic: 'wiazka',
    sections: [
      { heading: 'Jak sprawdzić', steps: ['Zdejmij gumowy przelot między drzwiami a słupkiem i obejrzyj przewody; pęknięta miedź często kryje się pod całą izolacją — wyczujesz miękkie, „gumowe” miejsce.', 'Poruszaj wiązką przy włączonej szybie/zamku: przerywanie przy ruchu drzwi potwierdza przelot.', 'Pomiar ciągłości rób pod obciążeniem (T3) albo ciągnąc lekko każdy przewód — zerwany wyjdzie z izolacji.'] },
      { heading: 'Jak naprawić trwale', bullets: ['Wyciągnij zapas przewodu ze słupka i z drzwi (odepnij złącza w kick panelu/drzwiach), żeby połączenia wypadły poza strefą zginania.', 'Wymień uszkodzony odcinek przewodem o tym samym przekroju; złączki zaciskane + termokurcz z klejem albo lut + termokurcz, nigdy skrętka z taśmą w przelocie.', 'Sprawdź sąsiednie przewody: skoro jeden pękł, inne są w podobnym stanie. Dawca wiązki musi mieć tę samą liczbę drzwi.'] },
    ],
    partIds: ['wiazka-naprawcza'],
    toolNames: ['Lampka próbna', 'Żarówka reflektora jako obciążenie', 'Narzędzia do paneli i klipsów'],
    answers: [
      { label: 'Naprawione i działa — finał R2', next: 'R2' },
      { label: 'Wiązka cała — T7 przełączniki', next: 'T7' },
      { label: 'Wiązka cała, zamek martwy — T8', next: 'T8' },
    ],
    sources: [F, `${M}, s. 8-1123 (obwody mastera)`],
  },
  T5: {
    id: 'T5', kind: 'check', title: 'Test silniczka szyby bezpośrednim zasilaniem',
    short: 'Dwa przewody z akumulatora na wtyczkę silniczka, obie polaryzacje. Krótko i ostrożnie.',
    level: 'z narzędziami',
    sections: [
      { heading: 'Wykonanie', steps: ['Odepnij wtyczkę silniczka. Podaj +12 V i masę z akumulatora (przewód z bezpiecznikiem) na oba styki silniczka — szyba ma ruszyć w jedną stronę.', 'Zamień polaryzację — ruch w drugą stronę. Nie trzymaj zasilania po dojechaniu do końca: wbudowany breaker otworzy obwód.', 'Słaby/wolny ruch przy pełnym napięciu i czystych prowadnicach = zużyty silniczek albo regulator.'] },
      { heading: 'Bezpieczeństwo', bullets: ['Ręce z dala od regulatora i szyby; express down nie działa przy odpiętym klawiszu, ale silniczek ma siłę przyciąć palce.', 'Iskrzenie i grzanie przewodu testowego = zwarcie w silniczku, przerwij test.'] },
    ],
    toolNames: ['Multimetr', 'Taśma do podtrzymania szyby'],
    answers: [
      { label: 'Silniczek martwy/słaby — finał R4', next: 'R4' },
      { label: 'Na stole działa szybko — T3/T4 obwód', next: 'T3' },
      { label: 'Działa, ale mechanika stawia opór — T6', next: 'T6' },
    ],
    sources: [`${M}, s. 8-1122`, F],
  },
  T6: {
    id: 'T6', kind: 'check', title: 'Mechanika: prowadnice, rolki, regulator',
    short: 'Tarcie udaje słaby silniczek. Panel w dół, czyszczenie, smar, oględziny nitów i rolek.',
    level: 'z narzędziami', graphic: 'drzwi',
    sections: [
      { heading: 'Rozbiórka bez szkód', steps: ['Odłącz minus, zdejmij panel drzwi i folię wodną; w drzwiach kierowcy odłącz przełącznik szyby (express down).', 'Obejrzyj rolki regulatora, ramiona, nity mocujące i kanał szyby (sash channel); luzy i pęknięte rolki dają przekrzywianie i stukanie.', 'Wyczyść filcowe prowadnice i rolki, lekko nasmaruj smarem silikonowym; stary, twardy smar usuń.'] },
      { heading: 'Ocena', bullets: ['Szyba po smarowaniu wyraźnie szybsza = tarcie było przyczyną (R5).', 'Regulator wygięty, rolki starte, nity luźne = wymiana zespołu (R4); manual nie przewiduje serwisu samego silniczka.', 'Szyba krzywo w prowadnicach = regulacja kanałów (R9), momenty: sash channel 6 N·m, wkręt prowadnicy 2 N·m.'] },
    ],
    partIds: ['smar-prowadnice', 'klipsy-panelu'],
    toolNames: ['Narzędzia do paneli i klipsów', 'Taśma do podtrzymania szyby'],
    links: [{ href: '/poradniki/wnetrze', label: 'Przewodnik: wnętrze i panele drzwi' }],
    answers: [
      { label: 'Po smarowaniu dobrze — finał R5', next: 'R5' },
      { label: 'Regulator zużyty — finał R4', next: 'R4' },
      { label: 'Szyba krzywo — finał R9', next: 'R9' },
    ],
    sources: [`${M}, s. 8-1001, 8-1104–8-1106`, F],
  },
  T7: {
    id: 'T7', kind: 'check', title: 'Przełączniki: master, pasażer, lockout',
    short: 'Styki korodują od wilgoci. Czyszczenie i pomiary przed zakupem panelu klawiszy.',
    level: 'z narzędziami', graphic: 'obwod',
    sections: [
      { heading: 'Testy', steps: ['Lockout wyłączony? Pasażerowie dostają zasilanie CKT 1307 tylko przy wyłączonej blokadzie.', 'Na masterze: CKT 343 zasilanie, CKT 150 masa; wyjścia na każdą szybę przy klawiszach góra/dół.', 'Na klawiszu pasażera: zasilanie 1307, wyjścia na silniczek; pamiętaj, że masa wraca przez master, więc mierz między przewodami silniczka, nie do nadwozia.'] },
      { heading: 'Naprawa czy wymiana', bullets: ['Utlenione styki i złącza wyczyść środkiem do styków i sprawdź docisk pinów — wilgoć w drzwiach to norma.', 'Wypalone styki mastera (kilka szyb słabych naraz) = wymiana mastera; dobierz wariant rocznika i liczby drzwi (I3).', 'Po każdej wymianie klawisza przetestuj szybę z obu przełączników (obwód szeregowy).'] },
    ],
    partIds: ['master-switch', 'przelacznik-pasazera', 'przelacznik-zamka'],
    toolNames: ['Multimetr', 'Szczotka i środek do styków'],
    answers: [
      { label: 'Master winny — finał R3', next: 'R3' },
      { label: 'Klawisz pasażera winny — finał R3', next: 'R3' },
      { label: 'Przełączniki dobre — T4 wiązka', next: 'T4' },
    ],
    sources: [`${M}, s. 8-1123`, F],
  },
  T8: {
    id: 'T8', kind: 'check', title: 'Pomiary obwodu zamka: 294/295, przekaźnik, BCM',
    short: 'Lampka próbna na siłowniku przy LOCK/UNLOCK mówi, czy winny jest obwód, czy siłownik.',
    level: 'z narzędziami', graphic: 'zamek',
    sections: [
      { heading: 'Na wtyczce siłownika', steps: ['Lampka próbna między CKT 295 (szary) a 294 (brązowy): ma świecić przy LOCK i przy UNLOCK (polaryzacja odwrotna, lampce to obojętne).', 'Świeci jasno, siłownik milczy = siłownik/cięgna (T9/R6). Przygasa = opór w wiązce przelotu albo stykach (T4).', 'Nie świeci = cofnij się do przekaźnika/BCM i zasilania.'] },
      { heading: 'Przekaźnik i sterowanie (base)', bullets: ['Zasilanie przekaźnika CKT 540 z breakera PWR ACC 30 A, masa CKT 150 do G202.', 'Cewki: CKT 195 przy LOCK, 194 przy UNLOCK, z przełączników zasilanych CIG LTR #13 (CKT 640).', 'Luxury: sygnały przełączników idą przez moduł inwersji do BCM; brak reakcji przy sprawnych zasilaniach i masach BCM = warsztat/skaner (R7/R8), nie wymiana BCM w ciemno.'] },
    ],
    partIds: ['przekaznik-zamka', 'breaker-30a'],
    toolNames: ['Lampka próbna', 'Multimetr'],
    links: [{ href: '/poradniki/passlock-rke-bcm', label: 'Przewodnik: Passlock + RKE/BCM' }],
    answers: [
      { label: 'Napięcie na siłowniku dobre — T9', next: 'T9' },
      { label: 'Brak sterowania przekaźnika — finał R7', next: 'R7' },
      { label: 'Przygasa pod obciążeniem — T4', next: 'T4' },
      { label: 'Podejrzenie BCM — finał R8 warsztat', next: 'R8' },
    ],
    sources: [`${M}, s. 8-1041 (diagnostyka zamka), 8-1124–8-1125`],
  },
  T9: {
    id: 'T9', kind: 'check', title: 'Test siłownika zamka bezpośrednim zasilaniem',
    short: 'Krótki impuls 12 V w obie strony. Siłownik nie jest do pracy ciągłej.',
    level: 'z narzędziami',
    sections: [
      { heading: 'Wykonanie', steps: ['Odepnij wtyczkę siłownika, podaj +12 V i masę krótkim impulsem na jego styki — bolec ma wykonać pełny skok.', 'Zamień polaryzację — skok w drugą stronę. Dłuższe trzymanie otworzy wbudowany breaker siłownika.', 'Słaby skok przy pełnym napięciu i lekkich cięgnach = zużyty siłownik (R6). Pełny skok na stole = obwód auta (T8/T4).'] },
      { heading: 'Mechanika przy okazji', bullets: ['Sprawdź cięgna, klipsy cięgien i lekkość zamka ręcznie; ciężki zamek wymień/napraw wg przewodnika Drzwi, moment śruby zespołu zamka i siłownika 9 N·m.'] },
    ],
    links: [{ href: '/poradniki/drzwi', label: 'Przewodnik: mechanika zamka' }],
    answers: [
      { label: 'Siłownik słaby/martwy — finał R6', next: 'R6' },
      { label: 'Na stole dobry — T8 obwód auta', next: 'T8' },
    ],
    sources: [`${M}, s. 8-1001, 8-1124`],
  },
  R1: {
    id: 'R1', kind: 'solution', title: 'Finał: zasilanie i breakery przywrócone',
    short: 'Szyby/zamki działają po naprawie zasilania. Przetestuj wszystkie funkcje i obciążenie.',
    level: 'każdy',
    sections: [
      { heading: 'Zamknięcie naprawy', steps: ['Pełny test funkcji T1: każda szyba z obu klawiszy, zamki z obu stron i pilota.', 'Kilka cykli góra/dół pod rząd: breaker nie może wyłączać obwodu przy sprawnym silniczku.', 'Jeśli breaker znów wyłącza — to nie finał: szukaj zwarcia w przelocie (T4) albo przeciążonego silniczka (T5).'] },
    ],
    partIds: ['breaker-30a'],
    links: [{ href: '/schematy', label: 'Schematy i bezpieczniki' }],
    answers: [{ label: 'S · Wróć do startu', next: 'S' }],
    sources: [`${M}, s. 8-449, 8-1037`],
  },
  R2: {
    id: 'R2', kind: 'solution', title: 'Finał: wiązka drzwi naprawiona',
    short: 'Połączenia poza strefą zginania, przelot szczelny, funkcje sprawdzone przy ruchu drzwi.',
    level: 'z narzędziami',
    sections: [
      { heading: 'Zamknięcie naprawy', steps: ['Przetestuj szyby, zamki, lusterka i głośnik przy otwieraniu/zamykaniu drzwi — nic nie może przerywać.', 'Gumowy przelot osadź szczelnie na obu końcach; przewody nie mogą być napięte ani ocierać o krawędź blachy.', 'Folię wodną i panel zamontuj na komplet klipsów, inaczej woda i brzęczenie wrócą.'] },
    ],
    partIds: ['wiazka-naprawcza', 'klipsy-panelu'],
    links: [{ href: '/poradniki/elektryka-masy', label: 'Przewodnik: elektryka i masy' }],
    answers: [{ label: 'S · Wróć do startu', next: 'S' }],
    sources: [F],
  },
  R3: {
    id: 'R3', kind: 'solution', title: 'Finał: przełącznik wymieniony lub wyczyszczony',
    short: 'Master albo klawisz pasażera. Pamiętaj o obwodzie szeregowym przy teście końcowym.',
    level: 'każdy',
    sections: [
      { heading: 'Zamknięcie naprawy', steps: ['Każdą szybę przetestuj z mastera i z własnego klawisza, lockout włącz/wyłącz.', 'Podświetlenie klawiszy i lusterka w tym samym panelu też mają działać — wspólne złącza.', 'Stary klawisz zachowaj do porównania, gdyby zamiennik miał inne złącze (warianty rocznikowe I3).'] },
    ],
    partIds: ['master-switch', 'przelacznik-pasazera', 'przelacznik-zamka'],
    links: [{ href: '/poradniki/zamiennosc', label: 'Przewodnik: zamienność części' }],
    answers: [{ label: 'S · Wróć do startu', next: 'S' }],
    sources: [`${M}, s. 8-1123`],
  },
  R4: {
    id: 'R4', kind: 'solution', title: 'Finał: wymiana regulatora z silniczkiem',
    short: 'Nity rozwiercone, szyba zabezpieczona, nowy zespół na nity lub śruby z zestawu.',
    level: 'z narzędziami', graphic: 'drzwi',
    sections: [
      { heading: 'Procedura (manual 1999)', steps: ['Odłącz minus, zdejmij panel, folię wodną i moduł/panel wewnętrzny drzwi; szybę unieruchom taśmą w górze.', 'Rozwierć przednie i tylne nity regulatora do blachy wewnętrznej drzwi (tył: dodatkowo szyba, sash i uszczelka, regulator wychodzi dolnym otworem).', 'Nowy zespół zamontuj nitownicą J 34940 albo śrubami z zestawu zamiennika; podłącz silniczek i przetestuj przed założeniem panelu.', 'Folia wodna szczelnie, panel na komplet klipsów.'] },
      { heading: 'Dobór części', bullets: ['Manual: silniczek wymienia się w komplecie z regulatorem. Sam silniczek (742-142/742-141) ma sens tylko przy zdrowym regulatorze.', 'Komplet przód lewy katalogowo Dorman 741-655; 741-644 to GMT800 — nie pasuje.', 'Po wymianie szyba ma chodzić równo; krzywy ruch = regulacja kanałów (R9).'] },
    ],
    partIds: ['regulator-lewy-przod', 'silniczek-742-142', 'silniczek-742-141', 'klipsy-panelu'],
    toolNames: ['Wiertarka i wiertła do nitów', 'Nitownica / śruby zamienne regulatora', 'Taśma do podtrzymania szyby'],
    links: [{ href: '/poradniki/gdzie-kupic', label: 'Przewodnik: gdzie kupić części' }],
    answers: [{ label: 'S · Wróć do startu', next: 'S' }],
    sources: [`${M}, s. 8-1104–8-1106`, 'Katalogi wtórne otwarte 25.12.2026'],
  },
  R5: {
    id: 'R5', kind: 'solution', title: 'Finał: wolna szyba po czyszczeniu i smarowaniu',
    short: 'Prowadnice czyste, rolki nasmarowane, napięcie pod obciążeniem sprawdzone.',
    level: 'z narzędziami',
    sections: [
      { heading: 'Zamknięcie naprawy', steps: ['Porównaj czas podnoszenia z drugą stroną; duża różnica przy dobrym napięciu zapowiada silniczek (R4) w przyszłości.', 'Nie zalewaj prowadnic olejem: zbiera brud i wraca wolniejsza szyba. Lekki smar silikonowy wystarczy.', 'Sprawdź uszczelki zgarniające szyby — stwardniała guma dokłada tarcia, zwłaszcza zimą.'] },
    ],
    partIds: ['smar-prowadnice'],
    links: [{ href: '/poradniki/tips-tricks', label: 'Przewodnik: tips & tricks' }],
    answers: [{ label: 'S · Wróć do startu', next: 'S' }],
    sources: [F, `${M}, s. 8-1122`],
  },
  R6: {
    id: 'R6', kind: 'solution', title: 'Finał: siłownik zamka wymieniony',
    short: 'Nowy siłownik, cięgna lekkie, test LOCK/UNLOCK z obu klawiszy i pilota.',
    level: 'z narzędziami', graphic: 'zamek',
    sections: [
      { heading: 'Zamknięcie naprawy', steps: ['Śrubę zespołu zamka i siłownika dokręć 9 N·m; cięgna mają chodzić bez oporu, klipsy całe.', 'Test: LOCK/UNLOCK z kierowcy, pasażera i pilota; drzwi cargo przy zamkniętych drzwiach.', 'Jeśli nowy siłownik też słaby — wróć do pomiarów 294/295 pod obciążeniem (T8), nie wymieniaj kolejnego.'] },
    ],
    partIds: ['silownik-zamka-746-014', 'klipsy-panelu'],
    links: [
      { href: '/poradniki/drzwi', label: 'Przewodnik: mechanika zamka' },
      { href: '/momenty-dokrecania', label: 'Momenty dokręcania' },
    ],
    answers: [{ label: 'S · Wróć do startu', next: 'S' }],
    sources: [`${M}, s. 8-1001, 8-1124`, 'Katalogi wtórne otwarte 25.12.2026 (746-014/017)'],
  },
  R7: {
    id: 'R7', kind: 'solution', title: 'Finał: przekaźnik / sterowanie zamka naprawione',
    short: 'Base: przekaźnik i cewki 195/194. Luxury: sygnały do BCM potwierdzone pomiarami.',
    level: 'z narzędziami',
    sections: [
      { heading: 'Zamknięcie naprawy', steps: ['Test zamków z obu przełączników i pilota, w tym automatyczne domknięcie cargo i lockout mode (luxury).', 'Złącza przekaźnika/modułu suche i z dociskiem pinów; wilgoć w kick panelu wraca jako losowe zamykanie.', 'Losowe zamykanie/otwieranie po naprawie = zwarcie w wiązce przelotu albo zalany przełącznik (T4/T7).'] },
    ],
    partIds: ['przekaznik-zamka'],
    links: [{ href: '/poradniki/passlock-rke-bcm', label: 'Przewodnik: Passlock + RKE/BCM' }],
    answers: [{ label: 'S · Wróć do startu', next: 'S' }],
    sources: [`${M}, s. 8-1124–8-1125`],
  },
  R8: {
    id: 'R8', kind: 'solution', title: 'Finał: warsztat / elektryk samochodowy',
    short: 'BCM, losowe zamykanie, zwarcia palące breakery — tu kończy się bezpieczne DIY.',
    level: 'warsztat',
    sections: [
      { heading: 'Kiedy stop', bullets: ['Podejrzenie BCM/modułu inwersji przy sprawnych zasilaniach i masach — potrzebny skaner i schemat rocznika.', 'Breaker wyłącza się natychmiast po podłączeniu, przewody się grzeją — zwarcie, nie jeździj z obejściem breakera.', 'Szyba nie domyka się i auto stoi na ulicy: zabezpiecz szybę taśmą/klinami i umów naprawę, zamiast siłować regulator.'] },
      { heading: 'Co przekazać warsztatowi', bullets: ['Wynik testu funkcji T1 i pomiarów T3/T8: napięcia, spadki, zachowanie breakera.', 'Wersję auta: rocznik, liczba drzwi, base/luxury, czy działa pilot.'] },
    ],
    links: [
      { href: '/poradniki/skaner-diagnostyczny', label: 'Przewodnik: skaner diagnostyczny' },
      { href: '/diagnoza', label: 'Diagnoza objawów' },
    ],
    answers: [{ label: 'S · Wróć do startu', next: 'S' }],
    sources: [`${M}, s. 8-1037–8-1038, 8-1124–8-1125`],
  },
  R9: {
    id: 'R9', kind: 'solution', title: 'Finał: regulacja szyby i prowadnic',
    short: 'Szyba równo w kanałach, bez przekrzywiania i stuków. Momenty z manuala.',
    level: 'z narzędziami', graphic: 'drzwi',
    sections: [
      { heading: 'Regulacja', steps: ['Poluzuj kanał szyby (sash channel) i prowadnice, ustaw szybę równo w otworze, dokręć: sash channel 6 N·m, wkręt prowadnicy 2 N·m.', 'Kilka pełnych cykli: szyba nie może uciekać w przód/tył ani ocierać o uszczelki.', 'Jeśli regulacja nie trzyma — rolki/regulator zużyte (R4), nie dokręcaj kanałów na siłę.'] },
    ],
    partIds: ['smar-prowadnice', 'klipsy-panelu'],
    links: [
      { href: '/momenty-dokrecania', label: 'Momenty dokręcania' },
      { href: '/poradniki/drzwi', label: 'Przewodnik: drzwi i szczeliny' },
    ],
    answers: [{ label: 'S · Wróć do startu', next: 'S' }],
    sources: [`${M}, s. 8-1001`],
  },
};

export const SZYBY_START = 'S';
