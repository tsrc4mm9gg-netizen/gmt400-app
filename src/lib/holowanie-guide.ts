import type { GuideGraphic, GuideNode, GuidePart, GuideTool, GuideValue } from './guide-tree';

/**
 * Przewodnik: holowanie i tylny most 14-bolt GMT400 — drzewko decyzyjne.
 * Zakres: ile wolno holować (masy, GCWR, RPO VR4/Z82/KC4/KNP), hak
 * i elektryka przyczepy (wiązka USA kontra 7/13-pin PL, hamulec najazdowy
 * kontra elektryczny USA), przygotowanie auta (chłodzenie, skrzynia,
 * hamulce, opony, przełożenie), 14-bolt semi-float 9,5" kontra full-float
 * 10,5" i swap z 10-bolt, polskie przepisy ogólnie (informacje ogólne,
 * nie porada prawna).
 * Granica: diagnostyka mostu i blokady G80 jest w /poradniki/tylny-most —
 * tu holowanie i swap, z linkami zamiast dublowania.
 * Fakty: manuale GM otwarte w sesji 25.12.2026 (1999 C/K SM tom 1:
 * etykieta certyfikacji/GCWR s. 0-1, lista RPO, opis mostów s. 4-163/4-164,
 * hamulce JB/JD s. 5-5; tom 4: wiązka przyczepy s. 8-455/8-456, hak
 * s. 8-1446/8-1447), kopia instrukcji obsługi Suburban/Tahoe 1999 otwarta
 * w sesji (limity wg silnika i przełożenia, nacisk na hak — kopia osoby
 * trzeciej, potwierdź we własnej instrukcji), forum gmt400.com streszczone
 * własnymi słowami, źródła o przepisach PL i gniazdach 7/13-pin otwarte
 * w sesji. Części: wyłącznie wyszukiwanie Amazon przez centralny helper affiliate (tag tylko dla rynku, dla którego go ustawiono),
 * bez ASIN i bez cen.
 */

export const HOLOWANIE_GRAPHICS: Record<string, GuideGraphic> = {
  'zestaw-masy': {
    id: 'zestaw-masy', src: '/holowanie-illustrations/zestaw-masy.svg',
    alt: 'Schemat blueprint zestawu GMT400 z przyczepą z boku: hak, nacisk pionowy na hak, osie auta i przyczepy, strzałki mas GVWR i GCWR',
    plate: 'Plansza 1', view: 'Zestaw: masy i nacisk na hak',
    caption: 'Schemat poglądowy (ilustracja techniczna, nie zdjęcie). Limit holowania to nie jedna liczba: decyduje najniższa z mas — DMC auta, nacisk na oś tylną, GCWR zestawu, limit haka i wpis O.1/O.2 w dowodzie.',
    legend: ['Nacisk na hak wlicza się w masę auta (GVW) i obciążenie osi tylnej', 'GCWR = maks. masa załadowanego auta z załogą + załadowanej przyczepy', 'Za lekki przód przyczepy = bujanie zestawu; za ciężki = przeciążony tył auta', 'W Polsce wiąże dowód rejestracyjny (O.1/O.2), nie amerykańska tabela'],
  },
  'hak-wiazka': {
    id: 'hak-wiazka', src: '/holowanie-illustrations/hak-wiazka.svg',
    alt: 'Schemat blueprint tylnej ramy GMT400: platforma haka przykręcona do podłużnic, wiązka przyczepy wzdłuż ramy, gniazdo przy zderzaku i linka zabezpieczająca',
    plate: 'Plansza 2', view: 'Hak VR4 i wiązka przyczepy',
    caption: 'Schemat poglądowy (ilustracja techniczna, nie zdjęcie). Fabryczna platforma haka (RPO VR4) przykręca się do podłużnic ramy; manual 1999 podaje moment śrub haka do ramy 100 N·m. Wiązka USA kończy się wolnymi przewodami — gniazdo dobierasz pod Europę.',
    legend: ['Platforma haka do podłużnic, nie do zderzaka', 'Śruby haka do ramy: 100 N·m (74 lb ft) wg manuala 1999', 'Wiązka USA: 8 przewodów, w tym niebieski hamulca elektrycznego', 'W PL: gniazdo 7-pin (światła) albo 13-pin (światła + zasilanie)'],
  },
  'mosty-14bolt': {
    id: 'mosty-14bolt', src: '/holowanie-illustrations/mosty-14bolt.svg',
    alt: 'Schemat blueprint trzech pokryw tylnych mostów GMT400: okrągła 10-bolt, kanciasta 14-bolt semi-float i 14-bolt full-float z kołnierzem piasty na końcu półosi',
    plate: 'Plansza 3', view: 'Rozpoznanie: 10-bolt, 14-bolt SF, 14-bolt FF',
    caption: 'Schemat poglądowy (ilustracja techniczna, nie zdjęcie). Licz śruby pokrywy i patrz na koniec półosi: kołnierz piasty przykręcany śrubami oznacza full-float 10,5 cala, jego brak przy 14 śrubach — semi-float 9,5 cala.',
    legend: ['10-bolt: koło talerzowe 8,5/8,625 cala, semi-float, C-clip', '14-bolt SF: 9,5 cala, semi-float, C-clip, bywa 6- albo 8-śrubowy', '14-bolt FF: 10,5 cala, full-float, kołnierz piasty, 8 śrub koła', 'Dana 80 11 cali: tylko 3500HD, full-float'],
  },
  'swap-14bolt': {
    id: 'swap-14bolt', src: '/holowanie-illustrations/swap-14bolt.svg',
    alt: 'Schemat blueprint kompletnego mostu 14-bolt semi-float pod autem: resory piórowe, U-bolty, bębny hamulcowe, wał napędowy z krzyżakiem konwersyjnym i linki hamulca postojowego',
    plate: 'Plansza 4', view: 'Swap 10-bolt → 14-bolt SF',
    caption: 'Schemat poglądowy (ilustracja techniczna, nie zdjęcie). 6-śrubowy 14-bolt SF z 2500 zachowuje koła 6-śrubowe; porównaj przełożenie z przodem, szerokość, bębny, linki postojowego, jarzmo wału i U-bolty pod grubszą rurę mostu.',
    legend: ['Przełożenie dawcy = przełożenie przodu (4x4), inaczej nie załączaj 4WD', 'Grubsza rura mostu: U-bolty i płyty dawcy, nie ze starego 10-bolt', 'Jarzmo wału bywa inne: krzyżak konwersyjny albo wymiana jarzma', 'Swap wzmacnia mechanikę, nie podnosi DMC ani wpisu O.1'],
  },
};

export const HOLOWANIE_PARTS: GuidePart[] = [
  { id: 'hak-platforma', name: 'Platforma haka / belka hakowa GMT400 (receiver)', number: 'trailer hitch receiver GMT400 1500 2500', fitment: 'wg nadwozia (pickup/Suburban/Tahoe) i rocznika; fabryczna to RPO VR4', search: 'trailer hitch receiver 1997 Chevy Silverado Suburban GMT400', note: 'W Polsce hak i tak wymaga wpisu do dowodu po badaniu; amerykański receiver z kulą 2 cale to nie europejski hak z homologacją — patrz C3.' },
  { id: 'gniazdo-13pin', name: 'Gniazdo przyczepy 13-pin (ISO 11446) z wiązką', number: '13 pin trailer socket ISO 11446', fitment: 'kemping: światła + cofanie + stałe i załączane zasilanie', search: '13 pin trailer socket wiring kit ISO 11446', note: 'Adapter 7→13 daje tylko światła; zasilania lodówki/akumulatora nie wyczaruje.' },
  { id: 'gniazdo-7pin', name: 'Gniazdo przyczepy 7-pin (ISO 1724)', number: '7 pin trailer socket ISO 1724', fitment: 'lekka przyczepa towarowa: same światła', search: '7 pin trailer socket ISO 1724 wiring', note: 'Bez światła cofania i zasilania; do kempingu zwykle za mało.' },
  { id: 'chlodnica-skrzyni', name: 'Dodatkowa chłodnica oleju skrzyni (auxiliary ATF cooler)', number: 'transmission oil cooler auxiliary', fitment: '4L60-E/4L80-E; fabryczne HD cooling to RPO KNP', search: 'auxiliary transmission oil cooler 4L60E truck', note: 'Dobór i montaż opisuje też przewodnik przewodów chłodnicy oleju; nie myl z KC4 (chłodzenie oleju silnika).' },
  { id: 'wentylator-chlodnicy', name: 'Sprzęgło wiskotyczne wentylatora (fan clutch)', number: 'fan clutch GMT400 5.7', fitment: 'wg silnika i rocznika; słabe sprzęgło = grzanie pod obciążeniem', search: 'fan clutch 1997 Silverado 5.7 Vortec severe duty', note: 'Objawy i testy: przewodnik chłodzenia.' },
  { id: 'uszczelka-14sf', name: 'Uszczelka pokrywy mostu 14-bolt SF 9,5 cala', number: 'uszczelka 9,5 cala 14-bolt', fitment: 'semi-float; FF 10,5 ma inną pokrywę', search: 'GM 14 bolt 9.5 semi float differential cover gasket', note: 'Przy swapie od razu olej i uszczelniacze półosi — most jest na ziemi.' },
  { id: 'uszczelniacze-polosi', name: 'Uszczelniacze półosi 14-bolt SF', number: 'axle shaft seal 14 bolt 9.5', fitment: 'dobieraj po moście dawcy, nie po aucie', search: 'GM 9.5 14 bolt semi float axle seal', note: 'Forum: wymień przy swapie, nawet gdy wyglądają dobrze; cieknący uszczelniacz zalewa bęben olejem.' },
  { id: 'cylinderki-hamulcowe', name: 'Cylinderki hamulcowe tylnych bębnów dawcy', number: 'wheel cylinder 14 bolt drum', fitment: 'średnica wg bębnów dawcy (JB6/JB7/JD6/JD7)', search: 'rear wheel cylinder Chevy 2500 drum brake GMT400', note: 'Wymiana przy swapie to rada forum; odpowietrzanie: przewodnik hamulców.' },
  { id: 'krzyzak-konwersyjny', name: 'Krzyżak konwersyjny wału (conversion u-joint)', number: 'conversion u-joint 1310 1350', fitment: 'gdy jarzmo 14-bolt ma inny rozmiar niż wał 10-bolt — zmierz, nie zgaduj', search: 'conversion u joint 1310 to 1350 GM truck', note: 'Rozmiary krzyżaków zweryfikuj pomiarem czopów; numeru z głowy nie podajemy.' },
  { id: 'ubolty-14bolt', name: 'U-bolty i płyty pod most 14-bolt', number: 'u-bolt kit 14 bolt axle', fitment: 'grubsza rura mostu niż 10-bolt; bierz z dawcą albo nowe na wymiar', search: 'leaf spring u bolt kit GM 14 bolt axle', note: 'Stare U-bolty z 10-bolt zwykle nie obejmą rury 14-bolt.' },
  { id: 'olej-mostu', name: 'Olej przekładniowy do mostu (wg manuala rocznika)', number: 'gear oil 80W-90 GL-5', fitment: 'lepkość i dodatki wg manuala i typu blokady G80', search: '80W-90 GL-5 gear oil differential', note: 'Forum przy swapie SF podaje ok. 2,25 kwarty 80W90 — to doświadczenie, nie specyfikacja; potwierdź w manualu.' },
  { id: 'lusterka-holownicze', name: 'Lusterka dodatkowe do holowania (clip-on towing mirrors)', number: 'towing mirrors clip on', fitment: 'szeroka przyczepa kempingowa zasłania widok w fabrycznych', search: 'clip on towing mirrors truck caravan', note: 'Widoczność boków przyczepy to wymóg praktyczny i prawny — sprawdź przed wyjazdem.' },
];

