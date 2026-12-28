import type { GuideGraphic, GuideNode, GuidePart, GuideTool, GuideValue } from './guide-tree';

/**
 * Przewodnik Skrzynie i swapy — drzewko decyzyjne: 700R4/4L60 (TV cable),
 * swap 4L60-E → 4L80-E oraz konwersja automat → manual NV3500/NV4500
 * w GMT400 1988–2000. Diagnostykę samej 4L60-E prowadzi osobny
 * przewodnik Skrzynia 4L60-E — tu nie dublujemy go.
 *
 * Treść własnymi słowami. Fakty ze źródeł faktycznie otwartych
 * w sesji budowy (wyszukiwanie i streszczenia artykułów technicznych,
 * forów i baz wiedzy producentów akcesoriów). Rozbieżności źródeł
 * i rzeczy niezweryfikowane oznaczamy wprost jako NIEPEWNOŚĆ.
 * Bez wymyślonych ASIN i cen: linki afiliacyjne do wyszukiwania Amazon
 * po numerze/nazwie części (centralny helper affiliate).
 */

export const SKRZYNIE_GRAPHICS: Record<string, GuideGraphic> = {
  tv: {
    id: 'tv',
    src: '/skrzynie-swapy-illustrations/tv-cable-geometria.svg',
    alt: 'Ilustracja techniczna linki TV skrzyni 700R4: dźwignia przepustnicy z łukiem ruchu, linka prowadząca do korpusu skrzyni i zawór throttle valve w środku',
    plate: '700R4 · LINKA TV',
    view: 'Geometria dźwigni przepustnicy',
    caption: 'Linka TV nie jest linką kickdown jak w TH350. Przenosi położenie przepustnicy na zawór throttle valve i wprost steruje ciśnieniem głównym skrzyni — zła geometria albo regulacja potrafi spalić pakiet 3-4 w kilka mil.',
    legend: ['Dźwignia przepustnicy i łuk ruchu', 'Punkt zaczepienia linki (promień ok. 1 3/32 cala)', 'Linka TV do skrzyni', 'Zawór throttle valve i ciśnienie główne'],
  },
  porownanie: {
    id: 'porownanie',
    src: '/skrzynie-swapy-illustrations/4l60e-4l80e-porownanie.svg',
    alt: 'Ilustracja techniczna porównania skrzyń 4L60-E i 4L80-E: mniejsza obudowa 4L60-E i większa, dłuższa obudowa 4L80-E z przesuniętą poduszką oraz słupki przełożeń biegów',
    plate: '4L60-E vs 4L80-E',
    view: 'Gabaryt, poduszka, przełożenia',
    caption: '4L80-E to elektroniczny potomek TH400: większa, dłuższa i cięższa od 4L60-E, z poduszką dalej z tyłu, wyjściem 32-spline i dłuższą jedynką 2.48 zamiast 3.06. Swap to nie wymiana jeden do jednego.',
    legend: ['4L60-E (rodzina 700R4)', '4L80-E (rodzina TH400)', 'Poduszka przesunięta do tyłu', 'Przełożenia: 3.06/0.70 kontra 2.48/0.75'],
  },
  manual: {
    id: 'manual',
    src: '/skrzynie-swapy-illustrations/manual-swap-kabina.svg',
    alt: 'Ilustracja techniczna konwersji na manual: pedał sprzęgła, pompa sprzęgła na grodzi, przewód hydrauliczny, koło zamachowe ze sprzęgłem i lewarek zmiany biegów',
    plate: 'SWAP NA MANUAL',
    view: 'Kabina, hydraulika, sprzęgło',
    caption: 'Konwersja automat → manual to nie tylko skrzynia: pedały, pompa sprzęgła na grodzi, hydraulika, koło zamachowe zamiast flexplate, sprzęgło, otwór na lewarek i elektronika. Najłatwiej z kompletnym dawcą GMT400.',
    legend: ['Pedał sprzęgła i hamulca', 'Pompa sprzęgła na grodzi', 'Koło zamachowe i sprzęgło', 'Lewarek przez podłogę tunelu'],
  },
  naped: {
    id: 'naped',
    src: '/skrzynie-swapy-illustrations/naped-wal-reduktor.svg',
    alt: 'Ilustracja techniczna linii napędowej po swapie: silnik, skrzynia, belka poprzeczna, reduktor 4x4 i wał napędowy do tylnego mostu',
    plate: 'LINIA NAPĘDOWA PO SWAPIE',
    view: 'Belka, reduktor, wał',
    caption: 'Każdy swap rusza linię napędową: położenie belki poprzecznej, długość i kąt wału, wieloklin wyjścia skrzyni oraz wejście reduktora w 4x4 (27 kontra 32 spline). Mierz na aucie, nie z katalogu.',
    legend: ['Silnik i skrzynia', 'Belka poprzeczna i poduszka', 'Reduktor NP241/NP243 (4x4)', 'Wał napędowy i tylny most'],
  },
};

export const SKRZYNIE_PARTS: GuidePart[] = [
  {
    id: 'tv-cable', name: 'Linka TV 700R4/4L60', number: 'linka TV 700R4',
    fitment: 'GMT400 1988–1992 z 700R4/4L60 (RPO MD8); dobieraj pod rocznik, silnik i 2WD/4WD — NIEPEWNOŚĆ: numeru OE w tej sesji nie zweryfikowaliśmy',
    note: 'Po wymianie obowiązkowa regulacja i jazda próbna. Uszkodzona albo odpięta linka = nie jeździj.',
    search: '700R4 TV cable throttle valve cable GM truck',
  },
  {
    id: 'holley-20-121', name: 'Korektor geometrii TV do gaźnika Holley', number: 'Holley 20-121',
    fitment: 'gaźniki Holley współpracujące z 700R4/200-4R wg instrukcji TV otwartych w sesji',
    note: 'Ustawia punkt zaczepienia linki w prawidłowym promieniu i łuku ruchu dźwigni.',
    search: 'Holley 20-121 throttle valve cable bracket',
  },
  {
    id: 'edelbrock-8026', name: 'Korektor geometrii TV do gaźnika Edelbrock', number: 'Edelbrock 8026',
    fitment: 'gaźniki Edelbrock współpracujące z 700R4/200-4R wg instrukcji TV otwartych w sesji',
    search: 'Edelbrock 8026 TV cable corrector bracket',
  },
  {
    id: 'edelbrock-8018', name: 'Sworzeń zaczepienia linki TV', number: 'Edelbrock 8018',
    fitment: 'do dźwigni przepustnicy bez fabrycznego punktu TV (spawany/montowany wg instrukcji producenta)',
    search: 'Edelbrock 8018 throttle cable stud',
  },
  {
    id: 'konwerter-4l80e', name: 'Konwerter momentu 4L80-E', number: 'konwerter 4L80-E',
    fitment: 'wyłącznie do 4L80-E i pod konkretny silnik; konwerter 4L60-E nie pasuje (inny pilot i rozstaw śrub)',
    note: 'Dobierz stall pod silnik, przełożenie mostu i zastosowanie, nie „jak najmocniejszy”.',
    search: '4L80E torque converter GM truck',
  },
  {
    id: 'flexplate-4l80e', name: 'Flexplate pod 4L80-E', number: 'flexplate 4L80-E',
    fitment: 'pod silnik i konwerter 4L80-E; przy LS inny zestaw niż przy small-block/Vortec — potwierdź przed zakupem',
    search: '4L80E flexplate GM',
  },
  {
    id: 'yoke-32', name: 'Widełki ślizgowe wału 32-spline (TH400/4L80-E)', number: 'yoke 32 spline',
    fitment: '2WD po swapie na 4L80-E (wyjście 32-spline zamiast 27-spline 4L60-E); zmierz wał i krzyżaki',
    search: '32 spline slip yoke TH400 4L80E driveshaft',
  },
  {
    id: 'harness-4l80e', name: 'Adapter wiązki 4L60-E → 4L80-E', number: 'adapter wiązki 4L80-E',
    fitment: 'tylko razem z prawidłową kalibracją PCM pod 4L80-E; sam adapter nie zmienia logiki sterowania',
    note: 'Sprawdź, czy zestaw obejmuje przewód czujnika prędkości wejściowej ISS.',
    search: '4L60E to 4L80E conversion harness adapter',
  },
  {
    id: 'sterownik-4l80e', name: 'Samodzielny sterownik skrzyni 4L80-E', number: 'sterownik 4L80-E',
    fitment: 'gdy PCM auta nie obsługuje 4L80-E albo silnik jest gaźnikowy/swapowany; wymaga sygnału TPS i prędkości',
    search: '4L80E standalone transmission controller',
  },
  {
    id: 'sprzeglo-nv4500', name: 'Komplet sprzęgła NV4500 GMT400', number: 'sprzęgło NV4500',
    fitment: 'dobieraj pod rocznik skrzyni i typ wysprzęglika (zewnętrzny kontra wewnętrzny od ok. 1996); tarcza, docisk i łożysko w komplecie',
    search: 'NV4500 clutch kit GM truck 1996 1997 1998 1999',
  },
  {
    id: 'sprzeglo-nv3500', name: 'Komplet sprzęgła NV3500 GMT400', number: 'sprzęgło NV3500',
    fitment: 'pod silnik (4.3 V6 / 5.0 / 5.7) i rocznik; NV3500 ma zintegrowaną obudowę sprzęgła',
    search: 'NV3500 clutch kit GM truck',
  },
  {
    id: 'kolo-zamachowe', name: 'Koło zamachowe manual (zamiast flexplate)', number: 'koło zamachowe GMT400 manual',
    fitment: 'pod silnik i jego wyważenie; śruby koła i docisku dobierz osobno, nie używaj śrub flexplate „na oko”',
    search: 'GM small block manual flywheel truck 5.7',
  },
  {
    id: 'pompa-sprzegla', name: 'Pompa sprzęgła GMT400', number: 'pompa sprzęgła GMT400',
    fitment: 'pod rocznik i zestaw pedałów dawcy; najlepiej komplet z przewodem i wysprzęglikiem',
    search: 'GMT400 clutch master cylinder 1988 1998 GM truck',
  },
  {
    id: 'olej-nv4500', name: 'Olej do NV4500 wg specyfikacji GM', number: 'GM 12346190',
    fitment: 'syntetyczny GL-4 75W-85 do NV4500; NIEPEWNOŚĆ: źródła sesji podają też numer 12346191 — potwierdź aktualny numer i specyfikację przed zakupem',
    note: 'Nie wlewaj GL-5 do mostów: dodatki EP szkodzą synchronizatorom NV4500.',
    search: 'GM 12346190 NV4500 transmission fluid GL-4 75W-85',
  },
  {
    id: 'lozysko-pilotujace', name: 'Łożysko pilotujące wałka sprzęgłowego', number: 'łożysko pilotujące GM',
    fitment: 'w wał korbowy silnika po automacie; rozmiar potwierdź pomiarem wału i wałka skrzyni',
    search: 'GM pilot bearing manual transmission small block',
  },
];

