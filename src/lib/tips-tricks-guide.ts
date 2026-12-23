import type { GuideGraphic, GuideNode, GuidePart, GuideTool, GuideValue } from './guide-tree';

/**
 * Przewodnik Tips & tricks GMT400 — drzewko decyzyjne praktycznych trików
 * właściciela: ukryte funkcje, tanie naprawy najpierw, co wozić, zima i
 * polskie realia, zamienniki bez wtopy oraz PassLock wyłącznie jako
 * relearn i diagnostyka (bez obchodzenia zabezpieczenia).
 *
 * Treść własnymi słowami. Fakty z instrukcji GM przywołanych ze stroną
 * (te same dokumenty, na których stoją Porady właściciela na tej stronie)
 * oraz z wątków forum gmt400.com otwartych w sesji budowy — opinie
 * właścicieli oznaczamy jako opinie, a niepewności wprost jako NIEPEWNOŚĆ.
 * Przewodnik celowo NIE dubluje 26 przewodników tematycznych ani Porad
 * właściciela: odsyła do nich linkami i dokłada kolejność decyzji.
 * Bez wymyślonych ASIN i cen: linki afiliacyjne do wyszukiwania Amazon
 * po numerze części (tag gmt400pl-20).
 */

export const TIPS_GRAPHICS: Record<string, GuideGraphic> = {
  zestaw: {
    id: 'zestaw',
    src: '/tips-tricks-illustrations/zestaw-w-aucie.svg',
    alt: 'Ilustracja techniczna skrzynki awaryjnej GMT400: pasek osprzętu, moduł zapłonowy z pastą termoprzewodzącą, kopułka i rotor, latarka oraz przewody rozruchowe',
    plate: 'ZESTAW W AUCIE',
    view: 'Skrzynka awaryjna',
    caption: 'Zestaw ma ratować przed lawetą, a nie zastępować warsztat: pasek, drobiazgi zapłonu, bezpieczniki i przekaźnik, światło i przewody rozruchowe. Właściciele z forum gmt400.com najczęściej wymieniają moduł ICM z pastą, kopułkę z rotorem i pasek.',
    legend: ['Pasek osprzętu (zapasowy)', 'Moduł ICM + pasta termoprzewodząca', 'Kopułka i rotor rozdzielacza', 'Latarka i przewody rozruchowe'],
  },
  masy: {
    id: 'masy',
    src: '/tips-tricks-illustrations/masy-i-klemy.svg',
    alt: 'Ilustracja techniczna akumulatora z klemami bocznymi side-post, dwoma przewodami dodatnimi z przekładką oraz taśmami masowymi silnik–nadwozie–rama',
    plate: 'MASY · KLEMY',
    view: 'Side-post i masy',
    caption: 'Połowa „duchów” elektryki GMT400 to brudne klemy boczne i zgniłe taśmy masowe. Przy dwóch przewodach dodatnich brak przekładki między nimi potrafi sprawić, że śruba nigdy nie dociśnie złącza.',
    legend: ['Akumulator, klemy boczne (side-post)', 'Dwa przewody dodatnie + przekładka', 'Taśma masowa silnik–nadwozie', 'Masa nadwozie–rama'],
  },
  kabina: {
    id: 'kabina',
    src: '/tips-tricks-illustrations/ukryte-funkcje.svg',
    alt: 'Ilustracja techniczna deski rozdzielczej GMT400: włącznik świateł z przyciskiem DOME OVERRIDE, pokrętło jasności, lusterko wsteczne z kompasem i pilot centralnego zamka',
    plate: 'UKRYTE FUNKCJE',
    view: 'Kabina 1995–2000',
    caption: 'DOME OVERRIDE, pokrętło jasności z pozycją świateł kabiny, kompas w lusterku i synchronizacja pilota to funkcje opisane w instrukcjach GM, których większość właścicieli nigdy nie używa.',
    legend: ['Przycisk DOME OVERRIDE', 'Pokrętło jasności / światła kabiny', 'Lusterko z kompasem (opcja)', 'Pilot centralnego zamka'],
  },
  zima: {
    id: 'zima',
    src: '/tips-tricks-illustrations/zima-w-polsce.svg',
    alt: 'Ilustracja techniczna GMT400 zimą: śnieg na masce, łopata i skrobaczka, trójkąt ostrzegawczy, gaśnica oraz sól na progach i podwoziu',
    plate: 'ZIMA W POLSCE',
    view: 'Sól · mróz · wyposażenie',
    caption: 'Polskie realia to sól na progach, mróz przy rozruchu i obowiązkowe wyposażenie: gaśnica w łatwo dostępnym miejscu i trójkąt ostrzegawczy. Reszta zimowego zestawu to zdrowy rozsądek, nie przepis.',
    legend: ['Łopata, skrobaczka, szczotka', 'Trójkąt ostrzegawczy', 'Gaśnica (łatwo dostępna)', 'Sól na progach i podwoziu'],
  },
};

export const TIPS_PARTS: GuidePart[] = [
  {
    id: 'swiece-41-932', name: 'Świece zapłonowe OE L31 (zapas do skrzynki)', number: 'ACDelco 41-932',
    fitment: 'L31 Vortec 5.7; przerwa 0,060 cala (1,52 mm) wg manuala GM 1999 tom 1, s. 0-46 — do innych silników dobieraj świece z karty silnika',
    note: 'Dwie zapasowe świece w skrzynce ratują po zalaniu; komplet wymieniaj planowo, nie awaryjnie.',
    search: 'ACDelco 41-932 spark plug',
  },
  {
    id: 'cewka-d577', name: 'Cewka zapłonowa (zapas awaryjny)', number: 'ACDelco D577', gmNumber: '10489421',
    fitment: 'katalogi części otwartych w sesji wiążą D577 m.in. z C1500 1996–1999 — przed zakupem potwierdź rocznik i silnik, bo TBI i Vortec mają różne układy',
    note: 'Właściciele z forum wożą zapasową cewkę razem z modułem ICM; diagnoza najpierw, wymiana potem.',
    search: 'ACDelco D577 ignition coil 10489421',
  },
  {
    id: 'filtr-paliwa-gf626', name: 'Filtr paliwa (tani element eksploatacyjny)', number: 'ACDelco GF626',
    fitment: 'numer zgodny z listą części diagnostycznych na tej stronie; potwierdź rocznik i silnik przed zakupem',
    note: 'Zapchany filtr obciąża pompę paliwa — wymiana filtra jest tańsza niż wymiana pompy w baku.',
    search: 'ACDelco GF626 fuel filter',
  },
  {
    id: 'filtr-powietrza-a1300c', name: 'Filtr powietrza do fabrycznej obudowy', number: 'ACDelco A1300C',
    fitment: 'numer zgodny z listą części diagnostycznych na tej stronie; potwierdź rocznik i silnik przed zakupem',
    note: 'Czysty wkład w seryjnej obudowie pobierającej zimne powietrze wygrywa z otwartym stożkiem spod maski.',
    search: 'ACDelco A1300C air filter',
  },
  {
    id: 'kopulka-rotor', name: 'Kopułka i rotor rozdzielacza (zapas)', number: 'kopułka + rotor GMT400',
    fitment: 'dobieraj osobno pod TBI 1988–1995 i Vortec 1996–2000 — to inne kopułki; wilgoć w kopułce to klasyczna przyczyna wypadania zapłonu',
    note: 'Bez konkretnego numeru: dopasowanie zależy od silnika, potwierdź u producenta części.',
    search: 'GMT400 distributor cap rotor Vortec',
  },
  {
    id: 'modul-icm', name: 'Moduł zapłonowy ICM z pastą termoprzewodzącą', number: 'moduł ICM GMT400',
    fitment: 'dobieraj pod rocznik i silnik; przy wymianie zawsze świeża pasta termoprzewodząca pod modułem',
    note: 'Forum gmt400.com: zapasowy ICM wozi się w schowku, bo padnięty moduł unieruchamia auto bez ostrzeżenia.',
    search: 'GMT400 ignition control module ICM',
  },
  {
    id: 'sruby-side-post', name: 'Śruby klem bocznych side-post (mosiężne, dłuższe)', number: 'śruby side-post 3/8-16',
    fitment: 'akumulatory z klemami bocznymi; dłuższa śruba ułatwia podpięcie prostownika i przewodów rozruchowych',
    note: 'Nie dokręcaj na siłę: pęknięta obudowa akumulatora przy klemie to wyciek kwasu w przewody (opinie właścicieli forum).',
    search: 'side post battery terminal bolts brass',
  },
  {
    id: 'tasma-masowa', name: 'Taśma / przewód masowy silnik–nadwozie–rama', number: 'przewód masowy 4 AWG',
    fitment: 'zamiennik zgniłej taśmy plecionej; końcówki oczkowe pod śruby M8/M10, długość mierz na aucie',
    note: 'Forum: fabryczne taśmy plecione gniją; zwykły przewód akumulatorowy z oczkami spełnia to samo zadanie.',
    search: '4 AWG ground cable eyelet',
  },
];

