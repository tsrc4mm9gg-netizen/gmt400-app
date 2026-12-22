import type { GuideGraphic, GuideNode, GuidePart, GuideTool, GuideValue } from './guide-tree';

/**
 * Przewodnik Konwersja CSFI→MPFI — drzewko decyzyjne dla Vortec 4.3 L35 /
 * 5.0 L30 / 5.7 L31 (1996–2000). Treść własnymi słowami na podstawie manuala
 * GM 1999 tom 2, manuala GM 1997 tom 1 (sekcja 6A, 4.3), biuletynu
 * TSB 00-06-04-003B (kopia) i publicznych wątków forum gmt400.com;
 * przy wartościach podano dokument i stronę.
 * Ceny świadomie nie są pokazywane (nie zweryfikowano ich na Amazon.de).
 * Uwaga: FJ504 to numer Standard Motor Products, nie Delphi (katalogi części).
 */

export const MPFI_GRAPHICS: Record<string, GuideGraphic> = {
  porownanie: {
    id: 'porownanie',
    src: '/mpfi-illustrations/poppet-vs-mpfi.svg',
    alt: 'Ilustracja techniczna porównania pająka CSFI z zaworkami poppet (kulka i sprężyna w przekroju) i pająka MPFI z elektronicznymi wtryskiwaczami na końcach rurek',
    plate: 'POPPET CSFI vs WTRYSKIWACZ MPFI',
    view: 'Plansza porównawcza',
    caption: 'Po lewej oryginał CSFI: rurki kończą się zaworkami poppet otwieranymi ciśnieniem paliwa. Po prawej konwersja MPFI: na końcach rurek prawdziwe wtryskiwacze elektroniczne.',
    legend: ['CSFI — korpus centralny i rurki', 'Zaworek poppet: kulka i sprężyna (przekrój)', 'MPFI — wtryskiwacze elektroniczne ze złączami', 'Stożek rozpylania przy wtryskiwaczu MPFI'],
  },
  pajak: {
    id: 'pajak',
    src: '/mpfi-illustrations/pajak-w-kolektorze.svg',
    alt: 'Ilustracja techniczna pająka MPFI w dolinie kolektora dolotowego V8: korpus centralny, osiem rurek do kanałów dolotowych, przewody zasilania i powrotu, górny kolektor jako obrys',
    plate: 'PAJĄK MPFI W KOLEKTORZE',
    view: 'Widok z góry, przekrój poglądowy',
    caption: 'Pająk siedzi w dolnym kolektorze pod górnym kolektorem (plenum). Rurki prowadzą do gniazd przy kanałach dolotowych każdego cylindra.',
    legend: ['Korpus centralny z regulatorem', 'Rurki do cylindrów (bursztyn)', 'Wtryskiwacze w gniazdach kanałów', 'Przewody zasilania i powrotu z tyłu', 'Górny kolektor i przepustnica (obrys)'],
  },
  demontaz: {
    id: 'demontaz',
    src: '/mpfi-illustrations/etapy-demontazu.svg',
    alt: 'Ilustracja techniczna etapów demontażu: kanał dolotowy, przepustnica, złącza i przewody paliwa, górny kolektor ze szpilkami, uszczelka i pająk w dolnym kolektorze',
    plate: 'ETAPY DEMONTAŻU GÓRNEGO KOLEKTORA',
    view: 'Widok rozstrzelony',
    caption: 'Kolejność prac: dolot i osprzęt, złącza i przewody paliwa, szpilki górnego kolektora, uszczelka, dopiero potem sam pająk.',
    legend: ['Kanał dolotowy i przepustnica', 'Złącza elektryczne i przewody paliwa', 'Górny kolektor (plenum) ze szpilkami', 'Uszczelka górnego kolektora', 'Pająk w dolnym kolektorze'],
  },
  test: {
    id: 'test',
    src: '/mpfi-illustrations/test-cisnienia.svg',
    alt: 'Ilustracja techniczna testu ciśnienia paliwa po montażu: manometr podłączony do portu testowego Schrader przy kolektorze oraz skaner OBD-II',
    plate: 'TEST CIŚNIENIA PO MONTAŻU',
    view: 'Widok 3/4 + detal portu testowego',
    caption: 'Po montażu: manometr na porcie Schrader (60–66 psi przy pompie, trzymanie 55–60 psi) i skaner do kodów, korekt oraz liczników misfire.',
    legend: ['Manometr ciśnienia paliwa', 'Port testowy Schrader (detal)', 'Silnik Vortec z kolektorem', 'Skaner OBD-II'],
  },
};

export const MPFI_PARTS: GuidePart[] = [
  {
    id: 'mpfi-v8', name: 'Zestaw konwersji MPFI V8 (cały „pająk")', number: 'ACDelco 217-3029', gmNumber: '93441235 / 89060440',
    fitment: 'Vortec 5.0 L30 i 5.7 L31, 1996–2000',
    note: 'Konwersja z TSB 00-06-04-003B: wymienia się cały korpus, nie pojedyncze wtryski. Sprawdź, czy zestaw zawiera wspornik i uszczelki.',
    asin: 'B000NW8EU8', search: 'ACDelco 217-3029 fuel injector kit',
  },
  {
    id: 'mpfi-v6', name: 'Zestaw konwersji MPFI V6 (cały „pająk")', number: 'ACDelco 217-3028', gmNumber: '12568332 / 89060439',
    fitment: 'Vortec 4.3 L35, 1996–2000',
    note: 'Nie mylić z zestawem V8 217-3029 — inna liczba rurek i inny korpus.',
    asin: 'B000NW8ES0', search: 'ACDelco 217-3028 fuel injector kit',
  },
  {
    id: 'standard-fj504', name: 'Zestaw konwersji MPFI V8 (zamiennik)', number: 'Standard FJ504',
    fitment: 'Vortec 5.0 / 5.7, 1996–2000',
    note: 'FJ504 to numer Standard Motor Products (nie Delphi — tak bywa błędnie opisywany). Sprawdź, czy w zestawie jest wspornik GM 93442096 i uszczelki.',
    search: 'Standard Motor Products FJ504 spider injector',
  },
  {
    id: 'standard-fj503', name: 'Zestaw konwersji MPFI V6 (zamiennik)', number: 'Standard FJ503',
    fitment: 'Vortec 4.3 L35, 1996–2000',
    note: 'Odpowiednik V6 zestawu FJ504. Sprawdź zawartość: wspornik i uszczelki bywają sprzedawane osobno.',
    asin: 'B000IYNAFU', search: 'Standard Motor Products FJ503 spider injector',
  },
  {
    id: 'delphi-fj10565', name: 'Zestaw konwersji MPFI V6 Delphi', number: 'Delphi FJ10565',
    fitment: 'Vortec 4.3 L35, 1996–2000 (wg katalogów części)',
    note: 'Numer Delphi dla V6 z katalogów części. Dla V8 nie podajemy numeru Delphi — nie udało się go jednoznacznie zweryfikować.',
    search: 'Delphi FJ10565 fuel injector spider',
  },
  {
    id: 'uszczelki-v8', name: 'Zestaw uszczelek konwersji MPFI V8', number: 'GM 17113206',
    fitment: 'konwersja CSFI→MPFI, V8 5.0/5.7',
    note: 'Numer z listy części TSB 00-06-04-003B. Część zestawów 217-3029 zawiera uszczelki — sprawdź zawartość przed dokupieniem.',
    search: 'GM 17113206 seal kit MFI',
  },
  {
    id: 'uszczelki-v6', name: 'Zestaw uszczelek konwersji MPFI V6', number: 'GM 17113215',
    fitment: 'konwersja CSFI→MPFI, V6 4.3',
    note: 'Numer z listy części TSB 00-06-04-003B.',
    search: 'GM 17113215 seal kit MFI',
  },
  {
    id: 'wspornik', name: 'Wspornik korpusu MPFI', number: 'GM 93442096 (V8) / 88894355 (V6)',
    fitment: 'konwersja CSFI→MPFI',
    note: 'Numery z TSB 00-06-04-003B. Zestawy ACDelco zwykle zawierają wspornik — sprawdź zawartość.',
    search: 'GM 93442096 bracket MFI injector',
  },
  {
    id: 'felpro-ms90269', name: 'Zestaw uszczelek górnego kolektora (plenum)', number: 'Fel-Pro MS90269',
    fitment: 'Vortec 5.0 / 5.7, 1996–2000',
    note: 'Sama uszczelka górnego kolektora — tyle trzeba przy konwersji, gdy dolnego kolektora nie ruszasz. Dla 4.3 dobierz zestaw po silniku.',
    search: 'Fel-Pro MS90269 plenum gasket set',
  },
  {
    id: 'felpro-ms90131', name: 'Zestaw uszczelek kolektora dolny + górny', number: 'Fel-Pro MS90131',
    fitment: 'Vortec 5.0 / 5.7 (wg katalogu Fel-Pro/Summit)',
    note: 'Zestaw obejmuje też dolny kolektor. Ma sens tylko, gdy przy okazji robisz uszczelki dolnego kolektora — przy samej konwersji dolnego nie zdejmujesz.',
    asin: 'B000C2GE4C', search: 'Fel-Pro MS90131 intake manifold gasket set',
  },
  {
    id: 'filtr-gf652', name: 'Filtr paliwa w linii', number: 'ACDelco GF652', gmNumber: '25171792',
    fitment: 'Vortec 1996–2000 (zastępuje GF626 i GF481)',
    note: 'Czysty filtr chroni nowy pająk przed osadami. Gwinty M16×1,5 z obu stron.',
    asin: 'B000C9SR90', search: 'ACDelco GF652 fuel filter',
  },
  {
    id: 'klej-gwintow', name: 'Klej do gwintów szpilek górnego kolektora', number: 'GM 12345382',
    fitment: 'szpilki górnego kolektora przy ponownym użyciu',
    note: 'Manual każe nałożyć klej na gwinty używanych szpilek przed dokręcaniem (tom 2, s. 6-176). Odpowiednik o tej samej klasie też się nada.',
    search: 'GM 12345382 threadlocker',
  },
  {
    id: 'oringi-paliwa', name: 'O-ringi przewodów paliwa przy korpusie (zestaw)', number: 'zestaw o-ringów paliwa Vortec',
    fitment: 'przewody zasilania i powrotu przy korpusie CSFI/MPFI',
    note: 'Manual każe wyrzucić stare uszczelnienia przewodów i założyć nowe (tom 2, s. 6-173 i 6-177). Dobierz zestaw po silniku i roczniku.',
    search: 'Vortec fuel line o-ring seal kit spider injector',
  },
];

