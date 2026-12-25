import type { GuideGraphic, GuideNode, GuidePart, GuideTool, GuideValue } from './guide-tree';

/**
 * Przewodnik Skrzynia 4L60-E — drzewko decyzyjne dla GMT400
 * (głównie 1500 z silnikami 4.3 L35 / 5.0 L30 / 5.7 L31, RPO M30).
 * Treść własnymi słowami; przy wartościach dokument i strona manuala
 * GM 1999 tom 3, rozdział Automatic Transmission - 4L60-E
 * (s. 7-24–7-228) oraz 4L80-E (s. 7-229–7-243). Ceny świadomie nie są
 * pokazywane. ASIN-ów nie podano — wszystkie linki afiliacyjne prowadzą
 * do wyszukiwania Amazon po numerze części; numery z katalogu serwisu
 * strony oznaczono fitmentem, resztę „zweryfikuj po VIN”.
 */

export const SKRZYNIA_GRAPHICS: Record<string, GuideGraphic> = {
  przekroj: {
    id: 'przekroj',
    src: '/skrzynia-illustrations/skrzynia-przekroj.svg',
    alt: 'Ilustracja techniczna przekroju skrzyni 4L60-E: konwerter momentu, pompa i sprzęgła, płyta sterująca z solenoidami nad miską olejową, pakiety sprzęgieł, wał wyjściowy i przewody do chłodnicy ATF',
    plate: '4L60-E — PRZEKRÓJ',
    view: 'Widok ogólny',
    caption: 'Konwerter przekazuje moment przez płyn, pompa buduje ciśnienie liniowe, a płyta sterująca z solenoidami kieruje je do sprzęgieł i taśmy 2-4. Przełożenia: 3,059 / 1,625 / 1,000 / 0,696, wsteczny 2,294 (tom 3, s. 7-32).',
    legend: ['Konwerter momentu (TCC)', 'Pompa i sprzęgło forward', 'Płyta sterująca i solenoidy', 'Pakiety sprzęgieł 3-4 i taśma 2-4'],
  },
  solenoidy: {
    id: 'solenoidy',
    src: '/skrzynia-illustrations/solenoidy-plyta.svg',
    alt: 'Ilustracja techniczna płyty sterującej 4L60-E z solenoidami A 1-2, B 2-3, ciśnienia PC, TCC, TCC PWM i 3-2 oraz złączem elektrycznym skrzyni',
    plate: 'SOLENOIDY — PŁYTA',
    view: 'Diagnostyka',
    caption: 'Dwa solenoidy zmiany biegów (A i B) w czterech kombinacjach dają cztery biegi; PC reguluje ciśnienie, TCC i TCC PWM blokadę konwertera, a 3-2 poprawia redukcję 3-2. Rezystancje przy 20 °C: A/B 19–24 Ω, PC 3–5 Ω, TCC PWM 10–11 Ω (tom 3, s. 7-35).',
    legend: ['Solenoidy zmiany A (1-2) i B (2-3)', 'Solenoid ciśnienia PC (EPC)', 'TCC, TCC PWM i 3-2', 'Złącze elektryczne skrzyni'],
  },
  cisnienie: {
    id: 'cisnienie',
    src: '/skrzynia-illustrations/test-cisnienia.svg',
    alt: 'Ilustracja techniczna testu ciśnienia liniowego 4L60-E: manometr ATF podłączony do króćca line tap, wykres spadku ciśnienia wraz ze wzrostem prądu solenoidu PC',
    plate: 'TEST CIŚNIENIA',
    view: 'Diagnostyka',
    caption: 'Ciśnienie liniowe zależy od prądu solenoidu PC: 0 A to maksimum, 1,1 A to minimum. Zakresy orientacyjne manuala: D/P/N 55–189 psi, R 64–324 psi; tabela szczegółowa przy 1500 obr./min i 66 °C (tom 3, s. 7-34, 7-122).',
    legend: ['Manometr ATF do 300 psi', 'Króciec pomiarowy (line tap)', 'Ciśnienie kontra prąd PC', 'Skrzynia 4L60-E'],
  },
  miska: {
    id: 'miska',
    src: '/skrzynia-illustrations/miska-filtr.svg',
    alt: 'Ilustracja techniczna wymiany płynu i filtra 4L60-E: opuszczona miska olejowa z magnesem, filtr ATF pod płytą sterującą, śruby miski',
    plate: 'MISKA I FILTR ATF',
    view: 'Serwis',
    caption: 'Przy zdjęciu miski schodzi ok. 4,7 l z ok. 10,6 l całości; reszta zostaje głównie w konwerterze. Śruby miski 11 N·m, korek spustowy 18 N·m, magnes wraca do miski (tom 3, s. 7-25, 7-32, 7-153–7-154).',
    legend: ['Filtr ATF z uszczelką szyjki', 'Magnes w misce — świadek zużycia', 'Miska i jej uszczelka', 'Obudowa i płyta sterująca'],
  },
};

export const SKRZYNIA_PARTS: GuidePart[] = [
  {
    id: 'filtr-tf289', name: 'Zestaw filtra ATF ACDelco (płytka miska)', number: 'ACDelco TF289',
    fitment: '4L60-E 1993–1999, płytka miska, wg katalogu części strony — zweryfikuj głębokość miski i VIN',
    note: 'Przy zdjęciu miski schodzi ok. 4,7 l (tom 3, s. 7-32). Wymień też uszczelkę szyjki filtra; stara potrafi zostać w obudowie (s. 7-153).',
    asin: 'B000C9QX50', search: 'ACDelco TF289 4L60E transmission filter kit',
  },
  {
    id: 'uszczelka-miski-tos18663', name: 'Uszczelka miski olejowej Fel-Pro', number: 'Fel-Pro TOS18663',
    fitment: '4L60 / 4L60-E wg katalogu części strony — zweryfikuj po VIN',
    note: 'Manual dopuszcza ponowne użycie uszczelki miski po oględzinach (tom 3, s. 7-153), ale przy wycieku lub zgnieceniu wymień. Śruby miski 11 N·m (s. 7-25).',
    search: 'Fel-Pro TOS18663 4L60E pan gasket',
  },
  {
    id: 'solenoid-ab-24230298', name: 'Solenoid zmiany biegów A/B ACDelco (GM 24230298)', number: 'ACDelco 24230298',
    fitment: '4L60-E 1993+ wg katalogu części strony; dwa identyczne w skrzyni (1-2 i 2-3) — zweryfikuj po VIN',
    note: 'To NIE jest solenoid ciśnienia PC. Rezystancja 19–24 Ω przy 20 °C, prąd maks. 0,75 A (tom 3, s. 7-35, 7-194).',
    asin: 'B0013FZSUS', search: '24230298 4L60E shift solenoid A B',
  },
  {
    id: 'vss-24203876', name: 'Czujnik prędkości ACDelco (GM 24203876)', number: 'ACDelco 24203876',
    fitment: '4L60-E / 4L80-E wg katalogu części strony — zweryfikuj po VIN i napędzie 2WD/4WD',
    note: 'Brak sygnału VSS (P0502/P0503) psuje punkty zmian i blokadę TCC. Śruba czujnika 11 N·m (tom 3, s. 7-25).',
    asin: 'B009YKAWCI', search: '24203876 transmission speed sensor GM',
  },
  {
    id: 'uszczelka-konwertera-24202535', name: 'Uszczelka konwertera / przednia uszczelka pompy (GM 24202535)', number: 'ACDelco 24202535',
    fitment: 'C/K 1500 1988–1999 z 700R4/4L60/4L60-E wg katalogu części strony — zweryfikuj po VIN',
    note: 'Wyciek z przodu skrzyni (dzwon) to zwykle ta uszczelka albo szyjka konwertera — skrzynia i tak idzie w dół, więc diagnoza przed demontażem.',
    search: '24202535 torque converter seal 4L60E',
  },
  {
    id: 'plyn-dexron', name: 'Płyn ATF DEXRON-III (specyfikacja manuala 1999)', number: 'DEXRON-III ATF',
    fitment: '4L60-E i 4L80-E wg manuala GM 1999 (tom 3, s. 7-32, 7-242)',
    note: 'Manual 1999 podaje DEXRON-III. Nowszej specyfikacji nie zweryfikowano w lokalnych manualach — przed zakupem sprawdź kartę producenta płynu i zgodność wsteczną, nie mieszaj na ślepo (węzeł D2).',
    search: 'DEXRON III automatic transmission fluid',
  },
  {
    id: 'solenoid-pc', name: 'Solenoid ciśnienia PC (EPC)', number: 'solenoid PC 4L60-E wg rocznika',
    fitment: 'dobierz po roczniku i VIN — wczesne i późne wykonania różnią się złączem',
    note: 'Rezystancja 3–5 Ω przy 20 °C (tom 3, s. 7-35). Brak zasilania PC = maksymalne ciśnienie i twarde zmiany (s. 7-195). Kod obwodu P0748.',
    search: '4L60E pressure control solenoid EPC',
  },
  {
    id: 'solenoidy-tcc', name: 'Solenoid TCC i solenoid TCC PWM', number: 'solenoidy TCC / TCC PWM wg rocznika',
    fitment: 'dobierz po roczniku i VIN — to dwa różne solenoidy',
    note: 'TCC 21–26 Ω, TCC PWM 10–11 Ω przy 20 °C (tom 3, s. 7-35). Kody obwodów: P0740 (TCC) i P1860 (TCC PWM).',
    search: '4L60E TCC solenoid PWM solenoid kit',
  },
  {
    id: 'konwerter', name: 'Konwerter momentu (245 lub 298 mm)', number: 'konwerter 4L60-E wg silnika',
    fitment: 'dobierz po silniku, średnicy i stall — zweryfikuj po VIN; pojemność układu zależy od konwertera (tom 3, s. 7-32)',
    note: 'Śruby konwertera do koła zamachowego 60 N·m (tom 3, s. 7-25). Przy remoncie skrzyni konwerter zwykle wymienia się razem — decyzja w węźle R7.',
    search: '4L60E torque converter 5.7 Vortec',
  },
  {
    id: 'chlodnica-atf', name: 'Chłodnica oleju skrzyni / przewody chłodnicy', number: 'chłodnica ATF wg wersji',
    fitment: 'dobierz po wersji (chłodnica w zbiorniku chłodnicy silnika i/lub dodatkowa) — zweryfikuj po VIN',
    note: 'Różowy, nieprzezroczysty płyn to manualowy objaw płynu chłodniczego w ATF i wskazanie wymiany chłodnicy (tom 3, s. 7-121). Złączki przewodów 35–41 N·m (s. 7-24).',
    search: 'transmission oil cooler GMT400 Suburban',
  },
];

