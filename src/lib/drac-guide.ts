import type { GuideGraphic, GuideNode, GuidePart, GuideTool, GuideValue } from './guide-tree';

/**
 * Przewodnik kalibracji prędkościomierza DRAC/VSSB GMT400 + kalkulator DIP.
 * Treść własnymi słowami. Źródła otwarte w sesji 22.12.2026:
 * - manual GM 1996 C/K Truck Book 2, opis VSS w rozdziale skrzyni
 *   automatycznej (PDF s. 1479): rezystancja czujnika 1260–1540 Ω
 *   przy 20 °C, sygnał AC, VSSB wysyła do PCM ok. 2002 PPM (silnik)
 *   i sygnał 40 impulsów na obrót wału (skrzynia), czujnik 2WD na
 *   obudowie przedłużenia skrzyni, kody 024/072 dla linii 40 PPR.
 * - manual GM 1999 C/K Truck tom 4, s. 8-839: benzyna — VCM przelicza
 *   sygnał VSS na 4000 PPM dla tempomatu/licznika; diesel — osobny
 *   bufor VSS daje 4000 PPM do PCM i licznika.
 * - forum gmt400.com: wątki kalkulatora DRAC/VSSB 1988–1995,
 *   licznika 1988–1991 (bezpieczniki 1/4 A, inna tabela niż 92–95,
 *   zestaw GM z klipsem) i „1995 speedometer reading fast"
 *   (moduł pod PCM za schowkiem, jeden/dwa banki zworek, DIP 6-pozycyjny).
 * - Gears Magazine „Taking a Bite Out of the Drac" i strona Harris
 *   Tuning podlinkowana z wątku forum: wzór, przykłady liczbowe
 *   i kroki tabeli modułu zewnętrznego (patrz drac-calculator.ts).
 * Bez wymyślonych ASIN i cen — linki do wyszukiwania Amazon.
 * Felgi i tylny most/G80 nie są jeszcze na stronie (osobne materiały),
 * więc przewodnik odsyła do nich tekstowo, bez martwych linków.
 */

export const DRAC_GRAPHICS: Record<string, GuideGraphic> = {
  tor: {
    id: 'tor',
    src: '/drac-illustrations/tor-sygnalu-vss.svg',
    alt: 'Ilustracja techniczna toru sygnału prędkości GMT400: czujnik VSS na skrzyni lub reduktorze, moduł DRAC/VSSB albo PCM, wyjścia do licznika, tempomatu, ABS i sterownika silnika',
    plate: 'TOR SYGNAŁU VSS',
    view: 'Schemat przepływu',
    caption: 'Czujnik na wale wyjściowym daje sygnał AC proporcjonalny do obrotów wału; moduł buforowy albo VCM przelicza go na impulsy na milę dla licznika, tempomatu, ABS i sterownika (GM 1996 Book 2, opis VSS; GM 1999 tom 4, s. 8-839).',
    legend: ['Czujnik VSS na skrzyni/reduktorze', 'DRAC/VSSB albo VCM/PCM', 'Licznik i tempomat: 4000 PPM', 'ABS i sterownik silnika'],
  },
  modul: {
    id: 'modul',
    src: '/drac-illustrations/modul-drac-vssb.svg',
    alt: 'Ilustracja techniczna modułu DRAC/VSSB: biała obudowa, płytka z bankiem siedmiu zworek kalibracyjnych, wariant z dwoma bankami i wlutowanym przełącznikiem DIP',
    plate: 'MODUŁ DRAC/VSSB',
    view: 'Widok płytki',
    caption: 'Moduł zewnętrzny 1992–1995 siedzi zwykle przy PCM za schowkiem. Kalibrację ustala bank 7 zworek (1992–1993) albo dwa banki po 7 (1994–1995, drugi odwrócony); zamiast zworek można wlutować przełącznik DIP (forum gmt400.com).',
    legend: ['Biała obudowa modułu', 'Bank 7 zworek kalibracyjnych', 'Drugi bank 1994–1995 (odwrócony)', 'Przełącznik DIP zamiast zworek'],
  },
  licznik: {
    id: 'licznik',
    src: '/drac-illustrations/licznik-88-91.svg',
    alt: 'Ilustracja techniczna licznika GMT400 1988–1991 od tyłu: płytka z rzędem siedmiu małych bezpieczników kalibracyjnych i miejscem na przełącznik DIP',
    plate: 'LICZNIK 1988–1991',
    view: 'Tył licznika',
    caption: 'W 1988–1991 nie ma osobnego modułu: kalibracja siedzi w liczniku jako 7 bezpieczników 1/4 A, z których część fabryka przepalała pod rozmiar opon i przełożenie. Tabela ustawień jest inna niż dla modułu 1992–1995 (forum gmt400.com).',
    legend: ['Płytka licznika', '7 bezpieczników kalibracyjnych', 'Miejsce na przełącznik DIP', 'Wiązka licznika'],
  },
  pomiar: {
    id: 'pomiar',
    src: '/drac-illustrations/pomiar-obwodu-gps.svg',
    alt: 'Ilustracja techniczna pomiaru obwodu toczenia opony: znak na oponie i podłodze, jeden pełny obrót koła oraz porównanie wskazania licznika z GPS',
    plate: 'POMIAR I WERYFIKACJA',
    view: 'Warsztat i droga',
    caption: 'Najdokładniejszy obwód toczenia zmierzysz znakiem na oponie i podłodze po jednym pełnym obrocie koła. Po zmianie ustawienia zweryfikuj wskazanie z GPS na płaskim odcinku przy stałej prędkości (Gears Magazine; forum).',
    legend: ['Znak na oponie i podłodze', 'Jeden pełny obrót koła', 'Licznik kontra GPS', 'Korekta o jeden krok tabeli'],
  },
};