export const TIPS_TOOLS: GuideTool[] = [
  { name: 'Multimetr cyfrowy', search: 'digital multimeter automotive', note: 'Napięcie akumulatora, spadki napięcia na masach i przewodach pod obciążeniem.' },
  { name: 'Próbnik napięcia 12 V', search: '12V test light automotive', note: 'Szybki test bezpieczników i zasilania bez rozbierania wiązki.' },
  { name: 'Skaner OBD-II z danymi na żywo', search: 'OBD2 scanner live data GM', note: 'Kody i parametry 1996+; do OBD-I do 1995 wystarczy zworka ALDL i lista kodów.' },
  { name: 'Nasadka / klucz 5,5 mm', search: '5.5mm nut driver socket', note: 'Śruby kopułki rozdzielacza i modułu ICM — forumowy must-have w skrzynce.' },
  { name: 'Szczotka do klem akumulatora', search: 'battery terminal cleaning brush', note: 'Czyszczenie klem bocznych i końcówek przewodów do gołego metalu.' },
  { name: 'Kompresor 12 V z manometrem', search: '12V tire inflator compressor gauge', note: 'Ciśnienie w oponach i zapasie; zapas bez powietrza nie ratuje.' },
  { name: 'Booster / jump pack', search: 'car jump starter booster pack', note: 'Rozruch bez drugiego auta; dobieraj pod pojemność silnika V8 i mróz.' },
];

export const TIPS_VALUES: GuideValue[] = [
  { label: 'PassLock relearn (auto learn)', value: '3 cykle po 10 min z zapłonem w RUN + 10 s OFF między cyklami; kod jest uczony przy kolejnej próbie rozruchu', source: 'procedura przywołana na forum gmt400.com (wątek „Start then stall”) — własnymi słowami w węźle T7' },
  { label: 'PassLock: kod trybu nauki', value: 'B3031 — moduł EVO/PassLock ustawia go po wejściu w procedurę relearn', source: 'forum gmt400.com, wątek „Start then stall” otwarty w sesji' },
  { label: 'PassLock: zakres lat', value: 'instrukcje C/K 1998 i Tahoe/Suburban 1999 opisują PassLock i kontrolkę SECURITY; starsze roczniki sprawdź indywidualnie', source: 'Owner’s Manual C/K 1998 s. 2-10, 2-73; Tahoe/Suburban 1999 s. 2-11 (Porady właściciela)' },
  { label: 'Pilot: synchronizacja po wymianie baterii', value: 'blisko auta przytrzymaj LOCK + UNLOCK co najmniej 5 s, aż zamki „przeskoczą”', source: 'Owner’s Manual 1997 s. 2-9; 1998 s. 2-7, 2-9; 1999 s. 2-8 (Porady właściciela)' },
  { label: 'Pilot: zasięg i oświetlenie wnętrza', value: 'zasięg ok. 1–9 m; jedno UNLOCK zapala oświetlenie wnętrza na 40 s, drugie w ciągu 5 s otwiera resztę drzwi', source: 'Owner’s Manual 1997–1999 jak wyżej (Porady właściciela)' },
  { label: 'Kompas w lusterku: kalibracja', value: 'przytrzymaj COMP ok. 8 s do napisu CAL, potem kręgi z prędkością do 8 km/h albo normalna jazda z zakrętami', source: 'Owner’s Manual GMC Suburban 1999 s. 2-49–2-50, otwarty w sesji — zakres: auta z tą opcją' },
  { label: 'Grzałka płynu chłodniczego (opcja USA)', value: 'pomaga od ok. −18 °C, podłącz co najmniej 4 h przed rozruchem; instalacja USA zakłada gniazdo 110 V — NIE podłączaj do 230 V', source: 'Owner’s Manual 1995 s. 2-18; 1998 s. 2-14 (Porady właściciela)' },
  { label: 'Bezpiecznik ECM-B', value: 'zasila pompę paliwa i sterownik PCM/VCM; skrzynka pod maską, przy zbiorniczku hamulcowym (1996–1999)', source: 'Owner’s Manual 1996 s. 6-72; 1997 s. 6-74; 1998 s. 6-74–6-75; 1999 s. 6-64 (Porady właściciela)' },
  { label: 'Spadek napięcia na przewodach rozruchowych', value: 'orientacyjnie: powyżej ok. 0,5 V spadku na odcinku przy kręceniu rozrusznikiem oznacza nadmierną rezystancję — NIEPEWNOŚĆ: granica z procedur warsztatowych przywołanych w sesji, potwierdź dla swojego rocznika', source: 'procedury testu przewodów akumulatora przywołane w sesji; kopie serwisowe osób trzecich to nie potwierdzenie producenta' },
  { label: 'Obowiązkowe wyposażenie w Polsce', value: 'gaśnica w łatwo dostępnym miejscu + trójkąt ostrzegawczy (§ 11 rozporządzenia o warunkach technicznych); apteczka i kamizelka w prywatnym aucie osobowym nie są obowiązkowe', source: 'rozporządzenie w sprawie warunków technicznych pojazdów § 11 ust. 1 pkt 13–14, omówienia otwarte w sesji — informacja ogólna, nie porada prawna' },
  { label: 'Świece L31', value: 'ACDelco 41-932, przerwa 0,060 cala (1,52 mm)', source: 'manual serwisowy GM 1999 C/K Truck tom 1, s. 0-46' },
  { label: 'Narzędzie do kopułki i ICM', value: 'nasadka / klucz 5,5 mm — śruby kopułki rozdzielacza i modułu zapłonowego', source: 'forum gmt400.com, wątek „Roadside Repair Kit?” otwarty w sesji (opinie właścicieli)' },
];

const OM = 'Instrukcje GM (Owner’s Manual) przywołane ze stroną w Poradach właściciela na tej stronie';
const FORUM_KIT = 'Forum gmt400.com, wątek „Roadside Repair Kit?” (opinie właścicieli): https://www.gmt400.com/threads/roadside-repair-kit.51287/';
const FORUM_MASY = 'Forum gmt400.com, wątek „Ground strap location” (opinie właścicieli): https://www.gmt400.com/threads/ground-strap-location.57606/page-2';
const FORUM_PASSLOCK = 'Forum gmt400.com, wątek „Start then stall” — procedura PassLock auto learn przywołana przez właścicieli: https://www.gmt400.com/threads/start-then-stall.51891/';
const GM99 = 'Manual serwisowy GM 1999 C/K Truck (GMT/99-CK)';
const PL_WYP = 'Rozporządzenie w sprawie warunków technicznych pojazdów § 11 ust. 1 pkt 13–14 (gaśnica i trójkąt) — informacja ogólna, nie porada prawna';

const L = {
  porady: { href: '/porady-wlasciciela', label: 'Porady właściciela z instrukcji GM' },
  diagnoza: { href: '/diagnoza', label: 'Diagnoza objawów' },
  kody: { href: '/kody-obd', label: 'Kody błędów OBD' },
  zaplon: { href: '/poradniki/zaplon', label: 'Przewodnik: zapłon' },
  paliwo: { href: '/poradniki/paliwo-csfi', label: 'Przewodnik: paliwo CSFI' },
  rozruch: { href: '/poradniki/rozruch-ladowanie', label: 'Przewodnik: rozruch i ładowanie' },
  gdzie: { href: '/poradniki/gdzie-kupic', label: 'Przewodnik: gdzie kupić części' },
  zamiennosc: { href: '/poradniki/zamiennosc', label: 'Przewodnik: zamienność części' },
  wnetrze: { href: '/poradniki/wnetrze', label: 'Przewodnik: wnętrze' },
  drzwi: { href: '/poradniki/drzwi', label: 'Przewodnik: drzwi' },
  hvac: { href: '/poradniki/hvac', label: 'Przewodnik: HVAC' },
  wycieraczki: { href: '/poradniki/wycieraczki', label: 'Przewodnik: wycieraczki' },
  korozja: { href: '/poradniki/korozja-progow', label: 'Przewodnik: korozja progów' },
  felgi: { href: '/poradniki/felgi-opony', label: 'Przewodnik: felgi i opony' },
  naped: { href: '/poradniki/naped-4x4', label: 'Przewodnik: napęd 4x4' },
  hamulce: { href: '/poradniki/hamulce-abs', label: 'Przewodnik: hamulce i ABS' },
  chlodzenie: { href: '/poradniki/chlodzenie', label: 'Przewodnik: chłodzenie' },
  pcm: { href: '/poradniki/pcm-0411', label: 'Przewodnik: swap PCM 0411' },
  bezpieczniki: { href: '/schematy/bezpieczniki', label: 'Bezpieczniki — pełne tabele' },
  rpo: { href: '/narzedzia/rpo', label: 'Dekoder RPO' },
  vin: { href: '/vin', label: 'Dekoder VIN' },
  momenty: { href: '/momenty-dokrecania', label: 'Momenty dokręcania' },
  pojemnosci: { href: '/pojemnosci', label: 'Pojemności i płyny' },
  przeglad: { href: '/dla-wlasciciela/przeglady', label: 'Przeglądy — dla właściciela' },
};