export const SKRZYNIA_TOOLS: GuideTool[] = [
  { name: 'Skaner OBD-II z danymi skrzyni na żywo', search: 'OBD2 scanner transmission live data TCC slip', note: 'Potrzebne: commanded gear, TCC slip speed, TFT, prąd PC, TPS, VSS (tom 3, s. 7-25–7-31, 7-122–7-124). Sam czytnik kodów to za mało.' },
  { name: 'Manometr ciśnienia ATF 0–300 psi z przyłączem', search: 'transmission line pressure gauge kit 300 psi', note: 'Test ciśnienia liniowego na króćcu line tap; zakresy D/P/N 55–189 psi, R 64–324 psi (tom 3, s. 7-122).' },
  { name: 'Multimetr cyfrowy', search: 'digital multimeter automotive', note: 'Rezystancje solenoidów przy złączu skrzyni i zasilanie/masa (tom 3, s. 7-35).' },
  { name: 'Klucz dynamometryczny ok. 10–60 N·m', search: 'torque wrench 10-60 Nm', note: 'Miska i płyta 11 N·m, korek 18 N·m, konwerter 60 N·m (tom 3, s. 7-25).' },
  { name: 'Długi lejek do ATF', search: 'long funnel transmission fluid', note: 'Uzupełnianie przez rurkę bagnetu małymi porcjami, kontrola na gorąco (tom 3, s. 7-121–7-122).' },
  { name: 'Wanna spustowa i mata olejowa', search: 'oil drain pan large', note: 'Miska 4L60-E nie ma wygodnego spustu w każdej wersji — płyn schodzi obrzeżem miski.' },
  { name: 'Podnośnik skrzyni / kobyłki i lewarek', search: 'transmission jack adapter', note: 'Skrzynia z konwerterem waży ok. 72–81 kg na mokro (tom 3, s. 7-32) — nie zdejmuj jej na rękach.' },
  { name: 'Termometr IR (pirometr)', search: 'infrared thermometer gun automotive', note: 'Temperatura miski i przewodów chłodnicy jako kontrola odczytu TFT ze skanera.' },
];

const GM99_3 = 'Manual serwisowy GM 1999 C/K Truck, tom 3 (GMT/99-CK-3)';

export const SKRZYNIA_VALUES: GuideValue[] = [
  { label: 'Przełożenia 4L60-E', value: '1: 3,059 · 2: 1,625 · 3: 1,000 · 4: 0,696 · R: 2,294', source: 'GM 1999 tom 3, s. 7-32' },
  { label: 'Płyn i pojemności 4L60-E', value: 'DEXRON-III; miska ok. 4,7 l, całość po remoncie ok. 10,6 l', source: 'GM 1999 tom 3, s. 7-32' },
  { label: 'Kontrola poziomu ATF', value: 'płyn 82–93 °C, dźwignia przez wszystkie zakresy po ok. 3 s, koniec P, odczyt w gorącym polu kratkowanym (niższa strona bagnetu)', source: 'GM 1999 tom 3, s. 7-121–7-122' },
  { label: 'Ciśnienie liniowe (zakresy)', value: 'D/P/N 55–189 psi, R 64–324 psi; tabela przy 1500 obr./min i 66 °C', source: 'GM 1999 tom 3, s. 7-122, 7-34' },
  { label: 'Ciśnienie a prąd PC (5.0/5.7)', value: '0,0 A: 198–227 psi · 0,5 A: 154–193 psi · 1,0 A: 53–85 psi · 1,1 A: 53–68 psi', source: 'GM 1999 tom 3, s. 7-34' },
  { label: 'Rezystancje solenoidów przy 20 °C', value: 'A/B 19–24 Ω · TCC 21–26 Ω · TCC PWM 10–11 Ω · 3-2 20–24 Ω · PC 3–5 Ω; do masy >250 kΩ', source: 'GM 1999 tom 3, s. 7-35' },
  { label: 'Stany solenoidów A/B', value: '1: ON/ON · 2: OFF/ON · 3: OFF/OFF · 4: ON/OFF; brak zasilania obu = tylko 3. bieg', source: 'GM 1999 tom 3, s. 7-33, 7-194' },
  { label: 'P1870 — warunki zapisu', value: 'TCC załączone, poślizg TCC 130–800 obr./min przez 7 s, trzy cykle TCC; zdrowy poślizg −20 do +50 obr./min', source: 'GM 1999 tom 3, s. 7-113–7-114' },
  { label: 'P1870 — reakcja komputera', value: 'blokada TCC wyłączona, maksymalne ciśnienie, adaptacje zamrożone, w trybie gorącym bez 4. biegu', source: 'GM 1999 tom 3, s. 7-114' },
  { label: 'TCC (ECCC) — załączenie', value: 'typowo 49–52 km/h na 3. i 65–73 km/h na 4. biegu; celowy poślizg ok. 20 obr./min, spadek poślizgu poniżej 100 obr./min przy załączeniu', source: 'GM 1999 tom 3, s. 7-124' },
  { label: 'Momenty: miska / płyta / korek', value: 'śruby miski 11 N·m · śruby płyty sterującej 11 N·m · korek spustowy miski 18 N·m', source: 'GM 1999 tom 3, s. 7-25' },
  { label: 'Momenty: konwerter / czujnik / złączki', value: 'konwerter do koła 60 N·m · czujnik prędkości 11 N·m · złączki chłodnicy 35–41 N·m', source: 'GM 1999 tom 3, s. 7-25, 7-24' },
  { label: 'Masa skrzyni na mokro', value: 'ok. 72,4 kg (konwerter 245 mm) do 80,5 kg (298 mm)', source: 'GM 1999 tom 3, s. 7-32' },
  { label: '4L80-E dla porównania', value: 'przełożenia 2,482/1,482/1,000/0,750, R 2,077; miska 7,3 l, całość 12,8 l; masa na mokro 118 kg', source: 'GM 1999 tom 3, s. 7-242' },
];

export const SKRZYNIA_START = 'S0';

const L = {
  karta60: { href: '/skrzynie/4l60-e', label: 'Karta skrzyni 4L60-E' },
  karta80: { href: '/skrzynie/4l80-e', label: 'Karta skrzyni 4L80-E' },
  skrzynie: { href: '/skrzynie', label: 'Wszystkie skrzynie GMT400' },
  l31: { href: '/silniki/5-7-vortec-l31', label: 'Karta silnika L31 5.7 Vortec' },
  zaplon: { href: '/poradniki/zaplon', label: 'Przewodnik: zapłon Vortec' },
  paliwo: { href: '/poradniki/paliwo-csfi', label: 'Przewodnik: paliwo CSFI' },
  chlodzenie: { href: '/poradniki/chlodzenie', label: 'Przewodnik: chłodzenie' },
  rozruch: { href: '/poradniki/rozruch-ladowanie', label: 'Przewodnik: rozruch i ładowanie' },
  diagnoza: { href: '/diagnoza', label: 'Diagnoza objawów' },
  usterki: { href: '/usterki', label: 'Typowe usterki GMT400' },
  diyFiltr: { href: '/diy/wymiana-filtra-atf', label: 'DIY: wymiana filtra ATF (skrót)' },
  diyVss: { href: '/diy/wymiana-czujnika-vss', label: 'DIY: wymiana czujnika VSS' },
  momenty: { href: '/momenty-dokrecania', label: 'Momenty dokręcania' },
  pojemnosci: { href: '/pojemnosci', label: 'Pojemności i płyny' },
  p1870: { href: '/kody-obd/p1870', label: 'Karta kodu P1870' },
  p0740: { href: '/kody-obd/p0740', label: 'Karta kodu P0740' },
  p0751: { href: '/kody-obd/p0751', label: 'Karta kodu P0751' },
  p0700: { href: '/kody-obd/p0700', label: 'Karta kodu P0700' },
  p0218: { href: '/kody-obd/p0218', label: 'Karta kodu P0218' },
  p0748: { href: '/kody-obd/p0748', label: 'Karta kodu P0748' },
  p1860: { href: '/kody-obd/p1860', label: 'Karta kodu P1860' },
};