export const SKRZYNIE_TOOLS: GuideTool[] = [
  { name: 'Manometr ciśnienia skrzyni 0–300 psi', search: 'automatic transmission pressure gauge 300 psi', note: 'Do weryfikacji regulacji TV w 700R4 i diagnostyki ciśnienia głównego; wąż na tyle długi, by widzieć zegar przy silniku.' },
  { name: 'Podnośnik skrzyni biegów', search: 'transmission jack', note: '4L80-E i NV4500 są ciężkie; praca na zwykłym lewarku i deskach to proszenie się o wypadek.' },
  { name: 'Klucz dynamometryczny', search: 'torque wrench 1/2 inch Nm', note: 'Śruby konwertera, koła zamachowego, docisku i belki dokręcaj momentem z manuala rocznika.' },
  { name: 'Narzędzie do centrowania tarczy sprzęgła', search: 'clutch alignment tool GM', note: 'Bez niego skrzynia manualna nie wejdzie na wałek bez siłowania się.' },
  { name: 'Suwmiarka i miara do wału napędowego', search: 'digital caliper 150mm', note: 'Długość wału, wielokliny i średnice mierz na aucie w pozycji roboczej zawieszenia.' },
  { name: 'Skaner OBD-II z danymi skrzyni', search: 'OBD2 scanner GM transmission live data', note: 'Po swapie 4L80-E: biegi zadane, ISS/VSS, TCC i kody. Sam czytnik kodów to za mało.' },
];

const GEARS_TV = 'GEARS Magazine (ATRA), „Adjusting the THM700-R4 Throttle Valve Cable” — otwarty w sesji, opis własnymi słowami';
const TV_GEOMETRIA = 'Instrukcja geometrii linki TV dla 700R4/4L60/200-4R (promień 1 3/32 cala, podział łuku 33/67, korektory Holley 20-121 i Edelbrock 8026) — otwarta w sesji';
const MOTOR_TREND_TV = 'MotorTrend / Chevy High Performance, artykuły o regulacji TV i systemie Bow Tie Overdrives — otwarte w sesji';
const PRZELOZENIA = 'Zestawienia przełożeń 4L60-E/700R4 i 4L80-E oparte o arkusze GM Powertrain / Chevrolet Performance (3.059/1.625/1.000/0.696 kontra 2.482/1.482/1.000/0.750) — otwarte w sesji';
const SWAP_4L80 = 'Przewodniki swapu 4L60-E → 4L80-E (belka, wał 32-spline, konwerter, wiązka, ISS, segment swap / sterownik samodzielny) — otwarte w sesji, opis własnymi słowami';
const NV_BAZA = 'Bazy wiedzy NV3500/NV4500: Novak, Advance Adapters, MotorTrend spotter’s guide i zestawienia RPO/przełożeń — otwarte w sesji';
const NV_OLEJ = 'Materiały o oleju NV4500 (Castrol Syntorq LT, GM 12346190/12346191, GL-4, zakaz GL-5) i nakrętce 5. biegu — otwarte w sesji';
const FORUM_MANUAL = 'Relacje konwersji automat → NV4500 w GMT400 i pokrewnych GM (dawca, pedały, gródź, reduktor 32-spline) — otwarte w sesji, opinie właścicieli streszczone własnymi słowami';
const GMT400_RPO = 'Zestawienie skrzyń GMT400 1988–1998 (700R4/4L60 MD8, 4L60-E M30 od 1993, 4L80-E MT1 od 1991) — otwarte w sesji';

export const SKRZYNIE_VALUES: GuideValue[] = [
  { label: '700R4/4L60 w GMT400', value: '1988–1992, RPO MD8; od 1993 elektroniczna 4L60-E (M30)', source: 'zestawienie GMT400 otwarte w sesji' },
  { label: '4L80-E w GMT400', value: 'od 1991, RPO MT1, cięższe wersje 2500/3500', source: 'zestawienie GMT400 otwarte w sesji' },
  { label: 'Przełożenia 700R4/4L60-E', value: '3.06 / 1.63 / 1.00 / 0.70, wsteczny ok. 2.29', source: 'arkusze GM przez zestawienia sesji' },
  { label: 'Przełożenia 4L80-E', value: '2.48 / 1.48 / 1.00 / 0.75, wsteczny ok. 2.08', source: 'arkusze GM przez zestawienia sesji' },
  { label: 'Przykład: jedynka × most 3.73', value: '4L60-E: 11.41; 4L80-E: 9.26 (ok. 19% mniej mnożenia)', source: 'obliczenie z przełożeń sesji' },
  { label: 'Promień punktu TV', value: 'ok. 1 3/32 cala od środka wałka przepustnicy', source: 'instrukcja geometrii TV sesji' },
  { label: 'Podział łuku dźwigni TV', value: 'ok. 33% ruchu za osią na wolnych, 67% przed osią przy WOT', source: 'instrukcja geometrii TV sesji' },
  { label: 'Punkty zmiany przy lekkim gazie (700R4)', value: 'NIEPEWNOŚĆ: źródła sesji różnią się — ok. 15–18 / 25–30 / 40–50 mph albo 1-2 ok. 15 i 2-3 ok. 28 mph; zależy od mostu i opon', source: 'instrukcja TV i GEARS Magazine, sesja' },
  { label: 'Wyjście skrzyni', value: '4L60-E: 27-spline; 4L80-E i NV4500 4x4: 32-spline', source: 'przewodniki swapu sesji' },
  { label: 'NV3500 przełożenia', value: '4.01 / 2.33 / 1.39 / 1.00 / 0.78, wsteczny 3.57', source: 'MotorTrend spotter’s guide, sesja' },
  { label: 'NV4500 przełożenia (późna)', value: '5.61 / 3.04 / 1.67 / 1.00 / 0.73', source: 'Novak i zestawienia RPO, sesja' },
  { label: 'NV4500 przełożenia (wczesna GM)', value: '6.34 / 3.44 / 1.71 / 1.00 / 0.73 (ok. 1992–1994, RPO MT8)', source: 'Novak i zestawienia RPO, sesja' },
  { label: 'Olej NV4500', value: 'syntetyczny GL-4 75W-85 wg specyfikacji GM 12346190; nie GL-5', source: 'materiały NV4500 sesji' },
];

export const SKRZYNIE_START = 'E0';