export const TIPS_START = 'E0';

export const TIPS_NODES: Record<string, GuideNode> = {
  E0: {
    id: 'E0', kind: 'start',
    title: 'Tips & tricks GMT400 — co chcesz załatwić taniej i mądrzej?',
    short: 'Ukryte funkcje, tanie naprawy najpierw, zestaw do wożenia, zima w Polsce i PassLock bez obchodzenia zabezpieczenia.',
    graphic: 'zestaw',
    sections: [
      {
        heading: 'Zasada: najpierw diagnoza i drobiazgi, potem części',
        body: [
          'GMT400 to auto, w którym większość awarii zaczyna się od drobiazgu: brudnej klemy, zgniłej taśmy masowej, wilgoci w kopułce, zapchanego filtra albo przepalonego bezpiecznika ECM-B. Ten przewodnik układa te drobiazgi w kolejność decyzji, żebyś nie kupował pompy paliwa, gdy winny jest bezpiecznik.',
          'Szczegółowe procedury z instrukcji GM (4x4, przyczepa, opony, pilot, ALDL) są w Poradach właściciela, a naprawy układów w 26 przewodnikach tematycznych — tutaj tylko triki, kolejność i odsyłacze, bez dublowania.',
        ],
        bullets: [
          'PassLock opisujemy wyłącznie jako relearn i diagnostykę — bez obchodzenia zabezpieczenia.',
          'Opinie z forum oznaczamy jako opinie, a niepewności wprost jako NIEPEWNOŚĆ.',
          'Każdy numer części potwierdź po VIN/RPO i roczniku przed zakupem.',
        ],
      },
    ],
    links: [L.porady, L.diagnoza, L.gdzie],
    answers: [
      { label: 'Ukryte funkcje kabiny, o których nie wiedziałem', next: 'A1' },
      { label: 'Tanie naprawy najpierw — od czego zacząć?', next: 'A2' },
      { label: 'Co wozić w aucie, żeby nie wracać lawetą?', next: 'A3' },
      { label: 'Zima i polskie realia', next: 'A4' },
      { label: 'Miga SECURITY / PassLock — nie odpala', next: 'A5' },
      { label: 'Zamienniki i zakupy bez wtopy', next: 'A6' },
      { label: 'Czego nie robić — mity i niebezpieczne triki', next: 'I1' },
    ],
    sources: [OM, FORUM_KIT],
  },
  A1: {
    id: 'A1', kind: 'question',
    title: 'Ukryte funkcje — kabina 1995–2000',
    short: 'DOME OVERRIDE, kompas, pilot i oświetlenie wnętrza: funkcje z instrukcji GM, nie z forumowych legend.',
    graphic: 'kabina',
    sections: [
      {
        heading: 'Co naprawdę jest w aucie',
        bullets: [
          'DOME OVERRIDE wyłącza automatyczne światła kabiny przy otwartych drzwiach — przydatne przy pracy przy aucie i na kempingu.',
          'Pokrętło jasności podświetlenia ma na końcu zakresu pozycję włączającą światła kabiny na stałe.',
          'Kompas w lusterku (opcja) kalibruje się sam, ale po wymianie lusterka albo przy silnym polu magnetycznym wymaga kalibracji CAL.',
          'Pilot: jedno UNLOCK otwiera drzwi kierowcy i zapala wnętrze na 40 s, drugie w ciągu 5 s otwiera resztę.',
        ],
      },
      {
        heading: 'Zakres lat — NIEPEWNOŚĆ',
        body: ['Powyższe opisują instrukcje 1997–1999. Wcześniejsze roczniki (1988–1994, inna deska) mają inne przełączniki i opcje — sprawdź w instrukcji swojego rocznika, zanim uznasz, że funkcja „nie działa”.'],
      },
    ],
    links: [L.porady, L.wnetrze],
    answers: [
      { label: 'Światła kabiny i DOME OVERRIDE krok po kroku', next: 'T9' },
      { label: 'Pilot przestał działać po wymianie baterii', next: 'T10' },
      { label: 'Ustaw wszystko raz — plan ukrytych funkcji', next: 'R6' },
    ],
    sources: [`${OM}: pilot 1997 s. 2-9, 1998 s. 2-7 i 2-9, 1999 s. 2-8`, 'Owner’s Manual GMC Suburban 1999 s. 2-49–2-50 (kompas)'],
  },
  A2: {
    id: 'A2', kind: 'question',
    title: 'Tanie naprawy najpierw — kolejność, która oszczędza pieniądze',
    short: 'Masy i klemy, zapłon, paliwo, bezpieczniki: od najtańszego sprawdzenia do wymiany części.',
    graphic: 'masy',
    sections: [
      {
        heading: 'Kolejność właściciela, nie sklepu',
        steps: [
          'Zasilanie: klemy boczne, przekładka między przewodami dodatnimi, taśmy masowe (T1).',
          'Bezpieczniki i przekaźniki: ECM-B, ECM-1, przekaźnik pompy (T4).',
          'Zapłon: kopułka, rotor, przewody, świece, moduł ICM, cewka (T2).',
          'Paliwo: filtr, ciśnienie, dopiero potem pompa i „pająk” CSFI (T3).',
          'Dopiero na końcu: sterownik, wiązka, mechanika silnika.',
        ],
      },
      {
        heading: 'Dlaczego to działa',
        body: ['Objawy złej masy i słabego zasilania udają awarie sterownika, pompy i skrzyni. Sprawdzenie klem i mas kosztuje szczotkę i kwadrans, a wymiana sprawnych części kosztuje tygodnie czekania na paczkę z USA.'],
      },
    ],
    links: [L.diagnoza, L.rozruch, L.kody],
    answers: [
      { label: 'Masy i klemy side-post', next: 'T1' },
      { label: 'Zapłon: kopułka, ICM, cewka', next: 'T2' },
      { label: 'Paliwo: filtr i przekaźnik przed pompą', next: 'T3' },
      { label: 'Bezpieczniki i przekaźniki — test bez zgadywania', next: 'T4' },
      { label: 'Weekendowy przegląd tanich rzeczy — plan', next: 'R2' },
    ],
    sources: [FORUM_MASY, OM],
  },
  A3: {
    id: 'A3', kind: 'question',
    title: 'Co wozić w GMT400 — zestaw, który ratuje przed lawetą',
    short: 'Pasek, ICM z pastą, kopułka, bezpieczniki, światło i przewody rozruchowe. Reszta to balast.',
    graphic: 'zestaw',
    sections: [
      {
        heading: 'Zasada doboru',
        body: ['Woź to, co: (1) psuje się bez ostrzeżenia, (2) da się wymienić przy drodze prostymi narzędziami i (3) w Polsce nie kupisz od ręki w niedzielę. Moduł ICM, kopułka z rotorem, pasek osprzętu i przekaźnik pompy spełniają wszystkie trzy warunki — tak samo opisują to właściciele na forum gmt400.com.'],
        bullets: [
          'Narzędzie do kopułki i ICM to nasadka 5,5 mm — bez niej zapasowy moduł jest bezużyteczny.',
          'Sprawdź windę koła zapasowego w domu: zardzewiała winda nie opuści zapasu przy drodze.',
          'Zapas bez powietrza też nie ratuje — ciśnienie sprawdzaj razem z kołami jezdnymi.',
        ],
      },
    ],
    links: [L.porady, L.felgi, L.zaplon],
    answers: [
      { label: 'Narzędzia, które naprawdę się przydają', next: 'T14' },
      { label: 'Gotowa lista zestawu — plan do spakowania', next: 'R1' },
      { label: 'Podwozie i zapas: winda, smarowanie, dreny', next: 'T6' },
    ],
    sources: [FORUM_KIT],
  },
  A4: {
    id: 'A4', kind: 'question',
    title: 'Zima i polskie realia — sól, mróz, wyposażenie',
    short: 'Gaśnica i trójkąt obowiązkowo, reszta to praktyka: sól na progach, rozruch na mrozie, płyny i opony.',
    graphic: 'zima',
    sections: [
      {
        heading: 'Polskie minimum i polska praktyka',
        bullets: [
          'Przepisy: gaśnica w łatwo dostępnym miejscu i trójkąt ostrzegawczy (§ 11 rozporządzenia). Apteczka i kamizelka w prywatnym aucie osobowym nie są obowiązkowe — wozić warto, obowiązku nie ma.',
          'Sól drogowa zjada progi i narożniki kabiny — mycie podwozia i drożne dreny to tańsza profilaktyka niż blacharka.',
          'Grzałka płynu z opcji USA jest na 110 V: bezpośrednie podłączenie do 230 V to zniszczenie grzałki i ryzyko pożaru.',
          'Łańcuchy śniegowe: tylko tył i nie przy każdym rozmiarze opon — szczegóły w Poradach właściciela.',
        ],
      },
    ],
    links: [L.korozja, L.felgi, L.porady, L.przeglad],
    answers: [
      { label: 'Rozruch na mrozie i grzałka 110 V', next: 'T11' },
      { label: 'Sól, progi i podwozie po zimie', next: 'T12' },
      { label: 'Zimowa checklistą PL — plan', next: 'R4' },
    ],
    sources: [PL_WYP, `${OM}: grzałka 1995 s. 2-18, 1998 s. 2-14; zima 1998 s. 4-36–4-37`],
  },
  A5: {
    id: 'A5', kind: 'question',
    title: 'SECURITY miga, silnik gaśnie — PassLock: relearn i diagnostyka',
    short: 'Tylko legalna procedura relearn i szukanie przyczyny. Bez obchodzenia zabezpieczenia.',
    sections: [
      {
        heading: 'Co robi PassLock',
        body: [
          'PassLock (instrukcje C/K 1998 i Tahoe/Suburban 1999) uzbraja się po wyjęciu kluczyka. Gdy moduł nie rozpozna sygnału z czujnika przy stacyjce, sterownik odcina paliwo: silnik zapala i gaśnie albo kręci bez zapalenia, a kontrolka SECURITY miga.',
          'Relearn ma sens po wymianie czujnika PassLock, modułu EVO/PassLock albo sterownika VCM/PCM. Gdy nic nie wymieniałeś, a SECURITY zaczęło migać samo — najpierw szukaj przyczyny (zasilanie, masy, wiązka przy kolumnie), bo relearn na uszkodzonym obwodzie nie pomoże.',
        ],
        bullets: [
          'SECURITY świeci stale w czasie jazdy: silnik da się ponownie uruchomić, ale system wymaga serwisu i auto nie jest chronione.',
          'Sprawdź też bezpiecznik i napięcie akumulatora przed procedurą — słabe zasilanie przerywa naukę kodu.',
        ],
      },
    ],
    links: [L.porady, L.pcm, L.diagnoza],
    answers: [
      { label: 'Procedura relearn krok po kroku (3 × 10 min)', next: 'T7' },
      { label: 'Relearn nie działa — diagnostyka przyczyny', next: 'T8' },
      { label: 'Nie odpala w ogóle — kolejność sprawdzeń', next: 'R3' },
    ],
    sources: [`${OM}: PassLock 1998 s. 2-10 i 2-73, 1999 s. 2-11`, FORUM_PASSLOCK],
  },
  A6: {
    id: 'A6', kind: 'question',
    title: 'Zamienniki i zakupy bez wtopy — numery, nie zgadywanie',
    short: 'Numer OE, rocznik i silnik przed kliknięciem „kup”. Tańszy zamiennik ma sens tylko, gdy pasuje.',
    sections: [
      {
        heading: 'Zasady zakupu części do GMT400 w Polsce',
        bullets: [
          'Zacznij od numeru OE/GM i kodu RPO, nie od nazwy handlowej — ta sama nazwa kryje różne wersje TBI i Vortec.',
          'Części eksploatacyjne (filtry, świece, kopułka) kupuj markowe; oszczędność na kopułce wraca wypadaniami zapłonu w deszczu.',
          'Przy częściach z USA licz wysyłkę i cło w głowie przed zamówieniem i sprawdzaj możliwość zwrotu.',
          'Podrobione części markowe zdarzają się na marketplace’ach — kupuj u sprawdzonych sprzedawców.',
        ],
      },
    ],
    links: [L.zamiennosc, L.gdzie, L.rpo, L.vin],
    answers: [
      { label: 'Zamienniki eksploatacyjne: co wolno, czego nie', next: 'T13' },
      { label: 'Jak czytać porady z forum i weryfikować numery', next: 'I2' },
      { label: 'STOP — zakupy, których nie robić', next: 'R5' },
    ],
    sources: [FORUM_KIT, 'Przewodniki Zamienność i Gdzie kupić na tej stronie (numery i źródła w tych przewodnikach)'],
  },
};