export const MPFI_TOOLS: GuideTool[] = [
  { name: 'Manometr ciśnienia paliwa z przyłączem Schrader', search: 'fuel pressure gauge GM Schrader', note: 'Zakres do min. 100 psi; norma 60–66 psi.' },
  { name: 'Skaner OBD-II (kody, korekty, liczniki misfire, test bilansu)', search: 'OBD2 scanner live data fuel trim misfire', note: 'Test bilansu wymaga funkcji sterowania wtryskiwaczami.' },
  { name: 'Klucz dynamometryczny małego zakresu (ok. 3–25 N·m)', search: 'low range torque wrench 3-25 Nm', note: 'Momenty górnego kolektora to tylko 5 i 10 N·m.' },
  { name: 'Klucze do przewodów paliwowych (flare nut)', search: 'flare nut wrench set metric' },
  { name: 'Gaśnica proszkowa klasy B', search: 'fire extinguisher class B', note: 'Manual GM wymaga jej przy pracy przy paliwie.' },
  { name: 'Pojemnik zatwierdzony na benzynę', search: 'approved gasoline container' },
  { name: 'Okulary ochronne i rękawice nitrylowe', search: 'safety glasses nitrile gloves automotive' },
  { name: 'Marker i taśma do oznaczania złączy i rurek', search: 'paint marker labeling tape automotive', note: 'Oznacz kolejność cylindrów przed wyjęciem pająka.' },
  { name: 'Latarka i lusterko inspekcyjne', search: 'inspection mirror LED flashlight automotive', note: 'Do oględzin gniazd wtryskiwaczy i wycieków.' },
  { name: 'Czysty olej silnikowy do smarowania o-ringów', search: 'engine oil 5W-30', note: 'Manual: o-ringi paliwa smaruj czystym olejem silnikowym.' },
];

const GM99 = 'Manual serwisowy GM 1999 C/K Truck, tom 2 (GMT/99-CK-2)';
const GM97 = 'Manual serwisowy GM 1997 Light Duty C/K Truck, tom 1, sekcja 6A (4.3L VIN W)';
const TSB = 'Biuletyn GM TSB 00-06-04-003B z 30.01.2003 (kopia tekstu, streszczona własnymi słowami)';
const FORUM = 'Forum gmt400.com, wątek „MPFI spider injector swap/upgrade info and questions thread" (opinie użytkowników, streszczone własnymi słowami)';
const FORUM2 = 'Forum gmt400.com, wątek „SCI/MPI" (opinie użytkowników, streszczone własnymi słowami)';
const KATALOG = 'Katalogi części (numery zamienników zweryfikowane w indeksie wyszukiwarki, nie w manualu GM)';

const L = {
  paliwo: { href: '/poradniki/paliwo-csfi', label: 'Przewodnik: paliwo CSFI' },
  zaplon: { href: '/poradniki/zaplon', label: 'Przewodnik: zapłon Vortec' },
  uszczelki: { href: '/poradniki/uszczelki-kolektora', label: 'Przewodnik: uszczelki kolektora' },
  diagnoza: { href: '/diagnoza', label: 'Diagnoza objawów' },
  momenty: { href: '/momenty-dokrecania', label: 'Momenty dokręcania GMT400' },
  pojemnosci: { href: '/pojemnosci', label: 'Pojemności i płyny' },
  l31: { href: '/silniki/5-7-vortec-l31', label: 'Karta silnika L31 5.7 Vortec' },
  l30: { href: '/silniki/5-0-vortec-l30', label: 'Karta silnika L30 5.0 Vortec' },
  l35: { href: '/silniki/4-3-vortec-l35', label: 'Karta silnika L35 4.3 Vortec' },
  baza: { href: '/baza/uklad-paliwowy-csfi-02-roznice-csfi-i-mfi', label: 'Baza wiedzy: różnice CSFI i MFI' },
  bazaEtapy: { href: '/baza/uklad-paliwowy-csfi-05-czyszczenie-poppetow-i-konwersja-na-mfi-etapy', label: 'Baza wiedzy: etapy czyszczenia i konwersji MFI' },
};

