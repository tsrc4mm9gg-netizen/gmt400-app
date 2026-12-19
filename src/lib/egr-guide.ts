import type { GuideGraphic, GuideNode, GuidePart, GuideTool, GuideValue } from './guide-tree';

/**
 * Przewodnik EGR (recyrkulacja spalin) — drzewko decyzyjne dla Vortec
 * 5.0 L30 / 5.7 L31 i 7.4 L29 (zawór liniowy, manual GM 1999 tom 2–3),
 * z notami o 4.3 L35, dieslu 6.5 (zawór podciśnieniowy) i starszych TBI
 * (OBD-I, kod 32). Treść własnymi słowami; przy wartościach dokument
 * i strona. Ceny świadomie nie są pokazywane. ASIN-ów nie podano —
 * wszystkie linki afiliacyjne prowadzą do wyszukiwania Amazon po numerze,
 * a numery zaworów oznaczono „zweryfikuj po VIN”, bo katalogi zamienników
 * podają kilka równoległych numerów ACDelco dla tych silników.
 */

export const EGR_GRAPHICS: Record<string, GuideGraphic> = {
  uklad: {
    id: 'uklad',
    src: '/egr-illustrations/uklad-egr.svg',
    alt: 'Ilustracja techniczna układu EGR Vortec: kolektor wydechowy, karbowana rura EGR, liniowy zawór EGR ze złączem elektrycznym na kolektorze dolotowym, strzałki przepływu spalin i detal przekroju zaworu',
    plate: 'UKŁAD EGR VORTEC',
    view: 'Widok ogólny',
    caption: 'Spaliny idą z kolektora wydechowego rurą EGR do zaworu liniowego i dalej do kolektora dolotowego. Zawór steruje komputer (VCM) sygnałem PWM 12 V — bez podciśnienia.',
    legend: ['Kolektor wydechowy', 'Rura EGR (karbowana)', 'Liniowy zawór EGR ze złączem', 'Detal: przekrój zaworu'],
  },
  przekroj: {
    id: 'przekroj',
    src: '/egr-illustrations/zawor-przekroj.svg',
    alt: 'Ilustracja techniczna przekroju liniowego zaworu EGR: cewka elektromagnetyczna, sprężyna i trzpień, stożkowa iglica z gniazdem oblepionym nagarem, kanał spalin',
    plate: 'ZAWÓR LINIOWY — PRZEKRÓJ',
    view: 'Przekrój',
    caption: 'Cewka unosi iglicę przeciw sprężynie; czujnik położenia raportuje komputerowi rzeczywiste otwarcie. Nagar przy gnieździe potrafi iglicę zablokować otwartą albo zamkniętą.',
    legend: ['Cewka elektromagnetyczna', 'Sprężyna i trzpień iglicy', 'Iglica i gniazdo z nagarem', 'Kanał spalin'],
  },
  test: {
    id: 'test',
    src: '/egr-illustrations/test-skaner.svg',
    alt: 'Ilustracja techniczna testu przepływu EGR: skaner diagnostyczny podłączony do silnika V8, wymuszony otwarty zawór EGR, czujnik MAP na kolektorze dolotowym i wykres rosnącego ciśnienia w kolektorze',
    plate: 'TEST PRZEPŁYWU — SKANER',
    view: 'Diagnostyka',
    caption: 'Test z manuala: powyżej 1500 obr/min wymuś skanerem zawór EGR na 100% — obroty mają spaść, a silnik pracować nierówno. Komputer w jeździe robi podobny test przy hamowaniu i patrzy na czujnik MAP.',
    legend: ['Skaner (sterowanie dwukierunkowe)', 'Zawór EGR wymuszony na otwarcie', 'Czujnik MAP', 'Wzrost ciśnienia w kolektorze'],
  },
  czyszczenie: {
    id: 'czyszczenie',
    src: '/egr-illustrations/czyszczenie-kanalow.svg',
    alt: 'Ilustracja techniczna czyszczenia kanałów EGR: zdjęty zawór liniowy, kołnierz kolektora z otworem zapchanym nagarem i otworem wyczyszczonym szczotką, nowa uszczelka kołnierza',
    plate: 'CZYSZCZENIE KANAŁÓW',
    view: 'Obsługa',
    caption: 'Najczęstsza przyczyna P0401 to nie martwy zawór, tylko nagar zwężający kanały. Zaworu liniowego nie wolno moczyć w rozpuszczalniku — czyścisz kanały i gniazdo, nie elektronikę.',
    legend: ['Zdjęty zawór liniowy', 'Otwór zapchany nagarem', 'Otwór czyszczony szczotką', 'Nowa uszczelka kołnierza'],
  },
};

export const EGR_PARTS: GuidePart[] = [
  {
    id: 'zawor-214-1080', name: 'Liniowy zawór EGR ACDelco (szkoła OEM)', number: 'ACDelco 214-1080',
    fitment: 'Vortec 5.7 1996–1999 wg katalogów zamienników — zweryfikuj po VIN',
    note: 'Katalogi podają kilka równoległych numerów ACDelco (m.in. 214-1080, 214-2278 dla cięższych wersji, zestaw 214-5073). Nie zamawiaj z pamięci: porównaj złącze (5 pinów), kołnierz i numer na starym zaworze.',
    search: 'ACDelco 214-1080 EGR valve',
  },
  {
    id: 'zawor-zamiennik', name: 'Liniowy zawór EGR — zamiennik (Standard EGV589 / Delphi EG10026)', number: 'Standard EGV589',
    fitment: 'Vortec 5.0/5.7 1996–1999 wg katalogów zamienników — zweryfikuj po VIN',
    note: 'Szkoła „zamiennik”: tańszy, ale kalibracja czujnika położenia bywa źródłem powracającego P0404. Jeśli kod wraca na zamienniku, a kanały są czyste — podejrzewaj zawór, nie komputer.',
    search: 'Standard EGV589 EGR valve Vortec',
  },
  {
    id: 'uszczelka-kolnierza', name: 'Uszczelka kołnierza zaworu EGR (jednorazowa)', number: 'uszczelka EGR Vortec 5.7',
    fitment: 'kołnierz zaworu liniowego L30/L31/L29',
    note: 'Manual każe zakładać nową uszczelkę przy każdym montażu zaworu (tom 2, s. 6-1511; tom 3, s. 6-2526). Stara uszczelka = nieszczelność i fałszywy przepływ.',
    search: 'EGR valve gasket 1999 Suburban 5.7 Vortec',
  },
  {
    id: 'rura-egr', name: 'Rura EGR (kolektor wydechowy → zawór/kolektor dolotowy)', number: 'rura EGR wg silnika',
    fitment: 'dobierz po silniku i roczniku',
    note: 'Momenty złączek: 5.0/5.7 — 30 N·m od strony wydechu, 25 N·m od strony dolotu (tom 2, s. 6-1512–6-1513); 7.4 — nakrętka dolotu 60 N·m, śruby wydechu 26 N·m (tom 3, s. 6-2528).',
    search: 'EGR pipe tube 5.7 Vortec 1999',
  },
  {
    id: 'zlacze', name: 'Złącze elektryczne zaworu EGR (pigtail, 5 pinów)', number: 'złącze EGR 5-pin GM',
    fitment: 'zawór liniowy Vortec',
    note: 'Skorodowane piny dają P0405 i przerywany P0404. Manual każe przy intermittencie ruszać wiązką i obserwować napięcie (tom 2, s. 6-1170).',
    search: 'GM linear EGR valve connector pigtail 5 pin',
  },
  {
    id: 'map', name: 'Czujnik MAP (ciśnienia w kolektorze)', number: 'czujnik MAP Vortec',
    fitment: 'L30/L31/L29 — dobierz po VIN',
    note: 'To MAP „widzi” przepływ EGR w teście komputera. Manual: kody MAP napraw przed P0401 (tom 2, s. 6-1171, krok 2).',
    search: 'MAP sensor 5.7 Vortec 1999',
  },
  {
    id: 'preparat', name: 'Preparat do czyszczenia EGR / przepustnicy', number: 'EGR cleaner',
    fitment: 'kanały i gniazdo — NIE moczyć zaworu liniowego',
    note: 'Manual wprost: zawór liniowy to element elektryczny, nie wolno go moczyć w płynie czyszczącym ani rozpuszczalniku (tom 2, s. 6-1510). Preparat stosuj na kanały, z umiarem.',
    search: 'EGR cleaner spray throttle body cleaner',
  },
  {
    id: 'zaslepki', name: 'Zaślepki EGR (block-off plates) — tylko poza drogą publiczną', number: 'EGR block off plate Vortec',
    fitment: 'kołnierz zaworu i port rury — dobierz po silniku',
    note: 'Do pełnego delete potrzebne też wyłączenie diagnostyki EGR w programie komputera. Na drodze publicznej w PL/UE usunięcie EGR jest niezgodne z przepisami — szczegóły w węźle D2/R4 tego przewodnika.',
    search: 'EGR block off plate 5.7 Vortec',
  },
  {
    id: 'zawor-diesel', name: 'Zawór EGR diesla 6.5 (podciśnieniowy, inny niż benzynowy)', number: 'zawór EGR 6.5 TD',
    fitment: '6.5 L56/L65 — nie pasuje do benzyny',
    note: 'Diesel ma zawór sterowany podciśnieniem i osobne kody (P0400/P0406/P1406). Moment śrub 25 N·m, pokrywa kolektora 11 N·m (tom 3, s. 6-1924–6-1925).',
    search: 'EGR valve 6.5 diesel GM 1999',
  },
];

