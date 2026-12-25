import type { GuideGraphic, GuideNode, GuidePart, GuideTool, GuideValue } from './guide-tree';
import { canonicalGuidePart } from './parts-canonical';

/**
 * Przewodnik Rozruch i ładowanie — drzewko decyzyjne dla GMT400
 * (benzyna 4.3 L35 / 5.0 L30 / 5.7 L31 / 7.4 L29, z notami o dieslu 6.5).
 * Treść własnymi słowami; przy wartościach dokument i strona manuala
 * GM 1999 tom 2, rozdział Engine Electrical (s. 6-732–6-843).
 * Ceny świadomie nie są pokazywane. Jeden zweryfikowany ASIN z rejestru kanonicznego (bolty klem Dorman 60307); pozostałe linki
 * afiliacyjne prowadzą do wyszukiwania Amazon po nazwie/numerze;
 * akumulator dobrano z tabeli manuala, resztę „zweryfikuj po VIN/RPO”.
 */

export const ROZRUCH_GRAPHICS: Record<string, GuideGraphic> = {
  uklad: {
    id: 'uklad',
    src: '/rozruch-illustrations/uklad-rozruchu.svg',
    alt: 'Ilustracja techniczna układu rozruchu GMT400: akumulator grupy 78 z klemami bocznymi, przewód dodatni do solenoidu rozrusznika PG260, masa silnika, stacyjka i przełącznik P/N w obwodzie sterowania',
    plate: 'UKŁAD ROZRUCHU',
    view: 'Widok ogólny',
    caption: 'Stacyjka przez bezpiecznik CRANK i przełącznik P/N (albo sprzęgła) załącza przekaźnik rozrusznika, a ten solenoid; prąd główny płynie grubym przewodem z akumulatora. Akumulator fabryczny to grupa 78, 600 CCA, RC 115 min (tom 2, s. 6-733, 6-837–6-838).',
    legend: ['Akumulator gr. 78, klemy boczne', 'Rozrusznik PG260 i solenoid', 'Stacyjka, bezpiecznik CRANK, przełącznik P/N', 'Przewód masy silnika'],
  },
  alternator: {
    id: 'alternator',
    src: '/rozruch-illustrations/alternator-przekroj.svg',
    alt: 'Ilustracja techniczna przekroju alternatora CS144: wirnik z uzwojeniem wzbudzenia, stojan, mostek prostowniczy z regulatorem napięcia, koło pasowe i zacisk B+',
    plate: 'ALTERNATOR CS144',
    view: 'Przekrój',
    caption: 'Wirnik tworzy pole magnetyczne, stojan prąd przemienny, mostek prostuje go na stały, a regulator pulsacyjnie steruje prądem wirnika ok. 400 razy na sekundę. CS130D/CS144 mają 100–140 A zależnie od RPO K60/K68/KW2/KG9 (tom 2, s. 6-733, 6-840–6-842).',
    legend: ['Wirnik i uzwojenie wzbudzenia', 'Stojan (130/144 mm)', 'Prostownik i regulator', 'Koło pasowe i pasek'],
  },
  spadki: {
    id: 'spadki',
    src: '/rozruch-illustrations/spadki-napiecia.svg',
    alt: 'Ilustracja techniczna pomiaru spadków napięcia przy rozruchu: multimetr między klemą akumulatora a zaciskiem rozrusznika oraz między masą akumulatora a blokiem silnika podczas kręcenia',
    plate: 'SPADKI NAPIĘCIA',
    view: 'Diagnostyka',
    caption: 'Pomiar pod obciążeniem rozrusznika mówi prawdę o kablach: spadek na przewodzie dodatnim i na masie ma być poniżej 0,5 V, a napięcie na akumulatorze po 15 s kręcenia powyżej 9,5 V (tom 2, s. 6-759).',
    legend: ['Klema dodatnia akumulatora', 'Zacisk B solenoidu rozrusznika', 'Multimetr V DC pod obciążeniem', 'Blok silnika — punkt masy'],
  },
  pobor: {
    id: 'pobor',
    src: '/rozruch-illustrations/pobor-postojowy.svg',
    alt: 'Ilustracja techniczna pomiaru poboru prądu na postoju: amperomierz szeregowo w przewodzie masowym akumulatora, skrzynka bezpieczników i zegar uśpienia modułów 20 minut',
    plate: 'POBÓR NA POSTOJU',
    view: 'Diagnostyka',
    caption: 'Amperomierz szeregowo w masie, po uśpieniu modułów (20 minut). Limit manuala to pojemność rezerwowa podzielona przez 4 — dla RC 115 min ok. 29 mA; obwód namierzasz wyjmowaniem bezpieczników po jednym (tom 2, s. 6-756–6-757).',
    legend: ['Akumulator i przewód masowy', 'Amperomierz szeregowo (mA)', 'Skrzynka bezpieczników', 'Uśpienie modułów 20 min'],
  },
};

export const ROZRUCH_PARTS: GuidePart[] = [
  {
    id: 'akumulator-78', name: 'Akumulator grupa 78, klemy boczne, min. 600 CCA', number: 'grupa 78 · 600 CCA',
    fitment: 'benzyna 4.3/5.0/5.7/7.4 i diesel 6.5 wg tabeli manuala; mocniejsze wersje 690–770 CCA (Z56/YF2) — zweryfikuj RPO i VIN',
    note: 'Tabela manuala: OE 600 CCA, RC 115 min, prąd testu obciążeniowego 300 A, zamiennik katalogowy 78-6YR (tom 2, s. 6-733).',
    search: 'group 78 side terminal battery 600 CCA',
  },
  {
    id: 'rozrusznik-pg260', name: 'Rozrusznik PG260 (benzyna)', number: 'rozrusznik PG260',
    fitment: 'silniki benzynowe GMT400 — dobierz po silniku i VIN; diesel ma inny rozrusznik 28-MT',
    note: 'Śruby mocowania PG260 43 N·m (tom 2, s. 6-732). Test bez obciążenia przy 10 V: 47–70 A, 6500–11000 obr./min (s. 6-733).',
    search: 'PG260 starter motor 5.7 Vortec Suburban',
  },
  {
    id: 'alternator-cs', name: 'Alternator CS130D / CS144 wg RPO', number: 'CS130D / CS144',
    fitment: 'K60 100 A, K68 105 A (CS130D); KW2 124 A, KG9 140 A (CS144) — sprawdź naklejkę RPO i VIN',
    note: 'Zacisk B+ 20 N·m; wsporniki zależą od silnika (tom 2, s. 6-732). CS130D manual każe wymieniać w całości, CS144 jest naprawialny (s. 6-760, 6-841).',
    search: 'CS144 alternator 140 amp GM truck',
  },
  {
    id: 'kable-akumulatora', name: 'Kable akumulatora z klemami bocznymi', number: 'kable akumulatora side terminal',
    fitment: 'dobierz długość i przekrój po silniku i roczniku — zweryfikuj po VIN',
    note: 'Spadek napięcia na kablu przy kręceniu powyżej 0,5 V to wskazanie wymiany kabla, nie czyszczenia w nieskończoność (tom 2, s. 6-759).',
    search: 'side terminal battery cable GM truck',
  },
  {
    id: 'tasma-masy', name: 'Taśma / przewód masy silnika i nadwozia', number: 'ground strap GM',
    fitment: 'dobierz po miejscu montażu (silnik–rama, silnik–nadwozie) i VIN',
    note: 'Słabe masy manual wymienia wśród przyczyn awarii akumulatora i ładowania (tom 2, s. 6-748). Czyść do gołego metalu, zabezpiecz po montażu.',
    search: 'engine ground strap braided GM',
  },
  canonicalGuidePart('bolty-klem-60307', { id: 'bolty-klem', note: 'Procedura manuala: dokręcenie 15 N·m, odkręcanie kontrolne 10–20 N·m (tom 2, s. 6-773); opis na s. 6-840 podaje 12 N·m — rozbieżność manuala, nie przeciągaj gwintu w ołowiu. Zmierz długość starych boltów przed zakupem.' }),
  {
    id: 'pasek', name: 'Pasek napędowy (serpentynowy)', number: 'pasek wg silnika i osprzętu',
    fitment: 'dobierz po silniku, klimatyzacji i roczniku — zweryfikuj po VIN',
    note: 'Ślizgający pasek manual wymienia wśród przyczyn niedoładowania (tom 2, s. 6-748). Hałas alternatora najpierw sprawdź na pasku i śrubach (s. 6-760).',
    search: 'serpentine belt 5.7 Vortec 1999',
  },
  {
    id: 'napinacz', name: 'Napinacz paska napędowego', number: 'napinacz paska wg silnika',
    fitment: 'dobierz po silniku i VIN',
    note: 'Słaby napinacz daje piski przy obciążeniu alternatora i niedoładowanie na wolnych obrotach — hipoteza do potwierdzenia obserwacją paska i napięcia ładowania.',
    search: 'belt tensioner 5.7 Vortec GMT400',
  },
  {
    id: 'regulator', name: 'Regulator napięcia alternatora CS', number: 'regulator CS130D/CS144',
    fitment: 'tylko do naprawialnego CS144 i po potwierdzeniu diagnozy — dobierz po modelu alternatora',
    note: 'Regulator steruje prądem wirnika pulsacyjnie ok. 400 Hz; zacisk L musi iść przez kontrolkę albo rezystor, inaczej regulator ulegnie zniszczeniu (tom 2, s. 6-841, 6-762).',
    search: 'CS144 voltage regulator',
  },
  {
    id: 'przekaznik-rozrusznika', name: 'Przekaźnik rozrusznika', number: 'przekaźnik rozrusznika wg rocznika',
    fitment: 'dobierz po roczniku i VIN; masa przekaźnika G105 wg manuala 1999',
    note: 'Obwód: stacyjka → bezpiecznik CRANK → przełącznik P/N albo sprzęgła → cewka przekaźnika → solenoid (tom 2, s. 6-837–6-838).',
    search: 'starter relay GM truck GMT400',
  },
];