export const SKRZYNIA_NODES: Record<string, GuideNode> = {
  S0: {
    id: 'S0', kind: 'start',
    title: 'Co robi skrzynia?',
    short: 'Wybierz objaw. Drzewko poprowadzi Cię testami z manuala GM do przyczyny.',
    graphic: 'przekroj',
    sections: [
      {
        heading: 'Zanim cokolwiek rozbierzesz',
        body: [
          '4L60-E (RPO M30) to elektroniczna wersja 700R4: komputer steruje dwoma solenoidami zmiany biegów, solenoidem ciśnienia PC i blokadą konwertera TCC, a hydraulika wykonuje resztę. Dlatego diagnoza zawsze zaczyna się od poziomu i stanu płynu, kodów błędów oraz zasilania i masy — manualowy test funkcjonalny zaczyna się właśnie od oględzin, poziomu ATF i dopiero potem jazdy próbnej (tom 3, s. 7-36, 7-121–7-124).',
          'Zakres główny: GMT400 1500 z silnikami 4.3 L35, 5.0 L30 i 5.7 L31, wartości z manuala GM 1999 tom 3. Cięższe wersje z 4L80-E mają osobny węzeł różnic — nie mieszaj procedur ani pojemności.',
        ],
        bullets: [
          'Zapisz kody przed kasowaniem — P1870, P0748 czy P0753 zmieniają kolejność testów.',
          'Poziom ATF sprawdzaj tylko na gorąco (82–93 °C), na równym, po przejściu dźwignią przez zakresy (s. 7-121–7-122).',
          'Ślizganie pod obciążeniem to zużycie sprzęgieł w toku — nie „testuj” go wielokrotnym kickdownem.',
          'Płyn ATF jest gorący i łatwopalny na wydechu; auto na kobyłkach, nie na lewarku.',
        ],
      },
    ],
    codes: ['P1870', 'P0740', 'P0751', 'P0700'],
    links: [L.karta60, L.karta80, L.l31, L.diagnoza, L.diyFiltr, L.pojemnosci, { href: '/poradniki/skrzynie-swapy', label: 'Przewodnik: skrzynie i swapy (700R4 TV, 4L80-E, NV3500/NV4500)' }],
    answers: [
      { label: 'Ślizga się / obroty rosną bez przyspieszenia (flare)', next: 'A1' },
      { label: 'Kod P1870, brak blokady konwertera, szarpanie TCC', next: 'A2' },
      { label: 'Brak biegów, tylko jeden bieg, tryb awaryjny', next: 'A3' },
      { label: 'Twarde, opóźnione albo w złych punktach zmiany', next: 'A4' },
      { label: 'Płyn: niski poziom, ciemny, wyciek, przegrzanie', next: 'A5' },
      { label: 'Brak wstecznego albo brak jazdy do przodu', next: 'A6' },
      { label: 'Czy mogę tak jechać? Kiedy STOP', next: 'B1' },
      { label: 'Mam 4L80-E — co się różni?', next: 'Z1' },
      { label: 'Jak działa 4L60-E i jej elektronika?', next: 'O1' },
    ],
    sources: [`${GM99_3}, s. 7-32 (specyfikacja), s. 7-36 (test funkcjonalny), s. 7-121–7-124 (płyn i jazda próbna)`],
  },
  A1: {
    id: 'A1', kind: 'question',
    title: 'Ślizga się — na którym biegu i kiedy?',
    short: 'Miejsce ślizgania wskazuje sprzęgło albo taśmę, nie „skrzynię w ogóle”.',
    graphic: 'przekroj',
    sections: [
      {
        heading: 'Czytaj objaw jak mapę sprzęgieł',
        body: [
          'Manual rozbija ślizganie na konkretne zmiany: ślizganie na 1. biegu kieruje do sprzęgła forward i niskiego sprzęgła jednokierunkowego, ślizgająca zmiana 1-2 do akumulatora 1-2, serwa i taśmy 2-4, zmiana 2-3 do sprzęgła 3-4, a 3-4 do taśmy 2-4 i sprzęgła 3-4 (tom 3, s. 7-138–7-140). Ślizganie na wszystkich biegach to częściej ciśnienie, poziom płynu albo konwerter niż jedno sprzęgło.',
          'Rozróżnij ślizganie skrzyni od braku blokady TCC: przy TCC obroty są wyższe o poślizg konwertera, ale auto przyspiesza proporcjonalnie; przy ślizganiu sprzęgła obroty „uciekają” bez wzrostu prędkości.',
        ],
        bullets: [
          'Notuj: bieg, temperatura płynu, obciążenie, czy objaw jest na zimno czy na gorąco.',
          'Sprawdź najpierw poziom ATF na gorąco i kody — niski poziom ślizga na zakrętach i przy hamowaniu.',
          'Ciemny płyn o zapachu spalenizny plus ślizganie to dowód zużycia okładzin, nie powód do samego płukania.',
        ],
      },
    ],
    codes: ['P1870', 'P0751'],
    links: [L.karta60, L.p1870, L.diagnoza, L.usterki],
    answers: [
      { label: 'Zacznij od podstaw: poziom, kody, zasilanie', next: 'K1' },
      { label: 'Jazda próbna ze skanerem — który bieg naprawdę ślizga', next: 'T1' },
      { label: 'Ślizga głównie na 3-4 / przy blokadzie, jest P1870', next: 'A2' },
      { label: 'Płyn ciemny, śmierdzi, w misce opiłki', next: 'T4' },
    ],
    sources: [`${GM99_3}, s. 7-138–7-140 (objawy ślizgania), s. 7-121 (ocena płynu)`],
  },
  A2: {
    id: 'A2', kind: 'question',
    title: 'P1870 i blokada konwertera — co już wiesz?',
    short: 'P1870 to nadmierny poślizg TCC, nie wyrok na całą skrzynię.',
    graphic: 'solenoidy',
    sections: [
      {
        heading: 'Co naprawdę znaczy P1870',
        body: [
          'Komputer porównuje obroty silnika z obrotami wału wyjściowego. Przy załączonej blokadzie na 4. biegu zdrowy poślizg TCC to −20 do +50 obr./min; kod P1870 zapisuje się, gdy poślizg trzyma się 130–800 obr./min przez 7 sekund w trzech cyklach TCC, przy prędkości 48–112 km/h i przepustnicy 9–35% (tom 3, s. 7-113–7-114).',
          'Po zapisie kodu komputer wyłącza blokadę, podnosi ciśnienie do maksimum, zamraża adaptacje, a w trybie gorącym blokuje 4. bieg (s. 7-114). Twarde zmiany po P1870 to więc często skutek trybu awaryjnego, a nie osobna usterka.',
          'Manualowa kolejność przyczyn: poziom płynu, solenoidy TCC i TCC PWM, solenoidy zmiany, zawór regulatora w płycie, konwerter, pompa, uszczelnienia wału turbiny, taśma 2-4, sprzęgła forward i 3-4 (s. 7-115–7-117). Klasyczny zużyty zawór regulatora TCC w płycie to tylko jedna z pozycji tej listy — hipoteza do potwierdzenia pomiarem poślizgu, nie diagnoza z samego kodu.',
        ],
      },
    ],
    codes: ['P1870', 'P0740', 'P1860'],
    links: [L.p1870, L.p0740, L.p1860, L.karta60],
    answers: [
      { label: 'Zmierz poślizg TCC na żywo (skaner)', next: 'T1' },
      { label: 'Sprawdź elektrykę solenoidów TCC/PWM', next: 'T3' },
      { label: 'Jak działa blokada ECCC i jej celowy poślizg?', next: 'D4' },
      { label: 'Naprawa P1870 etapami — od najtańszego', next: 'R3' },
    ],
    sources: [`${GM99_3}, s. 7-113–7-117 (DTC P1870)`],
  },
  A3: {
    id: 'A3', kind: 'question',
    title: 'Brak biegów / tylko jeden bieg — tryb awaryjny?',
    short: 'Tylko 3. bieg to klasyczny brak zasilania solenoidów.',
    graphic: 'solenoidy',
    sections: [
      {
        heading: 'Trzeci bieg jako komunikat',
        body: [
          'Gdy oba solenoidy zmiany tracą zasilanie, skrzynia zostaje na 3. biegu — manual pisze to wprost (tom 3, s. 7-194) i powtarza w tabeli objawów „tylko 3. bieg”: brak 12 V na skrzyni, zwarcie przewodu solenoidu albo brak masy (s. 7-139). Auto rusza wtedy ciężko, ale jedzie — to tryb awaryjny, nie spalona skrzynia.',
          'Inne układy też mówią prawdę: tylko 2./3. albo 1./4. bieg wskazuje solenoid 1-2 (s. 7-139), brak wyższych biegów przy sprawnej elektryce kieruje do taśmy 2-4 i serwa (s. 7-137, 7-140).',
        ],
        bullets: [
          'Najpierw bezpiecznik zasilania skrzyni, złącze na obudowie i wiązka — korozja i przetarcia są częstsze niż dwa martwe solenoidy naraz.',
          'Kody obwodów P0753/P0758/P0748/P1860 zapisują się przy usterkach elektrycznych — czytaj je przed demontażem miski.',
          'Sprawdź napięcie ładowania: niskie napięcie układu potrafi wywołać kody solenoidów (por. przewodnik rozruchu i ładowania).',
        ],
      },
    ],
    codes: ['P0753', 'P0758', 'P0748', 'P0700'],
    links: [L.rozruch, L.p0700, L.karta60, L.diagnoza],
    answers: [
      { label: 'Podstawy: zasilanie, masa, złącze, kody', next: 'K1' },
      { label: 'Pomiar rezystancji solenoidów przy złączu', next: 'T3' },
      { label: 'Solenoidy A/B/PC/TCC — mapa i kody', next: 'D1' },
      { label: 'Elektryka sprawna, dalej brak biegów', next: 'R4' },
    ],
    sources: [`${GM99_3}, s. 7-194 (brak zasilania = 3. bieg), s. 7-137–7-140 (objawy)`],
  },
  A4: {
    id: 'A4', kind: 'question',
    title: 'Twarde albo opóźnione zmiany — ciśnienie czy wejścia?',
    short: 'Komputer zmienia biegi na podstawie TPS i VSS, a twardość ustawia ciśnieniem PC.',
    graphic: 'cisnienie',
    sections: [
      {
        heading: 'Dwie różne skargi, dwie różne drogi',
        body: [
          'Twarde zmiany manual wiąże z czujnikami TPS, VSS, TFT i ECT oraz solenoidem PC (tom 3, s. 7-137), a także z trybem maksymalnego ciśnienia po kodach — w tym P1870 (s. 7-114). Brak zasilania solenoidu PC też daje maksymalne ciśnienie (s. 7-195), więc „kopie przy każdej zmianie” to najpierw elektryka i kody, nie płyta sterująca.',
          'Złe punkty zmian (za wcześnie/za późno) to zwykle wejścia: TPS, VSS, przełącznik 4WD Low albo mechanika serwa i taśmy (s. 7-137). Opóźnione załączenie D/R po postoju kieruje do poziomu płynu i ciśnienia, nie do adaptacji.',
        ],
        bullets: [
          'Porównaj na skanerze: TPS %, prędkość, TFT, prąd PC zadany i rzeczywisty (s. 7-25–7-31).',
          'Twarde zmiany tylko na zimno albo tylko na gorąco notuj osobno — TFT zmienia strategię.',
          'Po naprawie elektryki adaptacje TAP uczą się od nowa; manual ostrzega, że zmiany mogą być nietypowe do dwóch dni po teście ciśnienia (s. 7-122).',
        ],
      },
    ],
    codes: ['P0748', 'P1870'],
    links: [L.p0748, L.diyVss, L.karta60, L.diagnoza],
    answers: [
      { label: 'Wejścia TPS/VSS/TFT i przełącznik TFP na skanerze', next: 'T5' },
      { label: 'Test ciśnienia liniowego manometrem', next: 'T2' },
      { label: 'Adaptacje TAP i tryb maksymalnego ciśnienia', next: 'D3' },
      { label: 'Naprawa: PC, wejścia, zasilanie', next: 'R5' },
    ],
    sources: [`${GM99_3}, s. 7-137 (twarde zmiany, punkty zmian), s. 7-195 (PC), s. 7-114 (P1870)`],
  },
  A5: {
    id: 'A5', kind: 'question',
    title: 'Płyn ATF — poziom, kolor, wyciek, temperatura',
    short: 'Kolor i poziom płynu to najtańsza diagnostyka skrzyni.',
    graphic: 'miska',
    sections: [
      {
        heading: 'Czytaj płyn jak manual',
        body: [
          'Procedura manuala: czerwony płyn i prawidłowy poziom kończą temat; pienisty płyn oznacza za wysoki poziom albo zanieczyszczenie; różowy, nieprzezroczysty to płyn chłodniczy w ATF i wskazanie wymiany chłodnicy; ciemnienie z użytkowaniem samo w sobie nie dowodzi utlenienia — płyn ma być jasnobrązowy, a dopiero zanieczyszczenie przy spuszczeniu kieruje do remontu (tom 3, s. 7-121).',
          'Niski poziom zawsze ma przyczynę: wyciek z miski, przewodów chłodnicy, uszczelki konwertera, simeringu wału wyjściowego albo odpowietrznika przy przegrzaniu. Dolewanie bez znalezienia wycieku tylko odsuwa awarię.',
        ],
        bullets: [
          'Poziom tylko na gorąco: 82–93 °C, zakresy po ok. 3 s, koniec w P, niższa strona bagnetu w gorącym polu (s. 7-121–7-122).',
          'Kod P0218 to przegrzanie płynu — szukaj przyczyny (chłodnica, obciążenie, ślizganie), nie tylko kasuj kod.',
          'Mała ilość materiału na dnie miski jest normalna; duże kawałki metalu wymagają remontu (s. 7-121).',
        ],
      },
    ],
    codes: ['P0218'],
    partIds: ['plyn-dexron', 'filtr-tf289'],
    links: [L.p0218, L.pojemnosci, L.chlodzenie, L.diyFiltr],
    answers: [
      { label: 'Poziom i kolor — procedura krok po kroku', next: 'K1' },
      { label: 'Zdejmij miskę i oceń magnes oraz filtr', next: 'T4' },
      { label: 'Wymiana płynu i filtra — szkoły i pojemności', next: 'D2' },
      { label: 'Przegrzewa się (P0218) — chłodzenie ATF', next: 'R6' },
      { label: 'Wyciek: miska, przewody, uszczelka konwertera', next: 'R8' },
    ],
    sources: [`${GM99_3}, s. 7-121–7-122 (kontrola płynu), s. 7-32 (pojemności)`],
  },
  A6: {
    id: 'A6', kind: 'question',
    title: 'Brak wstecznego albo brak jazdy do przodu',
    short: 'To zwykle mechanika albo hydraulika, rzadziej solenoid.',
    sections: [
      {
        heading: 'Co manual stawia na liście',
        body: [
          'Brak lub ślizganie wstecznego manual wiąże ze sprzęgłem reverse input, sprzęgłem lo/reverse, zaworem 2-3, regulacją cięgna i uszczelnieniami wału turbiny (tom 3, s. 7-140). Brak napędu we wszystkich zakresach i brak napędu w D to osobne pozycje tabeli objawów (s. 7-144) — po wykluczeniu poziomu płynu, cięgna zmiany biegów i konwertera zwykle oznaczają demontaż.',
          'Zanim uznasz skrzynię za martwą, potwierdź rzeczy proste: dźwignia naprawdę wybiera zakres (przełącznik TFP na skanerze), poziom ATF na gorąco, ciśnienie liniowe w P i R. Brak ciśnienia to pompa/filtr/poziom; prawidłowe ciśnienie bez napędu to sprzęgła.',
        ],
        bullets: [
          'Auto jedzie w N albo nie trzyma P — to cięgno/regulacja i zapadka parkowania, nie elektronika.',
          'Hałas i brak napędu po wymianie konwertera: sprawdź osadzenie konwertera w pompie — hipoteza warsztatowa, potwierdź przed ponownym montażem.',
        ],
      },
    ],
    links: [L.karta60, L.diagnoza, L.usterki],
    answers: [
      { label: 'Podstawy: poziom, cięgno, zakres na skanerze', next: 'K1' },
      { label: 'Ciśnienie liniowe w P i R', next: 'T2' },
      { label: 'Miska w dół: co mówi magnes', next: 'T4' },
      { label: 'Decyzja: remont, wymiana, konwerter', next: 'R7' },
    ],
    sources: [`${GM99_3}, s. 7-140 (wsteczny), s. 7-144 (brak napędu)`],
  },
  B1: {
    id: 'B1', kind: 'info',
    title: 'Czy mogę tak jechać? Kiedy STOP',
    short: 'Tryb awaryjny dojedzie do domu; ślizganie i przegrzanie niszczą skrzynię.',
    level: 'każdy',
    sections: [
      {
        heading: 'Zasada prosta',
        bullets: [
          'Tylko 3. bieg / maksymalne ciśnienie po kodzie: jedź spokojnie do domu lub warsztatu, bez przyczepy i kickdownu. To tryb ochronny komputera (tom 3, s. 7-114, 7-194).',
          'Ślizganie pod obciążeniem: STOP z jazdą „na siłę”. Każde ślizganie ściera okładziny i grzeje płyn; lekka jazda do warsztatu tylko, jeśli skrzynia trzyma przy małym gazie.',
          'P0218 / zapach spalenizny / płyn wyrzucany odpowietrznikiem: zatrzymaj się, ostudź, sprawdź poziom. Przegrzany ATF traci właściwości i przyspiesza zużycie.',
          'Brak napędu, metaliczne hałasy, duży wyciek: laweta. Jazda bez płynu niszczy pompę i sprzęgła w minuty.',
          'P1870 bez ślizgania biegów: dojedziesz, ale bez blokady TCC spalanie i temperatura ATF rosną — nie odkładaj diagnozy na sezon.',
        ],
      },
    ],
    links: [L.p1870, L.p0218, L.diagnoza],
    answers: [
      { label: 'Zacznij diagnozę od podstaw', next: 'K1' },
      { label: 'Objaw to ślizganie', next: 'A1' },
      { label: 'Objaw to P1870 / brak blokady', next: 'A2' },
    ],
    sources: [`${GM99_3}, s. 7-114 (reakcja na P1870), s. 7-194 (3. bieg), s. 7-121 (płyn)`],
  },
  K1: {
    id: 'K1', kind: 'check',
    title: 'Podstawy: poziom ATF, kody, zasilanie i złącze',
    short: 'Piętnaście minut, które wyklucza połowę „remontów”.',
    level: 'każdy',
    graphic: 'miska',
    sections: [
      {
        heading: 'Poziom płynu — dokładnie tak, jak manual',
        steps: [
          'Rozgrzej skrzynię jazdą ok. 15 minut, aż płyn osiągnie 82–93 °C.',
          'Równe podłoże, hamulec, dźwignia przez każdy zakres z pauzą ok. 3 s, koniec w P.',
          'Hamulec postojowy, silnik na biegu jałowym ok. 3 minuty.',
          'Wyjmij bagnet, wytrzyj, włóż do końca z obrotem, po 3 s wyjmij i czytaj obie strony — liczy się niższy odczyt, ma być w gorącym polu kratkowanym (tom 3, s. 7-121–7-122).',
          'Uzupełniaj małymi porcjami przez rurkę bagnetu; przepełnienie pieni płyn i też ślizga.',
        ],
      },
      {
        heading: 'Kody, zasilanie, złącze',
        bullets: [
          'Odczytaj i zapisz wszystkie kody, także historyczne; P0700 to tylko informacja, że skrzynia zgłosiła własny kod.',
          'Sprawdź bezpiecznik zasilania skrzyni i napięcie na złączu skrzyni przy zapłonie — brak 12 V daje tylko 3. bieg (s. 7-139, 7-194).',
          'Złącze na obudowie: korozja, olej w złączu, przetarta wiązka przy wydechu i ramie.',
          'Napięcie ładowania i masy silnika: słabe zasilanie imituje usterki solenoidów — por. przewodnik rozruchu i ładowania.',
        ],
      },
    ],
    codes: ['P0700', 'P1870'],
    toolNames: ['Skaner OBD-II z danymi skrzyni na żywo', 'Długi lejek do ATF', 'Multimetr cyfrowy'],
    links: [L.rozruch, L.pojemnosci, L.p0700, L.diyFiltr],
    answers: [
      { label: 'Poziom niski / płyn zły — wymiana i szukanie wycieku', next: 'R1' },
      { label: 'Poziom i zasilanie dobre — jazda próbna ze skanerem', next: 'T1' },
      { label: 'Brak zasilania / tylko 3. bieg', next: 'R2' },
      { label: 'Kody solenoidów — pomiar rezystancji', next: 'T3' },
    ],
    sources: [`${GM99_3}, s. 7-121–7-122 (poziom), s. 7-139 i 7-194 (zasilanie)`],
  },
  T1: {
    id: 'T1', kind: 'check',
    title: 'Test drogowy ze skanerem: zadany bieg kontra rzeczywistość',
    short: 'Commanded gear, poślizg TCC, TFT i prąd PC mówią, kto zawinił.',
    level: 'z narzędziami',
    graphic: 'cisnienie',
    sections: [
      {
        heading: 'Co obserwować (procedura manuala w skrócie)',
        body: [
          'Manualowa jazda próbna zaczyna się od elektryki: obroty silnika i wału wyjściowego, prędkość, przełącznik TFP, zadany bieg, prąd PC zadany i rzeczywisty, wyłącznik hamulca, ECT i TFT (tom 3, s. 7-122–7-123). Potem zmiany przy stałej przepustnicy 12/25/50% i porównanie z tabelą punktów zmian (s. 7-33, 7-124).',
        ],
        steps: [
          'Garage shifts P→R→N→D z pauzami 2–3 s: załączenie ma być natychmiastowe i bez uderzenia; twarde = wysokie obroty jałowe, niski prąd PC albo tryb maksymalnego ciśnienia; miękkie/opóźnione = niski poziom, zimny płyn, wysoki prąd PC (s. 7-123).',
          'Przyspieszaj przy stałym gazie: zmiana ma nastąpić 1–2 s po zadanej przez komputer; notuj ślizganie, szarpanie i hałas per zmiana.',
          'TCC: załączenie typowo 49–52 km/h na 3. i 65–73 km/h na 4. biegu, poślizg spada poniżej 100 obr./min; lekkie naciśnięcie hamulca ma blokadę zwolnić (s. 7-124).',
          'P1870: na 4. biegu z TCC poślizg zdrowy −20 do +50 obr./min; 130–800 obr./min przez 7 s to warunek zapisu kodu (s. 7-113–7-114).',
          'Po jeździe: ponownie poziom ATF i kody (s. 7-123).',
        ],
      },
      {
        heading: 'Interpretacja',
        bullets: [
          'Komputer zadaje bieg, a skrzynia nie wykonuje: hydraulika/solenoid/sprzęgło tego biegu.',
          'Komputer nie zadaje biegu: wejścia TPS/VSS/TFT, kody, tryb awaryjny — nie rozbieraj skrzyni.',
          'Poślizg TCC wysoki tylko na gorąco: uszczelnienia i zawór regulatora TCC są wyżej na liście niż zimny solenoid — hipoteza do potwierdzenia pomiarem ciśnienia i oględzinami płyty.',
        ],
      },
    ],
    codes: ['P1870'],
    toolNames: ['Skaner OBD-II z danymi skrzyni na żywo'],
    links: [L.p1870, L.karta60, L.diagnoza],
    answers: [
      { label: 'Poślizg TCC za wysoki — ścieżka P1870', next: 'R3' },
      { label: 'Zadany bieg się nie wykonuje — ciśnienie liniowe', next: 'T2' },
      { label: 'Wejścia TPS/VSS/TFT podejrzane', next: 'T5' },
      { label: 'Wszystko w normie, objaw nie wystąpił', next: 'D3' },
    ],
    sources: [`${GM99_3}, s. 7-122–7-125 (jazda próbna), s. 7-33 (punkty zmian)`],
  },
  T2: {
    id: 'T2', kind: 'check',
    title: 'Test ciśnienia liniowego manometrem',
    short: 'Ciśnienie kontra prąd PC rozdziela pompę, PC i wycieki wewnętrzne.',
    level: 'z narzędziami',
    graphic: 'cisnienie',
    sections: [
      {
        heading: 'Procedura manuala własnymi słowami',
        steps: [
          'Najpierw kody i poziom ATF; manometr podłącz do króćca line tap, hamulec zaciągnięty przez cały test.',
          'Skanerem steruj solenoidem PC tylko w P/N na postoju — komputer nie pozwala na to w D/R, żeby chronić sprzęgła.',
          'Zwiększaj zadany prąd PC co 0,1 A, po każdej zmianie czekaj ok. 5 s na stabilizację i zapisuj ciśnienie.',
          'Porównaj z tabelą: dla 5.0/5.7 przy 0,0 A 198–227 psi, 0,5 A 154–193 psi, 1,0 A 53–85 psi; tabela zakłada 1500 obr./min i płyn 66 °C (tom 3, s. 7-34, 7-122).',
          'Zakresy ogólne: D/P/N 55–189 psi, R 64–324 psi (s. 7-122). Po teście zmiany mogą być nietypowe do dwóch dni (adaptacje).',
        ],
      },
      {
        heading: 'Czytanie wyniku',
        bullets: [
          'Ciśnienie zawsze maksymalne i nie reaguje na prąd: obwód PC, brak zasilania albo zawieszony zawór regulatora.',
          'Ciśnienie niskie przy 0 A: pompa, filtr/poziom, duży wyciek wewnętrzny — manualowa lista obejmuje też pęknięty filtr i brak jego uszczelki (s. 7-136).',
          'Ciśnienie prawidłowe, a bieg ślizga: sprzęgło/taśma tego biegu, nie pompa.',
        ],
      },
    ],
    toolNames: ['Manometr ciśnienia ATF 0–300 psi z przyłączem', 'Skaner OBD-II z danymi skrzyni na żywo'],
    links: [L.karta60, L.momenty, L.diagnoza],
    answers: [
      { label: 'Ciśnienie maksymalne / brak reakcji PC', next: 'R5' },
      { label: 'Ciśnienie niskie — miska, filtr, pompa', next: 'T4' },
      { label: 'Ciśnienie dobre, ślizga konkretny bieg', next: 'R7' },
      { label: 'Elektryka PC do pomiaru', next: 'T3' },
    ],
    sources: [`${GM99_3}, s. 7-122 (procedura), s. 7-34 (tabela), s. 7-136 (niskie/wysokie ciśnienie)`],
  },
  T3: {
    id: 'T3', kind: 'check',
    title: 'Test elektryki solenoidów przy złączu skrzyni',
    short: 'Rezystancje z manuala, bez zdejmowania miski.',
    level: 'z narzędziami',
    graphic: 'solenoidy',
    sections: [
      {
        heading: 'Wartości przy 20 °C (tom 3, s. 7-35)',
        bullets: [
          'Solenoidy zmiany A i B: 19–24 Ω; przy 100 °C 24–31 Ω. Prąd maks. 0,75 A, załączenie od 7,5 V (s. 7-194).',
          'TCC: 21–26 Ω. TCC PWM: 10–11 Ω (13–15 Ω na gorąco). 3-2: 20–24 Ω.',
          'PC: 3–5 Ω (4–7 Ω na gorąco) — najniższa rezystancja, nie pomyl z zwarciem.',
          'Każdy obwód do masy obudowy: powyżej 250 kΩ; czujnik TFT i VSS powyżej 10 MΩ.',
          'Piny w złączu przelotowym manual podaje w tabeli komponentów (s. 7-35) — mierz na pinach swojego rocznika, nie zgaduj kolorów przewodów.',
        ],
      },
      {
        heading: 'Kolejność',
        steps: [
          'Zapłon wyłączony, złącze skrzyni odpięte, pomiar rezystancji każdego solenoidu i izolacji do masy.',
          'Zasilanie wspólne solenoidów przy zapłonie: ma być napięcie akumulatora; brak = bezpiecznik/wiązka, objaw tylko 3. bieg.',
          'Wynik graniczny powtórz na gorąco — rezystancja rośnie z temperaturą zgodnie z tabelą.',
          'Rezystancja prawidłowa nie dowodzi sprawności mechanicznej: zawieszony lub cieknący solenoid przechodzi test elektryczny (manual ma osobny test szczelności solenoidów zmiany, s. 7-135).',
        ],
      },
    ],
    codes: ['P0753', 'P0758', 'P0748', 'P1860', 'P0740', 'P0785'],
    toolNames: ['Multimetr cyfrowy'],
    partIds: ['solenoid-ab-24230298', 'solenoid-pc', 'solenoidy-tcc'],
    links: [L.p0748, L.p1860, L.p0740, L.rozruch],
    answers: [
      { label: 'Solenoid poza zakresem / brak zasilania — wymiana i wiązka', next: 'R2' },
      { label: 'Elektryka dobra, objaw zostaje — test drogowy', next: 'T1' },
      { label: 'Mapa solenoidów i ich kodów', next: 'D1' },
    ],
    sources: [`${GM99_3}, s. 7-35 (rezystancje), s. 7-194–7-195 (opis solenoidów), s. 7-135 (test szczelności)`],
  },
  T4: {
    id: 'T4', kind: 'check',
    title: 'Miska w dół: magnes, filtr i osad jako dowód',
    short: 'To, co leży w misce, rozstrzyga: serwis czy remont.',
    level: 'z narzędziami',
    graphic: 'miska',
    sections: [
      {
        heading: 'Oględziny według manuala',
        bullets: [
          'Mała ilość materiału na dnie miski jest normalna; duże kawałki metalu lub innego materiału wymagają remontu skrzyni (tom 3, s. 7-121).',
          'Drobny szary nalot na magnesie to zużycie eksploatacyjne; opiłki, igły łożysk, kawałki taśmy albo okładzin to dowód mechanicznego zniszczenia — hipoteza warsztatowa zgodna z zasadą manuala, potwierdź zdjęciem i opisem.',
          'Filtr: pęknięta obudowa, brak lub ścięta uszczelka szyjki i zatkany wlot dają niskie ciśnienie (s. 7-136).',
          'Płyn: czerwony/jasnobrązowy kontra ciemny, pienisty, różowy — ocena jak w węźle A5 (s. 7-121).',
        ],
      },
      {
        heading: 'Przy okazji',
        steps: [
          'Zdejmij miskę, usuń uszczelkę i magnes, wyjmij filtr i uszczelkę jego szyjki (s. 7-153).',
          'Uszczelka miski jest wielorazowa po oględzinach; powierzchnie oczyść rozpuszczalnikiem i osusz (s. 7-153).',
          'Montaż: uszczelka szyjki, filtr, uszczelka miski, magnes, śruby miski 11 N·m, korek 18 N·m z uszczelniaczem na gwincie, płyn DEXRON-III i kontrola poziomu na gorąco (s. 7-154).',
        ],
      },
    ],
    partIds: ['filtr-tf289', 'uszczelka-miski-tos18663', 'plyn-dexron'],
    toolNames: ['Wanna spustowa i mata olejowa', 'Klucz dynamometryczny ok. 10–60 N·m'],
    links: [L.diyFiltr, L.pojemnosci, L.momenty],
    answers: [
      { label: 'Czysto — płyn, filtr i poziom załatwią sprawę', next: 'R1' },
      { label: 'Duże opiłki / kawałki okładzin — decyzja o remoncie', next: 'R7' },
      { label: 'Solenoidy przy okazji miski — wymiana', next: 'R2' },
      { label: 'Szkoły wymiany płynu: miska kontra płukanie', next: 'D2' },
    ],
    sources: [`${GM99_3}, s. 7-121 (osad), s. 7-136 (filtr), s. 7-153–7-154 (wymiana)`],
  },
  T5: {
    id: 'T5', kind: 'check',
    title: 'Wejścia komputera: TPS, VSS, TFT, ECT i przełącznik TFP',
    short: 'Złe wejście daje złe zmiany przy sprawnej skrzyni.',
    level: 'z narzędziami',
    sections: [
      {
        heading: 'Co sprawdzić na skanerze',
        bullets: [
          'TPS: płynny wzrost 0–100% bez przerw; manual wiąże TPS z twardymi zmianami i punktami zmian (tom 3, s. 7-137).',
          'VSS: prędkość zgodna z licznikiem; kody P0502/P0503 to obwód czujnika prędkości, śruba czujnika 11 N·m (s. 7-25).',
          'TFT: temperatura płynu rosnąca płynnie; czujnik ma ok. 3088–3942 Ω przy 20 °C i ok. 159–198 Ω przy 100 °C w tabeli komponentów (s. 7-35).',
          'ECT: zimny silnik i zimny płyn zmieniają strategię TCC i zmian; porównaj ECT z TFT po postoju — mają być zbliżone (wniosek diagnostyczny, nie tabela manuala).',
          'TFP: przełącznik pozycji zaworu ręcznego ma pokazywać zakres zgodny z dźwignią; logika sygnałów A/B/C jest w tabeli manuala, kod obwodu to P1810 (s. 7-34).',
          'Wyłącznik hamulca: zamknięty bez hamulca, otwarty przy naciśnięciu — steruje zwalnianiem TCC (s. 7-123).',
        ],
      },
    ],
    codes: ['P0502', 'P0503', 'P1810', 'P0711'],
    partIds: ['vss-24203876'],
    toolNames: ['Skaner OBD-II z danymi skrzyni na żywo', 'Multimetr cyfrowy'],
    links: [L.diyVss, L.zaplon, L.paliwo, L.diagnoza],
    answers: [
      { label: 'Wejście fałszywe — naprawa czujnika/wiązki', next: 'R5' },
      { label: 'Wejścia dobre — ciśnienie liniowe', next: 'T2' },
      { label: 'Zakres TFP niezgodny z dźwignią', next: 'K1' },
    ],
    sources: [`${GM99_3}, s. 7-137 (wejścia), s. 7-34–7-35 (TFP, TFT), s. 7-123 (hamulec)`],
  },
  T6: {
    id: 'T6', kind: 'check',
    title: 'Konwerter: stator, drgania i „szarpanie TCC”, które bywa silnikiem',
    short: 'Manual ostrzega przed wymianą konwertera za usterkę zapłonu.',
    level: 'warsztat',
    graphic: 'przekroj',
    sections: [
      {
        heading: 'Rozróżnienia z manuala',
        bullets: [
          'Stator wolnobieżny w obie strony: słabe przyspieszenie z miejsca, powyżej ok. 50–55 km/h auto zachowuje się normalnie.',
          'Stator zablokowany na stałe: start normalny, ale obroty i prędkość ograniczone na górze; konwerter może być niebieski od przegrzania.',
          'Szarpanie po załączeniu TCC: manual pisze wprost, że najczęściej winny nie jest konwerter, tylko silnik — świece, przewody i zapłon wychodzą dopiero po mechanicznym sprzężeniu przez blokadę (tom 3, s. 7-125–7-126).',
          'Szarpanie podczas załączania/zwalniania TCC: nieszczelne uszczelnienia wału turbiny, zatkany otwór zwalniający, odkształcona tarcza, uszkodzona okładzina (s. 7-126).',
          'Wycie konwertera na postoju w D/R, rosnące z obrotami i cichnące po załączeniu TCC, to inny objaw niż wycie pompy słyszalne też w P/N (s. 7-126).',
        ],
      },
    ],
    partIds: ['konwerter'],
    links: [L.zaplon, L.paliwo, L.karta60],
    answers: [
      { label: 'Najpierw zapłon i paliwo — przewodniki', next: 'A2' },
      { label: 'Poślizg TCC zmierzony — ścieżka P1870', next: 'R3' },
      { label: 'Konwerter do wymiany razem ze skrzynią', next: 'R7' },
    ],
    sources: [`${GM99_3}, s. 7-125–7-126 (diagnostyka konwertera)`],
  },
  D1: {
    id: 'D1', kind: 'info',
    title: 'Solenoidy 4L60-E — mapa, funkcje i kody',
    short: 'Sześć solenoidów, sześć różnych zadań. Nie wymieniaj ich „w ciemno” kompletami.',
    graphic: 'solenoidy',
    sections: [
      {
        heading: 'Mapa',
        bullets: [
          'A (1-2) i B (2-3): identyczne, kombinacje ON/ON, OFF/ON, OFF/OFF, ON/OFF dają biegi 1–4 (tom 3, s. 7-33). Kody obwodów P0753/P0758, wydajności P0751/P0756.',
          'PC (EPC): elektroniczny regulator ciśnienia, prąd 0,1–1,1 A; 1,1 A = ciśnienie minimalne, brak zasilania = maksymalne. Kod P0748 (s. 7-194–7-195).',
          'TCC: załącza/zwalnia blokadę konwertera, kod P0740. TCC PWM: moduluje ciśnienie załączania dla płynności, kod P1860 (s. 7-195).',
          '3-2: poprawia redukcję 3-2, regulując zwolnienie sprzęgła 3-4 i załączenie taśmy 2-4; kod P0785 (s. 7-194).',
          'TFP to nie solenoid, tylko przełącznik ciśnieniowy pozycji zaworu ręcznego; kod P1810 (s. 7-34, 7-196).',
        ],
      },
      {
        heading: 'Zasada wymiany',
        body: [
          'Wymieniaj solenoid wskazany pomiarem rezystancji, kodem obwodu albo testem szczelności — wymiana kompletu „profilaktycznie” przy zdjętej misce to szkoła warsztatowa, nie zapis manuala; ma sens tylko, gdy koszt ponownego zdjęcia miski przewyższa cenę części, a stare solenoidy zachowasz jako zapas. Oznacz to jako decyzję ekonomiczną, nie diagnozę.',
        ],
      },
    ],
    codes: ['P0751', 'P0753', 'P0756', 'P0758', 'P0748', 'P0740', 'P1860', 'P0785', 'P1810'],
    partIds: ['solenoid-ab-24230298', 'solenoid-pc', 'solenoidy-tcc'],
    links: [L.p0751, L.p0748, L.p1860, L.karta60],
    answers: [
      { label: 'Pomiar rezystancji przy złączu', next: 'T3' },
      { label: 'Wymiana solenoidów i wiązki', next: 'R2' },
      { label: 'Tylko 3. bieg — brak zasilania', next: 'A3' },
    ],
    sources: [`${GM99_3}, s. 7-33 (stany), s. 7-194–7-196 (opis), s. 7-35 (rezystancje)`],
  },
  D2: {
    id: 'D2', kind: 'info',
    title: 'Płyn i filtr: miska, płukanie i specyfikacja — dwie szkoły',
    short: 'Manual zna wymianę z miski; reszta to decyzje z konsekwencjami.',
    graphic: 'miska',
    sections: [
      {
        heading: 'Szkoła 1: wymiana z miski (manualowa)',
        body: [
          'Zdjęcie miski wymienia ok. 4,7 l z ok. 10,6 l całości, ale daje filtr, magnes i oględziny osadu (tom 3, s. 7-32, 7-153–7-154). Powtarzana co interwał utrzymuje płyn świeży bez ryzyka wypłukania osadów do płyty. To jedyna procedura opisana w manualu 1999 dla tej skrzyni.',
        ],
      },
      {
        heading: 'Szkoła 2: pełna wymiana przez przewody chłodnicy',
        body: [
          'Wymiana prawie całości płynu przez obieg chłodnicy jest praktyką warsztatową spoza manuala 1999. Zwolennicy: świeży płyn w konwerterze. Przeciwnicy: przy zaniedbanej skrzyni nowy płyn i detergenty mogą ruszyć osady, a ślizgająca skrzynia po wymianie czasem ślizga bardziej — nie dlatego, że płyn szkodzi, tylko bo zużyte okładziny traciły już przyczepność. Oznacz to jako hipotezę warsztatową: przy ciemnym płynie i ślizganiu najpierw diagnoza miski (T4), potem decyzja.',
        ],
      },
      {
        heading: 'Specyfikacja płynu',
        body: [
          'Manual 1999 podaje DEXRON-III dla 4L60-E i 4L80-E (s. 7-32, 7-242). Nowszej specyfikacji nie zweryfikowano w lokalnych manualach GM, więc przewodnik jej nie zaleca ani nie zakazuje — sprawdź kartę producenta płynu pod kątem zgodności z DEXRON-III i dopiero kupuj.',
        ],
      },
    ],
    partIds: ['plyn-dexron', 'filtr-tf289', 'uszczelka-miski-tos18663'],
    links: [L.diyFiltr, L.pojemnosci, L.karta60],
    answers: [
      { label: 'Wykonaj wymianę z miski krok po kroku', next: 'R1' },
      { label: 'Najpierw oceń osad w misce', next: 'T4' },
      { label: 'Płyn różowy / przegrzanie — chłodnica', next: 'R6' },
    ],
    sources: [`${GM99_3}, s. 7-32 (płyn i pojemności), s. 7-153–7-154 (procedura)`],
  },
  D3: {
    id: 'D3', kind: 'info',
    title: 'Adaptacje TAP i tryb maksymalnego ciśnienia',
    short: 'Komputer uczy się ciśnień; po kodach uczy się od nowa albo wcale.',
    sections: [
      {
        heading: 'Jak to działa',
        body: [
          'Adaptacja TAP koryguje ciśnienie bazowe na podstawie czasu zmiany biegu w komórkach obciążenia; skaner pokazuje komórki 1-2 i 2-3 oraz ostatnią korektę (tom 3, s. 7-27–7-31). Po teście ciśnienia manual ostrzega o nietypowych zmianach do dwóch dni (s. 7-122) — to ponowna nauka, nie nowa usterka.',
          'Przy P1870 adaptacje są zamrożone, a ciśnienie maksymalne (s. 7-114); przy kodach obwodów solenoidów komputer też przechodzi w tryb ochronny. Kasowanie kodów bez naprawy kasuje też dowód i na chwilę „leczy” twarde zmiany.',
        ],
        bullets: [
          'Nie resetuj adaptacji jako „naprawy” ślizgania — wyższe ciśnienie z adaptacji maskuje zużycie, a reset je obnaży.',
          'Po wymianie solenoidu PC, płyty albo skrzyni adaptacje muszą się nauczyć od nowa; pierwsze jazdy spokojnie, pełny zakres obciążeń stopniowo — praktyka warsztatowa, nie tabela manuala.',
        ],
      },
    ],
    codes: ['P1870'],
    toolNames: ['Skaner OBD-II z danymi skrzyni na żywo'],
    links: [L.p1870, L.karta60],
    answers: [
      { label: 'Twarde zmiany po kodzie — znajdź kod', next: 'A4' },
      { label: 'Test drogowy z danymi adaptacji', next: 'T1' },
      { label: 'Ciśnienie maksymalne — test manometrem', next: 'T2' },
    ],
    sources: [`${GM99_3}, s. 7-27–7-31 (dane skanera), s. 7-114 (P1870), s. 7-122 (po teście)`],
  },
  D4: {
    id: 'D4', kind: 'info',
    title: 'Blokada konwertera ECCC — celowy poślizg to nie usterka',
    short: 'Ok. 20 obr./min poślizgu jest zaprogramowane; 130+ to P1870.',
    graphic: 'przekroj',
    sections: [
      {
        heading: 'ECCC własnymi słowami',
        body: [
          'Elektronicznie sterowane sprzęgło konwertera (ECCC) nie blokuje się na sztywno od razu: tarcza utrzymuje mały poślizg, ok. 20 obr./min na biegach 2–4 zależnie od wersji, żeby ograniczyć drgania i „chuggle” przy załączaniu. Typowe załączenie to 49–52 km/h na 3. i 65–73 km/h na 4. biegu, a pełna blokada na autostradzie tylko w części wersji (tom 3, s. 7-124).',
          'TCC nie załączy się przed zamkniętą pętlą silnika i przy obciążeniu innym niż spokojny cruise na równym. Lekkie naciśnięcie hamulca zwalnia blokadę — to test wyłącznika hamulca i samego TCC w jednym (s. 7-124).',
        ],
        bullets: [
          'Poślizg zdrowy przy P1870-teście: −20 do +50 obr./min; zapis kodu przy 130–800 obr./min (s. 7-113–7-114).',
          'Brak TCC przy sprawnych solenoidach: sprawdź ECT, wyłącznik hamulca, TPS i kody silnika blokujące zamkniętą pętlę.',
        ],
      },
    ],
    codes: ['P1870', 'P0740', 'P1860'],
    links: [L.p1870, L.zaplon, L.paliwo],
    answers: [
      { label: 'Zmierz poślizg na żywo', next: 'T1' },
      { label: 'Szarpanie przy TCC — silnik czy konwerter', next: 'T6' },
      { label: 'Naprawa P1870 etapami', next: 'R3' },
    ],
    sources: [`${GM99_3}, s. 7-124 (ECCC), s. 7-113–7-114 (P1870)`],
  },
  Z1: {
    id: 'Z1', kind: 'info',
    title: '4L80-E kontra 4L60-E — nie mieszaj procedur',
    short: 'Cięższa skrzynia, inne przełożenia, pojemności i rezystancje.',
    sections: [
      {
        heading: 'Różnice z manuala 1999',
        bullets: [
          'RPO: 4L60-E to M30, 4L80-E to MT1. Rozpoznanie fizyczne i RPO opisuje karta skrzyni — po swapach potwierdzaj na obudowie, nie na papierze.',
          'Przełożenia: 4L60-E 3,059/1,625/1,000/0,696, R 2,294; 4L80-E 2,482/1,482/1,000/0,750, R 2,077 (tom 3, s. 7-32, 7-242). Niższa jedynka 4L60-E rusza lżej, 4L80-E ma zapas wytrzymałości.',
          'Pojemności: miska 4,7 l i całość 10,6 l (4L60-E) kontra miska 7,3 l i całość 12,8 l (4L80-E); płyn w obu DEXRON-III wg manuala 1999.',
          'Masa na mokro: ok. 72–81 kg kontra 118 kg; konwerter 245/298 mm kontra 310 mm.',
          'Rezystancje też się różnią: solenoidy zmiany 4L80-E 20–40 Ω, PC 3,5–8 Ω, TCC 10–15 Ω (s. 7-243) — nie stosuj tabeli 4L60-E do 4L80-E.',
          'Stany solenoidów A/B na biegach są inne (4L80-E: 1 ON/OFF, 2 OFF/OFF, 3 OFF/ON, 4 ON/ON), więc logika „tylko 3. bieg” też nie przenosi się 1:1.',
          'Starsza 700R4/4L60 (bez E) ma linkę TV i hydrauliczne sterowanie — ten przewodnik jej nie obejmuje; zła regulacja TV niszczy ją szybko, co opisuje karta skrzyni.',
        ],
      },
    ],
    links: [L.karta80, L.karta60, L.skrzynie, L.pojemnosci],
    answers: [
      { label: 'Mam jednak 4L60-E — wróć do objawów', next: 'S0' },
      { label: 'Objaw jak w 4L60-E, ale skrzynia to 4L80-E', next: 'K1' },
    ],
    sources: [`${GM99_3}, s. 7-32 (4L60-E), s. 7-242–7-243 (4L80-E)`],
  },
  O1: {
    id: 'O1', kind: 'info',
    title: 'Jak działa 4L60-E w pięciu zdaniach',
    short: 'Konwerter, pompa, solenoidy, sprzęgła i adaptacje.',
    graphic: 'przekroj',
    sections: [
      {
        heading: 'Przepływ mocy i decyzji',
        body: [
          'Silnik napędza konwerter, konwerter przez płyn napędza wał wejściowy, a sprzęgło TCC może ten obieg zablokować mechanicznie z celowym małym poślizgiem ECCC. Pompa buduje ciśnienie liniowe, solenoid PC je moduluje prądem 0,1–1,1 A, a płyta sterująca kieruje ciśnienie do sprzęgieł forward, 3-4, reverse input, lo/reverse, overrun i taśmy 2-4 w kombinacjach zależnych od biegu (tom 3, s. 7-32–7-33).',
          'Komputer wybiera bieg solenoidami A/B na podstawie przepustnicy i prędkości, uczy się ciśnień adaptacjami TAP i chroni skrzynię trybami awaryjnymi: maksymalnym ciśnieniem, wyłączeniem TCC albo tylko 3. biegiem przy braku zasilania (s. 7-114, 7-194–7-195).',
        ],
        bullets: [
          'Przełożenia 3,059 / 1,625 / 1,000 / 0,696; wsteczny 2,294 (s. 7-32).',
          'Zawór ręczny hydraulicznie nadpisuje solenoidy poza zakresem OD — w D/2/1 solenoidy „doganiają” hydraulikę (s. 7-194).',
          'Czujniki: VSS (prędkość wyjścia), TFT (temperatura płynu), TFP (zakres), a z silnika TPS i ECT.',
        ],
      },
    ],
    links: [L.karta60, L.skrzynie, L.l31],
    answers: [
      { label: 'Wybierz objaw', next: 'S0' },
      { label: 'Mapa solenoidów', next: 'D1' },
      { label: 'Blokada ECCC', next: 'D4' },
    ],
    sources: [`${GM99_3}, s. 7-32–7-33, s. 7-194–7-196`],
  },
  R1: {
    id: 'R1', kind: 'solution',
    title: 'Płyn, filtr i poziom — serwis, który czasem jest naprawą',
    short: 'Miska 4,7 l, filtr, magnes, śruby 11 N·m, poziom na gorąco.',
    level: 'z narzędziami',
    graphic: 'miska',
    sections: [
      {
        heading: 'Wykonanie',
        steps: [
          'Rozgrzej skrzynię, zgaś silnik, auto na kobyłkach, wanna pod miskę.',
          'Korek spustowy (jeśli jest), śruby miski, miska w dół; oceń magnes i osad zanim cokolwiek wyrzucisz (T4).',
          'Filtr i uszczelka szyjki filtra nowe; stara uszczelka szyjki lubi zostać w obudowie — wyjmij ją, nie dokładaj drugiej.',
          'Uszczelka miski po oględzinach wielorazowa albo nowa TOS18663; magnes wraca do miski.',
          'Śruby miski 11 N·m równomiernie, korek 18 N·m; wlej ok. 4 l DEXRON-III, uruchom, przejdź zakresy i uzupełniaj do poziomu na gorąco 82–93 °C (tom 3, s. 7-25, 7-121–7-122, 7-153–7-154).',
          'Jazda próbna i ponowna kontrola poziomu oraz wycieków.',
        ],
      },
      {
        heading: 'Kiedy to nie wystarczy',
        body: [
          'Ciemny płyn plus ślizganie, duże opiłki albo P1870 z wysokim poślizgiem TCC nie znikną od samego serwisu. Serwis jest wtedy diagnostyką (miska), a nie obietnicą naprawy.',
        ],
      },
    ],
    partIds: ['filtr-tf289', 'uszczelka-miski-tos18663', 'plyn-dexron'],
    toolNames: ['Wanna spustowa i mata olejowa', 'Klucz dynamometryczny ok. 10–60 N·m', 'Długi lejek do ATF'],
    links: [L.diyFiltr, L.pojemnosci, L.momenty],
    answers: [
      { label: 'Objaw został — test drogowy ze skanerem', next: 'T1' },
      { label: 'Wyciek wraca — znajdź źródło', next: 'R8' },
      { label: 'Szkoły wymiany płynu', next: 'D2' },
    ],
    sources: [`${GM99_3}, s. 7-153–7-154, s. 7-25, s. 7-121–7-122`],
  },
  R2: {
    id: 'R2', kind: 'solution',
    title: 'Solenoidy, wiązka i zasilanie — naprawa elektryki skrzyni',
    short: 'Najpierw zasilanie i złącze, potem solenoid wskazany pomiarem.',
    level: 'z narzędziami',
    graphic: 'solenoidy',
    sections: [
      {
        heading: 'Kolejność naprawy',
        steps: [
          'Brak 12 V na złączu skrzyni: bezpiecznik, przewód zasilania, masa — to naprawia „tylko 3. bieg” bez otwierania skrzyni (tom 3, s. 7-139, 7-194).',
          'Złącze i wiązka: korozja pinów, olej w złączu, przetarcia przy ramie/wydechu; naprawa wiązki lutowaniem i koszulką, nie skrętką.',
          'Solenoid poza rezystancją z tabeli (T3): wymiana przy zdjętej misce; A/B to 24230298 wg katalogu strony, PC i TCC/TCC PWM dobieraj po roczniku i VIN.',
          'Śruby płyty sterującej i solenoidów dokręcaj 11 N·m (s. 7-25); nie przeciągaj śrub płyty — odkształcona płyta to wycieki wewnętrzne.',
          'Po naprawie: kasowanie kodów, jazda próbna, adaptacje od nowa (D3).',
        ],
      },
    ],
    partIds: ['solenoid-ab-24230298', 'solenoid-pc', 'solenoidy-tcc', 'filtr-tf289', 'plyn-dexron'],
    toolNames: ['Multimetr cyfrowy', 'Skaner OBD-II z danymi skrzyni na żywo'],
    links: [L.rozruch, L.p0748, L.p1860, L.momenty],
    answers: [
      { label: 'Pomiar rezystancji jeszcze raz', next: 'T3' },
      { label: 'Elektryka dobra, objaw mechaniczny', next: 'T1' },
      { label: 'Mapa solenoidów i kodów', next: 'D1' },
    ],
    sources: [`${GM99_3}, s. 7-35, s. 7-139, s. 7-194–7-195, s. 7-25`],
  },
  R3: {
    id: 'R3', kind: 'solution',
    title: 'P1870 / poślizg TCC — naprawa etapami',
    short: 'Poziom, solenoidy TCC/PWM, płyta i zawór regulatora, potem konwerter i sprzęgła.',
    level: 'warsztat',
    graphic: 'solenoidy',
    sections: [
      {
        heading: 'Etapy w kolejności manuala',
        steps: [
          'Potwierdź poślizg TCC na skanerze: zdrowy −20 do +50 obr./min, P1870 przy 130–800 obr./min przez 7 s (tom 3, s. 7-113–7-114). Zapisz freeze frame przed kasowaniem.',
          'Poziom i stan płynu na gorąco; serwis miski z oględzinami magnesu (T4).',
          'Solenoidy TCC i TCC PWM: rezystancje 21–26 Ω i 10–11 Ω przy 20 °C, uszczelnienia i osad (s. 7-35, 7-115).',
          'Solenoidy zmiany A/B i ich szczelność; potem płyta sterująca: zawieszony albo zużyty zawór regulatora TCC i jego gniazdo (s. 7-115).',
          'Dalej manual prowadzi do konwertera, pompy, uszczelnień wału turbiny, taśmy 2-4 oraz sprzęgieł forward i 3-4 (s. 7-116–7-117) — to już demontaż skrzyni.',
          'Weryfikacja po naprawie: jazda w OD z TCC, przepustnica 9–35%, poślizg −20 do +50 obr./min przez co najmniej 7 s i test P1870 zaliczony (s. 7-117).',
        ],
      },
      {
        heading: 'Czego nie robić',
        bullets: [
          'Nie kasuj P1870 „żeby zobaczyć, czy wróci” bez pomiaru poślizgu — wróci, a skrzynia w międzyczasie jeździ na maksymalnym ciśnieniu bez blokady.',
          'Nie wymieniaj konwertera jako pierwszego kroku: manual stawia go dopiero po solenoidach i płycie.',
        ],
      },
    ],
    codes: ['P1870', 'P0740', 'P1860'],
    partIds: ['solenoidy-tcc', 'solenoid-ab-24230298', 'konwerter', 'filtr-tf289', 'plyn-dexron'],
    toolNames: ['Skaner OBD-II z danymi skrzyni na żywo', 'Multimetr cyfrowy'],
    links: [L.p1870, L.p0740, L.p1860, L.karta60],
    answers: [
      { label: 'Pomiar poślizgu TCC', next: 'T1' },
      { label: 'Konwerter czy silnik — rozróżnienie', next: 'T6' },
      { label: 'Etap demontażu: remont czy wymiana', next: 'R7' },
    ],
    sources: [`${GM99_3}, s. 7-113–7-117 (DTC P1870)`],
  },
  R4: {
    id: 'R4', kind: 'solution',
    title: 'Brak biegów przy sprawnej elektryce — mechanika i hydraulika',
    short: 'Ciśnienie rozstrzyga: pompa/filtr czy sprzęgła.',
    level: 'warsztat',
    sections: [
      {
        heading: 'Rozwidlenie',
        bullets: [
          'Brak lub niskie ciśnienie liniowe: poziom, filtr i jego uszczelka, pompa, zawór regulatora — manualowa lista niskiego ciśnienia (tom 3, s. 7-136).',
          'Ciśnienie prawidłowe, brak napędu: sprzęgło forward, niskie sprzęgło jednokierunkowe, konwerter/stator, wał wejściowy — demontaż.',
          'Tylko wybrane biegi przy sprawnych solenoidach: taśma 2-4 i serwo (brak 2/4), sprzęgło 3-4 (brak/ślizg 3-4), zawory płyty (s. 7-137–7-140).',
          'Brak wstecznego: sprzęgło reverse input i lo/reverse, cięgno, zawór 2-3 (s. 7-140).',
        ],
      },
      {
        heading: 'Bezpieczeństwo decyzji',
        body: [
          'Skrzynia na mokro waży ok. 72–81 kg (s. 7-32). Demontaż tylko na podnośniku skrzyni, konwerter zabezpieczony przed wysunięciem z pompy, śruby konwertera przy montażu 60 N·m (s. 7-25).',
        ],
      },
    ],
    partIds: ['konwerter', 'filtr-tf289', 'plyn-dexron'],
    toolNames: ['Manometr ciśnienia ATF 0–300 psi z przyłączem', 'Podnośnik skrzyni / kobyłki i lewarek'],
    links: [L.karta60, L.momenty, L.diagnoza],
    answers: [
      { label: 'Test ciśnienia liniowego', next: 'T2' },
      { label: 'Miska i magnes jako dowód', next: 'T4' },
      { label: 'Remont, wymiana, konwerter — decyzja', next: 'R7' },
    ],
    sources: [`${GM99_3}, s. 7-136–7-144 (objawy), s. 7-32 (masa), s. 7-25 (momenty)`],
  },
  R5: {
    id: 'R5', kind: 'solution',
    title: 'Twarde zmiany — PC, wejścia i tryb maksymalnego ciśnienia',
    short: 'Najpierw kody i zasilanie PC, potem czujniki, na końcu płyta.',
    level: 'z narzędziami',
    graphic: 'cisnienie',
    sections: [
      {
        heading: 'Kolejność',
        steps: [
          'Kody: P1870, P0748 i kody obwodów solenoidów wprowadzają maksymalne ciśnienie — napraw przyczynę kodu, nie objaw (tom 3, s. 7-114, 7-195).',
          'Zasilanie i rezystancja PC: 3–5 Ω przy 20 °C; brak zasilania PC = maksymalne ciśnienie (s. 7-35, 7-195).',
          'Wejścia TPS/VSS/TFT/ECT na skanerze (T5); manual wiąże je wprost z twardymi zmianami (s. 7-137).',
          'Ciśnienie liniowe manometrem kontra prąd PC (T2): brak reakcji na prąd to PC/zawór regulatora, reakcja prawidłowa przy twardych zmianach to adaptacje albo mechanika akumulatorów.',
          'Po naprawie pozwól adaptacjom nauczyć się od nowa (D3) i dopiero oceniaj jakość zmian.',
        ],
      },
    ],
    codes: ['P0748', 'P1870'],
    partIds: ['solenoid-pc', 'vss-24203876'],
    toolNames: ['Skaner OBD-II z danymi skrzyni na żywo', 'Manometr ciśnienia ATF 0–300 psi z przyłączem', 'Multimetr cyfrowy'],
    links: [L.p0748, L.diyVss, L.karta60],
    answers: [
      { label: 'Test ciśnienia liniowego', next: 'T2' },
      { label: 'Wejścia komputera', next: 'T5' },
      { label: 'Adaptacje TAP', next: 'D3' },
    ],
    sources: [`${GM99_3}, s. 7-137, s. 7-195, s. 7-35, s. 7-114`],
  },
  R6: {
    id: 'R6', kind: 'solution',
    title: 'Przegrzanie ATF (P0218) — chłodzenie i przyczyna ciepła',
    short: 'Ciepło robi ślizganie i konwerter; chłodnica ma je oddać.',
    level: 'z narzędziami',
    sections: [
      {
        heading: 'Źródła ciepła i oddawania',
        bullets: [
          'Ślizgające sprzęgło albo brak blokady TCC grzeje płyn szybciej, niż chłodnica zdąży go schłodzić — napraw ślizganie, nie tylko chłodzenie.',
          'Chłodnica ATF w zbiorniku chłodnicy silnika: różowy płyn to płyn chłodniczy w ATF i wskazanie wymiany chłodnicy (tom 3, s. 7-121); por. przewodnik chłodzenia.',
          'Przewody chłodnicy: zagięcia, korozja, nieszczelne złączki; złączki 35–41 N·m, pierścienie zabezpieczające zawsze nowe przy demontażu przewodów (s. 7-24, 7-154–7-161).',
          'Poziom za wysoki pieni płyn, za niski odkrywa smok pompy na zakrętach — oba grzeją skrzynię.',
          'Holowanie i jazda w OD z ciągłym załączaniem/zwalnianiem TCC: ręczny zakres D ogranicza cykle blokady — praktyka eksploatacyjna, potwierdź temperaturą TFT na skanerze.',
        ],
      },
    ],
    codes: ['P0218'],
    partIds: ['chlodnica-atf', 'plyn-dexron'],
    toolNames: ['Skaner OBD-II z danymi skrzyni na żywo', 'Termometr IR (pirometr)'],
    links: [L.p0218, L.chlodzenie, L.karta60],
    answers: [
      { label: 'Ślizganie jako źródło ciepła', next: 'A1' },
      { label: 'P1870 i brak blokady', next: 'A2' },
      { label: 'Poziom i stan płynu', next: 'K1' },
    ],
    sources: [`${GM99_3}, s. 7-121 (różowy płyn), s. 7-154–7-161 (przewody chłodnicy)`],
  },
  R7: {
    id: 'R7', kind: 'solution',
    title: 'Remont, wymiana skrzyni, konwerter — decyzja na dowodach',
    short: 'Duże opiłki, ślizganie sprzęgieł i brak napędu kończą etap elektryki.',
    level: 'warsztat',
    sections: [
      {
        heading: 'Kiedy manual mówi „remont”',
        bullets: [
          'Duże kawałki metalu lub materiału w misce wymagają remontu skrzyni (tom 3, s. 7-121).',
          'Zanieczyszczony płyn po spuszczeniu w procedurze kontroli płynu też prowadzi do remontu i płukania chłodnicy (s. 7-121).',
          'Ślizganie konkretnego biegu przy prawidłowym ciśnieniu i elektryce to zużyte sprzęgło/taśma tego biegu (s. 7-138–7-140).',
        ],
      },
      {
        heading: 'Decyzje do podjęcia świadomie',
        bullets: [
          'Konwerter: przy remoncie zwykle nowy/regenerowany razem ze skrzynią, bo stary trzyma zanieczyszczony płyn i osad — praktyka warsztatowa; dobór po silniku i średnicy 245/298 mm (s. 7-32).',
          'Chłodnica i przewody: płukanie albo wymiana, inaczej osad wraca do nowej skrzyni; różowy płyn oznacza wymianę chłodnicy (s. 7-121).',
          'Skrzynia używana: nieznana historia, ten sam wiek uszczelnień — ryzyko oznacz wprost, wymagaj gwarancji rozruchowej i sprawdź RPO M30 oraz złącze rocznika.',
          'Po montażu: śruby konwertera 60 N·m, poziom na gorąco, adaptacje od nowa, jazda próbna z pomiarem poślizgu TCC (s. 7-25, 7-117, 7-122–7-124).',
        ],
      },
    ],
    partIds: ['konwerter', 'chlodnica-atf', 'uszczelka-konwertera-24202535', 'plyn-dexron', 'filtr-tf289'],
    toolNames: ['Podnośnik skrzyni / kobyłki i lewarek', 'Skaner OBD-II z danymi skrzyni na żywo'],
    links: [L.karta60, L.karta80, L.momenty, L.pojemnosci],
    answers: [
      { label: 'Dowód z miski jeszcze raz', next: 'T4' },
      { label: 'Czy 4L80-E byłaby lepsza? Różnice', next: 'Z1' },
      { label: 'Serwis po montażu: płyn i filtr', next: 'R1' },
    ],
    sources: [`${GM99_3}, s. 7-121 (remont), s. 7-138–7-140, s. 7-32, s. 7-25`],
  },
  R8: {
    id: 'R8', kind: 'solution',
    title: 'Wycieki ATF — miska, przewody, uszczelka konwertera, simering',
    short: 'Najpierw umyj i znajdź źródło; ATF wędruje po obudowie.',
    level: 'z narzędziami',
    graphic: 'miska',
    sections: [
      {
        heading: 'Mapa wycieków',
        bullets: [
          'Miska: uszczelka i śruby 11 N·m; przeciągnięte śruby wyginają kołnierz miski i wyciek wraca — praktyka warsztatowa zgodna z momentem manuala (tom 3, s. 7-25).',
          'Przewody chłodnicy i złączki: 35–41 N·m, pierścienie zabezpieczające jednorazowe (s. 7-24, 7-154–7-161).',
          'Przód skrzyni (dzwon): uszczelka konwertera 24202535 wg katalogu strony albo szyjka konwertera; skrzynia idzie w dół, więc potwierdź źródło barwnikiem UV lub dokładnym myciem — metoda warsztatowa.',
          'Tył: simering wału wyjściowego / obudowy przedłużającej; sprawdź też luz wału i odpowietrznik przy przegrzaniu.',
          'Złącze elektryczne: olej w złączu to nieszczelność przelotki wiązki, potrafi też robić kody solenoidów.',
          'Po naprawie poziom na gorąco i kontrola po jeździe próbnej (s. 7-121–7-122).',
        ],
      },
    ],
    partIds: ['uszczelka-miski-tos18663', 'uszczelka-konwertera-24202535', 'chlodnica-atf', 'plyn-dexron'],
    toolNames: ['Klucz dynamometryczny ok. 10–60 N·m', 'Długi lejek do ATF'],
    links: [L.diyFiltr, L.momenty, L.pojemnosci],
    answers: [
      { label: 'Poziom po naprawie — procedura', next: 'K1' },
      { label: 'Serwis miski przy okazji', next: 'R1' },
      { label: 'Przegrzanie wyrzuca płyn odpowietrznikiem', next: 'R6' },
    ],
    sources: [`${GM99_3}, s. 7-25, s. 7-24, s. 7-129–7-131 (diagnoza wycieków), s. 7-154–7-161`],
  },
};
