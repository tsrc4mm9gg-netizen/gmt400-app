import type { GuideGraphic, GuideNode, GuidePart, GuideTool, GuideValue } from './guide-tree';

/**
 * Przewodnik Skrzynia 4L80-E — drzewko decyzyjne GMT400 (RPO MT1).
 * Treść własnymi słowami; wartości z manuala GM 1999 tom 3, rozdział
 * Automatic Transmission - 4L80-E (od s. 7-229) oraz GM 4L80-E
 * Technician Guide 1998. Rozbieżności wewnątrz manuala oznaczone wprost.
 * ASIN-ów nie podano — linki afiliacyjne do wyszukiwania po nazwie;
 * części dobieraj po VIN i roczniku.
 */

const SM = 'Manual GM 1999 tom 3, rozdział 4L80-E';
const TG = 'GM 4L80-E Technician Guide 1998';

export const SKRZYNIA_4L80E_GRAPHICS: Record<string, GuideGraphic> = {
  porownanie: {
    id: 'porownanie',
    src: '/skrzynie-swapy-illustrations/4l60e-4l80e-porownanie.svg',
    alt: 'Ilustracja techniczna porównania skrzyń 4L60-E i 4L80-E: mniejsza obudowa 4L60-E i większa, dłuższa obudowa 4L80-E z przesuniętą poduszką oraz słupki przełożeń biegów',
    plate: '4L60-E vs 4L80-E',
    view: 'Porównanie',
    caption: '4L80-E to elektroniczny potomek TH400: większa i cięższa od 4L60-E (masa mokra 118 kg wobec 72,4–80,5 kg), konwerter 310 mm, przełożenia 2,482 / 1,482 / 1,000 / 0,750 (tom 3, s. 7-32, 7-242).',
    legend: ['4L60-E (rodzina 700R4, RPO M30)', '4L80-E (rodzina TH400, RPO MT1)', 'Miska 17 śrub — znak rozpoznawczy', 'Przełożenia: 3,059 kontra 2,482 na jedynce'],
  },
  miska: {
    id: 'miska',
    src: '/skrzynia-illustrations/miska-filtr.svg',
    alt: 'Ilustracja techniczna wymiany płynu i filtra skrzyni automatycznej: opuszczona miska olejowa z magnesem, filtr ATF pod płytą sterującą, śruby miski',
    plate: 'MISKA I FILTR ATF',
    view: 'Serwis',
    caption: 'Przy zdjęciu miski 4L80-E schodzi ok. 7,3 l z ok. 12,8 l całości; reszta zostaje głównie w konwerterze. Śruby miski 11 N·m, korek spustowy 18 N·m wg listy on-vehicle (tom 3, s. 7-230, 7-242, 7-469).',
    legend: ['Filtr ATF z uszczelką szyjki', 'Magnes w misce — świadek zużycia', 'Miska na 17 śrub', 'Obudowa i płyta sterująca'],
  },
};

export const SKRZYNIA_4L80E_PARTS: GuidePart[] = [
  { id: 'filtr-4l80e', name: 'Zestaw filtra ATF 4L80-E', number: 'filtr 4L80-E', fitment: '4L80-E GMT400 — dobierz po roczniku i VIN, wymień uszczelkę szyjki filtra', note: 'Uszczelka miski po oględzinach może zostać (tom 3, s. 7-468–7-469).', search: '4L80E transmission filter kit GM truck' },
  { id: 'dexron-iii', name: 'Płyn DEXRON-III', number: 'DEXRON-III', fitment: 'specyfikacja z manuala GM 1999 (s. 7-242)', note: 'Nowszej specyfikacji lokalne manuale nie potwierdzają — nie zgadujemy zamienników.', search: 'DEXRON III ATF fluid' },
  { id: 'solenoid-ab-4l80e', name: 'Solenoid zmiany biegów A/B 4L80-E', number: 'solenoid A/B 4L80-E', fitment: 'dwa solenoidy zmiany 1-2 i 2-3 — numer po VIN', note: 'Rezystancja wg testu wiązki 19–24 Ω przy 20 °C (tom 3, s. 7-435).', search: '4L80E shift solenoid A B' },
  { id: 'vss-24203876', name: 'Czujnik prędkości ACDelco (GM 24203876)', number: 'ACDelco 24203876', fitment: 'wg katalogu części serwisu także 4L80-E — zweryfikuj po VIN i napędzie 2WD/4WD', note: 'Śruba czujnika prędkości 11 N·m (tom 3, s. 7-230).', search: '24203876 transmission speed sensor GM' },
];