export const DRAC_PARTS: GuidePart[] = [
  {
    id: 'dip-6', name: 'Przełącznik DIP 6-pozycyjny do modułu 1992–1995', number: 'DIP switch 6-position',
    fitment: 'pierwsza pozycja banku nigdy się nie zmienia, więc w module zewnętrznym wystarcza 6 pozycji; przy dwóch bankach dwa przełączniki 6-pozycyjne mieszczą się łatwiej niż 7-pozycyjne (forum)',
    note: 'Rozstaw pinów 2,54 mm, montaż przewlekany. Lutowanie na płytce modułu — patrz węzeł o bezpieczeństwie.',
    search: 'DIP switch 6 position 2.54mm through hole',
  },
  {
    id: 'dip-7', name: 'Przełącznik DIP 7-pozycyjny do licznika 1988–1991', number: 'DIP switch 7-position',
    fitment: 'do modyfikacji licznika 88–91 zamiast przepalanych bezpieczników; ustawienia z tabeli licznika, nie modułu 92–95',
    note: 'Wymaga pewnego lutowania elektroniki; bez wprawy oddaj licznik elektronikowi.',
    search: 'DIP switch 7 position 2.54mm through hole',
  },
  {
    id: 'modul-vssb', name: 'Moduł DRAC/VSSB (używany lub regenerowany)', number: '16202908 / 16185645 (przykłady z forum)',
    fitment: 'numery i kody (PZN, QDU) podane w wątku forum jako przykłady modułów zewnętrznych; kalibracja zależy od zworek, więc moduł z dawcy trzeba przekalibrować pod Twoje opony i most',
    note: 'Moduł 14-pinowy (1994–1995) zastąpi 7-pinowy, odwrotnie nie (Harris Tuning). Potwierdź liczbę pinów i złącza przed zakupem.',
    search: 'GM DRAC VSSB module 16202908 16185645 GMT400',
  },
  {
    id: 'czujnik-vss', name: 'Czujnik prędkości VSS', number: 'czujnik VSS wg skrzyni/reduktora',
    fitment: '2WD: na obudowie przedłużenia skrzyni; 4WD: na reduktorze. Dobieraj po roczniku, skrzyni i złączu; rezystancja sprawnego czujnika 1260–1540 Ω przy 20 °C (GM 1996 Book 2)',
    note: 'Wymiana czujnika nie zmienia kalibracji: ten sam typ daje 40 impulsów na obrót wału.',
    search: 'GMT400 vehicle speed sensor VSS 4L60E transfer case',
  },
  {
    id: 'wtyczka-vss', name: 'Wtyczka/pigtail czujnika VSS', number: 'pigtail VSS GM',
    fitment: 'dobieraj po kształcie złącza starego czujnika; skorodowane piny dają skaczący licznik i kody VSS',
    search: 'GM VSS sensor pigtail connector GMT400',
  },
  {
    id: 'licznik-88-91', name: 'Licznik 1988–1991 (dawca/repair)', number: 'cluster 1988-1991 GMT400',
    fitment: 'licznik z dawcy niesie kalibrację opon/mostu dawcy w przepalonych bezpiecznikach — bez modyfikacji DIP będzie kłamał, jeśli dawca miał inne przełożenie lub opony',
    note: 'Liczniki 1992+ mają inny układ i złącza, nie są zamienne z 88–91.',
    search: '1988 1991 GMT400 instrument cluster speedometer',
  },
  {
    id: 'modul-kalibracyjny', name: 'Zewnętrzny moduł kalibracji prędkości (aftermarket)', number: 'speedometer calibration module',
    fitment: 'alternatywa, gdy wymagane ratio wypada poza tabelą DRAC albo auto jest po swapie skrzyni/reduktora; dobieraj pod sygnał VSS GM i wyjście 4000 PPM',
    note: 'NIEPEWNE: zgodność konkretnych modułów z ABS/tempomatem GMT400 nie była weryfikowana w tej sesji — potwierdź u producenta.',
    search: 'GM speedometer calibration module VSS 4000 PPM',
  },
  {
    id: 'bezpieczniki-14', name: 'Bezpieczniki miniaturowe 1/4 A (licznik 88–91)', number: 'micro fuse 0.25A PCB',
    fitment: 'oryginalny sposób kalibracji licznika 88–91; jednorazowe — przepalony bezpiecznik trzeba wymienić, dlatego forum poleca DIP',
    search: '0.25 amp micro fuse PCB mount',
  },
];

export const DRAC_TOOLS: GuideTool[] = [
  { name: 'Lutownica z regulacją temperatury i cyna', search: 'temperature controlled soldering iron electronics', note: 'Przenoszenie zworek i lutowanie DIP; nie przegrzewaj ścieżek płytki modułu/licznika.' },
  { name: 'Odsysacz do cyny / plecionka', search: 'solder sucker desoldering braid', note: 'Czyste usunięcie zworek i bezpieczników bez odrywania padów.' },
  { name: 'Multimetr', search: 'digital multimeter automotive', note: 'Rezystancja czujnika VSS 1260–1540 Ω, zasilanie i masa modułu, ciągłość zworek.' },
  { name: 'Opaska antystatyczna ESD', search: 'anti static wrist strap ESD', note: 'Płytki licznika i modułu są wrażliwe na wyładowania; uziemiaj się przed dotknięciem płytki (forum).' },
  { name: 'Miarka/taśma i kreda lub taśma malarska', search: 'tape measure chalk marker', note: 'Pomiar obwodu toczenia opony znakiem na oponie i podłodze.' },
  { name: 'Pompa/manometr do opon', search: 'tire pressure gauge inflator', note: 'Ciśnienie zmienia średnicę toczenia; mierz i kalibruj na ciśnieniu roboczym.' },
  { name: 'Telefon z GPS / aplikacja prędkości', search: 'GPS speedometer app phone holder', note: 'Weryfikacja po zmianie: płaski odcinek, stała prędkość, pasażer notuje pary licznik/GPS.' },
  { name: 'Nasadki 7 mm i 7/32 cala, śrubokręty', search: '7mm nut driver 7/32 socket set', note: 'Schowek, PCM i moduł; tył licznika 88–91 trzyma osiem śrub 7/32" (forum).' },
];