export const ROZRUCH_TOOLS: GuideTool[] = [
  { name: 'Multimetr cyfrowy', search: 'digital multimeter automotive', note: 'Manualowy J 39200: napięcia, spadki 0,5 V, pobór postojowy w mA (tom 2, s. 6-756, 6-759).' },
  { name: 'Tester obciążeniowy akumulatora (carbon pile)', search: 'battery load tester carbon pile 500 amp', note: 'Test 300 A przez 15 s dla akumulatora 600 CCA; minimum napięcia zależy od temperatury (tom 2, s. 6-733, 6-755).' },
  { name: 'Cęgi prądowe DC', search: 'DC clamp meter automotive', note: 'Prąd rozrusznika i alternatora bez rozpinania obwodu; wydajność alternatora w teście obciążeniowym (tom 2, s. 6-733, 6-761).' },
  { name: 'Prostownik / ładowarka akumulatorowa', search: 'car battery charger maintainer', note: 'Nie ładuj zamarzniętego ani z żółtą kropką hydrometru; po ładowaniu test obciążeniowy (tom 2, s. 6-775–6-776).' },
  { name: 'Szczotka do klem i zacisków', search: 'battery terminal cleaning brush', note: 'Czyszczenie klem i zacisków szczotką drucianą przed dokręceniem (tom 2, s. 6-773).' },
  { name: 'Klucz dynamometryczny ok. 10–60 N·m', search: 'torque wrench 10-60 Nm', note: 'Klemy 15 N·m, mocowanie akumulatora 23 N·m, rozrusznik 43 N·m, B+ alternatora 20 N·m (tom 2, s. 6-732, 6-773).' },
  { name: 'Przewody rozruchowe (jump cables) o dużym przekroju', search: 'heavy duty jumper cables', note: 'Awaryjny rozruch wg procedury manuala; zapłon wyłączony przy podłączaniu (tom 2, s. 6-775, 6-778).' },
  { name: 'Tester akumulatora / alternatora (elektroniczny)', search: 'battery alternator tester conductance', note: 'Szybki przesiew; wynik graniczny potwierdź testem obciążeniowym z manuala, nie samym testerem.' },
];

const GM99_2 = 'Manual serwisowy GM 1999 C/K Truck, tom 2 (GMT/99-CK-2)';

export const ROZRUCH_VALUES: GuideValue[] = [
  { label: 'Akumulator fabryczny', value: 'grupa 78, 600 CCA, RC 115 min; wersje mocniejsze 690–770 CCA; test obciążeniowy 300 A', source: 'GM 1999 tom 2, s. 6-733' },
  { label: 'Test obciążeniowy akumulatora', value: '300 A przez 15 s; napięcie po 15 s nie niżej niż minimum dla temperatury: 9,6 V przy ≥21 °C, 9,1 V przy 0 °C, 8,5 V przy −18 °C', source: 'GM 1999 tom 2, s. 6-733, 6-755' },
  { label: 'Napięcie spoczynkowe (zielona kropka)', value: '12 V lub więcej; poniżej 12 V bez świeżego rozładowania akumulator do wymiany', source: 'GM 1999 tom 2, s. 6-755' },
  { label: 'Kontrola ładowania (zegary)', value: 'zapłon RUN: kontrolka świeci, 12–14 V; silnik pracuje: kontrolka gaśnie, 13–16 V także przy światłach, ogrzewaniu szyby i dmuchawie HI przy 2500 obr./min przez 2 min', source: 'GM 1999 tom 2, s. 6-748' },
  { label: 'Ładowanie przy 2500 obr./min', value: '13–16 V na zaciskach akumulatora, bez odbiorników i po naprawie tak samo', source: 'GM 1999 tom 2, s. 6-757–6-758' },
  { label: 'Spadki napięcia przy kręceniu', value: 'na akumulatorze po 15 s kręcenia powyżej 9,5 V; spadek masa–blok i plus–solenoid poniżej 0,5 V każdy', source: 'GM 1999 tom 2, s. 6-759' },
  { label: 'Pobór prądu na postoju', value: 'limit = RC/4 w mA (RC 115 → ok. 29 mA) po 20 min uśpienia modułów; bezpiecznik PCM/VCM ma obniżyć pobór o mniej niż 10 mA', source: 'GM 1999 tom 2, s. 6-756–6-757' },
  { label: 'Alternatory CS130D/CS144', value: 'K60 100 A (test 70 A), K68 105 A (73 A), KW2 124 A (86 A), KG9 140 A (98 A)', source: 'GM 1999 tom 2, s. 6-733' },
  { label: 'Test alternatora pod obciążeniem', value: '2500 obr./min, obciążenie do prądu testowego z tabeli; spadki B+–akumulator i obudowa–masa poniżej 0,5 V', source: 'GM 1999 tom 2, s. 6-761' },
  { label: 'Rozrusznik PG260 (benzyna), test bez obciążenia', value: 'przy 10 V: 47–70 A, 6500–11000 obr./min; diesel 28-MT: 125–190 A, 3000–5600 obr./min', source: 'GM 1999 tom 2, s. 6-733' },
  { label: 'Momenty: klemy i mocowanie akumulatora', value: 'bolty klem 15 N·m (opis s. 6-840: 12 N·m — rozbieżność manuala), mocowanie akumulatora 23 N·m', source: 'GM 1999 tom 2, s. 6-773, 6-777, 6-840' },
  { label: 'Momenty: rozrusznik i alternator', value: 'rozrusznik PG260 43 N·m, diesel 28-MT 50 N·m; zacisk B+ alternatora 20 N·m; wspornik dolny 5.0/5.7 50 N·m, górny 25 N·m', source: 'GM 1999 tom 2, s. 6-732' },
  { label: 'Obwód sterowania rozrusznika', value: 'stacyjka (IGN A) → bezpiecznik CRANK → przełącznik P/N albo sprzęgła → przekaźnik (masa G105) → solenoid', source: 'GM 1999 tom 2, s. 6-837–6-838' },
  { label: 'Regulator alternatora CS', value: 'pulsacyjne sterowanie prądem wirnika ok. 400 Hz; zacisk L przez kontrolkę/rezystor, bezpośrednie B+ na L niszczy regulator', source: 'GM 1999 tom 2, s. 6-841, 6-762' },
];

export const ROZRUCH_START = 'E0';

const L = {
  l31: { href: '/silniki/5-7-vortec-l31', label: 'Karta silnika L31 5.7 Vortec' },
  l29: { href: '/silniki/7-4-vortec-l29', label: 'Karta silnika L29 7.4 Vortec' },
  zaplon: { href: '/poradniki/zaplon', label: 'Przewodnik: zapłon Vortec' },
  paliwo: { href: '/poradniki/paliwo-csfi', label: 'Przewodnik: paliwo CSFI' },
  skrzynia: { href: '/poradniki/skrzynia-4l60e', label: 'Przewodnik: skrzynia 4L60-E' },
  chlodzenie: { href: '/poradniki/chlodzenie', label: 'Przewodnik: chłodzenie' },
  diagnoza: { href: '/diagnoza', label: 'Diagnoza objawów' },
  usterki: { href: '/usterki', label: 'Typowe usterki GMT400' },
  diyRozrusznik: { href: '/diy/wymiana-rozrusznika', label: 'DIY: wymiana rozrusznika (skrót)' },
  diyAlternator: { href: '/diy/wymiana-alternatora', label: 'DIY: wymiana alternatora (skrót)' },
  diyPasek: { href: '/diy/wymiana-paska-klinowego', label: 'DIY: wymiana paska napędowego' },
  schematy: { href: '/schematy', label: 'Schematy i bezpieczniki' },
  momenty: { href: '/momenty-dokrecania', label: 'Momenty dokręcania' },
  pojemnosci: { href: '/pojemnosci', label: 'Pojemności i płyny' },
  p0336: { href: '/kody-obd/p0336', label: 'Karta kodu P0336' },
  p0300: { href: '/kody-obd/p0300', label: 'Karta kodu P0300' },
};