export const SKRZYNIA_4L80E_TOOLS: GuideTool[] = [
  { name: 'Skaner OBD-II z danymi skrzyni', search: 'OBD2 scanner GM transmission live data', note: 'Kody, ISS/OSS, poślizg TCC, prąd PC i adaptacje TAP.' },
  { name: 'Manometr ATF do 300 psi', search: 'transmission pressure gauge 300 psi', note: 'Test ciśnienia liniowego; sterowanie PC skanerem tylko w P/N (tom 3, s. 7-426).' },
  { name: 'Multimetr', search: 'multimeter automotive', note: 'Rezystancje solenoidów i czujników oraz izolacja do obudowy.' },
];

export const SKRZYNIA_4L80E_VALUES: GuideValue[] = [
  { label: 'RPO / lata w GMT400', value: 'MT1, od 1991, cięższe 2500/3500', source: 'karta skrzyni serwisu; SM 1999 s. 7-242' },
  { label: 'Silniki 1999 z 4L80-E', value: '5.7 L31, 6.5 L56/L65, 7.4 L29', source: 'SM 1999 s. 7-243' },
  { label: 'Przełożenia 1/2/3/4/R', value: '2,482 / 1,482 / 1,000 / 0,750 / 2,077', source: 'SM 1999 s. 7-242' },
  { label: 'Masa mokra / konwerter', value: '118 kg / 310 mm', source: 'SM 1999 s. 7-242' },
  { label: 'Płyn', value: 'DEXRON-III', source: 'SM 1999 s. 7-242, 7-469' },
  { label: 'Pojemność miska / całość', value: '7,3 l / 12,8 l', source: 'SM 1999 s. 7-242' },
  { label: 'Śruby miski / korek spustowy', value: '11 N·m / 18 N·m (on-vehicle)', source: 'SM 1999 s. 7-230, 7-469' },
  { label: 'Ciśnienie liniowe D/P/N, R', value: '35–171 psi, 67–324 psi', source: 'SM 1999 s. 7-426' },
  { label: 'Tryb awaryjny bez zasilania solenoidów', value: 'tylko 2. bieg, maks. ciśnienie, bez TCC', source: 'Technician Guide 1998 s. 39' },
];

type N = Partial<GuideNode> & Pick<GuideNode, 'id' | 'kind' | 'title' | 'short' | 'sections' | 'answers' | 'sources'>;
const node = (n: N): GuideNode => n as GuideNode;

