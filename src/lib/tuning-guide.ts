import type { GuideGraphic, GuideNode, GuidePart, GuideTool, GuideValue } from './guide-tree';

/**
 * Przewodnik Tuning GMT400 — drzewko decyzyjne.
 * Treść własnymi słowami. Moce fabryczne i limity ze źródeł otwartych
 * w sesji budowy (zestawienia GM/dealer books przywołane w źródłach,
 * manual GM 1999 tom 1–2 dla wartości serwisowych, forum gmt400.com
 * jako opinie właścicieli). Przyrosty podajemy jako przedziały
 * z oznaczeniem źródła i niepewności — bez obietnic „+30 KM”.
 * Bez wymyślonych ASIN i cen: linki afiliacyjne do wyszukiwania
 * Amazon po numerze części (tag gmt400pl-20). Koszty tylko jako
 * składniki i rzędy wielkości, bo cen nie zweryfikowano w sesji.
 */

export const TUNING_GRAPHICS: Record<string, GuideGraphic> = {
  krzywe: {
    id: 'krzywe',
    src: '/tuning-illustrations/krzywe-mocy.svg',
    alt: 'Ilustracja techniczna wykresu mocy i momentu względem obrotów: krzywa fabryczna i wyższa krzywa po tuningu, z zaznaczonym polem przyrostu i punktem mocy maksymalnej',
    plate: 'KRZYWE MOCY',
    view: 'Moc / moment',
    caption: 'Liczy się pole pod krzywą w zakresie obrotów, w którym jeździsz, a nie sama liczba szczytowa. L31 ma moc szczytową ok. 255 hp przy 4600 obr/min i moment ok. 330 lb·ft przy 2800 obr/min — tuning ma podnieść krzywą tam, gdzie używasz auta, bez utraty dołu.',
    legend: ['Krzywa po tuningu', 'Pole przyrostu pod krzywą', 'Krzywa fabryczna', 'Obroty silnika (oś pozioma)'],
  },
  przeplyw: {
    id: 'przeplyw',
    src: '/tuning-illustrations/dolot-wydech.svg',
    alt: 'Ilustracja techniczna przepływu przez silnik V8: obudowa filtra powietrza, przepustnica, kolektor dolotowy, blok silnika, kolektory wydechowe, katalizator i tłumik',
    plate: 'DOLOT · WYDECH',
    view: 'Przepływ powietrza',
    caption: 'Silnik to pompa powietrza: dolot, głowice i wałek decydują, ile powietrza wejdzie, a kolektory i wydech — ile wyjdzie. Sam stożek na gorącym powietrzu spod maski nie zastąpi zimnego dolotu ani wydechu.',
    legend: ['Obudowa filtra (zimne powietrze)', 'Przepustnica', 'Kolektory wydechowe (headers)', 'Katalizator i tłumik'],
  },
  walek: {
    id: 'walek',
    src: '/tuning-illustrations/walek-glowica.svg',
    alt: 'Ilustracja techniczna rozrządu: krzywka wałka, popychacz i dźwignia zaworowa, sprężyna zaworowa, zawór i komora spalania głowicy Vortec',
    plate: 'WAŁEK · GŁOWICA',
    view: 'Rozrząd OHV',
    caption: 'W głowicach Vortec seryjne sprężyny i prowadnice ograniczają bezpieczny wznios zaworu do ok. 0,420–0,450 cala (źródła się różnią — mierz na swoich głowicach). Większy wałek wymaga sprężyn i często obróbki prowadnic.',
    legend: ['Krzywka wałka rozrządu', 'Dźwignia zaworowa (rocker)', 'Sprężyna zaworowa', 'Zawór i komora spalania'],
  },
  doladowanie: {
    id: 'doladowanie',
    src: '/tuning-illustrations/doladowanie.svg',
    alt: 'Ilustracja techniczna doładowania: kompresor śrubowy napędzany paskiem, chłodnica powietrza doładowującego, kolektor dolotowy i silnik, ze strzałkami przepływu sprężonego powietrza',
    plate: 'DOŁADOWANIE',
    view: 'Kompresor / turbo',
    caption: 'Kompresor albo turbo to jedyna droga do dużego, pewnego przyrostu, ale też projekt warsztatowy: paliwo, sterowanie, chłodzenie powietrza, skrzynia i hamulce muszą nadążyć za mocą.',
    legend: ['Kompresor (twin-screw / Roots)', 'Intercooler', 'Kolektor dolotowy', 'Wydech po doładowaniu'],
  },
};

export const TUNING_PARTS: GuidePart[] = [
  {
    id: 'walek-comp-08-501-8', name: 'Wałek rozrządu hydraulic roller (przykład łagodnego profilu)', number: 'COMP Cams 08-501-8',
    fitment: 'small-block 1987–1998 z fabrycznym hydraulic roller; 212/218° @ .050, wznios .488/.495 cala, LSA 112° — wymaga sprężyn pod wznios i kalibracji PCM',
    note: 'Parametry z katalogu sprzedawcy otwartego w sesji; wznios przekracza limit seryjnych sprężyn Vortec, więc bez sprężyn/obróbki nie montuj.',
    search: 'COMP Cams 08-501-8 camshaft',
  },
  {
    id: 'sprezyny-comp-26915', name: 'Sprężyny zaworowe beehive do głowic Vortec', number: 'COMP Cams 26915',
    fitment: 'głowice Vortec L31; źródła podają montaż bez obróbki z talerzykami 774 i zapas wzniosu do ok. .550 cala — potwierdź na swoich głowicach pomiarem luzu talerzyk–uszczelniacz',
    note: 'Numer z zestawienia wtórnego przywołującego Car Craft; przed zakupem zweryfikuj dobór u producenta sprężyn.',
    search: 'COMP Cams 26915 beehive valve springs Vortec',
  },
  {
    id: 'kolektor-edelbrock-2116', name: 'Kolektor dolotowy pod głowice Vortec (8 śrub)', number: 'Edelbrock 2116',
    fitment: 'głowice Vortec mają inny rozstaw śrub kolektora (8 zamiast 12) i wyższe kanały — kolektor TBI/standardowy nie pasuje bez adaptera i uszczelnienia',
    note: 'Numer z listy producentów kolektorów Vortec otwartej w sesji; wersję z EGR dobieraj pod swoje auto i przepisy.',
    search: 'Edelbrock 2116 Performer Vortec intake manifold',
  },
  {
    id: 'mpfi-217-3029', name: 'Zestaw konwersji MPFI V8 (nowy „pająk”)', number: 'ACDelco 217-3029', gmNumber: '93441235 / 89060440',
    fitment: 'Vortec 5.0/5.7 CSFI — zastępuje poppetowe wtryskiwacze prawdziwymi wtryskiwaczami; baza pod dalszy tuning, nie przyrost sam w sobie',
    note: 'Numer zgodny z przewodnikiem konwersji MPFI na tej stronie.',
    search: 'ACDelco 217-3029 MPFI conversion',
  },
  {
    id: 'pcm-12200411', name: 'PCM 0411 do swapu (używany, do kalibracji)', number: 'GM 12200411', gmNumber: '12200411',
    fitment: 'GMT400 Vortec 1996–2000 po przepięciu wiązki; bez kalibracji pod auto nie pojedzie — szczegóły w przewodniku PCM 0411',
    note: 'Kupuj z możliwością zwrotu i potwierdź numer na obudowie.',
    search: 'GM 12200411 PCM',
  },
  {
    id: 'headers-gmt400', name: 'Kolektory wydechowe headers pod GMT400', number: 'headers GMT400 5.7',
    fitment: 'dobieraj pod rocznik, napęd 2WD/4WD i skrzynię — muszą omijać wałek kierowniczy i wał napędowy 4WD; shorty do fabrycznego Y, long tube wymaga przeróbki środka wydechu',
    note: 'Bez konkretnego numeru: dopasowanie zależy od wersji auta, potwierdź u producenta przed zakupem.',
    search: 'GMT400 5.7 Vortec headers K1500',
  },
  {
    id: 'filtr-powietrza', name: 'Filtr powietrza do fabrycznej obudowy', number: 'filtr powietrza GMT400',
    fitment: 'wymienny wkład do seryjnej obudowy pobierającej zimne powietrze — bezpieczniejszy wybór niż otwarty stożek spod maski',
    note: 'Dobieraj po roczniku i silniku; czysty filtr przywraca przepływ, nie dodaje mocy ponad fabrykę.',
    search: 'GMT400 air filter 5.7 Vortec',
  },
  {
    id: 'swiece-41-932', name: 'Świece zapłonowe OE L31', number: 'ACDelco 41-932',
    fitment: 'L31 Vortec; przerwa 0,060 cala (1,52 mm) wg manuala GM 1999 tom 1, s. 0-46',
    note: 'Sprawny zapłon to warunek tuningu, nie dodatek mocy.',
    search: 'ACDelco 41-932 spark plug',
  },
];