export const EGR_TOOLS: GuideTool[] = [
  { name: 'Skaner OBD-II ze sterowaniem dwukierunkowym (wymuszenie EGR %)', search: 'OBD2 bidirectional scanner EGR test', note: 'Bez wymuszenia zaworu test z manuala (krok 3 tabeli P0401) jest niewykonalny; sam odczyt kodów nie wystarczy.' },
  { name: 'Multimetr cyfrowy', search: 'digital multimeter automotive', note: 'Pomiary: referencja 5 V, sygnał położenia, masa, sterowanie PWM 12 V.' },
  { name: 'Klucz dynamometryczny ok. 10–60 N·m', search: 'torque wrench 10-60 Nm', note: 'Śruby zaworu: 10 N·m, potem 25 N·m (tom 2, s. 6-1511).' },
  { name: 'Szczotki do kanałów (nylonowe i mosiężne, różne średnice)', search: 'EGR passage cleaning brush set', note: 'Manual odradza ostre narzędzia, szczotkę drucianą i piaskowanie podstawy zaworu z metalu spiekanego (tom 3, s. 6-2527).' },
  { name: 'Odkurzacz warsztatowy i sprężone powietrze', search: 'shop vacuum compressed air blow gun', note: 'Luźny nagar ma wyjść z kanałów, a nie wpaść do cylindrów.' },
  { name: 'Lusterko inspekcyjne i latarka', search: 'telescopic inspection mirror automotive' },
  { name: 'Preparat penetrujący do śrub wydechu', search: 'penetrating oil rust penetrant', note: 'Śruby i złączki rury EGR pracują w temperaturze spalin — odkręcaj na zimno, po penetracji.' },
  { name: 'Rękawice i okulary ochronne', search: 'mechanic gloves safety glasses', note: 'Manual ostrzega przed wdychaniem i połykaniem osadów EGR; po pracy umyj ręce (tom 3, s. 6-2527).' },
];

const GM99_2 = 'Manual serwisowy GM 1999 C/K Truck, tom 2 (GMT/99-CK-2)';
const GM99_3 = 'Manual serwisowy GM 1999 C/K Truck, tom 3 (GMT/99-CK-3)';

export const EGR_VALUES: GuideValue[] = [
  { label: 'Śruby zaworu EGR 5.0/5.7 i 7.4 — 2 etapy', value: '10 N·m → 25 N·m (18 lb-ft)', source: 'GM 1999 tom 2, s. 6-1511; tom 3, s. 6-2526' },
  { label: 'Złączka rury EGR 5.0/5.7 — wydech / dolot', value: '30 N·m / 25 N·m; wspornik 25 N·m', source: 'GM 1999 tom 2, s. 6-1512–6-1513' },
  { label: 'Rura EGR 7.4 — nakrętka dolotu / śruby wydechu', value: '60 N·m (44 lb-ft) / 26 N·m (19 lb-ft)', source: 'GM 1999 tom 3, s. 6-2528' },
  { label: 'Zawór EGR diesel 6.5 — śruby / pokrywa kolektora', value: '25 N·m / 11 N·m', source: 'GM 1999 tom 3, s. 6-1924–6-1925' },
  { label: 'Sterowanie zaworu liniowego', value: 'PWM 12 V z VCM; położenie zadane = „Desired EGR” na skanerze', source: 'GM 1999 tom 2, s. 6-1169' },
  { label: 'Czujnik położenia iglicy', value: 'rezystor zmienny, referencja 5 V + sygnał + masa', source: 'GM 1999 tom 2, s. 6-1169' },
  { label: 'P0405 — warunek ustawienia', value: 'sygnał położenia < 0,12 V przez ponad 10 s', source: 'GM 1999 tom 2, s. 6-1177' },
  { label: 'P1404 — warunek ustawienia', value: 'iglica ≥ 4% przy zaworze sterowanym na zamknięcie', source: 'GM 1999 tom 2, s. 6-1316' },
  { label: 'Test przepływu P0401 (warsztatowy)', value: '> 1500 obr/min, wymuś EGR 100% — obroty mają spaść', source: 'GM 1999 tom 2, s. 6-1171, krok 3' },
  { label: 'Test przepływu P0401 (komputera, w jeździe)', value: 'hamowanie, > 43 km/h, ECT > 70 °C, wzrost MAP mniejszy niż kalibracja > 2 s = kod', source: 'GM 1999 tom 2, s. 6-1170' },
  { label: 'Kasowanie MIL / kodu historycznego', value: 'MIL gaśnie po 3 przejazdach z testem zaliczonym; historia po 40 cyklach nagrzania', source: 'GM 1999 tom 2, s. 6-1170' },
  { label: 'Po naprawie', value: 'skasuj kody skanerem — zawór uczy się nowej pozycji minimalnej iglicy', source: 'GM 1999 tom 2, s. 6-1170 (Diagnostic Aids)' },
];

export const EGR_START = 'E0';

