import type { GuideGraphic, GuideNode, GuidePart, GuideTool, GuideValue } from './guide-tree';

/**
 * Przewodnik Swap PCM 0411 (12200411) zamiast Black Box (VCM) 1996–2000.
 *
 * Źródła otwarte w sesji 22.12.2026:
 * - GM 1999 C/K Truck Service Manual (GMT/99-CK), tom 2: VCM Connector End
 *   Views 5.0/5.7 s. 6-916–6-919; VCM Replacement/Programming i CKP System
 *   Variation Learn s. 6-1394–6-1398.
 * - GM 1996 Chevrolet C/K Truck Service Manual, Book 2: Engine Controls
 *   Connector End Views 5.0/5.7/7.4 s. 6E-487–6E-493 (spis treści + tabela
 *   złącza niebieskiego C1).
 * - GM 1997 Chevrolet Light Duty C/K Truck Service Manual, tom 2: tabela
 *   złącza niebieskiego C1 (Engine Controls Connector End Views).
 * - Wątek gmt400.com o swapie 12200411 — wyłącznie streszczenie własnymi
 *   słowami z linkiem. Plików pinout autora wątku NIE kopiujemy ani nie
 *   odtwarzamy: autor rozsyłał je prywatnie.
 *
 * WAŻNE: w tej sesji nie mieliśmy manuala GM 2001–2002 z tabelami złączy
 * PCM 12200411, więc pozycji pinów po stronie 0411 świadomie NIE publikujemy
 * jako zweryfikowanych. Przewodnik uczy zbudować własną tabelę z manuali obu
 * stron i stawia twardą bramkę: bez manuala dawcy nie przepinaj.
 * Ceny świadomie nie są pokazywane; ASIN tylko zweryfikowane (tu: brak,
 * więc wyłącznie wyszukiwanie Amazon po numerze/frazie, centralny helper affiliate).
 */

export const PCM_CHECKED = '22.12.2026';
export const PCM_FORUM_URL =
  'https://www.gmt400.com/threads/12200411-pcm-swap-for-1996-to-2000-gmt400-trucks.9644/';

export const PCM_GRAPHICS: Record<string, GuideGraphic> = {
  porownanie: {
    id: 'porownanie', src: '/pcm-0411-illustrations/blackbox-vs-0411.svg',
    alt: 'Ilustracja techniczna: sterownik Black Box z czterema złączami obok sterownika 0411 z dwoma dużymi złączami',
    plate: 'BLACK BOX · 0411', view: 'Porównanie',
    caption: 'Black Box (VCM) ma cztery złącza: trzy 32-pinowe i jedno 24-pinowe. PCM 0411 używa dwóch dużych złączy 80-pinowych — dlatego swap to przepięcie pinów, a nie wymiana wtyczki wtyczka. Schemat poglądowy, bez wymiarów.',
    legend: ['Black Box: C1/C2/C3 po 32 piny + C4 24 piny', 'PCM 0411: dwa złącza 80-pinowe', 'Każdy przewód trzeba przenieść świadomie', 'Pozycje pinów 0411: tylko z manuala dawcy'],
  },
  przepinanie: {
    id: 'przepinanie', src: '/pcm-0411-illustrations/przepinanie-pinow.svg',
    alt: 'Ilustracja techniczna przepinania: wiązka z etykietami, tabela własna i narzędzie do wyjmowania pinów',
    plate: 'PRZEPINANIE', view: 'Metoda',
    caption: 'Bezpieczna metoda to własna tabela zbudowana z manuali obu stron, etykieta na każdym przewodzie i przenoszenie pinów po jednym obwodzie, z odhaczaniem w tabeli. Schemat poglądowy.',
    legend: ['Tabela własna: obwód, kolor, skąd → dokąd', 'Etykieta na przewodzie przed wyjęciem', 'Jeden obwód na raz, odhaczaj w tabeli', 'Zdjęcia wiązki przed i po'],
  },
  zasilania: {
    id: 'zasilania', src: '/pcm-0411-illustrations/zasilania-masy.svg',
    alt: 'Ilustracja techniczna obwodów krytycznych: akumulator, zasilania, masy i referencja 5 V sterownika',
    plate: 'ZASILANIA · MASY', view: 'Obwody krytyczne',
    caption: 'Najpierw zasilania, masy i referencje 5 V, dopiero potem sygnały. Błąd w tych obwodach unieruchamia auto albo pali sterownik. Numery obwodów w tekście pochodzą z manuala GM 1999. Schemat poglądowy.',
    legend: ['B+ i zasilanie po zapłonie', 'Masy sterownika i masy czujników', 'Referencje 5 V czujników', 'Serial data i kontrolka MIL'],
  },
  start: {
    id: 'start', src: '/pcm-0411-illustrations/pierwsze-uruchomienie.svg',
    alt: 'Ilustracja techniczna pierwszego uruchomienia po swapie: akumulator, tester diagnostyczny i kluczyk zapłonu',
    plate: 'PIERWSZY START', view: 'Odbiór',
    caption: 'Po przepięciu: kontrola zwarć, komunikacja testera, Passlock, procedura CKP learn i skan kodów. Dopiero potem jazda próbna. Schemat poglądowy.',
    legend: ['Kontrola zasilania i zwarć przed startem', 'Komunikacja testera OBD-II', 'Passlock i CKP learn (P1336)', 'Skan kodów i jazda próbna'],
  },
};

export const PCM_PARTS: GuidePart[] = [
  { id: 'pcm-12200411', name: 'PCM 0411 (używany, do przeprogramowania)', number: 'GM 12200411', gmNumber: '12200411', fitment: 'sterownik dawcy do swapu w GMT400 1996–2000; kalibracja obowiązkowa', note: 'Numer z wątku forum; kupuj z możliwością zwrotu i potwierdź numer na obudowie. Bez kalibracji auto nie pojedzie.', search: 'GM 12200411 PCM' },
  { id: 'zlacze-c1c3-12129025', name: 'Złącze Black Box C1/C2/C3, 32 piny (korpus)', number: 'GM 12129025', gmNumber: '12129025', fitment: 'VCM 1996–2000: C1 niebieskie, C2 czerwone, C3 bezbarwne — manual GM 1999 s. 6-916–6-918', note: 'Przydatne przy naprawie wiązki i planie powrotu do Black Box.', search: '12129025 connector' },
  { id: 'zlacze-c4-12129225', name: 'Złącze Black Box C4, 24 piny (korpus)', number: 'GM 12129225', gmNumber: '12129225', fitment: 'VCM 1996–2000, C4 czarne — manual GM 1999 s. 6-919', note: 'Jak wyżej: naprawa wiązki / powrót do oryginału.', search: '12129225 connector' },
  { id: 'zlacza-80pin', name: 'Złącza 80-pinowe do PCM 0411 z retainerami i pinami', number: 'złącze PCM 80 pin', fitment: 'strona 0411; dokładny numer korpusu niezweryfikowany w manualu GM w tej sesji', note: 'Dobieraj komplet do sterownika dawcy i potwierdź u sprzedawcy; nie zgaduj numeru.', search: 'GM PCM 80 pin connector pigtail 12200411' },
  { id: 'piny-retainery', name: 'Piny i retainerzy do złączy PCM (zapas)', number: 'piny złącza PCM GM', fitment: 'zapas na uszkodzone końcówki przy przepinaniu', note: 'Typ pinu potwierdź na wyjętym przewodzie; złe piny = luźny kontakt i losowe usterki.', search: 'GM PCM connector terminals pins' },
  { id: 'interfejs-obd2', name: 'Interfejs diagnostyczny OBD-II', number: 'interfejs OBD2', fitment: 'odczyt kodów i danych po swapie; do kalibracji potrzebny osobny sprzęt/program', note: 'Sam odczyt kodów nie zastępuje wgrania kalibracji.', search: 'OBD2 scanner GM live data' },
];