export const DRAC_VALUES: GuideValue[] = [
  { label: 'Impulsy czujnika VSS na obrót wału', value: '40', source: 'GM 1996 Book 2, opis VSS (PDF s. 1479); Gears Magazine' },
  { label: 'Wyjście do licznika/tempomatu', value: '4000 PPM', source: 'GM 1999 tom 4, s. 8-839' },
  { label: 'Wyjście modułu do sterownika silnika', value: 'ok. 2002 PPM', source: 'GM 1996 Book 2, opis VSS (PDF s. 1479)' },
  { label: 'Wyjście do ABS (RWAL)', value: '128 000 PPM', source: 'źródła wtórne otwarte w sesji (MegaShift/DRAC, JustAnswer); niepotwierdzone w manualu GM w tej sesji' },
  { label: 'Rezystancja czujnika VSS', value: '1260–1540 Ω przy 20 °C', source: 'GM 1996 Book 2, opis VSS (PDF s. 1479)' },
  { label: 'Napięcie czujnika VSS', value: 'AC, od 0,5 V przy 100 obr/min do >100 V przy 8000 obr/min', source: 'GM 1996 Book 2, opis VSS (PDF s. 1479)' },
  { label: 'Zakres ratio tabeli modułu 1992–1995', value: '0,500–0,989 (63 kroki)', source: 'tabela Harris Tuning z wątku forum; wiersz 0,877441 pominięty jako literówka' },
  { label: 'Przykład: 235/75R15 + 3.42', value: 'PPM 95 540, R 0,7464, DIP 1011010', source: 'wątek forum kalkulatora DRAC/VSSB' },
  { label: 'Przykład: 275/60R15 + 3.42', value: 'PPM 98 563, R 0,7700, DIP 1010111', source: 'wątek forum kalkulatora DRAC/VSSB' },
  { label: 'Kody linii 40 PPR (OBD-I)', value: '024 / 072', source: 'GM 1996 Book 2, opis VSS (PDF s. 1479)' },
];

const L = {
  skrzynia: { href: '/poradniki/skrzynia-4l60e', label: 'Przewodnik: skrzynia 4L60-E' },
  naped: { href: '/poradniki/naped-4x4', label: 'Przewodnik: napęd 4x4 i reduktor' },
  zamiennosc: { href: '/poradniki/zamiennosc', label: 'Przewodnik: zamienność części' },
  gdzieKupic: { href: '/poradniki/gdzie-kupic', label: 'Przewodnik: gdzie kupić części' },
  wnetrze: { href: '/poradniki/wnetrze', label: 'Przewodnik: wnętrze i deska' },
  hamulce: { href: '/poradniki/hamulce-abs', label: 'Przewodnik: hamulce i ABS' },
  diagnoza: { href: '/diagnoza', label: 'Diagnoza objawów' },
  kalkOpon: { href: '/narzedzia/kalkulatory', label: 'Kalkulator opon' },
  rpo: { href: '/narzedzia/rpo', label: 'Dekoder kodów RPO' },
  vssDiy: { href: '/diy/wymiana-czujnika-vss', label: 'DIY: wymiana czujnika VSS' },
  p0500: { href: '/kody-obd/p0500', label: 'Kod P0500 — obwód VSS' },
};

const S_FORUM_KALK = 'Forum gmt400.com: wątek kalkulatora DRAC/VSSB 1988–1995 (przykłady 235/75R15 i 275/60R15, tolerancje opony/GPS)';
const S_FORUM_8891 = 'Forum gmt400.com: wątek kalibracji licznika 1988–1991 (bezpieczniki 1/4 A, inna tabela, zestaw GM)';
const S_FORUM_95 = 'Forum gmt400.com: wątek „1995 speedometer reading fast" (moduł pod PCM, banki zworek, DIP 6-pozycyjny)';
const S_GM96 = 'Manual GM 1996 C/K Truck Book 2, opis VSS (PDF s. 1479)';
const S_GM99 = 'Manual GM 1999 C/K Truck tom 4, s. 8-839';
const S_GEARS = 'Gears Magazine: „Taking a Bite Out of the Drac" (wzór i przykład 90 cali / 3.73 / 40)';
const S_HARRIS = 'Harris Tuning: kalibracja VSSB/DRAC (tabela kroków modułu zewnętrznego), link z wątku forum';

export const DRAC_START = 'START';