export const EGR_NODES: Record<string, GuideNode> = {
  E0: {
    id: 'E0', kind: 'start',
    title: 'Co dzieje się z Twoim autem?',
    short: 'Wybierz objaw albo kod. Drzewko poprowadzi Cię testami do przyczyny.',
    graphic: 'uklad',
    sections: [
      {
        heading: 'Po co jest EGR i dlaczego Vortec ma zawór liniowy',
        body: [
          'EGR (recyrkulacja spalin) wpuszcza małe ilości spalin z powrotem do komór spalania. Mieszanka rozcieńczona spalinami pali się chłodniej, a niższa temperatura spalania oznacza mniej tlenków azotu (NOx) — tak opisuje to manual GM (tom 2, s. 6-1169).',
          'Vortec 5.0/5.7 i 7.4 z lat 1996–2000 nie ma zaworu podciśnieniowego jak starsze TBI. Ma zawór liniowy: komputer (VCM) steruje iglicą sygnałem PWM 12 V, a czujnik położenia (referencja 5 V) raportuje rzeczywiste otwarcie. Dlatego diagnoza opiera się na skanerze: położenie zadane kontra rzeczywiste oraz reakcja czujnika MAP.',
          'Najczęstsza usterka to nie elektronika, tylko nagar: kanały i gniazdo iglicy zarastają, przepływ maleje (P0401) albo iglica zacina się w pozycji (P0404/P1404). Wymiana zaworu bez czyszczenia kanałów często nie kończy tematu.',
        ],
        bullets: [
          'Główny zakres: Vortec 5.0 L30, 5.7 L31 i 7.4 L29, 1996–2000 (wartości z manuala GM 1999 tom 2–3).',
          '4.3 L35 ma podobny układ, ale rozdziału jego mechaniki nie ma w manualu 1999 C/K — momenty oznaczamy „do zweryfikowania”.',
          'Diesel 6.5 ma zawór podciśnieniowy i osobne kody (P0400/P0406/P1406) — osobny węzeł Z1.',
          'Starsze TBI (1988–1995, OBD-I) ma zawór podciśnieniowy z elektrozaworem i kod 32 — też węzeł Z1.',
          'Gorący wydech i osady EGR: pracuj na zimnym silniku, w rękawicach i okularach; manual ostrzega przed wdychaniem osadów (tom 3, s. 6-2527).',
        ],
      },
    ],
    codes: ['P0401', 'P0404', 'P0405', 'P1404'],
    links: [
      { href: '/silniki/5-7-vortec-l31', label: 'Karta silnika L31 5.7 Vortec' },
      { href: '/silniki/5-0-vortec-l30', label: 'Karta silnika L30 5.0 Vortec' },
      { href: '/silniki/7-4-vortec-l29', label: 'Karta silnika L29 7.4 Vortec' },
      { href: '/poradniki/zaplon', label: 'Przewodnik: zapłon Vortec' },
      { href: '/poradniki/paliwo-csfi', label: 'Przewodnik: paliwo CSFI' },
      { href: '/poradniki/uszczelki-kolektora', label: 'Przewodnik: uszczelki kolektora' },
      { href: '/diagnoza', label: 'Diagnoza objawów' },
      { href: '/diy/wymiana-zaworu-egr', label: 'DIY: wymiana zaworu EGR (skrót)' },
    ],
    answers: [
      { label: 'Kod P0401 — niewystarczający przepływ EGR', next: 'A1' },
      { label: 'Kod P0404 albo P1404 — położenie iglicy poza zakresem', next: 'A2' },
      { label: 'Kod P0405 / problem elektryczny zaworu', next: 'A3' },
      { label: 'Objawy bez kodu: nierówny bieg jałowy, gaśnięcie, stukanie, spadek mocy', next: 'A4' },
      { label: 'Chcę usunąć EGR (delete) — czy warto i czy wolno?', next: 'A5' },
      { label: 'Czy mogę tak jeździć? Bezpieczeństwo i terminy', next: 'B1' },
      { label: 'Mam 7.4 / 4.3 / diesla 6.5 / starsze TBI — co się różni?', next: 'Z1' },
      { label: 'Jak działa EGR i po co obniża NOx?', next: 'O2' }
    ],
    sources: [`${GM99_2}, s. 6-1169 (opis układu i zaworu liniowego)`],
  },
  A1: {
    id: 'A1', kind: 'question',
    title: 'P0401 — przepływ za mały. Co już wiesz?',
    short: 'Komputer nie widzi oczekiwanego wzrostu ciśnienia MAP przy otwarciu EGR.',
    graphic: 'test',
    sections: [
      {
        heading: 'Jak komputer wykrywa P0401',
        body: [
          'W jeździe, podczas hamowania, VCM na moment otwiera zawór EGR i obserwuje czujnik MAP: przy sprawnym przepływie ciśnienie w kolektorze dolotowym rośnie. Jeśli wzrost jest mniejszy niż kalibracja przez ponad 2 sekundy, ustawia się P0401 i zapala MIL już przy pierwszym nieudanym teście (tom 2, s. 6-1169–6-1170).',
          'Test uruchamia się tylko w określonych warunkach, m.in.: płyn powyżej 70 °C, prędkość powyżej 43 km/h, przepustnica poniżej 1%, obroty 800–1900, brak aktywnych kodów MAP/TP/misfire/położenia EGR. Dlatego kod potrafi wracać dopiero po kilku dniach jazdy — to nie „samo się naprawiło”.',
        ],
        bullets: [
          'Przyczyny z tabeli manuala: zwężenie w zaworze, rurze albo kanałach (krok 5), niesprawne sterowanie zaworem, błędny odczyt MAP.',
          'Najpierw napraw kody MAP, jeśli są — manual stawia to jako krok 2, przed testem przepływu.',
          'Zawór z oznakami przegrzania: sprawdź drożność wydechu (zatkany katalizator), bo to on potrafi „ugotować” EGR (Diagnostic Aids, s. 6-1170).',
        ],
      },
    ],
    codes: ['P0401'],
    links: [
      { href: '/kody-obd/p0401', label: 'Karta kodu P0401' },
      { href: '/diagnoza', label: 'Diagnoza objawów' },
    ],
    answers: [
      { label: 'Nie wiem nic więcej — zacznij od odczytu kodów i freeze frame', next: 'K1' },
      { label: 'Mam skaner z wymuszeniem — test przepływu 100%', next: 'C1' },
      { label: 'Są też kody MAP / misfire / inne', next: 'C6' },
      { label: 'Zawór wygląda na przegrzany / auto słabnie pod obciążeniem', next: 'R7' },
    ],
    sources: [`${GM99_2}, s. 6-1169–6-1171 (P0401: opis, warunki, tabela)`],
  },
  A2: {
    id: 'A2', kind: 'question',
    title: 'P0404 / P1404 — iglica nie jest tam, gdzie powinna',
    short: 'P0404: za duża różnica zadane–rzeczywiste. P1404: iglica ≥4% przy zamknięciu.',
    graphic: 'przekroj',
    sections: [
      {
        heading: 'Różnica między kodami',
        bullets: [
          'P0404 (tom 2, s. 6-1172): VCM widzi dużą różnicę między zadanym a rzeczywistym położeniem iglicy — zawór nie nadąża, zacina się albo czujnik położenia kłamie.',
          'P1404 (tom 2, s. 6-1316): iglica pokazuje co najmniej 4% otwarcia, mimo że zawór jest sterowany na zamknięcie — klasycznie kawałek nagaru pod iglicą albo zacinanie mechaniczne.',
          'Objawowo P1404 (zawór niedomknięty) daje nierówny bieg jałowy i gaśnięcie, bo spaliny lecą do dolotu także na wolnych obrotach, kiedy EGR ma być zamknięty.',
          'Po każdej naprawie skasuj kody skanerem: kasowanie pozwala zaworowi nauczyć się nowej pozycji minimalnej iglicy; stara była błędna przez usterkę (s. 6-1170).',
        ],
      },
    ],
    codes: ['P0404', 'P1404'],
    links: [
      { href: '/kody-obd/p0404', label: 'Karta kodu P0404' },
      { href: '/kody-obd/p1404', label: 'Karta kodu P1404' },
    ],
    answers: [
      { label: 'Porównaj na skanerze położenie zadane i rzeczywiste', next: 'C2' },
      { label: 'Nierówny bieg jałowy / gaśnięcie — podejrzenie niedomknięcia', next: 'C4' },
      { label: 'Kod wraca na nowym zamienniku zaworu', next: 'D1' },
    ],
    sources: [`${GM99_2}, s. 6-1172 (P0404) i 6-1316 (P1404)`],
  },
  A3: {
    id: 'A3', kind: 'question',
    title: 'P0405 i elektryka zaworu — sygnał za niski',
    short: 'Sygnał położenia poniżej 0,12 V przez ponad 10 s. Zacznij od złącza i wiązki.',
    sections: [
      {
        heading: 'Co mówi manual',
        bullets: [
          'P0405 ustawia się, gdy napięcie sygnału położenia iglicy spadnie poniżej 0,12 V na ponad 10 sekund (tom 2, s. 6-1177).',
          'Obwody zaworu: sterowanie PWM 12 V, referencja 5 V, sygnał położenia, masa. Brak referencji albo masy wygląda jak martwy zawór, choć zawór może być sprawny.',
          'Przy usterce przerywanej manual każe podpiąć woltomierz do obwodu sterowania i ruszać złączami oraz wiązką — zmiana napięcia zdradza miejsce (s. 6-1170). Przyczyny: słaby styk, przetarta izolacja, przerwany przewód w izolacji.',
        ],
      },
    ],
    codes: ['P0405'],
    toolNames: ['Multimetr cyfrowy'],
    links: [{ href: '/kody-obd/p0405', label: 'Karta kodu P0405' }],
    answers: [
      { label: 'Pomiary elektryczne krok po kroku', next: 'C3' },
      { label: 'Złącze skorodowane / piny luźne', next: 'R3' },
    ],
    sources: [`${GM99_2}, s. 6-1177 (P0405) i 6-1170 (intermittent)`],
  },
  A4: {
    id: 'A4', kind: 'question',
    title: 'Objawy bez kodu EGR — który dominuje?',
    short: 'EGR niedomknięty psuje bieg jałowy; EGR niedrożny sprzyja stukaniu pod obciążeniem.',
    sections: [
      {
        heading: 'Dwa kierunki usterki',
        bullets: [
          'Zawór niedomknięty (nagar pod iglicą, zacinanie): spaliny na biegu jałowym → nierówna praca, szarpanie przy ruszaniu, gaśnięcie. Komputer może jeszcze nie ustawić kodu, jeśli iglica raportuje „zamknięte”.',
          'Zawór/kanały niedrożne: brak recyrkulacji przy częściowym obciążeniu → wyższa temperatura spalania, skłonność do stukania (pinging) i wyższa emisja NOx. Stukanie ma jednak wiele przyczyn — zapłon i paliwo najpierw.',
          'Spadek mocy pod obciążeniem częściej oznacza zatkany wydech/katalizator niż sam EGR; przegrzany zawór EGR to wskazówka w tę stronę (s. 6-1170).',
        ],
      },
    ],
    links: [
      { href: '/poradniki/zaplon', label: 'Przewodnik: zapłon (stukanie, misfire)' },
      { href: '/poradniki/paliwo-csfi', label: 'Przewodnik: paliwo CSFI (moc, korekty)' },
      { href: '/diagnoza', label: 'Diagnoza objawów' },
    ],
    answers: [
      { label: 'Nierówny bieg jałowy / gaśnięcie', next: 'C4' },
      { label: 'Stukanie pod obciążeniem (pinging)', next: 'S1' },
      { label: 'Spadek mocy, auto „nie oddycha”', next: 'R7' },
      { label: 'Najpierw odczytam kody i dane na żywo', next: 'K1' },
    ],
    sources: [`${GM99_2}, s. 6-1169 (funkcja EGR) i 6-1170 (przegrzanie zaworu a wydech)`],
  },
  A5: {
    id: 'A5', kind: 'info',
    title: 'Delete EGR — najpierw opinia i prawo, potem instrukcja',
    short: 'Technicznie proste, prawnie w PL/UE niedozwolone na drodze publicznej. Czytaj D2.',
    sections: [
      {
        heading: 'Krótka odpowiedź',
        body: [
          'Nasza opinia: w sprawnym Vortec delete nie daje odczuwalnej mocy, bo EGR pracuje głównie przy częściowym obciążeniu, a przy pełnym gazie i na biegu jałowym jest zamknięty. Daje natomiast wyższą emisję NOx, ryzyko stukania i problem na badaniu technicznym. Sens ma głównie jako rozwiązanie wyścigowe/off-road albo gdy układ jest nie do uratowania — i wtedy tylko z pełną świadomością konsekwencji.',
          'Pełną instrukcję (mechaniczną i programową) znajdziesz w węźle R4, a uczciwe konsekwencje prawne i emisyjne w D2. Nie pomijaj D2.',
        ],
      },
    ],
    answers: [
      { label: 'Konsekwencje prawne i emisyjne (PL/UE)', next: 'D2' },
      { label: 'Mimo to: pełna instrukcja delete', next: 'R4' },
      { label: 'Wolę naprawić układ jak należy', next: 'D1' },
    ],
    sources: [`${GM99_2}, s. 6-1169 (funkcja EGR — NOx)`, 'Prawo o ruchu drogowym art. 66; dyrektywa 2014/45/UE (badania techniczne) — streszczenie w D2'],
  },
  B1: {
    id: 'B1', kind: 'info', level: 'każdy',
    title: 'Czy mogę tak jeździć z kodem EGR?',
    short: 'Zwykle tak, krótko i spokojnie. Gaśnięcie i stukanie zmieniają odpowiedź.',
    sections: [
      {
        heading: 'Ocena ryzyka',
        bullets: [
          'Sam P0401 przy normalnej jeździe: auto zwykle jedzie normalnie; nie odkładaj naprawy w nieskończoność, bo emisja NOx rośnie, a przyczyna (nagar) będzie postępować.',
          'Nierówny bieg jałowy i gaśnięcie (zawór niedomknięty): jeździj ostrożnie, gaśnięcie w ruchu to realne zagrożenie — napraw w pierwszej kolejności.',
          'Stukanie pod obciążeniem: odpuść gaz, nie ciągnij przyczepy i nie katuj silnika do wyjaśnienia przyczyny; stukanie niszczy tłoki i uszczelki głowic.',
          'Świecąca kontrolka MIL z kodem EGR to negatywny wynik badania technicznego w praktyce diagnostów — zaplanuj naprawę przed przeglądem, nie po.',
          'Migająca kontrolka to misfire, nie EGR — wtedy przewodniki Zapłon/Paliwo i nie jeździj pod obciążeniem (ryzyko katalizatora).',
        ],
      },
    ],
    links: [
      { href: '/poradniki/zaplon', label: 'Przewodnik: zapłon (migająca kontrolka)' },
      { href: '/diagnoza', label: 'Diagnoza objawów' },
    ],
    answers: [
      { label: 'Rozumiem — diagnozuję kod', next: 'K1' },
      { label: 'Gaśnie / nierówno pracuje', next: 'A4' },
    ],
    sources: [`${GM99_2}, s. 6-1170 (MIL zapala się przy pierwszym nieudanym teście P0401)`],
  },
  K1: {
    id: 'K1', kind: 'check', level: 'każdy',
    title: 'Odczyt kodów i freeze frame — zanim cokolwiek skasujesz',
    short: 'Zapisz kody i warunki ustawienia. Kasowanie kasuje też ślady i pozycję iglicy.',
    sections: [
      {
        heading: 'Kolejność z manuala',
        steps: [
          'Podłącz skaner, odczytaj wszystkie kody (nie tylko EGR) i zapisz freeze frame / failure records — manual każe to zrobić przed kasowaniem, bo Clear Info usuwa dane komputera (s. 6-1171, krok 1).',
          'Kody MAP, TP, misfire, ECT/IAT napraw przed diagnozą EGR: test P0401 w ogóle nie rusza przy aktywnych kodach tych układów (s. 6-1170).',
          'Na danych na żywo sprawdź: Desired EGR %, rzeczywiste położenie iglicy %, MAP, ECT, korekty paliwowe. Na biegu jałowym EGR ma być zamknięty (0%).',
          'Nie kasuj kodów „na próbę” przed testami — stracisz freeze frame, a zawór przeuczy pozycję minimalną i zamaskujesz objaw.',
        ],
      },
    ],
    toolNames: ['Skaner OBD-II ze sterowaniem dwukierunkowym (wymuszenie EGR %)'],
    links: [
      { href: '/kody-obd/p0401', label: 'Karta kodu P0401' },
      { href: '/kody-obd/p0404', label: 'Karta kodu P0404' },
      { href: '/diagnoza', label: 'Diagnoza objawów' },
    ],
    answers: [
      { label: 'Tylko kod EGR — test przepływu skanerem', next: 'C1' },
      { label: 'Są inne kody (MAP/misfire/paliwo)', next: 'C6' },
      { label: 'Położenie iglicy nie zgadza się z zadanym', next: 'C2' },
    ],
    sources: [`${GM99_2}, s. 6-1170–6-1171 (warunki testu i krok 1 tabeli)`],
  },
  C1: {
    id: 'C1', kind: 'check', level: 'z narzędziami',
    title: 'Test przepływu: wymuś EGR na 100% powyżej 1500 obr/min',
    short: 'Obroty mają spaść, silnik ma pracować nierówno. Brak reakcji = brak przepływu.',
    graphic: 'test',
    sections: [
      {
        heading: 'Procedura z tabeli P0401 (krok 3)',
        steps: [
          'Rozgrzej silnik do temperatury roboczej. Podłącz skaner ze sterowaniem dwukierunkowym.',
          'Utrzymuj obroty powyżej 1500 obr/min i wymuś zawór EGR na 100% (manual, s. 6-1171).',
          'Prawidłowa reakcja: obroty spadają, silnik pracuje nierówno — spaliny realnie lecą do dolotu.',
          'Brak reakcji: przepływu nie ma albo zawór się nie otwiera. Manual prowadzi wtedy do kontroli zwężenia w zaworze, rurze i kanałach (krok 5), potem czyszczenia (krok 6).',
          'Reakcja jest, a P0401 wraca: usterka przerywana albo graniczny przepływ — sprawdź złącze/wiązkę (ruszanie wiązką, s. 6-1170) i drożność kanałów częściowo zwężonych nagarem.',
        ],
      },
    ],
    codes: ['P0401'],
    toolNames: ['Skaner OBD-II ze sterowaniem dwukierunkowym (wymuszenie EGR %)'],
    answers: [
      { label: 'Brak reakcji — sprawdzam kanały i zawór', next: 'C4' },
      { label: 'Reakcja jest, kod wraca — przerywana / graniczna', next: 'C3' },
      { label: 'Nie mam skanera z wymuszeniem', next: 'C5' },
    ],
    sources: [`${GM99_2}, s. 6-1171 (tabela P0401, kroki 3–6)`],
  },
  C2: {
    id: 'C2', kind: 'check', level: 'z narzędziami',
    title: 'Położenie zadane kontra rzeczywiste (Desired vs Actual)',
    short: 'Rozjazd = zacinanie, nagar albo czujnik. P1404: iglica ≥4% przy zamknięciu.',
    sections: [
      {
        heading: 'Jak czytać dane',
        steps: [
          'Na biegu jałowym: zadane 0%, rzeczywiste ok. 0%. Rzeczywiste ≥4% przy sterowaniu na zamknięcie to warunek P1404 (s. 6-1316) — iglica niedomknięta albo czujnik przesunięty.',
          'Wymuszaj skanerem otwarcie stopniowo (np. 25/50/100%) i patrz, czy rzeczywiste podąża płynnie, bez skoków i zawieszania. Zawieszanie w jednym miejscu = nagar/zacinanie mechaniczne.',
          'Rzeczywiste stoi w miejscu mimo wymuszenia: brak sterowania (elektryka, C3) albo iglica zablokowana na amen (C4).',
          'Rzeczywiste skacze losowo przy ruszaniu wiązką: styk/złącze (R3), nie zawór.',
          'Po naprawie skasuj kody — relearn pozycji minimalnej iglicy jest częścią procedury (s. 6-1170), potem test drogowy K2.',
        ],
      },
    ],
    codes: ['P0404', 'P1404'],
    toolNames: ['Skaner OBD-II ze sterowaniem dwukierunkowym (wymuszenie EGR %)'],
    answers: [
      { label: 'Iglica się zawiesza / nie domyka', next: 'C4' },
      { label: 'Brak reakcji na wymuszenie — elektryka', next: 'C3' },
      { label: 'Dane skaczą przy ruszaniu wiązką', next: 'R3' },
    ],
    sources: [`${GM99_2}, s. 6-1172 (P0404), 6-1316 (P1404), 6-1170 (relearn)`],
  },
  C3: {
    id: 'C3', kind: 'check', level: 'z narzędziami',
    title: 'Pomiary elektryczne: 5 V, sygnał, masa, sterowanie PWM',
    short: 'P0405 to sygnał <0,12 V ponad 10 s. Mierz na złączu, nie wymieniaj w ciemno.',
    sections: [
      {
        heading: 'Pomiary krok po kroku',
        steps: [
          'Zapłon włączony, złącze zaworu podłączone (pomiar „back-probe”): referencja czujnika położenia ma mieć ok. 5 V, masa — spadek napięcia bliski 0 V. Brak 5 V = wiązka/komputer, nie zawór.',
          'Sygnał położenia: przy zamkniętej iglicy niskie napięcie, rosnące wraz z wymuszanym otwarciem. Sygnał stale poniżej 0,12 V to warunek P0405 (s. 6-1177) — przerwa, zwarcie do masy albo martwy czujnik w zaworze.',
          'Sterowanie: VCM podaje PWM 12 V; multimetr pokaże napięcie średnie rosnące z wymuszanym otwarciem, oscyloskop — prostokąt. Brak sterowania przy sprawnej wiązce kieruje do komputera (warsztat, R5).',
          'Test przerywanej usterki z manuala: woltomierz na obwodzie sterowania, ruszaj złączami i wiązką; zmiana odczytu lokalizuje miejsce (s. 6-1170).',
          'Obejrzyj piny: korozja, cofnięte styki, olej/płyn w złączu. Naprawa złącza to R3 — tańsza niż zawór.',
        ],
      },
    ],
    codes: ['P0405'],
    toolNames: ['Multimetr cyfrowy', 'Skaner OBD-II ze sterowaniem dwukierunkowym (wymuszenie EGR %)'],
    partIds: ['zlacze'],
    answers: [
      { label: 'Brak 5 V / masy / sterowania — wiązka lub komputer', next: 'R5' },
      { label: 'Zasilanie jest, sygnał martwy — czujnik w zaworze', next: 'D1' },
      { label: 'Styki/złącze uszkodzone', next: 'R3' },
    ],
    sources: [`${GM99_2}, s. 6-1169 (obwody), 6-1177 (P0405), 6-1170 (intermittent)`],
  },
  C4: {
    id: 'C4', kind: 'check', level: 'z narzędziami',
    title: 'Inspekcja kanałów i gniazda iglicy — demontaż zaworu',
    short: 'Zdejmij zawór na zimno, obejrzyj nagar w kanałach i pod iglicą. Nowa uszczelka!',
    graphic: 'czyszczenie',
    sections: [
      {
        heading: 'Demontaż i ocena (manual tom 2, s. 6-1510–6-1511)',
        steps: [
          'Silnik zimny. Odłącz minus akumulatora i złącze zaworu. Zapamiętaj pozycję zaworu — manual zakazuje obracania go o 180° przy montażu.',
          'Odkręć śruby kołnierza, zdejmij zawór i uszczelkę. Zaworu nie rozbieraj — serwisuje się go tylko w całości; nie mocz go w płynie czyszczącym ani rozpuszczalniku (element elektryczny).',
          'Oceń kanały: otwór w kolektorze i rurze zwężony nagarem to klasyczne P0401. Nagar pod iglicą / na gnieździe to P1404 i nierówny bieg jałowy.',
          'Sprawdź, czy iglica domyka się do gniazda; jeśli nagar nie pozwala jej uszczelnić, manual 7.4 każe wymienić zawór (tom 3, s. 6-2527) — czyszczenie na siłę ostrymi narzędziami niszczy podstawę z metalu spiekanego.',
          'Powierzchnię kołnierza wyczyść, przy montażu zawsze nowa uszczelka i momenty 10 → 25 N·m.',
        ],
      },
    ],
    toolNames: ['Lusterko inspekcyjne i latarka', 'Rękawice i okulary ochronne'],
    partIds: ['uszczelka-kolnierza'],
    links: [{ href: '/diy/wymiana-zaworu-egr', label: 'DIY: wymiana zaworu EGR (skrót)' }],
    answers: [
      { label: 'Kanały zapchane, zawór wygląda sprawnie — czyszczę', next: 'R1' },
      { label: 'Iglica nie domyka / gniazdo zniszczone — wymiana', next: 'R2' },
      { label: 'Kanały czyste, a przepływu brak — co dalej?', next: 'C5' },
    ],
    sources: [`${GM99_2}, s. 6-1510–6-1511 (wymiana zaworu)`, `${GM99_3}, s. 6-2527 (czyszczenie i granice)`],
  },
  C5: {
    id: 'C5', kind: 'info',
    title: 'Bez skanera z wymuszeniem — co da się ustalić, a co nie',
    short: 'Odczyt kodów i inspekcja kanałów tak; pewny test przepływu wymaga wymuszenia.',
    sections: [
      {
        heading: 'Uczciwe granice',
        bullets: [
          'Tani skaner OBD-II odczyta kody, freeze frame i dane na żywo (Desired/Actual EGR, MAP) — to wystarcza do K1 i części C2.',
          'Test przepływu z manuala wymaga wymuszenia zaworu na 100% powyżej 1500 obr/min. Bez sterowania dwukierunkowego nie rozstrzygniesz pewnie „zawór czy kanały” — inspekcja C4 jest wtedy głównym narzędziem.',
          'Nie testuj zaworu liniowego „na krótko” z akumulatora: sterowanie to PWM z komputera, a czujnik położenia potrzebuje referencji 5 V. Możesz uszkodzić cewkę albo komputer.',
          'Podciśnieniowe testy z epoki TBI (pompka podciśnienia na zawór) nie dotyczą zaworu liniowego Vortec — nie ma w nim membrany.',
        ],
      },
    ],
    toolNames: ['Skaner OBD-II ze sterowaniem dwukierunkowym (wymuszenie EGR %)'],
    answers: [
      { label: 'Robię inspekcję kanałów', next: 'C4' },
      { label: 'Kupię/pożyczę skaner z wymuszeniem', next: 'C1' },
    ],
    sources: [`${GM99_2}, s. 6-1171 (wymagane wymuszenie w teście)`],
  },
  C6: {
    id: 'C6', kind: 'info',
    title: 'Inne kody razem z EGR — kolejność napraw',
    short: 'MAP, misfire i paliwo najpierw. Test EGR nie rusza przy ich aktywnych kodach.',
    sections: [
      {
        heading: 'Zasada z manuala',
        bullets: [
          'Warunki uruchomienia testu P0401 wykluczają aktywne kody TP, MAP, VSS, IAT, ECT, IAC, misfire i położenia EGR (s. 6-1170). Kod EGR przy innych kodach może być skutkiem, nie przyczyną.',
          'Kody MAP napraw pierwsze (krok 2 tabeli P0401) — to MAP mierzy przepływ EGR.',
          'Misfire i korekty paliwowe: przewodniki Zapłon i Paliwo CSFI; nieszczelny dolot (uszczelki kolektora) też fałszuje MAP i korekty.',
          'Dopiero po usunięciu pozostałych kodów i teście drogowym oceniaj, czy kod EGR wraca sam.',
        ],
      },
    ],
    links: [
      { href: '/poradniki/zaplon', label: 'Przewodnik: zapłon' },
      { href: '/poradniki/paliwo-csfi', label: 'Przewodnik: paliwo CSFI' },
      { href: '/poradniki/uszczelki-kolektora', label: 'Przewodnik: uszczelki kolektora' },
      { href: '/diagnoza', label: 'Diagnoza objawów' },
    ],
    answers: [
      { label: 'Inne kody usunięte — wracam do testu EGR', next: 'C1' },
      { label: 'Podejrzewam czujnik MAP', next: 'M1' },
    ],
    sources: [`${GM99_2}, s. 6-1170–6-1171`],
  },
  M1: {
    id: 'M1', kind: 'check', level: 'z narzędziami',
    title: 'Czujnik MAP — świadek przepływu EGR',
    short: 'Zaniżony MAP udaje brak przepływu. Porównaj odczyt z ciśnieniem atmosferycznym.',
    sections: [
      {
        heading: 'Szybka weryfikacja',
        steps: [
          'Zapłon włączony, silnik zgaszony: MAP ma pokazywać w przybliżeniu ciśnienie atmosferyczne (BARO) dla Twojej wysokości. Duży rozjazd = czujnik albo jego zasilanie/masa.',
          'Na biegu jałowym MAP spada wyraźnie poniżej BARO (podciśnienie w kolektorze); przy wymuszeniu EGR na 100% powyżej 1500 obr/min ma rosnąć — to właśnie obserwuje komputer w teście P0401.',
          'Sprawdź gniazdo czujnika i uszczelnienie w kolektorze: nieszczelność przy MAP fałszuje odczyt i korekty paliwowe.',
          'Manual: kody MAP napraw przed diagnozą P0401 (s. 6-1171, krok 2). Po wymianie MAP powtórz test przepływu C1.',
        ],
      },
    ],
    partIds: ['map'],
    toolNames: ['Skaner OBD-II ze sterowaniem dwukierunkowym (wymuszenie EGR %)'],
    answers: [
      { label: 'MAP kłamie — wymiana i ponowny test', next: 'R6' },
      { label: 'MAP sprawny — wracam do przepływu', next: 'C1' },
    ],
    sources: [`${GM99_2}, s. 6-1169–6-1171 (MAP w teście P0401)`],
  },
  S1: {
    id: 'S1', kind: 'info',
    title: 'Stukanie (pinging) — EGR to tylko jeden z podejrzanych',
    short: 'Brak recyrkulacji podnosi temperaturę spalania, ale zapłon i paliwo sprawdzaj pierwsze.',
    sections: [
      {
        heading: 'Kolejność rozsądku',
        bullets: [
          'EGR obniża temperaturę spalania (s. 6-1169); niedrożny układ usuwa to chłodzenie przy częściowym obciążeniu i może nasilać stukanie. To związek możliwy, nie pewny — manual nie stawia EGR jako pierwszej przyczyny stukania.',
          'Częstsze przyczyny: zapłon (świece, przewody, kopułka, ustawienie), uboga mieszanka CSFI, nagar w komorach, paliwo o niskiej liczbie oktanowej, przegrzewanie.',
          'Jeśli stukaniu towarzyszy P0401, napraw przepływ EGR (C1→R1/R2) i oceń efekt; jeśli kodów EGR brak, zacznij od przewodników Zapłon i Paliwo.',
          'Do wyjaśnienia: unikaj pełnego obciążenia i holowania; stukanie pod obciążeniem niszczy silnik szybciej niż kod EGR.',
        ],
      },
    ],
    links: [
      { href: '/poradniki/zaplon', label: 'Przewodnik: zapłon' },
      { href: '/poradniki/paliwo-csfi', label: 'Przewodnik: paliwo CSFI' },
      { href: '/diagnoza', label: 'Diagnoza objawów' },
    ],
    answers: [
      { label: 'Jest też P0401 — test przepływu', next: 'C1' },
      { label: 'Brak kodów EGR — zapłon/paliwo najpierw', next: 'C6' },
    ],
    sources: [`${GM99_2}, s. 6-1169 (EGR a temperatura spalania)`],
  },
  D1: {
    id: 'D1', kind: 'question',
    title: 'Czyszczenie czy wymiana? Obie szkoły',
    short: 'Kanały czyść zawsze. Zawór wymieniaj, gdy iglica/gniazdo/elektronika są martwe.',
    sections: [
      {
        heading: 'Szkoła 1: czyszczenie najpierw',
        bullets: [
          'Manual w tabeli P0401 prowadzi: kontrola zwężenia → czyszczenie zaworu i kanałów → kasowanie i test (kroki 5–7). Dla 7.4 opisuje wręcz 5-etapową obsługę czyszczenia układu (tom 3, s. 6-2527).',
          'Zalety: koszt głównie czasu i uszczelki; oryginalny zawór ma fabryczną kalibrację czujnika położenia.',
          'Granice: nie mocz zaworu liniowego w rozpuszczalniku; nie skrob podstawy ostrymi narzędziami/szczotką drucianą; jeśli nagar nie pozwala iglicy uszczelnić gniazda — wymiana (tom 3, s. 6-2527).',
        ],
      },
      {
        heading: 'Szkoła 2: wymiana zaworu (OEM kontra zamiennik)',
        bullets: [
          'Wymiana ma sens przy: martwym czujniku położenia (P0405 przy sprawnej wiązce), zacinaniu mimo czystych kanałów, zniszczonym gnieździe, powracającym P0404.',
          'OEM/ACDelco: droższy, kalibracja zgodna z komputerem. Zamiennik: tańszy, ale rozrzut kalibracji potrafi wracać jako P0404 — wtedy nie wymieniaj komputera, tylko zawór na OEM.',
          'Niezależnie od szkoły: kanały wyczyść przy każdej wymianie, inaczej nowy zawór odziedziczy P0401 po starych kanałach.',
          'Numery w katalogach zamienników się mnożą (ACDelco 214-1080, 214-2278, zestaw 214-5073, Standard EGV589) — dobieraj po VIN, złączu i numerze na starym zaworze, nie z pamięci.',
        ],
      },
    ],
    partIds: ['zawor-214-1080', 'zawor-zamiennik', 'uszczelka-kolnierza'],
    answers: [
      { label: 'Czyszczę kanały i gniazdo', next: 'R1' },
      { label: 'Wymieniam zawór', next: 'R2' },
      { label: 'Rozważam delete zamiast naprawy', next: 'A5' },
    ],
    sources: [`${GM99_2}, s. 6-1171 (kroki 5–7)`, `${GM99_3}, s. 6-2527 (obsługa czyszczenia)`],
  },
  D2: {
    id: 'D2', kind: 'info',
    title: 'Delete EGR — konsekwencje prawne i emisyjne, uczciwie',
    short: 'W PL/UE usunięcie EGR na drodze publicznej jest niezgodne z przepisami. Bez ściemy.',
    sections: [
      {
        heading: 'Prawo (stan ogólny, nie porada prawna)',
        bullets: [
          'Prawo o ruchu drogowym, art. 66: pojazd ma być zbudowany i utrzymany tak, by nie emitować szkodliwych substancji ponad dopuszczalne limity. Usunięcie fabrycznego układu ograniczania emisji działa wprost przeciw temu wymogowi.',
          'Badanie techniczne (dyrektywa 2014/45/UE i polskie przepisy wykonawcze): brak lub niesprawność fabrycznego urządzenia ograniczania emisji to usterka istotna — negatywny wynik badania. Świecąca kontrolka MIL i kod EGR w praktyce też kończą przegląd negatywnie.',
          'Kontrola drogowa może skończyć się zatrzymaniem dowodu rejestracyjnego przy podejrzeniu niespełniania wymagań ochrony środowiska (art. 132 Prawa o ruchu drogowym).',
          'Sprzedaż auta z ukrytym delete to ryzyko roszczeń kupującego (wada ukryta) i spadku wartości; ubezpieczyciel przy szkodzie może badać zgodność pojazdu z homologacją.',
          'Wyjątki praktyczne: pojazd wyłącznie do motorsportu/off-road, nieużywany na drogach publicznych — tam decydują regulaminy zawodów, nie przepisy drogowe. To jedyny czysty scenariusz delete.',
        ],
      },
      {
        heading: 'Emisje i technika',
        bullets: [
          'Bez EGR rośnie emisja NOx — to dokładnie gaz, który EGR ma ograniczać przez obniżenie temperatury spalania (manual, s. 6-1169).',
          'Wyższa temperatura spalania przy częściowym obciążeniu to większa skłonność do stukania; komputer nie „wie”, że EGR zniknął, dopóki nie wyłączysz diagnostyki w programie.',
          'Zysk mocy przy pełnym gazie jest pomijalny, bo przy pełnym obciążeniu EGR i tak jest zamknięty. Zysk „czystszego dolotu” istnieje, ale sprawny układ z czyszczonymi kanałami osiąga podobny efekt legalnie.',
        ],
      },
    ],
    answers: [
      { label: 'Rozumiem ryzyko — instrukcja tylko poza drogą publiczną', next: 'R4' },
      { label: 'Naprawiam układ legalnie', next: 'D1' },
    ],
    sources: [
      'Prawo o ruchu drogowym art. 66 i 132; dyrektywa 2014/45/UE — streszczenie własne, nie porada prawna',
      `${GM99_2}, s. 6-1169 (EGR a NOx)`,
    ],
  },
  R1: {
    id: 'R1', kind: 'solution', level: 'z narzędziami',
    title: 'Czyszczenie kanałów EGR i gniazda — pełna procedura',
    short: 'Zawór zdjęty, kanały drożne, nowa uszczelka, momenty 10→25 N·m, relearn.',
    graphic: 'czyszczenie',
    sections: [
      {
        heading: 'Procedura krok po kroku',
        steps: [
          'Silnik zimny, minus akumulatora odłączony, złącze zaworu odpięte. Zdejmij zawór (zapamiętaj pozycję — nie obracaj o 180°) i starą uszczelkę (tom 2, s. 6-1510–6-1511).',
          'Zatkaj/ochroń otwory tak, by luźny nagar nie wpadł do kolektora dolotowego i cylindrów. Pracuj odkurzaczem równolegle ze szczotką.',
          'Kanały w kolektorze i rurze czyść szczotkami nylonowymi/mosiężnymi o dopasowanej średnicy; preparat do EGR stosuj oszczędnie na kanały, nie na zawór. Manual 7.4: usuń wszystkie luźne cząstki z kanału kolektora (tom 3, s. 6-2527).',
          'Gniazdo iglicy: usuń nagar delikatnie, bez ostrych narzędzi, szczotki drucianej i piaskowania — podstawa zaworu z metalu spiekanego łatwo się niszczy (tom 3, s. 6-2527). Zaworu nie mocz w rozpuszczalniku (tom 2, s. 6-1510).',
          'Jeśli po czyszczeniu iglica nadal nie domyka się szczelnie do gniazda — stop, wymień zawór (R2).',
          'Wyczyść powierzchnię kołnierza, załóż nową uszczelkę, zawór w pierwotnej pozycji, śruby dokręć etapami: 10 N·m, potem 25 N·m (tom 2, s. 6-1511).',
          'Podłącz złącze i akumulator. Skasuj kody skanerem (relearn pozycji minimalnej iglicy), rozgrzej silnik i zrób test drogowy K2.',
          'Po pracy umyj ręce — osady EGR nie są obojętne (tom 3, s. 6-2527).',
        ],
      },
    ],
    partIds: ['uszczelka-kolnierza', 'preparat'],
    toolNames: ['Szczotki do kanałów (nylonowe i mosiężne, różne średnice)', 'Odkurzacz warsztatowy i sprężone powietrze', 'Klucz dynamometryczny ok. 10–60 N·m', 'Rękawice i okulary ochronne'],
    links: [
      { href: '/diy/wymiana-zaworu-egr', label: 'DIY: wymiana zaworu EGR (skrót)' },
      { href: '/momenty-dokrecania', label: 'Momenty dokręcania' },
    ],
    answers: [
      { label: 'Zrobione — kasowanie, relearn i test drogowy', next: 'K2' },
      { label: 'Iglica nie domyka — wymiana zaworu', next: 'R2' },
    ],
    sources: [`${GM99_2}, s. 6-1510–6-1511`, `${GM99_3}, s. 6-2527`],
  },
  R2: {
    id: 'R2', kind: 'solution', level: 'z narzędziami',
    title: 'Wymiana liniowego zaworu EGR — pełna procedura',
    short: 'Nowy zawór + czyste kanały + nowa uszczelka + 10→25 N·m + relearn.',
    graphic: 'uklad',
    sections: [
      {
        heading: 'Procedura krok po kroku',
        steps: [
          'Dobierz zawór po VIN i numerze na starym (katalogi: ACDelco 214-1080 / 214-2278 / zestaw 214-5073, Standard EGV589 — zweryfikuj złącze 5-pin i kołnierz). Zawór TBI/podciśnieniowy nie pasuje do Vortec.',
          'Silnik zimny. Odłącz minus akumulatora i złącze zaworu. Zapamiętaj pozycję zaworu — nie wolno obrócić go o 180° (tom 2, s. 6-1510).',
          'Odkręć śruby kołnierza, zdejmij zawór i uszczelkę. Przy okazji wyczyść kanały (R1) — wymiana bez czyszczenia to połowa roboty.',
          'Wyczyść powierzchnię kołnierza. Załóż nową uszczelkę i nowy zawór w tej samej pozycji.',
          'Śruby dokręć etapami: najpierw 10 N·m (89 lb-in) każda, finalnie 25 N·m (18 lb-ft) każda (tom 2, s. 6-1511; dla 7.4 tak samo, tom 3, s. 6-2526).',
          'Jeśli ruszasz rurę EGR: złączki 5.0/5.7 — 30 N·m od wydechu, 25 N·m od dolotu, wspornik 25 N·m (s. 6-1512–6-1513); 7.4 — nakrętka dolotu 60 N·m, śruby wydechu 26 N·m (tom 3, s. 6-2528). Złączki najpierw złap ręcznie i wyrównaj, potem dokręcaj.',
          'Podłącz złącze i akumulator. Skasuj kody skanerem — zawór uczy się nowej pozycji minimalnej iglicy (s. 6-1170).',
          'Test: wymuszenie 100% powyżej 1500 obr/min (C1), potem test drogowy K2. P0404 wracający na zamienniku przy czystych kanałach = podejrzany zawór, rozważ OEM.',
        ],
      },
    ],
    partIds: ['zawor-214-1080', 'zawor-zamiennik', 'uszczelka-kolnierza', 'rura-egr'],
    toolNames: ['Klucz dynamometryczny ok. 10–60 N·m', 'Preparat penetrujący do śrub wydechu', 'Skaner OBD-II ze sterowaniem dwukierunkowym (wymuszenie EGR %)'],
    links: [
      { href: '/diy/wymiana-zaworu-egr', label: 'DIY: wymiana zaworu EGR (skrót)' },
      { href: '/momenty-dokrecania', label: 'Momenty dokręcania' },
      { href: '/pojemnosci', label: 'Pojemności i płyny' },
    ],
    answers: [
      { label: 'Zrobione — kasowanie, relearn i test drogowy', next: 'K2' },
      { label: 'Kod wraca na nowym zaworze', next: 'D1' },
    ],
    sources: [`${GM99_2}, s. 6-1510–6-1513`, `${GM99_3}, s. 6-2526–6-2528`],
  },
  R3: {
    id: 'R3', kind: 'solution', level: 'z narzędziami',
    title: 'Naprawa złącza i wiązki zaworu EGR',
    short: 'Styki, piny, przetarta izolacja. Tańsze niż zawór i częstsze, niż się wydaje.',
    sections: [
      {
        heading: 'Procedura',
        steps: [
          'Odłącz złącze i obejrzyj piny: korozja, cofnięte styki, rozgięte gniazda, ślady przegrzania, olej/płyn w obudowie.',
          'Wyczyść styki preparatem do styków elektrycznych; mocno skorodowane lub luźne piny wymień (pigtail 5-pin) lutując i izolując termokurczem — nie skręcaj przewodów „na sucho” w komorze silnika.',
          'Prześledź wiązkę do komputera: przetarcia o krawędzie, przyciśnięcia, wcześniejsze naprawy. Manual: przy intermittencie ruszaj wiązką przy podpiętym woltomierzu (s. 6-1170).',
          'Po naprawie: pomiary C3 (5 V, sygnał, masa), kasowanie kodów i test drogowy K2.',
        ],
      },
    ],
    partIds: ['zlacze'],
    toolNames: ['Multimetr cyfrowy'],
    answers: [
      { label: 'Naprawione — pomiary i test drogowy', next: 'K2' },
      { label: 'Wiązka sprawna, sygnał nadal martwy', next: 'D1' },
    ],
    sources: [`${GM99_2}, s. 6-1170 (intermittent i słabe styki)`],
  },
  R4: {
    id: 'R4', kind: 'solution', level: 'warsztat',
    title: 'Delete EGR — pełna instrukcja (tylko poza drogą publiczną)',
    short: 'Zaślepki + wyłączenie diagnostyki w programie. Na drodze PL/UE niedozwolone — D2.',
    sections: [
      {
        heading: 'Zanim zaczniesz — warunki uczciwości',
        bullets: [
          'Ta instrukcja jest dla pojazdu nieużywanego na drogach publicznych (motorsport/off-road) albo jako wiedza o tym, co ktoś zrobił w aucie, które kupujesz. Na drodze publicznej w PL/UE delete jest niezgodny z przepisami (D2).',
          'Samo odpięcie złącza albo zaślepienie bez programu = stały kod P0401/P0404, MIL i negatywny przegląd. Pełny delete to mechanika + program komputera.',
          'Zachowaj wszystkie zdjęte części. Powrót do serii ma być możliwy — to warunek odsprzedaży i ewentualnej legalizacji stanu.',
        ],
      },
      {
        heading: 'Część mechaniczna',
        steps: [
          'Silnik zimny, minus akumulatora odłączony. Zdejmij zawór EGR jak w R2 i rurę EGR (złączki: 5.0/5.7 — 30/25 N·m; 7.4 — 60/26 N·m).',
          'Zaślep kołnierz zaworu na kolektorze dolotowym płytą zaślepiającą z nową uszczelką; śruby dokręć jak zawór: 10 → 25 N·m. Zaślep port rury od strony kolektora wydechowego odpowiednim korkiem/płytą odporną na temperaturę spalin.',
          'Szczelność jest krytyczna: nieszczelna zaślepka od strony dolotu to „lewe powietrze” (korekty paliwowe, nierówny bieg jałowy), a od strony wydechu — hałas i spaliny pod maską.',
          'Złącze zaworu zabezpiecz przed wilgocią i unieruchom wiązkę z dala od wydechu; nie zostawiaj luźnych przewodów.',
          'Po pierwszym rozgrzaniu sprawdź szczelność zaślepek (słuch, ślady sadzy) i dokręć w razie potrzeby na zimno.',
        ],
      },
      {
        heading: 'Część programowa i konsekwencje techniczne',
        steps: [
          'Wyłączenie diagnostyki EGR (P0401/P0404/P0405/P1404) i sterowania zaworem wymaga przeprogramowania VCM/PCM przez tunera — to usługa warsztatowa, nie „kasowanie kodu”. Bez tego MIL wraca.',
          'Poproś tunera o zachowanie oryginalnego pliku programu i dokumentację zmian; powrót do serii ma być jedną operacją.',
          'Licz się z wyższą emisją NOx i większą skłonnością do stukania przy częściowym obciążeniu; jeśli silnik stuka, delete pogorszył sprawę — wróć do sprawnego EGR.',
          'Nie łącz delete z usunięciem katalizatora „przy okazji” — to osobny układ i osobne konsekwencje prawne oraz emisyjne.',
        ],
      },
      {
        heading: 'Powrót do serii',
        steps: [
          'Zamontuj rurę i zawór z nowymi uszczelkami (momenty jak R2), podłącz złącze, wgraj oryginalny program, skasuj kody (relearn iglicy) i wykonaj test C1 oraz drogowy K2.',
        ],
      },
    ],
    partIds: ['zaslepki', 'uszczelka-kolnierza'],
    toolNames: ['Klucz dynamometryczny ok. 10–60 N·m', 'Preparat penetrujący do śrub wydechu'],
    links: [
      { href: '/diy/wymiana-zaworu-egr', label: 'DIY: wymiana zaworu EGR (skrót)' },
      { href: '/momenty-dokrecania', label: 'Momenty dokręcania' },
    ],
    answers: [
      { label: 'Przemyślałem — naprawiam układ legalnie', next: 'D1' },
      { label: 'Wracam do serii — wymiana/czyszczenie', next: 'R2' },
    ],
    sources: [
      `${GM99_2}, s. 6-1510–6-1513 (demontaż i momenty)`,
      'Prawo o ruchu drogowym art. 66 i 132; dyrektywa 2014/45/UE — streszczenie w D2, nie porada prawna',
    ],
  },
  R5: {
    id: 'R5', kind: 'solution', level: 'warsztat',
    title: 'Komputer / program / strojenie — kiedy to warsztat',
    short: 'Brak sterowania przy sprawnej wiązce, delete programowy, podejrzenie VCM.',
    sections: [
      {
        heading: 'Zakres warsztatowy',
        bullets: [
          'Brak PWM 12 V na zaworze przy sprawnej wiązce, zasilaniach i masach komputera: diagnoza VCM/PCM w warsztacie z oscyloskopem i schematami — nie wymieniaj komputera na próbę.',
          'Programowe wyłączenie EGR (delete) albo przywrócenie serii: tuner z zachowaniem oryginalnego pliku (R4).',
          'Po wymianie komputera pamiętaj o procedurach uczenia (m.in. pozycja minimalna iglicy EGR po kasowaniu kodów, s. 6-1170) i weryfikacji kodów wszystkich układów.',
          'Zabierz do warsztatu zapis freeze frame i listę wykonanych testów (C1–C3) — skraca diagnozę i rachunek.',
        ],
      },
    ],
    links: [{ href: '/diagnoza', label: 'Diagnoza objawów' }],
    answers: [
      { label: 'Po naprawie — test drogowy', next: 'K2' },
    ],
    sources: [`${GM99_2}, s. 6-1169–6-1170 (sterowanie i relearn)`],
  },
  R6: {
    id: 'R6', kind: 'solution', level: 'z narzędziami',
    title: 'Wymiana czujnika MAP i ponowny test przepływu',
    short: 'MAP to świadek testu P0401. Po wymianie powtórz C1, nie kasuj „na wiarę”.',
    sections: [
      {
        heading: 'Procedura w skrócie',
        steps: [
          'Potwierdź diagnozę M1 (MAP na zgaszonym silniku ≈ BARO; reakcja na wymuszenie EGR).',
          'Wymień czujnik na dobrany po VIN, z nowym uszczelnieniem gniazda; obejrzyj złącze i wiązkę (referencja 5 V, masa, sygnał).',
          'Skasuj kody, wykonaj test przepływu C1 i test drogowy K2. Jeśli P0401 wraca przy sprawnym MAP — kanały/zawór (C4).',
        ],
      },
    ],
    partIds: ['map'],
    toolNames: ['Skaner OBD-II ze sterowaniem dwukierunkowym (wymuszenie EGR %)'],
    answers: [
      { label: 'Test drogowy po naprawie', next: 'K2' },
      { label: 'P0401 wraca — kanały i zawór', next: 'C4' },
    ],
    sources: [`${GM99_2}, s. 6-1171 (kody MAP przed P0401)`],
  },
  R7: {
    id: 'R7', kind: 'solution', level: 'warsztat',
    title: 'Zatkany wydech / katalizator — EGR jako objaw, nie przyczyna',
    short: 'Przegrzany zawór EGR i spadek mocy: sprawdź drożność wydechu, zanim wymienisz EGR.',
    sections: [
      {
        heading: 'Wskazówka z manuala',
        body: [
          'Manual wprost: jeśli zawór EGR nosi ślady nadmiernego ciepła, sprawdź wydech pod kątem zablokowania (np. zapchany katalizator) procedurą restricted exhaust; przyczyną bywa też wtryskiwacz otwarty na stałe — wtedy sprawdź olej na zanieczyszczenie paliwem (tom 2, s. 6-1170).',
        ],
        bullets: [
          'Objawy zatkanego wydechu: spadek mocy rosnący z obrotami, „duszenie” pod obciążeniem, czasem świst i przegrzewanie okolic kolektora.',
          'Diagnostyka warsztatowa: pomiar ciśnienia zwrotnego wydechu, temperatury przed/za katalizatorem, kody wydajności katalizatora (P0420/P0430) w karcie kodów.',
          'Napraw przyczynę (katalizator, wtryskiwacz, misfire z przewodników Zapłon/Paliwo), dopiero potem oceniaj zawór EGR — inaczej nowy zawór też się przegrzeje.',
        ],
      },
    ],
    codes: ['P0420', 'P0430'],
    links: [
      { href: '/kody-obd/p0420', label: 'Karta kodu P0420' },
      { href: '/poradniki/zaplon', label: 'Przewodnik: zapłon (misfire a katalizator)' },
      { href: '/poradniki/paliwo-csfi', label: 'Przewodnik: paliwo CSFI (wtryskiwacze)' },
      { href: '/usterki', label: 'Usterki GMT400' },
    ],
    answers: [
      { label: 'Wydech sprawny — wracam do EGR', next: 'C1' },
      { label: 'Po naprawie wydechu — test EGR', next: 'K2' },
    ],
    sources: [`${GM99_2}, s. 6-1170 (Diagnostic Aids — przegrzany zawór i wydech)`],
  },
  K2: {
    id: 'K2', kind: 'check', level: 'każdy',
    title: 'Kasowanie, relearn iglicy i test drogowy',
    short: 'Skasuj kody, rozgrzej, przejedź warunki testu P0401. MIL gaśnie po 3 zaliczonych przejazdach.',
    sections: [
      {
        heading: 'Procedura końcowa z manuala (kroki 7–8)',
        steps: [
          'Skanerem skasuj kody — to jednocześnie pozwala zaworowi nauczyć się nowej pozycji minimalnej iglicy (s. 6-1170).',
          'Uruchom silnik i pozwól mu dojść na biegu jałowym do temperatury roboczej.',
          'Przejedź trasę obejmującą warunki testu: płyn powyżej 70 °C, prędkość powyżej 43 km/h, hamowanie z zamkniętą przepustnicą, obroty w zakresie testu (800–1900) — komputer ma wykonać test przepływu przy deceleracji.',
          'Odczytaj kody ponownie: brak powrotu EGR i brak nowych kodów = naprawa zakończona. Pamiętaj, że MIL gaśnie po 3 kolejnych przejazdach z zaliczonym testem, a kod historyczny po 40 cyklach nagrzania (s. 6-1170) — nie panikuj, jeśli historia jeszcze wisi.',
          'Kod wraca: wróć do gałęzi odpowiadającej kodowi (A1/A2/A3) z nową wiedzą — czyste kanały i nowy zawór zawężają podejrzenia do elektryki, MAP albo wydechu.',
        ],
      },
    ],
    toolNames: ['Skaner OBD-II ze sterowaniem dwukierunkowym (wymuszenie EGR %)'],
    links: [{ href: '/diagnoza', label: 'Diagnoza objawów' }],
    answers: [
      { label: 'Kod nie wraca — profilaktyka na przyszłość', next: 'O1' },
      { label: 'Kod wraca — diagnoza od nowa', next: 'K1' },
    ],
    sources: [`${GM99_2}, s. 6-1170–6-1171 (kasowanie, relearn, kroki 7–8)`],
  },
  O1: {
    id: 'O1', kind: 'info', level: 'każdy',
    title: 'Profilaktyka: jak długo EGR ma spokój',
    short: 'Sprawny zapłon i paliwo = mniej nagaru. Kanały kontroluj przy okazji prac przy dolocie.',
    sections: [
      {
        heading: 'Praktyka',
        bullets: [
          'Nagar rośnie szybciej przy misfire, bogatej mieszance i spalaniu oleju — przewodniki Zapłon, Paliwo CSFI i Uszczelki kolektora to profilaktyka EGR w praktyce.',
          'Przy pracach przy kolektorze dolotowym (uszczelki, CSFI) obejrzyj i wyczyść kanały EGR — dostęp jest wtedy darmowy.',
          'Manual 7.4 zaleca inspekcję i czyszczenie układu przy każdym zdjęciu zaworu oraz w ramach regularnej obsługi (tom 3, s. 6-2527); dla 5.0/5.7 sztywnego interwału w manualu 1999 nie znaleźliśmy — nie wymyślamy go.',
          'Reaguj na pierwszy P0401 czyszczeniem kanałów, zanim nagar zablokuje iglicę na stałe i zamieni tanią obsługę w wymianę zaworu.',
        ],
      },
    ],
    links: [
      { href: '/poradniki/zaplon', label: 'Przewodnik: zapłon' },
      { href: '/poradniki/paliwo-csfi', label: 'Przewodnik: paliwo CSFI' },
      { href: '/poradniki/uszczelki-kolektora', label: 'Przewodnik: uszczelki kolektora' },
    ],
    answers: [
      { label: 'Wróć do startu drzewka', next: 'E0' },
    ],
    sources: [`${GM99_3}, s. 6-2527 (obsługa układu EGR)`],
  },
  O2: {
    id: 'O2', kind: 'info',
    title: 'Jak EGR obniża NOx — fizyka w dwóch akapitach',
    short: 'Spaliny rozcieńczają mieszankę i obniżają temperaturę spalania. Mniej ciepła = mniej NOx.',
    sections: [
      {
        heading: 'Zasada działania',
        body: [
          'Tlenki azotu (NOx) powstają głównie w wysokiej temperaturze spalania. EGR wpuszcza do komór spalania niewielką ilość spalin, które nie biorą udziału w spalaniu, ale pochłaniają ciepło i rozcieńczają mieszankę — temperatura szczytowa spada, a z nią emisja NOx. Tak wprost opisuje to manual GM (tom 2, s. 6-1169).',
          'Dlatego EGR pracuje przy częściowym obciążeniu i ustalonej jeździe, a jest zamknięty na biegu jałowym (stabilność) i przy pełnym gazie (moc). Delete nie dodaje mocy tam, gdzie jej szukasz, a dodaje NOx tam, gdzie EGR pracował.',
        ],
      },
    ],
    answers: [
      { label: 'Wróć do startu drzewka', next: 'E0' },
      { label: 'A jednak delete? Prawo i instrukcja', next: 'A5' },
    ],
    sources: [`${GM99_2}, s. 6-1169`],
  },
  Z1: {
    id: 'Z1', kind: 'info',
    title: '7.4 L29, 4.3 L35, diesel 6.5 i TBI — różnice',
    short: 'L29 jak L31, tylko rura mocniej dokręcana. Diesel i TBI to inny świat: podciśnienie.',
    sections: [
      {
        heading: '7.4 L29 (benzyna, zawór liniowy)',
        bullets: [
          'Ten sam typ zaworu liniowego i te same kody P0401/P0404/P0405/P1404 (tom 3, s. 6-2204 i nast.). Śruby zaworu 10 → 25 N·m (s. 6-2526).',
          'Rura EGR mocniejsza: nakrętka od dolotu 60 N·m, śruby od wydechu 26 N·m, nowe uszczelki, najpierw luźno i wyrównaj powierzchnie (s. 6-2528).',
          'Manual L29 opisuje 5-etapową obsługę czyszczenia układu i zakaz ostrych narzędzi/szczotki drucianej/piaskowania podstawy zaworu (s. 6-2527) — stosujemy to też do L30/L31 jako dobrą praktykę.',
        ],
      },
      {
        heading: '4.3 L35',
        bullets: [
          'Układ podobny (zawór liniowy), ale w manualu 1999 C/K nie ma rozdziału mechaniki L35 — momentów i numerów zaworu dla L35 nie zgadujemy: do zweryfikowania w manualu właściwym dla rocznika/nadwozia i po VIN.',
        ],
      },
      {
        heading: 'Diesel 6.5 L56/L65 (zawór podciśnieniowy)',
        bullets: [
          'Inny układ: zawór sterowany podciśnieniem przez elektrozawór, kody P0400 (wydajność), P0401, P0404, P0405, P0406, P1406 (tom 3, s. 6-1765 i nast.).',
          'Wymiana: pokrywa górnego kolektora, wąż podciśnienia, śruby zaworu 25 N·m, pokrywa 11 N·m; po wymianie reset komórek ALM skanerem, inaczej dymienie i kody do czasu adaptacji (s. 6-1924–6-1925).',
          'Wersja L65 (ciężka) w wielu wykonaniach nie ma EGR fabrycznie — sprawdź wyposażenie po VIN/RPO, zanim zaczniesz szukać zaworu, którego nie ma.',
        ],
      },
      {
        heading: 'TBI 1988–1995 (OBD-I)',
        bullets: [
          'Zawór podciśnieniowy z elektrozaworem sterującym; kod 32 oznacza błąd układu EGR (czujnik podciśnienia / obwód elektrozaworu) — karta kodów OBD-I na stronie.',
          'Testy podciśnieniowe (pompka, membrama) dotyczą tego pokolenia, nie zaworu liniowego Vortec.',
        ],
      },
    ],
    codes: ['P0400', 'P0406', 'P1406'],
    partIds: ['zawor-diesel'],
    links: [
      { href: '/silniki/7-4-vortec-l29', label: 'Karta silnika L29 7.4 Vortec' },
      { href: '/silniki/4-3-vortec-l35', label: 'Karta silnika L35 4.3 Vortec' },
      { href: '/kody-obd/obd1', label: 'Kody OBD-I (kod 32 — EGR)' },
      { href: '/kody-obd/p0400', label: 'Karta kodu P0400 (diesel)' },
    ],
    answers: [
      { label: 'Mam L29 — diagnoza jak L31', next: 'K1' },
      { label: 'Wróć do startu', next: 'E0' },
    ],
    sources: [
      `${GM99_3}, s. 6-2204 (P0401 L29), 6-2526–6-2528 (wymiana i rura L29), 6-1765 (P0400 diesel), 6-1924–6-1925 (zawór diesla)`,
      'Kody OBD-I gmt400.pl (kod 32)',
    ],
  },
};
