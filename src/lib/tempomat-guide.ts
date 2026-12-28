import type { GuideGraphic, GuideNode, GuidePart, GuideTool, GuideValue } from './guide-tree';

/**
 * Przewodnik Tempomat (cruise control) GMT400 — drzewko decyzyjne.
 * Zakres: diagnoza i naprawa fabrycznego tempomatu K34 — benzyna z modułem
 * ze silnikiem krokowym i linką przepustnicy oraz diesel 6.5 DS4, gdzie
 * funkcję modułu przejmuje PCM. Dokładka tempomatu do auta bez K34 jest
 * tylko wstępem; konwersje opisuje przewodnik historii i wersji.
 * Fakty: manuale GM otwarte w sesji budowy 25.12.2026 — 1999 tom 4
 * (8-814–8-841), 1999 tom 3 diesel (6-1782–6-1787, 6-1844), 1996 ks. 2
 * (tabela objawów i testy próbnikiem, opis własnymi słowami), katalog
 * części 1988–1991 (grupy 3.880–3.887, RPO K34) oraz forum gmt400.com
 * (opinie właścicieli, streszczone własnymi słowami, z linkami na stronie).
 * Części: wyłącznie wyszukiwanie Amazon przez centralny helper affiliate (tag tylko dla rynku, dla którego go ustawiono), bez ASIN
 * i bez cen (nie zweryfikowano konkretnych produktów w tej sesji).
 * Numery GM podano tylko tam, gdzie widnieją w otwartych źródłach.
 */

export const TEMPOMAT_GRAPHICS: Record<string, GuideGraphic> = {
  'uklad-stepper': {
    id: 'uklad-stepper', src: '/tempomat-illustrations/uklad-stepper.svg',
    alt: 'Schemat blueprint układu tempomatu GMT400 benzyna: moduł ze silnikiem krokowym na ścianie grodziowej, linka do dźwigni przepustnicy, manetka przy kolumnie, włącznik stopu przy pedale i sygnał prędkości VSS',
    plate: 'Plansza 1', view: 'Układ: moduł stepper i linka',
    caption: 'Benzyna: moduł na ścianie grodziowej nawija linkę przepustnicy silnikiem krokowym. Diesel 6.5 DS4 nie ma tego modułu ani linki — tempomatem steruje PCM przez pompę wtryskową.',
    legend: ['Moduł tempomatu ze stepperem (ściana grodziowa)', 'Linka tempomatu do dźwigni przepustnicy', 'Manetka multifunction: ON/OFF, SET/COAST, RESUME/ACCEL', 'Włącznik stopu i sygnał prędkości VSS 4000 PPM'],
  },
  'manetka-przewody': {
    id: 'manetka-przewody', src: '/tempomat-illustrations/manetka-przewody.svg',
    alt: 'Schemat blueprint manetki multifunction GMT400: cienkie przewody tempomatu łamiące się przy zagięciu przy kolumnie kierownicy i złącze pod deską',
    plate: 'Plansza 2', view: 'Manetka i łamiące się przewody',
    caption: 'W rocznikach do ok. 1994 najczęstsza przyczyna to cienkie przewody manetki łamiące się w środku izolacji przy zagięciu — z zewnątrz wyglądają dobrze, przerywają przy ruchu kierunkowskazu i regulacji kolumny.',
    legend: ['Manetka: suwak OFF–ON–R/A i przycisk SET/COAST', 'Zagięcie przewodów przy kolumnie — miejsce łamania', 'Wiązka manetki prowadzona w kolumnie', 'Złącze pod deską (późne roczniki C266) do testu'],
  },
  'wlacznik-stopu': {
    id: 'wlacznik-stopu', src: '/tempomat-illustrations/wlacznik-stopu.svg',
    alt: 'Schemat blueprint pedału hamulca GMT400 z włącznikiem stopu o dwóch kontaktach: jeden normalnie otwarty do świateł stop i kontroli, drugi normalnie zamknięty do zwalniania tempomatu i TCC',
    plate: 'Plansza 3', view: 'Włącznik stopu: dwa kontakty',
    caption: 'Jeden włącznik, dwa niezależne kontakty. Światła stop mogą działać, a kontakt tempomatu/TCC być martwy — i odwrotnie. Dlatego „stop świeci” nie kończy diagnostyki.',
    legend: ['Pedał hamulca i cięgło serwa', 'Włącznik stopu na górze pedału (1999)', 'Kontakt NO: światła stop, obwód 17 (kontrola)', 'Kontakt NC: zwalnianie tempomatu/TCC, obwód 420'],
  },
  'linka-regulacja': {
    id: 'linka-regulacja', src: '/tempomat-illustrations/linka-regulacja.svg',
    alt: 'Schemat blueprint linki tempomatu GMT400: koralik linki w klamrze taśmy modułu, regulator luzu linki i dźwignia przepustnicy z luzem 0,0–1,0 mm',
    plate: 'Plansza 4', view: 'Linka i regulacja luzu',
    caption: 'Za duży luz linki daje opóźnione załączenie, utratę prędkości na podjazdach i falowanie. Manual 1999: luz ma ustawiać się sam w zakresie 0,0–1,0 mm przy montażu.',
    legend: ['Koralik linki w klamrze taśmy modułu', 'Regulator luzu: języczki i tłoczek blokujący', 'Pancerz linki w uchwycie silnika i modułu', 'Dźwignia przepustnicy: luz 0,0–1,0 mm'],
  },
};

export const TEMPOMAT_PARTS: GuidePart[] = [
  { id: 'modul-stepper', name: 'Moduł tempomatu ze stepperem (benzyna)', number: '25074400', gmNumber: '25074400', fitment: 'katalog 1988–1991: benzyna LB4/L03/L05/L19 z K34; późniejsze roczniki potwierdź numer po VIN/roczniku', search: '25074400 cruise control module GM truck', note: 'NIEPEWNOŚĆ: numer z katalogu 1988–1991; nie kupuj modułu do późnego rocznika po samym zdjęciu.' },
  { id: 'modul-diesel-early', name: 'Moduł tempomatu diesel 6.2 (wczesny)', number: '25074415', gmNumber: '25074415', fitment: 'katalog 1988–1991: diesel 6.2 LH6/LL4 z K34; diesel 6.5 DS4 modułu nie ma — steruje PCM', search: '25074415 cruise control module GM diesel', note: 'Do 6.5 DS4 nie szukaj modułu tempomatu — diagnozuj PCM, manetkę i włącznik stopu.' },
  { id: 'linka-tempomatu', name: 'Linka tempomatu do przepustnicy', number: '15622323', gmNumber: '15622323', fitment: 'katalog: 1989–1990 benzyna K34; 1991 benzyna 15607070, diesel 6.2 15622324 — potwierdź rocznik i silnik', search: '15622323 cruise control cable GM truck', note: 'Długość i końcówki różnią się silnikiem; porównaj starą linkę przed zakupem.' },
  { id: 'wlacznik-release-early', name: 'Włącznik zwalniający tempomat (hamulec/sprzęgło, wczesny)', number: '14094368', gmNumber: '14094368', fitment: 'katalog 1988–1991, grupa 3.883; późniejsze roczniki mają inny włącznik stopu — potwierdź kształt i złącze', search: '14094368 cruise control release switch GM', note: 'W rocznikach 1988–1993 włącznik przy pedale bywa regulowany — najpierw regulacja, potem wymiana (forum).' },
  { id: 'manetka-cruise', name: 'Manetka multifunction z tempomatem', number: 'multifunction stalk cruise', fitment: 'wg rocznika i funkcji: cruise, wycieraczki przerywane, światła; do ok. 1994 osobna wiązka manetki, później złącze kolumny', search: 'GMT400 multifunction turn signal stalk cruise control', note: 'Kilka wersji manetki — porównaj złącze, funkcje i długość wiązki; używana może mieć te same połamane przewody.' },
  { id: 'wlacznik-stopu-pozny', name: 'Włącznik świateł stopu / TCC / tempomatu (późny)', number: 'stoplamp switch cruise TCC', fitment: 'późne GMT400, włącznik na górze pedału hamulca; potwierdź rocznik i liczbę pinów', search: 'GMT400 stoplamp brake light switch cruise TCC', note: 'Dwa kontakty w jednej obudowie; wymiana nie zwalnia z testu obwodów 17 i 420.' },
  { id: 'zlacze-modulu', name: 'Złącze modułu tempomatu 10-pin Metri-Pack 150', number: '12065425', gmNumber: '12065425', fitment: 'manual 1999, widok złącza modułu: 10 Way F Metri-Pack 150 Series (BLK)', search: '12065425 Metri-Pack 150 connector 10 way', note: 'Do naprawy skorodowanych pinów; piny i uszczelki dobierz do przekroju przewodu.' },
  { id: 'bezpieczniki', name: 'Bezpieczniki CRUISE / BRAKE / STOP-HAZ', number: '10A / 20A blade fuse', fitment: 'manual 1999: CRUISE nr 6 = 10 A, BRAKE nr 18 = 10 A, STOP/HAZ nr 1 = 20 A; typ bezpiecznika potwierdź w skrzynce swojego rocznika', search: 'automotive blade fuses 10A 20A assortment', note: 'Nigdy nie wkładaj większego bezpiecznika — spalony oznacza zwarcie do znalezienia.' },
];

