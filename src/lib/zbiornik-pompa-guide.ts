import type { GuideGraphic, GuideLink, GuideNode, GuidePart, GuideTool, GuideValue } from './guide-tree';

/**
 * Przewodnik „Zbiornik i pompa paliwa" — drzewko 29 węzłów.
 * Zakres celowo odrębny od paliwo-csfi (ciśnienie, poppety, regulator) i TBI
 * (wtrysk jednopunktowy): tu bak, moduł/sender, wskazówka, wlew, przewody,
 * pasy, dostęp (opuszczanie baku / podnoszenie paki), czyszczenie i bezpieczeństwo.
 * Fakty wyłącznie ze źródeł otwartych w sesji 25.12.2026: manuale GM 1999
 * C/K Truck tom 1 (pojemności, s. 0-43) i tom 2 (rozdz. 6: P0461–P0463,
 * odciążenie ciśnienia, spuszczanie, wymiana baku/sendera, czyszczenie, opis
 * układu) oraz wątek forum gmt400.com (praktyka warsztatowa, własnymi słowami).
 * Rok przejścia na moduł jednoczęściowy oznaczony NIEPEWNOŚĆ (forum sprzeczne).
 * Części: tylko wyszukiwanie Amazon z tagiem, bez ASIN i cen.
 */
export const ZBIORNIK_POMPA_START = 'S';

const GM99_1 = 'Manual GM 1999 C/K Truck, tom 1 (GMT/99-CK-1), s. 0-43 (pojemności zbiorników); otwarty w sesji 25.12.2026';
const GM99_2 = 'Manual GM 1999 C/K Truck, tom 2 (GMT/99-CK-2), rozdz. 6; otwarty w sesji 25.12.2026';
const FORUM = 'Forum gmt400.com, wątek „98 GMC Sierra Fuel Pump Replacement" (praktyka właścicieli, opis własnymi słowami): https://www.gmt400.com/threads/98-gmc-sierra-fuel-pump-replacement.18022/';

const L_CSFI: GuideLink = { href: '/poradniki/paliwo-csfi', label: 'Przewodnik: paliwo CSFI (ciśnienie, poppety)' };
const L_TBI: GuideLink = { href: '/poradniki/tbi', label: 'Przewodnik: TBI 1988–1995' };
const L_EVAP: GuideLink = { href: '/poradniki/evap-wydech', label: 'Przewodnik: EVAP i wydech' };
const L_ELEK: GuideLink = { href: '/poradniki/elektryka-masy', label: 'Przewodnik: elektryka i masy' };
const L_DIY_POMPA: GuideLink = { href: '/diy/wymiana-pompy-paliwa', label: 'DIY: wymiana pompy paliwa' };
const L_DIY_PRZEK: GuideLink = { href: '/diy/wymiana-przekaznika-pompy', label: 'DIY: wymiana przekaźnika pompy' };
const L_GDZIE: GuideLink = { href: '/poradniki/gdzie-kupic', label: 'Gdzie kupić części' };
const L_DIAG: GuideLink = { href: '/diagnoza', label: 'Diagnoza objawów' };
const L_RPO: GuideLink = { href: '/narzedzia/rpo', label: 'Dekoder RPO' };
const L_DIESEL: GuideLink = { href: '/poradniki/diesel-65', label: 'Przewodnik: diesel 6.5' };
const L_KOROZJA: GuideLink = { href: '/poradniki/korozja-progow', label: 'Przewodnik: korozja progów' };
const L_P0461: GuideLink = { href: '/kody-obd/p0461', label: 'Karta kodu P0461' };
const L_P0462: GuideLink = { href: '/kody-obd/p0462', label: 'Karta kodu P0462' };
const L_P0463: GuideLink = { href: '/kody-obd/p0463', label: 'Karta kodu P0463' };

export const ZBIORNIK_POMPA_PARTS: GuidePart[] = [
  { id: 'modul-pompy', name: 'Moduł pompy paliwa z senderem (komplet do baku)', number: 'Fuel pump module GMT400', fitment: 'nadwozie, rocznik i pojemność baku wg VIN/RPO', note: 'W manualu 1999 moduł serwisuje się jako komplet; osobno tylko sitko, czujnik poziomu i FTP.', search: 'Chevrolet GMT400 fuel pump module assembly Suburban Tahoe Silverado' },
  { id: 'pompa-wklad', name: 'Sama pompa paliwa (wkład do starszego zespołu)', number: 'Electric fuel pump insert', fitment: 'starsze zespoły z osobną pompą — potwierdź budowę po zdjęciu modułu', note: 'NIEPEWNOŚĆ roku przejścia na moduł jednoczęściowy — patrz węzeł doboru.', search: 'GM GMT400 in tank fuel pump insert TBI Vortec' },
  { id: 'czujnik-poziomu', name: 'Czujnik poziomu paliwa (fuel level sensor)', number: 'Fuel level sensor GMT400', fitment: 'wg modułu i nadwozia; element wymienny osobno w module 1999', search: 'GM GMT400 fuel level sensor sending unit' },
  { id: 'sitko', name: 'Sitko pompy paliwa (strainer)', number: 'Fuel pump strainer', fitment: 'do pompy/modułu; zawsze nowe przy demontażu', note: 'Nie składaj i nie skręcaj sitka — ogranicza przepływ (manual GM).', search: 'GM fuel pump strainer sock GMT400' },
  { id: 'uszczelka-sendera', name: 'Uszczelka zespołu nadawczego (seal ring)', number: 'Fuel sender seal ring', fitment: 'średnica wg baku/modułu', note: 'Starą uszczelkę manual każe wyrzucić — zawsze nowa.', search: 'GM fuel sending unit seal ring gasket truck' },
  { id: 'pierscien-blokujacy', name: 'Pierścień blokujący sendera (lock ring)', number: 'Fuel sender lock ring', fitment: 'wg baku; wycięcia na występy zbiornika', search: 'GM fuel tank sending unit lock ring' },
  { id: 'pasy-baku', name: 'Pasy zbiornika paliwa (tank straps)', number: 'Fuel tank straps GMT400', fitment: 'nadwozie i pojemność baku wg VIN', note: 'Śruby mocujące pasów: zawsze nowe, moment 13 N·m (manual 1999).', search: 'Chevrolet GMT400 fuel tank straps Suburban Silverado' },
  { id: 'zbiornik', name: 'Zbiornik paliwa', number: 'Fuel tank GMT400', fitment: 'pojemność wg nadwozia: pickup 98/128 l, Tahoe/Yukon 113 l, Suburban 166,6 l (diesel 159 l)', note: 'Cieknący bak manual każe wymienić, nie łatać.', search: 'Chevrolet GMT400 fuel tank Suburban Tahoe Silverado replacement' },
  { id: 'szyjka-wlewu', name: 'Szyjka wlewu paliwa (filler neck)', number: 'Fuel filler neck GMT400', fitment: 'nadwozie i rocznik wg VIN', search: 'GM GMT400 fuel filler neck truck' },
  { id: 'waz-wlewu', name: 'Wąż szyjki wlewu z opaskami', number: 'Fuel filler hose', fitment: 'średnica wg szyjki i baku; wąż odporny na paliwo', search: 'fuel filler neck hose GM truck gasoline resistant' },
  { id: 'przewody-nylon', name: 'Przewody paliwowe nylonowe i złącza szybkie', number: 'Nylon fuel line quick connect', fitment: 'zasilanie 3/8 cala, powrót 5/16 cala (manual 1999)', note: 'Uszkodzonego nylonu się nie naprawia — wymiana na nowy (manual GM).', search: 'GM nylon fuel line quick connect fitting 3/8 5/16' },
  { id: 'złącze-pompy', name: 'Złącze elektryczne pompy/sendera (pigtail)', number: 'Fuel pump connector pigtail', fitment: 'liczba pinów wg rocznika i modułu — porównaj ze starym', search: 'GM fuel pump sending unit connector pigtail GMT400' },
];