export const HOLOWANIE_TOOLS: GuideTool[] = [
  { name: 'Waga nacisku na hak (tongue weight scale)', search: 'trailer tongue weight scale', note: 'Nacisk mierzysz, nie zgadujesz; łazienkowa waga pod podporą to prowizorka tylko do lekkich przyczep.' },
  { name: 'Klucz dynamometryczny 40–200 N·m', search: 'torque wrench 40-200 Nm 1/2', note: 'Śruby haka do ramy 100 N·m wg manuala; nakrętki kół momentem z manuala rocznika.' },
  { name: 'Multimetr + próbnik 12 V', search: 'multimeter automotive 12V test light', note: 'Sprawdzenie każdego pinu gniazda pod obciążeniem, nie tylko „jest napięcie”.' },
  { name: 'Tester gniazda przyczepy 7/13-pin', search: 'trailer socket tester 13 pin 7 pin', note: 'Szybki test świateł przed wyjazdem; nie zastąpi pomiaru masy.' },
  { name: 'Podnośnik i podstawki warsztatowe', search: 'axle stands jack stands 3 ton', note: 'Swap mostu: podpory pod ramę, kliny pod koła, pomocnik — 14-bolt jest ciężki.' },
  { name: 'Suwmiarka', search: 'digital caliper 150mm', note: 'Pomiar czopów krzyżaka, rury mostu i bębnów przed zakupem części dawcy.' },
  { name: 'Manometr do opon', search: 'tire pressure gauge truck', note: 'Ciśnienie pod obciążenie z tabliczki auta, nie „na oko”.' },
  { name: 'Skaner OBD / odczyt temperatury skrzyni', search: 'OBD2 scanner transmission temperature GM', note: 'Temperatura ATF przy holowaniu mówi więcej niż wskaźnik płynu; dobór skanera: osobny przewodnik.' },
  { name: 'Kliny pod koła + pasy zabezpieczające', search: 'wheel chocks trailer', note: 'Przyczepa na pochyłości i praca przy moście bez klinów to proszenie się o wypadek.' },
  { name: 'Spawarka MIG (tylko mocowania, nie hak)', search: 'MIG welder 230V gas', note: 'Haka nie spawasz sam „na oko” — element bezpieczeństwa z homologacją; spawanie zostaw mocowaniom niekrytycznym.' },
];

export const HOLOWANIE_VALUES: GuideValue[] = [
  { label: 'GCWR (masa zestawu)', value: 'maks. masa załadowanego auta z kierowcą i pasażerami + załadowanej przyczepy; wartość dla konkretnego auta, nie uniwersalna', source: 'GM 1999 C/K Service Manual tom 1, etykieta certyfikacji s. 0-1 (otwarte w sesji 25.12.2026)' },
  { label: 'RPO pakietu holowniczego', value: 'VR4 = platforma haka weight-distributing; Z82 = heavy-duty trailer provisions; KC4 = chłodzenie oleju silnika; KNP = heavy-duty chłodzenie skrzyni', source: 'GM 1999 C/K SM tom 1, lista RPO (otwarte w sesji); KC4 to olej silnika, nie skrzyni' },
  { label: 'Limity przykładowe 1999 (kopia instrukcji obsługi)', value: 'K1500 Suburban 5.7: 3.42 → 5000 lb (2268 kg), 3.73 → 6000 lb (2722 kg); K2500 Suburban 7.4/4.10 → 10 000 lb (4536 kg) — NIEPEWNOŚĆ: kopia osoby trzeciej', source: 'Kopia instrukcji obsługi Suburban/Tahoe 1999 otwarta w sesji 25.12.2026; potwierdź we własnej instrukcji i dowodzie (O.1/O.2)' },
  { label: 'Chłodnica oleju silnika a limit', value: 'powyżej 2000 lb (908 kg) przyczepy instrukcja wymaga chłodnicy oleju silnika w C/K-1500 i C/K-2500 — NIEPEWNOŚĆ: kopia', source: 'Kopia instrukcji obsługi 1999 otwarta w sesji; sprawdź RPO KC4 na tabliczce SPID' },
  { label: 'Nacisk na hak (tongue weight)', value: 'hak weight-carrying ok. 10% masy załadowanej przyczepy, weight-distributing ok. 12% wg kopii instrukcji; wlicza się w GVW auta', source: 'Kopia instrukcji obsługi 1999 otwarta w sesji; w PL dodatkowo limit z tabliczki haka i dowodu' },
  { label: 'Hamulce przyczepy wg instrukcji USA', value: 'przyczepa powyżej 1000 lb (450 kg) załadowana potrzebuje własnych hamulców wg kopii instrukcji', source: 'Kopia instrukcji obsługi 1999 otwarta w sesji; w PL przyczepa >750 kg DMC ma hamulec najazdowy (źródła PL w sesji)' },
  { label: 'Śruby haka do ramy', value: '100 N·m (74 lb ft)', source: 'GM 1999 C/K SM tom 4, Trailer Hitch Replacement s. 8-1446/8-1447 (otwarte w sesji)' },
  { label: 'Wiązka przyczepy USA (heavy-duty)', value: '8 przewodów: pomarańczowy zasilanie 30 A, niebieski hamulec elektryczny, brązowy pozycyjne/tablica, jasnozielony cofanie, ciemnozielony prawy kierunek/stop, żółty lewy kierunek/stop, biały gruby masa, biały cienki trzecie światło stop; bez gniazda na końcu', source: 'GM 1999 C/K SM tom 4, Camper and Trailer Wiring s. 8-455 (otwarte w sesji); kod RPO wiązki w OCR niepewny (UY?)' },
  { label: 'Mosty tylne GMT400', value: 'American Axle: 8,5, 8,625, 9,5 i 10,5 cala; Dana 11 cali (3500HD); blokada Eaton G80', source: 'GM 1999 C/K SM tom 1, Rear Axle Description s. 4-163/4-164 (otwarte w sesji)' },
  { label: 'Hamulce tylne wg RPO', value: 'JB5/JD5: bęben 254×57 mm; JB6/JD6: 284×70,1 mm; JB7/JD7/JB8: 331,5×64 mm; JF9: tarcze 346,3 mm', source: 'GM 1999 C/K SM tom 1, Brake System Specifications s. 5-5 (otwarte w sesji)' },
  { label: 'Przełożenia RPO', value: 'GU4 3.08, GU6 3.42, GT4 3.73, GT5 4.10, HC4 4.56', source: 'GM 1999 C/K SM tom 1, lista RPO (otwarte w sesji)' },
  { label: 'Przepisy PL ogólnie', value: 'B: przyczepa lekka ≤750 kg DMC albo zestaw ≤3500 kg DMC; kod 96: zestaw ≤4250 kg; B+E: przyczepa ≤3500 kg DMC; prędkość z przyczepą 80 km/h autostrada/ekspresowa, 70 km/h pozostałe poza zabudowanym', source: 'Źródła PL otwarte w sesji 25.12.2026 (ustawa o kierujących, Prawo o ruchu drogowym art. 20) — informacje ogólne, nie porada prawna' },
];