export const MPFI_NODES: Record<string, GuideNode> = {
  M0: {
    id: 'M0', kind: 'start',
    title: 'Konwersja CSFI→MPFI — czy i jak?',
    short: 'Wybierz punkt startu. Drzewko najpierw sprawdza, czy konwersja w ogóle jest potrzebna, potem prowadzi przez montaż.',
    graphic: 'porownanie',
    sections: [
      {
        heading: 'O co chodzi w konwersji',
        body: [
          'W Vortecach 4.3/5.0/5.7 z lat 1996–2000 paliwo rozdziela centralny korpus („pająk") w kolektorze dolotowym. W oryginale CSFI rurki kończą się zaworkami poppet, które otwiera dopiero ciśnienie paliwa (ok. 40 psi). Osady potrafią je przykleić w pozycji zamkniętej albo uchylonej.',
          'Konwersja MPFI (GM nazywa ją MFI) wymienia cały korpus na taki, w którym na końcach rurek siedzą prawdziwe wtryskiwacze elektroniczne. Kolektor, okablowanie i sterownik zostają bez przeróbek.',
        ],
        bullets: [
          'Zakres: Vortec 4.3 L35, 5.0 L30 i 5.7 L31 z CSFI. Nie TBI 1988–1995 i nie 7.4 L29 (inny wtrysk).',
          'Zasada drzewka: najpierw pomiary, potem część. Zapłon, ciśnienie paliwa i nieszczelności dolotu dają te same objawy co poppety.',
          'Poziom weryfikacji: wartości i momenty z manuali GM (tom i strona przy każdej), procedura TSB z kopii biuletynu, opinie forum oznaczone jako opinie.',
        ],
      },
    ],
    codes: ['P0300', 'P0171', 'P0174'],
    links: [L.l31, L.l30, L.l35, L.paliwo, L.diagnoza],
    answers: [
      { label: 'Mam objawy — czy to poppety?', next: 'A1' },
      { label: 'Mam kody P0300 / P0171 / P0174', next: 'K1' },
      { label: 'Decyzja zapadła — chcę montować', next: 'Z1' },
      { label: 'Już po montażu — coś nie gra', next: 'X1' },
    ],
    sources: [`${GM99}, s. 6-1546–6-1555 (opis CSFI i poppetów)`, TSB],
  },
  A1: {
    id: 'A1', kind: 'question',
    title: 'Objawy poppetów — pasują do Twojego auta?',
    short: 'Zacinający się poppet daje wypadanie cylindra, trudny rozruch i korekty paliwowe poza normą.',
    sections: [
      {
        heading: 'Typowy obraz zacinających się poppetów',
        bullets: [
          'Wypadanie zapłonów (misfire), często jednego cylindra, nasilone po zimnym starcie i na biegu jałowym.',
          'Trudny rozruch po postoju, gdy poppet uchylony osadem gubi ciśnienie po wyłączeniu silnika.',
          'Zapach benzyny na jałowym, gorsze spalanie, czasem kody ubogiej albo bogatej mieszanki.',
          'Objawy falują: raz auto jedzie dobrze, raz szarpie — osad raz trzyma zaworek, raz puszcza.',
        ],
      },
      {
        heading: 'Czego poppety nie tłumaczą',
        bullets: [
          'Całkowity brak ciśnienia paliwa albo pompa, która nie pracuje — to obwód pompy, nie poppety.',
          'Gaśnięcie tylko na gorąco z brakiem iskry — najpierw zapłon (ICM, cewka, CKP).',
          'Ubytek płynu chłodzącego i płyn w oleju — to uszczelki kolektora, osobny przewodnik.',
        ],
      },
    ],
    codes: ['P0300'],
    links: [L.paliwo, L.zaplon, L.uszczelki],
    answers: [
      { label: 'Objawy pasują — sprawdźmy kody i pomiary', next: 'K1' },
      { label: 'Objawy inne albo niepewne', next: 'A2' },
    ],
    sources: [TSB, `${GM99}, s. 6-1555 (poppet uchylony = spadek ciśnienia i długie kręcenie)`, FORUM],
  },
  A2: {
    id: 'A2', kind: 'check', level: 'każdy',
    title: 'Najpierw wyklucz inne przyczyny',
    short: 'Zapłon, dolot i ciśnienie paliwa sprawdzisz taniej niż wymianę pająka.',
    sections: [
      {
        heading: 'Kolejność wykluczania',
        steps: [
          'Zapłon: kopułka, palec, przewody i świece. Wypadanie jednego cylindra to w Vortecu bardzo często zapłon.',
          'Dolot i podciśnienie: węże, uszczelki kolektora, PCV, EGR. Nieszczelność daje ubogą mieszankę przy sprawnym paliwie.',
          'Ciśnienie paliwa manometrem — następny węzeł pomiarowy. Słaba pompa udaje zatkane poppety.',
          'Czujniki: MAF, ECT, sondy O2. Porównaj odczyty live z rzeczywistością, zanim kupisz część.',
        ],
      },
    ],
    links: [L.zaplon, L.uszczelki, L.paliwo, L.diagnoza],
    answers: [
      { label: 'Zapłon i dolot sprawdzone — mierzymy paliwo', next: 'C1' },
      { label: 'Znalazłem inną przyczynę', next: 'F2' },
    ],
    sources: [`${GM99}, s. 6-1125 (przyczyny ubogiej mieszanki poza paliwem)`, FORUM2],
  },
  K1: {
    id: 'K1', kind: 'check', level: 'z narzędziami',
    title: 'Kody P0300, P0171, P0174 — jak je czytać',
    short: 'Kod zawęża drzewo, ale sam nie skazuje poppetów. Zapisz kody i ramkę zamrożoną przed kasowaniem.',
    sections: [
      {
        heading: 'Co znaczy każdy kod',
        bullets: [
          'P0300 — wypadanie zapłonów losowe/wielocylindrowe. P0301–P0308 wskazują konkretny cylinder.',
          'P0171 / P0174 — uboga mieszanka bank 1 / bank 2. Korekta długoterminowa powyżej +20% na jałowym potwierdza ubogo.',
          'P0172 / P0175 — bogata mieszanka. Uchylony poppet albo cieknący regulator zalewają kolektor.',
          'Oba banki ubogie naraz: przyczyna wspólna — ciśnienie paliwa, filtr, dolot, MAF. Jeden bank: szukaj po stronie tego banku.',
        ],
      },
      {
        heading: 'Odczyt, który rozstrzyga',
        bullets: [
          'Liczniki misfire na żywo: jeden cylinder stale rośnie, czy wypadanie wędruje?',
          'Korekty LTFT/STFT na jałowym i przy 2500 obr/min: ubogo tylko na jałowym = nieszczelność dolotu; ubogo wszędzie = paliwo.',
          'Po odczycie nie kasuj kodów od razu — przydadzą się do porównania po naprawie.',
        ],
      },
    ],
    codes: ['P0300', 'P0171', 'P0174'],
    toolNames: ['Skaner OBD-II (kody, korekty, liczniki misfire, test bilansu)'],
    links: [
      { href: '/kody-obd/p0300', label: 'Kod P0300' },
      { href: '/kody-obd/p0171', label: 'Kod P0171' },
      { href: '/kody-obd/p0174', label: 'Kod P0174' },
      L.zaplon,
    ],
    answers: [
      { label: 'Zmierz ciśnienie paliwa', next: 'C1' },
      { label: 'Ciśnienie znam — test bilansu wtryskiwaczy', next: 'C2' },
    ],
    sources: [`${GM99}, s. 6-1123–6-1140 (kody P0171–P0175) i 6-1125 (próg LTFT +20%)`],
  },
  C1: {
    id: 'C1', kind: 'check', level: 'z narzędziami',
    title: 'Test ciśnienia paliwa manometrem',
    short: 'Norma CSFI: 60–66 psi przy pompie, trzymanie 55–60 psi po jej zatrzymaniu.',
    graphic: 'test',
    sections: [
      {
        heading: 'Pomiar krok po kroku',
        steps: [
          'Ręcznik wokół portu testowego Schrader, podłącz manometr, odpowietrz go do pojemnika na benzynę.',
          'Zapłon ON, silnik wyłączony: pompa dobija ok. 2 s. Ciśnienie ma wejść w 60–66 psi (415–455 kPa).',
          'Po zatrzymaniu pompy ciśnienie ma trzymać się w 55–60 psi (379–413 kPa) i nie spadać dalej.',
          'Rozgrzany bieg jałowy: 55–60 psi. Przy testach nie przekraczaj 75 psi (517 kPa) — grozi uszkodzeniem regulatora.',
        ],
      },
      {
        heading: 'Interpretacja',
        bullets: [
          'Ciśnienie w normie i trzyma: pompa i regulator pracują, a poppet dalej może być zatkany — rozstrzyga test bilansu.',
          'Ciśnienie niskie albo spada po wyłączeniu: pompa, zawór zwrotny, regulator, filtr albo cieknący poppet. Izolacja zaworami odcinającymi opisana w przewodniku Paliwo.',
          'Poppet otwiera się dopiero przy ok. 40 psi, więc nawet niewielki spadek poniżej normy daje objawy.',
        ],
      },
    ],
    values: [
      { label: 'Ciśnienie przy pracującej pompie', value: '60–66 psi (415–455 kPa)', source: 'GM 1999 tom 2, s. 6-941' },
      { label: 'Trzymanie po zatrzymaniu pompy', value: '55–60 psi (379–413 kPa)', source: 'GM 1999 tom 2, s. 6-943' },
      { label: 'Otwarcie zaworka poppet', value: 'ok. 40 psi (280 kPa)', source: 'GM 1999 tom 2, s. 6-1555' },
    ],
    toolNames: ['Manometr ciśnienia paliwa z przyłączem Schrader', 'Gaśnica proszkowa klasy B', 'Pojemnik zatwierdzony na benzynę'],
    links: [L.paliwo, L.diagnoza],
    answers: [
      { label: 'Ciśnienie w normie — test bilansu', next: 'C2' },
      { label: 'Ciśnienie poza normą', next: 'F2' },
    ],
    sources: [`${GM99}, s. 6-941–6-947 (diagnostyka układu paliwowego)`],
  },
  C2: {
    id: 'C2', kind: 'check', level: 'warsztat',
    title: 'Test bilansu wtryskiwaczy (balance test)',
    short: 'Skaner odpala każdy wtrysk osobno; spadek ciśnienia ma być równy dla wszystkich cylindrów.',
    sections: [
      {
        heading: 'Jak działa test',
        bullets: [
          'Manometr na porcie Schrader, ciśnienie dobite do normy, skaner z funkcją testu bilansu odpala wtryskiwacze po kolei.',
          'Dla każdego cylindra liczysz spadek ciśnienia. Każdy wynik ma mieścić się w ±1,5 psi (10 kPa) od średniej ze wszystkich cylindrów.',
          'Cylinder ze spadkiem wyraźnie mniejszym od średniej: poppet zatkany albo przyklejony. Spadek większy: poppet uchylony/cieknący.',
          'Temperatura płynu przy teście poniżej 94 °C; po dobiciu odczekaj, aż ciśnienie się ustabilizuje (gorące paliwo fałszuje odczyt).',
        ],
      },
      {
        heading: 'Gdy nie masz skanera z tą funkcją',
        body: ['Test bilansu to najmocniejszy dowód przeciw poppetom bez rozbierania kolektora. Bez niego decyzja o konwersji opiera się na objawach, kodach i ciśnieniu — wtedy uczciwie rozważ warsztat z testerem klasy Tech 2 albo równoważnym.'],
      },
    ],
    values: [
      { label: 'Odchylenie spadku wtrysku', value: '±1,5 psi (10 kPa) od średniej', source: 'GM 1999 tom 2, s. 6-1360' },
      { label: 'Temperatura płynu przy teście', value: 'poniżej 94 °C', source: 'GM 1999 tom 2, s. 6-1361' },
    ],
    toolNames: ['Skaner OBD-II (kody, korekty, liczniki misfire, test bilansu)', 'Manometr ciśnienia paliwa z przyłączem Schrader'],
    links: [L.paliwo, L.diagnoza],
    answers: [
      { label: 'Bilans nierówny — poppety winne', next: 'D1' },
      { label: 'Bilans równy — przyczyna gdzie indziej', next: 'F2' },
      { label: 'Nie mam jak wykonać testu', next: 'F3' },
    ],
    sources: [`${GM99}, s. 6-1360–6-1363 (Fuel Injector Balance Test)`],
  },
  D1: {
    id: 'D1', kind: 'question',
    title: 'TSB: najpierw czyszczenie, konwersja przy nawrocie',
    short: 'Biuletyn GM każe najpierw wyczyścić poppety warsztatowo; MFI dopiero, gdy usterka wróci.',
    sections: [
      {
        heading: 'Procedura z biuletynu (streszczona)',
        bullets: [
          'TSB 00-06-04-003B dotyczy osadów na poppetach powodujących misfire i kody ubogiej mieszanki.',
          'Pierwszy krok GM: czyszczenie warsztatowe — odblokowanie poppetów ciśnieniem 150 psi zestawem J 41413 z regulatorem J 44466-10, potem praca silnika na roztworze czyszczącym.',
          'To praca z benzyną pod wysokim ciśnieniem: tylko warsztat z tym zestawem, nie garażowa prowizorka.',
          'Gdy objaw wraca po czyszczeniu, GM zaleca wymianę całego korpusu na MFI zamiast powtarzania czyszczenia.',
        ],
      },
      {
        heading: 'Praktyczna decyzja dziś',
        bullets: [
          'Auto ma 25+ lat i oryginalny pająk: czyszczenie kupuje czas, konwersja usuwa element, który się zacina.',
          'Po czyszczeniu objaw wrócił albo bilans dalej nierówny: konwersja ma twarde uzasadnienie.',
          'Nie kupuj używanego pająka CSFI „na podmianę" — ma te same poppety i ten sam wiek.',
        ],
      },
    ],
    values: [{ label: 'Ciśnienie odblokowania poppetów (warsztat)', value: '150 psi, zestaw J 41413 + J 44466-10', source: 'TSB 00-06-04-003B (kopia)' }],
    links: [L.bazaEtapy, L.paliwo],
    answers: [
      { label: 'Konwertuję na MPFI', next: 'D2' },
      { label: 'Najpierw czyszczenie warsztatowe', next: 'F2' },
    ],
    sources: [TSB],
  },
  D2: {
    id: 'D2', kind: 'info',
    title: 'Czy warto? Koszty i czego się spodziewać',
    short: 'Konwersja leczy zacinanie poppetów. Mocy ani spalania sama z siebie nie poprawia.',
    sections: [
      {
        heading: 'Czego konwersja nie robi',
        bullets: [
          'Forum zgodnie: sprawny CSFI i sprawny MPFI jeżdżą tak samo. Poprawa po wymianie zwykle oznacza, że stary pająk był już niesprawny.',
          'Nie licz na niższe spalanie ani więcej mocy bez strojenia — wtryskiwacze MPFI mają inną charakterystykę niż poppety.',
          'Słaba pompa dalej będzie słaba: MPFI nie potrzebuje ciśnienia do otwarcia zaworka, ale norma 60–66 psi dalej obowiązuje.',
        ],
      },
      {
        heading: 'Koszt — z czego się składa',
        bullets: [
          'Zestaw pająka (ACDelco/Standard/Delphi), uszczelki, wspornik, o-ringi paliwa, filtr paliwa, drobiazgi.',
          'Cen tu nie pokazujemy — nie udało się ich zweryfikować na Amazon.de; linki przy częściach prowadzą do produktu albo wyszukiwania po numerze.',
          'Robocizna własna: użytkownicy forum podają ok. 2 godziny dla wprawnej osoby, 4 godziny z pracami towarzyszącymi. To opinia, nie norma.',
          'Przy okazji często wychodzą uszczelki dolnego kolektora — to osobna, większa praca; nie dokładaj jej bez objawów.',
        ],
      },
    ],
    links: [L.uszczelki, L.paliwo, L.baza],
    answers: [
      { label: 'Warto — wybieram zestaw', next: 'Z1' },
      { label: 'Nie teraz — wracam do diagnozy', next: 'F2' },
    ],
    sources: [FORUM, FORUM2, TSB],
  },
  G1: {
    id: 'G1', kind: 'info',
    title: 'CSFI a MPFI — różnica w jednym miejscu',
    short: 'Ten sam korpus i rurki; zmienia się tylko końcówka: zaworek poppet albo wtryskiwacz elektroniczny.',
    graphic: 'pajak',
    sections: [
      {
        heading: 'Jak działa oryginał',
        bullets: [
          'Solenoidy w korpusie centralnym odmierzają paliwo do rurek; na końcu rurki kulka poppeta dociskana sprężyną otwiera się przy ok. 40 psi.',
          'Dawkę trzyma ciśnienie, więc układ jest wrażliwy na spadek ciśnienia i na osady na kulce i gnieździe.',
          'Poppet przyklejony zamknięty = cylinder bez paliwa. Uchylony = spadek ciśnienia po wyłączeniu i długie kręcenie.',
        ],
      },
      {
        heading: 'Co zmienia konwersja',
        bullets: [
          'Wtryskiwacz elektroniczny na końcu rurki otwiera dawkę elektrycznie, niezależnie od ciśnienia otwarcia zaworka.',
          'Korpus dalej siedzi w dolnym kolektorze, złącze elektryczne i przewody paliwa pasują bez przeróbek.',
          'Nie wolno mieszać: pojedynczych wtrysków MPFI nie wkłada się do korpusu CSFI ani odwrotnie — wymiana tylko jako cały zespół.',
        ],
      },
    ],
    links: [L.baza, L.l31, L.l35],
    answers: [
      { label: 'Rozumiem — objawy i pomiary', next: 'A1' },
      { label: 'Wybieram zestaw', next: 'Z1' },
    ],
    sources: [`${GM99}, s. 6-1546–6-1555`, TSB],
  },
  Z1: {
    id: 'Z1', kind: 'question',
    title: 'Wybór zestawu: V8 czy V6?',
    short: 'V8: ACDelco 217-3029. V6: ACDelco 217-3028. Zamienniki Standard FJ504/FJ503, Delphi FJ10565 dla V6.',
    sections: [
      {
        heading: 'Numery według silnika',
        bullets: [
          '5.0 L30 i 5.7 L31 (V8): ACDelco 217-3029 (GM 93441235 / 89060440), zamiennik Standard FJ504.',
          '4.3 L35 (V6): ACDelco 217-3028 (GM 12568332 / 89060439), zamienniki Standard FJ503 i Delphi FJ10565.',
          'Uwaga na opisy sklepów: FJ504 bywa błędnie podpisywany jako Delphi — to numer Standard Motor Products.',
          'Sprawdź zawartość zestawu przed zamówieniem: wspornik korpusu i uszczelki bywają w zestawie albo osobno.',
        ],
      },
      {
        heading: 'Jakość części',
        bullets: [
          'Forum: zestawy ACDelco/Delphi uchodzą za najpewniejsze; tanie bezmarkowe pająki zbierają skargi na regulator i wycieki. To opinie użytkowników.',
          'Nowy zestaw ma nowy regulator ciśnienia w korpusie — osobnego regulatora nie dokupujesz.',
        ],
      },
    ],
    partIds: ['mpfi-v8', 'mpfi-v6', 'standard-fj504', 'standard-fj503', 'delphi-fj10565'],
    links: [L.l31, L.l30, L.l35],
    answers: [
      { label: 'Zestaw wybrany — części towarzyszące', next: 'Z2' },
      { label: 'Najpierw różnica CSFI/MPFI', next: 'G1' },
    ],
    sources: [TSB, KATALOG, FORUM],
  },
  Z2: {
    id: 'Z2', kind: 'check', level: 'każdy',
    title: 'Części towarzyszące: uszczelki, wspornik, o-ringi',
    short: 'Bez nowych uszczelek i o-ringów nie zaczynaj — starych manual każe nie używać ponownie.',
    sections: [
      {
        heading: 'Lista zakupów poza pająkiem',
        bullets: [
          'Zestaw uszczelek konwersji: GM 17113206 (V8) albo 17113215 (V6) z listy TSB — jeśli nie ma ich w zestawie pająka.',
          'Wspornik korpusu: GM 93442096 (V8) / 88894355 (V6) — jeśli zestaw go nie zawiera.',
          'Uszczelka górnego kolektora (plenum), np. Fel-Pro MS90269 dla V8. Fel-Pro MS90131 to zestaw dolny+górny — tylko gdy robisz też dolny kolektor.',
          'Nowe o-ringi przewodów paliwa i uszczelka korpusu; stare manual każe wyrzucić.',
          'Filtr paliwa GF652 — czysty filtr chroni nowy zestaw przed osadami ze zbiornika i przewodów.',
          'Klej do gwintów GM 12345382 na używane szpilki górnego kolektora.',
        ],
      },
    ],
    partIds: ['uszczelki-v8', 'uszczelki-v6', 'wspornik', 'felpro-ms90269', 'felpro-ms90131', 'oringi-paliwa', 'filtr-gf652', 'klej-gwintow'],
    links: [L.uszczelki, L.paliwo],
    answers: [{ label: 'Mam wszystko — przygotowanie', next: 'P1' }],
    sources: [TSB, `${GM99}, s. 6-173–6-177 (uszczelnienia do wyrzucenia i nowe)`, KATALOG],
  },
  P1: {
    id: 'P1', kind: 'check', level: 'z narzędziami',
    title: 'Przygotowanie: bezpieczeństwo i narzędzia',
    short: 'Praca przy benzynie pod ciśnieniem 60+ psi. Gaśnica, wentylacja, zero otwartego ognia.',
    sections: [
      {
        heading: 'Bezpieczeństwo',
        bullets: [
          'Gaśnica klasy B pod ręką, dobre wietrzenie, okulary i rękawice. Benzyna z portu testowego leci pod ciśnieniem.',
          'Silnik zimny. Nie pracuj przy gorącym kolektorze wydechowym.',
          'Paliwo spuszczaj tylko do zatwierdzonego pojemnika; ręcznik wokół każdego rozpinanego złącza.',
        ],
      },
      {
        heading: 'Narzędzia i oznaczenia',
        bullets: [
          'Klucz dynamometryczny małego zakresu: momenty to 3, 5, 6, 10 i 12 N·m — duży klucz ich nie wyczuje.',
          'Marker i taśma: oznacz złącza, węże podciśnienia i kolejność cylindrów, zanim cokolwiek odepniesz.',
          'Zdjęcia telefonem na każdym etapie demontażu — najtańsze ubezpieczenie przy składaniu.',
        ],
      },
    ],
    toolNames: ['Gaśnica proszkowa klasy B', 'Okulary ochronne i rękawice nitrylowe', 'Klucz dynamometryczny małego zakresu (ok. 3–25 N·m)', 'Marker i taśma do oznaczania złączy i rurek', 'Pojemnik zatwierdzony na benzynę'],
    links: [L.paliwo, L.momenty],
    answers: [{ label: 'Gotowy — odciążenie ciśnienia', next: 'P2' }],
    sources: [`${GM99}, s. 6-941–6-942 (ostrzeżenia przy paliwie i manometrze)`],
  },
  P2: {
    id: 'P2', kind: 'check', level: 'z narzędziami',
    title: 'Odciążenie ciśnienia i odłączenie akumulatora',
    short: 'Najpierw zdejmij ciśnienie z układu, potem rozpinaj przewody. Akumulator odłączony przez całą pracę.',
    sections: [
      {
        heading: 'Kolejność',
        steps: [
          'Odłącz ujemny biegun akumulatora.',
          'Odciąż ciśnienie paliwa procedurą z manuala (przewód odciążenia przy porcie testowym do pojemnika) — nie rozpinaj przewodów pod ciśnieniem.',
          'Ręcznik wokół złączy paliwowych: resztka paliwa i tak wypłynie.',
          'Dopiero teraz demontaż osprzętu. Zapłonu nie włączaj, dopóki przewody paliwa nie wrócą na miejsce.',
        ],
      },
    ],
    toolNames: ['Pojemnik zatwierdzony na benzynę', 'Gaśnica proszkowa klasy B'],
    links: [L.paliwo],
    answers: [{ label: 'Ciśnienie zdjęte — demontaż osprzętu', next: 'R1' }],
    sources: [`${GM99}, s. 6-1491 (wymiana wtrysku zaczyna się od odciążenia ciśnienia)`, `${GM97} (demontaż górnego kolektora 4.3 zaczyna się od akumulatora)`],
  },
  R1: {
    id: 'R1', kind: 'check', level: 'z narzędziami',
    title: 'Demontaż osprzętu nad kolektorem',
    short: 'Dolot, linki, złącza, cewka, MAP i EVAP — wszystko oznacz i odłóż w kolejności.',
    graphic: 'demontaz',
    sections: [
      {
        heading: 'Co schodzi przed górnym kolektorem (V8, za manualem)',
        steps: [
          'Kanał dolotowy i obudowa filtra powietrza; linki gazu i tempomatu oraz wspornik linek.',
          'Złącza elektryczne i wsporniki wiązki — odsuń wiązkę, nie ciągnij za przewody.',
          'Cewka zapłonowa ze szpilkami, czujnik MAP (uszczelka MAP do wyrzucenia), zawór EVAP purge ze szpilkami.',
          'Węże podciśnienia i PCV — oznacz każdy markerem.',
          'Przepustnica może zostać na górnym kolektorze albo zejść osobno; jej uszczelkę i tak wymieniasz, gdy ją zdejmiesz.',
        ],
      },
      {
        heading: '4.3 V6',
        body: ['Manual 1997 dla 4.3 podaje tę samą logikę: akumulator, dolot, złącza i wsporniki, linki, przewody paliwa z tyłu dolnego kolektora, PCV, cewka, EVAP, potem śruby i szpilki górnego kolektora. Oznacz położenie szpilek — wracają w te same miejsca.'],
      },
    ],
    toolNames: ['Marker i taśma do oznaczania złączy i rurek', 'Latarka i lusterko inspekcyjne'],
    links: [L.zaplon, L.momenty],
    answers: [{ label: 'Osprzęt zdjęty — przewody paliwa i górny kolektor', next: 'R2' }],
    sources: [`${GM99}, s. 6-170–6-173 (rozbiórka kolektora 5.0/5.7)`, GM97],
  },
  R2: {
    id: 'R2', kind: 'check', level: 'warsztat',
    title: 'Przewody paliwa i zdjęcie górnego kolektora',
    short: 'Płyta mocująca przewodów, o-ringi do wyrzucenia, szpilki górnego kolektora i uszczelka.',
    sections: [
      {
        heading: 'Kroki (V8, za manualem s. 6-173–6-174)',
        steps: [
          'Odkręć śrubę przewodów paliwa, nakrętki i płytę mocującą (retainer), wyjmij przewody z korpusu.',
          'Zdejmij i wyrzuć: zatrzaski uszczelek, uszczelki (żółte o-ringi), pierścienie dystansowe i uszczelki (czarne o-ringi). Zapamiętaj kolejność warstw do montażu.',
          'Odkręć szpilki górnego kolektora, zdejmij górny kolektor prosto do góry.',
          'Zdejmij i wyrzuć uszczelkę górnego kolektora oraz uszczelkę korpusu pająka.',
          'Zabezpiecz otwarte kanały dolnego kolektora czystą szmatką — nic nie może wpaść do środka.',
        ],
      },
    ],
    values: [
      { label: 'Nakrętki płyty mocującej przewody', value: '3 N·m (27 lb-in) przy montażu', source: 'GM 1999 tom 2, s. 6-177' },
      { label: 'Śruba przewodów paliwa', value: '6 N·m (53 lb-in) przy montażu', source: 'GM 1999 tom 2, s. 6-177' },
    ],
    toolNames: ['Klucze do przewodów paliwowych (flare nut)', 'Pojemnik zatwierdzony na benzynę'],
    links: [L.uszczelki, L.momenty],
    answers: [{ label: 'Kolektor zdjęty — wyjęcie starego pająka', next: 'R3' }],
    sources: [`${GM99}, s. 6-173–6-174`],
  },
  R3: {
    id: 'R3', kind: 'check', level: 'warsztat',
    title: 'Wyjęcie starego pająka i oględziny',
    short: 'Poppety z gniazd, korpus z dolnego kolektora. Obejrzyj gniazda, wycieki i stan kolektora.',
    graphic: 'pajak',
    sections: [
      {
        heading: 'Wyjęcie',
        steps: [
          'Oznacz kolejność cylindrów na rurkach, zanim je wypniesz.',
          'Wyjmij poppety z gniazd dolnego kolektora (8 w V8, 6 w V6), potem korpus z dolnego kolektora.',
          'Sprawdź, czy w gniazdach nie zostały stare o-ringi — nowy wtrysk na starym o-ringu nie usiądzie i będzie ciekł.',
        ],
      },
      {
        heading: 'Oględziny przy okazji',
        bullets: [
          'Ślady paliwa w dolinie kolektora: cieknący regulator albo poppet zostawia mokry, czysty ślad.',
          'Górny kolektor: pęknięcia, uszkodzone rowki uszczelki, luźne wkładki gwintowe (manual s. 6-175).',
          'Dolny kolektor: powierzchnie uszczelek, drożność kanałów EGR i płynu, pęknięcia. Płyn w dolinie = temat uszczelek dolnego kolektora, osobny przewodnik.',
          'Wyczyść powierzchnie uszczelek; resztki starej uszczelki to najczęstsza przyczyna nieszczelności po montażu.',
        ],
      },
    ],
    toolNames: ['Marker i taśma do oznaczania złączy i rurek', 'Latarka i lusterko inspekcyjne'],
    links: [L.uszczelki, L.diagnoza],
    answers: [
      { label: 'Gniazda czyste — montaż nowego pająka', next: 'W1' },
      { label: 'Znalazłem płyn / uszkodzenia kolektora', next: 'F3' },
    ],
    sources: [`${GM99}, s. 6-174–6-175 (wyjęcie poppetów i korpusu, oględziny kolektora)`],
  },
  W1: {
    id: 'W1', kind: 'check', level: 'warsztat',
    title: 'Montaż nowego pająka MPFI',
    short: 'Korpus na wsporniku, rurki do właściwych cylindrów, wtryskiwacze zatrzaśnięte w gniazdach.',
    sections: [
      {
        heading: 'Kroki',
        steps: [
          'Załóż wspornik korpusu z zestawu konwersji (V8: GM 93442096, V6: 88894355), jeśli zestaw go wymaga.',
          'Wstaw korpus MPFI do dolnego kolektora. Rurki prowadź do gniazd według oznaczeń cylindrów — zamienione rurki to misfire po montażu.',
          'Wciśnij każdy wtryskiwacz w gniazdo do zatrzaśnięcia i sprawdź osadzenie każdego z osobna: ma siedzieć pewnie i nie dać się wyciągnąć lekkim pociągnięciem.',
          'Nowa uszczelka korpusu w rowek korpusu — stara poszła do kosza przy demontażu.',
          'Nie przycinaj rurek górnym kolektorem przy składaniu; manual 4.3 wprost przed tym ostrzega.',
        ],
      },
    ],
    partIds: ['mpfi-v8', 'mpfi-v6', 'wspornik'],
    links: [L.l31, L.l35, L.bazaEtapy],
    answers: [{ label: 'Pająk siedzi — uszczelki i o-ringi', next: 'W2' }],
    sources: [`${GM99}, s. 6-176 (montaż korpusu i poppetów, kontrola osadzenia)`, TSB, GM97],
  },
  W2: {
    id: 'W2', kind: 'check', level: 'warsztat',
    title: 'Uszczelki i o-ringi paliwa — kolejność warstw',
    short: 'Nowa uszczelka górnego kolektora i nowe uszczelnienia przewodów w kolejności z manuala.',
    sections: [
      {
        heading: 'Uszczelnienia przewodów paliwa (V8, s. 6-177)',
        steps: [
          'Do korpusu włóż w kolejności: nowe czarne o-ringi, pierścienie dystansowe (płaskie podkładki), nowe żółte o-ringi, nowe zatrzaski uszczelek.',
          'O-ringi nasmaruj czystym olejem silnikowym — suche potrafią się skręcić i cieknąć.',
          'Włóż przewody paliwa, załóż płytę mocującą i nakrętki, śrubę przewodów z klejem na gwincie przy ponownym użyciu.',
        ],
      },
      {
        heading: 'Uszczelka górnego kolektora',
        bullets: [
          'Nowa uszczelka w rowek górnego kolektora, bez masy uszczelniającej, chyba że producent uszczelki każe inaczej.',
          'Czujnik MAP wraca na nowej uszczelce posmarowanej kroplą czystego oleju silnikowego (s. 6-177).',
        ],
      },
    ],
    partIds: ['uszczelki-v8', 'uszczelki-v6', 'felpro-ms90269', 'oringi-paliwa'],
    toolNames: ['Czysty olej silnikowy do smarowania o-ringów'],
    links: [L.uszczelki],
    answers: [{ label: 'Uszczelnione — momenty i górny kolektor', next: 'W3' }],
    sources: [`${GM99}, s. 6-176–6-177`],
  },
  W3: {
    id: 'W3', kind: 'check', level: 'warsztat',
    title: 'Momenty dokręcania i montaż górnego kolektora',
    short: 'Szpilki górnego kolektora: 5 N·m, potem 10 N·m. To mało — nie dokręcaj „na wyczucie".',
    sections: [
      {
        heading: 'Kolejność i momenty (V8, s. 6-176–6-177)',
        steps: [
          'Górny kolektor na dolny, pilnując rurek pająka. Używane szpilki: klej GM 12345382 na gwinty.',
          'Szpilki górnego kolektora: pierwszy przebieg 5 N·m (44 lb-in), drugi 10 N·m (89 lb-in).',
          'Szpilki zaworu EVAP purge: 10 N·m. Nakrętka wspornika wiązki: 12 N·m. Szpilki cewki zapłonowej: 12 N·m.',
          'Nakrętki płyty mocującej przewody paliwa: 3 N·m. Śruba przewodów paliwa: 6 N·m.',
        ],
      },
      {
        heading: '4.3 V6',
        body: ['Manual 1997 dla 4.3 podaje te same dwa przebiegi śrub górnego kolektora (44, potem 88 lb-in, czyli ok. 5 i 10 N·m) i montaż z dwiema narożnymi szpilkami na start dla ustawienia połówek. Szpilki wracają w oznaczone miejsca.'],
      },
    ],
    values: [
      { label: 'Szpilki górnego kolektora V8 — 2 przebiegi', value: '5 N·m → 10 N·m', source: 'GM 1999 tom 2, s. 6-21 i 6-176' },
      { label: 'Śruby górnego kolektora 4.3 — 2 przebiegi', value: '44 → 88 lb-in (ok. 5 → 10 N·m)', source: 'GM 1997 tom 1, sekcja 6A (specyfikacje 4.3)' },
      { label: 'Nakrętki płyty przewodów / śruba przewodów', value: '3 N·m / 6 N·m', source: 'GM 1999 tom 2, s. 6-177' },
      { label: 'EVAP purge / wspornik wiązki / cewka', value: '10 N·m / 12 N·m / 12 N·m', source: 'GM 1999 tom 2, s. 6-176–6-177' },
    ],
    partIds: ['klej-gwintow'],
    toolNames: ['Klucz dynamometryczny małego zakresu (ok. 3–25 N·m)'],
    links: [L.momenty, L.uszczelki],
    answers: [{ label: 'Dokęcone — podłączenie osprzętu', next: 'W4' }],
    sources: [`${GM99}, s. 6-21 i 6-176–6-177`, GM97],
  },
  W4: {
    id: 'W4', kind: 'check', level: 'z narzędziami',
    title: 'Podłączenie osprzętu i kontrola przed rozruchem',
    short: 'Wszystko wraca według oznaczeń. Przed akumulatorem: lista kontrolna złączy i węży.',
    sections: [
      {
        heading: 'Lista kontrolna',
        steps: [
          'Złącze elektryczne pająka zapięte do kliknięcia; wiązka na wspornikach, nie przyciśnięta kolektorem.',
          'MAP, EVAP, cewka, przepustnica, linki gazu i tempomatu, węże podciśnienia i PCV według oznaczeń.',
          'Kanał dolotowy i filtr powietrza na miejscu; żadna szmatka nie została w kanałach dolotowych.',
          'Przewody paliwa dokręcone momentami z poprzedniego węzła, płyta mocująca siedzi równo.',
          'Dopiero teraz podłącz akumulator. Zapłonu jeszcze nie włączaj „na próbę" bez kontroli szczelności z następnego węzła.',
        ],
      },
    ],
    toolNames: ['Latarka i lusterko inspekcyjne'],
    links: [L.zaplon, L.diagnoza],
    answers: [{ label: 'Wszystko podłączone — pierwszy rozruch', next: 'S1' }],
    sources: [`${GM99}, s. 6-176–6-177 (montaż osprzętu)`, GM97],
  },
  S1: {
    id: 'S1', kind: 'check', level: 'z narzędziami',
    title: 'Pierwszy rozruch i kontrola szczelności',
    short: 'Najpierw ciśnienie bez rozruchu i oględziny, potem start. Wyciek = stop i naprawa, nie jazda.',
    graphic: 'test',
    sections: [
      {
        heading: 'Kontrola szczelności przed startem',
        steps: [
          'Zapłon ON na 2 s (pompa dobija), OFF na 10 s, ponownie ON. Obejrzyj przewody paliwa, korpus i okolice kolektora latarką.',
          'Manometr na porcie Schrader: 60–66 psi przy pompie, trzymanie 55–60 psi po zatrzymaniu.',
          'Zapach benzyny albo mokry ślad: zapłon OFF, odciąż ciśnienie i popraw uszczelnienie. Nie odpalaj „żeby zobaczyć".',
        ],
      },
      {
        heading: 'Start',
        bullets: [
          'Pierwszy rozruch może kręcić dłużej, aż układ się odpowietrzy i dobije ciśnienie.',
          'Po starcie: bieg jałowy, nasłuchuj syczenia dolotu, sprawdź obroty i kontrolkę Check Engine.',
          'Rozgrzej silnik do temperatury roboczej i jeszcze raz obejrzyj okolice przewodów paliwa.',
        ],
      },
    ],
    values: [
      { label: 'Ciśnienie przy pompie / trzymanie', value: '60–66 psi / 55–60 psi', source: 'GM 1999 tom 2, s. 6-941 i 6-943' },
      { label: 'Kontrola szczelności', value: 'zapłon ON 2 s, OFF 10 s, ON', source: 'GM 1999 tom 2 (procedury wymiany paliwa)' },
    ],
    toolNames: ['Manometr ciśnienia paliwa z przyłączem Schrader', 'Latarka i lusterko inspekcyjne', 'Gaśnica proszkowa klasy B'],
    links: [L.paliwo, L.diagnoza],
    answers: [
      { label: 'Odpala i jest szczelnie — skan i adaptacje', next: 'S2' },
      { label: 'Nie odpala albo cieknie', next: 'X1' },
    ],
    sources: [`${GM99}, s. 6-941–6-943 i 6-1491`],
  },
  S2: {
    id: 'S2', kind: 'check', level: 'z narzędziami',
    title: 'Skan po montażu: kody, korekty, misfire',
    short: 'Kasuj kody dopiero po zapisie starych. Korekty mają wrócić w okolice zera, liczniki misfire stać.',
    sections: [
      {
        heading: 'Odczyt kontrolny',
        steps: [
          'Zapisz kody sprzed naprawy, potem je skasuj i wykonaj jazdę próbną: jałowy, miasto, stała prędkość, przyspieszenie.',
          'LTFT/STFT obu banków: okolice 0% na jałowym i w jeździe. Korekta powyżej +20% to dalej ubogo — szukaj przyczyny, nie „adaptacji".',
          'Liczniki misfire: żaden cylinder nie rośnie stale. Rośnie jeden — wróć do węzła problemów.',
          'Test bilansu po montażu (jeśli masz funkcję): spadki równe w ±1,5 psi od średniej.',
        ],
      },
      {
        heading: 'Adaptacje i strojenie — uczciwie',
        bullets: [
          'Sterownik sam douczy korekty paliwowe w normalnej jeździe; osobna „adaptacja" konwersji nie jest wymagana procedurą GM.',
          'Część użytkowników forum stroi PCM pod charakterystykę wtryskiwaczy MPFI dla pełnego efektu — to opinia i osobny temat, nie warunek poprawnej pracy.',
          'Po kilku dniach sprawdź jeszcze raz kody i ciśnienie trzymania po postoju.',
        ],
      },
    ],
    toolNames: ['Skaner OBD-II (kody, korekty, liczniki misfire, test bilansu)', 'Manometr ciśnienia paliwa z przyłączem Schrader'],
    codes: ['P0300', 'P0171', 'P0174'],
    links: [L.paliwo, L.diagnoza, { href: '/kody-obd/p0300', label: 'Kod P0300' }],
    answers: [
      { label: 'Korekty i misfire w normie — finał', next: 'F1' },
      { label: 'Misfire dalej występuje', next: 'X2' },
      { label: 'Kody/korekty dalej poza normą', next: 'X3' },
    ],
    sources: [`${GM99}, s. 6-1125 (LTFT) i 6-1360 (bilans)`, FORUM],
  },
  T1: {
    id: 'T1', kind: 'info',
    title: 'Strojenie po konwersji — opinia, nie obowiązek',
    short: 'Wtryskiwacze MPFI mają inną charakterystykę niż poppety. Forum: pełny efekt daje korekta w PCM.',
    sections: [
      {
        heading: 'Co mówią użytkownicy',
        bullets: [
          'Bez strojenia auto jeździ poprawnie, bo korekty paliwowe kompensują różnicę dawek.',
          'Strojenie (tabela wtryskiwaczy i transient fuel) potrafi wygładzić jałowy i reakcję na gaz — relacje forum, bez twardych danych pomiarowych.',
          'Nie stroi się auta z nierozwiązanym misfire, nieszczelnością dolotu ani słabym ciśnieniem paliwa. Najpierw mechanika i pomiary.',
        ],
      },
    ],
    links: [L.paliwo, L.diagnoza],
    answers: [
      { label: 'Wracam do kontroli po montażu', next: 'S2' },
      { label: 'Kończę — finał', next: 'F1' },
    ],
    sources: [FORUM, FORUM2],
  },
  X1: {
    id: 'X1', kind: 'check', level: 'warsztat',
    title: 'Po montażu: nie odpala albo cieknie',
    short: 'Wyciek paliwa zatrzymuje pracę. Brak startu: ciśnienie, złącze pająka, iskra — w tej kolejności.',
    sections: [
      {
        heading: 'Cieknie paliwo',
        steps: [
          'Zapłon OFF, odłącz akumulator, odciąż ciśnienie. Nie odpalaj do czasu usunięcia wycieku.',
          'Najczęstsze miejsca: o-ringi przewodów (skręcone, stare, zła kolejność warstw), płyta mocująca niedociśnięta, uszczelka korpusu.',
          'Popraw uszczelnienie na nowych o-ringach posmarowanych olejem i powtórz kontrolę szczelności ON 2 s / OFF 10 s / ON.',
        ],
      },
      {
        heading: 'Nie odpala, szczelnie',
        steps: [
          'Manometr: 60–66 psi przy dobijaniu? Brak ciśnienia to obwód pompy, nie nowy pająk.',
          'Złącze elektryczne pająka: zapięte do końca, piny nie cofnięte, wiązka nie przyciśnięta.',
          'Iskra i zapłon: cewka podłączona, przewody na miejscu. Dalej prowadzi przewodnik Zapłon.',
          'Długie kręcenie po postoju: ciśnienie ucieka — trzymanie 55–60 psi rozstrzyga, czy winny jest zawór zwrotny pompy.',
        ],
      },
    ],
    toolNames: ['Manometr ciśnienia paliwa z przyłączem Schrader', 'Gaśnica proszkowa klasy B', 'Latarka i lusterko inspekcyjne'],
    links: [L.paliwo, L.zaplon],
    answers: [
      { label: 'Naprawione — kontrola szczelności od nowa', next: 'S1' },
      { label: 'Dalej nie odpala — warsztat', next: 'F3' },
    ],
    sources: [`${GM99}, s. 6-941–6-947 i 6-177 (uszczelnienia przewodów)`],
  },
  X2: {
    id: 'X2', kind: 'check', level: 'warsztat',
    title: 'Po montażu: misfire dalej występuje',
    short: 'Zamienione rurki, niedociśnięty wtryskiwacz, nieszczelność dolotu albo zapłon — sprawdź po kolei.',
    sections: [
      {
        heading: 'Kolejność sprawdzania',
        steps: [
          'Liczniki misfire: jeden cylinder stale = rurka tego cylindra, jego wtryskiwacz, świeca/przewód albo kompresja.',
          'Zamienione rurki dwóch cylindrów dają misfire dokładnie tych dwóch — porównaj z oznaczeniami z demontażu.',
          'Wtryskiwacz niedociśnięty w gnieździe albo stary o-ring w gnieździe: nieszczelność i wypadanie tego cylindra.',
          'Nieszczelność górnego kolektora: syczenie, wysokie obroty jałowe, LTFT ubogo tylko na jałowym.',
          'Zapłon bez zmian: kopułka, palec, przewody, świece. Konwersja nie leczy zapłonu.',
        ],
      },
    ],
    codes: ['P0300'],
    toolNames: ['Skaner OBD-II (kody, korekty, liczniki misfire, test bilansu)'],
    links: [L.zaplon, L.uszczelki, { href: '/kody-obd/p0300', label: 'Kod P0300' }],
    answers: [
      { label: 'Przyczyna znaleziona — ponowna kontrola', next: 'S2' },
      { label: 'Misfire bez przyczyny — warsztat', next: 'F3' },
    ],
    sources: [FORUM, `${GM99}, s. 6-176 (osadzenie wtryskiwaczy w gniazdach)`],
  },
  X3: {
    id: 'X3', kind: 'check', level: 'warsztat',
    title: 'Po montażu: kody i korekty dalej poza normą',
    short: 'P0171/P0174 po konwersji to zwykle dolot, MAF albo ciśnienie — nie nowy pająk.',
    sections: [
      {
        heading: 'Rozgałęzienie według odczytu',
        bullets: [
          'Ubogo tylko na jałowym, lepiej przy obrotach: nieszczelność dolotu — uszczelka górnego kolektora, węże, PCV, MAP.',
          'Ubogo wszędzie: ciśnienie paliwa pod obciążeniem, filtr, MAF zaniżający odczyt.',
          'Bogato (P0172/P0175): regulator w nowym korpusie, powrót paliwa ograniczony, ECT czytający zimny silnik.',
          'Ciśnienie trzymania spada po postoju: zawór zwrotny pompy albo regulator — izolacja zaworami w przewodniku Paliwo.',
        ],
      },
    ],
    codes: ['P0171', 'P0174'],
    toolNames: ['Skaner OBD-II (kody, korekty, liczniki misfire, test bilansu)', 'Manometr ciśnienia paliwa z przyłączem Schrader'],
    links: [L.paliwo, L.uszczelki, { href: '/kody-obd/p0171', label: 'Kod P0171' }, { href: '/kody-obd/p0174', label: 'Kod P0174' }],
    answers: [
      { label: 'Poprawione — odczyt kontrolny', next: 'S2' },
      { label: 'Bez rozstrzygnięcia — warsztat', next: 'F3' },
    ],
    sources: [`${GM99}, s. 6-1123–6-1140 i 6-941–6-947`],
  },
  F1: {
    id: 'F1', kind: 'solution', level: 'z narzędziami',
    title: 'Konwersja wykonana — co dalej',
    short: 'Szczelnie, ciśnienie w normie, korekty przy zerze, misfire stoi. Zostaje utrzymanie.',
    sections: [
      {
        heading: 'Utrzymanie po konwersji',
        bullets: [
          'Filtr paliwa wymieniaj regularnie — czyste paliwo chroni wtryskiwacze tak samo, jak chroniło poppety.',
          'Po tygodniu: odczyt kodów i kontrola trzymania ciśnienia po postoju.',
          'Zapisz w historii auta: data, numer zestawu, przebieg i wyniki pomiarów przed/po.',
          'Strojenie PCM to opcja z forum, nie obowiązek — osobny węzeł, jeśli chcesz wycisnąć pełny efekt.',
        ],
      },
    ],
    partIds: ['filtr-gf652'],
    links: [L.paliwo, L.pojemnosci, L.diagnoza],
    answers: [{ label: 'Opcja: strojenie po konwersji', next: 'T1' }],
    sources: [TSB, FORUM],
  },
  F2: {
    id: 'F2', kind: 'solution', level: 'z narzędziami',
    title: 'Nie konwertuj jeszcze — napraw przyczynę',
    short: 'Pomiary nie skazują poppetów albo najpierw czyszczenie wg TSB. Konwersja poczeka na dowód.',
    sections: [
      {
        heading: 'Co robić zamiast konwersji',
        bullets: [
          'Ciśnienie poza normą: pompa, regulator, filtr, przekaźnik — przewodnik Paliwo prowadzi pomiarami.',
          'Bilans równy, misfire dalej: zapłon, dolot, kompresja — przewodniki Zapłon i Uszczelki.',
          'Pierwszy raz objaw poppetów: czyszczenie warsztatowe wg TSB (150 psi, zestaw J 41413) i kontrola bilansu po czyszczeniu.',
          'Objaw wróci po czyszczeniu albo bilans dalej nierówny: wróć do tego drzewka — konwersja ma wtedy uzasadnienie.',
        ],
      },
    ],
    links: [L.paliwo, L.zaplon, L.uszczelki, L.bazaEtapy],
    answers: [{ label: 'Objaw wrócił — decyzja TSB od nowa', next: 'D1' }],
    sources: [TSB, `${GM99}, s. 6-941–6-947`],
  },
  F3: {
    id: 'F3', kind: 'solution', level: 'warsztat',
    title: 'Brakuje wyniku — potrzebny warsztat',
    short: 'Bez testu bilansu, przy uszkodzeniu kolektora albo misfire bez przyczyny nie kupuj kolejnych części.',
    sections: [
      {
        heading: 'Co zlecić warsztatowi',
        bullets: [
          'Test bilansu wtryskiwaczy skanerem z funkcją sterowania oraz odczyt korekt i liczników misfire.',
          'Pomiar ciśnienia: dobijanie, trzymanie, jałowy i pod obciążeniem; izolacja spadku zaworami odcinającymi.',
          'Przy płynie w dolinie kolektora: uszczelki dolnego kolektora według osobnego przewodnika, nie sama konwersja.',
          'Wróć z wynikami — drzewko poprowadzi dalej od pomiaru ciśnienia albo decyzji TSB.',
        ],
      },
    ],
    links: [L.diagnoza, L.paliwo, L.uszczelki],
    answers: [
      { label: 'Mam wyniki ciśnienia', next: 'C1' },
      { label: 'Mam wynik bilansu', next: 'D1' },
    ],
    sources: [`${GM99}, s. 6-941–6-947 i 6-1360–6-1363`],
  },
};