export const TUNING_TOOLS: GuideTool[] = [
  { name: 'Skaner OBD-II z danymi na żywo', search: 'OBD2 scanner live data GM', note: 'Kody, korekty paliwa i detonacja przed i po zmianach; sam odczyt nie zastępuje kalibracji.' },
  { name: 'Sonda szerokopasmowa (wideband AFR)', search: 'wideband AFR gauge kit', note: 'Pomiar składu mieszanki przy strojeniu; bez niego kalibracja pod obciążeniem to zgadywanie.' },
  { name: 'Manometr ciśnienia paliwa', search: 'fuel pressure gauge kit Schrader', note: 'CSFI: 60–66 psi przy pracującej pompie (manual GM 1999 tom 2, s. 6-941).' },
  { name: 'Tester kompresji', search: 'compression tester kit gasoline', note: 'Ocena zdrowia silnika przed wydatkiem na tuning.' },
  { name: 'Lampa stroboskopowa', search: 'timing light inductive', note: 'Bazowy zapłon TBI i kontrola po pracach przy rozdzielaczu.' },
  { name: 'Klucz dynamometryczny', search: 'torque wrench Nm', note: 'Kolektory, głowice i osprzęt dokręcaj momentami z manuala rocznika.' },
  { name: 'Termometr / pirometr', search: 'infrared thermometer', note: 'Kontrola temperatur kolektorów i chłodzenia po zmianach.' },
];

export const TUNING_VALUES: GuideValue[] = [
  { label: 'L31 Vortec 5.7 (1996–2000) fabrycznie', value: 'ok. 255 hp @ 4600 obr/min, ok. 330 lb·ft @ 2800 obr/min, sprężanie 9,4:1', source: 'zestawienia specyfikacji GM otwarte w sesji; warianty i rynki mogą się różnić' },
  { label: 'L05 TBI 5.7 (1988–1995) fabrycznie', value: 'ok. 200–210 hp i ok. 300–310 lb·ft zależnie od rocznika (210 hp/300 lb·ft do 1993, 200 hp/310 lb·ft 1994–95 wg zestawienia)', source: 'zestawienie ratingów GM otwarte w sesji — potwierdź dla swojego rocznika' },
  { label: 'L19 TBI 7.4 fabrycznie', value: '230 hp @ 3600 obr/min, 385 lb·ft @ 1600 obr/min; 454 SS 1991–93: 255 hp / 405 lb·ft', source: 'zestawienia dealer books GM otwarte w sesji' },
  { label: 'L29 Vortec 7400 7.4 fabrycznie', value: '290 hp @ 4000 obr/min, 410 lb·ft @ 3200 obr/min, sprężanie ok. 9,1:1, maks. obroty 5000', source: 'GM 1998 Product Information przywołane w zestawieniu otwartym w sesji' },
  { label: 'Limit wzniosu głowic Vortec (seria)', value: 'bezpiecznie ok. 0,420–0,450 cala; źródła podają do 0,480 cala — rozrzut odlewniczy, mierz luz talerzyk–uszczelniacz na swoich głowicach', source: 'Motor Trend (głowice Vortec) i opinie forum otwarte w sesji — NIEPEWNOŚĆ oznaczona wprost' },
  { label: 'Przykładowy wałek łagodny', value: 'COMP 08-501-8: 212/218° @ .050, wznios .488/.495 cala, LSA 112°, zakres 1200–5200 obr/min', source: 'katalog sprzedawcy otwarty w sesji; wymaga sprężyn i kalibracji' },
  { label: 'Ciśnienie paliwa CSFI', value: '60–66 psi (415–455 kPa) przy pracującej pompie, silnik wyłączony; jałowy i trzymanie 55–60 psi', source: 'manual GM 1999 tom 2, s. 6-941, 6-943, 6-1126' },
  { label: 'Świece L31', value: 'AC 41-932, przerwa 0,060 cala (1,52 mm)', source: 'manual GM 1999 tom 1, s. 0-46' },
  { label: 'Cam retard (rozdzielacz Vortec)', value: '0° ± 2° przy 1000 obr/min — to ustawienie czujnika CMP, nie „dodawanie zapłonu”', source: 'manual GM (przywołany w przewodniku Zapłon)' },
  { label: 'Realny przyrost: sam dolot/stożek', value: 'zwykle 0 do kilku KM na górze, czasem strata na dole; otwarty stożek ssie gorące powietrze spod maski', source: 'przeglądy testów hamownianych otwarte w sesji — nie pomiar GMT400' },
  { label: 'Realny przyrost: headers + wydech', value: 'long tube: opinie i materiały sprzedawców mówią o ok. 8–15 KM na kołach na zdrowym silniku; shorty mniej, głównie dół/środek', source: 'forum gmt400.com i materiał sprzedawcy otwarte w sesji — traktuj jako rząd wielkości, nie gwarancję' },
  { label: 'Realny przyrost: kalibracja PCM', value: 'głównie reakcja na gaz, zmiana biegów i usunięcie fabrycznych limitów momentu; szczyt mocy rośnie skromnie bez osprzętu', source: 'opinie właścicieli forum gmt400.com (Black Box vs 0411) otwarte w sesji' },
  { label: 'Realny przyrost: kompresor ok. 5 psi', value: 'przykład z forum: 324 KM na kołach przy ok. 5 psi na L31 (auto właściciela, nie norma); zestawy opisywane jako +100–150 KM na wale', source: 'forum gmt400.com i opisy zestawów otwarte w sesji — wynik zależy od paliwa, chłodzenia i strojenia' },
];

const GM99 = 'Manual serwisowy GM 1999 C/K Truck (GMT/99-CK)';
const FORUM_0411 = 'Forum gmt400.com, wątek o swapie PCM 12200411 (opinie właścicieli): https://www.gmt400.com/threads/12200411-pcm-swap-for-1996-to-2000-gmt400-trucks.9644/page-55';
const FORUM_HEADERS = 'Forum gmt400.com, wątki o kolektorach headers (opinie właścicieli): https://www.gmt400.com/threads/affordable-headers.41412/page-2';
const FORUM_TBI = 'Forum gmt400.com, wątek „More horsepower and torque?!” TBI 350 (opinie właścicieli): https://www.gmt400.com/threads/more-horsepower-and-torque.8306/';
const FORUM_WHIPPLE = 'Forum gmt400.com, wątek Whipple Pulley Question (przykład 324 KM na kołach przy ok. 5 psi): https://www.gmt400.com/threads/whipple-pulley-question.38120/page-2';
const MT_VORTEC = 'Motor Trend, materiał o głowicach Vortec (limit wzniosu, 8 śrub kolektora): https://www.motortrend.com/how-to/97458';
const PL_ZMIANY = 'Prawo o ruchu drogowym art. 66 i art. 81 ust. 11 pkt 3 — ogólna informacja o badaniu po zmianach konstrukcyjnych, nie porada prawna; potwierdź u diagnosty';