export const DRAC_NODES: Record<string, GuideNode> = {
  START: {
    id: 'START', kind: 'start',
    title: 'Prędkościomierz kłamie — od czego zacząć',
    short: 'Po zmianie opon lub mostu, po swapie, a może licznik stoi albo skacze? Wybierz objaw.',
    graphic: 'tor',
    sections: [
      { heading: 'Jak działa wskazanie prędkości', body: ['Czujnik VSS na skrzyni (2WD) albo reduktorze (4WD) daje sygnał AC proporcjonalny do obrotów wału napędowego, typowo 40 impulsów na obrót. Moduł DRAC/VSSB (albo VCM/PCM w nowszych rocznikach) przelicza go na impulsy na milę dla licznika, tempomatu, ABS i sterownika. Kalibracja zależy więc od dwóch rzeczy: obwodu toczenia opony i przełożenia tylnego mostu.'] },
      { heading: 'Trzy epoki kalibracji', bullets: ['1988–1991: kalibracja w liczniku, 7 przepalanych bezpieczników, osobna tabela ustawień.', '1992–1995: zewnętrzny moduł DRAC/VSSB ze zworkami (jeden bank 92–93, dwa banki 94–95) — tu działa kalkulator DIP z tej strony.', '1996+: kalibracja programowo w PCM/VCM (benzyna); diesel 1999 nadal ma osobny bufor VSS.'] },
    ],
    links: [L.kalkOpon, L.diagnoza, L.skrzynia],
    answers: [
      { label: 'Zawyża/zaniża po zmianie opon albo mostu', next: 'A1' },
      { label: 'Nie działa albo skacze', next: 'A2' },
      { label: 'Działa, ale błąd stały procentowo (GPS)', next: 'A3' },
      { label: 'Nie wiem, jaki mam system (rocznik)', next: 'A4' },
      { label: 'Po wymianie skrzyni/reduktora', next: 'A5' },
      { label: 'ABS/tempomat/skrzynia też źle działają', next: 'A6' },
      { label: 'Licznik z dawcy pokazuje źle', next: 'A7' },
    ],
    sources: [S_GM96, S_GM99, S_FORUM_KALK],
  },
  A1: {
    id: 'A1', kind: 'info',
    title: 'Błąd po zmianie opon lub przełożenia mostu',
    short: 'Klasyczna kalibracja: nowe koła albo most, stara kalibracja modułu.',
    graphic: 'pomiar',
    sections: [
      { heading: 'Dlaczego kłamie', body: ['Większa opona pokonuje więcej drogi na obrót koła, więc przy tej samej prędkości wał kręci się wolniej i licznik zaniża. Krótsze przełożenie mostu (np. 3.42 → 4.10) działa odwrotnie: wał kręci się szybciej, licznik zawyża. Sam rozmiar felgi nie ma znaczenia — liczy się średnica/obwód całej opony. Dobór felg i opon opisuje osobny materiał o kołach (w przygotowaniu); tu tylko kalibrujemy wskazanie.'] },
      { heading: 'Droga naprawy', steps: ['Zmierz błąd z GPS (węzeł pomiaru).', 'Ustal dokładny rozmiar opony i przełożenie mostu (RPO albo zęby).', 'Policz ustawienie kalkulatorem DIP na tej stronie.', 'Ustaw zworki/DIP albo kalibrację PCM zależnie od rocznika i zweryfikuj z GPS.'] },
    ],
    links: [L.kalkOpon, L.rpo],
    answers: [
      { label: 'Zmierz błąd z GPS', next: 'T1' },
      { label: 'Mam rozmiar opony i przełożenie — do kalkulatora', next: 'T4' },
    ],
    sources: [S_FORUM_KALK, S_GEARS],
  },
  A2: {
    id: 'A2', kind: 'info',
    title: 'Licznik nie działa albo skacze',
    short: 'To zwykle nie kalibracja, tylko czujnik, wiązka albo zasilanie modułu.',
    graphic: 'tor',
    sections: [
      { heading: 'Nie kalibruj martwego sygnału', body: ['Kalibracja przesuwa wskazanie o procenty, nie naprawia braku sygnału. Skakanie, opadanie do zera i kody VSS (OBD-I 024/072, OBD-II P0500) kierują najpierw do czujnika, jego wtyczki, wiązki i zasilania/masy modułu.'] },
    ],
    codes: ['P0500'],
    links: [L.vssDiy, L.p0500, L.skrzynia],
    answers: [
      { label: 'Test czujnika VSS', next: 'T5' },
      { label: 'Zasilanie i wyjścia modułu', next: 'T6' },
    ],
    sources: [S_GM96, S_FORUM_95],
  },
  A3: {
    id: 'A3', kind: 'info',
    title: 'Stały błąd procentowy względem GPS',
    short: 'Licznik działa płynnie, ale np. przy 100 pokazuje 110. To kalibracja albo tolerancja.',
    graphic: 'pomiar',
    sections: [
      { heading: 'Ile błędu to norma', body: ['Analogowy licznik, średnica toczenia mniejsza od napisowej o 1–3% (ciśnienie, marka, zużycie) i wygładzanie GPS telefonu potrafią razem dać 2–3 mph różnicy przy 60 mph nawet przy dobrej kalibracji. Błąd do ok. 2% zwykle zostaw; większy koryguj krokiem tabeli albo korektą GPS w kalkulatorze.'] },
    ],
    answers: [
      { label: 'Zmierz błąd porządnie z GPS', next: 'T1' },
      { label: 'Błąd mały — czy zostawić?', next: 'R8' },
    ],
    sources: [S_FORUM_KALK],
  },
  A4: {
    id: 'A4', kind: 'question',
    title: 'Który system kalibracji ma Twoje auto?',
    short: 'Rocznik rozstrzyga: licznik 88–91, moduł 92–95, PCM 96+.',
    graphic: 'modul',
    sections: [
      { heading: 'Granice roczników', bullets: ['1988–1991: brak osobnego modułu, kalibracja bezpiecznikami w liczniku.', '1992–1993: moduł zewnętrzny, jeden bank 7 zworek.', '1994–1995: moduł zewnętrzny, dwa banki po 7 zworek (drugi odwrócony).', '1996+: benzyna kalibrowana w PCM/VCM; wyjątek: diesel 1999 z osobnym buforem VSS.', 'NIEPEWNE: część źródeł podaje „niektóre 1991" z modułem zewnętrznym — rozstrzyga oględziny: moduł przy PCM za schowkiem albo jego brak.'] },
    ],
    links: [L.wnetrze, L.zamiennosc],
    answers: [
      { label: 'Ustal rocznik i sprzęt krok po kroku', next: 'T2' },
    ],
    sources: [S_FORUM_8891, S_FORUM_95, S_HARRIS, S_GM99],
  },
  A5: {
    id: 'A5', kind: 'info',
    title: 'Błąd po wymianie skrzyni lub reduktora',
    short: 'Inny pierścień czujnika albo czujnik w innym miejscu zmienia impulsy na obrót.',
    graphic: 'tor',
    sections: [
      { heading: 'Co sprawdzić', body: ['GMT400 nie ma kół zębatych prędkościomierza jak starsze auta: jest pierścień reluktancyjny i czujnik, typowo 40 impulsów na obrót wału. Skrzynia/reduktor z innego zastosowania może mieć inny pierścień albo czujnik liczący inny wał. Policz zęby pierścienia i wpisz rzeczywistą liczbę impulsów do kalkulatora zamiast zgadywać.'] },
    ],
    links: [L.skrzynia, L.naped, L.zamiennosc],
    answers: [
      { label: 'Test czujnika i pierścienia', next: 'T5' },
      { label: 'Policz ustawienie z własną liczbą impulsów', next: 'T4' },
    ],
    sources: [S_GM96, S_FORUM_95],
  },
  A6: {
    id: 'A6', kind: 'info',
    title: 'ABS, tempomat lub skrzynia też źle działają',
    short: 'Wspólny sygnał prędkości: błąd kalibracji dotyka więcej niż licznik.',
    graphic: 'tor',
    sections: [
      { heading: 'Jeden sygnał, kilku odbiorców', body: ['Moduł buforowy zasila licznik i tempomat sygnałem 4000 PPM, sterownik silnika ok. 2002 PPM, a ABS według źródeł wtórnych 128 000 PPM. Zła kalibracja przesuwa punkty zmiany biegów i zachowanie tempomatu; brak sygnału dokłada kody i wyłącza tempomat. Najpierw przywróć sygnał, potem kalibruj.'] },
    ],
    codes: ['P0500'],
    links: [L.hamulce, L.skrzynia, L.p0500],
    answers: [
      { label: 'Zasilanie i wyjścia modułu', next: 'T6' },
      { label: 'Test czujnika VSS', next: 'T5' },
    ],
    sources: [S_GM96, S_GM99],
  },
  A7: {
    id: 'A7', kind: 'info',
    title: 'Licznik z dawcy pokazuje źle',
    short: 'Licznik 88–91 niesie kalibrację dawcy; moduł 92–95 też trzeba przekalibrować.',
    graphic: 'licznik',
    sections: [
      { heading: 'Kalibracja jedzie z częścią', body: ['W liczniku 1988–1991 ustawienie jest fizycznie przepalone w bezpiecznikach pod opony i most dawcy. Jeśli dawca miał inne przełożenie, wskazanie będzie błędne mimo sprawnego licznika. Podobnie moduł DRAC/VSSB z dawcy ma zworki dawcy. Rozwiązanie: modyfikacja DIP i ustawienie pod własne auto albo powrót do oryginalnej części.'] },
    ],
    links: [L.zamiennosc, L.wnetrze],
    answers: [
      { label: 'Licznik 88–91: bezpieczniki i DIP', next: 'T8' },
      { label: 'Moduł 92–95: zworki i DIP', next: 'T9' },
    ],
    sources: [S_FORUM_8891, S_FORUM_95],
  },
  T1: {
    id: 'T1', kind: 'check',
    title: 'Pomiar błędu z GPS',
    short: 'Płaski odcinek, stała prędkość, pary licznik/GPS przy 55–65 mph albo 90–110 km/h.',
    level: 'każdy',
    graphic: 'pomiar',
    sections: [
      { heading: 'Jak mierzyć', steps: ['Ustaw ciśnienie opon na robocze i jedź na płaskim, prostym odcinku.', 'Utrzymuj stałą prędkość (tempomat pomaga), pasażer notuje pary: wskazanie licznika i prędkość GPS.', 'Powtórz przy drugiej prędkości; błąd kalibracji rośnie proporcjonalnie, błąd stały w km/h to raczej wskazówka/mechanika licznika.', 'Policz błąd procentowy: (licznik − GPS) / GPS × 100%.'] },
      { heading: 'Pułapki', bullets: ['GPS telefonu wygładza i opóźnia odczyt — nie mierz przy przyspieszaniu.', 'Analogowa wskazówka ma własną tolerancję ok. 1–2 mph przy prędkościach autostradowych.'] },
    ],
    answers: [
      { label: 'Błąd powyżej ok. 2% — zbierz dane do kalkulatora', next: 'T3' },
      { label: 'Błąd do ok. 2% — zostawić?', next: 'R8' },
      { label: 'Błąd stały w km/h, nie procentowy', next: 'R9' },
    ],
    sources: [S_FORUM_KALK],
  },
  T2: {
    id: 'T2', kind: 'check',
    title: 'Identyfikacja sprzętu kalibracji',
    short: 'Rocznik z VIN plus oględziny: moduł za schowkiem czy kalibracja w liczniku.',
    level: 'każdy',
    graphic: 'modul',
    sections: [
      { heading: 'Kroki', steps: ['Ustal rocznik modelowy z VIN, nie z daty pierwszej rejestracji.', '88–91: szukaj kalibracji w liczniku; 92–95: białego modułu przy PCM za schowkiem pasażera; 96+: kalibracja w PCM/VCM.', 'Przy module policz banki zworek: jeden bank to zwykle 92–93, dwa banki 94–95. Zapisz obecne ustawienie przed zmianą.'] },
    ],
    links: [L.wnetrze, L.zamiennosc],
    answers: [
      { label: '1988–1991: licznik', next: 'T8' },
      { label: '1992–1995: moduł zewnętrzny', next: 'T9' },
      { label: '1996+: PCM/VCM', next: 'T10' },
    ],
    sources: [S_FORUM_8891, S_FORUM_95, S_HARRIS, S_GM99],
  },
  T3: {
    id: 'T3', kind: 'check',
    title: 'Dane wejściowe: opona i przełożenie mostu',
    short: 'Rozmiar z boku opony i przełożenie z RPO albo z zębów koła talerzowego.',
    level: 'każdy',
    graphic: 'pomiar',
    sections: [
      { heading: 'Opona', body: ['Wpisz rozmiar metryczny (np. 235/75R15). Kalkulator liczy średnicę napisową; dokładniej jest zmierzyć obwód toczenia znakiem na oponie i podłodze po jednym pełnym obrocie koła przy ciśnieniu roboczym i porównać z wynikiem.'] },
      { heading: 'Przełożenie mostu', body: ['Kody RPO z naklejki w schowku: GU6 = 3.42, GT4 = 3.73, GT5/GT8 = 4.10 (lista Harris Tuning z wątku forum). RPO mówi, co fabryka włożyła — po latach most mógł być wymieniony. Przy wątpliwości policz zęby: przełożenie = zęby koła talerzowego / zęby wałka atakującego (np. 41/12 = 3.42). Rozpoznanie mostu i blokady G80 to osobny materiał (w przygotowaniu); tu potrzebna jest tylko liczba.'] },
    ],
    links: [L.rpo, L.kalkOpon],
    answers: [
      { label: 'Mam dane — kalkulator i wzór', next: 'T4' },
      { label: 'Nie ufam RPO — sprawdź przełożenie fizycznie', next: 'T11' },
    ],
    sources: [S_HARRIS, S_GEARS, S_FORUM_95],
  },
  T4: {
    id: 'T4', kind: 'check',
    title: 'Kalkulator DIP i wzór kalibracji',
    short: 'PPM = przełożenie × 63 360 / (π × średnica opony) × impulsy; R = PPM / 128 000.',
    level: 'każdy',
    graphic: 'modul',
    sections: [
      { heading: 'Wzór własnymi słowami', steps: ['Obwód opony = π × średnica (cale).', 'Obroty koła na milę = 63 360 / obwód.', 'Obroty wału na milę = obroty koła × przełożenie mostu.', 'PPM wejściowe = obroty wału × impulsy czujnika na obrót (typowo 40).', 'R (input ratio) = PPM / 128 000; wybierz najbliższy krok tabeli modułu — to ustawienie DIP.'] },
      { heading: 'Przykłady zweryfikowane', body: ['235/75R15 + 3.42: PPM 95 540, R 0,7464, najbliższy krok 0,747559, DIP 1011010. 275/60R15 + 3.42: PPM 98 563, R 0,7700, krok 0,773438, DIP 1010111. Oba przykłady z wątku forum kalkulatora; kalkulator na tej stronie odtwarza je co do bitu.'] },
    ],
    answers: [
      { label: 'Moduł 92–95: ustaw zworki/DIP', next: 'T9' },
      { label: 'Licznik 88–91: inna tabela', next: 'T8' },
      { label: '1996+: kalibracja PCM', next: 'T10' },
    ],
    sources: [S_FORUM_KALK, S_GEARS, S_HARRIS],
  },
  T5: {
    id: 'T5', kind: 'check',
    title: 'Test czujnika VSS',
    short: 'Rezystancja 1260–1540 Ω, sygnał AC rosnący z obrotami, czysta wtyczka.',
    level: 'z narzędziami',
    graphic: 'tor',
    sections: [
      { heading: 'Pomiary z manuala 1996', steps: ['Odepnij wtyczkę czujnika i zmierz rezystancję: 1260–1540 Ω przy 20 °C (GM 1996 Book 2).', 'Sprawdź piny i wiązkę pod kątem korozji, przetarć i oleju we wtyczce.', 'Sygnał czujnika to AC o częstotliwości proporcjonalnej do obrotów wału; napięcie rośnie od ok. 0,5 V przy 100 obr/min. Mierz ostrożnie, auto na podnośniku zabezpieczone albo podczas jazdy z pasażerem.'] },
      { heading: 'Interpretacja', body: ['Rezystancja poza zakresem albo brak sygnału AC przy obracającym się wale = czujnik lub pierścień. Dobry sygnał na czujniku i martwy licznik kierują do modułu i jego zasilania.'] },
    ],
    links: [L.vssDiy, L.p0500],
    answers: [
      { label: 'Czujnik zły — wymiana', next: 'R4' },
      { label: 'Czujnik dobry — zasilanie/wyjścia modułu', next: 'T6' },
    ],
    sources: [S_GM96],
  },
  T6: {
    id: 'T6', kind: 'check',
    title: 'Zasilanie, masa i wyjścia modułu',
    short: 'Moduł bez zasilania albo masy nie wyśle 4000 PPM do licznika.',
    level: 'z narzędziami',
    graphic: 'modul',
    sections: [
      { heading: 'Kolejność', steps: ['Sprawdź bezpieczniki i zasilanie po zapłonie oraz masę modułu/PCM według schematu rocznika.', 'Obejrzyj złącza modułu: wycofane piny, korozja, ślady zalania za schowkiem.', 'Potwierdź sygnał wejściowy z czujnika i wyjście 4000 PPM do licznika/tempomatu (oscyloskop albo tester częstotliwości).'] },
      { heading: 'Uwaga o pinach', body: ['NIEPEWNE: numeracja pinów modułu różni się między rocznikami i wersjami — nie podajemy pinoutu z pamięci. Użyj schematu dla swojego rocznika; zgadywanie pinów potrafi uszkodzić moduł lub PCM.'] },
    ],
    links: [L.diagnoza, L.zamiennosc],
    answers: [
      { label: 'Brak zasilania/masy — naprawa wiązki', next: 'R5' },
      { label: 'Zasilanie jest, wyjścia brak — moduł', next: 'R6' },
    ],
    sources: [S_GM96, S_GM99, S_FORUM_95],
  },
  T7: {
    id: 'T7', kind: 'check',
    title: 'Weryfikacja po zmianie ustawienia',
    short: 'GPS na płaskim odcinku; w razie potrzeby jeden krok tabeli w górę lub w dół.',
    level: 'każdy',
    graphic: 'pomiar',
    sections: [
      { heading: 'Jak domknąć kalibrację', steps: ['Powtórz pomiar GPS jak w węźle pomiaru błędu.', 'Jeśli licznik nadal zawyża, wybierz krok tabeli o niższym ratio; jeśli zaniża — o wyższym. Jeden krok to ok. 0,8–1,2% wskazania.', 'Zapisz ustawienie końcowe, rozmiar opon i przełożenie na module/liczniku — następny właściciel Ci podziękuje.'] },
    ],
    answers: [
      { label: 'Wskazanie zgodne z GPS — finał', next: 'R1' },
      { label: 'Nadal błąd — korekta o krok/GPS', next: 'R7' },
    ],
    sources: [S_FORUM_KALK, S_FORUM_95],
  },
  T8: {
    id: 'T8', kind: 'check',
    title: 'Licznik 1988–1991: bezpieczniki i modyfikacja DIP',
    short: '7 bezpieczników 1/4 A w liczniku; tabela inna niż modułu 92–95.',
    level: 'warsztat',
    graphic: 'licznik',
    sections: [
      { heading: 'Jak to działa', body: ['Fabryka kalibrowała licznik, przepalając wybrane z 7 miniaturowych bezpieczników 1/4 A na płytce. Późniejszy zestaw GM pozwalał przepalić wszystkie i włożyć klips programujący z łamanymi pinami według tabeli rozmiarów opon i przełożeń; zestawy są dziś rzadkie. Forum opisuje wlutowanie przełącznika DIP w miejsce bezpieczników.'] },
      { heading: 'Krytyczna uwaga o tabeli', body: ['Ustawienia licznika 88–91 NIE są tą samą tabelą co moduł 92–95 — kalkulator DIP z tej strony celowo nie podaje bitów dla licznika. Użyj tabeli GM dla licznika (rozmiar opony + przełożenie; pin do usunięcia = OFF) albo dobierz najbliższy obwodem rozmiar z tabeli. NIEPEWNE: pełnej tabeli licznika nie udało się zweryfikować w otwartych źródłach tej sesji.'] },
      { heading: 'Praca przy liczniku', steps: ['Odłącz akumulator, zdejmij licznik uważając na linkę wskaźnika biegów przy kolumnie.', 'Uziemiaj się przeciw ESD przed dotknięciem płytki.', 'Zmierz ciągłość bezpieczników i zaznacz obecne ustawienie na płytce przed wylutowaniem.'] },
    ],
    partIds: ['dip-7', 'bezpieczniki-14', 'licznik-88-91'],
    toolNames: ['Lutownica z regulacją temperatury i cyna', 'Odsysacz do cyny / plecionka', 'Opaska antystatyczna ESD'],
    links: [L.wnetrze],
    answers: [
      { label: 'Mam tabelę licznika i lutuję DIP — finał', next: 'R2' },
      { label: 'Brak tabeli/wprawy — elektronik', next: 'R9' },
    ],
    sources: [S_FORUM_8891],
  },
  T9: {
    id: 'T9', kind: 'check',
    title: 'Moduł 1992–1995: zworki albo przełącznik DIP',
    short: 'Jeden bank 92–93, dwa odwrócone banki 94–95; 1 = zworka/ON, 0 = brak/OFF.',
    level: 'z narzędziami',
    graphic: 'modul',
    sections: [
      { heading: 'Ustawianie', steps: ['Znajdź moduł przy PCM za schowkiem pasażera i zapisz obecne ustawienie zworek.', 'Policz ustawienie kalkulatorem DIP na tej stronie (bit 1 jest zawsze 1).', 'Przenieś zworki lutownicą albo wlutuj przełącznik DIP: 6-pozycyjny wystarcza, bo pierwsza pozycja się nie zmienia; przy dwóch bankach dwa przełączniki 6-pozycyjne mieszczą się łatwiej.', 'Drugi bank 1994–1995 ustaw odwrotnie do pierwszego (ON↔OFF) — kalkulator podaje oba banki.'] },
      { heading: 'Konwencja bitów', body: ['1 = zworka założona / DIP ON, 0 = brak zworki / OFF, pozycje 1–7. Część artykułów podaje bity w konwencji odwrotnej (drugiego banku) — jeśli po zmianie błąd urósł zamiast zniknąć, najpierw sprawdź konwencję i numerację pozycji na płytce, a nie wzór.'] },
    ],
    partIds: ['dip-6', 'modul-vssb'],
    toolNames: ['Lutownica z regulacją temperatury i cyna', 'Odsysacz do cyny / plecionka', 'Opaska antystatyczna ESD'],
    links: [L.wnetrze],
    answers: [
      { label: 'Ustawione — weryfikacja GPS', next: 'T7' },
      { label: 'Bezpieczeństwo lutowania płytki', next: 'T12' },
    ],
    sources: [S_FORUM_95, S_HARRIS, S_GEARS],
  },
  T10: {
    id: 'T10', kind: 'check',
    title: '1996+: kalibracja w PCM/VCM',
    short: 'Bez zworek: rozmiar opon i przełożenie zmienia się programowo w kalibracji.',
    level: 'warsztat',
    graphic: 'tor',
    sections: [
      { heading: 'Jak to działa w nowszych rocznikach', body: ['W benzynowych 1996+ VCM/PCM sam przelicza sygnał VSS i wysyła 4000 PPM do licznika/tempomatu (GM 1999 tom 4, s. 8-839). Zmiana opon/mostu wymaga zmiany kalibracji (narzędzie tuningowe albo warsztat z odpowiednim oprogramowaniem), a kalkulator na tej stronie podaje PPM wejściowe, które kalibracja musi uwzględnić. Diesel 1999 zachował osobny bufor VSS dający 4000 PPM do PCM i licznika — jego kalibracja to osobna sprawa, NIEPEWNE w tej sesji.'] },
      { heading: 'Zanim zapłacisz za kalibrację', bullets: ['Potwierdź przełożenie mostu fizycznie, nie tylko z RPO.', 'Podaj warsztatowi dokładny rozmiar opon i zmierzony błąd GPS.', 'Po zmianie zweryfikuj wskazanie i punkty zmiany biegów.'] },
    ],
    links: [L.skrzynia, L.diagnoza],
    answers: [
      { label: 'Kalibracja PCM wykonana — finał', next: 'R3' },
      { label: 'Nie mam narzędzia — warsztat', next: 'R9' },
    ],
    sources: [S_GM99, S_FORUM_KALK],
  },
  T11: {
    id: 'T11', kind: 'check',
    title: 'Fizyczne sprawdzenie przełożenia mostu',
    short: 'Zęby koła talerzowego i wałka albo obrót wału na obrót kół.',
    level: 'z narzędziami',
    graphic: 'pomiar',
    sections: [
      { heading: 'Metody', steps: ['Najpewniej: zdejmij pokrywę mostu, policz zęby koła talerzowego i wałka atakującego, podziel (np. 41/12 = 3.42, 41/11 = 3.73, 41/10 = 4.10).', 'Bez otwierania: zaznacz wał i koło, obróć oba tylne koła o jeden pełny obrót i policz obroty wału; przy otwartym dyferencjale uważaj na obrót jednego koła — wynik potrafi wyjść połowiczny.'] },
      { heading: 'Dlaczego warto', body: ['Forum zna przypadki mostu wymienionego na 4.10 przy RPO 3.73 — kalibracja z samego RPO nigdy by się nie zgadzała.'] },
    ],
    links: [L.rpo],
    answers: [
      { label: 'Mam prawdziwe przełożenie — kalkulator', next: 'T4' },
    ],
    sources: [S_HARRIS, S_FORUM_95],
  },
  T12: {
    id: 'T12', kind: 'check',
    title: 'Bezpieczeństwo pracy przy płytce',
    short: 'ESD, temperatura lutownicy i zapis starego ustawienia przed zmianą.',
    level: 'z narzędziami',
    graphic: 'modul',
    sections: [
      { heading: 'Zasady', bullets: ['Odłącz akumulator przed wyjęciem modułu/licznika.', 'Uziemiaj się opaską ESD; płytki są wrażliwe na wyładowania, zwłaszcza w suchym powietrzu.', 'Lutuj krótko i czysto: mostki cyny między sąsiednimi polami potrafią unieruchomić moduł.', 'Sfotografuj i zapisz stare ustawienie — to Twoja droga powrotu.', 'Bez wprawy w lutowaniu elektroniki oddaj płytkę elektronikowi; koszt błędu to licznik albo moduł.'] },
    ],
    toolNames: ['Opaska antystatyczna ESD', 'Lutownica z regulacją temperatury i cyna'],
    answers: [
      { label: 'Rozumiem — ustawiam moduł', next: 'T9' },
      { label: 'Wolę warsztat/elektronika', next: 'R9' },
    ],
    sources: [S_FORUM_8891, S_GEARS],
  },
  R1: {
    id: 'R1', kind: 'solution',
    title: 'Finał: moduł DRAC/VSSB skalibrowany i zweryfikowany',
    short: 'Ustawienie DIP zgodne z kalkulatorem, wskazanie potwierdzone GPS.',
    graphic: 'modul',
    sections: [
      { heading: 'Domknięcie', steps: ['Zapisz ustawienie, rozmiar opon i przełożenie na obudowie modułu.', 'Sprawdź tempomat i punkty zmiany biegów podczas jazdy próbnej.', 'Przy kolejnej zmianie opon/mostu przelicz ustawienie od nowa — DIP czyni to minutową robotą.'] },
    ],
    partIds: ['dip-6'],
    links: [L.kalkOpon, L.skrzynia],
    answers: [],
    sources: [S_FORUM_KALK, S_FORUM_95],
  },
  R2: {
    id: 'R2', kind: 'solution',
    title: 'Finał: licznik 1988–1991 z DIP według tabeli licznika',
    short: 'Bezpieczniki zastąpione DIP, ustawienie z tabeli GM licznika, weryfikacja GPS.',
    graphic: 'licznik',
    sections: [
      { heading: 'Domknięcie', steps: ['Zweryfikuj wskazanie z GPS na płaskim odcinku.', 'Zapisz ustawienie i dane opon/mostu wewnątrz licznika.', 'Pamiętaj: tabela licznika nie jest tabelą modułu 92–95 przy kolejnych zmianach.'] },
    ],
    partIds: ['dip-7'],
    links: [L.wnetrze, L.kalkOpon],
    answers: [],
    sources: [S_FORUM_8891],
  },
  R3: {
    id: 'R3', kind: 'solution',
    title: 'Finał: kalibracja PCM 1996+ zmieniona',
    short: 'Rozmiar opon i przełożenie wpisane w kalibrację, wskazanie zweryfikowane.',
    graphic: 'tor',
    sections: [
      { heading: 'Domknięcie', steps: ['Zweryfikuj licznik z GPS i obserwuj punkty zmiany biegów.', 'Zachowaj kopię oryginalnej kalibracji u warsztatu/tunera.', 'Przy kolejnej zmianie kół/mostu kalibrację trzeba powtórzyć programowo.'] },
    ],
    links: [L.skrzynia, L.diagnoza],
    answers: [],
    sources: [S_GM99],
  },
  R4: {
    id: 'R4', kind: 'solution',
    title: 'Finał: czujnik VSS wymieniony',
    short: 'Nowy czujnik o rezystancji w normie, sygnał wraca, kody skasowane.',
    graphic: 'tor',
    sections: [
      { heading: 'Domknięcie', steps: ['Wymień czujnik z nowym o-ringiem, wtyczkę oczyść i zabezpiecz.', 'Skasuj kody VSS i zrób jazdę próbną: licznik płynny, tempomat trzyma, skrzynia zmienia biegi normalnie.', 'Kalibracja się nie zmienia, jeśli nowy czujnik daje te same 40 impulsów na obrót.'] },
    ],
    partIds: ['czujnik-vss', 'wtyczka-vss'],
    links: [L.vssDiy, L.p0500],
    answers: [],
    sources: [S_GM96],
  },
  R5: {
    id: 'R5', kind: 'solution',
    title: 'Finał: zasilanie/masa/wiązka naprawione',
    short: 'Moduł dostaje zasilanie i masę, wyjście 4000 PPM wraca do licznika.',
    graphic: 'tor',
    sections: [
      { heading: 'Domknięcie', steps: ['Napraw przerwę/korozję, zabezpiecz wiązkę przed przetarciem i wilgocią za schowkiem.', 'Potwierdź wyjście do licznika i skasuj kody.', 'Dopiero teraz oceniaj kalibrację pomiarem GPS.'] },
    ],
    partIds: ['wtyczka-vss'],
    links: [L.diagnoza, L.hamulce],
    answers: [],
    sources: [S_GM96, S_GM99],
  },
  R6: {
    id: 'R6', kind: 'solution',
    title: 'Finał: moduł DRAC/VSSB wymieniony i przekalibrowany',
    short: 'Moduł z dawcy albo regenerowany, zworki ustawione pod Twoje auto.',
    graphic: 'modul',
    sections: [
      { heading: 'Domknięcie', steps: ['Potwierdź zgodność pinów: 14-pinowy zastąpi 7-pinowy, odwrotnie nie.', 'Ustaw zworki/DIP kalkulatorem pod własne opony i most — ustawienie dawcy jest bez znaczenia.', 'Zweryfikuj licznik, tempomat i ABS podczas jazdy próbnej.'] },
    ],
    partIds: ['modul-vssb', 'dip-6'],
    links: [L.zamiennosc, L.gdzieKupic],
    answers: [],
    sources: [S_HARRIS, S_FORUM_95],
  },
  R7: {
    id: 'R7', kind: 'solution',
    title: 'Finał: korekta o jeden krok albo korektą GPS',
    short: 'Średnica toczenia różni się od napisowej — domknij kalibrację pomiarem.',
    graphic: 'pomiar',
    sections: [
      { heading: 'Jak korygować', steps: ['Wpisz do kalkulatora parę prędkości licznik/GPS — dobierze krok do zmierzonego błędu.', 'Albo przesuń ustawienie o jeden krok tabeli: niższe ratio, gdy licznik zawyża; wyższe, gdy zaniża.', 'Powtórz pomiar GPS; celuj w błąd do ok. 1%, więcej nie da analogowa wskazówka.'] },
    ],
    links: [L.kalkOpon],
    answers: [],
    sources: [S_FORUM_KALK],
  },
  R8: {
    id: 'R8', kind: 'solution',
    title: 'Finał: błąd w tolerancji — zostawić',
    short: 'Do ok. 2% to suma tolerancji licznika, opony i GPS, nie usterka.',
    graphic: 'pomiar',
    sections: [
      { heading: 'Uzasadnienie', body: ['Forum i praktyka: analogowy licznik ±1–2 mph przy prędkościach autostradowych, średnica toczenia 1–3% mniejsza od napisowej i wygładzanie GPS. Gonienie zera krokami tabeli potrafi pogorszyć wskazanie po zmianie ciśnienia lub zużyciu opon. Wróć do tematu, gdy błąd urośnie albo zmienisz koła/most.'] },
    ],
    links: [L.kalkOpon, L.diagnoza],
    answers: [],
    sources: [S_FORUM_KALK],
  },
  R9: {
    id: 'R9', kind: 'solution',
    title: 'Finał: warsztat/elektronik z danymi z tego przewodnika',
    short: 'Brak tabeli licznika, wprawy w lutowaniu albo narzędzia do PCM — oddaj z danymi.',
    graphic: 'licznik',
    sections: [
      { heading: 'Co przekazać warsztatowi', bullets: ['Rocznik, rozmiar opon, przełożenie mostu (fizycznie potwierdzone), zmierzony błąd GPS.', 'Wynik kalkulatora: PPM, ratio i ustawienie DIP dla modułu 92–95.', 'Stare ustawienie zworek/bezpieczników sfotografowane przed demontażem.', 'Prośbę o zapis ustawienia końcowego na module/liczniku.'] },
    ],
    partIds: ['modul-kalibracyjny'],
    links: [L.gdzieKupic, L.zamiennosc],
    answers: [],
    sources: [S_FORUM_8891, S_GM99],
  },
};