const SRC_MANUAL1 = 'GM 1999 C/K Service Manual tom 1: etykieta/GCWR s. 0-1, lista RPO (VR4, Z82, KC4, KNP, przełożenia), mosty s. 4-163/4-164, hamulce s. 5-5 (otwarte w sesji 25.12.2026)';
const SRC_MANUAL4 = 'GM 1999 C/K Service Manual tom 4: wiązka przyczepy s. 8-455/8-456, hak s. 8-1446/8-1447 (otwarte w sesji 25.12.2026)';
const SRC_OWNER = 'Kopia instrukcji obsługi Suburban/Tahoe 1999 otwarta w sesji 25.12.2026 (limity, nacisk, chłodnica oleju) — kopia osoby trzeciej, potwierdź we własnej instrukcji';
const SRC_FORUM = 'Forum gmt400.com, wątek swapu 6-śrubowego 14-bolt SF — streszczone własnymi słowami: https://www.gmt400.com/threads/k1500-rear-axle-swap-6-lug-10-bolt-to-6-lug-14-bolt-sf.34127/ (otwarte w sesji 25.12.2026)';
const SRC_PL = 'Źródła PL otwarte w sesji 25.12.2026 o kategoriach B/kod 96/B+E, DMC zespołu i prędkościach z przyczepą — informacje ogólne, nie porada prawna';
const SRC_PIN = 'Źródła o gniazdach 7-pin ISO 1724 i 13-pin ISO 11446 otwarte w sesji 25.12.2026';

export const HOLOWANIE_START = 'S';