export const ZBIORNIK_POMPA_TOOLS: GuideTool[] = [
  { name: 'Gaśnica proszkowa klasy B', search: 'dry chemical fire extinguisher class B', note: 'Manual GM wymaga jej przy każdej pracy przy paliwie.' },
  { name: 'Pojemnik zatwierdzony na benzynę', search: 'approved gasoline fuel container can', note: 'Nigdy otwarte wiadro — opary i ryzyko pożaru (manual GM).' },
  { name: 'Ręczna pompka do spuszczania paliwa', search: 'hand operated fuel transfer siphon pump', note: 'Manual: paliwo usuwa się pompką ręczną przez szyjkę wlewu.' },
  { name: 'Manometr ciśnienia paliwa z zaworem spustowym', search: 'fuel pressure gauge bleed valve Schrader GM', note: 'Do odciążenia ciśnienia i kontroli po montażu.' },
  { name: 'Multimetr', search: 'digital multimeter automotive', note: 'Napięcie sygnału sendera ok. 5 V, rezystancja, masa.' },
  { name: 'Klucz do pierścienia sendera (odpowiednik J 39765)', search: 'fuel sender locknut wrench GM J 39765', note: 'Narzędzie z manuala GM do pierścienia blokującego.' },
  { name: 'Narzędzia do złączy szybkich przewodów paliwa', search: 'fuel line quick connect disconnect tool set GM', note: 'Zestaw typu J 37088-A z manuala GM.' },
  { name: 'Podpora / podnośnik do zbiornika', search: 'transmission jack fuel tank support stand', note: 'Bak z paliwem jest ciężki — opuszczaj na podporze, z pomocnikiem.' },
  { name: 'Penetrant do zapieczonych śrub', search: 'penetrating oil rusted bolts', note: 'Pasy i śruby paki w polskim klimacie bywają skorodowane (forum).' },
  { name: 'Skaner OBD-II z danymi na żywo', search: 'OBD2 scanner live data fuel level', note: 'Napięcie czujnika poziomu i kody P0461–P0463.' },
];

export const ZBIORNIK_POMPA_GRAPHICS: Record<string, GuideGraphic> = {
  'bak-modul': {
    id: 'bak-modul', src: '/zbiornik-pompa-illustrations/bak-modul.svg',
    alt: 'Schemat blueprint przekroju zbiornika paliwa z modułem pompy, pływakiem, sitkiem i pasami',
    plate: 'Plansza 1', view: 'Bak i moduł',
    caption: 'Moduł siedzi na górze baku: pompa z sitkiem na dole, pływak czujnika poziomu z boku, całość trzymają pasy.',
    legend: ['1 — zbiornik paliwa', '2 — moduł pompy i sendera', '3 — pływak czujnika poziomu', '4 — sitko pompy (strainer)', '5 — pasy zbiornika'],
  },
  'dostep-bak-paka': {
    id: 'dostep-bak-paka', src: '/zbiornik-pompa-illustrations/dostep-bak-paka.svg',
    alt: 'Schemat blueprint dwóch dróg dostępu do pompy: opuszczanie baku i podnoszenie paki pickupa',
    plate: 'Plansza 2', view: 'Dostęp do pompy',
    caption: 'Pickup: opuścić bak albo unieść/odjechać paką. SUV i Suburban: tylko opuszczanie baku.',
    legend: ['1 — opuszczanie baku na podporze', '2 — paka uniesiona / odjechana do tyłu', '3 — góra baku z modułem', '4 — rama'],
  },
  'sender-obwod': {
    id: 'sender-obwod', src: '/zbiornik-pompa-illustrations/sender-obwod.svg',
    alt: 'Schemat blueprint obwodu czujnika poziomu: pływak, rezystor, sygnał ok. 5 V do sterownika i wskazówka',
    plate: 'Plansza 3', view: 'Obwód sendera',
    caption: 'Pływak zmienia rezystancję; sterownik podaje ok. 5 V i z napięcia sygnału liczy poziom dla wskazówki i EVAP.',
    legend: ['1 — pływak i karta rezystora', '2 — sygnał ok. 5 V do VCM/PCM', '3 — masa sendera', '4 — wskazówka poziomu paliwa'],
  },
  'przewody-wlew': {
    id: 'przewody-wlew', src: '/zbiornik-pompa-illustrations/przewody-wlew.svg',
    alt: 'Schemat blueprint drogi paliwa: szyjka wlewu, bak, przewód zasilający z filtrem, powrót i odpowietrzenie',
    plate: 'Plansza 4', view: 'Wlew i przewody',
    caption: 'Zasilanie 3/8 cala przez filtr do silnika, powrót 5/16 cala do baku, osobny przewód oparów do kanistra EVAP.',
    legend: ['1 — szyjka i wąż wlewu', '2 — przewód zasilający 3/8 cala', '3 — filtr paliwa w linii', '4 — powrót 5/16 cala i opary EVAP'],
  },
};

export const ZBIORNIK_POMPA_VALUES: GuideValue[] = [
  { label: 'Pojemność baku 1999: pickup krótka / długa paka', value: '98 l / 128 l', source: `${GM99_1}` },
  { label: 'Pojemność baku 1999: Tahoe/Yukon, Suburban', value: '113 l; Suburban 166,6 l (diesel 159 l)', source: `${GM99_1}` },
  { label: 'Moment śrub/nakrętek pasów baku', value: '13 N·m (115 lb in), śruby zawsze nowe', source: `${GM99_2}, s. 6-1440–6-1448` },
  { label: 'Sygnał czujnika poziomu', value: 'ok. 5 V ze sterownika; pełny bak = wysokie napięcie, pusty = niskie', source: `${GM99_2}, s. 6-1224 (P0461)` },
  { label: 'P0461 — warunek ustawienia', value: 'brak spadku poziomu przez 320 km (200 mil), bak 15–85%', source: `${GM99_2}, s. 6-1224` },
  { label: 'P0462 — próg niskiego napięcia (dual tank)', value: 'poniżej 0,39 V przez ponad 20 s', source: `${GM99_2}, s. 6-1232–6-1233` },
  { label: 'Rezystancja sendera (dual tank, pomiar w manualu)', value: '30–260 Ω', source: `${GM99_2}, s. 6-1233 (P0462 dual tanks)` },
  { label: 'Dobijanie pompy po włączeniu zapłonu', value: 'ok. 2 s, potem stop do rozruchu', source: `${GM99_2}, s. 6-1546 i 6-1550` },
  { label: 'Kontrola szczelności po montażu', value: 'zapłon ON 2 s, OFF 10 s, ponownie ON — obejrzeć złącza', source: `${GM99_2}, s. 6-1441 i 6-1474` },
  { label: 'Test szczelności zdjętego baku', value: '7–10 kPa (1–1,5 psi) przez odpowietrzenie + roztwór mydlany', source: `${GM99_2}, s. 6-1484` },
  { label: 'Przewody nylonowe', value: 'zasilanie 3/8 cala, powrót 5/16 cala; uszkodzonych nie naprawiać', source: `${GM99_2}, s. 6-1549` },
  { label: 'Pompa balansowa dual tank', value: 'ok. 32 kPa (7 psi); przelewa, gdy główny bak ok. 25% poniżej pomocniczego', source: `${GM99_2}, s. 6-1548` },
  { label: 'Rok przejścia na moduł jednoczęściowy', value: 'NIEPEWNOŚĆ — forum podaje 1996 albo 1998+; potwierdź po VIN i budowie zespołu', source: FORUM },
];