export const PCM_TOOLS: GuideTool[] = [
  { name: 'Narzędzie do wyjmowania pinów ze złączy', search: 'terminal release tool kit automotive', note: 'Bez niego wyrwiesz piny albo uszkodzisz retainer.' },
  { name: 'Multimetr z pomiarem ciągłości', search: 'digital multimeter continuity', note: 'Kontrola zasilania, mas i zwarć przed pierwszym startem.' },
  { name: 'Etykiety i marker do przewodów', search: 'wire labels cable markers', note: 'Każdy przewód oznacz przed wyjęciem ze złącza.' },
  { name: 'Prostownik / podtrzymanie napięcia do programowania', search: 'battery maintainer charger 12V', note: 'Manual GM wymaga w pełni naładowanego akumulatora przy programowaniu.' },
  { name: 'Opaska antystatyczna ESD', search: 'anti static wrist strap ESD', note: 'Manual GM ostrzega przed uszkodzeniem VCM przez ESD; nie dotykaj pinów.' },
];

export const PCM_VALUES: GuideValue[] = [
  { label: 'Black Box (VCM) 1999, złącza', value: 'C1 niebieskie 32 piny, C2 czerwone 32, C3 bezbarwne 32, C4 czarne 24 (razem 120 pozycji)', source: 'GM 1999 C/K SM tom 2, s. 6-916–6-919' },
  { label: 'Korpusy złączy Black Box', value: 'C1/C2/C3: GM 12129025; C4: GM 12129225', source: 'GM 1999 C/K SM tom 2, s. 6-916–6-919' },
  { label: 'Różnica C1 1996/1997 vs 1999 (przykłady)', value: '1996/1997 C1: pin 4 zasilanie zapłonu obw. 539, pin 5 wtryskiwacz 6/8, pin 12 EVAP purge obw. 428, pin 15 VSS output (ABS) obw. 696, pin 18 EGR obw. 435; w 1999 te pozycje mają inne funkcje lub są puste', source: 'GM 1996 C/K SM Book 2, s. 6E-487; GM 1997 C/K SM tom 2, tabela C1; GM 1999 tom 2, s. 6-916' },
  { label: 'Obwody krytyczne 1999 (5.0/5.7)', value: 'B+ obw. 440 (C3/21), zapłon obw. 441 (C4/13) i 439 (C4/18), masy VCM obw. 451 (C3/17–18), masy czujników 452/470, referencje 5 V obw. 416/474, serial data obw. 1807 (C4/11), MIL obw. 419 (C4/5)', source: 'GM 1999 C/K SM tom 2, s. 6-918–6-919' },
  { label: 'Wymiana/programowanie VCM', value: 'nowy sterownik trzeba zaprogramować, wykonać Passlock i CKP learn, inaczej DTC P1336; moduł KS przenieść do nowego VCM (Black Box)', source: 'GM 1999 C/K SM tom 2, s. 6-1394–6-1398' },
  { label: 'CKP learn (warunki)', value: 'płyn chłodniczy 65 °C, hamulce trzymane, obroty powoli do 4000 obr/min i puścić gaz, zapłon OFF 15 s po zakończeniu', source: 'GM 1999 C/K SM tom 2, s. 6-1398' },
  { label: 'Pozycje pinów PCM 0411', value: 'NIEZWERYFIKOWANE w tej sesji — brak manuala GM 2001–2002; nie publikujemy tabeli pinów 0411', source: 'brak źródła manualowego; wątek forum nie jest źródłem pinoutu' },
  { label: 'Korzyści 0411 (forum)', value: 'szybszy procesor, tabele o wyższej rozdzielczości, brak twardego limitu ok. 5800 obr/min, sterowanie wentylatorami elektrycznymi, droga do LS — streszczenie wątku, niezweryfikowane w manualu GM', source: 'gmt400.com, wątek 12200411 (link w źródłach)' },
];

const L = {
  zaplon: { href: '/poradniki/zaplon', label: 'Przewodnik: zapłon' },
  paliwo: { href: '/poradniki/paliwo-csfi', label: 'Przewodnik: paliwo CSFI' },
  mpfi: { href: '/poradniki/konwersja-mpfi', label: 'Przewodnik: konwersja MPFI' },
  skrzynia: { href: '/poradniki/skrzynia-4l60e', label: 'Przewodnik: skrzynia 4L60-E' },
  chlodzenie: { href: '/poradniki/chlodzenie', label: 'Przewodnik: chłodzenie' },
  naped: { href: '/poradniki/naped-4x4', label: 'Przewodnik: napęd 4x4' },
  zamiennosc: { href: '/poradniki/zamiennosc', label: 'Przewodnik: zamienność części' },
  gdzie: { href: '/poradniki/gdzie-kupic', label: 'Przewodnik: gdzie kupić części' },
  diagnoza: { href: '/diagnoza', label: 'Diagnoza objawów' },
  kody: { href: '/kody-obd', label: 'Kody OBD' },
  p1336: { href: '/kody-obd/p1336', label: 'Kod P1336 — CKP learn' },
  p0601: { href: '/kody-obd/p0601', label: 'Kod P0601 — pamięć VCM' },
  rpo: { href: '/narzedzia/rpo', label: 'Dekoder RPO' },
  vin: { href: '/vin', label: 'Dekoder VIN' },
  l31: { href: '/silniki/5-7-vortec-l31', label: 'Karta silnika L31 5.7 Vortec' },
  l30: { href: '/silniki/5-0-vortec-l30', label: 'Karta silnika L30 5.0 Vortec' },
  l35: { href: '/silniki/4-3-vortec-l35', label: 'Karta silnika L35 4.3 Vortec' },
  silniki: { href: '/silniki', label: 'Karty silników' },
  skrzynie: { href: '/skrzynie', label: 'Karty skrzyń' },
  karta60: { href: '/skrzynie/4l60-e', label: 'Karta skrzyni 4L60-E' },
  karta80: { href: '/skrzynie/4l80-e', label: 'Karta skrzyni 4L80-E' },
  czyPasuje: { href: '/narzedzia/czy-ta-czesc-pasuje', label: 'Czy ta część pasuje?' },
};
const M99 = 'GM 1999 C/K Truck Service Manual, tom 2';
const FORUM = 'Wątek gmt400.com „12200411 PCM swap for 1996 to 2000 GMT400 trucks” — streszczenie własne, link w źródłach strony';

export const PCM_START = 'E0';