export const SKRZYNIA_4L80E_START = 'E0';
export const SKRZYNIA_4L80E_NODES: Record<string, GuideNode> = {
  E0: node({
    id: 'E0', kind: 'start', title: 'Skrzynia 4L80-E — od czego zacząć',
    short: 'Cięższy automat GMT400 (RPO MT1): identyfikacja, serwis, objawy i kody.',
    graphic: 'porownanie',
    sections: [{ heading: 'Zakres', body: ['4L80-E (RPO MT1) trafiała od 1991 roku do cięższych wersji 2500/3500; manual 1999 wymienia dla niej silniki 5.7 L31, 6.5 L56/L65 i 7.4 L29 (s. 7-243). To elektroniczny potomek TH400 — większy i znacznie cięższy od 4L60-E. Wybierz temat albo objaw.'] }],
    answers: [
      { label: 'Czy to na pewno 4L80-E? Porównanie z 4L60-E', next: 'A1' },
      { label: 'Serwis: płyn, filtr, poziom, momenty', next: 'A2' },
      { label: 'Objawy: ślizga, twarde zmiany, brak biegu', next: 'A3' },
      { label: 'Kody błędów i elektryka', next: 'A4' },
    ],
    sources: [SM, TG],
  }),
  A1: node({
    id: 'A1', kind: 'info', title: '4L80-E kontra 4L60-E — identyfikacja',
    short: 'RPO MT1 kontra M30, miska 17 śrub, masa, przełożenia, konwerter.',
    graphic: 'porownanie',
    sections: [
      { heading: 'Najpewniejsze znaki', bullets: ['Naklejka SPID w schowku: MT1 = 4L80-E, M30 = 4L60-E.', 'Miska olejowa na 17 śrub (manual, s. 7-469) — 4L60-E ma 16 wg karty serwisu.', 'Etykieta identyfikacyjna na obudowie skrzyni; złącze elektryczne 20-pinowe (s. 7-435).'] },
      { heading: 'Liczby z manuala 1999', bullets: ['Przełożenia 4L80-E: 2,482 / 1,482 / 1,000 / 0,750, wsteczny 2,077; 4L60-E: 3,059 / 1,625 / 1,000 / 0,696, wsteczny 2,294 (s. 7-32, 7-242). Dłuższa jedynka 4L80-E oznacza słabsze mnożenie momentu przy ruszaniu.', 'Masa mokra 118 kg i konwerter 310 mm; 4L60-E 72,4–80,5 kg i konwerter 245/298 mm (s. 7-32, 7-242).', 'Maks. GVW 7 258 kg i holowanie 9 525 kg dla 4L80-E wobec 3 900/6 130 kg dla 4L60-E (s. 7-32, 7-242). Technician Guide podaje dla niektórych modeli GVW 7 484 kg — liczby zależą od wersji, nie traktuj ich jako jednej wartości dla wszystkich aut.'] },
      { heading: 'Czego nie potwierdziliśmy w manualu', body: ['Liczba wypustów wyjścia (32 kontra 27), kształt miski i napis na dzwonie krążą w przewodnikach swapu, ale w otwartych manualach GM ich nie znaleźliśmy — przy swapie mierz wał i licz wypusty fizycznie.'] },
    ],
    links: [{ href: '/skrzynie/4l80-e', label: 'Karta skrzyni 4L80-E' }, { href: '/poradniki/skrzynia-4l60e', label: 'Przewodnik 4L60-E' }, { href: '/poradniki/skrzynie-swapy', label: 'Skrzynie i swapy' }],
    answers: [{ label: 'Serwis płynu i filtra', next: 'A2' }, { label: 'Objawy i diagnostyka', next: 'A3' }],
    sources: [SM + ' s. 7-32, 7-242, 7-435, 7-469', TG + ' s. 118'],
  }),
  A2: node({
    id: 'A2', kind: 'check', title: 'Serwis: płyn DEXRON-III, filtr i poziom',
    short: '7,3 l z miski, poziom na gorąco 82–93 °C, momenty on-vehicle.',
    graphic: 'miska',
    sections: [
      { heading: 'Płyn i pojemności', body: ['Manual 1999: DEXRON-III (s. 7-242). Przy zdjęciu miski schodzi ok. 7,3 l z ok. 12,8 l całości — reszta zostaje głównie w konwerterze. Uwaga: dokumenty dla roczników 1991–1994 podają inne pojemności; serwis publikuje wartości 1995–1998 i 1999 — przy starszym aucie sprawdzaj poziom bagnetem, nie litrażem z internetu.'] },
      { heading: 'Poziom — tylko na gorąco', steps: ['Rozgrzej płyn do 82–93 °C.', 'Przełóż dźwignię przez wszystkie zakresy, po ok. 3 s na każdym, skończ na P.', 'Odczekaj 3 min na jałowym i odczytaj niższą stronę bagnetu w gorącym polu kratkowanym (s. 7-426).'] },
      { heading: 'Miska i filtr krok po kroku', steps: ['Odkręć korek spustowy i spuść płyn.', 'Odkręć 17 śrub miski; magnes wraca do miski w to samo miejsce.', 'Wymień filtr i uszczelkę szyjki filtra; uszczelkę miski manual dopuszcza ponownie po oględzinach.', 'Momenty listy on-vehicle: śruby miski 11 N·m, korek spustowy 18 N·m (s. 7-230, 7-469).'] },
      { heading: 'Rozbieżność w manualu — oznaczona, nie ukryta', body: ['Lista overhaul w tym samym tomie podaje inne momenty (miska–obudowa 24 N·m, korek 34 N·m, s. 7-229). Do serwisu na aucie używamy listy on-vehicle i procedury wymiany filtra.'] },
      { heading: 'Odczyt z miski', body: ['Płyn czerwony jest w porządku; różowy i nieprzezroczysty oznacza płyn chłodniczy w ATF i konieczność wymiany chłodnicy; duże kawałki metalu w misce manual wiąże z remontem (s. 7-425).'] },
    ],
    partIds: ['filtr-4l80e', 'dexron-iii'],
    links: [{ href: '/pojemnosci', label: 'Pojemności i płyny' }, { href: '/momenty-dokrecania', label: 'Momenty dokręcania' }],
    answers: [{ label: 'Płyn ciemny / opiłki w misce', next: 'R1' }, { label: 'Poziom dobry, objawy zostają', next: 'A3' }],
    sources: [SM + ' s. 7-230, 7-242, 7-425–7-426, 7-468–7-469'],
  }),
  A3: node({
    id: 'A3', kind: 'question', title: 'Objawy — wybierz najbliższy',
    short: 'Tylko 2. bieg, twarde zmiany, brak wstecznego, brak 4. biegu, TCC.',
    sections: [{ heading: 'Zasada', body: ['Najpierw kody i poziom płynu na gorąco, potem elektryka i ciśnienie, na końcu mechanika. W 4L80-E oba solenoidy zmiany bez zasilania zostawiają tylko 2. bieg przy maksymalnym ciśnieniu i bez blokady TCC (Technician Guide, s. 39) — odwrotnie niż 4L60-E, która zostaje na 3. biegu.'] }],
    answers: [
      { label: 'Jedzie tylko na 2. biegu / twarde zmiany', next: 'T1' },
      { label: 'Brak wstecznego albo brak 4. biegu', next: 'T2' },
      { label: 'Szarpanie przy blokadzie konwertera TCC', next: 'T3' },
      { label: 'Ślizga się, przegrzewa, wycieka', next: 'R1' },
    ],
    sources: [TG + ' s. 39', SM + ' s. 7-439–7-465'],
  }),
  T1: node({
    id: 'T1', kind: 'check', title: 'Tylko 2. bieg i twarde zmiany — zasilanie i PC',
    short: 'Bezpiecznik, złącze 20-pin, solenoid PC, ciśnienie liniowe.',
    sections: [
      { heading: 'Co to znaczy', body: ['Stany solenoidów A/B: 1. bieg ON/OFF, 2. OFF/OFF, 3. OFF/ON, 4. ON/ON (s. 7-242–7-243). Brak zasilania obu daje 2. bieg; wyłączony solenoid ciśnienia PC daje maksymalne ciśnienie i twarde zmiany.'] },
      { heading: 'Kolejność testów', steps: ['Kody skanerem i napięcie ładowania.', 'Bezpiecznik, złącze 20-pinowe skrzyni i wiązka — korozja i cofnięte piny.', 'Rezystancje: test wiązki manuala podaje solenoidy zmiany 19–24 Ω, TCC PWM 10–11 Ω, PC 3–5 Ω przy 20 °C i izolację do obudowy powyżej 250 kΩ (s. 7-435). Tabela specyfikacji podaje szersze zakresy — rozbieżność manuala, mierz i porównuj oba.', 'Ciśnienie liniowe manometrem: D/P/N 35–171 psi, R 67–324 psi; sterowanie PC skanerem tylko w P/N, kroki 0,1 A (s. 7-426).'] },
    ],
    partIds: ['solenoid-ab-4l80e'],
    toolNames: ['Skaner OBD-II z danymi skrzyni', 'Manometr ATF do 300 psi', 'Multimetr'],
    links: [{ href: '/kody-obd/p0748', label: 'Kod P0748' }, { href: '/kody-obd/p0751', label: 'Kod P0751' }],
    answers: [{ label: 'Elektryka sprawna, ciśnienie złe', next: 'R1' }, { label: 'Kody elektryczne solenoidów', next: 'A4' }],
    sources: [SM + ' s. 7-242–7-243, 7-426, 7-435', TG + ' s. 39, 45'],
  }),
  T2: node({
    id: 'T2', kind: 'check', title: 'Brak wstecznego / brak 4. biegu',
    short: 'Taśma tylna i serwo, sprzęgło direct, sprzęgło 4., zawory zmiany.',
    sections: [
      { heading: 'Brak wstecznego', body: ['Katalog objawów manuala wiąże brak wstecznego z taśmą tylną i jej serwem, sprzęgłem direct oraz niskim ciśnieniem (s. 7-447). Najpierw poziom i ciśnienie w R, potem dopiero wnętrze skrzyni.'] },
      { heading: 'Brak 4. biegu', body: ['Manual wskazuje sprzęgło 4. biegu, sprzęgło overrun, solenoid 1-2 i zawór zmiany 3-4 (s. 7-452). Sprawdź, czy PCM w ogóle zadaje 4. bieg i czy nie ma zakazu 4. biegu od kodu błędu.'] },
      { heading: 'Tylko pary biegów', body: ['Zawieszony solenoid albo zawór zmiany daje utratę par biegów (s. 7-450–7-451) — porównaj bieg zadany z rzeczywistym na skanerze, zanim otworzysz skrzynię.'] },
    ],
    links: [{ href: '/kody-obd/p0730', label: 'Kod P0730' }, { href: '/diagnoza', label: 'Diagnoza objawów' }],
    answers: [{ label: 'Ciśnienie i elektryka dobre', next: 'R1' }, { label: 'Wróć do objawów', next: 'A3' }],
    sources: [SM + ' s. 7-439–7-465'],
  }),
  T3: node({
    id: 'T3', kind: 'check', title: 'Blokada konwertera TCC — szarpanie i poślizg',
    short: 'PWM 32 Hz, załączenie typowo 72–88 km/h, hamulec zwalnia TCC.',
    sections: [
      { heading: 'Jak działa', body: ['Solenoid TCC PWM pracuje z częstotliwością 32 Hz, a wypełnienie rośnie rampą ok. 30% do 70% przy załączaniu. Typowe załączenie na 4. biegu to 72–88 km/h, poślizg spada poniżej 100 obr./min; wciśnięcie hamulca zwalnia blokadę (Technician Guide, s. 42, 44; SM s. 7-428).'] },
      { heading: 'Szarpanie po załączeniu', body: ['Manual wprost ostrzega: szarpanie po pełnym załączeniu TCC to najczęściej silnik — zapłon i paliwo — a nie konwerter (s. 7-430–7-431). Sprawdź wypadanie zapłonów pod obciążeniem, zanim wymienisz konwerter.'] },
      { heading: 'Temperatury graniczne', body: ['Blokada jest wstrzymana poniżej ok. 20 °C temperatury płynu, powyżej ok. 122 °C wymuszana na biegach 2–4, a powyżej ok. 150 °C zakazana (Technician Guide, s. 44).'] },
    ],
    links: [{ href: '/kody-obd/p0741', label: 'Kod P0741' }, { href: '/kody-obd/p1860', label: 'Kod P1860' }, { href: '/poradniki/zaplon', label: 'Przewodnik zapłonu' }],
    answers: [{ label: 'Poślizg TCC za duży / kod P0741', next: 'R1' }, { label: 'Kody i elektryka', next: 'A4' }],
    sources: [TG + ' s. 42, 44', SM + ' s. 7-428, 7-430–7-431'],
  }),
  A4: node({
    id: 'A4', kind: 'info', title: 'Kody błędów 4L80-E i czujniki ISS/OSS',
    short: 'P07xx/P18xx z manuala 1999; benzyna kontra diesel; ISS i OSS.',
    sections: [
      { heading: 'Kody obecne w bazie serwisu', body: ['Z manuala 1999 tom 3: m.in. P0218 (przegrzanie), P0711–P0713 (czujnik temperatury), P0716/P0717 (ISS), P0722/P0723 (OSS, diesel), P0730 (przełożenie, benzyna) i P0731–P0734 (diesel), P0741/P0742 (TCC), P0748 (PC), P0751–P0758 (solenoidy zmiany), P1810 (TFP), P1860 (TCC PWM), P1870/P1875. Reakcje awaryjne zależą od kodu: maksymalne ciśnienie, zamrożone adaptacje, zakaz TCC lub 4. biegu, lądowanie na 2. biegu (s. 7-238–7-241).'] },
      { heading: 'ISS i OSS', body: ['OSS czyta pierścień reluktora na wyjściu skrzyni, ISS zęby obudowy sprzęgła forward — PCM liczy z nich przełożenia i poślizg TCC. W 4WD OSS mierzy wyjście reduktora (Technician Guide, s. 41; SM s. 7-237). Benzyna używa kodów VSS P0502/P0503, diesel OSS P0722/P0723.'] },
      { heading: 'Uwaga o P0740', body: ['Kod P0740 w bazie serwisu należy do 4L60-E — dla 4L80-E odpowiednikami są P0741/P0742/P1860. Nie diagnozuj 4L80-E kartą P0740.'] },
    ],
    partIds: ['vss-24203876'],
    links: [{ href: '/kody-obd/p0218', label: 'Kod P0218' }, { href: '/kody-obd/p0748', label: 'Kod P0748' }, { href: '/kody-obd/p1860', label: 'Kod P1860' }],
    answers: [{ label: 'Objawy mechaniczne', next: 'A3' }, { label: 'Serwis płynu i filtra', next: 'A2' }],
    sources: [SM + ' s. 7-237–7-241', TG + ' s. 41'],
  }),
  R1: node({
    id: 'R1', kind: 'solution', title: 'Decyzja: serwis, elektryka czy remont',
    short: 'Duże opiłki i ślizganie to remont; elektryka i ciśnienie najpierw.',
    sections: [
      { heading: 'Kiedy remont', body: ['Duże kawałki metalu w misce, ślizganie mimo dobrego poziomu i ciśnienia oraz utrata biegów przy sprawnej elektryce oznaczają zużycie mechaniczne — manual przy dużych opiłkach wskazuje remont (s. 7-425). Wymiana płynu tego nie cofnie; serwis miski jest wtedy diagnostyką.'] },
      { heading: 'Kiedy nie remontować od razu', bullets: ['Tylko 2. bieg i twarde zmiany: najpierw zasilanie solenoidów i PC.', 'Szarpanie TCC: najpierw zapłon i paliwo silnika.', 'Kody czujników ISS/OSS/TFT: wiązka i złącza przed częściami.'] },
    ],
    links: [{ href: '/skrzynie/4l80-e', label: 'Karta skrzyni 4L80-E' }, { href: '/poradniki/gdzie-kupic', label: 'Gdzie kupić części' }],
    answers: [{ label: 'Wróć na start przewodnika', next: 'E0' }],
    sources: [SM + ' s. 7-425'],
  }),
};