export const TEMPOMAT_TOOLS: GuideTool[] = [
  { name: 'Próbnik napięcia (test light) 12 V', search: 'automotive test light 12v', note: 'Podstawa tabel GM: zasilanie, masa i sygnały manetki pod obciążeniem próbnikiem.' },
  { name: 'Multimetr cyfrowy', search: 'digital multimeter automotive', note: 'Ciągłość manetki, napięcia obwodów 17/420, sygnał VSS; zakres omów do testu włącznika.' },
  { name: 'Skaner OBD-II z danymi na żywo (diesel/1996+)', search: 'OBD2 scanner live data GM enhanced', note: 'Diesel 6.5: kody P0567/P0568/P0571 i podgląd przełączników tempomatu w PCM.' },
  { name: 'Środek do czyszczenia styków (contact cleaner)', search: 'electrical contact cleaner DeoxIT', note: 'Forum: czasem ożywia styki manetki; musi być bezpieczny dla plastiku manetki.' },
  { name: 'Szczypce do pierścieni osadczych (snap ring)', search: 'snap ring pliers small', note: 'Forum: okrągły klips włącznika stopu ok. 1996 zdejmuje się delikatnie takimi szczypcami.' },
  { name: 'Długie przewody pomiarowe z krokodylkami', search: 'multimeter test leads alligator clips long', note: 'Pomiar od złącza modułu do złącza kolumny bez rozbierania połowy deski.' },
];

export const TEMPOMAT_VALUES: GuideValue[] = [
  { label: 'Minimalna prędkość załączenia', value: 'nie załączy poniżej 40 km/h (25 mph); test drogowy GM powyżej 25 mph, SET trzymaj 2 s', source: 'GM 1999 tom 4, s. 8-822 (system check) i 8-840' },
  { label: 'Tap-up / tap-down', value: 'krótkie naciśnięcie <1 s = ±1,6 km/h (1 mph); dłuższe = przyspieszanie / zwalnianie do puszczenia', source: 'GM 1999 tom 4, s. 8-840–8-841' },
  { label: 'Sygnał prędkości do modułu', value: '4000 PPM (impulsów na milę) z VCM, obwód 817 (DK GRN/WHT), orientacyjnie 0–5 V RMS miernikiem o wysokiej impedancji', source: 'GM 1999 tom 4, s. 8-839 i 8-841' },
  { label: 'Bezpieczniki (1999)', value: 'CRUISE nr 6 = 10 A (moduł i manetka), BRAKE nr 18 = 10 A, STOP/HAZ nr 1 = 20 A', source: 'GM 1999 tom 4, skrzynka IP s. 8-449; obwody 8-840–8-841' },
  { label: 'Piny modułu benzyna (1999)', value: 'A ON 397 GRY · B SET 84 DK BLU · C RESUME 87 GRY/BLK · D hamulec 420 PPL (automat) / sprzęgło 379 BRN/WHT (manual) · E masa 451 BLK/WHT · F zasilanie 41 BRN · G stop 17 WHT · J engaged 396 LT BLU/BLK · K VSS 817 DK GRN/WHT', source: 'GM 1999 tom 4, s. 8-821 (widok złącza 12065425)' },
  { label: 'Luz linki tempomatu', value: '0,0–1,0 mm (0,0–0,04 cala), ustawia się sam przy montażu; regulacja tłoczkiem regulatora', source: 'GM 1999 tom 4, s. 8-838' },
  { label: 'Moment śrub modułu do ściany grodziowej', value: '5 N·m (44 lb·in)', source: 'GM 1999 tom 4, s. 8-814 i 8-830' },
  { label: 'Diesel 6.5: kody i blokady', value: 'P0567 RESUME, P0568 SET (sygnał >25,5 s), P0571 włącznik hamulca; PCM blokuje tempomat m.in. poniżej 25 mph (rozłącza przy 20 mph), na 4LO, przy kodach APP i trybie Back Up Fuel', source: 'GM 1999 tom 3, s. 6-1782–6-1787 i 6-1844' },
  { label: 'RPO tempomatu', value: 'K34 (katalog 1988–1991, grupy 3.880–3.887); brak K34 na SPID = auto fabrycznie bez tempomatu albo dokładka', source: 'Katalog części GM 1988–1991, grupy 3.880–3.887' },
];

const SRC99 = 'GM 1999 C/K Truck Service Manual, tom 4, Cruise Control s. 8-814–8-841 (otwarty w sesji 25.12.2026)';
const SRC99D = 'GM 1999, tom 3, diesel 6.5: kody P0567/P0568/P0571 s. 6-1782–6-1787 i Cruise Control Diagnosis s. 6-1844';
const SRC96 = 'GM 1996 C/K Truck Service Manual, ks. 2: tabela objawów tempomatu i testy próbnikiem (opis własnymi słowami)';
const SRC_CAT = 'Katalog części GM Light Trucks 1988–1991, grupy 3.880–3.887 (RPO K34, numery modułu/linki/włącznika)';
const SRC_FORUM = 'Forum gmt400.com, wątki o tempomacie (opinie właścicieli, streszczone własnymi słowami, sesja 25.12.2026)';

export const TEMPOMAT_START = 'S';