Object.assign(TIPS_NODES, {
  T1: {
    id: 'T1', kind: 'check', level: 'każdy',
    title: 'Masy i klemy side-post — pierwszy kwadrans każdej diagnostyki',
    short: 'Czyste klemy, przekładka między przewodami dodatnimi i całe taśmy masowe leczą połowę „duchów”.',
    graphic: 'masy',
    sections: [
      {
        heading: 'Klemy boczne (side-post)',
        steps: [
          'Odłącz minus, potem plus. Wyczyść klemy i końcówki przewodów szczotką do gołego metalu.',
          'Dwa przewody na plusie? Między nimi ma być przekładka o właściwej grubości — bez niej śruba nie dociśnie złącza i połączenie będzie się luzować na wybojach (opinie właścicieli forum).',
          'Dokręć pewnie, ale bez siłowania: zbyt mocne dokręcenie potrafi pęknąć obudowę akumulatora przy klemie i wpuścić kwas w przewody.',
          'Dłuższe mosiężne śruby side-post ułatwiają podpięcie prostownika i przewodów rozruchowych.',
        ],
      },
      {
        heading: 'Taśmy masowe',
        body: ['Fabryczne taśmy plecione (silnik–nadwozie, nadwozie–rama, okolice tylnej głowicy pasażera i ściany grodziowej) po latach gniją na zielono. Forumowa praktyka: wymień na zwykły przewód akumulatorowy z oczkami, przykręcony do czystego metalu. Dokładny przebieg zależy od rocznika — NIEPEWNOŚĆ: idź po przewodach na swoim aucie, nie po zdjęciu z innego rocznika.'],
        bullets: [
          'Korozja potrafi siedzieć pod izolacją przy końcówce przewodu — czysta klema nie znaczy czysty przewód.',
          'Pomiar spadku napięcia przy kręceniu rozrusznikiem pokazuje rezystancję, której nie widać okiem; orientacyjna granica ok. 0,5 V na odcinku (NIEPEWNOŚĆ — potwierdź dla rocznika).',
        ],
      },
    ],
    partIds: ['sruby-side-post', 'tasma-masowa'],
    toolNames: ['Multimetr cyfrowy', 'Szczotka do klem akumulatora'],
    links: [L.rozruch, L.diagnoza],
    answers: [
      { label: 'Po czyszczeniu dalej kręci słabo / gaśnie', next: 'R3' },
      { label: 'Elektryka OK — sprawdź zapłon', next: 'T2' },
      { label: 'Weekendowy przegląd tanich rzeczy', next: 'R2' },
    ],
    sources: [FORUM_MASY],
  },
  T2: {
    id: 'T2', kind: 'check', level: 'z narzędziami',
    title: 'Zapłon drobiazgi — kopułka, rotor, ICM i cewka',
    short: 'Wilgoć w kopułce i padnięty moduł ICM to klasyka GMT400. Zapas w schowku + klucz 5,5 mm.',
    sections: [
      {
        heading: 'Objawy, które wskazują na drobiazgi zapłonu',
        bullets: [
          'Wypadanie zapłonu w deszczu i po nocy na wilgoci: kopułka, rotor, przewody.',
          'Silnik gaśnie w czasie jazdy i nie chce zapalić na ciepło: moduł ICM (i cewka do sprawdzenia).',
          'Kręci, paliwo dochodzi, iskry brak: ICM, cewka, zasilanie i masy — w tej kolejności z przewodnikiem Zapłon.',
        ],
      },
      {
        heading: 'Trik właściciela: zapas i narzędzie',
        body: ['Właściciele na forum gmt400.com wożą zapasowy moduł ICM z pastą termoprzewodzącą, kopułkę z rotorem i czasem cewkę, bo te części padają bez ostrzeżenia, a w Polsce nie kupisz ich od ręki. Do wymiany przy drodze wystarczy nasadka 5,5 mm (śruby kopułki i modułu). Przy wymianie ICM zawsze świeża pasta pod modułem — bez niej moduł się przegrzewa.'],
      },
      {
        heading: 'Czego nie robić',
        body: ['Nie wymieniaj całego rozdzielacza „na wszelki wypadek”, zanim sprawdzisz kopułkę, rotor i moduł. I nie kupuj najtańszej kopułki bez nazwy — wilgoć i słaby plastik wracają jako wypadania zapłonu.'],
      },
    ],
    partIds: ['kopulka-rotor', 'modul-icm', 'cewka-d577', 'swiece-41-932'],
    toolNames: ['Nasadka / klucz 5,5 mm'],
    links: [L.zaplon, L.kody],
    answers: [
      { label: 'Brak iskry — pełna diagnostyka zapłonu', next: 'R3' },
      { label: 'Spakuj zapas zapłonu do skrzynki', next: 'R1' },
    ],
    sources: [FORUM_KIT, `${GM99} tom 1, s. 0-46 (świece L31 41-932, przerwa 1,52 mm)`],
  },
  T3: {
    id: 'T3', kind: 'check', level: 'z narzędziami',
    title: 'Paliwo: filtr i przekaźnik przed pompą w baku',
    short: 'Pompa paliwa to droga i pracochłonna wymiana. Filtr, bezpiecznik ECM-B i przekaźnik sprawdź najpierw.',
    sections: [
      {
        heading: 'Kolejność taniego sprawdzenia',
        steps: [
          'Słychać pompę przez chwilę po włączeniu zapłonu? Brak dźwięku: bezpiecznik ECM-B i przekaźnik pompy (T4).',
          'Filtr paliwa: zapchany obciąża pompę i dławi silnik pod obciążeniem — wymiana filtra jest tania, pompy nie.',
          'Ciśnienie paliwa manometrem na listwie/zaworze Schradera — wartości dla CSFI są w przewodniku Paliwo; nie zgaduj ciśnienia „na słuch”.',
          'Dopiero przy potwierdzonym braku ciśnienia i sprawnym zasilaniu: pompa, jej masa przy baku i wiązka.',
        ],
      },
      {
        heading: 'Trik: przekaźnik zapasowy',
        body: ['Zapasowy przekaźnik o tym samym numerze co fabryczny przekaźnik pompy kosztuje niewiele i mieści się w schowku. Zamiana testowa tylko na identyczny typ — inny układ styków potrafi zrobić zwarcie.'],
      },
    ],
    partIds: ['filtr-paliwa-gf626', 'filtr-powietrza-a1300c'],
    toolNames: ['Próbnik napięcia 12 V', 'Multimetr cyfrowy'],
    links: [L.paliwo, L.bezpieczniki, L.diagnoza],
    answers: [
      { label: 'Bezpieczniki i przekaźniki krok po kroku', next: 'T4' },
      { label: 'Nie odpala — cała kolejność', next: 'R3' },
    ],
    sources: [`${OM}: ECM-B 1996 s. 6-72, 1997 s. 6-74, 1998 s. 6-74–6-75, 1999 s. 6-64`, FORUM_KIT],
  },
  T4: {
    id: 'T4', kind: 'check', level: 'każdy',
    title: 'Bezpieczniki i przekaźniki — test bez zgadywania',
    short: 'ECM-B pod maską, próbnik w ręku i wymiana tylko na tę samą wartość. Mocniejszy bezpiecznik to pożar, nie naprawa.',
    sections: [
      {
        heading: 'Gdzie i co',
        body: ['Skrzynka pod maską jest z tyłu komory silnika, przy zbiorniczku płynu hamulcowego (1996–1999). ECM-B zasila pompę paliwa i sterownik PCM/VCM, ECM-1 wtryskiwacze i sterownik. Szczypce do bezpieczników są w skrzynce w kabinie. Pełne tabele: strona Bezpieczniki.'],
        steps: [
          'Bezpiecznik sprawdzaj próbnikiem na obu stykach przy włączonym obwodzie, nie tylko „pod światło”.',
          'Wymieniaj tylko na tę samą wartość co wyjęty — instrukcje nie podają amperażu, odczytaj go z bezpiecznika.',
          'Nowy bezpiecznik znów się pali: szukaj zwarcia. Wkładanie mocniejszego zamienia wiązkę w grzałkę.',
          'Przekaźniki zamieniaj testowo tylko między identycznymi numerami i zapisz, który skąd wyjąłeś.',
        ],
      },
    ],
    toolNames: ['Próbnik napięcia 12 V'],
    links: [L.bezpieczniki, L.porady, L.diagnoza],
    answers: [
      { label: 'Kręci, nie zapala — cała kolejność', next: 'R3' },
      { label: 'Drobiazgi wnętrza i drzwi', next: 'T5' },
    ],
    sources: [`${OM}: skrzynka pod maską 1996 s. 6-71–6-72, 1998 s. 6-74–6-75, 1999 s. 6-64`],
  },
  T5: {
    id: 'T5', kind: 'info', level: 'każdy',
    title: 'Wnętrze, drzwi i HVAC — drobiazgi, które psują humor, nie auto',
    short: 'Klipsy, zawiasy, dmuchawa i wycieraczki mają własne przewodniki. Tu tylko triki kolejności.',
    sections: [
      {
        heading: 'Tanie najpierw w kabinie',
        bullets: [
          'Opadające drzwi niszczą zamek i uszczelki — sworznie zawiasów wymień, zanim drzwi zaczną ocierać o próg (przewodnik Drzwi).',
          'Dmuchawa działa tylko na najwyższym biegu: zwykle rezystor dmuchawy, nie silnik (przewodnik HVAC).',
          'Wycieraczki żyją własnym życiem: płytka sterująca silnika wycieraczek i jej lutowania (przewodnik Wycieraczki).',
          'Trzeszczące plastiki i luźne panele: klipsy i spinki kupuj zestawem pod model, nie „uniwersalne” z marketu.',
        ],
      },
      {
        heading: 'Zasada',
        body: ['W kabinie prawie nic nie unieruchamia auta, więc naprawiaj w kolejności: bezpieczeństwo (drzwi, pasy, światła), potem wygoda (dmuchawa, szyby), na końcu kosmetyka.'],
      },
    ],
    links: [L.drzwi, L.hvac, L.wycieraczki, L.wnetrze],
    answers: [
      { label: 'Weekendowy przegląd tanich rzeczy', next: 'R2' },
      { label: 'Ukryte funkcje kabiny', next: 'A1' },
    ],
    sources: ['Przewodniki Drzwi, HVAC, Wycieraczki i Wnętrze na tej stronie (źródła w tych przewodnikach)'],
  },
  T6: {
    id: 'T6', kind: 'check', level: 'każdy',
    title: 'Podwozie i zapas — winda, dreny i smarowanie',
    short: 'Zardzewiała winda zapasu i zapchane dreny to awarie, które odkrywasz w najgorszym momencie.',
    sections: [
      {
        heading: 'Sprawdź w domu, nie przy drodze',
        steps: [
          'Opuść i podnieś koło zapasowe windą: mechanizm lubi rdzewieć na stałe (opinie właścicieli forum). Nasmaruj i sprawdź ciśnienie w zapasie.',
          'Dreny progów i drzwi: drożne dreny to sucha kabina i wolniejsza korozja (przewodnik Korozja progów).',
          'Punkty smarowania zawieszenia i wału (jeśli są kalamitki): smaruj przy wymianie oleju, nie „jak zacznie skrzypieć”.',
          'Po zimie: mycie podwozia z soli, oględziny przewodów hamulcowych i paliwowych.',
        ],
      },
      {
        heading: 'Bezpieczeństwo',
        body: ['Pod auto wchodź tylko na podpory o właściwej nośności, na równym podłożu, z klinami pod kołami. Podnośnik z zestawu służy do zmiany koła, nie do pracy pod autem.'],
      },
    ],
    toolNames: ['Kompresor 12 V z manometrem'],
    links: [L.korozja, L.felgi, L.hamulce],
    answers: [
      { label: 'Sól i progi po zimie', next: 'T12' },
      { label: 'Zestaw do wożenia — plan', next: 'R1' },
    ],
    sources: [FORUM_KIT, 'Przewodnik Korozja progów na tej stronie'],
  },
  T7: {
    id: 'T7', kind: 'check', level: 'każdy',
    title: 'PassLock relearn krok po kroku — 3 cykle po 10 minut',
    short: 'Legalna procedura auto learn po wymianie czujnika, modułu albo sterownika. Zegar i cierpliwość.',
    sections: [
      {
        heading: 'Zanim zaczniesz',
        bullets: [
          'Naładowany akumulator i sprawne zasilanie: procedura trwa ponad pół godziny z zapłonem włączonym.',
          'Skasuj kody błędów PassLock/PCM, jeśli masz skaner; moduł ustawi B3031 w trybie nauki — to oczekiwane.',
          'Relearn dotyczy wymiany czujnika PassLock, modułu EVO/PassLock albo VCM/PCM. Nowy, nigdy niepodłączany sterownik może nie wymagać procedury.',
        ],
      },
      {
        heading: 'Procedura (własnymi słowami)',
        steps: [
          'Kluczyk w pozycji ON. Na chwilę przekręć do CRANK (nie uruchamiaj silnika) i puść z powrotem do RUN. Nie wyłączaj zapłonu w trakcie cyklu.',
          'Czekaj 10 minut, obserwując SECURITY: po wymianie czujnika miga przez cały czas; po wymianie modułu lub używanego sterownika miga chwilę, potem świeci stale. Pod koniec cyklu kontrolka gaśnie.',
          'Wyłącz zapłon (OFF) i odczekaj 10 sekund.',
          'Powtórz cykl jeszcze dwa razy (łącznie trzy cykle po 10 minut).',
          'Kod jest uczony przy kolejnej próbie rozruchu: OFF → CRANK → ON. Silnik powinien zapalić i pracować, a SECURITY zgasnąć po uruchomieniu.',
        ],
      },
      {
        heading: 'Czego tu nie ma',
        body: ['Świadomie nie opisujemy obchodzenia zabezpieczenia. Jeśli relearn nie pomaga, przyczyną jest zwykle uszkodzony obwód, czujnik, moduł albo zasilanie — diagnostyka w węźle T8, a naprawa u elektryka samochodowego.'],
      },
    ],
    toolNames: ['Skaner OBD-II z danymi na żywo'],
    links: [L.porady, L.pcm, L.kody],
    answers: [
      { label: 'Relearn nie działa — diagnostyka', next: 'T8' },
      { label: 'Nie odpala z innego powodu — kolejność', next: 'R3' },
    ],
    sources: [FORUM_PASSLOCK, `${OM}: PassLock 1998 s. 2-10 i 2-73, 1999 s. 2-11`],
  },
  T8: {
    id: 'T8', kind: 'check', level: 'z narzędziami',
    title: 'PassLock: relearn nie działa — diagnostyka przyczyny',
    short: 'SECURITY nigdy nie miga, świeci stale albo wraca po relearn: szukaj obwodu, zasilania i mas.',
    sections: [
      {
        heading: 'Czytaj zachowanie kontrolki',
        bullets: [
          'W procedurze relearn SECURITY zawsze miga przynajmniej chwilę. Brak migania przez cały cykl oznacza, że nauka się nie odbywa — możliwy otwarty obwód między czujnikiem przy stacyjce a modułem (opinia z wątku forum).',
          'SECURITY świeci stale w czasie jazdy: system wymaga serwisu, auto nie jest chronione, ale silnik da się ponownie uruchomić (instrukcja 1998).',
          'Miganie po zgaśnięciu silnika: zaczekaj, aż przestanie migać, dopiero wtedy próbuj ponownie; puść kluczyk ze START od razu po zapaleniu silnika.',
        ],
      },
      {
        heading: 'Kolejność sprawdzeń',
        steps: [
          'Akumulator, klemy i masy (T1) — słabe zasilanie udaje awarię PassLock.',
          'Bezpieczniki obwodu i złącza przy kolumnie kierownicy: ślady wcześniejszych napraw, przetarte przewody, luźne wtyczki.',
          'Kody błędów skanerem, w tym B3031 i kody sterownika; zapisz je przed kasowaniem.',
          'Dopiero potem: czujnik PassLock, moduł EVO/PassLock, sterownik — wymiana każdego z nich wymaga relearn (T7).',
        ],
      },
    ],
    toolNames: ['Skaner OBD-II z danymi na żywo', 'Multimetr cyfrowy'],
    links: [L.diagnoza, L.pcm, L.bezpieczniki],
    answers: [
      { label: 'Wróć do procedury relearn', next: 'T7' },
      { label: 'Masy i klemy najpierw', next: 'T1' },
    ],
    sources: [FORUM_PASSLOCK, `${OM}: PassLock 1998 s. 2-10 i 2-73, 1999 s. 2-11`],
  },
  T9: {
    id: 'T9', kind: 'info', level: 'każdy',
    title: 'Światła kabiny, DOME OVERRIDE i kompas — ustaw raz, używaj zawsze',
    short: 'Przycisk pod włącznikiem świateł, pokrętło jasności i kalibracja kompasu CAL.',
    graphic: 'kabina',
    sections: [
      {
        heading: 'DOME OVERRIDE i pokrętło jasności',
        bullets: [
          'DOME OVERRIDE wciśnięty: światła kabiny nie zapalają się przy otwartych drzwiach. Wyciśnięty („out”): praca automatyczna.',
          'Pokrętło jasności obrócone do końca w górę (drugi zatrzask w instrukcji 1999) włącza światła kabiny na stałe, niezależnie od drzwi.',
          'Po zamknięciu drzwi światła gasną z opóźnieniem (illuminated entry) — to funkcja, nie usterka.',
        ],
      },
      {
        heading: 'Kompas w lusterku (opcja)',
        steps: [
          'COMP krótko: włączenie/wyłączenie kompasu. MIRROR przytrzymany ok. 3 s: ściemnianie elektrochromatyczne.',
          'Kalibracja: przytrzymaj COMP ok. 8 s, aż pojawi się CAL, potem jedź w kółko do 8 km/h albo normalnie z zakrętami, aż pokaże kierunek.',
          'Magnesy przy lusterku (uchwyt telefonu, antena) potrafią rozkalibrować kompas — usuń źródło zakłóceń przed kalibracją.',
        ],
      },
      {
        heading: 'NIEPEWNOŚĆ zakresu',
        body: ['Opis z instrukcji Tahoe/Suburban i GMC Suburban 1999. Pickup i wcześniejsze roczniki mogą mieć inne przełączniki albo brak opcji — sprawdź deskę swojego auta i instrukcję rocznika.'],
      },
    ],
    links: [L.porady, L.wnetrze],
    answers: [
      { label: 'Pilot i synchronizacja', next: 'T10' },
      { label: 'Plan ukrytych funkcji', next: 'R6' },
    ],
    sources: ['Owner’s Manual Chevrolet Tahoe/Suburban 1999 s. 2-42–2-45', 'Owner’s Manual GMC Suburban 1999 s. 2-49–2-50'],
  },
  T10: {
    id: 'T10', kind: 'info', level: 'każdy',
    title: 'Pilot centralnego zamka — synchronizacja i zasięg',
    short: 'Po wymianie baterii: LOCK + UNLOCK przez co najmniej 5 sekund przy aucie.',
    sections: [
      {
        heading: 'Synchronizacja (nie programowanie nowego pilota)',
        steps: [
          'Stań blisko auta i przytrzymaj jednocześnie LOCK i UNLOCK co najmniej 5 sekund.',
          'Zamki powinny „przeskoczyć” na potwierdzenie. Brak reakcji: bateria pilota, potem serwis.',
          'To synchronizacja istniejącego pilota po wymianie baterii. Przypisanie nowego pilota i kasowanie zgubionego to procedura serwisowa — instrukcja mówi o maks. 4 pilotach i zabraniu wszystkich pozostałych do serwisu po zgubieniu jednego.',
        ],
      },
      {
        heading: 'Codzienna praktyka',
        bullets: [
          'Zasięg ok. 1–9 m; w deszczu i śniegu podejdź bliżej albo unieś pilota wyżej.',
          'Jedno UNLOCK: drzwi kierowcy i oświetlenie wnętrza na 40 s. Drugie w ciągu 5 s: pozostałe drzwi.',
          'Podwójne LOCK: krótki sygnał klaksonu jako potwierdzenie zamknięcia.',
        ],
      },
    ],
    links: [L.porady, L.drzwi],
    answers: [
      { label: 'Światła kabiny i kompas', next: 'T9' },
      { label: 'Plan ukrytych funkcji', next: 'R6' },
    ],
    sources: [`${OM}: pilot 1997 s. 2-9, 1998 s. 2-7 i 2-9, 1999 s. 2-8`],
  },
  T11: {
    id: 'T11', kind: 'check', level: 'każdy',
    title: 'Rozruch na mrozie — akumulator, płyny i grzałka 110 V',
    short: 'Mróz obnaża słaby akumulator i gęsty olej. Grzałka USA to 110 V — nigdy prosto w 230 V.',
    graphic: 'zima',
    sections: [
      {
        heading: 'Przed mrozem',
        bullets: [
          'Akumulator: czyste klemy (T1), naładowany, bez „już ledwo kręci” jesienią — zimą nie będzie lepiej.',
          'Płyn chłodniczy: stężenie na polski mróz sprawdzone areometrem/testerem, nie „na oko” po kolorze.',
          'Płyn do spryskiwaczy zimowy i sprawne pióra wycieraczek; skrobaczka i szczotka w aucie, nie w garażu.',
          'Olej o lepkości dobranej do silnika i klimatu z karty silnika/pojemności — gęsty olej to cięższy rozruch.',
        ],
      },
      {
        heading: 'Grzałka płynu chłodniczego (opcja)',
        body: ['Instrukcje 1995 i 1998 opisują grzałkę pomocną od ok. −18 °C, podłączaną co najmniej 4 godziny przed rozruchem, z przewodem po stronie kierowcy. Instalacja zakłada gniazdo 110 V (USA). W Polsce nie podłączaj jej bezpośrednio do 230 V — zleć elektrykowi sprawdzenie i ewentualną przeróbkę z transformatorem albo wymianę grzałki na 230 V.'],
      },
    ],
    toolNames: ['Booster / jump pack', 'Multimetr cyfrowy'],
    links: [L.rozruch, L.chlodzenie, L.pojemnosci, L.porady],
    answers: [
      { label: 'Zimowa checklistą PL — plan', next: 'R4' },
      { label: 'Słabo kręci — masy i klemy', next: 'T1' },
    ],
    sources: [`${OM}: grzałka 1995 s. 2-18, 1998 s. 2-14; zima 1998 s. 4-36–4-37`],
  },
  T12: {
    id: 'T12', kind: 'check', level: 'każdy',
    title: 'Sól, progi i podwozie — polska zima zjada blachę',
    short: 'Mycie podwozia, drożne dreny i wosk w profilach są tańsze niż wymiana progów.',
    graphic: 'zima',
    sections: [
      {
        heading: 'Profilaktyka po polsku',
        steps: [
          'Po sezonie solnym: dokładne mycie podwozia, nadkoli i progów; usuń błoto z zakamarków za kołami.',
          'Dreny progów i drzwi drożne — stojąca woda w progu robi korozję od środka (przewodnik Korozja progów).',
          'Wosk do profili zamkniętych po wysuszeniu; bąble pod lakierem to już blacharka, nie kosmetyka.',
          'Oględziny przewodów hamulcowych i paliwowych przy okazji mycia — sól atakuje stalowe przewody.',
        ],
      },
      {
        heading: 'Wyposażenie obowiązkowe i rozsądkowe',
        body: ['Przepisy wymagają gaśnicy w łatwo dostępnym miejscu i trójkąta ostrzegawczego. Zimą dołóż z rozsądku: łopatę, skrobaczkę, szczotkę, płyn do spryskiwaczy, latarkę, ciepłe ubranie i piasek albo matę pod koła — tak opisuje zimowy zestaw instrukcja C/K 1998.'],
      },
    ],
    links: [L.korozja, L.hamulce, L.przeglad],
    answers: [
      { label: 'Zimowa checklistą PL — plan', next: 'R4' },
      { label: 'Podwozie i zapas — sprawdzenia', next: 'T6' },
    ],
    sources: [PL_WYP, `${OM}: zima 1998 s. 4-36–4-37`, 'Przewodnik Korozja progów na tej stronie'],
  },
  T13: {
    id: 'T13', kind: 'info', level: 'każdy',
    title: 'Zamienniki eksploatacyjne — co wolno tanio, czego nie',
    short: 'Filtry i świece markowe, kopułka markowa, a oszczędność szukaj w logistyce, nie w jakości zapłonu.',
    sections: [
      {
        heading: 'Gdzie zamiennik ma sens',
        bullets: [
          'Filtry powietrza i paliwa, pasek osprzętu, żarówki, bezpieczniki: markowy zamiennik o właściwym numerze jest w porządku.',
          'Taśma masowa: zwykły przewód akumulatorowy z oczkami zamiast fabrycznej plecionki (T1).',
          'Śruby side-post: dłuższe mosiężne zamiast fabrycznych ułatwiają życie bez zmiany instalacji.',
        ],
      },
      {
        heading: 'Gdzie tanio znaczy drogo',
        bullets: [
          'Kopułka, rotor, moduł ICM i cewka bez nazwy: wypadania zapłonu i unieruchomienie bez ostrzeżenia.',
          'Części „pasujące do wszystkiego” bez numeru OE: TBI i Vortec wyglądają podobnie, a nie są zamienne.',
          'Podrobione części markowe z marketplace’u: cena jak oryginał, jakość jak loteria.',
        ],
      },
    ],
    partIds: ['filtr-powietrza-a1300c', 'filtr-paliwa-gf626', 'swiece-41-932'],
    links: [L.zamiennosc, L.gdzie, L.rpo],
    answers: [
      { label: 'Jak weryfikować numery i porady z forum', next: 'I2' },
      { label: 'STOP — zakupy, których nie robić', next: 'R5' },
    ],
    sources: [FORUM_KIT, 'Przewodnik Zamienność na tej stronie'],
  },
  T14: {
    id: 'T14', kind: 'info', level: 'każdy',
    title: 'Narzędzia właściciela — mały zestaw, który robi robotę',
    short: 'Multimetr, próbnik, klucz 5,5 mm, latarka i kompresor. Reszta poczeka w garażu.',
    sections: [
      {
        heading: 'Minimum w aucie',
        bullets: [
          'Nasadka/klucz 5,5 mm do kopułki i ICM oraz klucze do klem akumulatora.',
          'Próbnik 12 V i multimetr: bezpieczniki, zasilanie, masy — bez nich diagnostyka to zgadywanie.',
          'Latarka czołowa, rękawice, taśma izolacyjna i trytytki, kawałek przewodu i konektory.',
          'Kompresor 12 V z manometrem i booster albo przewody rozruchowe.',
          'Skaner OBD-II dla 1996+; dla OBD-I do 1995 zworka ALDL i lista kodów (Porady właściciela).',
        ],
      },
      {
        heading: 'Czego nie wozić',
        body: ['Całego warsztatu. Ciężka skrzynia narzędzi bez zapasowych części nie uratuje przed padniętym ICM, a zajmuje miejsce i kusi złodzieja. Zestaw ma odpowiadać częściom, które wożisz (R1).'],
      },
    ],
    toolNames: ['Multimetr cyfrowy', 'Próbnik napięcia 12 V', 'Nasadka / klucz 5,5 mm', 'Kompresor 12 V z manometrem', 'Booster / jump pack', 'Skaner OBD-II z danymi na żywo'],
    links: [L.porady, L.kody, L.diagnoza],
    answers: [
      { label: 'Gotowa lista zestawu — plan', next: 'R1' },
      { label: 'Weekendowy przegląd tanich rzeczy', next: 'R2' },
    ],
    sources: [FORUM_KIT],
  },
});