const L = {
  l31: { href: '/silniki/5-7-vortec-l31', label: 'Silnik 5.7 Vortec L31' },
  l05: { href: '/silniki/5-7-v8-tbi-l05', label: 'Silnik 5.7 TBI L05' },
  l19: { href: '/silniki/7-4-v8-tbi-l19', label: 'Silnik 7.4 TBI L19' },
  l29: { href: '/silniki/7-4-vortec-l29', label: 'Silnik 7.4 Vortec L29' },
  silniki: { href: '/silniki', label: 'Wszystkie silniki GMT400' },
  skrzynie: { href: '/skrzynie', label: 'Skrzynie biegów GMT400' },
  s4l60: { href: '/skrzynie/4l60-e', label: 'Skrzynia 4L60-E' },
  s4l80: { href: '/skrzynie/4l80-e', label: 'Skrzynia 4L80-E' },
  pcm: { href: '/poradniki/pcm-0411', label: 'Przewodnik: swap PCM 0411' },
  zaplon: { href: '/poradniki/zaplon', label: 'Przewodnik: zapłon' },
  paliwo: { href: '/poradniki/paliwo-csfi', label: 'Przewodnik: paliwo CSFI' },
  mpfi: { href: '/poradniki/konwersja-mpfi', label: 'Przewodnik: konwersja MPFI' },
  egr: { href: '/poradniki/egr', label: 'Przewodnik: EGR' },
  skrzyniaG: { href: '/poradniki/skrzynia-4l60e', label: 'Przewodnik: skrzynia 4L60-E' },
  most: { href: '/poradniki/tylny-most', label: 'Przewodnik: tylny most i G80' },
  chlodzenie: { href: '/poradniki/chlodzenie', label: 'Przewodnik: chłodzenie' },
  hamulce: { href: '/poradniki/hamulce-abs', label: 'Przewodnik: hamulce i ABS' },
  gdzie: { href: '/poradniki/gdzie-kupic', label: 'Przewodnik: gdzie kupić części' },
  kody: { href: '/kody-obd', label: 'Kody błędów OBD' },
  diagnoza: { href: '/diagnoza', label: 'Diagnoza objawów' },
  rpo: { href: '/narzedzia/rpo', label: 'Dekoder RPO' },
  homologacja: { href: '/dla-wlasciciela/homologacja', label: 'Homologacja — dla właściciela' },
  przeglad: { href: '/dla-wlasciciela/przeglady', label: 'Przeglądy — dla właściciela' },
};

export const TUNING_START = 'E0';