export const ROZRUCH_NODES: Record<string, GuideNode> = {
  E0: {
    id: 'E0', kind: 'start',
    title: 'Co się dzieje przy rozruchu albo ładowaniu?',
    short: 'Wybierz objaw. Drzewko poprowadzi Cię pomiarami z manuala GM do przyczyny.',
    graphic: 'uklad',
    sections: [
      {
        heading: 'Zasada: mierz pod obciążeniem, nie zgaduj z objawu',
        body: [
          'Akumulator, kable, rozrusznik i alternator to jeden obwód: słaba masa imituje martwy akumulator, a niedoładowanie zabija nowy akumulator w tygodnie. Manual zaczyna od kontroli ładowania i rozruchu na zegarach oraz oględzin klem, a dopiero potem prowadzi do testów obciążeniowych (tom 2, s. 6-748–6-749).',
          'Zakres główny: benzyna 4.3 L35, 5.0 L30, 5.7 L31 i 7.4 L29, wartości z manuala GM 1999 tom 2. Diesel 6.5 ma inny rozrusznik i czasem drugi akumulator/alternator — osobny węzeł różnic.',
        ],
        bullets: [
          'Akumulator wytwarza wybuchowe gazy i zawiera kwas: okulary, bez ognia i iskier, nie pochylaj się nad nim (s. 6-749).',
          'Zapłon wyłączony przy podłączaniu kabli, prostownika i przewodów rozruchowych — inaczej ryzykujesz elektronikę (s. 6-775).',
          'Nie testuj obciążeniowo zamarzniętego akumulatora — wymień go (s. 6-755).',
          'Klemę ujemną zdejmuj pierwszą i zakładaj ostatnią.',
        ],
      },
    ],
    links: [L.l31, L.diagnoza, L.diyRozrusznik, L.diyAlternator, L.schematy],
    answers: [
      { label: 'Nie kręci, cisza / brak kliku solenoidu', next: 'A1' },
      { label: 'Klika, ale nie kręci / kręci wolno i ciężko', next: 'A2' },
      { label: 'Kręci normalnie, ale silnik nie odpala', next: 'A3' },
      { label: 'Akumulator pada na postoju / rano martwy', next: 'A4' },
      { label: 'Kontrolka ładowania świeci / voltomierz nisko albo wysoko', next: 'A5' },
      { label: 'Hałas rozrusznika albo alternatora, pisk paska', next: 'A6' },
      { label: 'Czy mogę jechać? Rozruch awaryjny z kabli', next: 'B1' },
      { label: 'Mam diesla 6.5 / 7.4 / 4.3 — co się różni?', next: 'Z1' },
      { label: 'Jak działają rozruch i ładowanie?', next: 'O1' },
    ],
    sources: [`${GM99_2}, s. 6-748–6-749 (kontrole wstępne), s. 6-837–6-842 (opis układów)`],
  },
  A1: {
    id: 'A1', kind: 'question',
    title: 'Nie kręci i nie klika — obwód sterowania czy zasilanie?',
    short: 'Solenoid nie dostaje sygnału START albo nie ma czym go zasilić.',
    graphic: 'uklad',
    sections: [
      {
        heading: 'Łańcuch sygnału START',
        body: [
          'Napięcie idzie ze stacyjki przez bezpiecznik CRANK do przełącznika zakresu skrzyni P/N (automat) albo sprzęgła (manual), dalej na cewkę przekaźnika rozrusznika z masą G105, a przekaźnik podaje napięcie na solenoid (tom 2, s. 6-837–6-838). Przerwa w dowolnym miejscu daje ciszę przy przekręcaniu kluczyka.',
          'Manualowa tabela „solenoid nie klika” mierzy napięcie kolejno na solenoidzie, gnieździe przekaźnika, przełączniku sprzęgła/P/N i stacyjce, porównując je z napięciem akumulatora (s. 6-766–6-768).',
        ],
        bullets: [
          'Najpierw rzeczy proste: dźwignia naprawdę w P/N, napięcie akumulatora, klemy czyste i dokręcone, bezpieczniki IGN A i CRANK.',
          'Spróbuj N zamiast P — ruszenie w N a nie w P wskazuje regulację przełącznika zakresu; hipoteza do potwierdzenia pomiarem napięcia za przełącznikiem.',
          'Brak napięcia na solenoidzie przy START to obwód sterowania; napięcie jest, a cisza — solenoid/rozrusznik albo masa obudowy.',
        ],
      },
    ],
    partIds: ['przekaznik-rozrusznika', 'bolty-klem'],
    toolNames: ['Multimetr cyfrowy'],
    links: [L.schematy, L.skrzynia, L.diagnoza],
    answers: [
      { label: 'Podstawy: napięcie, klemy, bezpieczniki', next: 'K1' },
      { label: 'Pomiar obwodu sterowania krok po kroku', next: 'T5' },
      { label: 'Naprawa: stacyjka, P/N, przekaźnik, wiązka', next: 'R8' },
      { label: 'Napięcie na solenoidzie jest — rozrusznik', next: 'R3' },
    ],
    sources: [`${GM99_2}, s. 6-837–6-838 (obwód), s. 6-766–6-768 (tabela diagnostyczna)`],
  },
  A2: {
    id: 'A2', kind: 'question',
    title: 'Klika, kręci wolno albo tylko raz — akumulator, kable czy rozrusznik?',
    short: 'Spadki napięcia pod obciążeniem rozstrzygają w dziesięć minut.',
    graphic: 'spadki',
    sections: [
      {
        heading: 'Trzy podejrzane, jeden pomiar',
        body: [
          'Manualowa tabela wolnego kręcenia: po 15 s kręcenia napięcie na akumulatorze ma być powyżej 9,5 V; spadek między masą akumulatora a blokiem silnika oraz między plusem a zaciskiem B solenoidu ma być poniżej 0,5 V każdy. Wynik wskazuje kolejno akumulator, kabel masowy, kabel dodatni albo rozrusznik (tom 2, s. 6-759).',
          'Jedno głośne kliknięcie i gaśnięcie zegarów to zwykle zapadanie napięcia pod obciążeniem: słaby akumulator albo opór na klemach/kablach. Szybkie klikanie przekaźnika/solenoidu to ten sam mechanizm przy niższym napięciu — wniosek z fizyki obwodu, potwierdź pomiarem.',
        ],
        bullets: [
          'Naładuj akumulator przed diagnozą — rozładowany akumulator fałszuje każdy pomiar.',
          'Klemy boczne korodują pod osłoną; oględziny z wierzchu nie wystarczą, zdejmij i oczyść (s. 6-773).',
          'Kręci wolno tylko na gorąco: opór kabli i rozrusznika rośnie z temperaturą — mierz spadki na gorąco, nie tylko rano.',
        ],
      },
    ],
    partIds: ['akumulator-78', 'kable-akumulatora', 'tasma-masy', 'rozrusznik-pg260'],
    toolNames: ['Multimetr cyfrowy', 'Tester obciążeniowy akumulatora (carbon pile)'],
    links: [L.diyRozrusznik, L.diagnoza, L.momenty],
    answers: [
      { label: 'Pomiar spadków napięcia krok po kroku', next: 'T2' },
      { label: 'Test obciążeniowy akumulatora', next: 'T1' },
      { label: 'Klemy, kable i masy — naprawa', next: 'R2' },
      { label: 'Rozrusznik do wymiany', next: 'R3' },
    ],
    sources: [`${GM99_2}, s. 6-759 (wolne kręcenie), s. 6-773 (klemy), s. 6-755 (test akumulatora)`],
  },
  A3: {
    id: 'A3', kind: 'question',
    title: 'Kręci normalnie, nie odpala — to już nie rozrusznik',
    short: 'Rozruch elektryczny działa; szukaj iskry, paliwa i kompresji.',
    sections: [
      {
        heading: 'Granica tego przewodnika',
        body: [
          'Jeśli rozrusznik kręci silnikiem z normalną prędkością, a napięcie przy kręceniu trzyma się powyżej 9,5 V, układ rozruchu swoje zrobił (tom 2, s. 6-759). Dalej manual prowadzi do diagnostyki „kręci, nie odpala” w sterowaniu silnika: iskra, paliwo, czujniki CKP/CMP, kompresja.',
          'Wyjątek elektryczny: napięcie tak niskie przy kręceniu, że komputer i cewka nie pracują poprawnie, albo masa silnika tak słaba, że czujniki widzą cuda. Dlatego jeden pomiar napięcia przy kręceniu warto zrobić, zanim przejdziesz do zapłonu.',
        ],
        bullets: [
          'Brak iskry / wypadanie zapłonów: przewodnik zapłonu Vortec.',
          'Ciśnienie paliwa CSFI 60–66 psi, pompa i regulator: przewodnik paliwa.',
          'Po wymianie rozrusznika kręci, ale nie odpala: sprawdź, czy nie uszkodziłeś wiązki czujnika położenia wału przy rozruszniku — hipoteza montażowa do oględzin.',
        ],
      },
    ],
    codes: ['P0336', 'P0300'],
    links: [L.zaplon, L.paliwo, L.p0336, L.diagnoza],
    answers: [
      { label: 'Zmierz napięcie przy kręceniu', next: 'T2' },
      { label: 'Podstawy elektryki jeszcze raz', next: 'K1' },
      { label: 'Kręci wolno jednak — akumulator, kable, rozrusznik', next: 'A2' },
    ],
    sources: [`${GM99_2}, s. 6-759 (granica rozruchu), s. 6-748 (kontrola rozruchu)`],
  },
  A4: {
    id: 'A4', kind: 'question',
    title: 'Akumulator pada na postoju — pobór, ładowanie czy sam akumulator?',
    short: 'Trzy przyczyny, trzy różne testy. Nie wymieniaj akumulatora w ciemno.',
    graphic: 'pobor',
    sections: [
      {
        heading: 'Rozdziel przyczyny',
        bullets: [
          'Pobór na postoju powyżej limitu RC/4 (dla RC 115 ok. 29 mA po uśpieniu modułów) rozładuje sprawny akumulator w dni (tom 2, s. 6-756–6-757).',
          'Niedoładowanie: krótkie trasy, ślizgający pasek, słaby alternator albo obciążenie większe niż wydajność alternatora po dokładkach — manualowa lista przyczyn (s. 6-748).',
          'Sam akumulator: test obciążeniowy po pełnym naładowaniu rozstrzyga; zielona kropka hydrometru to tylko gotowość do testu, nie dowód sprawności (s. 6-755, 6-840).',
          'Zostawione odbiorniki i długie postoje to też przyczyny z listy manuala — czasem diagnoza jest banalna (s. 6-748).',
        ],
      },
    ],
    partIds: ['akumulator-78', 'alternator-cs'],
    toolNames: ['Multimetr cyfrowy', 'Tester obciążeniowy akumulatora (carbon pile)'],
    links: [L.diagnoza, L.usterki, L.schematy],
    answers: [
      { label: 'Pomiar poboru prądu na postoju', next: 'T4' },
      { label: 'Test ładowania 13–16 V', next: 'T3' },
      { label: 'Test obciążeniowy akumulatora', next: 'T1' },
      { label: 'Namierz obwód poboru bezpiecznikami', next: 'R5' },
    ],
    sources: [`${GM99_2}, s. 6-748 (przyczyny), s. 6-756–6-757 (pobór), s. 6-755 (test)`],
  },
  A5: {
    id: 'A5', kind: 'question',
    title: 'Kontrolka ładowania / voltomierz — za nisko, za wysoko, czy kłamie?',
    short: '13–16 V przy pracującym silniku to norma manuala; reszta to diagnoza.',
    graphic: 'alternator',
    sections: [
      {
        heading: 'Kontrola manuala w czterech krokach',
        body: [
          'Zapłon RUN: kontrolka świeci, voltomierz 12–14 V. Po rozruchu kontrolka gaśnie, a napięcie trzyma 13–16 V na biegu jałowym oraz przy światłach, ogrzewaniu tylnej szyby i dmuchawie HI przy 2500 obr./min przez 2 minuty (tom 2, s. 6-748). Odchylenie kieruje do tabel: kontrolka zawsze świeci, kontrolka nie działa, alternator nie pracuje prawidłowo, akumulator niedo-/przeładowany (s. 6-757–6-763).',
          'Kontrolka świecąca pełną jasnością przy pracującym silniku oznacza stan ładowania albo napięcie za wysokie/za niskie (s. 6-841). Żółta kropka hydrometru akumulatora może wskazywać przeładowanie i każe sprawdzić układ ładowania (s. 6-840).',
        ],
        bullets: [
          'Voltomierz na desce porównaj z multimetrem na akumulatorze — zegar też potrafi kłamać (tabela s. 6-769).',
          'Napięcie powyżej 16 V: nie jeździj długo, przeładowanie niszczy akumulator i elektronikę; test stołowy manuala każe naprawiać alternator przy niekontrolowanym wzroście powyżej 16 V (s. 6-763).',
          'Ładowanie tylko na wysokich obrotach: pasek, koło pasowe, szczotki/pierścienie, spadki na kablach B+ i masie.',
        ],
      },
    ],
    partIds: ['alternator-cs', 'pasek', 'regulator'],
    toolNames: ['Multimetr cyfrowy', 'Cęgi prądowe DC'],
    links: [L.diyAlternator, L.diyPasek, L.diagnoza],
    answers: [
      { label: 'Test ładowania krok po kroku', next: 'T3' },
      { label: 'Wydajność alternatora pod obciążeniem', next: 'T6' },
      { label: 'Kontrolka i obwód L regulatora', next: 'R6' },
      { label: 'Alternator do wymiany', next: 'R4' },
    ],
    sources: [`${GM99_2}, s. 6-748 (kontrola), s. 6-757–6-763 (tabele), s. 6-841 (kontrolka)`],
  },
  A6: {
    id: 'A6', kind: 'question',
    title: 'Hałas rozrusznika albo alternatora',
    short: 'Wycie, zgrzyt i pisk mają różne źródła — manual je rozdziela.',
    sections: [
      {
        heading: 'Rozrusznik',
        bullets: [
          'Wysoki wycie podczas kręcenia przed odpaleniem: za duża odległość zębnika od koła zamachowego.',
          'Wycie po odpaleniu: za mała odległość, często mylone z zawieszaniem rozrusznika albo słabym solenoidem.',
          'Wycie jak syrena przy przytrzymanym rozruszniku: uszkodzone sprzęgło jednokierunkowe rozrusznika.',
          'Dudnienie/stuk przy wybiegu rozrusznika: krzywy albo niewyważony wirnik (tom 2, s. 6-764).',
        ],
      },
      {
        heading: 'Alternator i pasek',
        bullets: [
          'Hałas alternatora: luźny pasek, luźne śruby mocowania, luźny zacisk albo uszkodzony element wewnętrzny; przy sprawnym pasku i śrubach manual każe wymieniać alternator, a CS130 nie rozbierać (s. 6-760).',
          'Pisk tylko przy dużym obciążeniu elektrycznym albo skręcie: pasek/napinacz zanim alternator — potwierdź napięciem ładowania pod obciążeniem (T3).',
        ],
      },
    ],
    partIds: ['rozrusznik-pg260', 'alternator-cs', 'pasek', 'napinacz'],
    links: [L.diyRozrusznik, L.diyAlternator, L.diyPasek],
    answers: [
      { label: 'Rozrusznik: wymiana i regulacja', next: 'R3' },
      { label: 'Alternator: wymiana', next: 'R4' },
      { label: 'Pasek i napinacz', next: 'R7' },
      { label: 'Najpierw test ładowania', next: 'T3' },
    ],
    sources: [`${GM99_2}, s. 6-764 (hałas rozrusznika), s. 6-760 (hałas alternatora)`],
  },
  B1: {
    id: 'B1', kind: 'info',
    title: 'Czy mogę jechać? Rozruch awaryjny i ładowanie',
    short: 'Z kabli odpalisz, ale przyczyna zostaje. Przeładowanie to STOP.',
    level: 'każdy',
    sections: [
      {
        heading: 'Zasady bezpieczne',
        bullets: [
          'Rozruch z kabli wg procedury manuala (s. 6-778): okulary, bez iskier przy akumulatorze, zapłon wyłączony przy podłączaniu (s. 6-775). Po odpaleniu nie odłączaj akumulatora przy pracującym silniku „na próbę” — to nie jest test z manuala i grozi elektroniką; wniosek warsztatowy.',
          'Kontrolka ładowania świeci przy pracującym silniku: jedziesz na akumulatorze. Zasięg zależy od pojemności rezerwowej i odbiorników — wyłącz zbędne obciążenia i jedź do warsztatu, nie w trasę.',
          'Napięcie powyżej 16 V albo zapach kwasu/gotujący akumulator: STOP, zgaś silnik. Przeładowanie niszczy akumulator i może uszkodzić elektronikę (s. 6-763, 6-840).',
          'Po rozruchu awaryjnym naładuj akumulator prostownikiem i zrób test obciążeniowy; sama jazda krótkich odcinków go nie naładuje (s. 6-748, 6-775–6-776).',
          'Nie ładuj zamarzniętego akumulatora ani z żółtą/przezroczystą kropką hydrometru przy problemie z rozruchem — wymiana (s. 6-775).',
        ],
      },
    ],
    toolNames: ['Przewody rozruchowe (jump cables) o dużym przekroju', 'Prostownik / ładowarka akumulatorowa'],
    links: [L.diagnoza, L.usterki],
    answers: [
      { label: 'Ładowanie i test akumulatora', next: 'D4' },
      { label: 'Dlaczego padł na postoju', next: 'A4' },
      { label: 'Kontrolka ładowania', next: 'A5' },
    ],
    sources: [`${GM99_2}, s. 6-778 (rozruch awaryjny), s. 6-775–6-776 (ładowanie), s. 6-763 (16 V)`],
  },
  K1: {
    id: 'K1', kind: 'check',
    title: 'Podstawy: napięcie, klemy, bezpieczniki, oględziny',
    short: 'Kontrola rozruchu i ładowania z manuala, bez rozbierania.',
    level: 'każdy',
    graphic: 'uklad',
    sections: [
      {
        heading: 'Kontrola na zegarach (s. 6-748)',
        steps: [
          'Zapłon RUN: kontrolka akumulatora świeci, voltomierz 12–14 V.',
          'Rozruch: silnik odpala, kontrolka gaśnie, voltomierz 13–16 V.',
          'Bieg jałowy i obciążenie (światła, ogrzewanie szyby, dmuchawa HI) przy 2500 obr./min przez 2 min: nadal stabilne 13–16 V.',
          'Rozrusznik: zębnik załącza i rozłącza koło zamachowe bez hałasu (kontrola rozruchu, s. 6-748).',
        ],
      },
      {
        heading: 'Oględziny i klemy',
        bullets: [
          'Obudowa, taca i okolice akumulatora suche, bez pęknięć i kwasu; akumulator trzymany mocowaniem 23 N·m (s. 6-749, 6-777).',
          'Klemy: próba obrotu palcami; czyszczenie szczotką, dokręcenie boltów 15 N·m wg procedury (s. 6-773).',
          'Zielona kropka hydrometru = gotowy do testu; ciemna = naładuj i testuj; żółta/przezroczysta = niski elektrolit, sprawdź ładowanie, przy problemie z rozruchem wymień (s. 6-840).',
          'Bezpieczniki IGN A i CRANK, złącze alternatora, zacisk B+, masy silnika i nadwozia.',
          'Napięcie spoczynkowe na zaciskach: przy zielonej kropce 12 V lub więcej (s. 6-755).',
        ],
      },
    ],
    partIds: ['bolty-klem', 'akumulator-78'],
    toolNames: ['Multimetr cyfrowy', 'Szczotka do klem i zacisków'],
    links: [L.schematy, L.momenty, L.diagnoza],
    answers: [
      { label: 'Napięcie niskie — test akumulatora', next: 'T1' },
      { label: 'Ładowanie poza 13–16 V — test ładowania', next: 'T3' },
      { label: 'Klemy/kable/masy do naprawy', next: 'R2' },
      { label: 'Wszystko dobrze, objaw wraca na postoju', next: 'T4' },
    ],
    sources: [`${GM99_2}, s. 6-748–6-749, s. 6-773, s. 6-840`],
  },
  T1: {
    id: 'T1', kind: 'check',
    title: 'Test obciążeniowy akumulatora',
    short: '300 A przez 15 s i minimum napięcia zależne od temperatury.',
    level: 'z narzędziami',
    sections: [
      {
        heading: 'Procedura manuala własnymi słowami',
        steps: [
          'Oględziny obudowy; zielona kropka hydrometru = testuj, brak zielonej = najpierw naładuj, żółta/przezroczysta = wymień. Nie testuj zamarzniętego akumulatora.',
          'Napięcie na zaciskach: przy zielonej kropce 12 V lub więcej; poniżej 12 V bez świeżego rozładowania akumulator do wymiany.',
          'Po ładowaniu usuń ładunek powierzchniowy obciążeniem 300 A przez 15 s, odczekaj 15 s.',
          'Obciąż prądem testowym z tabeli (300 A dla 600 CCA) przez 15 s i odczytaj napięcie na końcu.',
          'Minimum: 9,6 V przy co najmniej 21 °C, 9,4 V przy 10 °C, 9,1 V przy 0 °C, 8,8 V przy −10 °C, 8,5 V przy −18 °C, 8,0 V poniżej (tom 2, s. 6-733, 6-755).',
        ],
      },
      {
        heading: 'Interpretacja',
        bullets: [
          'Powyżej minimum: akumulator wraca do służby; szukaj poboru albo niedoładowania.',
          'Poniżej minimum po pełnym naładowaniu: wymiana, nie „jeszcze jedno ładowanie”.',
          'Tester elektroniczny (konduktancja) to przesiew; wynik graniczny potwierdź testem obciążeniowym.',
        ],
      },
    ],
    partIds: ['akumulator-78'],
    toolNames: ['Tester obciążeniowy akumulatora (carbon pile)', 'Prostownik / ładowarka akumulatorowa', 'Multimetr cyfrowy'],
    links: [L.diagnoza, L.momenty],
    answers: [
      { label: 'Akumulator słaby — wymiana i ładowanie', next: 'R1' },
      { label: 'Akumulator dobry, pada na postoju — pobór', next: 'T4' },
      { label: 'Akumulator dobry, niedoładowany — ładowanie', next: 'T3' },
    ],
    sources: [`${GM99_2}, s. 6-755 (test), s. 6-733 (tabele)`],
  },
  T2: {
    id: 'T2', kind: 'check',
    title: 'Spadki napięcia przy kręceniu rozrusznikiem',
    short: '0,5 V na kabel, 9,5 V na akumulatorze — liczby manuala.',
    level: 'z narzędziami',
    graphic: 'spadki',
    sections: [
      {
        heading: 'Pomiary pod obciążeniem',
        steps: [
          'Akumulator naładowany. Kręć rozrusznikiem 15 s i mierz napięcie na zaciskach akumulatora: ma być powyżej 9,5 V. Poniżej — test obciążeniowy akumulatora (T1).',
          'Mierz między ujemnym zaciskiem akumulatora a blokiem silnika podczas kręcenia: powyżej 0,5 V oznacza kabel masowy do wymiany/naprawy.',
          'Mierz między dodatnim zaciskiem a zaciskiem B solenoidu rozrusznika podczas kręcenia: powyżej 0,5 V oznacza kabel dodatni do wymiany.',
          'Spadki w normie, napięcie trzyma, a kręci wolno: rozrusznik (manualowa kolejność tabeli, tom 2, s. 6-759).',
        ],
      },
      {
        heading: 'Uwagi praktyczne',
        bullets: [
          'Mierz na zaciskach akumulatora, nie na klemach — inaczej nie zobaczysz oporu samej klemy; potem powtórz na klemach, różnica wskazuje połączenie. Wniosek pomiarowy, nie tabela manuala.',
          'Zabezpiecz auto przed ruszeniem: P/N, hamulec postojowy, koła zablokowane; nie kręć dłużej, niż trzeba do odczytu.',
          'Pomiar na gorąco powtórz, jeśli objaw występuje tylko na gorąco.',
        ],
      },
    ],
    partIds: ['kable-akumulatora', 'tasma-masy', 'bolty-klem', 'rozrusznik-pg260'],
    toolNames: ['Multimetr cyfrowy', 'Cęgi prądowe DC'],
    links: [L.diyRozrusznik, L.momenty, L.diagnoza],
    answers: [
      { label: 'Spadek na masie albo plusie — kable i masy', next: 'R2' },
      { label: 'Napięcie na akumulatorze zapada — test akumulatora', next: 'T1' },
      { label: 'Spadki dobre, kręci wolno — rozrusznik', next: 'R3' },
    ],
    sources: [`${GM99_2}, s. 6-759 (tabela wolnego kręcenia)`],
  },
  T3: {
    id: 'T3', kind: 'check',
    title: 'Test ładowania: 13–16 V i spadki na kablach alternatora',
    short: 'Napięcie na akumulatorze, na B+ i na masie alternatora.',
    level: 'z narzędziami',
    graphic: 'alternator',
    sections: [
      {
        heading: 'Kolejność',
        steps: [
          'Odbiorniki wyłączone, silnik 2500 obr./min: napięcie na zaciskach akumulatora 13–16 V (tom 2, s. 6-757).',
          'Za nisko: sprawdź napięcie obwodu sterowania regulatora (CKT 225 z PCM, powyżej 12 V przy zapłonie RUN w tabeli manuala) i połączenia między plusem akumulatora a B+ alternatora oraz masą a obudową alternatora — czyszczenie i dokręcenie (s. 6-757–6-758).',
          'Za wysoko: sprawdź złącze alternatora i obwód sterowania; niekontrolowany wzrost powyżej 16 V to alternator/regulator (s. 6-758, 6-763).',
          'Pod obciążeniem testowym alternatora spadki B+–plus akumulatora i obudowa–masa mają być poniżej 0,5 V (s. 6-761).',
          'Po naprawie powtórz pomiar 2500 obr./min: 13–16 V kończy temat (s. 6-758).',
        ],
      },
      {
        heading: 'Pułapki',
        bullets: [
          'Rozładowany akumulator obniża napięcie ładowania i fałszuje test — naładuj go przed diagnozą alternatora.',
          'Pasek ślizgający pod obciążeniem daje ładowanie „czasem”; obserwuj pasek i napinacz przy włączonych odbiornikach.',
          'Kontrolka ładowania to część obwodu regulatora (zacisk L przez kontrolkę/rezystor), nie tylko informacja (s. 6-841).',
        ],
      },
    ],
    partIds: ['alternator-cs', 'pasek', 'napinacz', 'tasma-masy'],
    toolNames: ['Multimetr cyfrowy', 'Cęgi prądowe DC'],
    links: [L.diyAlternator, L.diyPasek, L.schematy],
    answers: [
      { label: 'Wydajność prądowa alternatora', next: 'T6' },
      { label: 'Kontrolka / obwód L / CKT 225', next: 'R6' },
      { label: 'Alternator do wymiany', next: 'R4' },
      { label: 'Pasek i napinacz', next: 'R7' },
    ],
    sources: [`${GM99_2}, s. 6-757–6-758, s. 6-761, s. 6-763`],
  },
  T4: {
    id: 'T4', kind: 'check',
    title: 'Pobór prądu na postoju (parasitic draw)',
    short: 'Limit RC/4 po 20 minutach uśpienia; dla RC 115 ok. 29 mA.',
    level: 'z narzędziami',
    graphic: 'pobor',
    sections: [
      {
        heading: 'Procedura manuala w skrócie',
        steps: [
          'Amperomierz szeregowo w przewodzie masowym, z zachowaniem ciągłości obwodu przez przełącznik testowy — przerwanie zasilania budzi moduły i fałszuje pomiar.',
          'Przejedź autem z włączonymi akcesoriami, zamknij drzwi, otwórz maskę wcześniej; moduły Class 2 usypiają do 20 minut, każde obudzenie resetuje timer (tom 2, s. 6-756).',
          'Zabezpiecz amperomierz bezpiecznikiem 10 A na czas podłączania; najpierw zakres 10 A, potem niższy dla odczytu w mA.',
          'Limit: pojemność rezerwowa RC podzielona przez 4 daje dopuszczalne mA — przykład manuala 90/4 = 22,5 mA; dla fabrycznego RC 115 to ok. 29 mA (s. 6-733, 6-756).',
          'Za wysoki pobór: wyjmuj bezpieczniki po jednym, zaczynając od stale zasilanych; bezpiecznik oświetlenia wnętrza wyjmij, żeby otwarte drzwi nie paliły amperomierza. Wyjęcie bezpiecznika PCM/VCM ma obniżyć pobór o mniej niż 10 mA (s. 6-757).',
          'Po naprawie powtórz cały pomiar (s. 6-757).',
        ],
      },
      {
        heading: 'Bezpieczeństwo',
        bullets: [
          'Nie przełączaj obwodu testowego przy pracującym silniku — uszkodzenie instalacji (s. 6-756).',
          'Nie otwieraj drzwi ani nie ruszaj klamek podczas pomiaru bez zabezpieczenia amperomierza.',
        ],
      },
    ],
    toolNames: ['Multimetr cyfrowy', 'Cęgi prądowe DC'],
    links: [L.schematy, L.diagnoza, L.usterki],
    answers: [
      { label: 'Pobór za wysoki — namierz obwód', next: 'R5' },
      { label: 'Pobór w normie — test akumulatora', next: 'T1' },
      { label: 'Pobór w normie — niedoładowanie', next: 'T3' },
    ],
    sources: [`${GM99_2}, s. 6-756–6-757 (pobór), s. 6-733 (RC)`],
  },
  T5: {
    id: 'T5', kind: 'check',
    title: 'Obwód sterowania rozrusznika: stacyjka, P/N, przekaźnik, solenoid',
    short: 'Napięcie START ma dojść do solenoidu; mierz je po drodze.',
    level: 'z narzędziami',
    graphic: 'uklad',
    sections: [
      {
        heading: 'Punkty pomiarowe z tabeli manuala',
        steps: [
          'Napięcie na zacisku solenoidu przy kluczyku w START: równe napięciu akumulatora albo szukaj przerwy wstecz.',
          'Gniazdo przekaźnika rozrusznika: zasilanie styków z IGN A i napięcie cewki po przełączniku P/N albo sprzęgła.',
          'Przełącznik P/N (automat) albo sprzęgła (manual): napięcie przed i za przełącznikiem w START.',
          'Stacyjka i bezpieczniki IGN A oraz CRANK; masa przekaźnika G105 (tom 2, s. 6-766–6-768, 6-837–6-838).',
          'Napięcie dochodzi do solenoidu, a solenoid milczy: masa obudowy rozrusznika i sam solenoid/rozrusznik.',
        ],
      },
      {
        heading: 'Zasady',
        bullets: [
          'Mierz pod obciążeniem obwodu (kluczyk w START), nie samą ciągłość — skorodowany styk pokaże 12 V bez obciążenia i zniknie pod prądem cewki. Wniosek pomiarowy.',
          'Nie zwieraj przekaźnika „na krótko” przy biegu innym niż P/N i bez hamulca — auto może ruszyć.',
        ],
      },
    ],
    partIds: ['przekaznik-rozrusznika', 'rozrusznik-pg260'],
    toolNames: ['Multimetr cyfrowy'],
    links: [L.schematy, L.skrzynia, L.diyRozrusznik],
    answers: [
      { label: 'Przerwa w obwodzie — naprawa sterowania', next: 'R8' },
      { label: 'Sygnał dochodzi — rozrusznik/solenoid', next: 'R3' },
      { label: 'Brak zasilania głównego — kable i masy', next: 'R2' },
    ],
    sources: [`${GM99_2}, s. 6-766–6-768, s. 6-837–6-838`],
  },
  T6: {
    id: 'T6', kind: 'check',
    title: 'Wydajność alternatora pod obciążeniem',
    short: 'Prąd testowy z tabeli RPO przy 2500 obr./min.',
    level: 'warsztat',
    graphic: 'alternator',
    sections: [
      {
        heading: 'Test obciążeniowy',
        steps: [
          'Akumulator sprawny i naładowany, pasek i śruby alternatora pewne, połączenia B+ i masy czyste.',
          'Obciążenie carbon pile na akumulatorze, cęgi prądowe na przewodzie wyjściowym alternatora, silnik 2500 obr./min.',
          'Zwiększaj obciążenie do prądu testowego z tabeli: K60 70 A, K68 73 A, KW2 86 A, KG9 98 A (tom 2, s. 6-733, 6-761).',
          'Przy prądzie testowym spadki B+–plus i obudowa–masa poniżej 0,5 V; większy spadek to kable/połączenia, nie alternator (s. 6-761).',
          'Test stołowy CS144: przy maks. wydajności utrzymać co najmniej 13 V, prąd w granicach 15 A od znamionowego; powyżej 16 V niekontrolowanie — naprawa/wymiana (s. 6-763).',
        ],
      },
      {
        heading: 'Interpretacja',
        bullets: [
          'Napięcie dobre bez obciążenia, załamuje się pod obciążeniem: diody prostownika, stojan, szczotki/pierścienie albo pasek.',
          'Brak ładowania przy sprawnym obwodzie L i B+: alternator; CS130D wymienia się w całości, CS144 jest naprawialny (s. 6-760, 6-841).',
        ],
      },
    ],
    partIds: ['alternator-cs', 'regulator', 'pasek'],
    toolNames: ['Tester obciążeniowy akumulatora (carbon pile)', 'Cęgi prądowe DC', 'Multimetr cyfrowy'],
    links: [L.diyAlternator, L.momenty],
    answers: [
      { label: 'Alternator słaby — wymiana', next: 'R4' },
      { label: 'Spadki na kablach — masy i B+', next: 'R2' },
      { label: 'Obwód L / regulator', next: 'R6' },
    ],
    sources: [`${GM99_2}, s. 6-733, s. 6-760–6-763`],
  },
  D1: {
    id: 'D1', kind: 'info',
    title: 'Akumulator: grupa 78, CCA, RC i klemy boczne',
    short: 'Dobieraj po tabeli manuala i RPO, nie po wymiarach „na oko”.',
    sections: [
      {
        heading: 'Parametry, które mają znaczenie',
        bullets: [
          'Fabrycznie grupa 78, klemy boczne, 600 CCA i RC 115 min dla większości wersji; mocniejsze opcje Z56/YF2 mają 690–770 CCA przy tym samym RC (tom 2, s. 6-733).',
          'CCA to prąd utrzymywany 30 s przy −18 °C przy co najmniej 7,2 V; RC to minuty rozładowania 25 A przy 27 °C do 10,5 V (s. 6-838–6-839).',
          'Akumulator pełni też rolę stabilizatora napięcia i bufora przy obciążeniu większym niż wydajność alternatora (s. 6-838) — jazda z odpiętym akumulatorem nie jest testem.',
          'Naładowany akumulator nie zamarznie do ok. −54 °C, przy zielonej kropce hydrometru do ok. −32 °C; rozładowany zamarza łatwo i zwykle ginie (s. 6-839).',
          'Większy CCA niż fabryczny nie szkodzi elektryce; mniejszy RC skraca czas jazdy bez ładowania i obniża dopuszczalny pobór postojowy RC/4.',
        ],
      },
      {
        heading: 'Szkoły doboru',
        body: [
          'Szkoła 1 — fabryczna: grupa 78 side terminal o parametrach z tabeli, bez przeróbek kabli. Szkoła 2 — większy akumulator / inne klemy z adapterami: ma sens przy dodatkowych odbiornikach, ale adaptery dokładają opór połączeń, a mocowanie i osłona muszą trzymać akumulator jak fabryczne (23 N·m, s. 6-777). Każdą przeróbkę potwierdź pomiarem spadków napięcia (T2), nie samym „kręci lepiej”.',
        ],
      },
    ],
    partIds: ['akumulator-78', 'bolty-klem', 'kable-akumulatora'],
    links: [L.momenty, L.diagnoza],
    answers: [
      { label: 'Test obecnego akumulatora', next: 'T1' },
      { label: 'Wymiana akumulatora', next: 'R1' },
      { label: 'Pobór postojowy a RC', next: 'T4' },
    ],
    sources: [`${GM99_2}, s. 6-733, s. 6-838–6-840, s. 6-777`],
  },
  D2: {
    id: 'D2', kind: 'info',
    title: 'Alternator CS130D czy CS144 — RPO rozstrzyga',
    short: '100–140 A zależnie od opcji; większy nie zawsze znaczy lepszy bez kabli.',
    graphic: 'alternator',
    sections: [
      {
        heading: 'Tabela manuala',
        bullets: [
          'CS130D: K60 100 A (5.0/5.7/6.5), K68 105 A (5.7/6.5). CS144: KW2 124 A (5.0/5.7/6.5/7.4), KG9 140 A (5.7/6.5/7.4); prądy testowe odpowiednio 70/73/86/98 A (tom 2, s. 6-733).',
          'Liczba 130/144 to średnica laminacji stojana w mm; CS144 jest większy i naprawialny, CS130 manual każe wymieniać w całości i nie rozbierać (s. 6-760, 6-840–6-841).',
          'Regulator pulsuje prądem wirnika ok. 400 Hz; zacisk L przez kontrolkę/rezystor, S może mierzyć napięcie w innym miejscu instalacji (s. 6-841).',
        ],
      },
      {
        heading: 'Upgrade — dwie szkoły',
        body: [
          'Szkoła 1: wymiana 1:1 po RPO, kable i zabezpieczenia zostają fabryczne. Szkoła 2: większy CS144 przy dodatkowych odbiornikach (wyciągarka, oświetlenie, audio) — ma sens tylko z grubszym przewodem B+ i masą oraz sprawdzeniem spadków pod obciążeniem (T6); sam większy alternator na cienkim kablu grzeje kabel, nie ładuje lepiej. To praktyka warsztatowa, nie zapis manuala; zabezpieczenie obwodu B+ dobieraj do kabla, nie do alternatora.',
        ],
      },
    ],
    partIds: ['alternator-cs', 'regulator', 'tasma-masy'],
    links: [L.diyAlternator, L.momenty, L.schematy],
    answers: [
      { label: 'Test wydajności obecnego alternatora', next: 'T6' },
      { label: 'Wymiana alternatora', next: 'R4' },
      { label: 'Ładowanie krok po kroku', next: 'T3' },
    ],
    sources: [`${GM99_2}, s. 6-733, s. 6-840–6-842, s. 6-760`],
  },
  D3: {
    id: 'D3', kind: 'info',
    title: 'Masy i kable — najtańsza „elektronika” w GMT400',
    short: 'Opór masy imituje usterki komputera, skrzyni i zapłonu.',
    graphic: 'spadki',
    sections: [
      {
        heading: 'Dlaczego masa boli wszędzie',
        body: [
          'Rozrusznik i alternator są masowane przez obudowę do silnika, a silnik łączy się z akumulatorem i nadwoziem kablami/taśmami masy. Słabe połączenie masy manual wymienia wśród przyczyn awarii akumulatora (tom 2, s. 6-748), a tabele ładowania każą czyścić połączenia B+ i masy przed wymianą alternatora (s. 6-758, 6-762).',
          'Pomiar rezystancji omomierzem przy małych prądach nie wykryje oporu, który przy 200 A rozrusznika zjada wolty. Dlatego manual mierzy spadek napięcia pod obciążeniem: poniżej 0,5 V na kabel (s. 6-759, 6-761).',
        ],
        bullets: [
          'Czyść do gołego metalu: klemy, końcówki kabli, punkty masy na silniku, ramie i nadwoziu; po montażu zabezpiecz przed korozją.',
          'Taśma masy z przerwanymi drucikami pod izolacją wygląda dobrze, a przewodzi źle — pomiar spadku rozstrzyga.',
          'Dodatkowa masa „na wszelki wypadek” bez pomiaru to szkoła warsztatowa; najpierw znajdź spadek, potem dokładaj kabel o przekroju dobranym do prądu rozrusznika.',
        ],
      },
    ],
    partIds: ['tasma-masy', 'kable-akumulatora', 'bolty-klem'],
    toolNames: ['Multimetr cyfrowy', 'Szczotka do klem i zacisków'],
    links: [L.skrzynia, L.zaplon, L.schematy],
    answers: [
      { label: 'Pomiar spadków przy kręceniu', next: 'T2' },
      { label: 'Naprawa klem, kabli i mas', next: 'R2' },
      { label: 'Spadki przy ładowaniu', next: 'T3' },
    ],
    sources: [`${GM99_2}, s. 6-748, s. 6-758–6-762`],
  },
  D4: {
    id: 'D4', kind: 'info',
    title: 'Ładowanie akumulatora prostownikiem i rozruch awaryjny',
    short: 'Czas ładowania liczy się z RC; zamarzniętego nie ładuj.',
    sections: [
      {
        heading: 'Ładowanie według manuala',
        bullets: [
          'Nie ładuj akumulatora z zieloną kropką, chyba że właśnie został rozładowany kręceniem; żółta/przezroczysta kropka przy problemie z rozruchem to wymiana; zamarzniętego nie ładuj (tom 2, s. 6-775).',
          'Zapłon wyłączony przy podłączaniu prostownika i kabli; w aucie plus prostownika do dodatniego zacisku w komorze silnika, minus do solidnej masy silnika, np. wspornika alternatora (s. 6-775).',
          'Czas: RC z etykiety to amperogodziny potrzebne do zielonej kropki; podziel RC przez prąd przyjmowany przez akumulator, żeby oszacować godziny. Brak zielonej kropki po ładunku równym dwukrotności RC oznacza wymianę (s. 6-776).',
          'Głęboko rozładowany akumulator przyjmuje na początku miliampery i może nie obudzić zabezpieczenia polaryzacji prostownika — manual przewiduje obejście tej funkcji (s. 6-776).',
          'Po ładowaniu zawsze test obciążeniowy (T1), nie sam odczyt napięcia.',
        ],
      },
      {
        heading: 'Rozruch awaryjny',
        body: [
          'Procedura awaryjna jest w manualu na s. 6-778: okulary, bez ognia i iskier, kwas zmywaj wodą i szukaj pomocy medycznej przy kontakcie z oczami/skórą. Po odpaleniu z kabli przyczyna rozładowania nadal istnieje — wróć do poboru (T4), ładowania (T3) albo testu akumulatora (T1).',
        ],
      },
    ],
    partIds: ['akumulator-78'],
    toolNames: ['Prostownik / ładowarka akumulatorowa', 'Przewody rozruchowe (jump cables) o dużym przekroju'],
    links: [L.diagnoza, L.usterki],
    answers: [
      { label: 'Test obciążeniowy po ładowaniu', next: 'T1' },
      { label: 'Dlaczego się rozładował — pobór', next: 'T4' },
      { label: 'Wymiana akumulatora', next: 'R1' },
    ],
    sources: [`${GM99_2}, s. 6-775–6-776, s. 6-778`],
  },
  Z1: {
    id: 'Z1', kind: 'info',
    title: 'Diesel 6.5, 7.4 i 4.3 — różnice rozruchu i ładowania',
    short: 'Inny rozrusznik diesla, czasem drugi akumulator i alternator.',
    sections: [
      {
        heading: 'Różnice z manuala 1999',
        bullets: [
          'Rozrusznik: benzyna PG260 (test bez obciążenia przy 10 V: 47–70 A), diesel 28-MT (125–190 A); śruby mocowania odpowiednio 43 N·m i 50 N·m (tom 2, s. 6-732–6-733).',
          'Akumulator: ta sama grupa 78 i 600 CCA w tabeli dla 4.3, 5.0, 5.7, 7.4 i 6.5; mocniejsze opcje Z56 (5.7) 770 CCA i YF2 (6.5) 690 CCA (s. 6-733).',
          'Auto może mieć więcej niż jeden akumulator zależnie od napędu i opcji (s. 6-838); diesel ma procedury alternatora pomocniczego i drugiego akumulatora — testuj każdy akumulator osobno po rozpięciu, inaczej sprawny maskuje martwy. Wniosek pomiarowy.',
          'Alternatory: CS130D K60/K68 i CS144 KW2/KG9 obejmują też 6.5 i 7.4 w tabeli; wsporniki alternatora różnią się momentami per silnik (s. 6-732–6-733).',
          '4.3 L35: brak rozdziału mechaniki tego silnika w manualu 1999 C/K, ale tabela akumulatora i alternatorów go obejmuje; momenty osprzętu 4.3 do zweryfikowania, nie zgadywane.',
        ],
      },
    ],
    links: [L.l31, L.l29, L.diagnoza],
    answers: [
      { label: 'Objawy jak w benzynie — wróć do startu', next: 'E0' },
      { label: 'Test akumulatora', next: 'T1' },
      { label: 'Test ładowania', next: 'T3' },
    ],
    sources: [`${GM99_2}, s. 6-732–6-733, s. 6-838`],
  },
  O1: {
    id: 'O1', kind: 'info',
    title: 'Jak działają rozruch i ładowanie w pięciu zdaniach',
    short: 'Akumulator kręci, alternator oddaje, regulator pilnuje napięcia.',
    graphic: 'alternator',
    sections: [
      {
        heading: 'Przepływ prądu i decyzji',
        body: [
          'Akumulator zasila rozrusznik grubym przewodem przez styki solenoidu, a obwód sterowania stacyjki, bezpiecznika CRANK, przełącznika P/N i przekaźnika decyduje tylko o załączeniu solenoidu (tom 2, s. 6-837–6-838). Po odpaleniu alternator CS wytwarza prąd przemienny w stojanie, prostuje go mostkiem i zasila instalację oraz ładuje akumulator, a regulator pulsacyjnie steruje prądem wirnika ok. 400 Hz, trzymając napięcie w zakresie kontroli 13–16 V (s. 6-748, 6-840–6-842).',
          'Akumulator jest jednocześnie stabilizatorem napięcia i buforem, gdy obciążenie przekracza wydajność alternatora (s. 6-838). Dlatego słaby akumulator, słaba masa i słaby alternator dają podobne objawy i trzeba je rozdzielić pomiarami pod obciążeniem.',
        ],
        bullets: [
          'Kontrolka ładowania jest częścią obwodu wzbudzenia regulatora (zacisk L), nie tylko lampką (s. 6-841).',
          'Spadek napięcia na kablu powyżej 0,5 V przy kręceniu albo ładowaniu to kabel/połączenie, nie elektronika (s. 6-759, 6-761).',
        ],
      },
    ],
    links: [L.l31, L.schematy, L.diagnoza],
    answers: [
      { label: 'Wybierz objaw', next: 'E0' },
      { label: 'Akumulator: dobór i parametry', next: 'D1' },
      { label: 'Alternator: CS130D czy CS144', next: 'D2' },
    ],
    sources: [`${GM99_2}, s. 6-837–6-842, s. 6-748`],
  },
  R1: {
    id: 'R1', kind: 'solution',
    title: 'Wymiana i ładowanie akumulatora',
    short: 'Grupa 78, mocowanie 23 N·m, klemy 15 N·m, test po montażu.',
    level: 'każdy',
    sections: [
      {
        heading: 'Wymiana według manuala',
        steps: [
          'Zdejmij najpierw kabel ujemny, potem dodatni; odkręć mocowanie akumulatora i wyjmij go z tacy.',
          'Oględziny kabli, złączy i tacy; korozję oczyść, ciała obce usuń, przyczynę uszkodzeń napraw (tom 2, s. 6-777).',
          'Nowy akumulator grupa 78 o parametrach co najmniej z tabeli (600 CCA, RC 115) albo mocniejszy wg RPO; mocowanie dokręć 23 N·m.',
          'Podłącz najpierw plus, potem minus; bolty klem 15 N·m wg procedury (opis s. 6-840 podaje 12 N·m — nie przeciągaj).',
          'Ustaw zegar i radio; sprawdź ładowanie 13–16 V i pobór postojowy, inaczej nowy akumulator podzieli los starego.',
        ],
      },
    ],
    partIds: ['akumulator-78', 'bolty-klem'],
    toolNames: ['Szczotka do klem i zacisków', 'Klucz dynamometryczny ok. 10–60 N·m', 'Multimetr cyfrowy'],
    links: [L.momenty, L.diagnoza],
    answers: [
      { label: 'Sprawdź ładowanie po wymianie', next: 'T3' },
      { label: 'Sprawdź pobór na postoju', next: 'T4' },
      { label: 'Ładowanie prostownikiem — zasady', next: 'D4' },
    ],
    sources: [`${GM99_2}, s. 6-777, s. 6-733, s. 6-773`],
  },
  R2: {
    id: 'R2', kind: 'solution',
    title: 'Klemy, kable i masy — naprawa połączeń',
    short: 'Czysty metal, właściwy moment, pomiar spadku po naprawie.',
    level: 'z narzędziami',
    graphic: 'spadki',
    sections: [
      {
        heading: 'Wykonanie',
        steps: [
          'Klemy: zdejmij, oczyść szczotką drucianą zaciski i końcówki kabli z utlenienia; sprawdź, czy bolt nie jest za długi i czy gwint w akumulatorze nie jest uszkodzony (tom 2, s. 6-773).',
          'Podłącz plus pierwszy, minus ostatni; bolty klem 15 N·m wg procedury manuala.',
          'Kabel ze spadkiem powyżej 0,5 V przy kręceniu wymień w całości o właściwym przekroju i długości; manualowa tabela wskazuje wymianę kabla masowego albo dodatniego zależnie od pomiaru (s. 6-759).',
          'Masy silnika/nadwozia: oczyść punkty do gołego metalu, wymień uszkodzoną taśmę, zabezpiecz połączenie po montażu.',
          'Połączenia B+ alternatora i masy obudowy alternatora oczyść i dokręć; zacisk B+ 20 N·m (s. 6-732, 6-758).',
          'Weryfikacja: powtórz pomiar spadków przy kręceniu i ładowania pod obciążeniem — poniżej 0,5 V na kabel.',
        ],
      },
    ],
    partIds: ['kable-akumulatora', 'tasma-masy', 'bolty-klem'],
    toolNames: ['Szczotka do klem i zacisków', 'Multimetr cyfrowy', 'Klucz dynamometryczny ok. 10–60 N·m'],
    links: [L.momenty, L.schematy, L.skrzynia],
    answers: [
      { label: 'Pomiar spadków jeszcze raz', next: 'T2' },
      { label: 'Test ładowania po naprawie mas', next: 'T3' },
      { label: 'Dlaczego masy bolą wszędzie', next: 'D3' },
    ],
    sources: [`${GM99_2}, s. 6-773, s. 6-759, s. 6-758, s. 6-732`],
  },
  R3: {
    id: 'R3', kind: 'solution',
    title: 'Rozrusznik PG260 — wymiana i weryfikacja',
    short: 'Śruby 43 N·m, najpierw spadki napięcia, potem demontaż.',
    level: 'z narzędziami',
    graphic: 'uklad',
    sections: [
      {
        heading: 'Zanim wymienisz',
        bullets: [
          'Akumulator po teście obciążeniowym sprawny, spadki na kablach poniżej 0,5 V, sygnał START dochodzi do solenoidu — dopiero wtedy rozrusznik jest winny (tom 2, s. 6-759, 6-766–6-769).',
          'Hałas zębnika to odległość od koła zamachowego albo sprzęgło jednokierunkowe, nie zawsze cały rozrusznik (s. 6-764).',
          'Test bez obciążenia PG260 przy 10 V: 47–70 A i 6500–11000 obr./min (s. 6-733) — dla rozrusznika zdjętego i zasilanego na stole.',
        ],
      },
      {
        heading: 'Wymiana w skrócie',
        steps: [
          'Odłącz minus akumulatora; zdejmij przewody z solenoidu, oznaczając je.',
          'Odkręć śruby mocowania, wyjmij rozrusznik; obejrzyj wieniec koła zamachowego przez otwór.',
          'Nowy/regenerowany PG260 dobrany po silniku i VIN; śruby mocowania 43 N·m (diesel 28-MT 50 N·m).',
          'Podłącz przewody, minus akumulatora na końcu; test rozruchu na zimno i na gorąco oraz pomiar napięcia przy kręceniu.',
        ],
      },
    ],
    partIds: ['rozrusznik-pg260', 'kable-akumulatora'],
    toolNames: ['Klucz dynamometryczny ok. 10–60 N·m', 'Multimetr cyfrowy'],
    links: [L.diyRozrusznik, L.momenty],
    answers: [
      { label: 'Spadki napięcia przed wymianą', next: 'T2' },
      { label: 'Obwód sterowania START', next: 'T5' },
      { label: 'Hałas rozrusznika — rozróżnienie', next: 'A6' },
    ],
    sources: [`${GM99_2}, s. 6-732–6-733, s. 6-759, s. 6-764`],
  },
  R4: {
    id: 'R4', kind: 'solution',
    title: 'Alternator CS130D/CS144 — wymiana',
    short: 'Po RPO, B+ 20 N·m, wsporniki per silnik, test po montażu.',
    level: 'z narzędziami',
    graphic: 'alternator',
    sections: [
      {
        heading: 'Zanim wymienisz',
        bullets: [
          'Ładowanie poza 13–16 V przy sprawnym akumulatorze, pasku, kablach B+/masy i obwodzie L — dopiero wtedy alternator (tom 2, s. 6-757–6-763).',
          'CS130D wymienia się w całości i nie rozbiera; CS144 jest naprawialny, ale regulator/dioda wymagają diagnozy, nie zgadywania (s. 6-760, 6-841).',
          'Dobierz po RPO: K60 100 A, K68 105 A, KW2 124 A, KG9 140 A (s. 6-733).',
        ],
      },
      {
        heading: 'Wymiana w skrócie',
        steps: [
          'Odłącz minus akumulatora; zdejmij pasek, złącze regulatora i przewód B+.',
          'Odkręć wsporniki; momenty zależą od silnika: dolny 5.0/5.7 50 N·m, 7.4 25 N·m, 6.5 23 N·m; górny 4.3/5.0/5.7/6.5 25 N·m, 7.4 50 N·m (s. 6-732).',
          'Zacisk B+ dokręć 20 N·m; koło pasowe alternatora 100 N·m, jeśli je przekładasz (s. 6-732).',
          'Pasek, napięcie ładowania 13–16 V przy 2500 obr./min i pod obciążeniem; kontrolka gaśnie po rozruchu.',
        ],
      },
    ],
    partIds: ['alternator-cs', 'pasek', 'regulator'],
    toolNames: ['Klucz dynamometryczny ok. 10–60 N·m', 'Multimetr cyfrowy', 'Cęgi prądowe DC'],
    links: [L.diyAlternator, L.diyPasek, L.momenty],
    answers: [
      { label: 'Test ładowania po wymianie', next: 'T3' },
      { label: 'Wydajność pod obciążeniem', next: 'T6' },
      { label: 'CS130D czy CS144 — dobór', next: 'D2' },
    ],
    sources: [`${GM99_2}, s. 6-732–6-733, s. 6-757–6-763`],
  },
  R5: {
    id: 'R5', kind: 'solution',
    title: 'Pobór na postoju — namierzanie obwodu bezpiecznikami',
    short: 'Bezpiecznik po bezpieczniku, aż pobór wróci pod limit RC/4.',
    level: 'z narzędziami',
    graphic: 'pobor',
    sections: [
      {
        heading: 'Metoda manuala',
        steps: [
          'Ustaw pomiar poboru jak w T4: amperomierz szeregowo, moduły uśpione 20 minut, limit RC/4 (RC 115 → ok. 29 mA).',
          'Wyjmuj bezpieczniki po jednym, zaczynając od stale zasilanych; przed otwarciem drzwi zabezpiecz amperomierz przełącznikiem testowym i wyjmij bezpiecznik oświetlenia wnętrza (tom 2, s. 6-757).',
          'Obwód, po którego bezpieczniku pobór spada do normy, jest winny; dalej schemat tego obwodu: moduł, przekaźnik sklejony, dokładka audio/alarm, zwarcie do masy.',
          'Bezpiecznik PCM/VCM: spadek mniejszy niż 10 mA jest normalny; większy wskazuje zwarcie do masy, manual każe sprawdzać pomarańczowe przewody i podłączone do nich elementy (s. 6-757).',
          'Po naprawie powtórz cały pomiar poboru i naładuj akumulator do pełna z testem obciążeniowym.',
        ],
      },
    ],
    toolNames: ['Multimetr cyfrowy', 'Cęgi prądowe DC'],
    links: [L.schematy, L.diagnoza, L.usterki],
    answers: [
      { label: 'Pomiar poboru krok po kroku', next: 'T4' },
      { label: 'Akumulator po rozładowaniach — test', next: 'T1' },
      { label: 'Ładowanie po naprawie', next: 'D4' },
    ],
    sources: [`${GM99_2}, s. 6-756–6-757`],
  },
  R6: {
    id: 'R6', kind: 'solution',
    title: 'Kontrolka ładowania, obwód L i sterowanie regulatora',
    short: 'Kontrolka jest częścią wzbudzenia; bezpośrednie B+ na L zabija regulator.',
    level: 'warsztat',
    sections: [
      {
        heading: 'Co manual rozdziela',
        bullets: [
          'Kontrolka świeci zawsze: odpięte złącze alternatora rozstrzyga, czy zwarcie do masy jest w obwodzie kontrolki, czy w alternatorze (tom 2, s. 6-758).',
          'Kontrolka nie świeci przy zapłonie: test zwarcia obwodu kontrolki do masy przy złączu alternatora, zasilanie zestawu wskaźników i sam alternator (s. 6-759).',
          'Niedo-/przeładowanie: obwód CKT 225 między PCM a alternatorem ma mieć powyżej 12 V w teście manuala; zwarcie/przerwa albo PCM, dopiero potem alternator (s. 6-757–6-758).',
          'Zacisk L musi iść przez kontrolkę albo rezystor; bezpośrednie napięcie akumulatora na L niszczy regulator i powoduje powtórną awarię — przed wymianą alternatora sprawdź ten obwód (s. 6-762, 6-841).',
        ],
      },
    ],
    partIds: ['regulator', 'alternator-cs'],
    toolNames: ['Multimetr cyfrowy'],
    links: [L.schematy, L.diyAlternator],
    answers: [
      { label: 'Test ładowania', next: 'T3' },
      { label: 'Alternator do wymiany po sprawdzeniu L', next: 'R4' },
      { label: 'Jak działa regulator CS', next: 'D2' },
    ],
    sources: [`${GM99_2}, s. 6-757–6-759, s. 6-762, s. 6-841`],
  },
  R7: {
    id: 'R7', kind: 'solution',
    title: 'Pasek napędowy i napinacz — cichy winowajca ładowania',
    short: 'Ślizgający pasek daje niedoładowanie i hałas alternatora.',
    level: 'z narzędziami',
    sections: [
      {
        heading: 'Diagnoza i wymiana',
        bullets: [
          'Ślizgający pasek manual wymienia wśród przyczyn awarii akumulatora, a luźny pasek wśród przyczyn hałasu alternatora (tom 2, s. 6-748, 6-760).',
          'Oględziny: pęknięcia, zeszklenie, olej/płyn na pasku, bicie kół, luz łożysk osprzętu, zakres pracy napinacza.',
          'Pasek dobieraj po silniku, klimatyzacji i roczniku; napinacz po silniku i VIN. Po wymianie test ładowania pod obciążeniem (T3), nie tylko cisza na biegu jałowym.',
          'Pisk po wymianie paska to zwykle koło pasowe osprzętu albo napinacz, nie „docieranie” — hipoteza do potwierdzenia nasłuchem i oględzinami.',
        ],
      },
    ],
    partIds: ['pasek', 'napinacz', 'alternator-cs'],
    toolNames: ['Multimetr cyfrowy'],
    links: [L.diyPasek, L.diyAlternator, L.chlodzenie],
    answers: [
      { label: 'Test ładowania pod obciążeniem', next: 'T3' },
      { label: 'Hałas alternatora czy paska', next: 'A6' },
      { label: 'Alternator do wymiany', next: 'R4' },
    ],
    sources: [`${GM99_2}, s. 6-748, s. 6-760`],
  },
  R8: {
    id: 'R8', kind: 'solution',
    title: 'Obwód sterowania START — stacyjka, P/N, przekaźnik, wiązka',
    short: 'Naprawiaj element wskazany pomiarem napięcia, nie komplet „na wszelki wypadek”.',
    level: 'z narzędziami',
    graphic: 'uklad',
    sections: [
      {
        heading: 'Naprawa według łańcucha',
        steps: [
          'Bezpieczniki IGN A i CRANK oraz zasilanie stacyjki; bezpiecznik palący się powtarzalnie oznacza zwarcie, nie „słaby bezpiecznik”.',
          'Przełącznik P/N: regulacja/wymiana, gdy napięcie START znika za przełącznikiem w P, a pojawia się w N albo po poruszeniu dźwignią.',
          'Przekaźnik rozrusznika: cewka, styki i masa G105; wymiana po pomiarze, dobór po roczniku i VIN (tom 2, s. 6-837–6-838).',
          'Wiązka: przetarcia, korozja złączy, naprawa lutowaniem i koszulką termokurczliwą; po naprawie pomiar napięcia na solenoidzie przy START równy napięciu akumulatora.',
          'Stacyjka: brak napięcia wyjściowego START przy sprawnym zasilaniu i bezpiecznikach — wymiana części elektrycznej stacyjki, nie całego zamka bez diagnozy.',
        ],
      },
    ],
    partIds: ['przekaznik-rozrusznika'],
    toolNames: ['Multimetr cyfrowy'],
    links: [L.schematy, L.skrzynia, L.diagnoza],
    answers: [
      { label: 'Pomiar obwodu sterowania', next: 'T5' },
      { label: 'Sygnał dochodzi, solenoid milczy', next: 'R3' },
      { label: 'Podstawy: bezpieczniki i klemy', next: 'K1' },
    ],
    sources: [`${GM99_2}, s. 6-766–6-768, s. 6-837–6-838`],
  },
};