export const PCM_NODES: Record<string, GuideNode> = {
  E0: {
    id: 'E0', kind: 'start', title: 'Swap PCM 0411 (12200411) zamiast Black Box — od czego zacząć?',
    short: 'Najpierw cel i rocznik, potem części, tabela pinów z manuali i kalibracja. Wybierz swoją sytuację.',
    graphic: 'porownanie',
    sections: [
      { heading: 'Na czym polega swap', body: [
        'GMT400 1996–2000 z benzynowym Vorteciem ma sterownik nazywany Black Box (w manualu GM: VCM) z czterema złączami C1–C4. Swap na PCM 12200411 („0411”) z nowszych trucków GM oznacza przepięcie przewodów wiązki do dwóch złączy 80-pinowych i wgranie kalibracji pod Twój silnik i skrzynię. To modyfikacja elektryki i oprogramowania, nie wymiana „wtyczka w wtyczkę”.',
        'Ten przewodnik prowadzi przez decyzję, przygotowanie i odbiór. Pozycji pinów po stronie 0411 celowo tu nie ma jako gotowej tabeli: w sesji przygotowania nie mieliśmy manuala GM 2001–2002, a cudzych plików pinout z forum nie kopiujemy. Nauczysz się zbudować własną tabelę z manuali obu stron — to jedyna bezpieczna droga.',
      ], bullets: ['Bez kalibracji auto po swapie nie pojedzie — to koszt i etap obowiązkowy.', 'Rocznik ma znaczenie: 1996/1997 różnią się od 1999 już w złączu C1 (manual GM).', 'Zmiana kalibracji dotyka emisji i homologacji — przeczytaj węzeł o ryzykach.'] },
    ],
    links: [L.zamiennosc, L.diagnoza, L.kody, L.silniki],
    answers: [
      { label: 'Czy w ogóle warto? Jaki jest mój cel?', next: 'A1' },
      { label: 'Mam konkretne auto — identyfikacja rocznika', next: 'A2' },
      { label: 'Co trzeba kupić i przygotować?', next: 'A3' },
      { label: 'Jak wygląda pinout i przepinanie?', next: 'A4' },
      { label: 'Ryzyka, emisje, bezpieczeństwo', next: 'A5' },
    ],
    sources: [`${M99}, s. 6-916–6-919 (złącza VCM)`, FORUM],
  },
  A1: {
    id: 'A1', kind: 'question', title: 'Cel swapu: seryjne auto, tuning, czy droga do LS?',
    short: 'Przy seryjnym aucie zysk daje głównie kalibracja, nie sam sterownik. Ustal cel przed zakupami.',
    sections: [{ heading: 'Trzy typowe cele', bullets: [
      'Seryjne auto, chcesz „lepiej”: sam 0411 bez dobrej kalibracji niewiele zmieni — tak wynika z doświadczeń opisanych w wątku forum.',
      'Tuning: wyższa rozdzielczość tabel i brak twardego limitu obrotów Black Box (forum podaje ok. 5800 obr/min) mają znaczenie dopiero przy modyfikacjach silnika.',
      'Plany rozwojowe: sterowanie wentylatorami elektrycznymi i późniejszy swap LS to argumenty z wątku forum — niezweryfikowane w manualu GM w tej sesji.',
    ], body: ['Jeśli auto ma usterkę (brak iskry, wypadanie zapłonów, kody), najpierw ją napraw na Black Box. Swap nie leczy usterek czujników ani wiązki, a dokłada zmiennych.'] }],
    links: [L.zaplon, L.paliwo, L.diagnoza, L.mpfi],
    answers: [
      { label: 'Auto seryjne, codzienna jazda', next: 'T1' },
      { label: 'Tuning / wentylatory / przyszły LS', next: 'T2' },
      { label: 'Auto ma usterkę — najpierw diagnoza', next: 'T14' },
    ],
    sources: [FORUM],
  },
  A2: {
    id: 'A2', kind: 'question', title: 'Identyfikacja auta: rocznik, silnik, skrzynia, napęd',
    short: 'Tabela pinów zależy od rocznika i konfiguracji. VIN, SPID/RPO i numer na sterowniku przed wszystkim.',
    sections: [{ heading: 'Co ustalić i zapisać', bullets: [
      'Rocznik modelowy z VIN (nie data rejestracji) — granice 1996 / 1997 / 1998–2000 są kluczowe.',
      'Silnik: 4.3 L35, 5.0 L30, 5.7 L31 albo 7.4 L29; skrzynia: 4L60-E, 4L80-E albo manualna; napęd 2WD/4WD i typ reduktora.',
      'Numer i oznaczenia na obecnym Black Box oraz zdjęcia złączy C1–C4 z kolorami korpusów.',
      'Wyposażenie wpływające na obwody: klimatyzacja, tempomat, AIR, EVAP, liczba sond lambda (warianty GVW w manualu 1999).',
    ] }],
    links: [L.vin, L.rpo, L.l31, L.l30, L.l35, L.skrzynie],
    answers: [
      { label: 'Auto 1996–1997', next: 'T3' },
      { label: 'Auto 1998–2000', next: 'T4' },
      { label: 'Konfiguracja silnik/skrzynia — co zmienia?', next: 'T5' },
    ],
    sources: [`${M99}, s. 6-916–6-919`, 'GM 1996 C/K SM Book 2, s. 6E-487–6E-493', FORUM],
  },
  A3: {
    id: 'A3', kind: 'question', title: 'Części i przygotowanie: PCM, złącza, kalibracja, narzędzia',
    short: 'Sterownik to dopiero początek: złącza 80-pin, piny, kalibracja i narzędzia do pinów.',
    graphic: 'przepinanie',
    sections: [{ heading: 'Lista przygotowania', bullets: [
      'PCM 12200411 z potwierdzonym numerem na obudowie i możliwością zwrotu.',
      'Dwa złącza 80-pinowe z retainerami i zapasem pinów — dokładny numer korpusu niezweryfikowany w manualu GM w tej sesji, dobieraj komplet do dawcy.',
      'Kalibracja: sprzęt i program do zapisu (forum wymienia EFILive/HP Tuners) albo warsztat, który ją wgra pod Twoją konfigurację.',
      'Narzędzie do wyjmowania pinów, multimetr, etykiety, prostownik, opaska ESD, aparat do zdjęć wiązki.',
    ] }],
    partIds: ['pcm-12200411', 'zlacza-80pin', 'piny-retainery'],
    toolNames: ['Narzędzie do wyjmowania pinów ze złączy', 'Multimetr z pomiarem ciągłości', 'Etykiety i marker do przewodów'],
    links: [L.gdzie, L.czyPasuje, L.zamiennosc],
    answers: [
      { label: 'Zakup i weryfikacja PCM 12200411', next: 'T6' },
      { label: 'Złącza, retainerzy i piny', next: 'T7' },
      { label: 'Kalibracja: kto i czym ją wgra?', next: 'T8' },
      { label: 'Ile to zajmie i z czego składa się koszt?', next: 'T18' },
    ],
    sources: [FORUM, `${M99}, s. 6-1394–6-1398 (programowanie, ESD, akumulator)`],
  },
  A4: {
    id: 'A4', kind: 'question', title: 'Pinout i przepinanie: własna tabela z manuali, nie cudzy plik',
    short: 'Stronę Black Box masz w manualu swojego rocznika; stronę 0411 musisz mieć z manuala dawcy.',
    graphic: 'przepinanie',
    sections: [{ heading: 'Zasada bezpieczeństwa', body: [
      'Autor wątku forum rozsyłał pliki pinout prywatnie i nie publikował ich w sieci — nie kopiujemy ich ani nie odtwarzamy z cudzych plików. Jedyna uczciwa i bezpieczna metoda: tabela zbudowana samodzielnie z manuala GM Twojego auta i manuala GM dawcy 0411, obwód po obwodzie, z numerami obwodów i kolorami przewodów.',
      'W tym przewodniku strona Black Box jest zweryfikowana w manualach 1996, 1997 i 1999. Strona 0411 jest oznaczona jako niezweryfikowana, bo manuala 2001–2002 nie było w sesji — bez niego nie przepinaj.',
    ] }],
    links: [L.zamiennosc, L.diagnoza],
    answers: [
      { label: 'Inwentaryzacja Black Box C1–C4 (manual)', next: 'T9' },
      { label: 'Jak zbudować własną tabelę przepięcia', next: 'T10' },
      { label: 'Przepinanie krok po kroku (proces)', next: 'T11' },
      { label: 'Nie mam manuala dawcy 0411', next: 'R4' },
    ],
    sources: [`${M99}, s. 6-916–6-919`, 'GM 1996 C/K SM Book 2, s. 6E-487', FORUM],
  },
  A5: {
    id: 'A5', kind: 'question', title: 'Ryzyka: emisje, homologacja, elektryka, unieruchomienie auta',
    short: 'Swap zmienia kalibrację i elektrykę. Przeczytaj przed decyzją, nie po przepięciu.',
    sections: [{ heading: 'Główne ryzyka', bullets: [
      'Emisje i przegląd: inna kalibracja może zmienić skład spalin i zachowanie diagnostyki OBD; w Polsce odpowiada za to właściciel — to informacja ogólna, nie porada prawna.',
      'Elektryka: pomyłka w zasilaniach/masach może uszkodzić sterownik lub wiązkę; zwarcie przy programowaniu grozi „cegłą”.',
      'Unieruchomienie: bez poprawnej kalibracji, Passlock i CKP learn auto może nie odpalić — planuj przestój i plan powrotu.',
      'Diagnostyka po swapie: część funkcji (np. wskaźnik biegu w manualach wg forum) może zachowywać się inaczej — niezweryfikowane w manualu.',
    ] }],
    links: [L.kody, L.diagnoza, L.gdzie],
    answers: [
      { label: 'Emisje i homologacja w Polsce', next: 'T17' },
      { label: 'Plan powrotu do Black Box', next: 'T16' },
      { label: 'Decyzja: zostaję przy Black Box', next: 'R1' },
    ],
    sources: [`${M99}, s. 6-1394–6-1398`, FORUM],
  },
  T1: {
    id: 'T1', kind: 'check', title: 'Seryjne auto: czy swap ma sens?',
    short: 'Przy serii zysk to głównie kalibracja. Porównaj koszt swapu z dobrym strojeniem Black Box.',
    sections: [{ heading: 'Ocena', body: [
      'Z doświadczeń opisanych w wątku forum wynika, że przy seryjnym silniku sam nowszy sterownik nie daje dużej różnicy; odczuwalny efekt przynosi kalibracja (zapłon, paliwo, skrzynia). Jeśli nie planujesz modyfikacji ani wentylatorów elektrycznych, rozważ strojenie obecnego sterownika albo odłożenie swapu.',
    ], bullets: ['Sprawdź najpierw podstawy: zapłon, ciśnienie paliwa, kody, CMP retard — przewodniki poniżej.', 'Budżet swapu to PCM + złącza + kalibracja + czas; nie tylko cena sterownika.'] }],
    links: [L.zaplon, L.paliwo, L.mpfi, L.skrzynia],
    answers: [
      { label: 'Zostaję przy Black Box', next: 'R1' },
      { label: 'Mimo to robię swap z kalibracją warsztatową', next: 'R2' },
      { label: 'Składniki kosztu i czasu', next: 'T18' },
    ],
    sources: [FORUM],
  },
  T2: {
    id: 'T2', kind: 'check', title: 'Tuning, wentylatory elektryczne, droga do LS',
    short: 'Tu argumenty za 0411 są najmocniejsze — ale każdy wymaga kalibracji i weryfikacji obwodów.',
    sections: [{ heading: 'Co daje 0411 według forum', bullets: [
      'Szybszy procesor i tabele o wyższej rozdzielczości — dokładniejsze strojenie.',
      'Brak twardego limitu obrotów Black Box (forum: ok. 5800 obr/min) — istotne przy modyfikacjach wałka/głowic.',
      'Sterowanie wentylatorami elektrycznymi z poziomu PCM — wymaga obwodów i kalibracji, piny niezweryfikowane w tej sesji.',
      'Droga do późniejszego LS swapa na tym samym sterowniku — plan długoterminowy, nie powód sam w sobie.',
    ], body: ['Wszystkie powyższe to streszczenie wątku forum, niezweryfikowane w manualu GM w tej sesji. Traktuj je jako hipotezy do potwierdzenia u tunera, nie gwarancje.'] }],
    links: [L.silniki, L.skrzynia, L.chlodzenie],
    answers: [
      { label: 'Wentylatory i funkcje dodatkowe', next: 'T15' },
      { label: 'Kalibracja i tuner', next: 'T8' },
      { label: 'Decyzja: swap DIY z manualami', next: 'R3' },
    ],
    sources: [FORUM],
  },
  T3: {
    id: 'T3', kind: 'check', title: 'Roczniki 1996–1997: złącze C1 inne niż w 1999',
    short: 'Manual 1996 i 1997 pokazują w C1 inne funkcje niż manual 1999. Nie używaj tabeli z innego rocznika.',
    sections: [
      { heading: 'Zweryfikowane różnice C1', bullets: [
        '1996/1997 C1 pin 4: zasilanie po zapłonie, obwód 539; w 1999 C1 pin 4 jest pusty.',
        '1996/1997 C1 pin 5: sterowanie wtryskiwaczem 6 (4.3) / 8 (pozostałe); w 1999 pusty, a wtryskiwacze są w C2.',
        '1996/1997 C1 pin 12: EVAP purge, obwód 428; w 1999 EVAP purge jest w C3 pin 2.',
        '1996/1997 C1 pin 15: wyjście VSS do ABS, obwód 696; w 1999 C1 pin 15 to wyjście prędkości obwód 1827.',
        '1996/1997 C1 pin 18: sterowanie EGR, obwód 435; w 1999 pusty, EGR jest w C4 pin 16 (obwód 1676).',
      ] },
      { heading: 'Wniosek praktyczny', body: ['Dla auta 1996–1997 tabelę Black Box buduj wyłącznie z manuala swojego rocznika. Tabela z 1999 przepięta „na pamięć” zamieni m.in. zasilanie zapłonu i sterowanie wtryskiwaczem.'] },
    ],
    values: [{ label: 'C1 1996/1997 vs 1999', value: 'piny 4, 5, 12, 15, 18 mają inne funkcje (szczegóły w tekście)', source: 'GM 1996 Book 2 s. 6E-487; GM 1997 tom 2 tabela C1; GM 1999 tom 2 s. 6-916' }],
    links: [L.zamiennosc, L.vin, L.rpo],
    answers: [
      { label: 'Inwentaryzacja mojego Black Box', next: 'T9' },
      { label: 'Budowa własnej tabeli', next: 'T10' },
    ],
    sources: ['GM 1996 C/K SM Book 2, s. 6E-487 (C1) i spis s. 6E-487–6E-493', 'GM 1997 C/K SM tom 2, Engine Controls Connector End Views, tabela C1', `${M99}, s. 6-916`],
  },
  T4: {
    id: 'T4', kind: 'check', title: 'Roczniki 1998–2000: punkt odniesienia manual 1999',
    short: 'Dla 1999 mamy pełne tabele C1–C4. Dla 1998 i 2000 potwierdź w manualu swojego rocznika.',
    sections: [{ heading: 'Co jest zweryfikowane', body: [
      'Manual GM 1999 (tom 2, s. 6-916–6-919) daje kompletne tabele złączy VCM dla 5.0/5.7: C1 niebieskie, C2 czerwone, C3 bezbarwne (po 32 piny) i C4 czarne (24 piny), z kolorami przewodów i numerami obwodów. Wątek forum grupuje roczniki 1998–2000 razem, ale w tej sesji nie otworzyliśmy manuali 1998 ani 2000 — zgodność każdego pinu dla tych roczników jest niezweryfikowana i wymaga potwierdzenia.',
    ], bullets: ['1999: możesz budować tabelę z cytowanych stron.', '1998/2000: traktuj 1999 jako hipotezę roboczą, zweryfikuj obwody krytyczne w swoim manualu.'] }],
    links: [L.zamiennosc, L.vin, L.l31],
    answers: [
      { label: 'Inwentaryzacja Black Box C1–C4', next: 'T9' },
      { label: 'Obwody krytyczne: zasilania i masy', next: 'T12' },
    ],
    sources: [`${M99}, s. 6-916–6-919`, FORUM],
  },
  T5: {
    id: 'T5', kind: 'check', title: 'Silnik, skrzynia i napęd a kalibracja i obwody',
    short: 'Kalibracja musi odpowiadać konfiguracji; obwody skrzyni i 4x4 różnią się między wariantami.',
    sections: [{ heading: 'Różnice konfiguracji (manual 1999)', bullets: [
      'Wtryskiwacze, zapłon i czujniki zależą od silnika (4.3 V6 vs V8 5.0/5.7/7.4) — kalibracja dawcy z innego silnika nie zadziała poprawnie.',
      '4L60-E i 4L80-E mają inne obwody: w manualu 1999 czujnik prędkości wejściowej (ISS) jest oznaczony dla 4L80-E (C3 piny 7–8, obwody 1231/1230).',
      'Skrzynia manualna: obwody shift light (C4 pin 15, obwód 456) i CPP (C4 pin 22, obwód 379); forum zgłasza ograniczenia wskaźnika biegu po swapie — niezweryfikowane.',
      'Napęd 4x4: wejścia 4WD (C4 pin 19 obwód 1695, pin 23 obwód 1694) muszą trafić do właściwych funkcji w kalibracji.',
    ] }],
    links: [L.l35, L.l30, L.l31, L.karta60, L.karta80, L.naped, L.skrzynia],
    answers: [
      { label: 'Kalibracja pod moją konfigurację', next: 'T8' },
      { label: 'Obwody krytyczne i skrzyni', next: 'T12' },
    ],
    sources: [`${M99}, s. 6-917–6-919`, FORUM],
  },
  T6: {
    id: 'T6', kind: 'check', title: 'Zakup PCM 12200411: weryfikacja numeru i stanu',
    short: 'Numer na obudowie, zdjęcia złączy, możliwość zwrotu. Używany sterownik to ryzyko.',
    sections: [{ heading: 'Checklista zakupu', bullets: [
      'Numer 12200411 na etykiecie/obudowie — zdjęcie od sprzedawcy, nie opis aukcji.',
      'Stan pinów złączy 80-pin: wygięte, skorodowane, zalane = odrzuć.',
      'Możliwość zwrotu, jeśli sterownik nie komunikuje się z testerem.',
      'Ustal z tunerem przed zakupem, czy ten egzemplarz przyjmie potrzebną kalibrację — szczegóły niezweryfikowane w manualu GM w tej sesji.',
    ], body: ['Cen nie podajemy: rynek używanych sterowników zmienia się szybko. Porównaj koszt całkowity z kalibracją i złączami.'] }],
    partIds: ['pcm-12200411'],
    links: [L.gdzie, L.czyPasuje],
    answers: [
      { label: 'Złącza i piny do kompletu', next: 'T7' },
      { label: 'Kalibracja przed czy po zakupie?', next: 'T8' },
    ],
    sources: [FORUM],
  },
  T7: {
    id: 'T7', kind: 'check', title: 'Złącza 80-pin, retainerzy i piny',
    short: 'Komplet do dawcy + zapas pinów. Numerów korpusów nie zgadujemy.',
    sections: [{ heading: 'Co przygotować', bullets: [
      'Dwa korpusy złączy 80-pinowych z retainerami (blokadami pinów) pasujące do PCM 0411 — dokładny numer GM niezweryfikowany w tej sesji.',
      'Zapas pinów tego samego typu co w wiązce; typ potwierdź na wyjętym przewodzie (kształt, blokada, uszczelka).',
      'Uszczelki przewodów i zaślepki pustych pozycji, jeśli występują w dawcy — niezweryfikowane, potwierdź na złączu.',
      'Korpusy Black Box 12129025 / 12129225 (manual 1999) przydają się przy naprawie wiązki i planie powrotu.',
    ] }],
    partIds: ['zlacza-80pin', 'piny-retainery', 'zlacze-c1c3-12129025', 'zlacze-c4-12129225'],
    toolNames: ['Narzędzie do wyjmowania pinów ze złączy'],
    links: [L.gdzie, L.zamiennosc],
    answers: [
      { label: 'Przepinanie krok po kroku', next: 'T11' },
      { label: 'Plan powrotu do Black Box', next: 'T16' },
    ],
    sources: [`${M99}, s. 6-916–6-919 (korpusy Black Box)`, FORUM],
  },
  T8: {
    id: 'T8', kind: 'check', title: 'Kalibracja: EFILive/HP Tuners albo warsztat',
    short: 'Bez kalibracji pod silnik/skrzynię swap nie działa. Cudzych plików nie publikujemy.',
    sections: [
      { heading: 'Zasady', bullets: [
        'Forum wymienia EFILive i HP Tuners jako narzędzia zapisu kalibracji 0411 — niezweryfikowane w manualu GM.',
        'Kalibracja musi odpowiadać silnikowi, skrzyni, napędowi, przełożeniu i rozmiarowi kół; gotowy plik „od kogoś” to ryzyko.',
        'Nie publikujemy i nie rozsyłamy cudzych plików kalibracji; legalne źródło to tuner/warsztat i własny zapis.',
      ] },
      { heading: 'Warunki programowania (manual GM, Black Box)', body: [
        'Manual 1999 wymaga przy programowaniu VCM: w pełni naładowany akumulator, zapłon ON, pewne połączenie DLC. Te same zasady ostrożności stosuj przy 0411: spadek napięcia w trakcie zapisu może unieruchomić sterownik.',
      ] },
    ],
    toolNames: ['Prostownik / podtrzymanie napięcia do programowania'],
    links: [L.skrzynia, L.silniki, L.kody],
    answers: [
      { label: 'Swap z kalibracją warsztatową', next: 'R2' },
      { label: 'Pierwsze uruchomienie po zapisie', next: 'T13' },
    ],
    sources: [`${M99}, s. 6-1398 (VCM Programming)`, FORUM],
  },
  T9: {
    id: 'T9', kind: 'check', title: 'Inwentaryzacja Black Box C1–C4 z manuala',
    short: 'Spisz każdy zajęty pin: złącze, pozycja, kolor, numer obwodu, funkcja. To połowa tabeli.',
    graphic: 'porownanie',
    sections: [
      { heading: 'Złącza 1999 5.0/5.7 (manual GM)', bullets: [
        'C1 niebieskie 32 piny (12129025): m.in. CMP obw. 633, sondy lambda, TCC obw. 422, VSS obw. 821/822, CKP obw. 573/574.',
        'C2 czerwone 32 piny (12129025): wtryskiwacze 1–8, IAC, MAP obw. 432, IAT 472, ECT 410, TP 417, MAF 492, knock 496.',
        'C3 bezbarwne 32 piny (12129025): A/C, EVAP purge 428, masy 451/452/470, B+ 440, referencje 5 V 416/474, zakres skrzyni 1224–1226.',
        'C4 czarne 24 piny (12129225): pompa paliwa 465, MIL 419, serial data 1807, zapłon 441/439, EGR 1676, wejścia 4WD.',
      ] },
      { heading: 'Metoda spisu', steps: [
        'Odłącz ujemną klemę akumulatora (manual GM: Battery Disconnect Caution).',
        'Fotografuj każde złącze przed rozpięciem; oznacz korpusy C1–C4.',
        'Spisz zajęte pozycje i porównaj z tabelą manuala swojego rocznika; rozbieżności wyjaśnij przed przepięciem.',
        'Puste pozycje też zapisz — chroni to przed „zgubieniem” przewodu.',
      ] },
    ],
    links: [L.zaplon, L.paliwo, L.skrzynia, L.naped],
    answers: [
      { label: 'Budowa własnej tabeli przepięcia', next: 'T10' },
      { label: 'Obwody krytyczne szczegółowo', next: 'T12' },
    ],
    sources: [`${M99}, s. 6-916–6-919`, `${M99}, s. 6-1394 (odłączenie akumulatora, ESD)`],
  },
  T10: {
    id: 'T10', kind: 'check', title: 'Własna tabela przepięcia z manuali obu stron',
    short: 'Kolumny: obwód, kolor, Black Box złącze/pin, funkcja, 0411 złącze/pin z manuala dawcy, odhaczone.',
    graphic: 'przepinanie',
    sections: [{ heading: 'Jak zbudować tabelę', steps: [
      'Wypisz wszystkie obwody Black Box z manuala swojego rocznika (T9).',
      'Dla każdego obwodu znajdź w manualu dawcy 0411 tę samą funkcję/numer obwodu i wpisz złącze oraz pin.',
      'Obwody bez odpowiednika oznacz osobno i wyjaśnij z tunerem — nie zostawiaj „luzem” bez decyzji.',
      'Sprawdź tabelę wstecz: każda zajęta pozycja 0411 ma źródło, żaden przewód nie występuje dwa razy.',
      'Wydrukuj tabelę; przy aucie pracuj tylko na papierze, odhaczając każdy przewód.',
    ], body: ['Jeśli nie masz manuala dawcy, zatrzymaj się tutaj. Tabela z forum, zdjęcia cudzej wiązki i „podobny swap” nie są źródłem pinoutu.'] }],
    links: [L.zamiennosc, L.diagnoza],
    answers: [
      { label: 'Mam oba manuale — przepinam', next: 'T11' },
      { label: 'Nie mam manuala dawcy', next: 'R4' },
    ],
    sources: [`${M99}, s. 6-916–6-919`, FORUM],
  },
  T11: {
    id: 'T11', kind: 'check', title: 'Przepinanie krok po kroku (proces, bez pozycji 0411)',
    short: 'Akumulator odłączony, etykiety, jeden obwód na raz, kontrola retainerów i zdjęć.',
    graphic: 'przepinanie',
    level: 'warsztat',
    sections: [{ heading: 'Proces', steps: [
      'Odłącz ujemną klemę akumulatora; zabezpiecz się przed ESD, nie dotykaj pinów sterownika (manual GM).',
      'Oznacz etykietą każdy przewód numerem obwodu przed wyjęciem ze złącza Black Box.',
      'Wyjmuj piny narzędziem do retainerów, nie siłą; uszkodzony pin wymień na nowy tego samego typu.',
      'Wkładaj przewody do złączy 80-pin według własnej tabeli, odhaczając pozycje; po każdej grupie sprawdź blokadę retainerem i delikatne pociągnięcie.',
      'Po zakończeniu porównaj wiązkę ze zdjęciami i tabelą wstecz; dopiero potem podłącz sterownik i akumulator.',
    ], bullets: ['Nie tnij przewodów „na skróty” — długość i prowadzenie wiązki mają znaczenie.', 'Zachowaj korpusy C1–C4 i Black Box do planu powrotu.'] }],
    toolNames: ['Narzędzie do wyjmowania pinów ze złączy', 'Etykiety i marker do przewodów', 'Opaska antystatyczna ESD'],
    links: [L.diagnoza, L.zamiennosc],
    answers: [
      { label: 'Kontrola zasilania i mas przed startem', next: 'T12' },
      { label: 'Pierwsze uruchomienie', next: 'T13' },
    ],
    sources: [`${M99}, s. 6-1394–6-1395 (akumulator, ESD, złącza)`, FORUM],
  },
  T12: {
    id: 'T12', kind: 'check', title: 'Obwody krytyczne: zasilania, masy, 5 V, serial data, MIL',
    short: 'Te obwody sprawdzasz miernikiem przed pierwszym startem. Numery z manuala 1999.',
    graphic: 'zasilania',
    sections: [{ heading: 'Obwody krytyczne 1999 5.0/5.7', bullets: [
      'B+: obwód 440, C3 pin 21 (pomarańczowy). Zapłon: obwód 441, C4 pin 13 oraz obwód 439, C4 pin 18.',
      'Masy VCM: obwód 451, C3 piny 17 i 18. Masy czujników: obwód 452 (C3 pin 4) i 470 (C3 pin 19).',
      'Referencje 5 V: obwód 416 (C3 pin 12) i 474 (C3 pin 27) — zwarcie 5 V do masy unieruchamia czujniki.',
      'Serial data Class 2: obwód 1807, C4 pin 11. MIL: obwód 419, C4 pin 5. Pompa paliwa: obwód 465, C4 pin 1.',
    ], body: ['Przed podłączeniem 0411 zmierz: napięcie B+ i po zapłonie, ciągłość mas, brak zwarcia zasilania do masy. Pozycje tych obwodów po stronie 0411 bierz wyłącznie z manuala dawcy — tu są niezweryfikowane.'] }],
    toolNames: ['Multimetr z pomiarem ciągłości'],
    links: [L.kody, L.diagnoza, L.zaplon],
    answers: [
      { label: 'Wszystko zmierzone — pierwszy start', next: 'T13' },
      { label: 'Brak komunikacji / MIL — diagnostyka', next: 'T14' },
    ],
    sources: [`${M99}, s. 6-918–6-919`],
  },
  T13: {
    id: 'T13', kind: 'check', title: 'Pierwsze uruchomienie: komunikacja, Passlock, CKP learn',
    short: 'Tester najpierw, rozruch potem. Passlock i CKP learn to etapy obowiązkowe wg manuala GM.',
    graphic: 'start',
    sections: [
      { heading: 'Kolejność odbioru', steps: [
        'Zapłon ON bez rozruchu: kontrolka MIL, praca pompy paliwa, komunikacja testera OBD-II.',
        'Odczytaj kody przed pierwszym rozruchem; kody zasilania/mas napraw przed dalszymi próbami.',
        'Wykonaj procedurę Passlock, jeśli auto jej wymaga — manual 1999: wymiana VCM wymaga Passlock Reprogramming przed uruchomieniem.',
        'Po rozruchu wykonaj CKP System Variation Learn; bez niego ustawi się DTC P1336 (manual 1999).',
        'Skan po jeździe próbnej: kody, dane bieżące, zachowanie skrzyni i wskaźników.',
      ] },
      { heading: 'CKP learn — warunki z manuala 1999', bullets: [
        'Hamulec postojowy, koła zablokowane, maska zamknięta, Park/Neutral, płyn chłodniczy 65 °C, odbiorniki wyłączone.',
        'Hamulce trzymane przez całą procedurę; obroty powoli do 4000 obr/min, puścić gaz przy spadku obrotów.',
        'Po zakończeniu zapłon OFF na 15 s. Szczegóły i bezpieczeństwo: manual GM tom 2, s. 6-1398.',
      ] },
    ],
    codes: ['P1336'],
    partIds: ['interfejs-obd2'],
    links: [L.p1336, L.kody, L.diagnoza],
    answers: [
      { label: 'Auto działa — checklista końcowa', next: 'R5' },
      { label: 'Nie odpala / kody po swapie', next: 'T14' },
    ],
    sources: [`${M99}, s. 6-1394 i 6-1398`],
  },
  T14: {
    id: 'T14', kind: 'check', title: 'Diagnostyka po swapie: brak komunikacji, kody, MIL',
    short: 'Zasilania i masy najpierw, potem tabela pinów, na końcu kalibracja. Nie wymieniaj części w ciemno.',
    sections: [{ heading: 'Kolejność diagnostyki', steps: [
      'Brak komunikacji: zasilanie B+/zapłon, masy, serial data obwód 1807 (strona Black Box), bezpieczniki DLC.',
      'Kody czujników: porównaj obwód z własną tabelą; sprawdź referencję 5 V i masę czujnika miernikiem.',
      'Kody skrzyni/napędu: konfiguracja kalibracji vs rzeczywista skrzynia/reduktor (T5).',
      'P1336: wykonaj CKP learn. P0601: pamięć sterownika — patrz karta kodu.',
      'Jeśli wiązka i kalibracja są pewne, a usterka wraca: plan powrotu do Black Box rozstrzyga, czy winny jest swap, czy auto.',
    ] }],
    codes: ['P1336', 'P0601'],
    links: [L.p1336, L.p0601, L.kody, L.diagnoza, L.zaplon, L.paliwo],
    answers: [
      { label: 'Powrót do Black Box jako test', next: 'T16' },
      { label: 'Kontrola obwodów krytycznych', next: 'T12' },
    ],
    sources: [`${M99}, s. 6-918–6-919, 6-1398`, FORUM],
  },
  T15: {
    id: 'T15', kind: 'info', title: 'Wentylatory elektryczne i funkcje dodatkowe',
    short: 'Możliwość z forum, nie z manuala. Obwody i kalibracja do potwierdzenia u tunera.',
    sections: [{ heading: 'Status wiedzy', body: [
      'Wątek forum wymienia sterowanie wentylatorami elektrycznymi jako korzyść 0411. W tej sesji nie zweryfikowaliśmy w manualu GM pozycji pinów, obciążalności wyjść ani ustawień kalibracji dla wentylatorów w GMT400. Nie podłączaj wentylatorów bezpośrednio pod wyjście sterownika bez przekaźników, bezpieczników i potwierdzenia schematu.',
    ], bullets: ['Wentylatory: osobny obwód zasilania z przekaźnikiem i bezpiecznikiem, sterowanie masą wg schematu dawcy.', 'Inne funkcje dodatkowe dokładaj dopiero po stabilnym odbiorze bazowego swapu (R5).'] }],
    links: [L.diagnoza, L.silniki],
    answers: [
      { label: 'Checklista końcowa bazowego swapu', next: 'R5' },
      { label: 'Kalibracja i tuner', next: 'T8' },
    ],
    sources: [FORUM],
  },
  T16: {
    id: 'T16', kind: 'check', title: 'Plan powrotu do Black Box',
    short: 'Zachowaj sterownik, korpusy C1–C4, tabelę i zdjęcia. Powrót to też diagnostyka.',
    sections: [{ heading: 'Jak przygotować powrót', bullets: [
      'Nie sprzedawaj Black Box przed odbiorem swapu; przy wymianie Black Box manual wymaga przeniesienia modułu KS do nowego VCM.',
      'Korpusy C1–C4 (12129025/12129225) i retainerzy zachowaj opisane; etykiety przewodów zostaw do końca odbioru.',
      'Powrót wykonuj według własnej tabeli wstecz, z kontrolą zasilania i mas jak przy swapie.',
      'Jeśli auto działa na Black Box, a nie działa na 0411, problem jest w tabeli, złączach, sterowniku albo kalibracji — nie w silniku.',
    ] }],
    partIds: ['zlacze-c1c3-12129025', 'zlacze-c4-12129225'],
    links: [L.diagnoza, L.kody],
    answers: [
      { label: 'Decyzja: zostaję przy Black Box', next: 'R1' },
      { label: 'Diagnostyka po swapie', next: 'T14' },
    ],
    sources: [`${M99}, s. 6-1394–6-1397 (KS module, wymiana VCM)`],
  },
  T17: {
    id: 'T17', kind: 'info', title: 'Emisje, homologacja i przegląd w Polsce',
    short: 'Inna kalibracja to odpowiedzialność właściciela. Informacja ogólna, nie porada prawna.',
    sections: [{ heading: 'Zastrzeżenie', body: [
      'Swap sterownika z inną kalibracją może wpłynąć na emisję spalin, działanie diagnostyki OBD i wynik badania technicznego. Nie mamy w tej sesji źródła prawnego rozstrzygającego dopuszczalność takiej modyfikacji w Polsce, więc nie twierdzimy, że jest dozwolona ani zakazana. Przed swapem skonsultuj się z diagnostą/stacją kontroli pojazdów i zachowaj możliwość powrotu do konfiguracji fabrycznej.',
    ], bullets: ['Nie usuwaj elementów emisji (EVAP, EGR, sondy) „przy okazji” swapu.', 'Kalibracja powinna zachować funkcje diagnostyczne i kontrolkę MIL.'] }],
    links: [L.kody, L.diagnoza],
    answers: [
      { label: 'Plan powrotu do oryginału', next: 'T16' },
      { label: 'Decyzja końcowa', next: 'R1' },
    ],
    sources: [FORUM, 'Brak źródła prawnego w sesji — status niezweryfikowany'],
  },
  T18: {
    id: 'T18', kind: 'info', title: 'Koszt i czas: składniki, bez cen',
    short: 'PCM + złącza/piny + kalibracja + narzędzia + przestój. Cen nie podajemy.',
    sections: [{ heading: 'Składniki kosztu', bullets: [
      'Używany PCM 12200411 i ewentualny drugi egzemplarz przy braku komunikacji.',
      'Złącza 80-pin, retainerzy, piny, etykiety, narzędzia do pinów i miernik.',
      'Kalibracja: licencje/sprzęt albo usługa warsztatu; możliwe korekty po jeździe próbnej.',
      'Manuale GM swojego rocznika i dawcy 0411 — bez nich swap jest zgadywaniem.',
      'Czas: inwentaryzacja i tabela to osobny etap przed przepięciem; planuj przestój auta i plan powrotu.',
    ], body: ['Cen świadomie nie pokazujemy, bo rynek używanych sterowników i usług tunerskich zmienia się szybciej niż przewodnik.'] }],
    links: [L.gdzie, L.czyPasuje],
    answers: [
      { label: 'Swap warsztatowy', next: 'R2' },
      { label: 'Swap DIY z manualami', next: 'R3' },
      { label: 'Rezygnuję / odkładam', next: 'R1' },
    ],
    sources: [FORUM],
  },
  R1: {
    id: 'R1', kind: 'solution', title: 'Decyzja: zostajesz przy Black Box',
    short: 'Seryjne auto albo brak manuali/kalibracji: Black Box + sprawna diagnoza to rozsądny wybór.',
    sections: [{ heading: 'Co dalej', bullets: [
      'Utrzymuj podstawy: zapłon, paliwo, kody, CMP retard — przewodniki poniżej.',
      'Rozważ strojenie obecnego sterownika u tunera zamiast swapu.',
      'Wróć do tematu, gdy pojawi się konkretny cel: tuning, wentylatory albo LS.',
    ] }],
    links: [L.zaplon, L.paliwo, L.mpfi, L.diagnoza, L.kody],
    answers: [],
    sources: [FORUM, `${M99}, s. 6-1394–6-1398`],
  },
  R2: {
    id: 'R2', kind: 'solution', title: 'Decyzja: swap z kalibracją warsztatową',
    short: 'Warsztat bierze kalibrację i odbiór; Ty dostarczasz konfigurację, manuale i plan powrotu.',
    sections: [{ heading: 'Ustal z warsztatem przed przepięciem', steps: [
      'Konfiguracja: silnik, skrzynia, napęd, przełożenie, koła, wyposażenie emisji.',
      'Kto buduje tabelę pinów i z jakich manuali; kto odpowiada za Passlock i CKP learn.',
      'Odbiór: komunikacja, kody, jazda próbna, korekta kalibracji, dokumentacja zmian.',
      'Plan powrotu do Black Box, jeśli odbiór się nie powiedzie.',
    ] }],
    partIds: ['pcm-12200411', 'zlacza-80pin'],
    links: [L.gdzie, L.skrzynia, L.silniki, L.kody],
    answers: [{ label: 'Checklista końcowa odbioru', next: 'R5' }],
    sources: [FORUM, `${M99}, s. 6-1398`],
  },
  R3: {
    id: 'R3', kind: 'solution', title: 'Decyzja: swap DIY z manualami obu stron',
    short: 'Masz manual swojego rocznika i dawcy, tabelę, kalibrację i plan powrotu. Dopiero wtedy przepinaj.',
    sections: [{ heading: 'Bramki przed startem', bullets: [
      'Tabela własna sprawdzona wstecz, wydrukowana, z numerami obwodów.',
      'PCM zweryfikowany, złącza/piny kompletne, kalibracja umówiona lub sprzęt gotowy.',
      'Akumulator naładowany, prostownik, miernik, etykiety, zdjęcia wiązki.',
      'Black Box i korpusy C1–C4 zachowane do powrotu.',
    ] }],
    partIds: ['pcm-12200411', 'zlacza-80pin', 'piny-retainery', 'interfejs-obd2'],
    toolNames: ['Narzędzie do wyjmowania pinów ze złączy', 'Multimetr z pomiarem ciągłości', 'Prostownik / podtrzymanie napięcia do programowania'],
    links: [L.diagnoza, L.kody, L.zamiennosc],
    answers: [
      { label: 'Przepinanie krok po kroku', next: 'T11' },
      { label: 'Checklista końcowa', next: 'R5' },
    ],
    sources: [`${M99}, s. 6-916–6-919, 6-1394–6-1398`, FORUM],
  },
  R4: {
    id: 'R4', kind: 'solution', title: 'STOP: bez manuala dawcy 0411 nie przepinaj',
    short: 'Pozycje pinów 0411 są w tym przewodniku niezweryfikowane. Zdobądź manual GM 2001–2002 albo warsztat.',
    sections: [{ heading: 'Dlaczego stop', body: [
      'W sesji przygotowania przewodnika nie mieliśmy manuala GM z tabelami złączy PCM 12200411, a plików pinout z forum nie kopiujemy. Przepięcie na podstawie cudzej tabeli, zdjęć albo pamięci grozi zwarciem zasilania, uszkodzeniem sterownika i unieruchomieniem auta.',
    ], bullets: [
      'Zdobądź manual GM dawcy (truck 2001–2002 z PCM 0411) i zbuduj własną tabelę (T10).',
      'Albo zleć swap warsztatowi, który ma dokumentację i odpowiada za odbiór (R2).',
      'Do tego czasu auto zostaje na Black Box — to nie porażka, tylko bezpieczeństwo.',
    ] }],
    links: [L.gdzie, L.zamiennosc, L.diagnoza],
    answers: [
      { label: 'Swap warsztatowy', next: 'R2' },
      { label: 'Zostaję przy Black Box', next: 'R1' },
    ],
    sources: ['Brak manuala GM 2001–2002 w sesji — pinout 0411 niezweryfikowany', FORUM],
  },
  R5: {
    id: 'R5', kind: 'solution', title: 'Checklista końcowa i odbiór swapu',
    short: 'Komunikacja, brak kodów, Passlock, CKP learn, skrzynia, wskaźniki, jazda próbna, dokumentacja.',
    graphic: 'start',
    sections: [{ heading: 'Odbiór', bullets: [
      'Rozruch zimny i ciepły, wolne obroty, brak MIL, skan kodów po jeździe próbnej.',
      'Skrzynia: biegi, TCC, kickdown; napęd 4x4: tryby i kontrolki; tempomat i klimatyzacja, jeśli są.',
      'Wskaźniki i funkcje kabiny: prędkość, poziom paliwa, kontrolki; rozbieżności zapisz do korekty kalibracji.',
      'Dokumentacja: własna tabela, zdjęcia, wersja kalibracji, zachowany Black Box i korpusy C1–C4.',
    ] }],
    codes: ['P1336'],
    partIds: ['interfejs-obd2'],
    links: [L.kody, L.diagnoza, L.skrzynia, L.naped, L.p1336],
    answers: [],
    sources: [`${M99}, s. 6-1398`, FORUM],
  },
};