export const SKRZYNIE_NODES: Record<string, GuideNode> = {
  E0: {
    id: 'E0', kind: 'start', level: 'każdy',
    title: 'Skrzynie i swapy — od czego zacząć',
    short: '700R4 i linka TV, swap na 4L80-E albo konwersja na manual NV3500/NV4500.',
    graphic: 'porownanie',
    sections: [
      {
        heading: 'Co ten przewodnik robi',
        body: [
          'Trzy tematy, które w GMT400 najczęściej kończą się drogą pomyłką: linka TV w 700R4 traktowana jak kickdown, swap 4L80-E traktowany jak wymiana jeden do jednego oraz konwersja na manual liczona tylko ceną samej skrzyni.',
          'Diagnostykę objawów 4L60-E (ślizganie, brak biegu, kody) prowadzi osobny przewodnik Skrzynia 4L60-E. Tu zajmujemy się regulacją TV i swapami.',
        ],
      },
      {
        heading: 'Zasada bezpieczeństwa',
        bullets: [
          '700R4 z odpiętą, zerwaną albo źle ustawioną linką TV: nie jeździj. Zbyt niskie ciśnienie potrafi spalić pakiet 3-4 w kilka mil.',
          'Swap planuj jako komplet: skrzynia, konwerter/sprzęgło, belka, wał, wiązka i kalibracja. Sama skrzynia to zwykle mniejszość kosztu i pracy.',
          'W Polsce dolicz dostępność dawców i części oraz formalności zmiany rodzaju skrzyni — NIEPEWNOŚĆ: aktualne wymogi rejestracyjne potwierdź przed swapem, nie po nim.',
        ],
      },
    ],
    links: [
      { href: '/poradniki/skrzynia-4l60e', label: 'Przewodnik: skrzynia 4L60-E' },
      { href: '/poradniki/naped-4x4', label: 'Przewodnik: napęd 4x4' },
      { href: '/poradniki/zamiennosc', label: 'Przewodnik: zamienność' },
      { href: '/diagnoza', label: 'Diagnoza objawów' },
    ],
    answers: [
      { label: 'Nie wiem, jaką mam skrzynię', next: 'A1' },
      { label: '700R4 źle zmienia biegi / linka TV', next: 'A2' },
      { label: 'Chcę ustawić linkę TV krok po kroku', next: 'A3' },
      { label: 'Swap 4L60-E → 4L80-E', next: 'A4' },
      { label: 'Swap na manual: NV3500 czy NV4500?', next: 'A5' },
      { label: 'Mam już manual albo dawcę — zakres prac', next: 'A6' },
    ],
    sources: [GMT400_RPO, GEARS_TV, SWAP_4L80],
  },
  A1: {
    id: 'A1', kind: 'question', level: 'każdy',
    title: 'Którą skrzynię masz w aucie?',
    short: 'Rocznik i RPO z naklejki w schowku mówią więcej niż opowieść sprzedawcy.',
    sections: [
      {
        heading: 'Szybka mapa GMT400',
        bullets: [
          '1988–1992 lekkie wersje: zwykle 700R4, później nazwana 4L60 (RPO MD8) — hydrauliczna, z linką TV.',
          'Od 1993 lekkie wersje: 4L60-E (RPO M30) — elektroniczna, bez linki TV; ciśnieniem i biegami steruje PCM.',
          'Od 1991 cięższe 2500/3500: 4L80-E (RPO MT1) — elektroniczny potomek TH400.',
          'Manuale: NV3500 w lżejszych autach, NV4500 (RPO MT8, później MW3) w cięższych 2500/3500.',
          'Po 25+ latach skrzynia mogła być wymieniana. Rocznik auta to wskazówka, nie dowód — potwierdź RPO, miskę, złącze i liczbę biegów.',
        ],
      },
    ],
    links: [
      { href: '/narzedzia/rpo', label: 'Dekoder RPO' },
      { href: '/poradniki/skrzynia-4l60e', label: 'Przewodnik: skrzynia 4L60-E' },
      { href: '/poradniki/zamiennosc', label: 'Przewodnik: zamienność' },
    ],
    answers: [
      { label: 'Pokaż rozpoznanie po RPO i obudowie', next: 'T1' },
      { label: 'Mam 700R4 — idę do linki TV', next: 'A2' },
      { label: 'Mam 4L60-E i myślę o 4L80-E', next: 'A4' },
      { label: 'Chcę manual zamiast automatu', next: 'A5' },
    ],
    sources: [GMT400_RPO, NV_BAZA],
  },
  A2: {
    id: 'A2', kind: 'question', level: 'każdy',
    title: '700R4 źle zmienia biegi — czy to linka TV?',
    short: 'Za wczesne, miękkie zmiany albo brak kickdownu to najpierw linka, nie remont.',
    graphic: 'tv',
    sections: [
      {
        heading: 'Objawy, które wskazują na TV',
        bullets: [
          'Zmiany za wcześnie i za miękko, ślizganie przy gazie: linka za luźna albo geometria dźwigni zła — ciśnienie za niskie.',
          'Zmiany za późno i twardo: linka za ciasna albo zawór TV zacięty.',
          'Brak redukcji przy pełnym gazie (kickdown): za mały skok linki przy WOT.',
          'Objawy zaczęły się po wymianie gaźnika, przepustnicy, kolektora albo linki: geometria prawie na pewno do sprawdzenia.',
        ],
      },
      {
        heading: 'Czego nie robić',
        bullets: [
          'Nie jeździj „na próbę” z odpiętą linką. To nie TH350, gdzie kickdown można odłożyć na później.',
          'Nie reguluj punktów zmiany samą linką w nieskończoność: punkty przy WOT ustala głównie regulator (governor), linka ustala ciśnienie i zachowanie przy częściowym gazie.',
        ],
      },
    ],
    answers: [
      { label: 'Jak działa linka TV i dlaczego jest krytyczna?', next: 'T2' },
      { label: 'Objawy za luźnej / za ciasnej linki', next: 'T5' },
      { label: 'Od razu regulacja krok po kroku', next: 'T3' },
    ],
    sources: [GEARS_TV, MOTOR_TREND_TV, TV_GEOMETRIA],
  },
  A3: {
    id: 'A3', kind: 'question', level: 'z narzędziami',
    title: 'Ustawianie linki TV 700R4',
    short: 'Najpierw geometria dźwigni, potem regulacja zapadkowa, na końcu jazda próbna.',
    graphic: 'tv',
    sections: [
      {
        heading: 'Kolejność ma znaczenie',
        body: [
          'Fabryczna linka ma regulację zapadkową (ratchet): resetujesz suwak, otwierasz przepustnicę do WOT i mechanizm ustawia długość. To działa tylko przy fabrycznej geometrii dźwigni przepustnicy.',
          'Przy gaźniku Holley/Edelbrock, innym TBI albo swapie silnika najpierw potrzebny jest korektor geometrii, inaczej regulacja zapadkowa ustawi złą długość bardzo precyzyjnie.',
        ],
      },
    ],
    answers: [
      { label: 'Fabryczne TBI/gaźnik — regulacja zapadkowa', next: 'T3' },
      { label: 'Gaźnik Holley/Edelbrock albo swap — geometria', next: 'T4' },
      { label: 'Chcę zweryfikować manometrem ciśnienia', next: 'T6' },
    ],
    sources: [GEARS_TV, TV_GEOMETRIA],
  },
  A4: {
    id: 'A4', kind: 'question', level: 'warsztat',
    title: 'Swap 4L60-E → 4L80-E: czy warto i co obejmuje?',
    short: 'Mocniejsza skrzynia, ale dłuższa jedynka, inny wał, belka, konwerter i kalibracja.',
    graphic: 'porownanie',
    sections: [
      {
        heading: 'Kiedy swap ma sens',
        bullets: [
          'Duży moment, holowanie, LS swap albo kolejna spalona 4L60-E przy uczciwej eksploatacji.',
          'Gdy liczysz się z dłuższą jedynką: 2.48 zamiast 3.06 to ok. 19% mniej mnożenia na starcie przy tym samym moście; czasem trzeba krótszego przełożenia mostu.',
          'Gdy masz dawcę GMT400 2500/3500 z belką, wałem/reduktorem i wiązką — komplet z jednego auta upraszcza wszystko.',
        ],
      },
      {
        heading: 'Kiedy nie warto',
        bullets: [
          'Seryjny Vortec 5.7, spokojna jazda, jedna awaria 4L60-E po 300 tys. km: porządna odbudowa 4L60-E bywa tańsza i zachowuje przełożenia.',
          'Gdy budżet kończy się na samej skrzyni. Bez konwertera, wału, belki i kalibracji auto nie wyjedzie.',
        ],
      },
    ],
    links: [
      { href: '/poradniki/skrzynia-4l60e', label: 'Przewodnik: skrzynia 4L60-E' },
      { href: '/poradniki/ls-swap', label: 'Przewodnik: LS swap' },
      { href: '/poradniki/pcm-0411', label: 'Przewodnik: PCM 0411' },
    ],
    answers: [
      { label: 'Przełożenia i konsekwencje dla jazdy', next: 'T7' },
      { label: 'Mechanika: belka, wał, konwerter, 4x4', next: 'T8' },
      { label: 'Elektronika: wiązka, ISS, kalibracja PCM', next: 'T9' },
      { label: 'Może lepiej odbudować 4L60-E?', next: 'R8' },
    ],
    sources: [SWAP_4L80, PRZELOZENIA],
  },
  A5: {
    id: 'A5', kind: 'question', level: 'każdy',
    title: 'Manual swap: NV3500 czy NV4500?',
    short: 'NV3500: lżejsza i płynniejsza. NV4500: granny first i zapas na moment.',
    graphic: 'manual',
    sections: [
      {
        heading: 'Krótka decyzja',
        bullets: [
          'NV3500: zintegrowana obudowa sprzęgła, jedynka 4.01 i nadbieg 0.78 — bliżej osobowego charakteru, za 4.3 V6 i small-blockami w lżejszych truckach.',
          'NV4500: żeliwna, jedynka 5.61 (wczesna GM 6.34) i nadbieg 0.73 — do holowania, terenu i dużego momentu, kosztem masy i dłuższych skoków lewarka.',
          'Suburban/Tahoe z Vortec 5.7 i planem holowania: NV4500 daje zapas. Lekki pickup 2WD do jazdy na co dzień: NV3500 bywa przyjemniejsza.',
          'NIEPEWNOŚĆ: granicznych momentów producenta dla obu skrzyń w tej sesji nie zweryfikowaliśmy — nie dobieraj skrzyni pod jedną liczbę z forum.',
        ],
      },
    ],
    answers: [
      { label: 'NV3500 — charakterystyka i pułapki', next: 'T10' },
      { label: 'NV4500 — wersje, przełożenia, pułapki', next: 'T11' },
      { label: 'Zakres prac konwersji na manual', next: 'A6' },
    ],
    sources: [NV_BAZA, FORUM_MANUAL],
  },
  A6: {
    id: 'A6', kind: 'question', level: 'warsztat',
    title: 'Konwersja automat → manual: zakres prac',
    short: 'Dawca GMT400 z pedałami i hydrauliką oszczędza więcej niż tania skrzynia.',
    graphic: 'manual',
    sections: [
      {
        heading: 'Komplet, którego potrzebujesz',
        bullets: [
          'Skrzynia z obudową sprzęgła, lewarkiem i — w 4x4 — reduktorem albo wejściem reduktora o właściwym wieloklinie.',
          'Pedały sprzęgła/hamulca, pompa sprzęgła, przewód i wysprzęglik zgodne z rocznikiem skrzyni.',
          'Koło zamachowe, sprzęgło, łożysko pilotujące i śruby — flexplate i konwerter automatu wychodzą.',
          'Belka/poduszka, wał o właściwej długości, osłony, otwór i gumy lewarka w tunelu.',
          'Elektronika: kalibracja PCM pod manual, światła cofania, blokada rozruchu, VSS i tempomat.',
        ],
      },
    ],
    answers: [
      { label: 'Mechanika krok po kroku', next: 'T12' },
      { label: 'Elektronika i PCM po konwersji', next: 'T13' },
      { label: 'Oleje, mity i pułapki manuali', next: 'T14' },
    ],
    sources: [FORUM_MANUAL, NV_BAZA],
  },
  T1: {
    id: 'T1', kind: 'check', level: 'każdy',
    title: 'Rozpoznanie skrzyni: RPO, złącze, linka',
    short: 'MD8 = 700R4/4L60, M30 = 4L60-E, MT1 = 4L80-E, MT8/MW3 = NV4500.',
    sections: [
      {
        heading: 'Sprawdź w tej kolejności',
        steps: [
          'Naklejka RPO w schowku: MD8 (700R4/4L60), M30 (4L60-E), MT1 (4L80-E), MT8/MW3 (NV4500).',
          'Przy przepustnicy: linka TV idąca do skrzyni oznacza 700R4/4L60. Brak linki i duża wtyczka elektryczna na skrzyni oznaczają wersję „E”.',
          'Liczba biegów i charakter: manual 5-biegowy z bardzo krótką jedynką to zwykle NV4500; płynniejsza jedynka ok. 4.0 to NV3500.',
          'Tabliczka i odlewy obudowy oraz kształt miski porównaj z katalogiem rocznika — po swapach RPO opisuje auto z fabryki, niekoniecznie skrzynię dziś.',
        ],
      },
      {
        heading: 'NIEPEWNOŚĆ',
        body: ['Kodu RPO dla NV3500 w tej sesji nie zweryfikowaliśmy w wiarygodnym zestawieniu, dlatego go tu nie podajemy. Rozpoznaj ją po zintegrowanej obudowie sprzęgła i przełożeniach, a zakup potwierdź pomiarem i zdjęciami sprzedawcy.'],
      },
    ],
    links: [
      { href: '/narzedzia/rpo', label: 'Dekoder RPO' },
      { href: '/poradniki/zamiennosc', label: 'Przewodnik: zamienność' },
      { href: '/poradniki/gdzie-kupic', label: 'Gdzie kupić części' },
    ],
    answers: [
      { label: 'To 700R4 — objawy linki TV', next: 'A2' },
      { label: 'To 4L60-E — rozważam 4L80-E', next: 'A4' },
      { label: 'Chcę manual — wybór skrzyni', next: 'A5' },
    ],
    sources: [GMT400_RPO, NV_BAZA],
  },
  T2: {
    id: 'T2', kind: 'info', level: 'każdy',
    title: 'Linka TV to nie kickdown: steruje ciśnieniem',
    short: 'Położenie przepustnicy → zawór TV → ciśnienie główne i punkty zmiany.',
    graphic: 'tv',
    sections: [
      {
        heading: 'Zasada działania',
        body: [
          'W 700R4 nie ma modulatora podciśnieniowego jak w TH350. Linka TV przenosi ruch przepustnicy na zawór throttle valve w korpusie zaworowym. Im bardziej otwarta przepustnica, tym wyższe ciśnienie główne i późniejsze, twardsze zmiany; przy pełnym gazie dochodzi wymuszona redukcja.',
          'Ciśnienie regulatora rośnie z prędkością auta i „walczy” z ciśnieniem TV o moment zmiany biegu. Dlatego linka wpływa i na twardość, i na punkty zmiany przy częściowym gazie.',
        ],
      },
      {
        heading: 'Dlaczego błąd zabija skrzynię',
        bullets: [
          'Za luźna linka = za niskie ciśnienie przy obciążeniu = ślizganie sprzęgieł, najpierw zwykle pakiet 3-4.',
          'Instrukcje geometrii ostrzegają wprost: złe podłączenie potrafi spalić pakiet 3-4 w kilka mil.',
          'Za ciasna linka = za wysokie ciśnienie, późne i twarde zmiany, obciążenie pompy i uszczelnień.',
        ],
      },
    ],
    answers: [
      { label: 'Regulacja zapadkowa krok po kroku', next: 'T3' },
      { label: 'Geometria przy innym gaźniku/TBI', next: 'T4' },
      { label: 'Plan: ustaw linkę TV i zweryfikuj', next: 'R1' },
    ],
    sources: [TV_GEOMETRIA, MOTOR_TREND_TV, GEARS_TV],
  },
  T3: {
    id: 'T3', kind: 'check', level: 'z narzędziami',
    title: 'Regulacja zapadkowa linki TV krok po kroku',
    short: 'Reset suwaka, WOT, jazda próbna i test redukcji 2-1.',
    graphic: 'tv',
    sections: [
      {
        heading: 'Przed regulacją',
        bullets: [
          'Silnik zgaszony, auto zabezpieczone. Sprawdź, czy przepustnica otwiera się w pełni pedałem gazu — nie tylko ręką przy silniku.',
          'Odpięta linka ma chodzić płynnie w obie strony. Opór oznacza uszkodzoną linkę albo problem z tłoczkiem/cięgłem TV w skrzyni.',
          'Poziom i stan ATF sprawdź przed jazdą próbną; regulacja nie naprawi spalonego oleju ani ślizgającego pakietu.',
        ],
      },
      {
        heading: 'Regulacja wstępna (coarse)',
        steps: [
          'Wciśnij przycisk zwalniający na obudowie regulacji i cofnij suwak/pancerz w stronę wspornika do oporu, potem zwolnij przycisk.',
          'Pomocnik wciska pedał gazu do podłogi (pełne WOT), a mechanizm zapadkowy sam ustawia długość linki. Nie dociągaj jej ręką „na zapas”.',
          'Zwolnij pedał, zaznacz położenie suwaka markerem, żeby móc wrócić do tego ustawienia.',
        ],
      },
      {
        heading: 'Jazda próbna i korekta',
        steps: [
          'Przy lekkim gazie obserwuj zmiany 1-2 i 2-3. Źródła sesji podają orientacyjnie ok. 15 mph i ok. 28 mph, inne zestawienie 15–18 / 25–30 / 40–50 mph — NIEPEWNOŚĆ: zależy od przełożenia mostu i opon, traktuj jako zakres, nie normę.',
          'Za późne zmiany: przesuń regulację o kilka klików do przodu (wcześniejsze zmiany). Za wczesne: kilka klików do tyłu. Po każdej korekcie ta sama trasa i ten sam gaz.',
          'Test obowiązkowy: po zmianie 1-2 przy lekkim gazie wciśnij gaz do podłogi — skrzynia musi zredukować 2-1. Bez tej redukcji nie oddawaj auta do jazdy; koryguj o klik w stronę ciaśniejszej linki.',
          'Na końcu sprawdź bieg 4 i blokadę konwertera TCC przy stałej prędkości.',
        ],
      },
    ],
    partIds: ['tv-cable'],
    toolNames: ['Manometr ciśnienia skrzyni 0–300 psi'],
    answers: [
      { label: 'Zmiany nadal złe mimo regulacji', next: 'T5' },
      { label: 'Weryfikacja manometrem ciśnienia', next: 'T6' },
      { label: 'Plan: regulacja TV od A do Z', next: 'R1' },
    ],
    sources: [GEARS_TV, TV_GEOMETRIA],
  },
  T4: {
    id: 'T4', kind: 'check', level: 'z narzędziami',
    title: 'Geometria TV przy gaźniku Holley/Edelbrock i swapach',
    short: 'Promień ok. 1 3/32 cala i podział łuku 33/67 — inaczej ciśnienie rośnie źle.',
    graphic: 'tv',
    sections: [
      {
        heading: 'Wymiary, które muszą się zgadzać',
        bullets: [
          'Punkt zaczepienia linki ma być ok. 1 3/32 cala od środka wałka przepustnicy.',
          'Patrząc od lewej strony: na wolnych ok. 33% ruchu dźwigni ma być za osią wałka, przy WOT ok. 67% przed osią (orientacyjnie 1/2 cala za i 1 cal przed osią).',
          'Dzięki temu ciśnienie rośnie szybko tuż po ruszeniu przepustnicy i wolniej przy dużym gazie. Równy, liniowy naciąg daje za niskie ciśnienie przy lekkim gazie.',
          'Przy WOT linka ma być wyciągnięta do końca; na wolnych źródła sesji podają wyciągnięcie ok. 3/8–1/2 cala.',
        ],
      },
      {
        heading: 'Korektory i zestawy',
        bullets: [
          'Holley: korektor 20-121. Edelbrock: korektor 8026, sworzeń 8018. To numery z instrukcji geometrii otwartej w sesji — potwierdź pod konkretny gaźnik.',
          'Systemy typu Bow Tie Overdrives TV Made EZ ustawiają geometrię pod konkretny gaźnik i pozwalają stroić charakter zmian położeniem sworznia — po zmianie położenia trzeba skorygować wysokość wspornika linki.',
          'Przy EFI/TBI po swapie nie zakładaj, że fabryczny punkt linki pasuje. Zmierz promień i łuk, a potem zweryfikuj ciśnienie manometrem.',
        ],
      },
    ],
    partIds: ['holley-20-121', 'edelbrock-8026', 'edelbrock-8018', 'tv-cable'],
    answers: [
      { label: 'Po korektorze: regulacja zapadkowa', next: 'T3' },
      { label: 'Weryfikacja ciśnienia manometrem', next: 'T6' },
      { label: 'Plan: korektor geometrii TV', next: 'R2' },
    ],
    sources: [TV_GEOMETRIA, MOTOR_TREND_TV],
  },
  T5: {
    id: 'T5', kind: 'check', level: 'z narzędziami',
    title: 'Objawy złej linki TV i granica regulacji',
    short: 'Za luźna pali pakiet 3-4, za ciasna wali biegami. Dalej: ciśnienie.',
    sections: [
      {
        heading: 'Za luźna linka',
        bullets: [
          'Wczesne, miękkie zmiany, ślizganie przy dodawaniu gazu, brak lub słaby kickdown.',
          'Ryzyko: za niskie ciśnienie główne i spalenie pakietu 3-4 nawet na krótkim dystansie.',
        ],
      },
      {
        heading: 'Za ciasna linka',
        bullets: [
          'Późne, twarde zmiany, auto „trzyma” bieg przy lekkim gazie.',
          'Przy WOT zapadka może przeskakiwać i sama wydłużać ustawienie — słychać klikanie przy próbie pełnego otwarcia.',
        ],
      },
      {
        heading: 'Kiedy przestać regulować',
        bullets: [
          'Brak redukcji 2-1 przy pełnym gazie mimo prawidłowej geometrii i regulacji.',
          'Ślizganie na biegu 3/4, spalony ATF, opiłki w misce: to już uszkodzenie mechaniczne, nie regulacja.',
          'Linka chodzi ciężko albo tłoczek TV nie wraca: diagnoza wnętrza skrzyni, nie kolejne kliki suwaka.',
          'Punkty zmiany przy WOT ustala głównie governor (sprężynki i ciężarki), nie linka — nie stroi się ich linką.',
        ],
      },
    ],
    links: [{ href: '/poradniki/skrzynia-4l60e', label: 'Przewodnik: skrzynia 4L60-E (objawy pokrewne)' }],
    answers: [
      { label: 'Pomiar ciśnienia głównego', next: 'T6' },
      { label: 'Plan: diagnoza ciśnienia / warsztat', next: 'R3' },
      { label: 'Wróć do regulacji krok po kroku', next: 'T3' },
    ],
    sources: [GEARS_TV, TV_GEOMETRIA, MOTOR_TREND_TV],
  },
  T6: {
    id: 'T6', kind: 'check', level: 'warsztat',
    title: 'Weryfikacja TV manometrem ciśnienia',
    short: 'Manometr 0–300 psi w porcie diagnostycznym rozstrzyga spór o regulację.',
    sections: [
      {
        heading: 'Jak źródła sesji opisują pomiar',
        steps: [
          'Podłącz manometr 0–300 psi do portu diagnostycznego pompy nad wałkiem wybieraka (korek 1/8 NPT), wąż poprowadź tak, by widzieć zegar przy silniku.',
          'Sprawdź poziom ATF. Na pracującym silniku zwolnij suwak linki i przesuwaj go, aż ciśnienie przestanie spadać — zapisz wartość.',
          'Powoli cofaj suwak, aż ciśnienie zacznie rosnąć, i zablokuj regulację. Według opisu sesji odczyt ma być w granicach ok. 2 psi od zapisanego minimum.',
          'Po regulacji jazda próbna: punkty zmiany przy lekkim gazie, redukcja 2-1 przy WOT, bieg 4 i TCC.',
        ],
      },
      {
        heading: 'NIEPEWNOŚĆ',
        body: ['Bezwzględnych wartości ciśnienia dla konkretnego rocznika i wersji 700R4 w tej sesji nie zweryfikowaliśmy w manualu GM, dlatego ich tu nie podajemy. Procedura powyżej ustawia punkt startu ciśnienia; normę ciśnienia weź z manuala swojego rocznika albo oddaj pomiar warsztatowi skrzyniowemu.'],
      },
    ],
    toolNames: ['Manometr ciśnienia skrzyni 0–300 psi'],
    answers: [
      { label: 'Plan: regulacja TV z weryfikacją', next: 'R1' },
      { label: 'Ciśnienie złe mimo regulacji — plan warsztatowy', next: 'R3' },
    ],
    sources: [MOTOR_TREND_TV, GEARS_TV],
  },
  T7: {
    id: 'T7', kind: 'info', level: 'każdy',
    title: '4L80-E: przełożenia zmieniają charakter auta',
    short: 'Jedynka 2.48 zamiast 3.06, nadbieg 0.75 zamiast 0.70.',
    graphic: 'porownanie',
    sections: [
      {
        heading: 'Liczby',
        bullets: [
          '700R4/4L60-E: 3.06 / 1.63 / 1.00 / 0.70. 4L80-E: 2.48 / 1.48 / 1.00 / 0.75.',
          'Z mostem 3.73 mnożenie jedynki spada z 11.41 do 9.26 — start i podjazd z przyczepą będą słabsze przy tym samym silniku i moście.',
          'Nadbieg 0.75 zamiast 0.70 podnosi obroty na trasie o ok. 7% przy tej samej prędkości.',
          'Kompensacja krótszym mostem (np. z 3.42 na 3.73/4.10) przywraca start, ale podnosi obroty jeszcze bardziej — licz cały układ, nie samą skrzynię.',
        ],
      },
      {
        heading: 'Wniosek praktyczny',
        body: ['4L80-E kupujesz dla wytrzymałości, nie dla osiągów. Jeśli auto ma zostać żwawe na seryjnym moście, dolicz zmianę przełożenia mostu albo świadomie zaakceptuj spokojniejszy start.'],
      },
    ],
    links: [
      { href: '/poradniki/tylny-most', label: 'Przewodnik: tylny most i G80' },
      { href: '/poradniki/felgi-opony', label: 'Przewodnik: felgi i opony' },
    ],
    answers: [
      { label: 'Mechanika swapu 4L80-E', next: 'T8' },
      { label: 'Elektronika swapu 4L80-E', next: 'T9' },
      { label: 'Plan: swap 4L80-E w 2WD', next: 'R4' },
    ],
    sources: [PRZELOZENIA, SWAP_4L80],
  },
  T8: {
    id: 'T8', kind: 'check', level: 'warsztat',
    title: '4L80-E mechanika: belka, wał, konwerter, reduktor',
    short: 'Dłuższa obudowa, poduszka dalej, wyjście 32-spline, własny konwerter.',
    graphic: 'naped',
    sections: [
      {
        heading: 'Elementy, które zwykle trzeba zmienić',
        bullets: [
          'Belka poprzeczna: poduszka 4L80-E siedzi dalej z tyłu. W GMT400 najprościej belka z dawcy 2500/3500 albo przesunięcie/modyfikacja z zachowaniem kąta wału.',
          'Wał napędowy 2WD: zwykle skrócenie i wyważenie oraz widełki 32-spline zamiast 27-spline. Mierz długość na aucie w pozycji roboczej.',
          'Konwerter i flexplate: wyłącznie pod 4L80-E i silnik. Konwerter 4L60-E nie pasuje pilotem i rozstawem śrub.',
          'Chłodzenie: przewody i złącza chłodnicy porównaj pod rocznik skrzyni i chłodnicy — NIEPEWNOŚĆ: gwintów złączy w tej sesji nie weryfikowaliśmy, nie zamawiaj „na oko”.',
          'Wybierak i cięgło/linkę oraz osłony porównaj z dawcą; zakresy P-R-N-D muszą zgadzać się z detentami skrzyni.',
        ],
      },
      {
        heading: '4x4',
        bullets: [
          'Reduktor NP241/NP243 za 4L60-E ma wejście 27-spline; za 4L80-E potrzebne jest wejście 32-spline i właściwy adapter.',
          'Najprościej: komplet skrzynia + adapter + reduktor z dawcy 2500/3500. Wymiana samego wałka wejściowego reduktora też jest możliwa, ale wymaga rozbiórki i weryfikacji wersji reduktora.',
          'Po zmianie długości zestawu sprawdź wały przedni i tylny oraz kąty pracy krzyżaków.',
        ],
      },
    ],
    partIds: ['konwerter-4l80e', 'flexplate-4l80e', 'yoke-32'],
    toolNames: ['Podnośnik skrzyni biegów', 'Suwmiarka i miara do wału napędowego'],
    links: [{ href: '/poradniki/naped-4x4', label: 'Przewodnik: napęd 4x4' }],
    answers: [
      { label: 'Elektronika: wiązka i kalibracja', next: 'T9' },
      { label: 'Plan: swap 4L80-E w 2WD', next: 'R4' },
      { label: 'Plan: swap 4L80-E w 4x4', next: 'R5' },
    ],
    sources: [SWAP_4L80],
  },
  T9: {
    id: 'T9', kind: 'check', level: 'warsztat',
    title: '4L80-E elektronika: wiązka, ISS i kalibracja PCM',
    short: 'Sam adapter wtyczki nie wystarczy — PCM musi wiedzieć, że steruje 4L80-E.',
    sections: [
      {
        heading: 'Co się różni',
        bullets: [
          'Pinout głównego złącza 4L80-E różni się od 4L60-E: potrzebny adapter wiązki albo przepinowanie wtyczki według schematu rocznika.',
          '4L80-E używa czujnika prędkości wejściowej ISS z przodu skrzyni; 4L60-E ma tylko czujnik wyjściowy. Przewód ISS trzeba doprowadzić do PCM/sterownika.',
          'Logika solenoidów, ciśnienia i TCC jest inna: kalibracja pod 4L60-E nie wysteruje poprawnie 4L80-E.',
        ],
      },
      {
        heading: 'Dwie drogi sterowania',
        bullets: [
          'Kalibracja PCM (segment swap / program pod 4L80-E) tam, gdzie PCM i oprogramowanie to obsługują — w GMT400 1996–2000 z PCM „black box” NIEPEWNOŚĆ: zakres możliwości zależy od rocznika i tunera; potwierdź przed zakupem skrzyni, rozważ też PCM 0411.',
          'Samodzielny sterownik skrzyni: niezależny od PCM silnika, wymaga sygnału TPS i prędkości. Dobra droga przy gaźniku, TBI i swapach silnika.',
          'Po pierwszym uruchomieniu skanerem sprawdź: bieg zadany i rzeczywisty, ISS/VSS, poślizg TCC, temperaturę ATF i kody błędów.',
        ],
      },
    ],
    partIds: ['harness-4l80e', 'sterownik-4l80e'],
    toolNames: ['Skaner OBD-II z danymi skrzyni'],
    links: [
      { href: '/poradniki/pcm-0411', label: 'Przewodnik: PCM 0411' },
      { href: '/poradniki/tuning', label: 'Przewodnik: tuning' },
      { href: '/kody-obd', label: 'Kody błędów' },
    ],
    answers: [
      { label: 'Plan: swap 4L80-E w 2WD', next: 'R4' },
      { label: 'Plan: swap 4L80-E w 4x4', next: 'R5' },
      { label: 'Pułapki i mity swapów', next: 'T14' },
    ],
    sources: [SWAP_4L80],
  },
  T10: {
    id: 'T10', kind: 'info', level: 'każdy',
    title: 'NV3500: lżejszy manual do lżejszych GMT400',
    short: 'Jedynka 4.01, nadbieg 0.78, zintegrowana obudowa sprzęgła.',
    sections: [
      {
        heading: 'Charakterystyka',
        bullets: [
          'Przełożenia wg źródeł sesji: 4.01 / 2.33 / 1.39 / 1.00 / 0.78, wsteczny 3.57.',
          'Stosowana w GM truckach za 4.3 V6 i small-blockami; obudowa sprzęgła jest zintegrowana z obudową skrzyni, więc „sama skrzynia bez bellhousingu” to w praktyce inny zakup niż NV4500.',
          'Charakter bliższy osobówce niż NV4500: krótsze skoki, lżejsza praca lewarka, mniej zapasu na holowanie i duży moment.',
        ],
      },
      {
        heading: 'Pułapki zakupu',
        bullets: [
          'Wersje GM, Dodge i Jeep różnią się obudową, wałkiem wejściowym i wyjściem — kupuj wersję GM pod swój silnik i napęd, ze zdjęciami tabliczki i wałków.',
          'Sprawdź synchronizatory na jeździe próbnej dawcy, hałas łożysk i wycieki; remont manuala w Polsce policz przed zakupem, nie po.',
          'Olej: źródła sesji wiążą NV3500 z płynem synchromesh — NIEPEWNOŚĆ: specyfikacji dla konkretnego rocznika nie zweryfikowaliśmy w manualu GM; potwierdź przed wymianą, nie wlewaj ATF ani GL-5 „bo manual”.',
        ],
      },
    ],
    partIds: ['sprzeglo-nv3500', 'kolo-zamachowe', 'lozysko-pilotujace'],
    answers: [
      { label: 'Porównaj z NV4500', next: 'T11' },
      { label: 'Mechanika konwersji na manual', next: 'T12' },
      { label: 'Plan: swap NV3500', next: 'R6' },
    ],
    sources: [NV_BAZA, NV_OLEJ],
  },
  T11: {
    id: 'T11', kind: 'info', level: 'każdy',
    title: 'NV4500: wersje GM, granny first i wysprzęglik',
    short: 'Wczesna 6.34 (MT8), późna 5.61 (MW3); od ok. 1996 wysprzęglik wewnętrzny.',
    graphic: 'manual',
    sections: [
      {
        heading: 'Wersje, które musisz rozróżnić',
        bullets: [
          'Wczesna GM ok. 1992–1994 (RPO MT8): jedynka 6.34, dwójka 3.44, trójka 1.71, nadbieg 0.73; wsteczny w najwcześniejszych bez synchronizacji; rozstaw śrub obudowy sprzęgła inny niż późniejszy standard GM.',
          'Późniejsza GM (RPO MW3): 5.61 / 3.04 / 1.67 / 1.00 / 0.73. Od ok. 1996 źródła sesji wskazują wewnętrzny wysprzęglik z łożyskiem oporowym — sprzęgło i hydraulika muszą być z tego samego rocznika.',
          'Wersje Dodge (zwłaszcza Cummins/V10) różnią się wałkiem wejściowym, obudową i wyjściem. „NV4500 to NV4500” to najdroższe zdanie przy zakupie.',
          '4x4: wyjście 32-spline — reduktor po automacie 4L60-E/700R4 wymaga wejścia 32-spline albo kompletu z dawcy manuala/4L80-E.',
        ],
      },
      {
        heading: 'Eksploatacja',
        bullets: [
          'Olej wyłącznie wg specyfikacji NV4500: syntetyczny GL-4 75W-85 (Castrol Syntorq LT / GM 12346190). GL-5 do mostów szkodzi synchronizatorom.',
          'Utrata 5. biegu przez odkręcającą się nakrętkę wałka głównego dotyczy głównie Dodge Cummins przy holowaniu na niskich obrotach; w GM źródła sesji opisują ją jako rzadką. Nie spawaj nakrętki do wałka.',
        ],
      },
    ],
    partIds: ['sprzeglo-nv4500', 'olej-nv4500', 'kolo-zamachowe'],
    answers: [
      { label: 'Mechanika konwersji na manual', next: 'T12' },
      { label: 'Oleje i mity manuali', next: 'T14' },
      { label: 'Plan: swap NV4500', next: 'R7' },
    ],
    sources: [NV_BAZA, NV_OLEJ, FORUM_MANUAL],
  },
  T12: {
    id: 'T12', kind: 'check', level: 'warsztat',
    title: 'Manual swap mechanika: pedały, gródź, sprzęgło, wał',
    short: 'Najwięcej czasu zjada kabina i hydraulika, nie sama skrzynia.',
    graphic: 'naped',
    sections: [
      {
        heading: 'Kabina i hydraulika',
        bullets: [
          'Zestaw pedałów z dawcy GMT400 manual; pedał hamulca automatu jest szerszy i zwykle wymienia się komplet.',
          'Pompa sprzęgła na grodzi: w relacjach sesji gródź ma przetłoczenia/punkty pod otwory, ale w aucie z automatem trzeba je wywiercić i uszczelnić. Mierz z pompą dawcy w ręku.',
          'Przewód hydrauliczny i wysprzęglik zgodne z rocznikiem skrzyni; odpowietrzanie wewnętrznego wysprzęglika po montażu skrzyni jest trudne — sprawdź działanie przed zamknięciem tunelu.',
        ],
      },
      {
        heading: 'Silnik i napęd',
        bullets: [
          'Flexplate i konwerter wychodzą; wchodzą koło zamachowe, łożysko pilotujące, tarcza i docisk. Śruby koła i docisku dokręcaj momentem z manuala, w kolejności krzyżowej.',
          'Belka i poduszka pod skrzynię manualną; długość wału zmierz po osadzeniu zestawu — relacje sesji mówią o podobnej długości NV4500 i automatu w części konfiguracji, ale to nie zwalnia z pomiaru.',
          'Otwór lewarka w tunelu, gumy i osłona przeciwpyłowa; kolumna kierownicy po automacie może zostać z dźwignią albo wymagać wymiany/osłony — zdecyduj przed rozbiórką wnętrza.',
          'Chłodnica ATF po automacie: przewody zaślepić/usunąć tak, by nie ciekły i nie ocierały; nie zostawiaj otwartych króćców.',
        ],
      },
    ],
    partIds: ['pompa-sprzegla', 'kolo-zamachowe', 'lozysko-pilotujace'],
    toolNames: ['Podnośnik skrzyni biegów', 'Narzędzie do centrowania tarczy sprzęgła', 'Klucz dynamometryczny'],
    links: [{ href: '/poradniki/wnetrze', label: 'Przewodnik: wnętrze' }],
    answers: [
      { label: 'Elektronika po konwersji', next: 'T13' },
      { label: 'Plan: swap NV3500', next: 'R6' },
      { label: 'Plan: swap NV4500', next: 'R7' },
    ],
    sources: [FORUM_MANUAL, NV_BAZA],
  },
  T13: {
    id: 'T13', kind: 'check', level: 'warsztat',
    title: 'Manual swap elektronika: PCM, cofanie, VSS',
    short: 'Bez kalibracji PCM auto może gasnąć, świecić check i nie trzymać obrotów.',
    sections: [
      {
        heading: 'Do załatwienia przed pierwszą jazdą',
        bullets: [
          'Kalibracja PCM pod manual albo co najmniej wyłączenie diagnostyki automatu i korekta obrotów biegu jałowego przy wysprzęglaniu. NIEPEWNOŚĆ: zakres w PCM „black box” 1996–2000 potwierdź u tunera przed swapem.',
          'Światła cofania: czujnik na skrzyni manualnej zamiast przełącznika automatu; wtyczki automatu zwykle nie pasują wprost.',
          'Blokada rozruchu: czujnik pedału sprzęgła albo świadome, bezpieczne rozwiązanie — auto nie może odpalać na biegu bez sprzęgła.',
          'VSS/prędkościomierz: sygnał z reduktora/skrzyni i kalibracja pod przełożenie mostu i opony; w starszych rocznikach rolę gra DRAC/VSSB.',
          'Tempomat i hamulec: wyłączanie tempomatu także pedałem sprzęgła, jeśli auto ma tempomat.',
        ],
      },
    ],
    toolNames: ['Skaner OBD-II z danymi skrzyni'],
    links: [
      { href: '/poradniki/pcm-0411', label: 'Przewodnik: PCM 0411' },
      { href: '/poradniki/drac-vssb', label: 'Przewodnik: DRAC/VSSB' },
      { href: '/kody-obd', label: 'Kody błędów' },
    ],
    answers: [
      { label: 'Plan: swap NV3500', next: 'R6' },
      { label: 'Plan: swap NV4500', next: 'R7' },
      { label: 'Pułapki i mity', next: 'T14' },
    ],
    sources: [FORUM_MANUAL, SWAP_4L80],
  },
  T14: {
    id: 'T14', kind: 'info', level: 'każdy',
    title: 'Pułapki i mity skrzyń GMT400',
    short: '„Kickdown”, „plug and play” i „olej jak olej” — trzy drogie zdania.',
    sections: [
      {
        heading: 'Mity do wyrzucenia',
        bullets: [
          '„Linka TV to tylko kickdown, można jeździć bez niej” — fałsz. Steruje ciśnieniem głównym 700R4.',
          '„4L80-E wchodzi w miejsce 4L60-E bez zmian” — fałsz. Belka, wał, konwerter, wiązka i kalibracja są inne.',
          '„Adapter wiązki załatwia elektronikę 4L80-E” — fałsz bez kalibracji PCM albo sterownika samodzielnego.',
          '„Do manuala wlej GL-5, będzie mocniejszy” — fałsz dla NV4500: wymagany GL-4 wg specyfikacji, GL-5 szkodzi synchronizatorom.',
          '„NV4500 zawsze traci 5. bieg” — przesada: problem nakrętki dotyczy głównie Dodge Cummins; w GM jest rzadki, a spawanie nakrętki niszczy wałek.',
          '„Manual swap to tylko skrzynia i pedał” — fałsz: hydraulika, koło zamachowe, wał, tunel i PCM potrafią kosztować więcej niż skrzynia.',
        ],
      },
      {
        heading: 'Świadomie nie zalecamy',
        bullets: [
          'Świadomie nie zalecamy jazdy 700R4 z odpiętą linką TV, regulacji TV „na słuch” bez jazdy próbnej i testu 2-1, spawania nakrętki 5. biegu NV4500 ani zalewania NV4500 olejem GL-5.',
          'Nie zalecamy też kupowania skrzyni swapowej bez zdjęć tabliczki, wałków i złączy oraz bez planu kalibracji — w Polsce zwrot ciężkiej skrzyni bywa droższy niż ona sama.',
        ],
      },
    ],
    partIds: ['olej-nv4500'],
    links: [
      { href: '/poradniki/gdzie-kupic', label: 'Gdzie kupić części' },
      { href: '/poradniki/zamiennosc', label: 'Przewodnik: zamienność' },
    ],
    answers: [
      { label: 'Plan: regulacja TV', next: 'R1' },
      { label: 'Plan: swap 4L80-E 2WD', next: 'R4' },
      { label: 'Plan: swap NV4500', next: 'R7' },
      { label: 'Plan: zostań przy 4L60-E', next: 'R8' },
    ],
    sources: [TV_GEOMETRIA, SWAP_4L80, NV_OLEJ],
  },
  R1: {
    id: 'R1', kind: 'solution', level: 'z narzędziami',
    title: 'Plan: ustaw linkę TV 700R4 i zweryfikuj jazdą',
    short: 'Geometria → regulacja zapadkowa → jazda próbna → test 2-1 i TCC.',
    graphic: 'tv',
    sections: [
      {
        heading: 'Plan w krokach',
        steps: [
          'Potwierdź skrzynię (MD8) i fabryczną geometrię dźwigni; przy innym gaźniku najpierw korektor geometrii.',
          'Sprawdź płynny ruch linki i pełne otwarcie przepustnicy pedałem.',
          'Regulacja zapadkowa: reset suwaka, WOT pedałem, zaznaczenie położenia.',
          'Jazda próbna przy lekkim gazie: zmiany 1-2 i 2-3 w orientacyjnym zakresie źródeł, korekty o kilka klików.',
          'Test redukcji 2-1 przy pełnym gazie oraz bieg 4 i blokada TCC. Bez redukcji 2-1 nie kończ pracy.',
          'Opcjonalnie, ale najlepiej: weryfikacja ciśnienia manometrem 0–300 psi.',
        ],
      },
    ],
    partIds: ['tv-cable'],
    toolNames: ['Manometr ciśnienia skrzyni 0–300 psi'],
    links: [{ href: '/poradniki/skrzynia-4l60e', label: 'Przewodnik: skrzynia 4L60-E' }],
    answers: [{ label: 'Nadal źle — diagnoza ciśnienia', next: 'R3' }],
    sources: [GEARS_TV, TV_GEOMETRIA],
  },
  R2: {
    id: 'R2', kind: 'solution', level: 'z narzędziami',
    title: 'Plan: korektor geometrii TV pod gaźnik/swap',
    short: 'Holley 20-121, Edelbrock 8026/8018, pomiar promienia i łuku.',
    graphic: 'tv',
    sections: [
      {
        heading: 'Plan w krokach',
        steps: [
          'Zmierz obecny promień punktu linki i podział łuku dźwigni; porównaj z ok. 1 3/32 cala oraz 33/67.',
          'Dobierz korektor pod gaźnik: Holley 20-121 albo Edelbrock 8026 (sworzeń 8018, gdy brak punktu zaczepienia).',
          'Zamontuj korektor i wspornik linki według instrukcji producenta; linka ma chodzić bez załamań i ocierania.',
          'Regulacja zapadkowa, jazda próbna i test 2-1 jak w planie R1.',
          'Zweryfikuj ciśnienie manometrem, zwłaszcza przy swapie silnika/EFI.',
        ],
      },
    ],
    partIds: ['holley-20-121', 'edelbrock-8026', 'edelbrock-8018', 'tv-cable'],
    toolNames: ['Manometr ciśnienia skrzyni 0–300 psi', 'Suwmiarka i miara do wału napędowego'],
    answers: [{ label: 'Po korektorze ustaw linkę TV', next: 'R1' }],
    sources: [TV_GEOMETRIA, MOTOR_TREND_TV],
  },
  R3: {
    id: 'R3', kind: 'solution', level: 'warsztat',
    title: 'Plan: diagnoza ciśnienia 700R4 / warsztat skrzyniowy',
    short: 'Gdy regulacja i geometria są dobre, a objawy zostają.',
    sections: [
      {
        heading: 'Plan w krokach',
        steps: [
          'Zapisz objawy: punkty zmiany, ślizganie, brak 2-1, stan i zapach ATF, opiłki w misce.',
          'Pomiar ciśnienia głównego manometrem 0–300 psi i porównanie z manualem rocznika (normy nie zgaduj z forum).',
          'Sprawdzenie ruchu tłoczka TV i linki; zacięcie oznacza otwarcie skrzyni.',
          'Decyzja: korpus zaworowy/governor kontra odbudowa pakietów. Przy spalonym pakiecie 3-4 sama regulacja już nie pomoże.',
          'Do warsztatu jedź z opisem objawów i wynikiem pomiaru — oszczędza to płatnej diagnostyki od zera.',
        ],
      },
    ],
    toolNames: ['Manometr ciśnienia skrzyni 0–300 psi'],
    links: [
      { href: '/poradniki/gdzie-kupic', label: 'Gdzie kupić części' },
      { href: '/diagnoza', label: 'Diagnoza objawów' },
    ],
    answers: [{ label: 'Rozważ swap zamiast remontu', next: 'A4' }],
    sources: [GEARS_TV, MOTOR_TREND_TV],
  },
  R4: {
    id: 'R4', kind: 'solution', level: 'warsztat',
    title: 'Plan: swap 4L80-E w GMT400 2WD',
    short: 'Dawca 2500/3500, belka, krótszy wał 32-spline, kalibracja PCM.',
    graphic: 'naped',
    sections: [
      {
        heading: 'Plan w krokach',
        steps: [
          'Potwierdź sterowanie przed zakupem: kalibracja PCM pod 4L80-E, PCM 0411 albo sterownik samodzielny.',
          'Kup komplet: skrzynia, konwerter i flexplate pod silnik, belka/poduszka, wiązka lub adapter z przewodem ISS, przewody chłodzenia.',
          'Przymierz skrzynię, ustaw belkę i kąt wału; zmierz wał i zleć skrócenie, widełki 32-spline i wyważenie.',
          'Podłącz wiązkę/adapter i ISS, zalej ATF wg manuala, sprawdź wybierak i zakresy.',
          'Kalibracja: przełożenia, punkty zmiany, ciśnienie, TCC, prędkość z mostu i opon.',
          'Jazda próbna ze skanerem: biegi, ISS/VSS, poślizg TCC, temperatura, kody. Dolicz ewentualnie krótszy most pod jedynkę 2.48.',
        ],
      },
    ],
    partIds: ['konwerter-4l80e', 'flexplate-4l80e', 'yoke-32', 'harness-4l80e', 'sterownik-4l80e'],
    toolNames: ['Podnośnik skrzyni biegów', 'Skaner OBD-II z danymi skrzyni'],
    links: [
      { href: '/poradniki/pcm-0411', label: 'Przewodnik: PCM 0411' },
      { href: '/poradniki/tylny-most', label: 'Przewodnik: tylny most i G80' },
    ],
    answers: [{ label: 'Pułapki po swapie', next: 'T14' }],
    sources: [SWAP_4L80, PRZELOZENIA],
  },
  R5: {
    id: 'R5', kind: 'solution', level: 'warsztat',
    title: 'Plan: swap 4L80-E w GMT400 4x4',
    short: 'Jak 2WD, plus adapter i wejście reduktora 32-spline.',
    graphic: 'naped',
    sections: [
      {
        heading: 'Plan w krokach',
        steps: [
          'Najprościej kup zestaw skrzynia + adapter + reduktor NP241/NP243 z dawcy 2500/3500; alternatywnie wymień wałek wejściowy reduktora na 32-spline po weryfikacji wersji.',
          'Belka i poduszka z dawcy albo modyfikacja z zachowaniem kątów wałów przedniego i tylnego.',
          'Zmierz oba wały po osadzeniu zestawu; nie zakładaj, że wały po 4L60-E zostaną.',
          'Wiązka/adapter, ISS i kalibracja PCM albo sterownik samodzielny jak w planie 2WD.',
          'Sprawdź działanie reduktora, czujniki 4x4, prędkościomierz i blokadę TCC na jeździe próbnej ze skanerem.',
        ],
      },
    ],
    partIds: ['konwerter-4l80e', 'flexplate-4l80e', 'harness-4l80e', 'sterownik-4l80e'],
    toolNames: ['Podnośnik skrzyni biegów', 'Skaner OBD-II z danymi skrzyni'],
    links: [{ href: '/poradniki/naped-4x4', label: 'Przewodnik: napęd 4x4' }],
    answers: [{ label: 'Pułapki po swapie', next: 'T14' }],
    sources: [SWAP_4L80],
  },
  R6: {
    id: 'R6', kind: 'solution', level: 'warsztat',
    title: 'Plan: swap NV3500 do lżejszego GMT400',
    short: 'Wersja GM, pedały i hydraulika dawcy, sprzęgło, PCM pod manual.',
    graphic: 'manual',
    sections: [
      {
        heading: 'Plan w krokach',
        steps: [
          'Kup NV3500 w wersji GM pod swój silnik i napęd, najlepiej z pedałami, pompą, przewodem i lewarkiem dawcy.',
          'Koło zamachowe, łożysko pilotujące i komplet sprzęgła pod rocznik skrzyni.',
          'Pedały i pompa na grodzi, hydraulika i odpowietrzenie; otwór lewarka w tunelu.',
          'Belka/poduszka i pomiar długości wału po osadzeniu zestawu; w 4x4 potwierdź wieloklin reduktora.',
          'PCM pod manual, światła cofania, blokada rozruchu ze sprzęgła, VSS i tempomat.',
          'Olej potwierdź specyfikacją rocznika przed zalaniem; jazda próbna: synchronizatory, hałasy, wycieki.',
        ],
      },
    ],
    partIds: ['sprzeglo-nv3500', 'kolo-zamachowe', 'pompa-sprzegla', 'lozysko-pilotujace'],
    toolNames: ['Podnośnik skrzyni biegów', 'Narzędzie do centrowania tarczy sprzęgła'],
    links: [{ href: '/poradniki/drac-vssb', label: 'Przewodnik: DRAC/VSSB' }],
    answers: [{ label: 'Pułapki manuali', next: 'T14' }],
    sources: [NV_BAZA, FORUM_MANUAL],
  },
  R7: {
    id: 'R7', kind: 'solution', level: 'warsztat',
    title: 'Plan: swap NV4500 do GMT400',
    short: 'Wersja GM i rocznik wysprzęglika, komplet dawcy, olej GL-4.',
    graphic: 'manual',
    sections: [
      {
        heading: 'Plan w krokach',
        steps: [
          'Wybierz wersję świadomie: wczesna MT8 6.34 z innym rozstawem obudowy albo późniejsza MW3 5.61; od ok. 1996 wewnętrzny wysprzęglik.',
          'Kup komplet dawcy GMT400: skrzynia, obudowa sprzęgła, pedały, pompa, przewód, lewarek, belka; w 4x4 reduktor/wejście 32-spline.',
          'Koło zamachowe, łożysko pilotujące i sprzęgło zgodne z rocznikiem wysprzęglika.',
          'Kabina: pedały, pompa na grodzi, hydraulika, otwór lewarka; napęd: belka i pomiar wału/wałów.',
          'Elektronika: PCM pod manual, cofanie, blokada rozruchu, VSS, tempomat.',
          'Zalej olejem wg specyfikacji NV4500 (GL-4 75W-85, GM 12346190) — nigdy GL-5. Jazda próbna, w tym 5. bieg pod obciążeniem bez luggingu.',
        ],
      },
    ],
    partIds: ['sprzeglo-nv4500', 'kolo-zamachowe', 'pompa-sprzegla', 'olej-nv4500', 'lozysko-pilotujace'],
    toolNames: ['Podnośnik skrzyni biegów', 'Narzędzie do centrowania tarczy sprzęgła', 'Klucz dynamometryczny'],
    links: [
      { href: '/poradniki/naped-4x4', label: 'Przewodnik: napęd 4x4' },
      { href: '/poradniki/drac-vssb', label: 'Przewodnik: DRAC/VSSB' },
    ],
    answers: [{ label: 'Pułapki manuali', next: 'T14' }],
    sources: [NV_BAZA, NV_OLEJ, FORUM_MANUAL],
  },
  R8: {
    id: 'R8', kind: 'solution', level: 'każdy',
    title: 'Plan: zostań przy 4L60-E i odbuduj ją porządnie',
    short: 'Seryjny silnik i spokojna jazda: odbudowa zachowuje przełożenia i budżet.',
    sections: [
      {
        heading: 'Kiedy to lepsza decyzja',
        bullets: [
          'Silnik seryjny, brak holowania ciężkich przyczep, pierwsza poważna awaria po dużym przebiegu.',
          'Zależy Ci na jedynce 3.06 i nadbiegu 0.70 oraz na braku zmian w wale, belce i kalibracji.',
          'Budżet nie obejmuje kompletu swapowego — niedokończony swap jest droższy niż dobra odbudowa.',
        ],
      },
      {
        heading: 'Plan w krokach',
        steps: [
          'Diagnoza według przewodnika Skrzynia 4L60-E: kody, ciśnienie, stan ATF, objawy na ciepło i zimno.',
          'Wybierz warsztat, który pokaże zakres odbudowy i części, a nie tylko cenę „remontu”.',
          'Po odbudowie: chłodzenie ATF, poziom i wymiana oleju wg manuala, jazda próbna ze skanerem.',
          'Do swapu 4L80-E wróć, gdy zmieni się silnik, moment albo zastosowanie auta.',
        ],
      },
    ],
    links: [
      { href: '/poradniki/skrzynia-4l60e', label: 'Przewodnik: skrzynia 4L60-E' },
      { href: '/poradniki/gdzie-kupic', label: 'Gdzie kupić części' },
    ],
    answers: [{ label: 'Jednak swap 4L80-E', next: 'A4' }],
    sources: [SWAP_4L80, PRZELOZENIA],
  },
};