Object.assign(TIPS_NODES, {
  I1: {
    id: 'I1', kind: 'info',
    title: 'Czego nie robić — mity i niebezpieczne triki',
    short: 'Mocniejszy bezpiecznik, jazda 4x4 po asfalcie i „magiczne” dodatki to drogie lekcje.',
    sections: [
      {
        heading: 'STOP lista właściciela',
        bullets: [
          'Mocniejszy bezpiecznik zamiast szukania zwarcia: wiązka staje się grzałką, a auto paliwem.',
          'Obchodzenie PassLock: nie opisujemy i nie polecamy — relearn i naprawa obwodu to legalna droga (T7, T8).',
          'Jazda w 4x4 po suchym asfalcie: zużycie opon, trudne przełączanie i hałas skrzyni rozdzielczej (instrukcja 1998).',
          'Grzałka 110 V prosto w polskie 230 V: zniszczona grzałka i ryzyko pożaru.',
          'Praca pod autem na samym podnośniku z zestawu: tylko podpory o właściwej nośności.',
          '„Reset” skrzyni odłączaniem akumulatora i podobne legendy: brak procedury w dokumentach GM — Porady właściciela świadomie pomijają takie karty.',
        ],
      },
      {
        heading: 'Jak rozpoznać mit',
        body: ['Mit zwykle nie ma rocznika, numeru części ani strony instrukcji, za to ma obietnicę „u mnie działa”. Weryfikacja w węźle I2 zajmuje pięć minut i oszczędza weekend.'],
      },
    ],
    links: [L.porady, L.naped, L.hamulce],
    answers: [
      { label: 'Jak weryfikować porady z forum', next: 'I2' },
      { label: 'STOP — zakupy, których nie robić', next: 'R5' },
    ],
    sources: [`${OM}: 4x4 z dźwignią 1998 s. 2-22–2-23; grzałka 1995 s. 2-18, 1998 s. 2-14`, 'Porady właściciela: karty pominięte bez potwierdzenia w dokumentach GM'],
  },
  I2: {
    id: 'I2', kind: 'info',
    title: 'Jak czytać porady z forum i weryfikować numery części',
    short: 'Rocznik, silnik, numer OE i strona instrukcji. Bez tego porada jest tylko anegdotą.',
    sections: [
      {
        heading: 'Checklista weryfikacji w 5 minut',
        steps: [
          'Czy porada podaje rocznik, model i silnik? GMT400 1988–2000 to kilka różnych aut pod jedną nazwą.',
          'Czy numer części zgadza się z katalogiem dla Twojego VIN/RPO, a nie tylko z opisem sprzedawcy?',
          'Czy źródłem jest instrukcja GM ze stroną, czy kopia serwisowa osób trzecich? Kopie nie są potwierdzeniem producenta.',
          'Czy forumowa opinia dotyczy tego samego układu (TBI vs Vortec, 2WD vs 4WD, pickup vs SUV)?',
          'Czy ktoś podaje cenę i „pewny” efekt bez pomiaru? Traktuj jako marketing, nie dane.',
        ],
      },
      {
        heading: 'NIEPEWNOŚĆ oznaczaj wprost',
        body: ['Gdy źródła się różnią albo zakres lat jest niepewny, ten przewodnik pisze NIEPEWNOŚĆ. Rób tak samo we własnych notatkach: za rok podziękujesz sobie za uczciwe „nie wiem”, zamiast zgadywać od nowa.'],
      },
    ],
    links: [L.rpo, L.vin, L.zamiennosc, L.gdzie],
    answers: [
      { label: 'Zamienniki eksploatacyjne', next: 'T13' },
      { label: 'STOP — zakupy, których nie robić', next: 'R5' },
    ],
    sources: [FORUM_KIT, FORUM_MASY],
  },
  R1: {
    id: 'R1', kind: 'solution', level: 'każdy',
    title: 'Plan: zestaw do wożenia w GMT400',
    short: 'Spakuj raz, sprawdzaj co sezon: zapłon, pasek, bezpieczniki, światło, rozruch i zapas z powietrzem.',
    graphic: 'zestaw',
    sections: [
      {
        heading: 'Lista do spakowania',
        bullets: [
          'Części: moduł ICM z pastą, kopułka z rotorem, 2 świece, przekaźnik pompy (ten sam numer), pasek osprzętu, zestaw bezpieczników.',
          'Narzędzia: klucz 5,5 mm, klucze do klem, próbnik 12 V, latarka czołowa, rękawice, taśma i trytytki.',
          'Rozruch i koła: booster albo przewody rozruchowe, kompresor 12 V z manometrem, sprawna winda zapasu i zapas z powietrzem.',
          'Bezpieczeństwo i przepisy PL: gaśnica w łatwo dostępnym miejscu, trójkąt ostrzegawczy, kamizelka z rozsądku.',
          'Zima: łopata, skrobaczka, szczotka, płyn do spryskiwaczy, ciepłe ubranie.',
        ],
      },
      {
        heading: 'Utrzymanie zestawu',
        body: ['Co sezon: ciśnienie w zapasie, stan boostera, data ważności gaśnicy według producenta i czy zapasowy pasek dalej pasuje po ewentualnych zmianach osprzętu.'],
      },
    ],
    partIds: ['modul-icm', 'kopulka-rotor', 'swiece-41-932'],
    toolNames: ['Nasadka / klucz 5,5 mm', 'Próbnik napięcia 12 V', 'Kompresor 12 V z manometrem', 'Booster / jump pack'],
    links: [L.porady, L.felgi],
    answers: [],
    sources: [FORUM_KIT, PL_WYP],
  },
  R2: {
    id: 'R2', kind: 'solution', level: 'każdy',
    title: 'Plan: weekendowy przegląd tanich rzeczy',
    short: 'Dwie godziny, szczotka i próbnik: masy, bezpieczniki, filtry, dreny, zapas i światła kabiny.',
    sections: [
      {
        heading: 'Kolejność prac',
        steps: [
          'Klemy i masy: czyszczenie, przekładka plusa, oględziny taśm masowych (T1).',
          'Bezpieczniki ECM-B/ECM-1 próbnikiem, zapasowe bezpieczniki do schowka (T4).',
          'Filtr powietrza i paliwa: wymiana, jeśli historia nieznana (T3, T13).',
          'Kopułka i rotor: oględziny wilgoci i śladów przebicia; zapas do skrzynki (T2).',
          'Zapas: winda, ciśnienie, klucz do kół; dreny progów i drzwi (T6).',
          'Kabina: DOME OVERRIDE, pilot, kompas — ustaw i przetestuj (T9, T10).',
        ],
      },
      {
        heading: 'Efekt',
        body: ['Po takim przeglądzie większość „nagłych” awarii GMT400 przestaje być nagła: albo są naprawione, albo masz część i narzędzie w aucie.'],
      },
    ],
    partIds: ['filtr-powietrza-a1300c', 'filtr-paliwa-gf626', 'tasma-masowa'],
    toolNames: ['Szczotka do klem akumulatora', 'Próbnik napięcia 12 V', 'Multimetr cyfrowy'],
    links: [L.diagnoza, L.przeglad, L.pojemnosci],
    answers: [],
    sources: [FORUM_MASY, FORUM_KIT, OM],
  },
  R3: {
    id: 'R3', kind: 'solution', level: 'z narzędziami',
    title: 'Plan: nie odpala — kolejność sprawdzeń bez wymiany na ślepo',
    short: 'Zasilanie, SECURITY, bezpieczniki, iskra, paliwo. Dopiero potem części.',
    sections: [
      {
        heading: 'Kolejność',
        steps: [
          'Kręci żwawo? Nie: akumulator, klemy, masy, rozrusznik (T1, przewodnik Rozruch).',
          'SECURITY miga i silnik gaśnie po zapaleniu: PassLock — relearn tylko po wymianie elementów, inaczej diagnostyka (T7, T8).',
          'Kręci, nie zapala, SECURITY gaśnie: bezpieczniki ECM-B/ECM-1 i przekaźnik pompy (T4).',
          'Iskra: kopułka, rotor, ICM, cewka (T2, przewodnik Zapłon).',
          'Paliwo: dźwięk pompy, filtr, ciśnienie manometrem (T3, przewodnik Paliwo).',
          'Kody błędów: OBD-II skanerem, OBD-I zworką ALDL i listą kodów.',
        ],
      },
      {
        heading: 'Zasada stopu',
        body: ['Jeśli kolejność wskazuje na sterownik, wiązkę albo mechanikę silnika, zatrzymaj się i zbierz kody oraz pomiary przed zakupem części. Wymiana sterownika bez diagnozy to najdroższy sposób uczenia się elektryki.'],
      },
    ],
    partIds: ['modul-icm', 'cewka-d577', 'filtr-paliwa-gf626'],
    toolNames: ['Multimetr cyfrowy', 'Próbnik napięcia 12 V', 'Skaner OBD-II z danymi na żywo'],
    links: [L.diagnoza, L.zaplon, L.paliwo, L.rozruch, L.kody],
    answers: [],
    sources: [FORUM_PASSLOCK, FORUM_MASY, OM],
  },
  R4: {
    id: 'R4', kind: 'solution', level: 'każdy',
    title: 'Plan: zimowa checklistą w Polsce',
    short: 'Akumulator, płyny, opony, sól i wyposażenie obowiązkowe — przed pierwszym mrozem, nie po nim.',
    graphic: 'zima',
    sections: [
      {
        heading: 'Checklista',
        steps: [
          'Akumulator i klemy (T1); booster naładowany w aucie.',
          'Płyn chłodniczy sprawdzony na mróz, płyn do spryskiwaczy zimowy, pióra wycieraczek.',
          'Opony zimowe/całoroczne i ciśnienia z naklejki; łańcuchy tylko tył i tylko przy dopuszczalnym rozmiarze (Porady właściciela).',
          'Gaśnica łatwo dostępna i trójkąt w aucie; łopata, skrobaczka, szczotka, latarka, ciepłe ubranie.',
          'Grzałka USA 110 V: tylko przez sprawdzoną instalację, nigdy prosto w 230 V (T11).',
          'Po sezonie: mycie podwozia z soli, dreny, oględziny progów i przewodów (T12).',
        ],
      },
    ],
    toolNames: ['Booster / jump pack', 'Kompresor 12 V z manometrem'],
    links: [L.felgi, L.korozja, L.porady, L.chlodzenie],
    answers: [],
    sources: [PL_WYP, `${OM}: zima 1998 s. 4-36–4-37; łańcuchy 1995 s. 6-66, 1998 s. 6-60–6-61, 1999 s. 6-50`],
  },
  R5: {
    id: 'R5', kind: 'solution', level: 'każdy',
    title: 'STOP — zakupy i triki, których nie robić',
    short: 'Bez numeru OE, bez rocznika i bez diagnozy nie kupuj. Tanio i szybko zwykle znaczy dwa razy.',
    sections: [
      {
        heading: 'Nie kupuj, gdy',
        bullets: [
          'Sprzedawca nie podaje numeru OE ani zakresu roczników/silników, a część „pasuje do GMT400”.',
          'Kopułka, ICM albo cewka są bezmarkowe i podejrzanie tanie — zapłon nie wybacza oszczędności.',
          'Diagnoza brzmi „chyba pompa / chyba sterownik” bez pomiaru ciśnienia, iskry i zasilania (R3).',
          'Część z USA nie ma możliwości zwrotu, a dopasowanie jest „prawie pewne”.',
          'Trik wymaga mocniejszego bezpiecznika, obchodzenia PassLock albo grzałki 110 V w gnieździe 230 V (I1).',
        ],
      },
      {
        heading: 'Zamiast tego',
        body: ['Zweryfikuj numer po VIN/RPO (I2), sprawdź zamienność w przewodniku Zamienność i kup markową część eksploatacyjną raz, zamiast taniej dwa razy.'],
      },
    ],
    links: [L.zamiennosc, L.gdzie, L.rpo, L.vin],
    answers: [],
    sources: [FORUM_KIT, 'Węzeł I1: instrukcje GM 1998 s. 2-22–2-23, grzałka 1995 s. 2-18 i 1998 s. 2-14'],
  },
  R6: {
    id: 'R6', kind: 'solution', level: 'każdy',
    title: 'Plan: ukryte funkcje — ustaw raz i zapomnij',
    short: 'DOME OVERRIDE, pilot, kompas i oświetlenie wnętrza w jednym kwadransie.',
    graphic: 'kabina',
    sections: [
      {
        heading: 'Kwadrans w kabinie',
        steps: [
          'DOME OVERRIDE: przetestuj pozycję automatyczną i wyłączoną; zostaw automatyczną na co dzień (T9).',
          'Pokrętło jasności: ustaw podświetlenie i sprawdź pozycję świateł kabiny na końcu zakresu.',
          'Pilot: synchronizacja LOCK + UNLOCK co najmniej 5 s, test zasięgu i podwójnego LOCK (T10).',
          'Kompas (opcja): kalibracja CAL i kręgi do 8 km/h albo normalna jazda (T9).',
          'Zapisz w notatkach auta, które opcje Twoje auto faktycznie ma — rocznik i wyposażenie różnią się między egzemplarzami.',
        ],
      },
    ],
    links: [L.porady, L.wnetrze, L.drzwi],
    answers: [],
    sources: [`${OM}: pilot 1997 s. 2-9, 1998 s. 2-7 i 2-9, 1999 s. 2-8`, 'Owner’s Manual GMC Suburban 1999 s. 2-49–2-50 (kompas)'],
  },
});