export const ZBIORNIK_POMPA_NODES: Record<string, GuideNode> = {
  S: {
    id: 'S', kind: 'start', title: 'Zbiornik i pompa paliwa — od objawu',
    short: 'Bak, moduł, wskazówka, wlew i przewody. Ciśnienie i wtryski są w przewodniku CSFI/TBI.',
    graphic: 'bak-modul',
    sections: [
      { heading: 'Zakres tego przewodnika', bullets: [
        'Tu rozwiązujemy stronę zbiornika: moduł pompy i sender, wskazówkę poziomu (P0461–P0463), wycieki przy baku, szyjkę wlewu, przewody, pasy, czyszczenie baku i dostęp do pompy.',
        'Ciśnienie paliwa, poppety, regulator i kody mieszanki prowadzi przewodnik paliwo CSFI (1996–2000), a wtrysk jednopunktowy — przewodnik TBI (1988–1995). Nie dublujemy ich pomiarów.',
      ] },
      { heading: 'Bezpieczeństwo najpierw', bullets: [
        'Praca przy benzynie: odłącz ujemną klemę akumulatora, żadnych iskier i otwartego ognia, gaśnica proszkowa klasy B pod ręką, paliwo tylko do zatwierdzonego pojemnika — tak każe manual GM.',
        'Układ zasilania trzyma ciśnienie także po wyłączeniu silnika. Przed rozpięciem przewodów odciąż ciśnienie procedurą z manuala (węzeł bezpieczeństwa).',
      ] },
    ],
    answers: [
      { label: 'Wskazówka paliwa kłamie / kody P0461–P0463', next: 'A1' },
      { label: 'Pompy nie słychać, auto nie odpala', next: 'A2' },
      { label: 'Zapach paliwa / wyciek przy baku', next: 'A3' },
      { label: 'Planuję wymianę pompy lub modułu', next: 'A4' },
      { label: 'Brud, woda, gaśnie na niskim poziomie', next: 'A5' },
      { label: 'Jaki mam bak? Pojemności, warianty, dwa zbiorniki', next: 'A6' },
    ],
    sources: [`${GM99_2}, s. 6-1437–6-1474 i 6-1548–6-1550`, FORUM],
    links: [L_CSFI, L_TBI, L_EVAP, L_DIY_POMPA, L_GDZIE, L_DIAG],
  },
  A1: {
    id: 'A1', kind: 'question', title: 'Wskazówka paliwa kłamie albo kody P0461–P0463',
    short: 'Poziom liczy sterownik z sygnału sendera — nie ufaj samej wskazówce.',
    graphic: 'sender-obwod', codes: ['P0461', 'P0462', 'P0463'],
    sections: [
      { heading: 'Jak to działa (manual 1999)', bullets: [
        'Czujnik poziomu zmienia rezystancję z położeniem pływaka. Sterownik podaje na obwód sygnału ok. 5 V: pełny bak to wysoka rezystancja i wysokie napięcie sygnału, pusty bak — niskie.',
        'Poziom paliwa jest potrzebny diagnostyce EVAP, dlatego manual każe diagnozować czujnik poziomu przed kodami EVAP. Poniżej 15% paliwa sterownik wyłącza też monitor wypadania zapłonów.',
        'Manual ostrzega: wskazówka nie dowodzi zwarcia ani przerwy — licznik może domyślnie pokazywać EMPTY albo FULL zależnie od modelu.',
      ] },
      { heading: 'Kody', bullets: [
        'P0461: poziom nie spada przez 320 km przy baku 15–85% (zawieszony pływak, przerwa, zła masa). P0462/P0463: napięcie sygnału za niskie / za wysokie (zwarcie do masy, przerwa, zwarcie do zasilania).',
        'Jeśli razem z P0461 stoją P0462/P0463, manual każe diagnozować najpierw P0462/P0463.',
      ] },
    ],
    answers: [
      { label: 'Pomiar sendera: 5 V, zworka, pływak', next: 'B1' },
      { label: 'Masa, złącze i wiązka przy baku najpierw', next: 'B2' },
      { label: 'Plan naprawy wskazówki krok po kroku', next: 'R1' },
    ],
    sources: [`${GM99_2}, s. 6-1224–6-1238 (P0461–P0463)`],
    toolNames: ['Skaner OBD-II z danymi na żywo', 'Multimetr'],
    links: [L_P0461, L_P0462, L_P0463, L_EVAP, L_ELEK],
  },
  A2: {
    id: 'A2', kind: 'question', title: 'Pompy nie słychać po włączeniu zapłonu',
    short: 'Dobijanie trwa ok. 2 s. Cisza to jeszcze nie wyrok na pompę.',
    graphic: 'bak-modul',
    sections: [
      { heading: 'Co powinno się dziać', bullets: [
        'Po włączeniu zapłonu sterownik włącza przekaźnik pompy na ok. 2 s, żeby dobić ciśnienie; jeśli nie kręcisz rozrusznikiem, pompa staje. Podczas kręcenia i pracy silnika pompa pracuje stale.',
        'Brak dźwięku może oznaczać bezpiecznik, przekaźnik, zasilanie, masę przy baku albo samą pompę. Wymiana modułu bez pomiaru zasilania pod obciążeniem to najdroższa zgadywanka — bak trzeba opuścić.',
      ] },
      { heading: 'Granica z przewodnikiem CSFI', bullets: [
        'Tu sprawdzamy stronę baku: zasilanie i masę na złączu modułu, złącze i wiązkę. Pomiar ciśnienia, regulator i poppety prowadzi przewodnik paliwo CSFI; dla TBI — przewodnik TBI.',
      ] },
    ],
    answers: [
      { label: 'Zasilanie i masa pompy pod obciążeniem', next: 'B3' },
      { label: 'Masa, złącze i wiązka przy baku', next: 'B2' },
      { label: 'Pompa pracuje, ale ciśnienie złe — CSFI/TBI', next: 'C3' },
    ],
    sources: [`${GM99_2}, s. 6-1546 i 6-1550 (obwód pompy)`, FORUM],
    toolNames: ['Multimetr'],
    links: [L_CSFI, L_TBI, L_DIY_PRZEK, L_ELEK],
  },
  A3: {
    id: 'A3', kind: 'question', title: 'Zapach paliwa albo wyciek przy baku',
    short: 'Mokre ślady benzyny to stop — najpierw znajdź źródło, potem jedź.',
    graphic: 'przewody-wlew',
    sections: [
      { heading: 'Zasada bezpieczeństwa', bullets: [
        'Ciekła benzyna pod autem to ryzyko pożaru, nie „drobna nieszczelność EVAP". Nie jeździj, nie pal, nie spawaj w pobliżu; odłącz akumulator przed pracą przy przewodach.',
        'Zapach tylko po tankowaniu „pod korek" i bez mokrych śladów kieruj też na EVAP (kanister, vent, korek) — przewodnik EVAP.',
      ] },
      { heading: 'Typowe miejsca przy baku', bullets: [
        'Uszczelka sendera na górze baku, wąż szyjki wlewu i jego opaski, złącza szybkie zasilania/powrotu, skorodowane przewody i sam bak pod pasami (wilgoć i sól zbierają się pod pasami i osłoną).',
      ] },
    ],
    answers: [
      { label: 'Lokalizacja wycieku krok po kroku', next: 'B4' },
      { label: 'Szyjka wlewu, korek i odpowietrzenie', next: 'B11' },
      { label: 'Plan: bak, pasy i uszczelka sendera', next: 'R3' },
      { label: 'Przewody nylonowe i złącza szybkie', next: 'B9' },
    ],
    sources: [`${GM99_2}, s. 6-1437–6-1444 i 6-1484 (test szczelności baku)`],
    toolNames: ['Gaśnica proszkowa klasy B'],
    links: [L_EVAP, L_KOROZJA, L_GDZIE],
  },
  A4: {
    id: 'A4', kind: 'question', title: 'Planuję wymianę pompy lub modułu',
    short: 'Najpierw dobór części i droga dostępu, potem klucze.',
    graphic: 'dostep-bak-paka',
    sections: [
      { heading: 'Kolejność decyzji', bullets: [
        '1) Potwierdź diagnozę (zasilanie, masa, ciśnienie w CSFI/TBI). 2) Dobierz moduł po nadwoziu, pojemności baku i roczniku. 3) Wybierz dostęp: opuszczenie baku albo — tylko pickup — uniesienie paki. 4) Przygotuj uszczelkę, sitko i nowe śruby pasów.',
        'Forum właścicieli jest zgodne co do jednego: tania pompa „no name" zwykle oznacza powtórkę całej roboty; wybieraj markę OE lub równoważną i nie gnij ramienia pływaka przy montażu.',
      ] },
    ],
    answers: [
      { label: 'Dobór modułu: nadwozie, rocznik, NIEPEWNOŚĆ', next: 'B5' },
      { label: 'Dostęp: opuszczanie baku krokami', next: 'B6' },
      { label: 'Dostęp: podnoszenie paki (pickup)', next: 'B7' },
      { label: 'Bezpieczeństwo paliwa — lista obowiązkowa', next: 'C1' },
    ],
    sources: [`${GM99_2}, s. 6-1438–6-1474`, FORUM],
    links: [L_DIY_POMPA, L_CSFI, L_GDZIE, L_RPO],
  },
  A5: {
    id: 'A5', kind: 'question', title: 'Brud, woda w baku, gaśnie na niskim poziomie',
    short: 'Zapchany filtr lub sitko oznaczają brud w zbiorniku — manual każe go obejrzeć.',
    graphic: 'bak-modul',
    sections: [
      { heading: 'Co mówi manual', bullets: [
        'Sitko pompy filtruje zanieczyszczenia i oddziela wodę; zapchanie sitka oznacza nienormalną ilość osadu lub wody i wymaga czyszczenia baku. Brud na wlocie pompy oznacza wymianę pompy.',
        'Jeśli filtr w linii jest zapchany, manual każe obejrzeć wnętrze baku i wyczyścić je w razie potrzeby — sama wymiana filtra bez czyszczenia wraca jako kolejna awaria.',
      ] },
      { heading: 'Objawy', bullets: [
        'Gaśnięcie na zakrętach i podjazdach przy niskim poziomie, szarpanie po zatankowaniu na podejrzanej stacji, rdza w filtrze — to wskazówki, nie dowód; potwierdź oględzinami sitka i wnętrza baku.',
      ] },
    ],
    answers: [
      { label: 'Czyszczenie baku i sitko wg manuala', next: 'B8' },
      { label: 'Plan wymiany modułu z czyszczeniem', next: 'R2' },
      { label: 'Eksploatacja: poziom paliwa i osady', next: 'C4' },
    ],
    sources: [`${GM99_2}, s. 6-1437, 6-1474, 6-1484 i 6-1549`],
    links: [L_CSFI, L_TBI, L_DIY_POMPA],
  },
  A6: {
    id: 'A6', kind: 'question', title: 'Jaki mam bak? Pojemności i warianty nadwozi',
    short: 'Pojemność zależy od nadwozia — od niej zależy też dobór modułu.',
    graphic: 'bak-modul',
    sections: [
      { heading: 'Pojemności z manuala 1999', bullets: [
        'Pickup krótka paka 98 l, długa paka i Crew Cab 128 l, Tahoe/Yukon 113 l, Suburban 166,6 l (diesel 159 l), chassis-cab: boczny 87 l i opcjonalny tylny 68 l.',
        'Bak trzymają dwa metalowe pasy, a na górze baku są przekładki izolujące przeciw skrzypieniu. Wersje z osłoną terenową (off-road shield) mają dodatkową blachę pod bakiem.',
      ] },
      { heading: 'Warianty szczególne', bullets: [
        'Dwa zbiorniki (główny przedni + pomocniczy tylny z pompą balansową) występują w wersjach chassis-cab/ciężkich — osobny węzeł. Diesel 6.5 ma inny sender i pompę wstępną poza bakiem — przewodnik diesel 6.5.',
      ] },
    ],
    values: [
      { label: 'Pickup 1999 krótka / długa paka', value: '98 l / 128 l', source: GM99_1 },
      { label: 'Tahoe/Yukon / Suburban 1999', value: '113 l / 166,6 l (diesel 159 l)', source: GM99_1 },
    ],
    answers: [
      { label: 'Dwa zbiorniki i pompa balansowa', next: 'B10' },
      { label: 'Diesel 6.5 — czym różni się sender', next: 'C5' },
      { label: 'Dobór modułu do mojego nadwozia', next: 'B5' },
    ],
    sources: [GM99_1, `${GM99_2}, s. 6-1548 (dual tanks)`],
    links: [L_RPO, L_DIESEL, L_GDZIE],
  },
  B1: {
    id: 'B1', kind: 'check', title: 'Pomiar sendera: 5 V, zworka i pływak', level: 'z narzędziami',
    short: 'Procedura z manuala rozdziela wiązkę, sender i sterownik bez opuszczania baku.',
    graphic: 'sender-obwod', codes: ['P0461', 'P0462', 'P0463'],
    sections: [
      { heading: 'Test z manuala (własnymi słowami)', steps: [
        'Zapisz freeze frame. Wyłącz zapłon, odepnij złącze czujnika poziomu przy baku, włącz zapłon (silnik wyłączony) i odczytaj napięcie czujnika skanerem — ma być ok. 5,0 V. Brak 5 V kieruje na obwód sygnału (przerwa/zwarcie do masy).',
        'Zewrzyj zworką obwód sygnału z masą po stronie wiązki: napięcie ma spaść do ok. 0,0 V. Jeśli tak — wiązka i sterownik reagują, winny jest sender lub jego masa; jeśli nie — szukaj przerwy w sygnale lub masie.',
        'Przy senderze sprawdź korozję i osadzenie złącza, ustawienie zespołu w baku oraz czy pływak nie jest zablokowany lub ograniczony. Dopiero potem wymieniaj czujnik poziomu.',
      ] },
      { heading: 'Rezystancja', bullets: [
        'W procedurze dual-tank manual podaje rezystancję sendera 30–260 Ω. Dla pojedynczego baku traktuj to jako rząd wielkości do potwierdzenia w manualu swojego rocznika — NIEPEWNOŚĆ co do identyczności zakresu we wszystkich rocznikach.',
      ] },
    ],
    answers: [
      { label: 'Wiązka OK, sender winny — plan naprawy', next: 'R1' },
      { label: 'Podejrzenie masy lub złącza', next: 'B2' },
    ],
    sources: [`${GM99_2}, s. 6-1224–6-1226 (P0461) i 6-1233 (rezystancja dual tank)`],
    toolNames: ['Skaner OBD-II z danymi na żywo', 'Multimetr'],
    links: [L_P0461, L_P0462, L_P0463, L_ELEK],
  },
  B2: {
    id: 'B2', kind: 'check', title: 'Masa, złącze i wiązka przy baku', level: 'każdy',
    short: 'Korozja złącza i masy przy baku udaje uszkodzoną pompę i sender.',
    graphic: 'sender-obwod',
    sections: [
      { heading: 'Co sprawdzić bez opuszczania baku', bullets: [
        'Złącze modułu: cofnięte piny, złamane zatrzaski, słaby kontakt pin–przewód, ślady wody i soli. Manual przy P0461 każe oglądać właśnie te rzeczy, a test przerywany robić poruszając wiązką przy podłączonym skanerze lub mierniku.',
        'Punkt masy pompy/sendera na ramie: właściciele z forum czyszczą go do gołego metalu przy wymianie pompy, bo słaba masa obniża napięcie pompy i fałszuje wskazówkę. Po czyszczeniu zabezpiecz połączenie przed korozją.',
        'Wiązka wzdłuż ramy: przetarcia, wcześniejsze naprawy „na skrętkę", zalane złącza. Naprawę rób lutowaniem i koszulką termokurczliwą z klejem, nie taśmą.',
      ] },
    ],
    answers: [
      { label: 'Masa/złącze naprawione — weryfikacja', next: 'C2' },
      { label: 'Dalej źle — pomiar sendera', next: 'B1' },
      { label: 'Zasilanie pompy pod obciążeniem', next: 'B3' },
    ],
    sources: [`${GM99_2}, s. 6-1225 (diagnostic aids P0461)`, FORUM],
    partIds: ['złącze-pompy'],
    toolNames: ['Multimetr', 'Penetrant do zapieczonych śrub'],
    links: [L_ELEK, L_DIY_PRZEK],
  },
  B3: {
    id: 'B3', kind: 'check', title: 'Zasilanie i masa pompy pod obciążeniem', level: 'z narzędziami',
    short: 'Mierz napięcie na złączu modułu podczas dobijania, nie na sucho.',
    graphic: 'bak-modul',
    sections: [
      { heading: 'Pomiar', steps: [
        'Podłącz miernik do zasilania i masy pompy na złączu przy baku (nie odpinaj modułu — pomiar ma być pod obciążeniem). Włącz zapłon: przez ok. 2 s ma pojawić się napięcie akumulatora.',
        'Duży spadek napięcia względem akumulatora oznacza opór w zasilaniu, przekaźniku, bezpieczniku albo masie — napraw obwód, nie pompę. Przewodnik elektryka i masy prowadzi pomiarami spadków.',
        'Napięcie i masa poprawne, a pompa milczy lub ciśnienie jest złe: dopiero wtedy planuj opuszczenie baku i wymianę modułu.',
      ] },
      { heading: 'Uwaga', bullets: [
        'Nie podawaj napięcia „na krótko" na pompę przy otwartych przewodach paliwowych i nie pracuj przy iskrzących stykach nad bakiem. Bezpieczeństwo paliwa obowiązuje także przy pomiarach.',
      ] },
    ],
    answers: [
      { label: 'Zasilanie OK, pompa winna — plan wymiany', next: 'R2' },
      { label: 'Spadek napięcia — masa i złącze', next: 'B2' },
      { label: 'Ciśnienie paliwa — przewodnik CSFI/TBI', next: 'C3' },
    ],
    sources: [`${GM99_2}, s. 6-1550 (obwód pompy)`, FORUM],
    toolNames: ['Multimetr', 'Gaśnica proszkowa klasy B'],
    links: [L_ELEK, L_CSFI, L_DIY_PRZEK],
  },
  B4: {
    id: 'B4', kind: 'check', title: 'Lokalizacja wycieku przy baku', level: 'każdy',
    short: 'Czysta powierzchnia, dobijanie pompy i latarka — w tej kolejności.',
    graphic: 'przewody-wlew',
    sections: [
      { heading: 'Metoda', steps: [
        'Osusz i wyczyść okolice baku, węża wlewu i złączy. Połóż czysty karton pod autem.',
        'Włącz zapłon na 2 s, wyłącz na 10 s, włącz ponownie (kontrola szczelności z manuala) i obejrzyj złącza, wąż wlewu, górę baku przy senderze i spód baku pod pasami.',
        'Wyciek tylko przy pełnym baku lub po tankowaniu kieruje na uszczelkę sendera, wąż wlewu albo odpowietrzenie. Wyciek pod ciśnieniem przy pracy pompy — na zasilanie i złącza szybkie.',
      ] },
      { heading: 'Zdjęty bak', bullets: [
        'Manualny test zdjętego baku: zatkaj wyloty, podaj 7–10 kPa (1–1,5 psi) przez odpowietrzenie i szukaj bąbelków roztworem mydlanym. Cieknący bak wymień — manual nie przewiduje łatania.',
        'Nie podawaj do baku ciśnienia z kompresora „na oko": bak i uszczelki pracują na ułamkach psi.',
      ] },
    ],
    answers: [
      { label: 'Cieknie bak lub pasy — plan naprawy', next: 'R3' },
      { label: 'Cieknie wlew lub przewody — plan', next: 'R4' },
      { label: 'Zapach bez wycieku — EVAP', next: 'B11' },
    ],
    sources: [`${GM99_2}, s. 6-1441 (kontrola szczelności) i 6-1484 (test baku 1–1,5 psi)`],
    toolNames: ['Gaśnica proszkowa klasy B'],
    links: [L_EVAP, L_KOROZJA],
  },
  B5: {
    id: 'B5', kind: 'check', title: 'Dobór modułu: nadwozie, rocznik i budowa zespołu',
    short: 'Moduł dobierasz po baku i nadwoziu, nie tylko po silniku.',
    graphic: 'bak-modul',
    sections: [
      { heading: 'Zasady doboru', bullets: [
        'Decydują: nadwozie i pojemność baku (pickup 98/128 l, Tahoe/Yukon 113 l, Suburban 166,6 l), rocznik, benzyna/diesel oraz wyposażenie EVAP (czujnik FTP w module od OBD-II). Potwierdź po VIN i RPO, porównaj złącze i liczbę wyjść przewodów ze starym modułem.',
        'W manualu 1999 moduł (modular fuel sender) serwisuje się jako komplet; osobno wymienia się tylko sitko, czujnik poziomu i czujnik ciśnienia baku FTP.',
      ] },
      { heading: 'NIEPEWNOŚĆ: rok przejścia na moduł jednoczęściowy', bullets: [
        'Forum gmt400.com jest sprzeczne: jedni piszą o module jednoczęściowym od 1996, inni od 1998+, a jeszcze inni o osobnej pompie w 1996–1997. Nie zamawiaj „samego wkładu" ani „kompletu" wyłącznie po roczniku — zdejmij moduł albo zweryfikuj budowę po VIN i zdjęciu zespołu.',
        'Przy okazji wymiany: nowe sitko, nowa uszczelka sendera, oględziny wnętrza baku. Zgięte ramię pływaka przy montażu = fałszywa wskazówka (forum).',
      ] },
    ],
    answers: [
      { label: 'Część dobrana — plan wymiany modułu', next: 'R2' },
      { label: 'Bezpieczeństwo paliwa — lista obowiązkowa', next: 'C1' },
      { label: 'Pojemności i warianty nadwozi', next: 'A6' },
    ],
    sources: [`${GM99_2}, s. 6-1549 (moduł i elementy wymienne)`, GM99_1, FORUM],
    partIds: ['modul-pompy', 'pompa-wklad', 'sitko', 'uszczelka-sendera'],
    links: [L_RPO, L_GDZIE, L_DIY_POMPA],
  },
  B6: {
    id: 'B6', kind: 'check', title: 'Dostęp: opuszczanie baku krokami', level: 'warsztat',
    short: 'Droga z manuala GM dla każdego nadwozia, także SUV i Suburbana.',
    graphic: 'dostep-bak-paka',
    sections: [
      { heading: 'Procedura z manuala (własnymi słowami)', steps: [
        'Odłącz ujemną klemę akumulatora. Odciąż ciśnienie paliwa i spuść paliwo pompką ręczną przez szyjkę wlewu do zatwierdzonego pojemnika — im mniej paliwa, tym lżejszy i bezpieczniejszy bak (forum podkreśla wagę paliwa).',
        'Unieś auto i zabezpiecz na kobyłkach. Odepnij wąż szyjki wlewu przy baku, zdejmij osłonę terenową, jeśli jest.',
        'Podeprzyj bak podporą, odkręć pasy i przekładki. Opuszczaj bak powoli z pomocnikiem; w połowie drogi odepnij przewody zasilania/powrotu/oparów i złącze elektryczne sendera. Wcześniej wyczyść okolice złączy, żeby brud nie wszedł do układu.',
        'Sender wyjmuj kluczem do pierścienia (J 39765 lub odpowiednik), starą uszczelkę wyrzuć. Przy montażu: nowa uszczelka, wycięcia pierścienia na występy baku, blokada obrócona zgodnie z ruchem wskazówek zegara.',
        'Pasy dokręć nowymi śrubami do 13 N·m, etapami i naprzemiennie — manual ostrzega, że nierówne dociągnięcie wygina dno baku i wskazówka pokazuje paliwo, gdy bak jest już pusty.',
      ] },
      { heading: 'Po montażu', bullets: [
        'Kontrola szczelności: zapłon ON 2 s, OFF 10 s, ponownie ON i oględziny złączy. Potem pomiar ciśnienia wg CSFI/TBI i sprawdzenie wskazówki.',
      ] },
    ],
    answers: [
      { label: 'Bezpieczeństwo paliwa — pełna lista', next: 'C1' },
      { label: 'Weryfikacja po montażu', next: 'C2' },
      { label: 'Plan wymiany modułu', next: 'R2' },
    ],
    sources: [`${GM99_2}, s. 6-1437–6-1448 (spuszczanie, bak Tahoe/Suburban/pickup, 13 N·m) i 6-1473–6-1474 (sender)`],
    partIds: ['uszczelka-sendera', 'pierscien-blokujacy', 'pasy-baku'],
    toolNames: ['Podpora / podnośnik do zbiornika', 'Klucz do pierścienia sendera (odpowiednik J 39765)', 'Ręczna pompka do spuszczania paliwa', 'Pojemnik zatwierdzony na benzynę', 'Gaśnica proszkowa klasy B'],
    links: [L_DIY_POMPA, L_CSFI],
  },
  B7: {
    id: 'B7', kind: 'check', title: 'Dostęp: podnoszenie paki (tylko pickup)', level: 'warsztat',
    short: 'Alternatywa forum: paka do tyłu lub uniesiona z przodu, bak zostaje na miejscu.',
    graphic: 'dostep-bak-paka',
    sections: [
      { heading: 'Na czym polega (praktyka forum)', bullets: [
        'Właściciele pickupów odkręcają pakę od ramy i odjeżdżają nią do tyłu albo unoszą jej przód na zawiasie tylnych śrub, blokując ją solidnie — dostęp do góry baku bez spuszczania paliwa. Trzeba odpiąć wlew przy pace, wiązkę lamp i masę.',
        'Zaletą jest praca od góry przy pełniejszym baku; wadą — skorodowane śruby paki, ciężar paki i ryzyko zsunięcia. Nigdy nie pracuj pod paką trzymaną tylko podnośnikiem.',
        'SUV, Suburban i Blazer tej drogi nie mają — tam opuszczasz bak wg manuala. Wycinanie otworu w podłodze paki forum też opisuje, ale to trwała ingerencja w nadwozie i zabezpieczenie antykorozyjne; nie polecamy jako pierwszej drogi.',
      ] },
    ],
    answers: [
      { label: 'Wolę drogę z manuala — opuszczanie baku', next: 'B6' },
      { label: 'Plan wymiany modułu', next: 'R2' },
      { label: 'Bezpieczeństwo paliwa — pełna lista', next: 'C1' },
    ],
    sources: [FORUM, `${GM99_2}, s. 6-1445–6-1451 (bak pickup — droga manuala)`],
    toolNames: ['Penetrant do zapieczonych śrub', 'Gaśnica proszkowa klasy B'],
    links: [L_DIY_POMPA, L_KOROZJA],
  },
  B8: {
    id: 'B8', kind: 'check', title: 'Czyszczenie baku i sitko wg manuala', level: 'warsztat',
    short: 'Gorąca woda, oględziny sitka i przepłukanie przewodów — procedura GM.',
    graphic: 'bak-modul',
    sections: [
      { heading: 'Procedura z manuala (własnymi słowami)', steps: [
        'Odłącz akumulator, odciąż ciśnienie, spuść paliwo, zdejmij bak i sender. Zanieczyszczone sitko wymień i obejrzyj wlot pompy — brud na wlocie oznacza wymianę pompy.',
        'Bak przepłucz gorącą wodą, wylej ją otworem sendera i kołysz bakiem, aż usuniesz całą wodę. Filtr w linii obejrzyj i wymień, jeśli zapchany.',
        'Przewody paliwowe przedmuchaj powietrzem przeciwnie do kierunku przepływu paliwa. Złóż na nowym sitku (bez składania i skręcania) i nowej uszczelce.',
        'Manualna próba po czyszczeniu: 23 l czystego paliwa do baku, pompa wymuszona skanerem przepompowuje ok. 2 l do kanistra przy odpiętym przewodzie z przodu auta, potem podłączenie i kontrola szczelności.',
      ] },
      { heading: 'Utylizacja', bullets: [
        'Zanieczyszczone paliwo i wodę po płukaniu oddaj do punktu zbiórki odpadów niebezpiecznych — nie wylewaj do kanalizacji ani na ziemię.',
      ] },
    ],
    answers: [
      { label: 'Plan wymiany modułu z czyszczeniem', next: 'R2' },
      { label: 'Eksploatacja: osady i poziom paliwa', next: 'C4' },
    ],
    sources: [`${GM99_2}, s. 6-1484 (Fuel System Cleaning)`],
    partIds: ['sitko', 'uszczelka-sendera'],
    toolNames: ['Gaśnica proszkowa klasy B', 'Pojemnik zatwierdzony na benzynę', 'Skaner OBD-II z danymi na żywo'],
    links: [L_CSFI, L_DIY_POMPA],
  },
  B9: {
    id: 'B9', kind: 'check', title: 'Przewody nylonowe i złącza szybkie', level: 'z narzędziami',
    short: 'Zasilanie 3/8 cala, powrót 5/16 cala. Uszkodzonego nylonu nie naprawiasz.',
    graphic: 'przewody-wlew',
    sections: [
      { heading: 'Zasady z manuala', bullets: [
        'Przewody nylonowe: nacięte, porysowane lub uszkodzone wymienia się na nowe — naprawa sekcji jest zabroniona. Ostro zagięty nylon załamuje się i dławi przepływ, a po kontakcie z paliwem sztywnieje.',
        'Złącza szybkie przy baku i filtrze mają o-ringi w gnieździe i zatrzaski; wersja z metalowym kołnierzem wymaga narzędzia zwalniającego (zestaw J 37088-A). Przed rozpięciem odciąż ciśnienie i wyczyść złącze.',
        'Przed połączeniem posmaruj męski koniec kilkoma kroplami czystego oleju silnikowego — o-ringi puchną w pracy i bez smarowania złącze może nie usiąść i cieknąć. Po zatrzaśnięciu pociągnij obie strony na próbę.',
        'Starsze zespoły TBI mają metalowe wyjścia z baku, które po latach korozji potrafią się ukręcić przy odkręcaniu (forum) — penetrant i cierpliwość, a przy planie wymiany modułu licz się z wymianą przewodów.',
      ] },
    ],
    answers: [
      { label: 'Plan: przewody i wlew', next: 'R4' },
      { label: 'Bezpieczeństwo i odciążenie ciśnienia', next: 'C1' },
    ],
    sources: [`${GM99_2}, s. 6-1429–6-1433 (złącza szybkie) i 6-1549–6-1550 (nylon, rozmiary)`, FORUM],
    partIds: ['przewody-nylon'],
    toolNames: ['Narzędzia do złączy szybkich przewodów paliwa', 'Penetrant do zapieczonych śrub'],
    links: [L_CSFI, L_TBI, L_GDZIE],
  },
  B10: {
    id: 'B10', kind: 'info', title: 'Dwa zbiorniki i pompa balansowa',
    short: 'Główny bak zasila silnik, pomocniczy przelewa pompa balansowa ok. 7 psi.',
    graphic: 'bak-modul',
    sections: [
      { heading: 'Jak działa układ dual tank (manual 1999)', bullets: [
        'Przedni bak jest główny i z niego pompa zasila wtrysk; tylny jest pomocniczy. Niskociśnieniowa pompa balansowa (ok. 32 kPa, czyli 7 psi) przelewa paliwo z pomocniczego do głównego, gdy poziom głównego spadnie ok. 25% poniżej pomocniczego, i wyłącza się po wyrównaniu lub opróżnieniu pomocniczego.',
        'Układ sterują sendery obu baków i moduł balansowy. Awaria któregokolwiek obwodu wskazówki wyłącza przelewanie — auto „kończy paliwo" przy pełnym pomocniczym baku.',
        'Kody P0461–P0463 mają osobne procedury dual-tank; rezystancja każdego sendera w pomiarze manuala to 30–260 Ω. Złącza pompy balansowej dokręca się do 30 N·m z kluczem kontrującym (manual).',
      ] },
    ],
    values: [
      { label: 'Pompa balansowa', value: 'ok. 32 kPa (7 psi), start przy różnicy poziomów ok. 25%', source: `${GM99_2}, s. 6-1548` },
      { label: 'Złącza pompy balansowej', value: '30 N·m (22 lb ft)', source: `${GM99_2}, s. 6-1475–6-1476` },
    ],
    answers: [
      { label: 'Wskazówka i kody P0461–P0463', next: 'A1' },
      { label: 'Pojemności chassis-cab', next: 'A6' },
    ],
    sources: [`${GM99_2}, s. 6-1475–6-1476, 6-1548 i 6-1227–6-1238 (dual tanks)`],
    links: [L_P0461, L_P0462, L_P0463, L_RPO],
  },
  B11: {
    id: 'B11', kind: 'check', title: 'Szyjka wlewu, korek i odpowietrzenie', level: 'każdy',
    short: 'Odbijanie pistoletu i zapach po tankowaniu to często wlew albo EVAP.',
    graphic: 'przewody-wlew',
    sections: [
      { heading: 'Budowa i objawy', bullets: [
        'Szyjka wlewu wersji benzynowych ma zwężkę i deflektor przeciw tankowaniu paliwa ołowiowego — pistolet trzeba wsunąć do końca, inaczej paliwo odbija i chlapie. Korek ma ogranicznik momentu: dokręcasz do kliknięcia.',
        'Skorodowana szyjka, sparciały wąż wlewu i luźne opaski dają zapach i wycieki przy pełnym baku oraz brud wpadający do zbiornika. Obejrzyj wlew od klapki do baku, także pod nadkolem.',
        'Odbijanie pistoletu przy sprawnym wlewie i kody P0446 kieruj na odpowietrzenie EVAP (vent, kanister) — przewodnik EVAP. Nie „lecz" odbijania wierceniem korka ani usuwaniem zwężki.',
      ] },
    ],
    answers: [
      { label: 'Plan: wlew i przewody', next: 'R4' },
      { label: 'EVAP: vent, kanister, P0446', next: 'A3' },
    ],
    sources: [`${GM99_2}, s. 6-1548–6-1549 (szyjka i korek)`],
    partIds: ['szyjka-wlewu', 'waz-wlewu'],
    links: [L_EVAP, L_GDZIE],
  },
  C1: {
    id: 'C1', kind: 'info', title: 'Bezpieczeństwo paliwa — lista obowiązkowa',
    short: 'Akumulator, iskry, gaśnica klasy B, ciśnienie w układzie, pojemnik.',
    graphic: 'przewody-wlew',
    sections: [
      { heading: 'Z manuala GM (własnymi słowami)', bullets: [
        'Odłącz ujemną klemę akumulatora przed pracą przy układzie paliwowym — chroni to przed przypadkowym uruchomieniem pompy i iskrami.',
        'Benzyna i jej opary są skrajnie łatwopalne: żadnych iskier, otwartego ognia, szlifowania i spawania w pobliżu; gaśnica proszkowa klasy B w zasięgu ręki. Paliwa nie spuszczaj ani nie przechowuj w otwartym pojemniku.',
        'Układ trzyma ciśnienie po wyłączeniu silnika. Odciąż je procedurą manuala: poluzuj korek wlewu (ciśnienie oparów w baku), podłącz manometr z zaworem spustowym do portu testowego, wąż spustowy do zatwierdzonego pojemnika, otwórz zawór. Złącza owijaj szmatką przy rozpinaniu — resztka paliwa i tak wypłynie.',
        'Paliwo spuszczaj pompką ręczną przez szyjkę wlewu. Bak opuszczaj na podporze z pomocnikiem, auto na kobyłkach, nigdy tylko na podnośniku.',
      ] },
    ],
    answers: [
      { label: 'Opuszczanie baku krokami', next: 'B6' },
      { label: 'Plan wymiany modułu', next: 'R2' },
    ],
    sources: [`${GM99_2}, s. 6-1428 (odciążenie ciśnienia), 6-1437 (spuszczanie) i 6-1473 (sender)`],
    toolNames: ['Gaśnica proszkowa klasy B', 'Pojemnik zatwierdzony na benzynę', 'Manometr ciśnienia paliwa z zaworem spustowym', 'Ręczna pompka do spuszczania paliwa'],
    links: [L_DIY_POMPA, L_CSFI],
  },
  C2: {
    id: 'C2', kind: 'check', title: 'Weryfikacja po montażu', level: 'każdy',
    short: 'Szczelność, ciśnienie, wskazówka i jazda próbna — w tej kolejności.',
    graphic: 'bak-modul',
    sections: [
      { heading: 'Kontrola z manuala i praktyki', steps: [
        'Zapłon ON 2 s, OFF 10 s, ponownie ON — obejrzyj każde rozpinane złącze, uszczelkę sendera i wąż wlewu. Zapach lub mokry ślad = stop i poprawka.',
        'Pomiar ciśnienia paliwa wg silnika (CSFI/TBI) oraz nasłuch dobijania pompy. Sprawdź wskazówkę: dolej znaną ilość paliwa i porównaj wskazanie; po czyszczeniu masy/sendera skasuj kody i obserwuj, czy P0461–P0463 wracają.',
        'Jazda próbna z obserwacją szarpania na niskim poziomie i zapachu po postoju. Po pierwszym tankowaniu obejrzyj okolice baku jeszcze raz.',
      ] },
    ],
    answers: [
      { label: 'Wszystko szczelne — eksploatacja', next: 'C4' },
      { label: 'Dalej wyciek — lokalizacja', next: 'B4' },
      { label: 'Dalej kody poziomu — pomiar sendera', next: 'B1' },
    ],
    sources: [`${GM99_2}, s. 6-1441 i 6-1474 (kontrola szczelności)`],
    toolNames: ['Manometr ciśnienia paliwa z zaworem spustowym', 'Skaner OBD-II z danymi na żywo'],
    links: [L_CSFI, L_TBI, L_DIAG],
  },
  C3: {
    id: 'C3', kind: 'info', title: 'Pompa pracuje, ale ciśnienie złe — CSFI/TBI',
    short: 'Strona baku sprawdzona: dalej ciśnienie, regulator, filtr i wtryski.',
    graphic: 'przewody-wlew',
    sections: [
      { heading: 'Granica przewodników', bullets: [
        'Ten przewodnik kończy się na baku: zasilanie, masa, moduł, sitko, przewody do filtra. Pomiar ciśnienia na porcie testowym, trzymanie ciśnienia, regulator, poppety i kody mieszanki prowadzi przewodnik paliwo CSFI (Vortec 1996–2000).',
        'Dla TBI 1988–1995 ciśnienie jest wielokrotnie niższe niż CSFI i diagnozuje się je osobno — przewodnik TBI. Nie przenoś norm CSFI na TBI ani odwrotnie.',
        'Wróć tu, gdy diagnoza CSFI/TBI wskaże moduł, sitko, brud w baku albo przewody przy zbiorniku.',
      ] },
    ],
    answers: [
      { label: 'Wróć do planu wymiany modułu', next: 'R2' },
      { label: 'Brud w baku i czyszczenie', next: 'B8' },
    ],
    sources: [`${GM99_2}, s. 6-1548–6-1550 (opis układu zasilania)`],
    links: [L_CSFI, L_TBI, L_DIAG],
  },
  C4: {
    id: 'C4', kind: 'info', title: 'Eksploatacja: poziom paliwa, osady, zima w Polsce',
    short: 'Sitko i pompa lubią czysty bak; sól i wilgoć atakują pasy i złącza.',
    graphic: 'bak-modul',
    sections: [
      { heading: 'Praktyka bez mitów', bullets: [
        'Sitko oddziela wodę i filtruje osad, ale zapchane sitko oznacza brudny bak — nie „przepali się samo". Po podejrzanym paliwie wymień filtr w linii i obejrzyj, co w nim zostało.',
        'Właściciele z forum radzą po wymianie pompy nie jeździć stale na rezerwie; traktuj to jako praktykę warsztatową, nie normę GM. Pewne jest to, że niski poziom odsłania osad i wodę z dna baku.',
        'W polskim klimacie oglądaj co rok pasy baku, osłonę, złącze modułu i masę na ramie — korozja tam kończy się wyciekiem albo martwą pompą. Zabezpieczaj po czyszczeniu, nie zalewaj złączy przypadkowymi smarami.',
      ] },
    ],
    answers: [
      { label: 'Czyszczenie baku wg manuala', next: 'B8' },
      { label: 'Mity o baku i pompie', next: 'F1' },
      { label: 'Polska: części i utylizacja paliwa', next: 'F2' },
    ],
    sources: [`${GM99_2}, s. 6-1549 (sitko)`, FORUM],
    links: [L_KOROZJA, L_GDZIE],
  },
  C5: {
    id: 'C5', kind: 'info', title: 'Diesel 6.5 — sender bez pompy wysokiego ciśnienia',
    short: 'W baku diesla nie ma pompy CSFI; zasilanie robi lift pump poza bakiem.',
    graphic: 'bak-modul',
    sections: [
      { heading: 'Różnica zasadnicza', bullets: [
        'Suburban diesel ma bak 159 l (manual 1999), a układ 6.5 zasila pompa wstępna (lift pump) poza zbiornikiem, sterowana m.in. przez czujnik ciśnienia oleju. Sender w baku odpowiada głównie za poziom paliwa.',
        'Objawy braku paliwa w dieslu diagnozuj w przewodniku diesel 6.5 (lift pump, OPS, PMD), a ten przewodnik stosuj do baku, pasów, wlewu, wskazówki i czyszczenia zbiornika.',
        'Nie wkładaj modułu benzynowego do diesla ani odwrotnie — dobór zawsze po VIN i rodzaju paliwa.',
      ] },
    ],
    answers: [
      { label: 'Pojemności i warianty', next: 'A6' },
      { label: 'Wskazówka i kody poziomu', next: 'A1' },
    ],
    sources: [GM99_1],
    links: [L_DIESEL, L_RPO, L_GDZIE],
  },
  R1: {
    id: 'R1', kind: 'solution', title: 'Plan: wskazówka paliwa i sender', level: 'z narzędziami',
    short: 'Od pomiaru 5 V do wymiany czujnika poziomu — bez zgadywania.',
    graphic: 'sender-obwod', codes: ['P0461', 'P0462', 'P0463'],
    sections: [
      { heading: 'Plan', steps: [
        'Odczytaj kody i freeze frame; P0462/P0463 diagnozuj przed P0461. Sprawdź napięcie czujnika skanerem i wykonaj test zworki z manuala (5 V po odpięciu, 0 V po zwarciu sygnału do masy).',
        'Wyczyść masę sendera na ramie i złącze modułu; poruszaj wiązką przy podłączonym mierniku, szukając przerywania.',
        'Wiązka sprawna, a poziom stoi lub skacze: opuść bak (albo unieś pakę w pickupie), sprawdź pływak i ustawienie zespołu, wymień czujnik poziomu lub cały moduł na nowej uszczelce i sitku.',
        'Po montażu: kontrola szczelności, dolanie znanej ilości paliwa, kasowanie kodów i obserwacja powrotu P0461–P0463.',
      ] },
    ],
    partIds: ['czujnik-poziomu', 'modul-pompy', 'uszczelka-sendera', 'złącze-pompy'],
    toolNames: ['Skaner OBD-II z danymi na żywo', 'Multimetr', 'Klucz do pierścienia sendera (odpowiednik J 39765)'],
    answers: [{ label: 'Weryfikacja po montażu', next: 'C2' }],
    sources: [`${GM99_2}, s. 6-1224–6-1238 i 6-1465–6-1474`],
    links: [L_P0461, L_P0462, L_P0463, L_ELEK, L_DIY_POMPA],
  },
  R2: {
    id: 'R2', kind: 'solution', title: 'Plan: wymiana pompy / modułu', level: 'warsztat',
    short: 'Diagnoza, dobór po VIN, dostęp, nowa uszczelka i sitko, weryfikacja.',
    graphic: 'dostep-bak-paka',
    sections: [
      { heading: 'Plan', steps: [
        'Potwierdź: zasilanie i masa pod obciążeniem poprawne, ciśnienie złe wg CSFI/TBI albo pompa milczy mimo zasilania.',
        'Dobierz moduł po nadwoziu, pojemności baku, roczniku i paliwie; pamiętaj o NIEPEWNOŚCI roku modułu jednoczęściowego — zweryfikuj budowę zespołu.',
        'Bezpieczeństwo: akumulator odłączony, ciśnienie odciążone, paliwo spuszczone do zatwierdzonego pojemnika, gaśnica klasy B pod ręką.',
        'Dostęp: opuszczenie baku wg manuala albo uniesienie paki w pickupie. Obejrzyj wnętrze baku; brud oznacza czyszczenie, brud na wlocie pompy — wymianę pompy.',
        'Montaż: nowe sitko bez skręcania, nowa uszczelka, pierścień na występach baku, nie gnij ramienia pływaka, pasy nowymi śrubami do 13 N·m naprzemiennie.',
        'Weryfikacja: kontrola szczelności ON 2 s / OFF 10 s / ON, ciśnienie, wskazówka, jazda próbna.',
      ] },
    ],
    partIds: ['modul-pompy', 'pompa-wklad', 'sitko', 'uszczelka-sendera', 'pasy-baku'],
    toolNames: ['Gaśnica proszkowa klasy B', 'Podpora / podnośnik do zbiornika', 'Manometr ciśnienia paliwa z zaworem spustowym'],
    answers: [
      { label: 'Weryfikacja po montażu', next: 'C2' },
      { label: 'Bezpieczeństwo paliwa — lista', next: 'C1' },
    ],
    sources: [`${GM99_2}, s. 6-1428, 6-1437–6-1474 i 6-1549`, FORUM],
    links: [L_DIY_POMPA, L_CSFI, L_TBI, L_GDZIE],
  },
  R3: {
    id: 'R3', kind: 'solution', title: 'Plan: bak, pasy i uszczelka sendera', level: 'warsztat',
    short: 'Cieknący bak wymieniasz, pasy i śruby odnawiasz, moment 13 N·m.',
    graphic: 'bak-modul',
    sections: [
      { heading: 'Plan', steps: [
        'Zlokalizuj wyciek (kontrola szczelności, karton, oględziny pod pasami). Zdjęty bak przetestuj 7–10 kPa przez odpowietrzenie z roztworem mydlanym.',
        'Cieknący lub głęboko skorodowany bak wymień na zgodny z nadwoziem i pojemnością; przy okazji nowe sitko, uszczelka sendera i oględziny modułu.',
        'Pasy skorodowane wymień, przekładki izolujące załóż na miejsce, śruby mocujące zawsze nowe, dokręcanie etapami naprzemiennie do 13 N·m — inaczej dno baku się wygina i wskazówka kłamie przy pustym baku.',
        'Po montażu kontrola szczelności i ponowne oględziny po pierwszym tankowaniu do pełna.',
      ] },
    ],
    partIds: ['zbiornik', 'pasy-baku', 'uszczelka-sendera', 'pierscien-blokujacy'],
    toolNames: ['Podpora / podnośnik do zbiornika', 'Gaśnica proszkowa klasy B', 'Penetrant do zapieczonych śrub'],
    answers: [{ label: 'Weryfikacja po montażu', next: 'C2' }],
    sources: [`${GM99_2}, s. 6-1440–6-1448 i 6-1484`, GM99_1],
    links: [L_KOROZJA, L_GDZIE, L_DIY_POMPA],
  },
  R4: {
    id: 'R4', kind: 'solution', title: 'Plan: szyjka wlewu i przewody paliwowe', level: 'z narzędziami',
    short: 'Wąż wlewu, opaski, nylon i złącza szybkie — bez łatania nylonu.',
    graphic: 'przewody-wlew',
    sections: [
      { heading: 'Plan', steps: [
        'Odłącz akumulator i odciąż ciśnienie. Obejrzyj szyjkę, wąż wlewu i opaski od klapki do baku; sparciały wąż i skorodowaną szyjkę wymień w komplecie.',
        'Przewody nylonowe uszkodzone wymień na nowe (zasilanie 3/8 cala, powrót 5/16 cala), bez ostrych zagięć. Złącza szybkie rozpinaj narzędziem, końce smaruj czystym olejem silnikowym, po zatrzaśnięciu próbuj pociągnąć.',
        'Starsze metalowe wyjścia sendera traktuj penetrantem i bez siły — ukręcona rurka oznacza wymianę zespołu lub przewodów.',
        'Kontrola szczelności ON 2 s / OFF 10 s / ON oraz po tankowaniu do pełna; odbijanie pistoletu po naprawie wlewu kieruj na EVAP.',
      ] },
    ],
    partIds: ['szyjka-wlewu', 'waz-wlewu', 'przewody-nylon'],
    toolNames: ['Narzędzia do złączy szybkich przewodów paliwa', 'Gaśnica proszkowa klasy B'],
    answers: [
      { label: 'Weryfikacja po montażu', next: 'C2' },
      { label: 'Bezpieczeństwo i odciążenie ciśnienia', next: 'C1' },
    ],
    sources: [`${GM99_2}, s. 6-1429–6-1433 i 6-1548–6-1550`, FORUM],
    links: [L_EVAP, L_GDZIE, L_CSFI],
  },
  F1: {
    id: 'F1', kind: 'info', title: 'Mity o baku i pompie',
    short: 'Otwór w pace, „uniwersalna pompa", wskazówka jako dowód i łatanie baku.',
    graphic: 'dostep-bak-paka',
    sections: [
      { heading: 'Mity i fakty', bullets: [
        'Mit: „wskazówka na FULL znaczy zwarcie, na EMPTY przerwa". Fakt: manual ostrzega, że licznik może domyślnie pokazywać EMPTY albo FULL — diagnozuj napięcie sygnału, nie wskazówkę.',
        'Mit: „każda pompa 12 V podejdzie". Fakt: moduł dobiera się po baku, nadwoziu, roczniku i EVAP; budowa zespołu zmieniała się w latach 90., a forum sprzecza się o rok przejścia — NIEPEWNOŚĆ rozwiązuje VIN i oględziny.',
        'Mit: „bak załatasz masą uszczelniającą". Fakt: manualny test 1–1,5 psi kończy się wymianą cieknącego baku.',
        'Mit: „otwór w pace to standardowa procedura". Fakt: to pomysł właścicieli z forum, nie procedura GM; manual każe opuszczać bak, a paka uniesiona jest alternatywą tylko dla pickupa.',
      ] },
    ],
    answers: [
      { label: 'Dobór modułu bez zgadywania', next: 'B5' },
      { label: 'Eksploatacja i osady', next: 'C4' },
    ],
    sources: [`${GM99_2}, s. 6-1225 i 6-1484`, FORUM],
    links: [L_GDZIE, L_DIY_POMPA],
  },
  F2: {
    id: 'F2', kind: 'info', title: 'Polska: części, sól i utylizacja paliwa',
    short: 'Moduł dobieraj po VIN, licz się z korozją pasów, paliwo oddaj do zbiórki.',
    graphic: 'bak-modul',
    sections: [
      { heading: 'Realia PL', bullets: [
        'Części do baku zamawiaj po VIN/RPO i pojemności zbiornika, nie po samym „Suburban 5.7" — moduły różnią się nadwoziem i rocznikiem. Linki przy częściach prowadzą do wyszukiwania na Amazon.de (tag afiliacyjny tylko po ustawieniu go dla rynku DE); konkretnych ofert i cen tu nie pokazujemy, bo ich nie zweryfikowaliśmy.',
        'Sól drogowa zjada pasy baku, osłonę, śruby paki i masę na ramie. Przy wymianie pompy zaplanuj penetrant, nowe śruby pasów i czas na urwane mocowania.',
        'Stare paliwo, wodę po płukaniu baku i zanieczyszczone filtry oddaj do punktu selektywnej zbiórki odpadów niebezpiecznych. Nie wylewaj benzyny do kanalizacji ani na grunt.',
        'Auto z LPG: prace przy baku benzynowym nie zwalniają z ostrożności przy instalacji gazowej — przy wątpliwościach zleć demontaż baku warsztatowi z uprawnieniami LPG.',
      ] },
    ],
    answers: [
      { label: 'Bezpieczeństwo paliwa — lista obowiązkowa', next: 'C1' },
      { label: 'Plan wymiany modułu', next: 'R2' },
    ],
    sources: [FORUM, `${GM99_2}, s. 6-1437–6-1448`],
    links: [L_GDZIE, L_KOROZJA, { href: '/dla-wlasciciela/lpg', label: 'Poradnik: LPG w GMT400' }],
  },
};