export const TEMPOMAT_NODES: Record<string, GuideNode> = {
  S: {
    id: 'S', kind: 'start', title: 'Co robi tempomat Twojego GMT400?', short: 'Wybierz objaw. Najpierw hamulec i manetka, moduł na końcu — tak prowadzą tabele GM.',
    graphic: 'uklad-stepper',
    sections: [
      { heading: 'Dwa układy, jedna manetka', body: [
        'Benzyna (i wczesny diesel 6.2): moduł ze silnikiem krokowym na ścianie grodziowej nawija linkę przepustnicy. Dostaje komendy z manetki, sygnał prędkości 4000 PPM z VCM i dwa sygnały z włącznika stopu.',
        'Diesel 6.5 DS4: modułu ani linki nie ma. Manetka idzie wprost do PCM, a prędkość trzyma elektroniczna pompa wtryskowa. Dlatego w dieslu szukasz kodów P0567/P0568/P0571, a w benzynie mierzysz piny modułu.',
      ] },
      { heading: 'Zanim zaczniesz', bullets: [
        'Tempomat nie załączy się poniżej 40 km/h (25 mph) — testuj w trasie, nie na parkingu.',
        'Po każdym włączeniu zapłonu moduł musi raz zobaczyć naciśnięcie hamulca („brake before cruise”), a RESUME działa dopiero po pierwszym SET w danym cyklu.',
        'Jeśli tempomat NIE rozłącza się hamulcem, nie używaj go do naprawy — to objaw bezpieczeństwa, zacznij od niego.',
      ] },
    ],
    links: [
      { href: '/diagnoza', label: 'Diagnoza objawów' },
      { href: '/schematy', label: 'Bezpieczniki' },
      { href: '/kody-obd', label: 'Kody OBD' },
      { href: '/narzedzia/rpo', label: 'Dekoder RPO (K34)' },
    ],
    answers: [
      { label: 'W ogóle się nie włącza / nie trzyma SET', next: 'A1' },
      { label: 'Włącza się, ale wypada po chwili lub na nierównościach', next: 'A2' },
      { label: 'Nie trzyma prędkości: traci na podjazdach, faluje', next: 'A3' },
      { label: 'SET działa, RESUME / tap-up nie działa', next: 'A4' },
      { label: 'NIE rozłącza się hamulcem lub sprzęgłem', next: 'A5' },
      { label: 'Diesel 6.5 / mam kody P0567, P0568, P0571', next: 'A6' },
      { label: 'Auto nie ma tempomatu — chcę dołożyć', next: 'A7' },
      { label: 'Działa tylko czasem: po kierunkowskazie, tilt, wstrząsie', next: 'A8' },
      { label: 'Jak działa układ i który mam?', next: 'O1' },
    ],
    sources: [SRC99, SRC99D, SRC_CAT],
  },
  A1: {
    id: 'A1', kind: 'question', title: 'Tempomat w ogóle się nie włącza', short: 'Kolejność GM: warunki załączenia, bezpieczniki, hamulec, manetka, VSS — moduł ostatni.',
    sections: [
      { heading: 'Wyklucz warunki, nie usterkę', bullets: [
        'Prędkość powyżej 40 km/h, suwak ON, SET przytrzymany ok. 2 s (test drogowy GM).',
        'Hamulec naciśnięty choć raz po włączeniu zapłonu — bez tego moduł nie przyjmie SET.',
        'RESUME jako pierwszy przycisk po zapłonie/OFF nie zadziała z założenia („set to get cruise”).',
        'Diesel: dodatkowo 4LO, kody APP i tryb Back Up Fuel blokują tempomat w PCM.',
      ] },
      { heading: 'Najczęstsze przyczyny z tabel i forum', body: ['Spalony bezpiecznik CRUISE/BRAKE/STOP-HAZ, włącznik stopu (kontakt tempomatu martwy mimo świecących świateł stop), połamane przewody manetki w rocznikach do ok. 1994, brak sygnału VSS. Moduł stepper psuje się rzadziej, niż się go wymienia.'] },
    ],
    links: [{ href: '/schematy', label: 'Bezpieczniki' }, { href: '/diy/wymiana-wlacznika-stop', label: 'DIY: wymiana włącznika stopu' }],
    answers: [
      { label: 'Test drogowy krok po kroku (system check)', next: 'C1' },
      { label: 'Bezpieczniki, zasilanie i masa modułu', next: 'C2' },
      { label: 'Włącznik stopu: dwa kontakty', next: 'C4' },
      { label: 'Manetka i jej przewody', next: 'C3' },
      { label: 'Plan: nie włącza się', next: 'R1' },
    ],
    sources: [SRC99, SRC96, SRC_FORUM],
  },
  A2: {
    id: 'A2', kind: 'question', title: 'Włącza się, ale wypada', short: 'Wypadanie to zwykle chwilowa utrata sygnału: hamulec, manetka, złącza albo VSS.',
    sections: [
      { heading: 'Czytaj okoliczności wypadania', bullets: [
        'Po przejechaniu kilku–kilkunastu kilometrów: tabela GM 1996 każe sprawdzić opór włącznika hamulca; powyżej 5 Ω wymiana włącznika.',
        'Na wybojach: luźne złącza inline, a gdy to nie to — włącznik TCC/stopu.',
        'Po kierunkowskazie lub regulacji kolumny (tilt): wiązka kolumny i przewody manetki.',
        'Przy lekkim dotknięciu pedału hamulca nogą: włącznik stopu na granicy przełączania; forum opisuje test podniesienia pedału stopą w trasie jako wskazówkę, nie naprawę.',
      ] },
    ],
    links: [{ href: '/poradniki/elektryka-masy', label: 'Przewodnik: elektryka i masy' }],
    answers: [
      { label: 'Włącznik stopu: pomiar obwodów 17 i 420', next: 'C4' },
      { label: 'Manetka i wiązka kolumny', next: 'C3' },
      { label: 'Sygnał prędkości VSS', next: 'C6' },
      { label: 'Plan: wypada', next: 'R2' },
    ],
    sources: [SRC96, SRC99, SRC_FORUM],
  },
  A3: {
    id: 'A3', kind: 'question', title: 'Nie trzyma prędkości, faluje, traci na podjazdach', short: 'Najpierw luz i swoboda linki; na zjeździe tempomat nie hamuje — to normalne.',
    graphic: 'linka-regulacja',
    sections: [
      { heading: 'Co mówi tabela objawów GM 1996', bullets: [
        'Traci prędkość / traci na podjazdach / zyskuje lub traci przy załączeniu: sprawdź regulację linki tempomatu.',
        'Falowanie (surge): najpierw ta sama tabela diagnostyczna co przy braku działania, potem prowadzenie wiązki przy przewodach zapłonowych i regulacja linki.',
        'Zyskuje prędkość na zjazdach: układ nie potrafi hamować autem — to ograniczenie konstrukcji, nie usterka.',
        'Holowanie i strome podjazdy wpływają na pracę tempomatu; przy przyczepie licz się z redukcjami skrzyni.',
      ] },
    ],
    links: [{ href: '/poradniki/skrzynia-4l60e', label: 'Przewodnik: skrzynia 4L60-E' }, { href: '/poradniki/zaplon', label: 'Przewodnik: zapłon' }],
    answers: [
      { label: 'Linka: luz 0,0–1,0 mm i regulacja', next: 'C7' },
      { label: 'Moduł stepper: kiedy go obwiniać', next: 'C8' },
      { label: 'Plan: nie trzyma prędkości', next: 'R3' },
    ],
    sources: [SRC96, SRC99],
  },
  A4: {
    id: 'A4', kind: 'question', title: 'SET działa, RESUME / tap-up nie działa', short: 'Osobny obwód RESUME (87 GRY/BLK): manetka, przewód albo moduł/PCM.',
    sections: [
      { heading: 'Najpierw zasada działania', body: ['RESUME wraca do zapamiętanej prędkości tylko, gdy tempomat był załączony i rozłączony hamulcem. Po wyłączeniu suwakiem OFF albo zapłonu pamięć znika i RESUME nie ma do czego wracać — najpierw SET. Tap-up to krótkie (<1 s) przesunięcie suwaka w R/A: +1,6 km/h na każde stuknięcie.'] },
      { heading: 'Jeśli zasada nie tłumaczy objawu', bullets: [
        'Benzyna: próbnik na pinie C modułu (obwód 87) przy trzymanym R/A — brak napięcia kieruje do manetki/przewodu, obecne napięcie do modułu.',
        'Diesel: P0567 oznacza sygnał RESUME dłuższy niż 25,5 s (zwarty/zakleszczony przełącznik) i PCM blokuje tempomat.',
        'W rocznikach do ok. 1994 pojedynczy połamany przewód manetki potrafi zabić tylko jedną funkcję.',
      ] },
    ],
    codes: ['P0567'],
    links: [{ href: '/kody-obd/p0567', label: 'Kod P0567' }],
    answers: [
      { label: 'Manetka: test sygnałów ON / SET / RESUME', next: 'C3' },
      { label: 'Pomiary próbnikiem na module krok po kroku', next: 'C10' },
      { label: 'Plan: manetka', next: 'R4' },
    ],
    sources: [SRC99, SRC99D, SRC96],
  },
  A5: {
    id: 'A5', kind: 'question', title: 'Tempomat NIE rozłącza się hamulcem', short: 'Objaw bezpieczeństwa: nie używaj tempomatu do naprawy. Szukaj zwarcia obwodu 420/17.',
    graphic: 'wlacznik-stopu',
    sections: [
      { heading: 'Bezpieczeństwo najpierw', body: ['Wyłącz tempomat suwakiem OFF i nie załączaj go do czasu naprawy. Rozłączenie hamulcem to podstawowa funkcja bezpieczeństwa: kontakt NC włącznika stopu ma zdjąć napięcie z obwodu 420 po naciśnięciu pedału, a kontakt NO ma podać napięcie na obwód 17. Jeśli napięcie na 420 zostaje po naciśnięciu hamulca, moduł/PCM „nie widzi” hamowania.'] },
      { heading: 'Gdzie szukać', bullets: [
        'Zwarcie do napięcia przewodu 420 (PPL) albo 379 (BRN/WHT, manual) między włącznikiem a modułem/PCM.',
        'Włącznik stopu zakleszczony lub źle ustawiony; w dieslu dodatkowo kod P0571, gdy kontakty się nie zgadzają.',
        'Sprzęgło (manual): włącznik CPP ma przerywać obwód 379 po naciśnięciu sprzęgła.',
      ] },
    ],
    codes: ['P0571'],
    links: [{ href: '/poradniki/hamulce-abs', label: 'Przewodnik: hamulce i ABS' }, { href: '/diy/wymiana-wlacznika-stop', label: 'DIY: wymiana włącznika stopu' }],
    answers: [
      { label: 'Włącznik stopu: pomiar obwodów 17 i 420', next: 'C4' },
      { label: 'Włącznik sprzęgła CPP (manual)', next: 'C5' },
      { label: 'Plan: włącznik stopu i sprzęgła', next: 'R5' },
    ],
    sources: [SRC99, SRC99D],
  },
  A6: {
    id: 'A6', kind: 'question', title: 'Diesel 6.5: tempomat i kody PCM', short: 'Bez modułu i linki: manetka → PCM → pompa DS4. Zacznij od kodów.',
    sections: [
      { heading: 'Kody, które blokują tempomat', bullets: [
        'P0567 — obwód RESUME: sygnał dłuższy niż 25,5 s, PCM odrzuca wejścia tempomatu.',
        'P0568 — obwód SET: ta sama zasada dla przycisku SET/COAST.',
        'P0571 — włącznik hamulca: kontakty NO i NC nie zgadzają się przez 10 minut albo nie przełączają przy 6 hamowaniach w cyklu; może też wpływać na TCC.',
        'P0501 — wydajność obwodu VSS w dieslu; bez wiarygodnej prędkości PCM nie załączy tempomatu.',
      ] },
      { heading: 'Warunki blokady bez kodu tempomatu', body: ['Manual 1999 tom 3: prędkość poniżej 25 mph (rozłączenie przy 20 mph), napęd 4LO, kod trybu Back Up Fuel, więcej niż jeden kod czujnika pedału przyspieszenia APP, zakleszczony włącznik sprzęgła.'] },
    ],
    codes: ['P0567', 'P0568', 'P0571', 'P0501'],
    links: [{ href: '/poradniki/diesel-65', label: 'Przewodnik: diesel 6.5' }, { href: '/poradniki/skaner-diagnostyczny', label: 'Przewodnik: skaner diagnostyczny' }],
    answers: [
      { label: 'Diesel: diagnostyka PCM krok po kroku', next: 'C9' },
      { label: 'Włącznik stopu: dwa kontakty', next: 'C4' },
      { label: 'Plan: diesel i kody', next: 'R6' },
    ],
    sources: [SRC99D, SRC99],
  },
  A7: {
    id: 'A7', kind: 'question', title: 'Dokładka tempomatu do auta bez K34', short: 'Możliwa z dawcą, ale to komplet: manetka, moduł, linka, włączniki, wiązka i sygnał VSS.',
    sections: [
      { heading: 'Sprawdź, co masz', bullets: [
        'SPID/RPO: K34 oznacza fabryczny tempomat; brak K34 przy obecnej manetce z cruise sugeruje wcześniejszą dokładkę albo wymianę manetki.',
        'Benzyna potrzebuje modułu stepper, linki pod silnik, manetki z wiązką, włącznika stopu z kontaktem tempomatu i sygnału 4000 PPM z VCM/DRAC.',
        'Diesel 6.5 DS4: funkcja siedzi w PCM, ale manetka, włączniki i wiązka nadal muszą istnieć; kalibracja PCM może wymagać tempomatu.',
        'NIEPEWNOŚĆ: kompletność wiązki kabinowej różni się rocznikiem i wyposażeniem — bez schematu swojego rocznika nie obiecuj „plug and play”.',
      ] },
    ],
    links: [
      { href: '/poradniki/historia-wersje-konwersje', label: 'Przewodnik: historia, wersje i konwersje' },
      { href: '/narzedzia/rpo', label: 'Dekoder RPO (K34)' },
      { href: '/poradniki/zamiennosc', label: 'Przewodnik: zamienność części' },
    ],
    answers: [
      { label: 'Jak działa układ i który mam?', next: 'O1' },
      { label: 'Plan: dokładka z dawcy', next: 'R7' },
    ],
    sources: [SRC_CAT, SRC99],
  },
  A8: {
    id: 'A8', kind: 'question', title: 'Działa tylko czasem', short: 'Przerywanie po ruchu kolumny, kierunkowskazie lub wstrząsie to wiązka, nie moduł.',
    graphic: 'manetka-przewody',
    sections: [
      { heading: 'Wskazówki z tabeli GM 1996 i forum', bullets: [
        'Wypada po kierunkowskazie/tilt: sprawdź i napraw wiązkę kolumny kierownicy.',
        'Wypada na wybojach: złącza inline (kontakt pinów), potem włącznik TCC/stopu.',
        'Przewód częściowo połamany w izolacji potrafi przejść test ciągłości bez obciążenia, a przerywać pod prądem — GM każe mierzyć spadek napięcia przy pracującym układzie.',
        'Forum: przewody manetki łamią się przy zagięciu, bo pracują przy każdym użyciu kierunkowskazu; uszkodzenie bywa niewidoczne z zewnątrz.',
      ] },
    ],
    links: [{ href: '/poradniki/elektryka-masy', label: 'Przewodnik: elektryka i masy' }, { href: '/poradniki/wycieraczki', label: 'Przewodnik: wycieraczki (manetka)' }],
    answers: [
      { label: 'Manetka: test z poruszaniem wiązką', next: 'C3' },
      { label: 'Włącznik stopu i złącza', next: 'C4' },
      { label: 'Plan: wypada / przerywa', next: 'R2' },
    ],
    sources: [SRC96, SRC_FORUM],
  },
  O1: {
    id: 'O1', kind: 'info', title: 'Jak działa tempomat GMT400 i który masz?', short: 'Benzyna: stepper + linka. Diesel 6.5 DS4: PCM. Rozpoznaj po silniku i RPO K34.',
    graphic: 'uklad-stepper',
    sections: [
      { heading: 'Benzyna i wczesny diesel 6.2', body: ['Moduł na ścianie grodziowej (lewa tylna część komory silnika w manualu 1999) zawiera elektronikę i silnik krokowy. Stepper obraca bęben, na który nawinięta jest linka przepustnicy; po wyłączeniu linka chodzi swobodnie z pedałem gazu. Moduł dostaje: zasilanie z bezpiecznika CRUISE (obwód 41), masę 451, sygnały manetki ON 397 / SET 84 / RESUME 87, dwa sygnały hamulca 420 i 17, sygnał prędkości 817 (4000 PPM z VCM) i wysyła do VCM sygnał załączenia 396, który może wpływać na zmiany biegów.'] },
      { heading: 'Diesel 6.5 DS4', body: ['Manetka jest wpięta wprost w PCM, prędkość PCM bierze z bufora VSS, a prędkość trzyma sterowaniem pompy wtryskowej. Nie ma modułu na ścianie ani linki do przepustnicy, bo diesel nie ma przepustnicy w sensie benzynowym.'] },
      { heading: 'Identyfikacja', bullets: [
        'RPO K34 na naklejce SPID = fabryczny tempomat (katalog 1988–1991).',
        'Silniki benzynowe przewodnika: L35 4.3, L30 5.0, L31 5.7, L29 7.4 oraz TBI LB4/L03/L05/L19.',
        'Brak podciśnieniowego servo jak w starszych GM: GMT400 używa modułu stepper z linką — nie szukaj wężyków podciśnienia tempomatu.',
      ] },
    ],
    links: [
      { href: '/silniki/5-7-vortec-l31', label: 'Silnik 5.7 Vortec L31' },
      { href: '/silniki/7-4-vortec-l29', label: 'Silnik 7.4 Vortec L29' },
      { href: '/silniki/5-0-vortec-l30', label: 'Silnik 5.0 Vortec L30' },
      { href: '/silniki/4-3-vortec-l35', label: 'Silnik 4.3 Vortec L35' },
      { href: '/poradniki/tbi', label: 'Przewodnik: TBI 1988–1995' },
      { href: '/poradniki/diesel-65', label: 'Przewodnik: diesel 6.5' },
      { href: '/narzedzia/rpo', label: 'Dekoder RPO (K34)' },
    ],
    answers: [
      { label: 'Obsługa: SET, RESUME, tap, limity', next: 'O2' },
      { label: 'Test drogowy krok po kroku', next: 'C1' },
      { label: 'Mity i bezpieczeństwo', next: 'M1' },
    ],
    sources: [SRC99, SRC99D, SRC_CAT],
  },
  O2: {
    id: 'O2', kind: 'info', title: 'Obsługa: SET, RESUME, tap-up/down i limity', short: 'Powyżej 40 km/h, najpierw hamulec, najpierw SET. Tap to ±1,6 km/h.',
    sections: [
      { heading: 'Załączenie', steps: [
        'Po włączeniu zapłonu naciśnij raz hamulec — moduł/PCM musi zobaczyć zmianę stanu włącznika stopu.',
        'Suwak manetki w ON, prędkość powyżej 40 km/h (25 mph).',
        'Przytrzymaj SET/COAST ok. 2 s (test GM) i puść pedał gazu — auto ma trzymać prędkość z chwili puszczenia przycisku.',
      ] },
      { heading: 'Zmiana prędkości i pamięć', bullets: [
        'Tap-up: krótkie R/A (<1 s) = +1,6 km/h; tap-down: krótkie SET = −1,6 km/h; powtarzaj stuknięcia.',
        'Dłuższe trzymanie R/A przyspiesza, dłuższe SET zwalnia (coast); po puszczeniu nowa prędkość staje się zadaną.',
        'Hamulec/sprzęgło rozłącza z pamięcią — RESUME wraca do zadanej. Suwak OFF lub zapłon OFF kasuje pamięć.',
        'Pedałem gazu możesz przyspieszyć ponad zadaną; po puszczeniu auto wróci do zadanej, ale na zjeździe tempomat nie hamuje.',
      ] },
    ],
    links: [{ href: '/diagnoza', label: 'Diagnoza objawów' }],
    answers: [
      { label: 'Nie włącza się mimo poprawnej obsługi', next: 'A1' },
      { label: 'RESUME nie działa', next: 'A4' },
      { label: 'Mity i bezpieczeństwo', next: 'M1' },
    ],
    sources: [SRC99, SRC96],
  },
  C1: {
    id: 'C1', kind: 'check', title: 'Test drogowy (system check GM)', short: 'Siedem kroków manualu 1999: SET, RESUME, COAST, hamulec, sprzęgło, tap-up, tap-down.',
    level: 'każdy',
    sections: [
      { heading: 'Wykonaj na spokojnej drodze', steps: [
        'Powyżej 25 mph (40 km/h): suwak ON, przytrzymaj SET/COAST 2 s — tempomat ma załączyć i trzymać prędkość.',
        'Przytrzymaj RESUME/ACCEL — auto przyspiesza; po puszczeniu trzyma nową prędkość.',
        'Przytrzymaj SET/COAST — auto zwalnia; po puszczeniu trzyma nową prędkość.',
        'Naciśnij hamulec — rozłączenie; potem krótkie RESUME — powrót do zadanej.',
        'Manual: to samo ze sprzęgłem.',
        'Tap-up: R/A na 1 s i puść — +1 mph (1,6 km/h) na stuknięcie.',
        'Tap-down: SET na 1 s i puść — −1 mph na stuknięcie.',
      ] },
      { heading: 'Zapisz wynik, nie zgaduj', body: ['Który krok nie działa, zawęża obwód: brak załączenia to zasilanie/hamulec/manetka/VSS, brak RESUME to obwód 87, brak rozłączenia hamulcem to obwody 420/17 i objaw bezpieczeństwa.'] },
    ],
    links: [{ href: '/diagnoza', label: 'Diagnoza objawów' }],
    answers: [
      { label: 'Nie załącza w kroku 1', next: 'C2' },
      { label: 'Nie wraca RESUME / tap nie działa', next: 'C3' },
      { label: 'Nie rozłącza hamulcem', next: 'C4' },
      { label: 'Wszystko działa w teście, wypada w trasie', next: 'A2' },
    ],
    sources: [SRC99],
  },
  C2: {
    id: 'C2', kind: 'check', title: 'Bezpieczniki, zasilanie i masa modułu', short: 'CRUISE 10 A, BRAKE 10 A, STOP/HAZ 20 A (1999). Potem próbnik na pinach F i E.',
    graphic: 'uklad-stepper',
    level: 'z narzędziami',
    sections: [
      { heading: 'Bezpieczniki najpierw', body: ['Tabela GM 1996 zaczyna od stanu bezpieczników BRAKE, STOP/HAZ i CRUISE; spalony bezpiecznik oznacza zwarcie do zlokalizowania, nie większy bezpiecznik. W manualu 1999 skrzynka IP: STOP/HAZ nr 1 = 20 A (m.in. światła stop i włącznik TCC/stopu), CRUISE nr 6 = 10 A (moduł i manetka), BRAKE nr 18 = 10 A (m.in. ABS i tempomat). Rocznik potwierdź na pokrywie skrzynki.'] },
      { heading: 'Zasilanie i masa na module (benzyna)', steps: [
        'Zapłon OFF, odepnij moduł, zapłon ON (silnik zgaszony). Próbnik do dobrej masy na pin F (obwód 41 BRN): ma świecić.',
        'Ten sam próbnik między pin F a pin E (masa 451 BLK/WHT): ma świecić. Świeci do masy nadwozia, a nie do pinu E = otwarta masa modułu (masy G103/G104 w 1999).',
        'Brak napięcia na F: szukaj przerwy obwodu 41 między skrzynką bezpieczników, złączem kolumny C266 i modułem.',
      ] },
    ],
    partIds: ['bezpieczniki'],
    toolNames: ['Próbnik napięcia (test light) 12 V'],
    links: [{ href: '/schematy', label: 'Bezpieczniki' }, { href: '/poradniki/elektryka-masy', label: 'Przewodnik: elektryka i masy' }],
    answers: [
      { label: 'Zasilanie i masa dobre — manetka', next: 'C3' },
      { label: 'Zasilanie dobre — włącznik stopu', next: 'C4' },
      { label: 'Plan: nie włącza się', next: 'R1' },
    ],
    sources: [SRC99, SRC96],
  },
  C3: {
    id: 'C3', kind: 'check', title: 'Manetka: sygnały ON / SET / RESUME i połamane przewody', short: 'ON 397, SET 84, RESUME 87. Do ok. 1994 przewody manetki to podejrzany nr 1.',
    graphic: 'manetka-przewody',
    level: 'z narzędziami',
    sections: [
      { heading: 'Test próbnikiem na module (benzyna)', steps: [
        'Zapłon ON, tempomat OFF: próbnik na pinach A (ON 397), B (SET 84), C (RESUME 87) — żaden nie ma świecić; świecący oznacza zwarcie do napięcia albo uszkodzony przełącznik manetki.',
        'Suwak ON: pin A ma dostać napięcie. Brak = przerwa obwodu 397 albo manetka; porównaj napięcie na złączu kolumny C266, żeby rozdzielić manetkę od wiązki.',
        'Trzymaj SET: pin B ma dostać napięcie. Trzymaj R/A: pin C ma dostać napięcie. Brak jednego sygnału przy dobrym zasilaniu manetki (obwód 41) wskazuje manetkę albo przerwę danego obwodu.',
      ] },
      { heading: 'Wczesne roczniki: przewody w manetce', body: ['Forum zgodnie opisuje cienkie przewody manetki łamiące się w izolacji przy zagięciu od pracy kierunkowskazu — najczęstsza przyczyna do ok. 1994. Test ciągłości na złączu pod deską z poruszaniem manetką i kolumną wykrywa przerywanie; sam wygląd przewodów niczego nie dowodzi. Środek do styków czasem ożywia styki przełącznika, ale połamanego przewodu nie naprawi. Używana manetka z dawcy może mieć tę samą wadę.'] },
    ],
    partIds: ['manetka-cruise'],
    toolNames: ['Próbnik napięcia (test light) 12 V', 'Multimetr cyfrowy', 'Środek do czyszczenia styków (contact cleaner)'],
    links: [{ href: '/poradniki/wycieraczki', label: 'Przewodnik: wycieraczki (ta sama manetka)' }, { href: '/poradniki/zamiennosc', label: 'Przewodnik: zamienność części' }],
    answers: [
      { label: 'Sygnały manetki dobre — włącznik stopu', next: 'C4' },
      { label: 'Plan: manetka', next: 'R4' },
      { label: 'Plan: nie włącza się', next: 'R1' },
    ],
    sources: [SRC99, SRC96, SRC_FORUM],
  },
  C4: {
    id: 'C4', kind: 'check', title: 'Włącznik stopu: dwa kontakty, obwody 17 i 420', short: 'Światła stop działają ≠ tempomat ma zgodę. Mierz oba kontakty przy pedale.',
    graphic: 'wlacznik-stopu',
    level: 'z narzędziami',
    sections: [
      { heading: 'Jak działają kontakty', bullets: [
        'Kontakt NC (obwód 420 PPL, zasilanie z BRAKE przez 441 BRN): pedał puszczony = napięcie na module/PCM i zgoda na tempomat; naciśnięty = napięcie znika i tempomat się rozłącza.',
        'Kontakt NO (obwód 17 WHT, zasilanie STOP/HAZ przez 140 ORN): napięcie pojawia się dopiero po naciśnięciu hamulca; moduł używa go do kontroli włącznika przed załączeniem („brake before cruise”).',
        'Ten sam włącznik obsługuje też TCC — objawy tempomatu i blokady konwertera potrafią iść w parze.',
      ] },
      { heading: 'Pomiar', steps: [
        'Na pinie D modułu (420) próbnik ma świecić przy puszczonym pedale i zgasnąć po naciśnięciu. Nie świeci wcale: zasilanie 441, włącznik albo przerwa 420. Świeci po naciśnięciu: zwarcie do napięcia albo zakleszczony włącznik.',
        'Na pinie G modułu (17) odwrotnie: ciemno przy puszczonym, napięcie po naciśnięciu. Napięcie bez naciskania = zwarcie/włącznik; brak po naciśnięciu = przerwa 17 albo kontakt NO.',
        'Wypadanie po kilku kilometrach: tabela GM 1996 każe zmierzyć opór włącznika hamulca; powyżej 5 Ω wymień włącznik.',
      ] },
      { heading: 'Regulacja zależna od rocznika', body: ['Forum: włączniki 1988–1993 są regulowane i po montażu trzeba je ustawić; od 1994 konstrukcja jest inna i nieregulowana. Manual 1999 nazywa włącznik „zero adjust”. Klips włącznika ok. 1996 bywa okrągły i trudny — forum opisuje delikatne rozchylenie szczypcami do pierścieni. Rocznik i kształt potwierdź przed siłowaniem.'] },
    ],
    partIds: ['wlacznik-stopu-pozny', 'wlacznik-release-early'],
    toolNames: ['Próbnik napięcia (test light) 12 V', 'Multimetr cyfrowy', 'Szczypce do pierścieni osadczych (snap ring)'],
    codes: ['P0571'],
    links: [{ href: '/diy/wymiana-wlacznika-stop', label: 'DIY: wymiana włącznika stopu' }, { href: '/poradniki/skrzynia-4l60e', label: 'Przewodnik: skrzynia 4L60-E (TCC)' }, { href: '/poradniki/hamulce-abs', label: 'Przewodnik: hamulce i ABS' }],
    answers: [
      { label: 'Manual: włącznik sprzęgła CPP', next: 'C5' },
      { label: 'Kontakty dobre — sygnał VSS', next: 'C6' },
      { label: 'Plan: włącznik stopu i sprzęgła', next: 'R5' },
    ],
    sources: [SRC99, SRC96, SRC_FORUM],
  },
  C5: {
    id: 'C5', kind: 'check', title: 'Włącznik sprzęgła CPP (manual)', short: 'Obwód 379 BRN/WHT: naciśnięte sprzęgło ma zdjąć zgodę na tempomat.',
    level: 'z narzędziami',
    sections: [
      { heading: 'Zasada i pomiar', body: ['W manualu pin D modułu zamiast obwodu hamulca 420 dostaje obwód sprzęgła 379 (BRN/WHT) z włącznika na popychaczu sprzęgła; diesel ma ten sygnał jako wejście Brake/CPP do PCM. Naciśnięcie sprzęgła przerywa zasilanie obwodu tempomatu i rozłącza układ z pamięcią do RESUME.'] },
      { heading: 'Objawy', bullets: [
        'Nie załącza się w manualu, a hamulec i manetka są dobre: włącznik CPP zakleszczony w pozycji otwartej — manual diesla wymienia to wprost jako przyczynę bez kodów.',
        'Nie rozłącza się sprzęgłem: zwarcie do napięcia 379 albo zakleszczony włącznik; nie używaj tempomatu do naprawy.',
        'Pomiar jak przy hamulcu: napięcie na 379 przy puszczonym sprzęgle, brak po naciśnięciu; rozdziel włącznik od przewodu pomiarem na samym włączniku.',
      ] },
    ],
    partIds: ['wlacznik-release-early'],
    toolNames: ['Próbnik napięcia (test light) 12 V', 'Multimetr cyfrowy'],
    links: [{ href: '/skrzynie', label: 'Skrzynie biegów' }, { href: '/poradniki/skrzynie-swapy', label: 'Przewodnik: skrzynie i swapy' }],
    answers: [
      { label: 'Plan: włącznik stopu i sprzęgła', next: 'R5' },
      { label: 'Sygnał prędkości VSS', next: 'C6' },
    ],
    sources: [SRC99, SRC99D, SRC_CAT],
  },
  C6: {
    id: 'C6', kind: 'check', title: 'Sygnał prędkości VSS 4000 PPM', short: 'Bez wiarygodnej prędkości moduł/PCM nie załączy. Licznik kłamie? Zacznij tu.',
    level: 'z narzędziami',
    sections: [
      { heading: 'Droga sygnału', body: ['Czujnik VSS przy skrzyni daje sygnał AC proporcjonalny do obrotów wału wyjściowego. VCM (benzyna) albo bufor VSS (diesel) zamienia go na falę prostokątną 4000 PPM dla modułu tempomatu i licznika. Obwód do modułu to 817 (DK GRN/WHT), pin K; manual podaje orientacyjnie 0–5 V RMS miernikiem o wysokiej impedancji, zależnie od prędkości.'] },
      { heading: 'Diagnostyka', bullets: [
        'Licznik martwy/skaczący i brak tempomatu razem wskazują VSS, jego wiązkę albo kalibrację DRAC/VSSB po zmianie opon/mostu — osobny przewodnik.',
        'Tabela GM 1999: przy podniesionym i zabezpieczonym aucie obracaj kołem napędowym i obserwuj zmianę napięcia AC obwodu VSS; brak zmiany kieruje do obwodu czujnika, zmiana przy braku załączenia — do złączy modułu i samego modułu.',
        'Kody: benzyna P0500, diesel P0501, skrzynia P0502/P0503 — kod prędkości najpierw, tempomat potem.',
        'NIEPEWNOŚĆ: dokładna wartość napięcia zależy od prędkości i miernika; traktuj pomiar jako „sygnał żyje i rośnie”, nie jako specyfikację co do dziesiątej wolta.',
      ] },
    ],
    codes: ['P0500', 'P0501', 'P0502', 'P0503'],
    links: [
      { href: '/poradniki/drac-vssb', label: 'Przewodnik: DRAC/VSSB i kalkulator DIP' },
      { href: '/diy/wymiana-czujnika-vss', label: 'DIY: wymiana czujnika VSS' },
      { href: '/kody-obd/p0500', label: 'Kod P0500' },
    ],
    answers: [
      { label: 'VSS żyje — moduł stepper', next: 'C8' },
      { label: 'Plan: nie włącza się', next: 'R1' },
    ],
    sources: [SRC99, SRC99D],
  },
  C7: {
    id: 'C7', kind: 'check', title: 'Linka tempomatu: luz, koralik i regulacja', short: 'Luz 0,0–1,0 mm. Za duży luz = opóźnienie, utrata na podjazdach, falowanie.',
    graphic: 'linka-regulacja',
    level: 'z narzędziami',
    sections: [
      { heading: 'Oględziny przed regulacją', bullets: [
        'Linka podłączona do dźwigni przepustnicy i chodzi swobodnie; pancerz siedzi w uchwycie silnika i obudowie modułu.',
        'Koralik linki trzyma się w klamrze taśmy modułu; przetarta, załamana albo skorodowana linka do wymiany, nie regulacji.',
        'Przepustnica wraca sama na jałowy — zacinająca się przepustnica udaje usterkę tempomatu.',
      ] },
      { heading: 'Regulacja wg manualu 1999', steps: [
        'Ściśnij języczki na górze regulatora linki, żeby odblokować tłoczek regulatora.',
        'Pozwól dźwigni przepustnicy wrócić na pozycję jałową.',
        'Wciśnij tłoczek regulatora do pozycji zablokowanej; biały obszar farby ma przestać być widoczny.',
        'Efekt: luz linki 0,0–1,0 mm. Po regulacji test drogowy C1.',
      ] },
    ],
    partIds: ['linka-tempomatu'],
    links: [{ href: '/poradniki/tbi', label: 'Przewodnik: TBI (przepustnica)' }, { href: '/momenty-dokrecania', label: 'Momenty dokręcania' }],
    answers: [
      { label: 'Linka dobra — moduł stepper', next: 'C8' },
      { label: 'Plan: nie trzyma prędkości', next: 'R3' },
    ],
    sources: [SRC99, SRC96, SRC_CAT],
  },
  C8: {
    id: 'C8', kind: 'check', title: 'Moduł stepper: wymiana jako ostatni krok', short: 'Moduł obwiniaj dopiero, gdy zasilanie, masa, manetka, hamulec i VSS są udowodnione.',
    level: 'warsztat',
    sections: [
      { heading: 'Kiedy moduł jest podejrzany', body: ['Tabela GM 1999 kończy się wymianą modułu dopiero po sprawdzeniu zasilania, masy, sygnałów manetki, obu obwodów hamulca, obwodu załączenia 396, sygnału VSS i złączy modułu, manetki, włącznika stopu oraz VCM. Forum dokłada obserwację wolnej reakcji i zużytych przekładni w module — to opinie właścicieli, nie specyfikacja; objaw „załącza z opóźnieniem i gubi kilka mph” najpierw zestaw z luzem linki.'] },
      { heading: 'Wymiana wg manualu 1999', steps: [
        'Odłącz minus akumulatora, zdejmij obudowę filtra powietrza.',
        'Odepnij złącze modułu, odkręć śruby mocujące moduł do ściany grodziowej, odepnij linkę od modułu.',
        'Montaż odwrotnie; śruby modułu 5 N·m, linkę wyreguluj do luzu 0,0–1,0 mm.',
        'Nowy VCM trzeba „nauczyć” obecności modułu przez załączenie, rozłączenie i ponowne załączenie tempomatu (manual 1999) — po wymianie VCM/PCM zrób pełny test C1.',
      ] },
    ],
    partIds: ['modul-stepper', 'modul-diesel-early', 'zlacze-modulu'],
    links: [{ href: '/poradniki/pcm-0411', label: 'Przewodnik: swap PCM 0411' }, { href: '/poradniki/gdzie-kupic', label: 'Gdzie kupić części' }],
    answers: [
      { label: 'Pomiary próbnikiem krok po kroku', next: 'C10' },
      { label: 'Plan: nie włącza się', next: 'R1' },
    ],
    sources: [SRC99, SRC_FORUM, SRC_CAT],
  },
  C9: {
    id: 'C9', kind: 'check', title: 'Diesel 6.5: diagnostyka PCM', short: 'Kody, podgląd przełączników skanerem, potem napięcia na PCM i C266.',
    level: 'z narzędziami',
    sections: [
      { heading: 'Kolejność manualu 1999 tom 3', steps: [
        'Sprawdź kody P0501, P0567, P0568, P0571 — każdy z nich prowadzi do własnej tabeli i blokuje tempomat.',
        'Skanerem obserwuj stany ON/OFF, SET i RESUME przy przełączaniu manetki; brak zmiany przy dobrym zasilaniu manetki wskazuje manetkę albo przerwę obwodu 397/84/87.',
        'Zasilanie manetki to obwód 41 (BRN) z bezpiecznika CRUISE; złącze kolumny C266 rozdziela manetkę od wiązki do PCM.',
        'Hamulec: PCM widzi osobno obwód świateł stop 17 i obwód TCC/tempomatu 420 (manual: 379 przez CPP); niezgodność kontaktów daje P0571.',
      ] },
      { heading: 'Warunki blokady bez kodu tempomatu', body: ['Prędkość poniżej 25 mph (rozłączenie przy 20 mph), 4LO, tryb Back Up Fuel, więcej niż jeden kod APP, zakleszczony włącznik sprzęgła. Najpierw usuń przyczynę blokady, potem wymieniaj części.'] },
    ],
    codes: ['P0567', 'P0568', 'P0571', 'P0501'],
    toolNames: ['Skaner OBD-II z danymi na żywo (diesel/1996+)', 'Multimetr cyfrowy'],
    links: [{ href: '/poradniki/diesel-65', label: 'Przewodnik: diesel 6.5' }, { href: '/poradniki/skaner-diagnostyczny', label: 'Przewodnik: skaner diagnostyczny' }],
    answers: [
      { label: 'Włącznik stopu: dwa kontakty', next: 'C4' },
      { label: 'Manetka: sygnały i przewody', next: 'C3' },
      { label: 'Plan: diesel i kody', next: 'R6' },
    ],
    sources: [SRC99D, SRC99],
  },
  C10: {
    id: 'C10', kind: 'check', title: 'Pomiary próbnikiem na module krok po kroku (benzyna)', short: 'Własnymi słowami wg tabel GM 1996/1999: zasilanie, masa, manetka, hamulec, VSS.',
    level: 'z narzędziami',
    sections: [
      { heading: 'Sekwencja pomiarów', steps: [
        'Pin F (41) do masy: napięcie przy zapłonie ON. Pin F do pinu E (451): napięcie = masa modułu dobra.',
        'Tempomat OFF: piny A/B/C bez napięcia. Suwak ON: napięcie na A (397). Trzymany SET: napięcie na B (84). Trzymane R/A: napięcie na C (87).',
        'Pin D (420 automat / 379 manual): napięcie przy puszczonym pedale, brak po naciśnięciu hamulca/sprzęgła.',
        'Pin G (17): brak napięcia przy puszczonym hamulcu, napięcie po naciśnięciu.',
        'Pin J (396, sygnał załączenia do VCM): sprawdź przerwę/zwarcie, gdy reszta jest dobra, a VCM nie widzi tempomatu.',
        'Pin K (817 VSS): sygnał rosnący z prędkością koła; brak sygnału kieruje do VSS/DRAC, obecny sygnał przy dobrych wejściach — do złączy i modułu.',
      ] },
      { heading: 'Zasada interpretacji', body: ['Każdy brakujący sygnał zawężaj w stronę źródła: moduł → złącze kolumny C266 → manetka/włącznik. Sygnał obecny bez komendy oznacza zwarcie do napięcia albo zakleszczony przełącznik. Przewód częściowo połamany testuj pod obciążeniem próbnikiem, nie samym omomierzem.'] },
    ],
    toolNames: ['Próbnik napięcia (test light) 12 V', 'Multimetr cyfrowy', 'Długie przewody pomiarowe z krokodylkami'],
    links: [{ href: '/schematy', label: 'Schematy' }, { href: '/poradniki/elektryka-masy', label: 'Przewodnik: elektryka i masy' }],
    answers: [
      { label: 'Wszystkie wejścia dobre — moduł', next: 'C8' },
      { label: 'Plan: nie włącza się', next: 'R1' },
    ],
    sources: [SRC99, SRC96],
  },
  R1: {
    id: 'R1', kind: 'solution', title: 'Plan: tempomat nie włącza się', short: 'Warunki → bezpieczniki → hamulec → manetka → VSS → moduł. Test C1 po naprawie.',
    sections: [
      { heading: 'Plan naprawy', steps: [
        'Potwierdź warunki: >40 km/h, hamulec raz po zapłonie, suwak ON, SET ok. 2 s.',
        'Bezpieczniki CRUISE/BRAKE/STOP-HAZ; spalony = znajdź zwarcie.',
        'Próbnik na module: zasilanie F (41), masa E (451), sygnały manetki A/B/C, hamulec D (420) i G (17).',
        'Brakujący sygnał zawężaj przez złącze C266 do manetki albo włącznika stopu; w rocznikach do ok. 1994 spodziewaj się przewodów manetki.',
        'Sygnał VSS na pinie K (817); licznik też kłamie — najpierw VSS/DRAC.',
        'Dopiero przy udowodnionych wejściach wymień moduł; śruby 5 N·m, luz linki 0,0–1,0 mm.',
        'Weryfikacja: pełny test drogowy C1, w tym rozłączenie hamulcem.',
      ] },
    ],
    partIds: ['bezpieczniki', 'manetka-cruise', 'wlacznik-stopu-pozny', 'modul-stepper'],
    links: [{ href: '/diagnoza', label: 'Diagnoza objawów' }, { href: '/poradniki/gdzie-kupic', label: 'Gdzie kupić części' }],
    answers: [{ label: 'Mity i bezpieczeństwo', next: 'M1' }],
    sources: [SRC99, SRC96, SRC_FORUM],
  },
  R2: {
    id: 'R2', kind: 'solution', title: 'Plan: tempomat wypada / przerywa', short: 'Okoliczności wypadania wskazują obwód: hamulec, kolumna, złącza, VSS.',
    sections: [
      { heading: 'Plan naprawy', steps: [
        'Zapisz okoliczności: po kilometrach, na wybojach, po kierunkowskazie/tilt, przy dotknięciu pedału.',
        'Po kilometrach: opór włącznika hamulca; >5 Ω wymiana (tabela GM 1996).',
        'Po ruchu kolumny: wiązka kolumny i przewody manetki z testem poruszania.',
        'Na wybojach: złącza inline i piny, potem włącznik TCC/stopu.',
        'Sprawdź sygnał VSS i kalibrację po zmianie opon/mostu.',
        'Weryfikacja: dłuższa trasa z testem C1 i celowym przejechaniem nierówności.',
      ] },
    ],
    partIds: ['wlacznik-stopu-pozny', 'manetka-cruise'],
    links: [{ href: '/poradniki/elektryka-masy', label: 'Przewodnik: elektryka i masy' }, { href: '/poradniki/drac-vssb', label: 'Przewodnik: DRAC/VSSB' }],
    answers: [{ label: 'Mity i bezpieczeństwo', next: 'M1' }],
    sources: [SRC96, SRC99, SRC_FORUM],
  },
  R3: {
    id: 'R3', kind: 'solution', title: 'Plan: nie trzyma prędkości / faluje', short: 'Luz i swoboda linki, przepustnica, wiązka przy zapłonie, dopiero moduł.',
    sections: [
      { heading: 'Plan naprawy', steps: [
        'Oględziny linki: koralik w klamrze, pancerz w uchwytach, swobodny ruch, przepustnica wraca na jałowy.',
        'Regulacja luzu linki do 0,0–1,0 mm procedurą regulatora.',
        'Falowanie: prowadzenie wiązki tempomatu z dala od przewodów zapłonowych (tabela GM 1996) i test wejść próbnikiem.',
        'Na zjazdach tempomat nie hamuje — nie diagnozuj tego jako usterki; z przyczepą i na podjazdach licz się z redukcjami.',
        'Wolna reakcja mimo dobrej linki i wejść: moduł stepper jako ostatni krok.',
        'Weryfikacja: test C1 plus podjazd, na którym objaw występował.',
      ] },
    ],
    partIds: ['linka-tempomatu', 'modul-stepper'],
    links: [{ href: '/poradniki/skrzynia-4l60e', label: 'Przewodnik: skrzynia 4L60-E' }, { href: '/poradniki/zaplon', label: 'Przewodnik: zapłon' }],
    answers: [{ label: 'Mity i bezpieczeństwo', next: 'M1' }],
    sources: [SRC96, SRC99],
  },
  R4: {
    id: 'R4', kind: 'solution', title: 'Plan: manetka multifunction', short: 'Udowodnij brak sygnału na C266/module, potem wymień manetkę pod rocznik i funkcje.',
    sections: [
      { heading: 'Plan naprawy', steps: [
        'Próbnik: zasilanie manetki (41) obecne, a ON/SET/RESUME nie wychodzą z manetki przy przełączaniu — manetka albo jej wiązka.',
        'Poruszaj manetką i kolumną podczas testu; przerywanie potwierdza połamane przewody.',
        'Środek do styków bezpieczny dla plastiku może ożywić styki; połamanego przewodu nie naprawi.',
        'Dobierz manetkę po roczniku, złączu i funkcjach (cruise, przerywane wycieraczki, światła); używana z dawcy może mieć tę samą wadę.',
        'Weryfikacja: test C1, w tym RESUME i tap-up/down.',
      ] },
    ],
    partIds: ['manetka-cruise'],
    toolNames: ['Środek do czyszczenia styków (contact cleaner)'],
    links: [{ href: '/poradniki/wycieraczki', label: 'Przewodnik: wycieraczki (manetka)' }, { href: '/poradniki/zamiennosc', label: 'Przewodnik: zamienność części' }],
    answers: [{ label: 'Mity i bezpieczeństwo', next: 'M1' }],
    sources: [SRC99, SRC_FORUM],
  },
  R5: {
    id: 'R5', kind: 'solution', title: 'Plan: włącznik stopu i sprzęgła', short: 'Regulacja wczesnych, wymiana późnych, zawsze pomiar obu kontaktów po montażu.',
    sections: [
      { heading: 'Plan naprawy', steps: [
        'Zmierz obwody 420 i 17 przy pedale puszczonym i naciśniętym; rozdziel włącznik od przewodu pomiarem na włączniku.',
        'Roczniki 1988–1993: najpierw regulacja włącznika (forum); od 1994 konstrukcja nieregulowana, manual 1999: zero adjust.',
        'Wymiana pod rocznik i liczbę pinów; okrągły klips ok. 1996 zdejmuj delikatnie szczypcami do pierścieni.',
        'Manual: tak samo włącznik CPP sprzęgła na obwodzie 379.',
        'Po montażu: światła stop, rozłączenie tempomatu hamulcem i sprzęgłem, zachowanie TCC, test C1.',
        'Jeśli tempomat nie rozłączał się hamulcem, nie używaj go przed tą weryfikacją.',
      ] },
    ],
    partIds: ['wlacznik-stopu-pozny', 'wlacznik-release-early'],
    links: [{ href: '/diy/wymiana-wlacznika-stop', label: 'DIY: wymiana włącznika stopu' }, { href: '/poradniki/hamulce-abs', label: 'Przewodnik: hamulce i ABS' }],
    answers: [{ label: 'Mity i bezpieczeństwo', next: 'M1' }],
    sources: [SRC99, SRC96, SRC_FORUM],
  },
  R6: {
    id: 'R6', kind: 'solution', title: 'Plan: diesel 6.5 i kody PCM', short: 'Usuń kod/blokadę, udowodnij sygnały manetki i hamulca w PCM, PCM na końcu.',
    sections: [
      { heading: 'Plan naprawy', steps: [
        'Odczytaj kody: P0567/P0568 = zakleszczony sygnał manetki >25,5 s; P0571 = niezgodność kontaktów hamulca; P0501 = VSS.',
        'Sprawdź blokady: prędkość, 4LO, Back Up Fuel, kody APP, włącznik sprzęgła.',
        'Skanerem potwierdź stany ON/SET/RESUME; brak stanu zawężaj przez C266 do manetki.',
        'Zmierz obwody hamulca 17 i 420/379 na PCM; napraw włącznik lub przewód, nie PCM w pierwszej kolejności.',
        'PCM wymieniaj dopiero przy udowodnionych wejściach i zasilaniach, z programowaniem pod auto.',
        'Weryfikacja: brak kodów po jeździe, test C1, rozłączenie hamulcem.',
      ] },
    ],
    partIds: ['manetka-cruise', 'wlacznik-stopu-pozny'],
    codes: ['P0567', 'P0568', 'P0571'],
    links: [{ href: '/poradniki/diesel-65', label: 'Przewodnik: diesel 6.5' }, { href: '/poradniki/skaner-diagnostyczny', label: 'Przewodnik: skaner diagnostyczny' }],
    answers: [{ label: 'Mity i bezpieczeństwo', next: 'M1' }],
    sources: [SRC99D, SRC99],
  },
  R7: {
    id: 'R7', kind: 'solution', title: 'Plan: dokładka tempomatu z dawcy', short: 'Komplet z jednego dawcy pod silnik i rocznik; schemat przed zakupem, test po montażu.',
    sections: [
      { heading: 'Plan dokładki', steps: [
        'Potwierdź brak K34 na SPID i zbierz schemat tempomatu swojego rocznika; NIEPEWNOŚĆ wiązki kabinowej rozstrzyga schemat, nie nadzieja.',
        'Benzyna: manetka z wiązką, moduł stepper, linka pod silnik, włącznik stopu z kontaktem tempomatu (i CPP w manualu), bezpiecznik CRUISE, sygnał 4000 PPM.',
        'Diesel 6.5 DS4: manetka, włączniki i wiązka do PCM; potwierdź kalibrację PCM z tempomatem.',
        'Części z dawcy testuj przed montażem: ciągłość manetki z poruszaniem, kontakty włącznika, swoboda linki.',
        'Po montażu: luz linki 0,0–1,0 mm, śruby modułu 5 N·m, pełny test C1 z rozłączeniem hamulcem.',
      ] },
    ],
    partIds: ['modul-stepper', 'linka-tempomatu', 'manetka-cruise', 'wlacznik-stopu-pozny'],
    links: [
      { href: '/poradniki/historia-wersje-konwersje', label: 'Przewodnik: historia, wersje i konwersje' },
      { href: '/poradniki/gdzie-kupic', label: 'Gdzie kupić części' },
      { href: '/narzedzia/rpo', label: 'Dekoder RPO (K34)' },
    ],
    answers: [{ label: 'Mity i bezpieczeństwo', next: 'M1' }],
    sources: [SRC_CAT, SRC99],
  },
  M1: {
    id: 'M1', kind: 'info', title: 'Mity i bezpieczeństwo tempomatu', short: 'Stop świeci ≠ włącznik dobry. RESUME bez SET nie działa. Na zjeździe nie hamuje.',
    sections: [
      { heading: 'Mity', bullets: [
        '„Światła stop działają, więc włącznik jest dobry” — fałsz: kontakt świateł (17) i kontakt tempomatu/TCC (420) są niezależne.',
        '„RESUME powinno zadziałać od razu po zapłonie” — fałsz: najpierw SET w danym cyklu, a hamulec musi być raz naciśnięty po zapłonie.',
        '„Tempomat powinien trzymać prędkość na zjeździe” — fałsz: układ nie hamuje autem, prędkość na zjeździe rośnie.',
        '„Wymienię moduł, bo tempomat nie działa” — tabele GM stawiają moduł na końcu, po zasilaniu, masie, manetce, hamulcu i VSS.',
        '„Szukam wężyka podciśnienia servo” — GMT400 ma moduł stepper z linką (benzyna) albo PCM (diesel 6.5), nie vacuum servo.',
      ] },
      { heading: 'Bezpieczeństwo', bullets: [
        'Nie rozłącza się hamulcem/sprzęgłem: suwak OFF, nie używaj tempomatu do naprawy i weryfikacji rozłączenia.',
        'Test drogowy rób na spokojnej drodze; pomiary próbnikiem przy zgaszonym silniku i zapłonie ON, chyba że tabela każe inaczej.',
        'Przy podnoszeniu auta do testu VSS zabezpiecz je stojakami; nigdy nie pracuj pod autem tylko na podnośniku.',
        'Nie zwieraj obwodów hamulca „na próbę” w trasie — zgoda tempomatu bez hamulca to utrata funkcji bezpieczeństwa.',
      ] },
    ],
    links: [{ href: '/diagnoza', label: 'Diagnoza objawów' }, { href: '/poradniki/tips-tricks', label: 'Przewodnik: Tips & tricks' }],
    answers: [
      { label: 'Wróć do objawów', next: 'S' },
      { label: 'Test drogowy krok po kroku', next: 'C1' },
    ],
    sources: [SRC99, SRC96, SRC_FORUM],
  },
};