export const HOLOWANIE_NODES: Record<string, GuideNode> = {
  S: {
    id: 'S', kind: 'start', title: 'Holowanie i 14-bolt — od czego zacząć?', short: 'Ile wolno ciągnąć, hak i elektryka, przygotowanie auta albo mocniejszy most: wybierz temat.',
    graphic: 'zestaw-masy',
    sections: [
      { heading: 'Zasada tego przewodnika', body: [
        'GMT400 holuje dobrze, gdy zgadzają się cztery rzeczy naraz: masy (dowód i GCWR), hak z elektryką pod europejską przyczepę, chłodzenie silnika i skrzyni oraz most z przełożeniem dobranym do obciążenia. Ten przewodnik prowadzi od pytania do planu, bez jednej „magicznej” liczby kilogramów dla wszystkich wersji.',
        'Granica zakresu: wycie, luzy i blokada G80 mostu to przewodnik tylnego mostu — tu jest holowanie i swap na 14-bolt. Przepisy PL podajemy ogólnie, to nie porada prawna; wiążą dowód rejestracyjny i aktualne przepisy.',
      ] },
      { heading: 'Bezpieczeństwo w skrócie', bullets: [
        'Nie przekraczaj najniższego limitu: O.1/O.2 w dowodzie, DMC auta i osi, GCWR, tabliczka haka, kategoria prawa jazdy.',
        'Przyczepa cięższa niż 750 kg DMC w Polsce ma hamulec najazdowy; amerykański hamulec elektryczny to inny system (C5).',
        'Bujanie zestawu, grzanie silnika/skrzyni albo miękki pedał hamulca = zatrzymaj się i usuń przyczynę, nie „dociągaj” do celu.',
      ] },
    ],
    links: [
      { href: '/poradniki/tylny-most', label: 'Przewodnik: tylny most i G80' },
      { href: '/poradniki/skrzynia-4l60e', label: 'Przewodnik: skrzynia 4L60-E' },
      { href: '/poradniki/hamulce-abs', label: 'Przewodnik: hamulce i ABS' },
      { href: '/poradniki/chlodzenie', label: 'Przewodnik: chłodzenie' },
      { href: '/narzedzia/rpo', label: 'Dekoder RPO' },
    ],
    answers: [
      { label: 'Ile wolno mi holować tym autem?', next: 'A1' },
      { label: 'Hak i elektryka przyczepy w Polsce', next: 'A2' },
      { label: 'Przygotowanie auta do holowania', next: 'A3' },
      { label: 'Jaki mam most? 10-bolt czy 14-bolt?', next: 'A4' },
      { label: 'Swap na 14-bolt — czy warto?', next: 'A5' },
      { label: 'Przepisy PL: B, kod 96, B+E, prędkości', next: 'A6' },
      { label: 'Problem w drodze: grzeje, buja, skrzynia szarpie', next: 'A7' },
      { label: 'Dlaczego przełożenie zmienia limit?', next: 'O1' },
    ],
    sources: [SRC_MANUAL1, SRC_OWNER, SRC_PL],
  },
  A1: {
    id: 'A1', kind: 'question', title: 'Ile wolno holować? Najpierw masy, potem przyczepa', short: 'Dowód O.1/O.2, DMC i osie, GCWR, hak i prawo jazdy — wiąże najniższa liczba.',
    graphic: 'zestaw-masy',
    sections: [{ heading: 'Kolejność sprawdzania', steps: [
      'Dowód rejestracyjny auta: O.1 (przyczepa z hamulcem) i O.2 (bez hamulca) oraz dopuszczalny nacisk na hak, jeśli wpisany.',
      'Tabliczka certyfikacji auta: GVWR i GAWR przód/tył — nacisk na hak obciąża oś tylną i masę auta.',
      'Instrukcja obsługi rocznika: limit wg silnika, napędu i przełożenia oraz GCWR zestawu.',
      'Tabliczka haka i kuli oraz kategoria prawa jazdy kierowcy (A6).',
    ] }, { heading: 'Pułapka amerykańskich tabel', body: ['Tabela z instrukcji USA zakłada fabryczne wyposażenie holownicze i kierowcę z jednym pasażerem. W Polsce nie zastępuje wpisu w dowodzie: jeśli O.1 jest niższe niż tabela, wiąże O.1. Jeśli O.1 brakuje albo jest niejasne, wyjaśnij to na stacji kontroli / w wydziale komunikacji przed holowaniem ciężkiej przyczepy, nie po kontroli drogowej.'] }],
    links: [
      { href: '/poradniki/zakup-w-polsce', label: 'Przewodnik: zakup GMT400 w Polsce' },
      { href: '/narzedzia/rpo', label: 'Dekoder RPO (VR4, Z82, KC4, KNP)' },
    ],
    answers: [
      { label: 'Masy, GCWR i RPO pakietu holowniczego', next: 'C1' },
      { label: 'Nacisk na hak i rozłożenie ładunku', next: 'C2' },
      { label: 'Przepisy PL i kategorie prawa jazdy', next: 'A6' },
      { label: 'Plan: lekka przyczepa do 750 kg', next: 'R1' },
      { label: 'Plan: ciężka przyczepa / kemping', next: 'R2' },
    ],
    sources: [SRC_MANUAL1, SRC_OWNER, SRC_PL],
  },
  A2: {
    id: 'A2', kind: 'question', title: 'Hak i elektryka: amerykańskie auto, europejska przyczepa', short: 'Platforma VR4, wiązka USA bez gniazda, w PL 7- albo 13-pin i hamulec najazdowy.',
    graphic: 'hak-wiazka',
    sections: [{ heading: 'Co zwykle zastajesz w GMT400 z USA', bullets: [
      'Fabryczna platforma haka (VR4) z gniazdem receiver na kulę 2 cale albo sam zderzak schodkowy z otworem na kulę — limit zderzaka bywa znacznie niższy niż platformy.',
      'Wiązka heavy-duty kończąca się wolnymi przewodami bez gniazda (manual: gniazdo zakłada technik po produkcji) albo europejskie gniazdo dokładane przy imporcie.',
      'Kierunkowskazy i stop na wspólnym obwodzie (żółty/ciemnozielony) — europejska przyczepa ma osobne stop i kierunki, więc konwersja sygnałów bywa potrzebna.',
    ] }],
    links: [{ href: '/poradniki/elektryka-masy', label: 'Przewodnik: elektryka i masy' }],
    answers: [
      { label: 'Hak: montaż, moment 100 N·m, wpis do dowodu', next: 'C3' },
      { label: 'Wiązka USA: 8 przewodów i ich funkcje', next: 'C4' },
      { label: '7-pin czy 13-pin? Hamulec najazdowy vs elektryczny', next: 'C5' },
      { label: 'Plan: elektryka PL krok po kroku', next: 'R5' },
    ],
    sources: [SRC_MANUAL4, SRC_PIN],
  },
  A3: {
    id: 'A3', kind: 'question', title: 'Przygotowanie auta: chłodzenie, skrzynia, hamulce, opony', short: 'Holowanie zabija temperaturą i hamulcami, nie brakiem mocy.',
    sections: [{ heading: 'Cztery układy do sprawdzenia', bullets: [
      'Chłodzenie silnika: chłodnica, sprzęgło wiskotyczne, termostat, płyn; KC4 to chłodnica oleju silnika wymagana instrukcją powyżej 2000 lb przyczepy (kopia instrukcji).',
      'Skrzynia: świeży ATF, chłodzenie KNP albo dodatkowa chłodnica, jazda bez „polowania” na biegi (C7).',
      'Hamulce: klocki, bębny i ich regulacja, płyn, przewody; miękki pedał przed wyjazdem to dyskwalifikacja.',
      'Opony i koła: nośność, ciśnienie pod obciążenie, moment nakrętek, zapas także do przyczepy.',
    ] }],
    links: [
      { href: '/poradniki/chlodzenie', label: 'Przewodnik: chłodzenie' },
      { href: '/poradniki/skrzynia-4l60e', label: 'Przewodnik: skrzynia 4L60-E' },
      { href: '/poradniki/hamulce-abs', label: 'Przewodnik: hamulce i ABS' },
      { href: '/poradniki/felgi-opony', label: 'Przewodnik: felgi i opony' },
    ],
    answers: [
      { label: 'Chłodzenie silnika i skrzyni (KC4/KNP)', next: 'C6' },
      { label: 'Jak jechać automatem z przyczepą', next: 'C7' },
      { label: 'Hamulce, opony, przełożenie', next: 'C8' },
      { label: 'Checklista przed wyjazdem', next: 'R6' },
    ],
    sources: [SRC_MANUAL1, SRC_OWNER],
  },
  A4: {
    id: 'A4', kind: 'question', title: 'Jaki mam most? Policz śruby pokrywy', short: '10, 14 SF albo 14 FF: pokrywa, kołnierz piasty i liczba śrub koła mówią wszystko.',
    graphic: 'mosty-14bolt',
    sections: [{ heading: 'Rozpoznanie w minutę', bullets: [
      '10 śrub pokrywy, okrągła pokrywa: 10-bolt 8,5/8,625 cala, semi-float na C-clipach — typowy 1500.',
      '14 śrub, kanciasta pokrywa, brak kołnierza piasty: 14-bolt semi-float 9,5 cala, też C-clip; bywa 6-śrubowy (2500 light-duty / heavy-half) albo 8-śrubowy.',
      '14 śrub i kołnierz piasty przykręcany na końcu półosi: 14-bolt full-float 10,5 cala, 8 śrub koła — półoś napędza piastę, ciężar niosą łożyska piasty.',
      'Dana 80 11 cali występuje w 3500HD; manual identyfikuje mosty rozmiarem koła talerzowego, producentem i typem półosi.',
    ] }, { heading: 'RPO pomaga, oględziny rozstrzygają', body: ['Przełożenie odczytasz z RPO (GU6 3.42, GT4 3.73, GT5 4.10), a G80 oznacza blokadę Eaton. Most mógł być jednak wymieniony przez poprzedniego właściciela — licz śruby i patrz na piastę, nie wierz samej tabliczce SPID. Diagnostyka wycieków, luzów i G80: przewodnik tylnego mostu.'] }],
    links: [
      { href: '/poradniki/tylny-most', label: 'Przewodnik: tylny most i G80 (diagnostyka)' },
      { href: '/narzedzia/rpo', label: 'Dekoder RPO' },
    ],
    answers: [
      { label: 'SF 9,5" kontra FF 10,5" w szczegółach', next: 'C9' },
      { label: 'Swap z 10-bolt: checklista dawcy', next: 'C10' },
      { label: 'Koła 6 vs 8 śrub i hamulce dawcy', next: 'C12' },
    ],
    sources: [SRC_MANUAL1, SRC_FORUM],
  },
  A5: {
    id: 'A5', kind: 'question', title: 'Swap na 14-bolt: kiedy ma sens?', short: 'Ciężkie holowanie, duże koła, słaby 10-bolt — tak. Podniesienie limitu w dowodzie — nie.',
    graphic: 'swap-14bolt',
    sections: [{ heading: 'Argumenty za i przeciw', bullets: [
      'Za: mocniejsze koło talerzowe i półosie, większe bębny hamulcowe dawcy, spokój przy lawecie/kempingu i większych kołach.',
      'Za SF 6-śrubowym: zachowujesz felgi 6-śrubowe 1500; to najprostsze wzmocnienie, znane z forum i wersji heavy-half.',
      'Przeciw: masa, koszt dawcy i odświeżenia, ryzyko kupienia mostu z innym przełożeniem niż przód 4x4.',
      'Granica prawna: swap nie zmienia DMC, GAWR ani O.1/O.2 w dowodzie (O3).',
    ] }],
    links: [{ href: '/poradniki/tylny-most', label: 'Przewodnik: tylny most i G80' }],
    answers: [
      { label: 'Checklista dawcy 14-bolt SF', next: 'C10' },
      { label: 'Swap krok po kroku', next: 'C11' },
      { label: 'Plan: SF 6-śrubowy', next: 'R3' },
      { label: 'Plan: FF 8-śrubowy albo odpuść', next: 'R4' },
      { label: 'Czy swap podnosi limit holowania?', next: 'O3' },
    ],
    sources: [SRC_FORUM, SRC_MANUAL1],
  },
  A6: {
    id: 'A6', kind: 'question', title: 'Przepisy PL ogólnie: B, kod 96, B+E i prędkości', short: 'Informacje ogólne, nie porada prawna. Decydują DMC z dowodów.',
    sections: [
      { heading: 'Kategorie (stan ze źródeł otwartych w sesji)', bullets: [
        'Kat. B: auto do 3,5 t DMC z przyczepą lekką do 750 kg DMC, albo z cięższą przyczepą, gdy DMC zespołu nie przekracza 3500 kg.',
        'Kat. B z kodem 96: zespół powyżej 3500 kg, ale do 4250 kg DMC, z przyczepą cięższą niż lekka.',
        'Kat. B+E: auto kat. B z przyczepą do 3500 kg DMC; potrzebna, gdy zespół przekracza 4250 kg albo przekracza 3500 kg bez kodu 96.',
        'Sama kategoria nie podnosi limitu auta: O.1/O.2, DMC i nacisk na hak nadal wiążą.',
      ] },
      { heading: 'Prędkości i obowiązki', bullets: [
        'Z przyczepą: 80 km/h na autostradzie, drodze ekspresowej i dwujezdniowej o co najmniej dwóch pasach w każdą stronę; 70 km/h na pozostałych drogach poza obszarem zabudowanym; w zabudowanym limit jak dla auta (zwykle 50 km/h).',
        'Przyczepa powyżej 750 kg DMC ma hamulec najazdowy; hak wymaga wpisu do dowodu rejestracyjnego po badaniu technicznym.',
        'Sprawdź też e-TOLL/opłaty dla zespołu powyżej 3,5 t DMC na płatnych odcinkach — zasady zmieniają się, potwierdź przed trasą.',
      ] },
    ],
    links: [{ href: '/poradniki/zakup-w-polsce', label: 'Przewodnik: zakup i rejestracja w Polsce' }],
    answers: [
      { label: 'Policz masy swojego zestawu', next: 'C1' },
      { label: 'Plan: lekka przyczepa na kat. B', next: 'R1' },
      { label: 'Plan: ciężka przyczepa / kemping', next: 'R2' },
    ],
    sources: [SRC_PL],
  },
  A7: {
    id: 'A7', kind: 'question', title: 'Problem w drodze z przyczepą', short: 'Grzanie, bujanie, szarpanie skrzyni, słabe hamulce: zatrzymaj się i diagnozuj.',
    sections: [{ heading: 'Objaw → pierwsza przyczyna do sprawdzenia', bullets: [
      'Temperatura płynu rośnie na podjazdach: sprzęgło wiskotyczne, chłodnica, termostat, za wysoki bieg i TCC ślizgające się pod obciążeniem.',
      'Skrzynia „poluje” między biegami albo szarpie przy zapinaniu TCC: zablokuj niższy bieg, sprawdź poziom i stan ATF po ostygnięciu.',
      'Zestaw buja się przy wyprzedzaniu TIR-ów: za mały nacisk na hak, za duży ładunek za osią przyczepy, ciśnienie opon, prędkość.',
      'Pedał hamulca mięknie na zjazdach: przegrzane hamulce auta i/lub niesprawny hamulec najazdowy przyczepy — postój i chłodzenie, nie „pompowanie” w ruchu.',
    ] }],
    links: [
      { href: '/poradniki/chlodzenie', label: 'Przewodnik: chłodzenie' },
      { href: '/poradniki/skrzynia-4l60e', label: 'Przewodnik: skrzynia 4L60-E' },
      { href: '/poradniki/hamulce-abs', label: 'Przewodnik: hamulce i ABS' },
      { href: '/diagnoza', label: 'Diagnoza objawów' },
    ],
    answers: [
      { label: 'Bujanie zestawu (sway): przyczyny i korekta', next: 'O2' },
      { label: 'Nacisk na hak i rozłożenie ładunku', next: 'C2' },
      { label: 'Jazda automatem z przyczepą', next: 'C7' },
      { label: 'Chłodzenie: KC4, KNP, wentylator', next: 'C6' },
    ],
    sources: [SRC_OWNER, SRC_MANUAL1],
  },
  C1: {
    id: 'C1', kind: 'check', title: 'Masy, GCWR i RPO pakietu holowniczego', short: 'VR4 hak, Z82 pakiet, KC4 olej silnika, KNP skrzynia; GCWR to sufit zestawu.',
    graphic: 'zestaw-masy',
    sections: [
      { heading: 'Definicje z manuala', bullets: [
        'GVWR: maks. masa auta z załogą, ładunkiem i naciskiem na hak. GAWR: maks. obciążenie każdej osi z osobna.',
        'GCWR: maks. masa załadowanego auta (z kierowcą i pasażerami) plus załadowanej przyczepy. Przekroczenie GCWR przy „legalnej” przyczepie nadal jest przeciążeniem.',
        'Payload z etykiety zakłada fabryczne wyposażenie; dokładki po produkcji odejmujesz od ładowności.',
      ] },
      { heading: 'RPO, których szukasz na SPID', bullets: [
        'VR4 — platforma haka weight-distributing. Z82 — heavy-duty trailer provisions (pakiet przygotowania do holowania).',
        'KC4 — chłodzenie oleju silnika. KNP — heavy-duty chłodzenie skrzyni. To dwa różne układy; KC4 nie chłodzi ATF.',
        'Przełożenie: GU4 3.08, GU6 3.42, GT4 3.73, GT5 4.10. Hamulce: JB5/JB6/JB7 albo JD5/JD6/JD7 (hydrauliczne wspomaganie).',
      ] },
      { heading: 'Przykładowe limity 1999 (kopia instrukcji)', body: ['K1500 Suburban 5.7: przełożenie 3.42 → 5000 lb (2268 kg), 3.73 → 6000 lb (2722 kg). K2500 Suburban 7.4 z 4.10 → 10 000 lb (4536 kg). NIEPEWNOŚĆ: to kopia instrukcji obsługi osoby trzeciej otwarta w sesji — potwierdź we własnej instrukcji rocznika, a w Polsce przede wszystkim w dowodzie rejestracyjnym (O.1/O.2). Inne nadwozia, silniki i roczniki mają inne liczby; nie przenoś ich na swoje auto.'] },
    ],
    links: [
      { href: '/narzedzia/rpo', label: 'Dekoder RPO' },
      { href: '/poradniki/zakup-w-polsce', label: 'Przewodnik: zakup w Polsce (dowód, O.1/O.2)' },
    ],
    answers: [
      { label: 'Nacisk na hak: ile i jak mierzyć', next: 'C2' },
      { label: 'Dlaczego przełożenie zmienia limit?', next: 'O1' },
      { label: 'Plan: ciężka przyczepa / kemping', next: 'R2' },
    ],
    sources: [SRC_MANUAL1, SRC_OWNER],
  },
  C2: {
    id: 'C2', kind: 'check', title: 'Nacisk na hak i rozłożenie ładunku', short: 'Ok. 10% masy przyczepy (12% weight-distributing wg kopii instrukcji), mierzone wagą.',
    graphic: 'zestaw-masy',
    sections: [
      { heading: 'Ile nacisku', bullets: [
        'Kopia instrukcji 1999: hak weight-carrying — nacisk ok. 10% całkowitej masy załadowanej przyczepy; weight-distributing — ok. 12%.',
        'W Polsce dodatkowo limit z tabliczki haka/dowodu bywa niższy (typowe haki europejskie mają limit nacisku w kilogramach) — wiąże niższa wartość.',
        'Nacisk wlicza się w masę auta i obciążenie osi tylnej: pełny bagażnik + duży nacisk potrafi przekroczyć GAWR tyłu przy „lekkiej” przyczepie.',
      ] },
      { heading: 'Jak ustawić', steps: [
        'Załaduj przyczepę ciężkimi rzeczami nisko i lekko przed osią, lekkimi na tył; nic ciężkiego na samym tyle.',
        'Zmierz nacisk wagą pod podporą/kulą przy przyczepie ustawionej poziomo, w stanie gotowym do jazdy (woda, gaz, rowery).',
        'Sprawdź poziom zestawu: tył auta nie może siadać tak, że reflektory świecą w niebo, a przód traci docisk.',
        'Po pierwszych kilometrach zatrzymaj się i sprawdź zaczep, linkę, wtyczkę i temperaturę piast przyczepy dłonią (ostrożnie).',
      ] },
    ],
    partIds: ['lusterka-holownicze'],
    toolNames: ['Waga nacisku na hak (tongue weight scale)', 'Kliny pod koła + pasy zabezpieczające'],
    answers: [
      { label: 'Bujanie zestawu mimo dobrego nacisku', next: 'O2' },
      { label: 'Checklista przed wyjazdem', next: 'R6' },
      { label: 'Plan: ciężka przyczepa / kemping', next: 'R2' },
    ],
    sources: [SRC_OWNER, SRC_MANUAL1],
  },
  C3: {
    id: 'C3', kind: 'check', title: 'Hak: platforma, moment śrub i wpis do dowodu', short: 'VR4 do podłużnic, śruby 100 N·m; w PL hak z homologacją i badaniem.',
    graphic: 'hak-wiazka',
    sections: [
      { heading: 'Fabryczny hak GMT400', bullets: [
        'Platforma haka przykręca się śrubami z podkładkami i nakrętkami przez podłużnice ramy; manual 1999: moment śrub haka do ramy 100 N·m (74 lb ft).',
        'Receiver przyjmuje wkładkę z kulą 2 cale (USA) — europejska przyczepa ma zaczep na kulę 50 mm; to nie jest to samo, mimo zbliżonej średnicy.',
        'Zderzak schodkowy z otworem na kulę ma własny, niższy limit wybity na zderzaku; nie traktuj go jak platformy VR4.',
      ] },
      { heading: 'Polska rzeczywistość', bullets: [
        'Hak holowniczy w Polsce wymaga homologacji, montażu zgodnego z instrukcją i wpisu do dowodu po badaniu technicznym; amerykański receiver bez europejskiej homologacji może nie przejść badania.',
        'Sprawdź korozję podłużnic w miejscu mocowania — hak trzyma się ramy, nie blachy; skorodowana rama dyskwalifikuje holowanie do naprawy.',
        'Linka zabezpieczająca przyczepę z hamulcem najazdowym zapina się tak, by przy odczepieniu zaciągnęła hamulec postojowy przyczepy, nie „gdziekolwiek”.',
      ] },
    ],
    partIds: ['hak-platforma'],
    toolNames: ['Klucz dynamometryczny 40–200 N·m'],
    links: [{ href: '/poradniki/korozja-progow', label: 'Przewodnik: korozja (rama i progi)' }],
    answers: [
      { label: 'Wiązka USA: co masz w aucie', next: 'C4' },
      { label: 'Plan: elektryka PL', next: 'R5' },
      { label: 'Checklista przed wyjazdem', next: 'R6' },
    ],
    sources: [SRC_MANUAL4, SRC_PL],
  },
  C4: {
    id: 'C4', kind: 'check', title: 'Wiązka przyczepy USA: 8 przewodów bez gniazda', short: 'Zasilanie 30 A, niebieski hamulec elektryczny, wspólne stop/kierunki.',
    graphic: 'hak-wiazka',
    sections: [
      { heading: 'Funkcje przewodów (manual 1999, s. 8-455)', bullets: [
        'Pomarańczowy: zasilanie z akumulatora zabezpieczone 30 A. Niebieski: obwód pomocniczy hamulców elektrycznych przyczepy.',
        'Brązowy: światła pozycyjne i tablicy. Jasnozielony: światła cofania. Ciemnozielony: prawy kierunkowskaz i stop. Żółty: lewy kierunkowskaz i stop.',
        'Biały gruby: masa. Biały cienki: trzecie światło stop. Wiązka heavy-duty nie ma gniazda na końcu — zakłada je technik.',
        'Osobna wiązka camper (UY1) biegnie wewnątrz podłużnicy przy przedzie skrzyni ładunkowej pickup-a, z zasilaniem pomocniczym.',
      ] },
      { heading: 'Konwersja na Europę', bullets: [
        'Europejska przyczepa wymaga osobnych obwodów stop i kierunkowskazów; wspólny obwód USA wymaga konwertera albo pobrania sygnałów stop osobno (np. z trzeciego światła stop — zweryfikuj obciążalność).',
        'Masę prowadź dedykowanym przewodem do gniazda; masa „przez kulę haka” to źródło migoczących świateł.',
        'Zasilanie 30 A przydaje się do pinu stałego 13-pin, ale zabezpiecz je i prowadź zgodnie z przekrojem; niebieski przewód hamulca elektrycznego w PL zwykle zostaje nieużyty (hamulec najazdowy).',
        'Kod RPO wiązki heavy-duty w OCR manuala jest niepewny (UY?) — nie podajemy go jako faktu; sprawdź SPID i dekoder RPO.',
      ] },
    ],
    toolNames: ['Multimetr + próbnik 12 V', 'Tester gniazda przyczepy 7/13-pin'],
    links: [{ href: '/poradniki/elektryka-masy', label: 'Przewodnik: elektryka i masy' }],
    answers: [
      { label: '7-pin czy 13-pin do mojej przyczepy?', next: 'C5' },
      { label: 'Plan: elektryka PL krok po kroku', next: 'R5' },
    ],
    sources: [SRC_MANUAL4, SRC_PIN],
  },
  C5: {
    id: 'C5', kind: 'check', title: '7-pin vs 13-pin i hamulec najazdowy vs elektryczny', short: '7-pin = światła, 13-pin = światła + zasilanie; w PL hamulec najazdowy.',
    sections: [
      { heading: 'Gniazda europejskie', bullets: [
        '7-pin (ISO 1724): podstawowe światła — kierunki, pozycyjne, stop, przeciwmgłowe, masa. Bez cofania i zasilania.',
        '13-pin (ISO 11446): te same światła plus światło cofania (pin 8), stałe zasilanie 12 V (pin 9), zasilanie po zapłonie np. lodówka (pin 10) i osobne masy.',
        'Adapter 7↔13 przenosi tylko światła; kemping z akumulatorem/lodówką na adapterze nie będzie ładowany.',
        'Amerykańskie gniazdo 7-pin (RV blade) to inny układ niż europejskie 7-pin — nie pasują do siebie mimo tej samej nazwy.',
      ] },
      { heading: 'Hamulce przyczepy', bullets: [
        'Polska/Europa: przyczepa powyżej 750 kg DMC ma hamulec najazdowy — dyszel ściska się przy hamowaniu auta i mechanicznie zaciąga hamulce przyczepy; cofanie wymaga sprawnego mechanizmu cofania.',
        'USA: hamulce elektryczne sterowane kontrolerem w kabinie (niebieski przewód wiązki); taki zestaw w Europie jest rzadkością i wymaga zgodności z przepisami oraz sprawnego sterowania.',
        'Kopia instrukcji 1999: przyczepa powyżej 1000 lb (450 kg) załadowana potrzebuje własnych hamulców — w PL próg i typ określa DMC i przepisy, nie instrukcja USA.',
        'Niesprawny hamulec najazdowy (luz, brak amortyzatora dyszla, zapieczone linki) wydłuża drogę hamowania zestawu bardziej niż słabe hamulce auta.',
      ] },
    ],
    partIds: ['gniazdo-13pin', 'gniazdo-7pin'],
    toolNames: ['Tester gniazda przyczepy 7/13-pin', 'Multimetr + próbnik 12 V'],
    answers: [
      { label: 'Plan: elektryka PL krok po kroku', next: 'R5' },
      { label: 'Hamulce auta przed holowaniem', next: 'C8' },
      { label: 'Checklista przed wyjazdem', next: 'R6' },
    ],
    sources: [SRC_PIN, SRC_MANUAL4, SRC_OWNER, SRC_PL],
  },
  C6: {
    id: 'C6', kind: 'check', title: 'Chłodzenie silnika i skrzyni pod obciążeniem', short: 'KC4 olej silnika, KNP skrzynia; wentylator i chłodnica robią robotę na podjazdach.',
    sections: [
      { heading: 'Silnik', bullets: [
        'Kopia instrukcji 1999 wymaga chłodnicy oleju silnika (KC4) przy przyczepie powyżej 2000 lb (908 kg) w C/K-1500 i C/K-2500 — sprawdź SPID, czy ją masz.',
        'Słabe sprzęgło wiskotyczne objawia się grzaniem na wolnych podjazdach i w korku z przyczepą, przy normalnej temperaturze na trasie solo.',
        'Zatkana chłodnica, termostat i niski poziom płynu: diagnostyka w przewodniku chłodzenia; nie holuj ciężko z niesprawnym układem.',
      ] },
      { heading: 'Skrzynia', bullets: [
        'KNP to fabryczne heavy-duty chłodzenie skrzyni; brak KNP przy ciężkim holowaniu to argument za dodatkową chłodnicą ATF i świeżym płynem.',
        'Temperatura ATF rośnie najszybciej przy ślizgającym się konwerterze na wysokim biegu; niższy bieg z zapiętym TCC grzeje mniej niż „męczenie” overdrive.',
        'Przewody chłodnicy oleju i ich zagnioty: osobny przewodnik; wyciek ATF pod obciążeniem kończy podróż.',
      ] },
    ],
    partIds: ['chlodnica-skrzyni', 'wentylator-chlodnicy'],
    links: [
      { href: '/poradniki/chlodzenie', label: 'Przewodnik: chłodzenie' },
      { href: '/poradniki/przewody-chlodnicy-oleju', label: 'Przewodnik: przewody chłodnicy oleju' },
      { href: '/poradniki/skrzynia-4l60e', label: 'Przewodnik: skrzynia 4L60-E' },
    ],
    answers: [
      { label: 'Jak jechać automatem z przyczepą', next: 'C7' },
      { label: 'Przygotowanie: hamulce, opony, przełożenie', next: 'C8' },
      { label: 'Plan: ciężka przyczepa / kemping', next: 'R2' },
    ],
    sources: [SRC_MANUAL1, SRC_OWNER],
  },
  C7: {
    id: 'C7', kind: 'check', title: 'Jazda automatem z przyczepą (4L60-E/4L80-E)', short: 'Unikaj polowania na biegi i ślizgania TCC; niższy bieg to chłodniejsza skrzynia.',
    sections: [
      { heading: 'Zasady praktyczne', bullets: [
        'Gdy skrzynia co chwilę zmienia bieg w górę i w dół (hunting), zablokuj niższy zakres (D/3 zamiast OD) na podjazdach i przy wietrze czołowym.',
        'Zapięty lock-up TCC na równym terenie chłodzi i oszczędza paliwo; szarpanie przy zapinaniu pod obciążeniem to objaw do diagnostyki, nie norma.',
        'Ruszanie z ciężką przyczepą na stromym podjeździe: płynnie, bez długiego trzymania auta na konwerterze; hamulec postojowy pomaga ruszyć bez cofania zestawu.',
        'Zjazd: hamuj silnikiem na niższym biegu, hamulce robocze krótkimi, mocnymi naciśnięciami; ciągłe lekkie hamowanie przegrzewa bębny auta i przyczepy.',
      ] },
      { heading: 'Płyn i serwis', bullets: [
        'ATF ciemny, pachnący spalenizną albo poziom poza zakresem: serwis przed holowaniem, nie po sezonie.',
        'Po ciężkim holowaniu w upale skróć interwał wymiany ATF względem jazdy solo; szczegóły i objawy P1870: przewodnik skrzyni.',
      ] },
    ],
    toolNames: ['Skaner OBD / odczyt temperatury skrzyni'],
    links: [
      { href: '/poradniki/skrzynia-4l60e', label: 'Przewodnik: skrzynia 4L60-E' },
      { href: '/poradniki/skrzynie-swapy', label: 'Przewodnik: skrzynie i swapy (4L80-E)' },
    ],
    answers: [
      { label: 'Chłodzenie skrzyni KNP / dodatkowa chłodnica', next: 'C6' },
      { label: 'Checklista przed wyjazdem', next: 'R6' },
      { label: 'Problem w drodze', next: 'A7' },
    ],
    sources: [SRC_MANUAL1, SRC_OWNER],
  },
  C8: {
    id: 'C8', kind: 'check', title: 'Hamulce, opony i przełożenie przed holowaniem', short: 'JB/JD wg RPO, nośność opon, ciśnienie pod obciążenie, przełożenie do masy.',
    sections: [
      { heading: 'Hamulce auta', bullets: [
        'Rozmiar tylnych bębnów wg RPO: JB5/JD5 254×57 mm, JB6/JD6 284×70,1 mm, JB7/JD7/JB8 331,5×64 mm; JD to hydrauliczne wspomaganie (hydroboost), JB podciśnieniowe.',
        'Bębny muszą być wyregulowane — luźny hamulec postojowy i długi skok pedału często oznaczają za duży luz szczęk, nie „słabą pompę”.',
        'Płyn hamulcowy stary i zawilgocony wrze wcześniej na zjazdach; wymiana przed sezonem holowniczym to tania polisa.',
      ] },
      { heading: 'Opony i koła', bullets: [
        'Nośność opon (indeks) musi pokrywać GAWR osi z naciskiem na hak; opony P zamiast LT na 2500 to częsty błąd po imporcie.',
        'Ciśnienie ustaw pod obciążenie z tabliczki auta; niedopompowane opony przyczepy grzeją się i pękają na autostradzie.',
        'Wiek opon przyczepy liczy się bardziej niż bieżnik; spękania boczne dyskwalifikują mimo „dobrego” wzoru.',
      ] },
      { heading: 'Przełożenie', body: ['GU6 3.42 holuje spokojnie lżejsze przyczepy i oszczędza na trasie solo; GT4 3.73 i GT5 4.10 dają wyższy limit w tabeli instrukcji i mniej męczą skrzynię przy ciężkiej przyczepie, kosztem obrotów solo. Zmiana przełożenia tylko tyłu w 4x4 bez przodu uniemożliwia załączanie 4WD.'] },
    ],
    toolNames: ['Manometr do opon', 'Klucz dynamometryczny 40–200 N·m'],
    links: [
      { href: '/poradniki/hamulce-abs', label: 'Przewodnik: hamulce i ABS' },
      { href: '/poradniki/felgi-opony', label: 'Przewodnik: felgi i opony' },
      { href: '/poradniki/tylny-most', label: 'Przewodnik: tylny most i G80' },
    ],
    answers: [
      { label: 'Dlaczego przełożenie zmienia limit?', next: 'O1' },
      { label: 'Swap na 14-bolt pod holowanie', next: 'A5' },
      { label: 'Checklista przed wyjazdem', next: 'R6' },
    ],
    sources: [SRC_MANUAL1, SRC_OWNER],
  },
  C9: {
    id: 'C9', kind: 'check', title: '14-bolt semi-float 9,5" kontra full-float 10,5"', short: 'SF: półoś niesie ciężar, C-clip. FF: piasta niesie ciężar, półoś tylko napędza.',
    graphic: 'mosty-14bolt',
    sections: [
      { heading: 'Semi-float 9,5 cala', bullets: [
        'Półoś jest jednocześnie osią koła: łożysko na końcu rury mostu, półoś trzymana C-clipem w koszu dyferencjału.',
        'Występuje jako 6-śrubowy (2500 light-duty/heavy-half, zachowuje felgi 1500) i 8-śrubowy; dawca z forum miał bębny 13 cali i GVW 7200 lb — to przykład, nie reguła dla każdego SF.',
        'Uszczelniacz półosi cieknący do bębna to typowa usterka; przy swapie wymienia się uszczelniacze i cylinderki od razu (forum).',
      ] },
      { heading: 'Full-float 10,5 cala', bullets: [
        'Koło siedzi na piaście z dwoma łożyskami stożkowymi; półoś przykręcona kołnierzem do piasty przenosi tylko moment, nie ciężar.',
        'Zawsze 8 śrub koła w GMT400; mocniejszy i cięższy, typowy dla 2500HD/3500; półoś można wyjąć bez zdejmowania koła z piasty.',
        'Swap FF do 1500 oznacza inne koła (8 śrub), często inne resory/hamulce i większą masę nieresorowaną — sens głównie przy bardzo ciężkiej pracy.',
      ] },
      { heading: 'Wspólne', body: ['Manual: American Axle dostarcza mosty 8,5, 8,625, 9,5 i 10,5 cala, Dana most 11 cali do 3500HD, a blokadę G80 Eaton. Sam rozmiar koła talerzowego nie mówi o przełożeniu ani stanie — dawcy zawsze otwieraj pokrywę przed zakupem.'] },
    ],
    links: [{ href: '/poradniki/tylny-most', label: 'Przewodnik: tylny most i G80 (diagnostyka)' }],
    answers: [
      { label: 'Checklista dawcy SF', next: 'C10' },
      { label: 'Koła 6 vs 8 śrub i hamulce', next: 'C12' },
      { label: 'Plan: FF albo odpuść', next: 'R4' },
    ],
    sources: [SRC_MANUAL1, SRC_FORUM],
  },
  C10: {
    id: 'C10', kind: 'check', title: 'Swap 10-bolt → 14-bolt SF: checklista dawcy', short: 'Przełożenie, szerokość, bębny, linki, jarzmo, U-bolty — sprawdź przed zakupem.',
    graphic: 'swap-14bolt',
    sections: [
      { heading: 'Zgodność', bullets: [
        'Przełożenie dawcy musi równać się przełożeniu przodu w 4x4 (np. GT4 3.73); „prawie to samo” niszczy reduktor na przyczepności.',
        'Szerokość mostu: dawca 2WD i 4x4 potrafią różnić się rozstawem kół — mierz od kołnierza do kołnierza półosi i porównaj ze swoim.',
        'Mocowania resorów i amortyzatorów porównaj z dawcą; bierz komplet z resorami, płytami i U-boltami, jeśli pasują do Twojej ramy.',
        'Jarzmo wałka ataku bywa pod inny krzyżak niż wał 10-bolt: zmierz czopy suwmiarką, dobierz krzyżak konwersyjny albo jarzmo.',
      ] },
      { heading: 'Stan dawcy', bullets: [
        'Otwórz pokrywę: opiłki, woda, luzy kosza, obecność G80 (sprzedawca z forum deklarował posi, w środku był otwarty dyferencjał — weryfikuj, nie wierz opisowi).',
        'Bębny: średnica, rowki, olej z uszczelniaczy; linki hamulca postojowego i ich mocowania.',
        'Odpowietrznik mostu, przewód hamulcowy elastyczny i trójnik: planuj wymianę, nie przekładkę zmęczonych gum.',
      ] },
    ],
    partIds: ['uszczelka-14sf', 'uszczelniacze-polosi', 'cylinderki-hamulcowe', 'krzyzak-konwersyjny', 'ubolty-14bolt', 'olej-mostu'],
    toolNames: ['Suwmiarka', 'Podnośnik i podstawki warsztatowe'],
    links: [{ href: '/poradniki/zamiennosc', label: 'Przewodnik: zamienność części' }],
    answers: [
      { label: 'Swap krok po kroku', next: 'C11' },
      { label: 'Koła i hamulce dawcy', next: 'C12' },
      { label: 'Plan: SF 6-śrubowy', next: 'R3' },
    ],
    sources: [SRC_FORUM, SRC_MANUAL1],
  },
  C11: {
    id: 'C11', kind: 'check', title: 'Swap 14-bolt SF krok po kroku (skrót)', short: 'Przygotuj dawcę na ziemi, wymień uszczelniacze i cylinderki, dopiero potem montaż.',
    graphic: 'swap-14bolt',
    sections: [
      { heading: 'Przygotowanie dawcy (forum, własnymi słowami)', steps: [
        'Wymień uszczelniacze półosi i cylinderki hamulcowe, nawet gdy wyglądają dobrze; sprawdź szczęki (dłuższa szczęka do tyłu) i bębny.',
        'Wyczyść wnętrze, magnes i powierzchnie pokrywy; nowa uszczelka/RTV wg manuala, olej przekładniowy wg specyfikacji rocznika.',
        'Jeśli przekładasz kosz G80: zaznacz pokrywy łożysk stronami, ustaw luz międzyzębny i ślad współpracy — to praca precyzyjna, szczegóły w przewodniku tylnego mostu.',
      ] },
      { heading: 'Montaż', steps: [
        'Kliny pod przednie koła, podpory pod ramę, most na podnośniku z pomocnikiem — 14-bolt jest ciężki, nie pracuj sam pod autem.',
        'Odłącz wał, przewód hamulcowy, linki postojowego, odpowietrznik i amortyzatory; zabezpiecz przewód hamulcowy przed wyciekiem i zapowietrzeniem.',
        'Osadź most na resorach, U-bolty dawcy dokręć równomiernie momentem z manuala; podłącz wał (krzyżak konwersyjny, jeśli jarzma się różnią).',
        'Regulacja bębnów i linek postojowego, odpowietrzenie hamulców, próba pedału na postoju, potem krótka jazda testowa bez przyczepy.',
      ] },
    ],
    links: [
      { href: '/poradniki/tylny-most', label: 'Przewodnik: tylny most i G80 (procedury)' },
      { href: '/poradniki/hamulce-abs', label: 'Przewodnik: hamulce i ABS (odpowietrzanie)' },
    ],
    answers: [
      { label: 'Koła 6 vs 8 śrub po swapie', next: 'C12' },
      { label: 'Czy swap podnosi limit w dowodzie?', next: 'O3' },
      { label: 'Plan: SF 6-śrubowy', next: 'R3' },
    ],
    sources: [SRC_FORUM, SRC_MANUAL1],
  },
  C12: {
    id: 'C12', kind: 'check', title: 'Koła 6 vs 8 śrub i hamulce dawcy', short: 'SF 6-śrubowy zachowuje felgi; FF i SF 8-śrubowy wymuszają zmianę kół.',
    sections: [
      { heading: 'Koła', bullets: [
        '1500 4x4 i SF 6-śrubowy: rozstaw 6 śrub, felgi zostają; sprawdź ET i nośność felg pod większe obciążenie osi.',
        'SF 8-śrubowy i FF 10,5: koła 8-śrubowe, inny zapas i często inny rozmiar opon niż przód 1500 — zestaw kół robi się niespójny.',
        '1500 2WD ma 5 śrub; dawca 6-śrubowy oznacza zmianę kół tylnych i zapasu albo konwersję przodu — policz całość przed zakupem.',
      ] },
      { heading: 'Hamulce', bullets: [
        'Większe bębny dawcy (np. 284 albo 331,5 mm wg RPO JB6/JB7) poprawiają odporność na przegrzanie, ale wymagają sprawnych cylinderków, szczęk i regulacji.',
        'Pompa hamulcowa i korektor/proporcjonowanie auta 1500 mogą nie pasować idealnie do bębnów 2500 — po swapie testuj hamowanie bez przyczepy, na pustym placu.',
        'Linki postojowego dawcy i auta różnią się długością/mocowaniem; regulacja biasu linek to część montażu z forum, nie dodatek.',
      ] },
    ],
    links: [
      { href: '/poradniki/felgi-opony', label: 'Przewodnik: felgi i opony' },
      { href: '/poradniki/hamulce-abs', label: 'Przewodnik: hamulce i ABS' },
    ],
    answers: [
      { label: 'Plan: SF 6-śrubowy', next: 'R3' },
      { label: 'Plan: FF 8-śrubowy albo odpuść', next: 'R4' },
      { label: 'Checklista dawcy', next: 'C10' },
    ],
    sources: [SRC_MANUAL1, SRC_FORUM],
  },
  O1: {
    id: 'O1', kind: 'info', title: 'Dlaczego przełożenie zmienia limit holowania?', short: 'Krótsze przełożenie = więcej momentu na kołach i mniej obciążenia skrzyni.',
    sections: [{ heading: 'Mechanika limitu', body: [
      'Limit z tabeli instrukcji rośnie z krótszym przełożeniem (np. K1500 Suburban 5.7: 3.42 → 5000 lb, 3.73 → 6000 lb wg kopii instrukcji), bo silnik pracuje wyżej w zakresie momentu, a konwerter i skrzynia mniej się ślizgają przy ruszaniu i na podjazdach.',
      'To nie znaczy, że sama wymiana przełożenia legalnie podnosi limit Twojego auta w Polsce: dowód, GCWR, hamulce, chłodzenie i hak nadal wiążą. Przełożenie dobierasz do masy przyczepy i rozmiaru opon, nie odwrotnie.',
    ] }],
    links: [{ href: '/poradniki/tylny-most', label: 'Przewodnik: tylny most i przełożenia' }],
    answers: [
      { label: 'Masy i RPO', next: 'C1' },
      { label: 'Hamulce, opony, przełożenie', next: 'C8' },
    ],
    sources: [SRC_OWNER, SRC_MANUAL1],
  },
  O2: {
    id: 'O2', kind: 'info', title: 'Bujanie zestawu (trailer sway): przyczyny i korekta', short: 'Za mały nacisk, ładunek za osią, prędkość i wiatr; korekta zaczyna się od załadunku.',
    sections: [
      { heading: 'Przyczyny', bullets: [
        'Za mały nacisk na hak i ciężki tył przyczepy (rowery, zbiornik, bagaż za osią).',
        'Niedopompowane opony auta/przyczepy, zużyte amortyzatory, luzy w zaczepie.',
        'Prędkość i podmuchy przy wyprzedzaniu; długi zwis tylny Suburbana wzmacnia efekt dźwigni.',
      ] },
      { heading: 'Korekta', steps: [
        'W drodze: zdejmij nogę z gazu, trzymaj kierownicę prosto, nie hamuj gwałtownie i nie kontruj nerwowo; zestaw ma sam się uspokoić przy spadku prędkości.',
        'Na postoju: przeładuj ciężkie rzeczy przed oś przyczepy, zmierz nacisk, sprawdź ciśnienia i zaczep.',
        'Stabilizator tarcia / weight-distributing z kontrolą bujania pomaga, ale nie naprawia złego załadunku ani przeciążenia.',
      ] },
    ],
    answers: [
      { label: 'Nacisk na hak i załadunek', next: 'C2' },
      { label: 'Checklista przed wyjazdem', next: 'R6' },
    ],
    sources: [SRC_OWNER],
  },
  O3: {
    id: 'O3', kind: 'info', title: 'Swap 14-bolt nie podnosi limitu w dowodzie', short: 'Mechanika mocniejsza, papiery te same: DMC, GAWR i O.1/O.2 bez zmian.',
    sections: [{ heading: 'Granica prawna', body: [
      'Wymiana mostu na 14-bolt, większych hamulców czy chłodnicy skrzyni poprawia zapas mechaniczny i bezpieczeństwo, ale nie zmienia dopuszczalnych mas wpisanych w dowodzie rejestracyjnym ani kategorii prawa jazdy potrzebnej do zestawu.',
      'Jeśli potrzebujesz wyższego O.1, drogą jest wyjaśnienie danych homologacyjnych auta i ewentualna korekta dokumentów przez właściwe organy, nie warsztatowa modyfikacja. Do tego czasu holuj w granicach papierów, nawet gdy auto „dałoby radę”.',
    ] }],
    links: [{ href: '/poradniki/zakup-w-polsce', label: 'Przewodnik: zakup i dokumenty w Polsce' }],
    answers: [
      { label: 'Policz masy zestawu', next: 'C1' },
      { label: 'Przepisy PL ogólnie', next: 'A6' },
      { label: 'Plan: SF 6-śrubowy', next: 'R3' },
    ],
    sources: [SRC_PL, SRC_MANUAL1],
  },
  R1: {
    id: 'R1', kind: 'solution', title: 'Plan: lekka przyczepa do 750 kg DMC', short: 'Kat. B, sprawny hak z wpisem, 7-pin, nacisk i ciśnienia — i w drogę.',
    sections: [{ heading: 'Plan', steps: [
      'Sprawdź O.2 w dowodzie (przyczepa bez hamulca) i wpis haka; lekka przyczepa na kat. B nie zwalnia z limitów auta.',
      'Gniazdo 7-pin wystarczy do świateł; przetestuj każdy obwód i masę przed wyjazdem.',
      'Nacisk na hak ok. 10% masy przyczepy, ładunek przed osią, linka zabezpieczająca, ciśnienia opon auta i przyczepy.',
      'Prędkości z przyczepą: 80/70 km/h poza zabudowanym; dłuższa droga hamowania mimo małej masy.',
    ] }],
    partIds: ['gniazdo-7pin'],
    links: [
      { href: '/poradniki/zakup-w-polsce', label: 'Przewodnik: zakup w Polsce' },
      { href: '/diagnoza', label: 'Diagnoza objawów' },
    ],
    answers: [{ label: 'Checklista przed wyjazdem', next: 'R6' }],
    sources: [SRC_PL, SRC_PIN],
  },
  R2: {
    id: 'R2', kind: 'solution', title: 'Plan: ciężka przyczepa / kemping', short: 'Masy i kategoria, hamulec najazdowy, 13-pin, chłodzenie, nacisk zmierzony wagą.',
    graphic: 'zestaw-masy',
    sections: [{ heading: 'Plan', steps: [
      'Policz DMC zespołu i kategorię (B / kod 96 / B+E), sprawdź O.1, nacisk na hak i GAWR tyłu z załogą i bagażem.',
      'Przyczepa z hamulcem najazdowym po serwisie: dyszel, linki, szczęki, łożyska piast, opony z datą produkcji.',
      'Gniazdo 13-pin, jeśli kemping potrzebuje cofania/zasilania; konwersja stop/kierunki z wiązki USA wykonana i przetestowana.',
      'Auto: KC4/KNP albo dodatkowa chłodnica ATF, świeży ATF i płyn hamulcowy, wyregulowane bębny, opony o właściwej nośności.',
      'Nacisk zmierzony wagą, załadunek przed osią, lusterka dodatkowe, próba zestawu na krótkiej trasie przed urlopem.',
    ] }],
    partIds: ['gniazdo-13pin', 'chlodnica-skrzyni', 'lusterka-holownicze'],
    links: [
      { href: '/poradniki/chlodzenie', label: 'Przewodnik: chłodzenie' },
      { href: '/poradniki/skrzynia-4l60e', label: 'Przewodnik: skrzynia 4L60-E' },
      { href: '/poradniki/hamulce-abs', label: 'Przewodnik: hamulce i ABS' },
    ],
    answers: [{ label: 'Checklista przed wyjazdem', next: 'R6' }],
    sources: [SRC_PL, SRC_OWNER, SRC_MANUAL4],
  },
  R3: {
    id: 'R3', kind: 'solution', title: 'Plan: swap na 14-bolt SF 6-śrubowy', short: 'Dawca z tym samym przełożeniem, odświeżenie na ziemi, koła zostają.',
    graphic: 'swap-14bolt',
    sections: [{ heading: 'Plan', steps: [
      'Znajdź dawcę SF 6-śrubowego z przełożeniem równym przodowi; otwórz pokrywę przed zakupem, zmierz szerokość i bębny.',
      'Bierz komplet: most, U-bolty, płyty, linki postojowego; zmierz jarzmo wału i dobierz krzyżak konwersyjny, jeśli trzeba.',
      'Na ziemi: uszczelniacze półosi, cylinderki, szczęki/bębny, olej, odpowietrznik, przewód hamulcowy.',
      'Montaż z pomocnikiem, regulacja bębnów i linek, odpowietrzenie, test bez przyczepy, potem z przyczepą na krótkiej trasie.',
      'Pamiętaj: limit w dowodzie bez zmian (O3); zysk to zapas mechaniczny i hamulce.',
    ] }],
    partIds: ['uszczelka-14sf', 'uszczelniacze-polosi', 'cylinderki-hamulcowe', 'ubolty-14bolt', 'olej-mostu'],
    links: [{ href: '/poradniki/tylny-most', label: 'Przewodnik: tylny most i G80' }],
    answers: [{ label: 'Checklista dawcy', next: 'C10' }],
    sources: [SRC_FORUM, SRC_MANUAL1],
  },
  R4: {
    id: 'R4', kind: 'solution', title: 'Plan: 14-bolt FF 8-śrubowy — albo odpuść', short: 'FF ma sens przy ciężkiej pracy i zgodzie na koła 8-śrubowe; inaczej SF albo sprawny 10-bolt.',
    sections: [{ heading: 'Decyzja', bullets: [
      'FF 10,5 wybierz, gdy auto jest 2500/3500, koła 8-śrubowe już masz, a przyczepa/praca naprawdę obciąża most.',
      'Do 1500 z kołami 6-śrubowymi FF zwykle dokłada masę i koszty kół bez proporcjonalnej korzyści; SF 6-śrubowy jest proporcjonalny.',
      'Sprawny 10-bolt z dobrym olejem, chłodzeniem skrzyni i hamulcami holuje w granicach dowodu bez swapu; swap nie jest obowiązkowy do legalnego holowania.',
    ] }],
    links: [
      { href: '/poradniki/tylny-most', label: 'Przewodnik: tylny most i G80' },
      { href: '/poradniki/felgi-opony', label: 'Przewodnik: felgi i opony' },
    ],
    answers: [
      { label: 'Plan: SF 6-śrubowy', next: 'R3' },
      { label: 'SF kontra FF w szczegółach', next: 'C9' },
    ],
    sources: [SRC_MANUAL1, SRC_FORUM],
  },
  R5: {
    id: 'R5', kind: 'solution', title: 'Plan: elektryka przyczepy PL krok po kroku', short: 'Z wiązki USA do gniazda 7/13-pin z osobnym stopem i dedykowaną masą.',
    graphic: 'hak-wiazka',
    sections: [{ heading: 'Plan', steps: [
      'Zidentyfikuj przewody wiązki USA wg manuala (kolory w C4) i sprawdź je próbnikiem pod obciążeniem, nie samym multimetrem.',
      'Rozdziel stop od kierunkowskazów konwerterem albo osobnym sygnałem stop; europejskie gniazdo wymaga osobnych obwodów.',
      'Zamontuj gniazdo 7-pin (światła) albo 13-pin (kemping: cofanie, stałe i załączane zasilanie z zabezpieczeniami).',
      'Masę poprowadź dedykowanym przewodem o właściwym przekroju; zasilanie stałe zabezpiecz przy źródle.',
      'Przetestuj wszystkie obwody testerem i z prawdziwą przyczepą, także przy włączonych światłach i hamulcu naraz.',
    ] }],
    partIds: ['gniazdo-13pin', 'gniazdo-7pin'],
    toolNames: ['Multimetr + próbnik 12 V', 'Tester gniazda przyczepy 7/13-pin'],
    links: [{ href: '/poradniki/elektryka-masy', label: 'Przewodnik: elektryka i masy' }],
    answers: [{ label: 'Checklista przed wyjazdem', next: 'R6' }],
    sources: [SRC_MANUAL4, SRC_PIN],
  },
  R6: {
    id: 'R6', kind: 'solution', title: 'Checklista przed wyjazdem z przyczepą', short: 'Zaczep, linka, wtyczka, światła, nacisk, ciśnienia, płyny, dokumenty.',
    sections: [{ heading: 'Przed ruszeniem', steps: [
      'Dokumenty: dowód auta z wpisem haka i O.1/O.2, dowód przyczepy, prawo jazdy właściwej kategorii, ubezpieczenie przyczepy.',
      'Zaczep zamknięty i zabezpieczony, linka hamulca najazdowego poprawnie zapięta, koło podporowe podniesione i zablokowane.',
      'Wtyczka, wszystkie światła przyczepy, lusterka dodatkowe ustawione na boki przyczepy.',
      'Nacisk na hak, załadunek przed osią, ciśnienia opon auta i przyczepy, moment nakrętek kół, zapasy i klucz.',
      'Poziomy: płyn chłodniczy, ATF, płyn hamulcowy; brak wycieków pod autem i przy moście.',
      'Po 5–10 km postój kontrolny: zaczep, wtyczka, temperatura piast przyczepy, naciąg pasów ładunku.',
    ] }],
    toolNames: ['Manometr do opon', 'Tester gniazda przyczepy 7/13-pin', 'Waga nacisku na hak (tongue weight scale)'],
    links: [
      { href: '/diagnoza', label: 'Diagnoza objawów' },
      { href: '/poradniki/gdzie-kupic', label: 'Gdzie kupić części' },
    ],
    answers: [{ label: 'Problem w drodze', next: 'A7' }],
    sources: [SRC_PL, SRC_OWNER],
  },
};