export const MPFI_START = 'M0';

export const MPFI_VALUES: GuideValue[] = [
  { label: 'Ciśnienie przy pracującej pompie, silnik wyłączony', value: '60–66 psi (415–455 kPa)', source: 'GM 1999 tom 2, s. 6-941 i 6-1555' },
  { label: 'Trzymanie po zatrzymaniu pompy', value: '55–60 psi (379–413 kPa), bez dalszego spadku', source: 'GM 1999 tom 2, s. 6-943' },
  { label: 'Bieg jałowy, silnik rozgrzany', value: '55–60 psi (379–413 kPa)', source: 'GM 1999 tom 2, s. 6-942' },
  { label: 'Maksimum przy testach', value: 'nie przekraczać 75 psi (517 kPa)', source: 'GM 1999 tom 2, s. 6-942' },
  { label: 'Otwarcie zaworka poppet', value: 'ok. 40 psi (280 kPa)', source: 'GM 1999 tom 2, s. 6-1555' },
  { label: 'Test bilansu: odchylenie spadku wtrysku', value: '±1,5 psi (10 kPa) od średniej', source: 'GM 1999 tom 2, s. 6-1360' },
  { label: 'LTFT — próg diagnozy ubogiej mieszanki', value: 'powyżej +20% na jałowym', source: 'GM 1999 tom 2, s. 6-1125' },
  { label: 'Szpilki górnego kolektora V8 — 2 przebiegi', value: '5 N·m → 10 N·m (44 → 89 lb-in)', source: 'GM 1999 tom 2, s. 6-21 i 6-176' },
  { label: 'Śruby górnego kolektora 4.3 — 2 przebiegi', value: '44 → 88 lb-in (ok. 5 → 10 N·m)', source: 'GM 1997 tom 1, sekcja 6A (specyfikacje 4.3)' },
  { label: 'Nakrętki płyty mocującej przewody paliwa', value: '3 N·m (27 lb-in)', source: 'GM 1999 tom 2, s. 6-177' },
  { label: 'Śruba przewodów paliwa', value: '6 N·m (53 lb-in)', source: 'GM 1999 tom 2, s. 6-177' },
  { label: 'Szpilki EVAP purge / wspornik wiązki / cewka', value: '10 N·m / 12 N·m / 12 N·m', source: 'GM 1999 tom 2, s. 6-176–6-177' },
  { label: 'Klej na gwinty używanych szpilek', value: 'GM 12345382 lub odpowiednik', source: 'GM 1999 tom 2, s. 6-176' },
  { label: 'Odblokowanie poppetów wg TSB (warsztat)', value: '150 psi, zestaw J 41413 + J 44466-10', source: 'TSB 00-06-04-003B (kopia)' },
];