export const TUNING_NODES: Record<string, GuideNode> = {
  E0: {
    id: 'E0', kind: 'start',
    title: 'Tuning GMT400 — co chcesz osiągnąć?',
    short: 'Najpierw zdrowy silnik i cel, potem części. Bez obietnic „+30 KM” z pudełka.',
    graphic: 'krzywe',
    sections: [
      {
        heading: 'Zasada: moc to przepływ powietrza i kalibracja',
        body: [
          'GMT400 ma dwie różne epoki: TBI 1988–1995 (L05 5.7, L19 7.4) z prostym wtryskiem w przepustnicy i pamięcią PROM oraz Vortec 1996–2000 (L31 5.7, L29 7.4) z wtryskiem sekwencyjnym CSFI/MPFI i sterownikiem Black Box, który można wymienić na 0411. To, co działa w jednej epoce, nie zawsze działa w drugiej.',
          'Realny tuning to kolejność: zdrowie silnika, wydech, kalibracja, dopiero potem wałek, głowice albo doładowanie. Odwrotna kolejność kończy się drogimi częściami na zmęczonym silniku.',
        ],
        bullets: [
          'L31 fabrycznie ok. 255 hp — łagodny zestaw daje odczuwalną poprawę reakcji i środka, nie sportowe auto.',
          'Chip-boxy i otwarte stożki to najczęstszy wyrzucony pieniądz (węzeł A4).',
          'Każda zmiana osprzętu wymaga kalibracji pod konkretne auto.',
        ],
      },
    ],
    links: [L.l31, L.l05, L.silniki, L.diagnoza],
    answers: [
      { label: 'Od czego zacząć? Cel i budżet', next: 'A1' },
      { label: 'Mam Vortec 1996–2000 (L31/L29)', next: 'A2' },
      { label: 'Mam TBI 1988–1995 (L05/L19)', next: 'A3' },
      { label: 'Czego unikać? Chip-box, stożek, „+30 KM”', next: 'A4' },
      { label: 'Koszty i przepisy w Polsce', next: 'A5' },
      { label: 'Big block 7.4 — L19 i L29', next: 'A6' },
      { label: 'Jak czytać przyrosty KM?', next: 'I1' },
    ],
    sources: [`${GM99} tom 1–2 (wartości serwisowe)`, FORUM_0411],
  },
  A1: {
    id: 'A1', kind: 'question',
    title: 'Cel i budżet — najpierw decyzja, potem zakupy',
    short: 'Holowanie, codzienna jazda czy projekt? Cel decyduje o wałku, przełożeniach i budżecie.',
    sections: [
      {
        heading: 'Trzy sensowne cele',
        bullets: [
          'Codzienna jazda i holowanie: moment na dole i w środku, chłodzenie, skrzynia — łagodny wałek albo sam wydech + kalibracja.',
          'Żywsza reakcja bez otwierania silnika: sprawny zapłon/paliwo, wydech, kalibracja PCM, ewentualnie przełożenie mostu.',
          'Projekt mocy: wałek + głowice albo doładowanie, z budżetem na paliwo, strojenie, skrzynię i hamulce.',
        ],
      },
      {
        heading: 'Budżet licz w składnikach',
        body: ['Cen nie podajemy, bo nie zweryfikowaliśmy ich w tej sesji i zmieniają się z kursem oraz wysyłką z USA. Licz składniki: części, uszczelki i płyny, kalibracja/hamownia, robocizna, zapas na niespodzianki starego auta. Szczegóły w węźle kosztów T14.'],
      },
    ],
    links: [L.gdzie, L.most, L.hamulce],
    answers: [
      { label: 'Sprawdzam zdrowie silnika przed tuningiem', next: 'T1' },
      { label: 'Plan łagodny Vortec: wydech + kalibracja', next: 'R1' },
      { label: 'Plan średni: wałek + 0411', next: 'R2' },
      { label: 'Koszty orientacyjnie', next: 'T14' },
    ],
    sources: [FORUM_TBI, FORUM_0411],
  },
  A2: {
    id: 'A2', kind: 'question',
    title: 'Vortec 1996–2000 — co działa na L31',
    short: 'Wydech, kalibracja (Black Box albo 0411), łagodny wałek ze sprężynami, MPFI jako baza.',
    graphic: 'przeplyw',
    sections: [
      {
        heading: 'Punkt startu L31',
        body: ['L31 ma dobre głowice Vortec i hydraulic roller, ale fabryczna kalibracja jest zachowawcza, wydech z kolektorami żeliwnymi i wąskim Y ogranicza przepływ, a CSFI „pająk” bywa źródłem usterek. Dlatego kolejność ma znaczenie.'],
        bullets: [
          'Najpierw: zapłon, ciśnienie paliwa, kody błędów, chłodzenie (T1).',
          'Potem: headers + wydech i kalibracja — odczuwalna poprawa środka.',
          'Dalej: łagodny wałek tylko ze sprężynami i kalibracją; limit wzniosu głowic w T5.',
        ],
      },
    ],
    links: [L.l31, L.pcm, L.mpfi, L.paliwo],
    answers: [
      { label: 'PCM tune: Black Box czy 0411?', next: 'T2' },
      { label: 'Wydech i headers', next: 'T3' },
      { label: 'Dolot i stożek', next: 'T4' },
      { label: 'Wałek i sprężyny', next: 'T5' },
      { label: 'Paliwo CSFI/MPFI i limity', next: 'T10' },
      { label: 'Kompresor / turbo', next: 'T8' },
    ],
    sources: [FORUM_0411, FORUM_HEADERS],
  },
  A3: {
    id: 'A3', kind: 'question',
    title: 'TBI 1988–1995 — co działa na L05',
    short: 'Pełny wydech, zdrowy zapłon i paliwo, chip PROM pod zestaw, głowice Vortec jako duży krok.',
    sections: [
      {
        heading: 'Ograniczenia TBI',
        body: ['L05 ma ok. 200–210 hp, głowice swirl-port nastawione na moment na dole i prosty sterownik z pamięcią PROM. Forum zgodnie wskazuje: bez wydechu i kalibracji inne części dają mało, a głowice TBI są głównym wąskim gardłem przy większych planach.'],
        bullets: [
          'Pełny wydech od głowic do końca to warunek dalszych kroków.',
          'Chip ma sens tylko napisany pod twój zestaw, nie „uniwersalny +30 KM”.',
          'Głowice Vortec na TBI wymagają kolektora pod 8 śrub i kalibracji (T6).',
        ],
      },
    ],
    links: [L.l05, L.zaplon, L.egr],
    answers: [
      { label: 'TBI: chip PROM, ciśnienie paliwa, spacer', next: 'T7' },
      { label: 'Wydech i headers', next: 'T3' },
      { label: 'Głowice Vortec na TBI', next: 'T6' },
      { label: 'Plan TBI realistyczny', next: 'R3' },
    ],
    sources: [FORUM_TBI],
  },
  A4: {
    id: 'A4', kind: 'question',
    title: 'Czego unikać — chip-boxy, stożki i „+30 KM”',
    short: 'Rezystor w pudełku nie stroi silnika, a stożek spod maski ssie gorące powietrze.',
    sections: [
      {
        heading: 'Chip-box / „performance chip” z aukcji',
        body: ['Tanie boxy zwykle oszukują czujnik temperatury powietrza dolotowego rezystorem: sterownik widzi zimniejsze powietrze i chwilowo wzbogaca mieszankę. Zamknięta pętla z sondą lambda i korekty paliwa kasują ten efekt, a w gorszym przypadku auto jeździ za bogato, pali więcej i obciąża katalizator. To nie jest kalibracja map paliwa i zapłonu.'],
      },
      {
        heading: 'Otwarty stożek i obietnice z pudełka',
        bullets: [
          'Stożek bez osłony termicznej pobiera gorące powietrze spod maski — gęstość powietrza spada, moc też.',
          '„+30 KM” bez wykresu hamowni dla twojego silnika i warunków pomiaru to marketing, nie dane.',
          'Spacer pod przepustnicę TBI: opinie są podzielone, przyrost co najwyżej mały i głównie reakcja — nie buduj na nim planu.',
        ],
      },
    ],
    links: [L.kody, L.zaplon, L.diagnoza],
    answers: [
      { label: 'STOP: lista zakupów, których nie robić', next: 'R5' },
      { label: 'Jak czytać przyrosty KM?', next: 'I1' },
      { label: 'Co działa zamiast tego (Vortec)', next: 'A2' },
    ],
    sources: ['Przeglądy chip-boxów i testów dolotu otwarte w sesji (mechanizm IAT, korekty paliwa)', FORUM_TBI],
  },
  A5: {
    id: 'A5', kind: 'question',
    title: 'Koszty i przepisy w Polsce — ogólna informacja',
    short: 'Badanie po zmianach konstrukcyjnych, emisje i hałas; szczegóły potwierdź u diagnosty.',
    sections: [
      {
        heading: 'Zasada ogólna (nie porada prawna)',
        body: ['Pojazd ma spełniać warunki techniczne: bezpieczeństwo, emisję i hałas. Dodatkowe badanie techniczne dotyczy pojazdu, w którym dokonano zmian konstrukcyjnych lub wymiany elementów powodujących zmianę danych w dowodzie rejestracyjnym (art. 81 ust. 11 pkt 3 Prawa o ruchu drogowym). Usuwanie katalizatora lub EGR i wydech przekraczający hałas to ryzyko na przeglądzie i drodze.'],
        bullets: [
          'Przed dużym projektem porozmawiaj z diagnostą, co będzie wymagało badania i dokumentów.',
          'Zachowaj faktury i dane techniczne części; rzeczoznawca bywa potrzebny przy trudnościach z parametrami.',
          'Zmianę mocy zgłoś ubezpieczycielowi — to okoliczność istotna dla umowy.',
        ],
      },
    ],
    links: [L.homologacja, L.przeglad, L.egr],
    answers: [
      { label: 'Przegląd i homologacja krok po kroku', next: 'T13' },
      { label: 'Koszty orientacyjnie', next: 'T14' },
      { label: 'EGR i katalizator a tuning', next: 'T15' },
    ],
    sources: [PL_ZMIANY],
  },
  A6: {
    id: 'A6', kind: 'question',
    title: 'Big block 7.4 — L19 TBI i L29 Vortec',
    short: 'Moment jest już duży; tuning to wydech, kalibracja i chłodzenie, nie gonitwa za obrotami.',
    sections: [
      {
        heading: 'Dwa różne 7.4',
        body: ['L19 TBI ma 230 hp i 385 lb·ft już przy 1600 obr/min, a L29 Vortec 290 hp i 410 lb·ft przy 3200 obr/min, z maks. obrotami ok. 5000. W obu przypadkach skrzynia 4L80-E i chłodzenie są częścią projektu, a części big-blocka dobierasz pod generację bloku (Mark IV vs Gen V/VI) — pomyłka kosztuje.'],
        bullets: [
          'Wydech i kalibracja dają najwięcej za złotówkę; wałek tylko z paliwem i strojeniem.',
          'L29: seryjne wtryskiwacze i paliwo kończą się wcześnie przy większych planach — licz zapas paliwa.',
          'Holowanie po tuningu wymaga chłodnicy skrzyni i kontroli temperatur.',
        ],
      },
    ],
    links: [L.l19, L.l29, L.s4l80, L.chlodzenie],
    answers: [
      { label: 'Wydech i headers', next: 'T3' },
      { label: 'Skrzynia, konwerter i przełożenia', next: 'T9' },
      { label: 'Chłodzenie i niezawodność', next: 'T15' },
      { label: 'Kompresor / turbo ogólnie', next: 'T8' },
    ],
    sources: ['Zestawienia specyfikacji L19/L29 (dealer books GM) otwarte w sesji'],
  },
  T1: {
    id: 'T1', kind: 'check', level: 'z narzędziami',
    title: 'Baza przed tuningiem — zdrowie silnika',
    short: 'Kompresja, kody, ciśnienie paliwa, zapłon, chłodzenie. Tuning chorego silnika mnoży usterki.',
    sections: [
      {
        heading: 'Checklista bazy',
        steps: [
          'Odczytaj kody błędów i korekty paliwa; usuń przyczyny, nie tylko kody.',
          'Zmierz ciśnienie paliwa: CSFI 60–66 psi przy pracującej pompie (manual GM 1999 tom 2, s. 6-941).',
          'Zapłon: świece AC 41-932, przerwa 1,52 mm, przewody, kopułka i palec; cam retard 0° ± 2°.',
          'Kompresja cylindrów i pobór oleju — niska kompresja kończy plan tuningu do remontu.',
          'Chłodzenie i wycieki: uszczelki kolektora Vortec i chłodnica muszą być szczelne.',
        ],
      },
    ],
    values: [
      { label: 'Ciśnienie paliwa CSFI', value: '60–66 psi; jałowy 55–60 psi', source: `${GM99} tom 2, s. 6-941, 6-1126` },
      { label: 'Świece L31', value: 'AC 41-932, przerwa 0,060 cala (1,52 mm)', source: `${GM99} tom 1, s. 0-46` },
    ],
    partIds: ['swiece-41-932', 'filtr-powietrza'],
    toolNames: ['Skaner OBD-II z danymi na żywo', 'Manometr ciśnienia paliwa', 'Tester kompresji'],
    links: [L.zaplon, L.paliwo, L.chlodzenie, L.kody],
    answers: [
      { label: 'Baza zdrowa — plan łagodny Vortec', next: 'R1' },
      { label: 'Baza zdrowa — plan TBI', next: 'R3' },
      { label: 'Są kody / niska kompresja — diagnoza', next: 'R6' },
    ],
    sources: [`${GM99} tom 1, s. 0-46; tom 2, s. 6-941`],
  },
  T2: {
    id: 'T2', kind: 'check', level: 'warsztat',
    title: 'PCM tune — Black Box vs swap 0411',
    short: 'Black Box da się stroić w ograniczonym zakresie; 0411 to szybszy sterownik i lepsze narzędzia.',
    sections: [
      {
        heading: 'Co daje sama kalibracja',
        body: ['Właściciele z forum opisują głównie lepszą reakcję na gaz, płynniejszą pracę, lepsze zmiany biegów i usunięcie fabrycznych limitów momentu, a nie duży skok mocy szczytowej na seryjnym osprzęcie. Sam swap 0411 bez kalibracji pod auto nic nie daje.'],
      },
      {
        heading: 'Black Box czy 0411',
        bullets: [
          'Black Box 1996–2000: strojenie możliwe, ale narzędzia i rozdzielczość tabel ograniczone; dobry przy łagodnym zestawie.',
          '0411 (12200411): szybszy procesor, podwójne tabele zapłonu, wsparcie HP Tuners/EFILive, sterowanie wentylatorami elektrycznymi — wymaga przepięcia wiązki i kalibracji.',
          'Wałek, doładowanie albo większe wtryskiwacze praktycznie wymagają 0411 i strojenia z widebandem.',
        ],
      },
    ],
    partIds: ['pcm-12200411'],
    toolNames: ['Skaner OBD-II z danymi na żywo', 'Sonda szerokopasmowa (wideband AFR)'],
    links: [L.pcm, L.skrzyniaG, L.kody],
    answers: [
      { label: 'Plan średni: wałek + 0411', next: 'R2' },
      { label: 'Pomiary: hamownia, wideband, logi', next: 'T12' },
      { label: 'Zapłon, detonacja i oktany', next: 'T11' },
    ],
    sources: [FORUM_0411],
  },
  T3: {
    id: 'T3', kind: 'check', level: 'z narzędziami',
    title: 'Wydech — headers shorty vs long tube',
    short: 'Long tube daje więcej w środku i na górze, shorty pasują do fabrycznego Y.',
    graphic: 'przeplyw',
    sections: [
      {
        heading: 'Wybór kolektorów',
        bullets: [
          'Shorty: montaż do fabrycznego Y-pipe, skromny przyrost, głównie dół i środek; dobre do codziennej jazdy.',
          'Long tube: lepsze odprowadzanie spalin w środku i na górze, wymaga przeróbki środka wydechu i katalizatorów; opinie mówią o ok. 8–15 KM na kołach na zdrowym silniku — rząd wielkości, nie gwarancja.',
          'Dopasowanie: rocznik, 2WD/4WD, skrzynia i wałek kierowniczy decydują; uniwersalne zestawy omijaj.',
          'Powłoka ceramiczna albo nierdzewka wydłuża życie; tania farba na headersach szybko znika.',
        ],
      },
      {
        heading: 'Reszta wydechu',
        body: ['Katalizator zostaw sprawny i legalny; tłumik przelotowy zmienia głównie dźwięk. Zbyt duża średnica rur na seryjnym silniku zabija prędkość spalin na dole.'],
      },
    ],
    partIds: ['headers-gmt400'],
    toolNames: ['Klucz dynamometryczny', 'Termometr / pirometr'],
    links: [L.egr, L.gdzie, L.l31],
    answers: [
      { label: 'Plan łagodny: wydech + kalibracja', next: 'R1' },
      { label: 'EGR i katalizator a tuning', next: 'T15' },
      { label: 'Koszty orientacyjnie', next: 'T14' },
    ],
    sources: [FORUM_HEADERS],
  },
  T4: {
    id: 'T4', kind: 'check', level: 'każdy',
    title: 'Dolot — zimne powietrze tak, stożek spod maski nie',
    short: 'Fabryczna obudowa pobiera zimne powietrze; czysty filtr i szczelny dolot wystarczą na start.',
    sections: [
      {
        heading: 'Co ma sens',
        bullets: [
          'Czysty wkład w fabrycznej obudowie i szczelne przewody dolotu — baza bez ryzyka.',
          'Zamknięty dolot z osłoną termiczną i poborem spoza komory silnika może pomóc przy większym zestawie.',
          'Otwarty stożek przy silniku: gorące powietrze, gorsza filtracja, głównie dźwięk.',
          'Przepustnica większa niż seryjna ma sens dopiero, gdy reszta zestawu ją wykorzysta.',
        ],
      },
      {
        heading: 'Realne liczby',
        body: ['Testy hamowniane dolotów na seryjnych silnikach wolnossących pokazują zwykle 0 do kilku KM na górze i czasem stratę na dole. To nie jest pomiar GMT400 — traktuj jako ostrzeżenie przed obietnicami producentów.'],
      },
    ],
    partIds: ['filtr-powietrza'],
    links: [L.l31, L.diagnoza],
    answers: [
      { label: 'Czego unikać — stożki i chip-boxy', next: 'A4' },
      { label: 'Wydech daje więcej niż dolot', next: 'T3' },
      { label: 'Plan łagodny Vortec', next: 'R1' },
    ],
    sources: ['Przeglądy testów hamownianych dolotu otwarte w sesji'],
  },
  T5: {
    id: 'T5', kind: 'check', level: 'warsztat',
    title: 'Wałek rozrządu Vortec — limit wzniosu głowic',
    short: 'Seryjne sprężyny kończą się ok. 0,420–0,450 cala wzniosu; większy wałek = sprężyny i kalibracja.',
    graphic: 'walek',
    sections: [
      {
        heading: 'Limit, o który rozbija się większość planów',
        body: ['W głowicach Vortec prowadnica zaworowa pełni też rolę lokatora sprężyny, a luz między talerzykiem a uszczelniaczem ogranicza bezpieczny wznios do ok. 0,420–0,430 cala według Motor Trend; inne źródła podają do 0,450–0,480 cala. Rozbieżność jest realna — mierz na swoich głowicach, nie wierz jednej liczbie.'],
      },
      {
        heading: 'Jak dobrać wałek do trucka',
        bullets: [
          'Łagodny profil truckowy (np. 212/218° @ .050, wznios .488/.495 cala) wymaga sprężyn beehive albo obróbki prowadnic.',
          'Szerokie LSA ok. 112° pomaga wolnym obrotom i podciśnieniu pod hamulce; wąskie LSA brzmi groźnie, ale psuje dół.',
          'Po wałku obowiązkowa kalibracja: wolne obroty, paliwo, zapłon i zmiany biegów.',
          'Konwerter o wyższym stallu dobieraj do wałka, nie odwrotnie.',
        ],
      },
    ],
    values: [
      { label: 'Limit wzniosu serii Vortec', value: 'ok. 0,420–0,450 cala (źródła do 0,480) — NIEPEWNOŚĆ, mierz', source: MT_VORTEC },
      { label: 'Przykład wałka', value: 'COMP 08-501-8: 212/218° @ .050, .488/.495 cala, LSA 112°', source: 'katalog sprzedawcy otwarty w sesji' },
    ],
    partIds: ['walek-comp-08-501-8', 'sprezyny-comp-26915'],
    links: [L.pcm, L.l31, L.skrzynie],
    answers: [
      { label: 'Plan średni: wałek + 0411', next: 'R2' },
      { label: 'Głowice: porting i zamiana', next: 'T6' },
      { label: 'Skrzynia i konwerter pod wałek', next: 'T9' },
    ],
    sources: [MT_VORTEC, FORUM_0411],
  },
  T6: {
    id: 'T6', kind: 'check', level: 'warsztat',
    title: 'Głowice — Vortec na TBI, porting, zamienniki',
    short: 'Głowice Vortec to najlepszy fabryczny odlew; wymagają kolektora 8-śrubowego i kalibracji.',
    graphic: 'walek',
    sections: [
      {
        heading: 'Głowice Vortec na silniku TBI',
        body: ['Odlewy 10239906 i 12558062 mają komory 64 cc i kanały dolotowe ok. 170 cc, ale inny rozstaw śrub kolektora (8 zamiast 12), wyższe kanały, pokrywy center-bolt i dźwignie self-aligning. Kolektor standardowy nie uszczelni się poprawnie — potrzebny kolektor Vortec albo adapter z uszczelnieniem, do tego kalibracja chipa pod nowy przepływ i sprężanie.'],
      },
      {
        heading: 'Porting i zamienniki',
        bullets: [
          'Lekki porting i dopasowanie kanałów ma sens przy wałku; agresywny porting na trucku zabija prędkość na dole.',
          'Aluminiowe głowice aftermarket: lżejsze i z zapasem wzniosu, ale koszt i dobór sprężania decydują.',
          'Zawsze licz stopień sprężania po zmianie komór i grubości uszczelki.',
        ],
      },
    ],
    partIds: ['kolektor-edelbrock-2116', 'sprezyny-comp-26915'],
    links: [L.l05, L.l31, L.gdzie],
    answers: [
      { label: 'Plan TBI z głowicami Vortec', next: 'R3' },
      { label: 'Wałek i limit wzniosu', next: 'T5' },
      { label: 'Koszty orientacyjnie', next: 'T14' },
    ],
    sources: [MT_VORTEC, FORUM_TBI],
  },
  T7: {
    id: 'T7', kind: 'check', level: 'z narzędziami',
    title: 'TBI w praktyce — chip PROM, paliwo, spacer',
    short: 'Chip tylko pod zestaw, ciśnienie paliwa pod kontrolą, spacer bez wielkich nadziei.',
    sections: [
      {
        heading: 'Chip PROM i strojenie TBI',
        body: ['Sterownik TBI czyta mapy z pamięci PROM, więc „chip” ma sens wyłącznie jako kalibracja napisana pod twój silnik, wałek, głowice i wydech. Uniwersalny chip z aukcji nie zna twojego zestawu. Doświadczeni użytkownicy TBI raportują po strojeniu lepszą reakcję i elastyczność; liczby KM bez hamowni traktuj ostrożnie.'],
      },
      {
        heading: 'Paliwo i drobiazgi',
        bullets: [
          'Pompa i filtr muszą trzymać ciśnienie pod obciążeniem; regulator nastawny tylko z manometrem i strojeniem.',
          'Spacer pod przepustnicę i „ultimate TBI mods”: opinie podzielone, efekt co najwyżej mały.',
          'Bazowy zapłon ustaw lampą według manuala rocznika; rozciągnięty łańcuch rozrządu cofa zapłon.',
        ],
      },
    ],
    toolNames: ['Lampa stroboskopowa', 'Manometr ciśnienia paliwa', 'Sonda szerokopasmowa (wideband AFR)'],
    links: [L.l05, L.zaplon, L.kody],
    answers: [
      { label: 'Plan TBI realistyczny', next: 'R3' },
      { label: 'Głowice Vortec na TBI', next: 'T6' },
      { label: 'Czego unikać', next: 'A4' },
    ],
    sources: [FORUM_TBI],
  },
  T8: {
    id: 'T8', kind: 'check', level: 'warsztat',
    title: 'Kompresor i turbo — duży przyrost, duży projekt',
    short: 'Ok. 5 psi potrafi dać ponad 300 KM na kołach, ale paliwo, strojenie i skrzynia muszą nadążyć.',
    graphic: 'doladowanie',
    sections: [
      {
        heading: 'Co jest realne',
        body: ['Historyczne zestawy Whipple do GMT400 i przykłady właścicieli pokazują, że ok. 5 psi na L31 potrafi dać ok. 324 KM na kołach w konkretnym aucie z forum. To przykład, nie norma: wynik zależy od paliwa, temperatury powietrza doładowującego, wydechu i jakości strojenia. Powyżej ok. 5–6 psi bez intercoolera rośnie ryzyko detonacji.'],
      },
      {
        heading: 'Warunki projektu',
        bullets: [
          'Paliwo: pompa, wtryskiwacze i regulator z zapasem; CSFI „pająk” zwykle ustępuje MPFI albo innemu układowi.',
          'Sterowanie: 0411 albo standalone, wideband, czujniki i strojenie na hamowni.',
          'Mechanika: skrzynia, konwerter, most, hamulce i chłodzenie liczone pod nowy moment.',
          'Turbo w GMT400 to zwykle projekt indywidualny: kolektory, olejowanie, wydech i miejsce w komorze.',
        ],
      },
    ],
    partIds: ['mpfi-217-3029', 'pcm-12200411'],
    toolNames: ['Sonda szerokopasmowa (wideband AFR)', 'Manometr ciśnienia paliwa'],
    links: [L.pcm, L.mpfi, L.hamulce, L.s4l80],
    answers: [
      { label: 'Plan doładowania — warsztat', next: 'R4' },
      { label: 'Paliwo CSFI/MPFI i limity', next: 'T10' },
      { label: 'Przegląd i homologacja PL', next: 'T13' },
    ],
    sources: [FORUM_WHIPPLE],
  },
  T9: {
    id: 'T9', kind: 'check', level: 'warsztat',
    title: 'Skrzynia, konwerter i przełożenia — odczuwalna „moc”',
    short: 'Przełożenie mostu i stall konwertera zmieniają auto bardziej niż kilka KM na papierze.',
    sections: [
      {
        heading: 'Przełożenia i konwerter',
        bullets: [
          'Krótsze przełożenie mostu poprawia przyspieszenie i holowanie kosztem obrotów na trasie; po zmianie skalibruj prędkościomierz/PCM.',
          'Konwerter o wyższym stallu pomaga wałkowi, który budzi się wyżej, ale grzeje olej skrzyni — chłodnica oleju obowiązkowa.',
          '4L60-E przy większym momencie wymaga zdrowego stanu i kalibracji ciśnień; 4L80-E jest mocniejsza, ale swap to projekt.',
        ],
      },
      {
        heading: 'Kalibracja skrzyni',
        body: ['Punkty zmiany biegów, blokada konwertera i redukcja momentu przy zmianie biegu są częścią kalibracji PCM. Samo podniesienie ciśnień bez strojenia przyspiesza zużycie.'],
      },
    ],
    links: [L.skrzynie, L.s4l60, L.s4l80, L.skrzyniaG, L.most],
    answers: [
      { label: 'Plan średni: wałek + 0411 + konwerter', next: 'R2' },
      { label: 'Chłodzenie i niezawodność', next: 'T15' },
      { label: 'Pomiary po zmianach', next: 'T12' },
    ],
    sources: [FORUM_0411, FORUM_TBI],
  },
  T10: {
    id: 'T10', kind: 'check', level: 'z narzędziami',
    title: 'Paliwo CSFI/MPFI — limity „pająka”',
    short: 'MPFI usuwa usterki poppetów i daje bazę; moc ogranicza wydajność wtryskiwaczy i pompy.',
    sections: [
      {
        heading: 'CSFI a MPFI',
        body: ['CSFI ma jeden wtryskiwacz centralny i zaworki poppet przy cylindrach; konwersja MPFI zastępuje je prawdziwymi wtryskiwaczami przy kanałach. To przede wszystkim niezawodność i równa praca, a dopiero potem baza pod tuning. Ciśnienie paliwa CSFI to 60–66 psi przy pracującej pompie (manual GM 1999 tom 2, s. 6-941).'],
      },
      {
        heading: 'Kiedy paliwa brakuje',
        bullets: [
          'Wałek łagodny zwykle mieści się w seryjnym paliwie przy zdrowej pompie.',
          'Doładowanie i większe wałki wymagają wydajniejszych wtryskiwaczy, pompy i kalibracji danych wtryskiwaczy.',
          'Objawy braku paliwa pod obciążeniem: uboga mieszanka na widebandzie, detonacja, kody ubogiej mieszanki.',
        ],
      },
    ],
    values: [
      { label: 'Ciśnienie CSFI', value: '60–66 psi; trzymanie 55–60 psi', source: `${GM99} tom 2, s. 6-941, 6-943` },
    ],
    partIds: ['mpfi-217-3029'],
    toolNames: ['Manometr ciśnienia paliwa', 'Sonda szerokopasmowa (wideband AFR)'],
    links: [L.paliwo, L.mpfi, L.kody],
    answers: [
      { label: 'Kompresor / turbo', next: 'T8' },
      { label: 'PCM tune Black Box vs 0411', next: 'T2' },
      { label: 'Plan średni Vortec', next: 'R2' },
    ],
    sources: [`${GM99} tom 2, s. 6-941, 6-943`, FORUM_0411],
  },
  T11: {
    id: 'T11', kind: 'check', level: 'z narzędziami',
    title: 'Zapłon, detonacja i oktany',
    short: 'Więcej zapłonu pomaga tylko do granicy detonacji; cam retard to nie „dodawanie mocy”.',
    sections: [
      {
        heading: 'Zapłon w Vortec i TBI',
        body: ['W Vortec obrót rozdzielacza ustawia cam retard czujnika CMP na 0° ± 2°, a właściwy kąt zapłonu liczy PCM z map. Kręcenie rozdzielaczem „na moc” psuje synchronizację i wywołuje kody. W TBI bazowy zapłon ustawiasz lampą według manuala rocznika.'],
      },
      {
        heading: 'Detonacja i paliwo',
        bullets: [
          'Stukanie pod obciążeniem to sygnał STOP: cofnij zapłon w kalibracji, sprawdź mieszankę i temperatury.',
          'Wyższe oktany pozwalają na więcej zapłonu tylko, gdy kalibracja jest pod nie napisana.',
          'Świece o właściwej ciepłocie i przerwie (L31: 1,52 mm) są warunkiem, nie dodatkiem.',
        ],
      },
    ],
    partIds: ['swiece-41-932'],
    toolNames: ['Lampa stroboskopowa', 'Skaner OBD-II z danymi na żywo'],
    links: [L.zaplon, L.kody, L.pcm],
    answers: [
      { label: 'PCM tune i mapy zapłonu', next: 'T2' },
      { label: 'Pomiary: logi i detonacja', next: 'T12' },
      { label: 'Baza przed tuningiem', next: 'T1' },
    ],
    sources: [`${GM99} tom 1, s. 0-46`, FORUM_0411],
  },
  T12: {
    id: 'T12', kind: 'check', level: 'z narzędziami',
    title: 'Pomiary — hamownia, wideband i logi',
    short: 'Bez pomiaru przed i po nie wiesz, czy część pomogła, czy tylko hałasuje.',
    graphic: 'krzywe',
    sections: [
      {
        heading: 'Jak mierzyć uczciwie',
        steps: [
          'Pomiar bazowy przed zmianami: hamownia albo powtarzalny test drogowy w tych samych warunkach.',
          'Logi: obroty, obciążenie, korekty paliwa, detonacja, temperatury, skład mieszanki z widebanda.',
          'Po zmianie ten sam pomiar; porównuj pole pod krzywą, nie jeden szczyt.',
          'Zapisz kalibrację i wersję części — przy sprzedaży auta to dokumentacja, nie wstyd.',
        ],
      },
    ],
    toolNames: ['Sonda szerokopasmowa (wideband AFR)', 'Skaner OBD-II z danymi na żywo'],
    links: [L.kody, L.diagnoza, L.pcm],
    answers: [
      { label: 'Jak czytać przyrosty KM?', next: 'I1' },
      { label: 'Checklista końcowa', next: 'R6' },
      { label: 'Plan łagodny z pomiarem', next: 'R1' },
    ],
    sources: [FORUM_0411],
  },
  T13: {
    id: 'T13', kind: 'info', level: 'każdy',
    title: 'Przegląd i homologacja w Polsce — praktyka',
    short: 'Emisje, hałas i dane w dowodzie; duży projekt konsultuj z diagnostą przed zakupami.',
    sections: [
      {
        heading: 'Ogólna informacja, nie porada prawna',
        body: ['Pojazd uczestniczący w ruchu ma nie zagrażać bezpieczeństwu, nie powodować nadmiernego hałasu i nie emitować szkodliwych substancji ponad dopuszczalne wartości (art. 66 Prawa o ruchu drogowym). Dodatkowe badanie techniczne dotyczy zmian konstrukcyjnych lub wymiany elementów powodujących zmianę danych w dowodzie rejestracyjnym (art. 81 ust. 11 pkt 3).'],
        bullets: [
          'Usunięty katalizator/EGR, głośny wydech i dymienie to najprostsza droga do negatywnego wyniku badania.',
          'Wymiana silnika na inną pojemność/moc, doładowanie i duże zmiany osprzętu konsultuj z diagnostą przed pracą.',
          'Zbieraj faktury, dane techniczne części i ewentualną opinię rzeczoznawcy.',
          'O zmianie mocy poinformuj ubezpieczyciela.',
        ],
      },
    ],
    links: [L.homologacja, L.przeglad, L.egr],
    answers: [
      { label: 'Koszty orientacyjnie', next: 'T14' },
      { label: 'EGR i katalizator a tuning', next: 'T15' },
      { label: 'Checklista końcowa', next: 'R6' },
    ],
    sources: [PL_ZMIANY],
  },
  T14: {
    id: 'T14', kind: 'info', level: 'każdy',
    title: 'Koszty orientacyjnie — składniki i rzędy wielkości',
    short: 'Bez cen z sufitu: licz części, kalibrację, robociznę i zapas na stare auto.',
    sections: [
      {
        heading: 'Rzędy wielkości (relatywnie)',
        bullets: [
          'Niski: baza serwisowa, czysty dolot, drobny wydech, pomiar bazowy.',
          'Średni: headers + wydech + kalibracja PCM; albo MPFI jako baza niezawodności.',
          'Wysoki: wałek + sprężyny + 0411 + strojenie; głowice Vortec na TBI z kolektorem i chipem.',
          'Bardzo wysoki: kompresor/turbo z paliwem, sterowaniem, skrzynią, hamulcami i hamownią.',
        ],
      },
      {
        heading: 'Ukryte składniki',
        body: ['Uszczelki, śruby jednorazowe, płyny, wysyłka i cło/VAT przy częściach z USA, kalibracja, hamownia, poprawki po pierwszym uruchomieniu. Cen konkretnych nie podajemy, bo nie zweryfikowaliśmy ich w tej sesji — aktualne oferty sprawdzaj w przewodniku Gdzie kupić i u sprzedawców.'],
      },
    ],
    links: [L.gdzie, L.pcm, L.mpfi],
    answers: [
      { label: 'Plan łagodny (średni koszt)', next: 'R1' },
      { label: 'Plan średni (wysoki koszt)', next: 'R2' },
      { label: 'Plan doładowania (bardzo wysoki)', next: 'R4' },
    ],
    sources: [FORUM_TBI, FORUM_0411],
  },
  T15: {
    id: 'T15', kind: 'check', level: 'z narzędziami',
    title: 'EGR, katalizator, chłodzenie i niezawodność',
    short: 'Sprawne układy emisyjne i chłodzenie to warunek legalnego i trwałego tuningu.',
    sections: [
      {
        heading: 'Emisje bez skrótów',
        body: ['EGR i katalizator zostaw sprawne: ich usunięcie daje znikomy przyrost, a kosztuje legalność, zapach spalin i często gorszą pracę na częściowym obciążeniu. Zatkany katalizator diagnozuj i wymieniaj na sprawny, nie wybijaj.'],
      },
      {
        heading: 'Chłodzenie przy większej mocy',
        bullets: [
          'Chłodnica, wentylator, termostat i szczelność układu przed tuningiem, nie po przegrzaniu.',
          'Chłodnica oleju skrzyni przy konwerterze, holowaniu i doładowaniu.',
          'Temperatury loguj po zmianach; rosnąca temperatura to limit projektu.',
        ],
      },
    ],
    toolNames: ['Termometr / pirometr', 'Skaner OBD-II z danymi na żywo'],
    links: [L.egr, L.chlodzenie, L.hamulce, L.kody],
    answers: [
      { label: 'Przegląd i homologacja PL', next: 'T13' },
      { label: 'Baza przed tuningiem', next: 'T1' },
      { label: 'Checklista końcowa', next: 'R6' },
    ],
    sources: [PL_ZMIANY, `${GM99} tom 2 (układy emisyjne i chłodzenie)`],
  },
  I1: {
    id: 'I1', kind: 'info', level: 'każdy',
    title: 'Jak czytać przyrosty KM — wał, koła i marketing',
    short: 'KM na wale ≠ KM na kołach; liczy się krzywa i warunki pomiaru.',
    graphic: 'krzywe',
    sections: [
      {
        heading: 'Trzy liczby, trzy znaczenia',
        bullets: [
          'Moc fabryczna (np. L31 ok. 255 hp) to moc na wale według normy producenta.',
          'Hamownia podwoziowa mierzy moc na kołach — zawsze niższą przez straty napędu.',
          'Przyrost „+30 KM” bez wykresu, paliwa, temperatury i korekcji pomiaru nie jest daną.',
        ],
      },
      {
        heading: 'Co porównywać',
        body: ['Porównuj ten sam samochód, tę samą hamownię i zakres obrotów, w którym jeździsz. Zysk 10 KM w środku krzywej czuć bardziej niż 15 KM przy odcięciu, którego nie używasz.'],
      },
    ],
    links: [L.l31, L.diagnoza],
    answers: [
      { label: 'Pomiary: hamownia i logi', next: 'T12' },
      { label: 'Czego unikać', next: 'A4' },
      { label: 'Cel i budżet', next: 'A1' },
    ],
    sources: ['Przeglądy testów hamownianych otwarte w sesji', FORUM_WHIPPLE],
  },
  R1: {
    id: 'R1', kind: 'solution', level: 'z narzędziami',
    title: 'Rozwiązanie: plan łagodny Vortec — wydech + kalibracja',
    short: 'Zdrowa baza, headers/wydech, kalibracja PCM, pomiar przed i po.',
    sections: [
      {
        heading: 'Kolejność prac',
        steps: [
          'Baza T1: kody, paliwo 60–66 psi, zapłon, chłodzenie.',
          'Headers dobrane pod auto + sprawny katalizator i tłumik.',
          'Kalibracja Black Box albo 0411 pod wydech i paliwo, z logami.',
          'Pomiar po: hamownia lub powtarzalny test, kontrola detonacji i korekt.',
        ],
      },
      {
        heading: 'Oczekiwania',
        body: ['Odczuwalna poprawa reakcji i środka krzywej; szczyt mocy rośnie skromnie. To najrozsądniejszy stosunek efektu do ryzyka w codziennym GMT400.'],
      },
    ],
    partIds: ['headers-gmt400', 'filtr-powietrza', 'swiece-41-932'],
    links: [L.pcm, L.l31, L.gdzie],
    answers: [],
    sources: [FORUM_HEADERS, FORUM_0411],
  },
  R2: {
    id: 'R2', kind: 'solution', level: 'warsztat',
    title: 'Rozwiązanie: plan średni — wałek, sprężyny i 0411',
    short: 'Łagodny wałek ze sprężynami, wydech, MPFI w razie potrzeby, strojenie z widebandem.',
    graphic: 'walek',
    sections: [
      {
        heading: 'Kolejność prac',
        steps: [
          'Baza T1 i pomiar kompresji; decyzja o głowicach i limicie wzniosu (pomiar, nie zgadywanie).',
          'Wałek truckowy + sprężyny pod wznios, uszczelki, łańcuch rozrządu w razie zużycia.',
          'Wydech long tube lub shorty pod cel auta; MPFI, jeśli CSFI jest zmęczone.',
          'Swap 0411 i kalibracja na hamowni z widebandem; konwerter dobrany do wałka.',
          'Logi drogowe: wolne obroty, detonacja, temperatury skrzyni.',
        ],
      },
    ],
    partIds: ['walek-comp-08-501-8', 'sprezyny-comp-26915', 'pcm-12200411', 'mpfi-217-3029'],
    links: [L.pcm, L.mpfi, L.skrzynie, L.gdzie],
    answers: [],
    sources: [MT_VORTEC, FORUM_0411],
  },
  R3: {
    id: 'R3', kind: 'solution', level: 'warsztat',
    title: 'Rozwiązanie: plan TBI realistyczny',
    short: 'Pełny wydech, zdrowa baza, chip pod zestaw; głowice Vortec jako etap drugi.',
    sections: [
      {
        heading: 'Etap 1 — bez otwierania silnika',
        steps: [
          'Zapłon, paliwo, filtry i bazowy kąt zapłonu według manuala rocznika.',
          'Pełny wydech od kolektorów do końca ze sprawnym katalizatorem.',
          'Chip PROM napisany pod zestaw; pomiar przed i po.',
        ],
      },
      {
        heading: 'Etap 2 — głowice i wałek',
        body: ['Głowice Vortec z kolektorem 8-śrubowym, łagodny wałek i ponowna kalibracja. Bez etapu 1 etap 2 nie pokaże pełni możliwości.'],
      },
    ],
    partIds: ['headers-gmt400', 'kolektor-edelbrock-2116', 'filtr-powietrza'],
    links: [L.l05, L.zaplon, L.egr, L.gdzie],
    answers: [],
    sources: [FORUM_TBI, MT_VORTEC],
  },
  R4: {
    id: 'R4', kind: 'solution', level: 'warsztat',
    title: 'Rozwiązanie: doładowanie tylko jako projekt warsztatowy',
    short: 'Kompresor/turbo z paliwem, sterowaniem, chłodzeniem, skrzynią i hamulcami w jednym budżecie.',
    graphic: 'doladowanie',
    sections: [
      {
        heading: 'Warunki startu',
        steps: [
          'Zdrowy silnik po pomiarze kompresji i szczelności; budżet na cały układ, nie sam kompresor.',
          'Paliwo i sterowanie: MPFI/wtryskiwacze, pompa, 0411 lub standalone, wideband.',
          'Intercooler lub niskie ciśnienie doładowania z kontrolą detonacji.',
          'Skrzynia, konwerter, chłodzenie oleju, hamulce i opony pod nowy moment.',
          'Konsultacja z diagnostą przed pracą (emisje, hałas, dane w dowodzie).',
        ],
      },
    ],
    partIds: ['mpfi-217-3029', 'pcm-12200411'],
    links: [L.pcm, L.hamulce, L.s4l80, L.homologacja],
    answers: [],
    sources: [FORUM_WHIPPLE, PL_ZMIANY],
  },
  R5: {
    id: 'R5', kind: 'solution', level: 'każdy',
    title: 'Rozwiązanie: STOP — zakupy, których nie robić',
    short: 'Chip-box, otwarty stożek, uniwersalny chip i „+30 KM” bez wykresu.',
    sections: [
      {
        heading: 'Lista STOP',
        bullets: [
          'Chip-box / rezystor IAT sprzedawany jako tuning — korekty paliwa kasują efekt.',
          'Otwarty stożek bez osłony termicznej spod maski.',
          'Uniwersalny chip PROM „do każdego 5.7” bez danych o twoim zestawie.',
          'Wałek o dużym wzniosie na seryjnych sprężynach Vortec.',
          'Usuwanie katalizatora/EGR dla „mocy” — ryzyko prawne i przeglądowe.',
        ],
      },
      {
        heading: 'Zamiast tego',
        body: ['Wydaj tę kwotę na bazę serwisową, pomiar i wydech z kalibracją. Efekt będzie mniejszy na papierze, ale prawdziwy na drodze.'],
      },
    ],
    links: [L.diagnoza, L.zaplon, L.egr],
    answers: [],
    sources: ['Przeglądy chip-boxów i dolotu otwarte w sesji', FORUM_TBI],
  },
  R6: {
    id: 'R6', kind: 'solution', level: 'każdy',
    title: 'Rozwiązanie: checklista końcowa przed wydatkiem',
    short: 'Cel, baza, kalibracja, pomiar, przepisy i budżet z zapasem — dopiero potem zakupy.',
    sections: [
      {
        heading: 'Checklista',
        steps: [
          'Cel zapisany: codzienna jazda, holowanie czy projekt mocy.',
          'Baza zdrowa: kody, kompresja, paliwo, zapłon, chłodzenie.',
          'Kalibracja zaplanowana pod zestaw, z widebandem przy większych zmianach.',
          'Pomiar przed i po w tych samych warunkach.',
          'Przepisy: emisje, hałas i ewentualne badanie po zmianach skonsultowane z diagnostą.',
          'Budżet ze składnikami i zapasem na niespodzianki; części dobrane po VIN/RPO.',
        ],
      },
    ],
    links: [L.rpo, L.gdzie, L.diagnoza, L.homologacja],
    answers: [],
    sources: [PL_ZMIANY, `${GM99} tom 1–2`],
  },
};
