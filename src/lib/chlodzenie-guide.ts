import type { GuideGraphic, GuideNode, GuidePart, GuideTool, GuideValue } from './guide-tree';

/**
 * Przewodnik Chłodzenie i przegrzewanie — drzewko decyzyjne dla GMT400
 * (głównie Vortec 5.0 L30 / 5.7 L31 i 7.4 L29, z notami o 4.3 L35,
 * dieslu 6.5 i starszych TBI). Treść własnymi słowami; przy wartościach
 * dokument i strona manuala GM 1999 tom 2, rozdział Engine Cooling
 * (s. 6-668–6-731). Ceny świadomie nie są pokazywane. ASIN-ów nie podano —
 * wszystkie linki afiliacyjne prowadzą do wyszukiwania Amazon po numerze
 * części; numery z katalogu serwisu strony oznaczono fitmentem, resztę
 * „zweryfikuj po VIN”.
 */

export const CHLODZENIE_GRAPHICS: Record<string, GuideGraphic> = {
  uklad: {
    id: 'uklad',
    src: '/chlodzenie-illustrations/uklad-chlodzenia.svg',
    alt: 'Ilustracja techniczna układu chłodzenia V8 GMT400: chłodnica poprzeczna z korkiem ciśnieniowym, wentylator ze sprzęgłem wiskotycznym, pompa wody, węże górny i dolny, zbiorniczek wyrównawczy, strzałki obiegu płynu',
    plate: 'UKŁAD CHŁODZENIA V8',
    view: 'Widok ogólny',
    caption: 'Pompa tłoczy płyn przez blok i głowice; termostat otwiera drogę do chłodnicy, a wentylator ze sprzęgłem wiskotycznym ciągnie powietrze przez rdzeń. Korek 103 kPa podnosi temperaturę wrzenia do ok. 125 °C (tom 2, s. 6-727).',
    legend: ['Chłodnica z korkiem 103 kPa', 'Wentylator i sprzęgło wiskotyczne', 'Pompa wody i pasek', 'Zbiorniczek wyrównawczy'],
  },
  termostat: {
    id: 'termostat',
    src: '/chlodzenie-illustrations/termostat-przekroj.svg',
    alt: 'Ilustracja techniczna przekroju termostatu woskowego w obudowie: kapsuła woskowa, sprężyna, talerzyk zaworu, strzałki przepływu płynu do chłodnicy, detal wskaźnika temperatury',
    plate: 'TERMOSTAT — PRZEKRÓJ',
    view: 'Przekrój',
    caption: 'Wosk w kapsule rozszerza się z temperaturą i otwiera zawór przeciw sprężynie. Normalny zakres pracy wg manuala to 87–97 °C; zawór ma być w pełni otwarty ok. 15 °C powyżej temperatury nominalnej (tom 2, s. 6-679–6-681).',
    legend: ['Obudowa (króciec) termostatu', 'Kapsuła woskowa', 'Sprężyna i trzpień', 'Talerzyk zaworu i przepływ'],
  },
  sprzeglo: {
    id: 'sprzeglo',
    src: '/chlodzenie-illustrations/sprzeglo-wentylatora.svg',
    alt: 'Ilustracja techniczna sprzęgła wiskotycznego wentylatora przed chłodnicą z osłoną: łopatki wentylatora, spirala bimetaliczna, strzałki przepływu powietrza przez rdzeń chłodnicy',
    plate: 'SPRZĘGŁO WENTYLATORA',
    view: 'Diagnostyka',
    caption: 'Spirala bimetaliczna czuje temperaturę powietrza za chłodnicą i wpuszcza olej silikonowy do sprzęgła. Załączenie ma nastąpić przy 65–90 °C powietrza między chłodnicą a wentylatorem (tom 2, s. 6-681).',
    legend: ['Chłodnica i osłona wentylatora', 'Łopatki wentylatora', 'Sprzęgło wiskotyczne', 'Spirala bimetaliczna'],
  },
  test: {
    id: 'test',
    src: '/chlodzenie-illustrations/test-cisnieniowy.svg',
    alt: 'Ilustracja techniczna testu ciśnieniowego układu chłodzenia: ręczna pompka z manometrem na szyjce chłodnicy, węże, pompa wody i kropla wycieku przy połączeniu węża',
    plate: 'TEST CIŚNIENIOWY',
    view: 'Diagnostyka',
    caption: 'Manual zaczyna diagnostykę przegrzewania i ubytku płynu od utraty ciśnienia: tester na szyjkę, ciśnienie robocze, nigdy powyżej 138 kPa; korek osobno ma trzymać 103 kPa (tom 2, s. 6-677, 6-683–6-684).',
    legend: ['Tester ciśnienia z manometrem', 'Szyjka chłodnicy i korek', 'Węże i połączenia', 'Wyciek znaleziony pod ciśnieniem'],
  },
};

export const CHLODZENIE_PARTS: GuidePart[] = [
  {
    id: 'termostat-131-113', name: 'Termostat ACDelco 195 °F (91 °C)', number: 'ACDelco 131-113',
    fitment: 'C/K 1500 1996–1999 5.0/5.7 wg katalogu części strony — zweryfikuj po VIN',
    note: 'Nominalna temperatura fabryczna. Manual: normalny zakres pracy 87–97 °C (tom 2, s. 6-679). Niższy termostat to osobna szkoła — węzeł D2.',
    search: 'ACDelco 131-113 thermostat 195',
  },
  {
    id: 'pompa-252-711', name: 'Pompa wody ACDelco (GM 88926225)', number: 'ACDelco 252-711',
    fitment: '4.3/5.0/5.7 Vortec 1996–1999 wg katalogu części strony — zweryfikuj po VIN',
    note: 'Śruby pompy benzynowej 41 N·m (tom 2, s. 6-668). Uwaga na kierunek obrotu: pompa Vortec z paskiem serpentynowym nie jest zamienna ze starszymi pompami TBI.',
    asin: 'B000C9NPBA', search: 'ACDelco 252-711 water pump Vortec',
  },
  {
    id: 'korek-rc36', name: 'Korek chłodnicy ACDelco 103 kPa (15 psi)', number: 'ACDelco RC-36',
    fitment: 'benzyna 4.3/5.0/5.7 wg tabel GM w katalogu strony — zweryfikuj po VIN',
    note: 'Korek trzyma 103 kPa i podnosi wrzenie do ok. 125 °C (tom 2, s. 6-727). Słaby korek = wrzenie i ubytek bez widocznego wycieku.',
    search: 'ACDelco RC-36 radiator cap 15 psi',
  },
  {
    id: 'sprzeglo-wentylatora', name: 'Sprzęgło wiskotyczne wentylatora', number: 'sprzęgło wentylatora wg silnika',
    fitment: 'dobierz po silniku i wersji (standard / heavy duty) — zweryfikuj po VIN',
    note: 'Nakrętka sprzęgła na piaście pompy: 5.0/5.7 — 56 N·m, 6.5 — 59 N·m; śruby wentylatora do sprzęgła 23 N·m (7.4: 24 N·m) (tom 2, s. 6-668). Gwint bywa lewy — sprawdź przed siłowaniem.',
    search: 'fan clutch 5.7 Vortec 1999 Suburban',
  },
  {
    id: 'chlodnica', name: 'Chłodnica (rdzeń aluminiowy, zbiorniki plastikowe)', number: 'chłodnica wg silnika i A/C',
    fitment: 'dobierz po silniku, A/C i chłodnicach oleju — zweryfikuj po VIN',
    note: 'Manual: napraw rdzenia i zbiorników nie zaleca; uszkodzony zbiornik lub rdzeń = wymiana całej chłodnicy. W prawym zbiorniku siedzi chłodnica ATF, w lewym opcjonalna oleju silnikowego (tom 2, s. 6-729).',
    search: 'radiator 1999 Suburban 5.7 Vortec',
  },
  {
    id: 'weze', name: 'Węże chłodnicy górny i dolny + opaski', number: 'węże chłodnicy wg silnika',
    fitment: 'dobierz po silniku i roczniku',
    note: 'Fabryczne opaski sprężynowe zakłada się na suche, niemalowane króćce; manual nie zaleca ponownego użycia opasek sprężynowych na zamiennych wężach (tom 2, s. 6-689).',
    search: 'radiator hose set 5.7 Vortec 1999',
  },
  {
    id: 'dexcool', name: 'Płyn DEX-COOL (koncentrat lub gotowy 50/50)', number: 'DEX-COOL',
    fitment: 'auta fabrycznie zalane DEX-COOL (od ok. 1996) — sprawdź naklejkę i rocznik',
    note: 'Mieszanka 50/50 z czystą wodą pitną; ochrona do −37 °C, wrzenie do 129 °C, wymiana 240 000 km / 60 mies. (tom 2, s. 6-727). Nie mieszaj z płynem krzemianowym — węzeł D1.',
    search: 'DEX-COOL antifreeze concentrate GM',
  },
  {
    id: 'nagrzewnica', name: 'Nagrzewnica (heater core)', number: 'nagrzewnica wg rocznika',
    fitment: 'dobierz po roczniku i wersji (przód / tył w Suburbanie) — zweryfikuj po VIN',
    note: 'Zapach słodkiego płynu w kabinie i zaparowane szyby to klasyczne objawy. Wymiana to praca przy desce rozdzielczej — najpierw wyklucz zapowietrzenie i klapę temperatury (węzeł R6).',
    search: 'heater core 1999 Suburban GMT400',
  },
  {
    id: 'czujnik-ect', name: 'Czujnik temperatury płynu ECT', number: 'czujnik ECT GM',
    fitment: 'L30/L31/L29/L35 — dobierz po VIN',
    note: 'Moment dokręcenia 23 N·m (tom 2, s. 6-668). Kody P0117/P0118 to obwód czujnika, nie przegrzanie — wskazówka zegara i odczyt skanera potrafią się różnić.',
    search: 'coolant temperature sensor ECT 5.7 Vortec',
  },
  {
    id: 'uszczelka-termostatu', name: 'Uszczelka króćca termostatu', number: 'uszczelka termostatu Vortec',
    fitment: 'króciec termostatu 5.0/5.7 (7.4 osobna)',
    note: 'Śruby króćca: 5.0/5.7 — 28 N·m, 7.4 — 37 N·m (tom 2, s. 6-668). Uszczelkę wymieniaj zawsze przy termostacie.',
    search: 'thermostat housing gasket 5.7 Vortec',
  },
];

export const CHLODZENIE_TOOLS: GuideTool[] = [
  { name: 'Tester ciśnienia układu chłodzenia z adapterem korka', search: 'cooling system pressure tester radiator cap adapter', note: 'Manualowy J 24460-01: układ do ciśnienia roboczego, maks. 138 kPa; korek osobno 103 kPa (tom 2, s. 6-683–6-684).' },
  { name: 'Termometr IR (pirometr)', search: 'infrared thermometer gun automotive', note: 'Skan rdzenia chłodnicy, króćca termostatu i węży nagrzewnicy bez rozbierania.' },
  { name: 'Refraktometr do płynu chłodniczego', search: 'coolant refractometer ethylene glycol', note: 'Manual zaleca refraktometr zamiast areometru, bo areometr myli się przy innych glikolach (tom 2, s. 6-682).' },
  { name: 'Block tester (test CO2 w płynie)', search: 'combustion leak tester block tester coolant', note: 'Odpowiednik manualowego testu gazów spalinowych w układzie (tom 2, s. 6-685).' },
  { name: 'Lejek do odpowietrzania (no-spill funnel)', search: 'no spill coolant funnel kit', note: 'Manual każe duży lejek na szyjkę i powolne zalewanie przy zamkniętym termostacie (tom 2, s. 6-686).' },
  { name: 'Klucz do sprzęgła wentylatora (fan clutch wrench)', search: 'fan clutch wrench set GM', note: 'Do nakrętki sprzęgła na piaście pompy; sprawdź kierunek gwintu dla swojego silnika.' },
  { name: 'Skaner OBD-II z odczytem ECT na żywo', search: 'OBD2 scanner live data coolant temperature', note: 'Porównanie ECT ze wskazówką i zachowaniem termostatu; pomocny też przy P0128/P0117/P0118.' },
  { name: 'Klucz dynamometryczny ok. 10–60 N·m', search: 'torque wrench 10-60 Nm', note: 'Króciec termostatu 28/37 N·m, pompa 41 N·m, sprzęgło 56/59 N·m (tom 2, s. 6-668).' },
];

const GM99_2 = 'Manual serwisowy GM 1999 C/K Truck, tom 2 (GMT/99-CK-2)';

export const CHLODZENIE_VALUES: GuideValue[] = [
  { label: 'Korek chłodnicy / zbiornika ciśnieniowego', value: '103 kPa (15 psi); wrzenie ok. 125 °C', source: 'GM 1999 tom 2, s. 6-727, 6-729' },
  { label: 'Test korka', value: 'napompuj do 103 kPa — ma trzymać ok. 10 s w swoim segmencie skali', source: 'GM 1999 tom 2, s. 6-683' },
  { label: 'Test ciśnieniowy układu', value: 'ciśnienie robocze, nigdy powyżej 138 kPa (20 psi)', source: 'GM 1999 tom 2, s. 6-684' },
  { label: 'Termostat — normalny zakres pracy', value: '87–97 °C (188–206 °F)', source: 'GM 1999 tom 2, s. 6-679–6-680' },
  { label: 'Termostat — test w garnku', value: 'zaczyna otwierać w temperaturze nominalnej, pełne otwarcie +15 °C; używany ±6 °C bez wymiany', source: 'GM 1999 tom 2, s. 6-680–6-681' },
  { label: 'Sprzęgło wentylatora — załączenie', value: 'powietrze 65–90 °C między chłodnicą a wentylatorem; spadek 3–10 °C po załączeniu', source: 'GM 1999 tom 2, s. 6-681' },
  { label: 'Sprzęgło — test ręką na zimno', value: 'więcej niż 5 obrotów po zakręceniu = wymiana; luz boczny na końcu łopatki maks. ok. 6,5 mm', source: 'GM 1999 tom 2, s. 6-681' },
  { label: 'Wentylator pomocniczy elektryczny (jeśli jest)', value: 'ON przy ECT > 107 °C lub ciśnieniu A/C > 300 psi; OFF po spadku ok. 4 °C / do 250 psi; min. 30 s pracy', source: 'GM 1999 tom 2, s. 6-730' },
  { label: 'Płyn DEX-COOL', value: '50/50 z wodą pitną; ochrona −37 °C, wrzenie 129 °C; wymiana 240 000 km / 60 mies.; maks. 70% koncentratu', source: 'GM 1999 tom 2, s. 6-727' },
  { label: 'Po dolaniu płynu krzemianowego do DEX-COOL', value: 'wymiana skrócona do 50 000 km / 24 mies.; ryzyko korozji', source: 'GM 1999 tom 2, s. 6-686' },
  { label: 'Śruby króćca termostatu', value: '5.0/5.7 — 28 N·m; 7.4 — 37 N·m; diesel crossover 42 N·m', source: 'GM 1999 tom 2, s. 6-668' },
  { label: 'Śruby pompy wody (benzyna)', value: '41 N·m (30 lb-ft)', source: 'GM 1999 tom 2, s. 6-668' },
  { label: 'Nakrętka sprzęgła wentylatora / śruby łopatek', value: '5.0/5.7 — 56 N·m, 6.5 — 59 N·m; łopatki 23 N·m (7.4: 24 N·m)', source: 'GM 1999 tom 2, s. 6-668' },
  { label: 'Czujnik ECT / zbiorniczek / osłona wentylatora', value: '23 N·m / 10 N·m / 9 N·m', source: 'GM 1999 tom 2, s. 6-668' },
  { label: 'Napełnianie (benzyna)', value: 'powoli przez duży lejek, do 13 mm poniżej szyjki; po otwarciu termostatu poziom może spaść — uzupełnij', source: 'GM 1999 tom 2, s. 6-686' },
];

export const CHLODZENIE_START = 'C0';

const L = {
  l31: { href: '/silniki/5-7-vortec-l31', label: 'Karta silnika L31 5.7 Vortec' },
  l30: { href: '/silniki/5-0-vortec-l30', label: 'Karta silnika L30 5.0 Vortec' },
  l29: { href: '/silniki/7-4-vortec-l29', label: 'Karta silnika L29 7.4 Vortec' },
  l35: { href: '/silniki/4-3-vortec-l35', label: 'Karta silnika L35 4.3 Vortec' },
  zaplon: { href: '/poradniki/zaplon', label: 'Przewodnik: zapłon Vortec' },
  paliwo: { href: '/poradniki/paliwo-csfi', label: 'Przewodnik: paliwo CSFI' },
  uszczelki: { href: '/poradniki/uszczelki-kolektora', label: 'Przewodnik: uszczelki kolektora' },
  egr: { href: '/poradniki/egr', label: 'Przewodnik: EGR' },
  diagnoza: { href: '/diagnoza', label: 'Diagnoza objawów' },
  usterki: { href: '/usterki', label: 'Typowe usterki GMT400' },
  diyTermostat: { href: '/diy/wymiana-termostatu', label: 'DIY: wymiana termostatu (skrót)' },
  diyPompa: { href: '/diy/wymiana-pompy-wody', label: 'DIY: wymiana pompy wody (skrót)' },
  diyEct: { href: '/diy/wymiana-czujnika-ect', label: 'DIY: wymiana czujnika ECT' },
  momenty: { href: '/momenty-dokrecania', label: 'Momenty dokręcania' },
  pojemnosci: { href: '/pojemnosci', label: 'Pojemności i płyny' },
  p0128: { href: '/kody-obd/p0128', label: 'Karta kodu P0128' },
  p0117: { href: '/kody-obd/p0117', label: 'Karta kodu P0117' },
  p0118: { href: '/kody-obd/p0118', label: 'Karta kodu P0118' },
  p0300: { href: '/kody-obd/p0300', label: 'Karta kodu P0300' },
};

export const CHLODZENIE_NODES: Record<string, GuideNode> = {
  C0: {
    id: 'C0', kind: 'start',
    title: 'Co dzieje się z temperaturą?',
    short: 'Wybierz objaw. Drzewko poprowadzi Cię testami z manuala GM do przyczyny.',
    graphic: 'uklad',
    sections: [
      {
        heading: 'Jak działa chłodzenie w GMT400',
        body: [
          'To układ ciśnieniowy: pompa wody tłoczy płyn przez blok i głowice, termostat pilnuje temperatury i otwiera drogę do chłodnicy, a wentylator ze sprzęgłem wiskotycznym ciągnie powietrze przez rdzeń, gdy auto stoi albo jedzie wolno. Korek 103 kPa (15 psi) trzyma ciśnienie i podnosi temperaturę wrzenia do ok. 125 °C — dlatego sprawny układ nie wrze przy 100 °C na zegarze (tom 2, s. 6-727).',
          'Manual zaczyna diagnostykę przegrzewania od utraty ciśnienia, potem sprawdza stężenie płynu, pasek, pompę, drożność chłodnicy i kanałów, sprzęgło wentylatora i na końcu termostat (tom 2, s. 6-677). Ta kolejność ma sens: większość „przegrzewań” to korek, powietrze w układzie, słabe sprzęgło albo zapchany rdzeń, a nie uszczelka głowicy.',
        ],
        bullets: [
          'Zakres główny: benzyna Vortec 5.0 L30, 5.7 L31 i 7.4 L29 1996–2000 (wartości z manuala GM 1999 tom 2).',
          '4.3 L35, diesel 6.5 i starsze TBI różnią się szczegółami (diesel: zbiornik ciśnieniowy zamiast korka na chłodnicy) — węzeł Z1.',
          'Nigdy nie otwieraj korka na gorącym silniku: płyn pod ciśnieniem wrze gwałtownie po zdjęciu korka i potrafi poparzyć (tom 2, s. 6-683).',
          'Płyn jest toksyczny — zbieraj go do pojemnika i oddaj do utylizacji, nie wylewaj na ziemię.',
        ],
      },
    ],
    codes: ['P0128', 'P0117', 'P0118'],
    links: [L.l31, L.l30, L.l29, L.uszczelki, L.egr, L.zaplon, L.paliwo, L.diagnoza, L.diyTermostat, L.diyPompa],
    answers: [
      { label: 'Przegrzewa się w korku / na postoju, w trasie jest dobrze', next: 'A1' },
      { label: 'Przegrzewa się na autostradzie / pod obciążeniem, w mieście dobrze', next: 'A2' },
      { label: 'Brak ogrzewania / słabe ogrzewanie kabiny', next: 'A3' },
      { label: 'Ubywa płynu / widać wyciek / zapach płynu', next: 'A4' },
      { label: 'Za zimno: wolno się nagrzewa, wskazówka nisko, kod P0128', next: 'A5' },
      { label: 'Czy mogę tak jechać? Kiedy STOP', next: 'B1' },
      { label: 'Mam 7.4 / 4.3 / diesla 6.5 / starsze TBI — co się różni?', next: 'Z1' },
      { label: 'Jak działa układ i po co ciśnienie 103 kPa?', next: 'O1' },
    ],
    sources: [`${GM99_2}, s. 6-727 (opis układu), s. 6-677 (kolejność diagnostyki przegrzewania)`],
  },
  A1: {
    id: 'A1', kind: 'question',
    title: 'Przegrzewa się w korku, w trasie dobrze — co już wiesz?',
    short: 'Przy małej prędkości chłodzenie zależy od wentylatora, nie od pędu powietrza.',
    graphic: 'sprzeglo',
    sections: [
      {
        heading: 'Dlaczego korek obnaża wentylator',
        body: [
          'W trasie powietrze samo przepływa przez chłodnicę. Na postoju i w korku cały przepływ robi wentylator ze sprzęgłem wiskotycznym: spirala bimetaliczna czuje gorące powietrze za rdzeniem i załącza sprzęgło przy 65–90 °C powietrza między chłodnicą a wentylatorem (tom 2, s. 6-681). Słabe sprzęgło, brak osłony wentylatora albo zapchany z zewnątrz rdzeń dają dokładnie ten objaw.',
          'Pomocniczy wentylator elektryczny (jeśli auto go ma) włącza komputer dopiero przy ECT powyżej 107 °C albo wysokim ciśnieniu klimatyzacji — to wsparcie, nie główne chłodzenie (tom 2, s. 6-730).',
        ],
        bullets: [
          'Sprawdź osłonę wentylatora: brakująca lub pęknięta osłona to manualowa przyczyna przegrzewania (s. 6-727).',
          'Rdzeń zapchany z zewnątrz (owady, błoto, śnieg, osłona/bug guard, uchwyt rowerowy z przodu) manual wymienia wprost (s. 6-727).',
          'Za wysoki poziom oleju silnikowego też potrafi podnieść temperaturę — manual każe to sprawdzić (s. 6-677, krok 17).',
        ],
      },
    ],
    links: [L.diagnoza, L.usterki],
    answers: [
      { label: 'Zacznij od podstaw: poziom, korek, pasek, osłona', next: 'K1' },
      { label: 'Wentylator cicho pracuje / łatwo kręci się ręką na gorąco', next: 'T3' },
      { label: 'Poziom płynu spada / widać ślady płynu', next: 'A4' },
      { label: 'Temperatura rośnie też w trasie', next: 'A2' },
    ],
    sources: [`${GM99_2}, s. 6-681 (sprzęgło), s. 6-727 (przyczyny bez rozbierania), s. 6-730 (wentylator pomocniczy)`],
  },
  A2: {
    id: 'A2', kind: 'question',
    title: 'Przegrzewa się na autostradzie / pod obciążeniem',
    short: 'Przy dużym obciążeniu liczy się przepływ płynu i wydajność chłodnicy.',
    graphic: 'uklad',
    sections: [
      {
        heading: 'Co ogranicza chłodzenie przy obciążeniu',
        body: [
          'Holowanie, podjazdy i szybka jazda produkują najwięcej ciepła. Jeśli temperatura rośnie wtedy, a w mieście jest normalnie, podejrzane są: zapchany od środka rdzeń chłodnicy, termostat otwierający się za mało, słaba pompa, zapowietrzenie, korek nietrzymający ciśnienia oraz obciążenia dodatkowe — klimatyzacja, duży ładunek, skrajna temperatura powietrza (manual, tom 2, s. 6-677, krok 17).',
          'Uwaga na odwrotny trop: dolny wąż chłodnicy potrafi zapadać się pod ssaniem pompy przy wysokich obrotach, jeśli jest miękki i bez sprężyny wzmacniającej. To hipoteza warsztatowa do sprawdzenia ręką i wzrokiem, nie wartość z manuala — oznaczamy ją jako hipotezę.',
        ],
      },
    ],
    links: [L.diagnoza, L.pojemnosci],
    answers: [
      { label: 'Zacznij od podstaw: poziom, korek, pasek, stężenie płynu', next: 'K1' },
      { label: 'Podejrzewam chłodnicę / przepływ powietrza', next: 'T5' },
      { label: 'Podejrzewam termostat (górny wąż chłodny przy gorącym silniku)', next: 'T2' },
      { label: 'Bąble w zbiorniczku / płyn wyrzuca pod obciążeniem', next: 'T6' },
    ],
    sources: [`${GM99_2}, s. 6-677 (tabela przegrzewania, kroki 9–17)`],
  },
  A3: {
    id: 'A3', kind: 'question',
    title: 'Brak ogrzewania — silnik ciepły czy zimny?',
    short: 'Najpierw rozróżnij: zimny silnik, zapowietrzenie, nagrzewnica czy klapa powietrza.',
    graphic: 'uklad',
    sections: [
      {
        heading: 'Trzy różne awarie pod jednym objawem',
        body: [
          'Jeśli silnik nie osiąga temperatury, nagrzewnica nie ma z czego grzać — winny bywa termostat zablokowany w pozycji otwartej (manualowa diagnostyka wolnego nagrzewania, tom 2, s. 6-680). Jeśli silnik jest ciepły, a z nawiewów leci zimne, problemem jest przepływ przez nagrzewnicę (zapowietrzenie, zapchany rdzeń, zawór/złączka) albo klapa temperatury i sterowanie HVAC.',
          'Złączka węża nagrzewnicy przy kolektorze dolotowym to znane słabe miejsce Vorteców — krucha, potrafi pękać i sączyć. To wiedza warsztatowa, nie zapis manuala; sprawdzaj wzrokiem i testem ciśnieniowym.',
        ],
        bullets: [
          'Słodki zapach w kabinie + zaparowane szyby = podejrzenie nieszczelnej nagrzewnicy.',
          'Bulgotanie spod deski po wymianie płynu = powietrze w nagrzewnicy; odpowietrzanie to węzeł R7.',
          'Węże nagrzewnicy: oba gorące = przepływ jest, szukaj w HVAC; jeden gorący, drugi zimny = brak przepływu.',
        ],
      },
    ],
    links: [L.diagnoza, L.uszczelki],
    answers: [
      { label: 'Silnik też jest za zimny / wolno się nagrzewa', next: 'A5' },
      { label: 'Silnik ciepły, węże nagrzewnicy nierówne / bulgocze', next: 'R6' },
      { label: 'Po wymianie płynu / pompy / termostatu', next: 'R7' },
      { label: 'Ubywa płynu albo czuć go w kabinie', next: 'A4' },
    ],
    sources: [`${GM99_2}, s. 6-680 (wolne nagrzewanie), s. 6-678–6-679 (ubytek: nagrzewnica krok 19)`],
  },
  A4: {
    id: 'A4', kind: 'question',
    title: 'Ubywa płynu — widać wyciek czy nie?',
    short: 'Manual dzieli ubytek na widoczny i ukryty; test ciśnieniowy rozstrzyga.',
    graphic: 'test',
    sections: [
      {
        heading: 'Kolejność manuala przy ubytku',
        body: [
          'Tabela ubytku płynu (tom 2, s. 6-678–6-679) idzie od oględzin i śladów pod autem, przez utrzymanie ciśnienia, chłodnicę, zbiorniczek, węże i połączenia, uszczelkę i uszczelniacz pompy wody, korek, aż po uszczelkę głowicy, pękniętą głowicę/blok i nagrzewnicę. Nie zaczynaj od najgorszego: korek i węże są przed głowicą nie bez powodu.',
          'Płyn w oleju („majonez” pod korkiem, rosnący poziom oleju) kieruje raczej do uszczelek kolektora dolotowego w Vortecach niż od razu do głowic — ten temat ma osobny przewodnik.',
        ],
      },
    ],
    links: [L.uszczelki, L.diagnoza, L.usterki],
    answers: [
      { label: 'Widać wyciek / mokre miejsce', next: 'T1' },
      { label: 'Nie widać nic, a poziom spada', next: 'T1' },
      { label: 'Płyn w oleju / majonez / mleczny olej', next: 'R8' },
      { label: 'Bąble, wyrzucanie płynu, twardy górny wąż na zimno', next: 'T6' },
    ],
    sources: [`${GM99_2}, s. 6-678–6-679 (tabela Loss of Coolant)`],
  },
  A5: {
    id: 'A5', kind: 'question',
    title: 'Za zimno: wolne nagrzewanie, P0128',
    short: 'Termostat otwarty na stałe albo czujnik ECT kłamie — rozróżnij to.',
    graphic: 'termostat',
    sections: [
      {
        heading: 'Termostat czy czujnik?',
        body: [
          'Manualowa diagnostyka wolnego nagrzewania (tom 2, s. 6-680): jeśli płyn zaczyna krążyć przez chłodnicę, zanim obudowa termostatu osiągnie 87 °C, termostat jest zużyty i do wymiany. Objawy uboczne jazdy na zimno: słabe ogrzewanie, wyższe spalanie, kod P0128 (temperatura poniżej zakresu termostatu).',
          'Jeśli silnik fizycznie jest gorący (węże, ogrzewanie działa), a skaner pokazuje niską temperaturę, podejrzewaj obwód ECT — kody P0117/P0118 opisują zwarcie/przerwę w obwodzie czujnika, a nie temperaturę silnika.',
        ],
      },
    ],
    codes: ['P0128', 'P0117', 'P0118'],
    links: [L.p0128, L.p0117, L.p0118, L.diyEct],
    answers: [
      { label: 'Test termostatu krok po kroku', next: 'T2' },
      { label: 'Od razu wymiana termostatu', next: 'R1' },
      { label: 'Ogrzewanie działa, a odczyt temperatury jest dziwny', next: 'M1' },
    ],
    sources: [`${GM99_2}, s. 6-680 (wolne nagrzewanie), s. 6-679 (zakres 87–97 °C)`],
  },
  B1: {
    id: 'B1', kind: 'info',
    title: 'Czy mogę tak jechać? Kiedy STOP',
    short: 'Czerwone pole, para, brak płynu albo olej z płynem = stop, nie „dojadę”.',
    sections: [
      {
        heading: 'Zasady bezpieczeństwa',
        body: [
          'Zatrzymaj się i wyłącz silnik, gdy wskazówka wchodzi w czerwone pole, spod maski idzie para, zbiorniczek jest pusty albo słychać bulgotanie. Dalsza jazda przegrzanym Vorteciem grozi pęknięciem głowic i uszkodzeniem uszczelek kolektora. Nie otwieraj korka na gorąco — manual ostrzega przed gwałtownym wrzeniem i poparzeniem (tom 2, s. 6-683).',
          'Dojazd do warsztatu ma sens tylko przy lekko podniesionej temperaturze, pełnym poziomie płynu i bez pary: wyłącz klimatyzację, włącz ogrzewanie na maksimum (nagrzewnica pomaga chłodzić), jedź spokojnie i obserwuj wskazówkę. To rada praktyczna, nie procedura z manuala.',
        ],
        bullets: [
          'Nie lej zimnej wody do gorącego, pustego układu — szok termiczny potrafi uszkodzić głowice. Poczekaj, aż ostygnie.',
          'Dolewanie samej wody na awarię jest dopuszczalne jako dojazd, ale potem wymień płyn na właściwą mieszankę 50/50.',
          'Płyn w oleju albo olej w płynie = nie jeździj; smarowanie jest zagrożone.',
        ],
      },
    ],
    links: [L.diagnoza, L.usterki],
    answers: [
      { label: 'Temperatura rośnie w korku', next: 'A1' },
      { label: 'Temperatura rośnie w trasie', next: 'A2' },
      { label: 'Ubywa płynu', next: 'A4' },
      { label: 'Od początku drzewka', next: 'C0' },
    ],
    sources: [`${GM99_2}, s. 6-683–6-684 (ostrzeżenia o korku i ciśnieniu)`],
  },
  K1: {
    id: 'K1', kind: 'check',
    title: 'Podstawy: poziom, korek, pasek, stężenie, osłona',
    short: 'Pięć kontroli bez rozbierania, w kolejności manuala.',
    level: 'każdy',
    graphic: 'uklad',
    sections: [
      {
        heading: 'Kontrole wstępne',
        steps: [
          'Na zimnym silniku sprawdź poziom w chłodnicy (benzyna: płyn ma być pod szyjką; zbiorniczek na kresce) albo w zbiorniku ciśnieniowym (diesel). Sam zbiorniczek potrafi kłamać, gdy korek nie wraca płynem.',
          'Obejrzyj korek: uszczelki, sprężynę, ślady osadu. Korek ma trzymać 103 kPa; słaby korek obniża wrzenie i wyrzuca płyn do zbiorniczka (tom 2, s. 6-727).',
          'Sprawdź pasek osprzętu: zużycie, napięcie, ślady ślizgania. Manual stawia pasek przed pompą w tabeli przegrzewania (s. 6-677, kroki 5–6).',
          'Zmierz stężenie płynu refraktometrem: ochrona ma sięgać −37 °C; słaba mieszanka manual każe wymienić (s. 6-677, kroki 3–4; pomiar s. 6-682).',
          'Obejrzyj rdzeń chłodnicy i skraplacza A/C z zewnątrz oraz osłonę wentylatora i dolny deflektor powietrza (s. 6-727).',
        ],
      },
    ],
    partIds: ['korek-rc36', 'dexcool'],
    toolNames: ['Refraktometr do płynu chłodniczego'],
    links: [L.pojemnosci, L.diagnoza],
    answers: [
      { label: 'Poziom spada / ciśnienie ucieka — test ciśnieniowy', next: 'T1' },
      { label: 'Podstawy OK, grzeje się w korku — sprzęgło wentylatora', next: 'T3' },
      { label: 'Podstawy OK, grzeje się w trasie — chłodnica i przepływ', next: 'T5' },
      { label: 'Wszystko wygląda dobrze, a dalej się grzeje — rozróżnienie', next: 'M1' },
    ],
    sources: [`${GM99_2}, s. 6-677 (kroki 1–6), s. 6-682 (stężenie), s. 6-727 (przyczyny zewnętrzne)`],
  },
  T1: {
    id: 'T1', kind: 'check',
    title: 'Test ciśnieniowy układu i korka',
    short: 'Tester na szyjkę: układ ma trzymać ciśnienie robocze, korek 103 kPa.',
    level: 'z narzędziami',
    graphic: 'test',
    sections: [
      {
        heading: 'Procedura wg manuala',
        steps: [
          'Na zimnym układzie zdejmij korek i podłącz tester ciśnienia do szyjki chłodnicy (diesel: do zbiornika ciśnieniowego).',
          'Napompuj do normalnego ciśnienia roboczego, nigdy powyżej 138 kPa (20 psi) (tom 2, s. 6-684).',
          'Obserwuj manometr i obejrzyj wszystkie połączenia, chłodnicę, pompę, węże nagrzewnicy i króćce. Miejsce wycieku na chłodnicy zaznacz przed demontażem (s. 6-684).',
          'Korek przetestuj osobno na adapterze: zwilż uszczelkę, napompuj do 103 kPa — wskazanie ma zostać w swoim segmencie skali przez ok. 10 s; jeśli nie trzyma, wymień korek (s. 6-683).',
          'Ciśnienie spada, a wycieku nie widać: podejrzewaj wyciek wewnętrzny (kolektor, głowica, nagrzewnica) — idź do testu spalin i węzła R8.',
        ],
      },
    ],
    partIds: ['korek-rc36', 'weze'],
    toolNames: ['Tester ciśnienia układu chłodzenia z adapterem korka'],
    links: [L.uszczelki, L.diagnoza],
    answers: [
      { label: 'Wyciek z węży / połączeń / korka', next: 'R5' },
      { label: 'Wyciek z chłodnicy', next: 'R4' },
      { label: 'Wyciek z pompy wody (otwór kontrolny / uszczelka)', next: 'R2' },
      { label: 'Ciśnienie spada bez śladu — test spalin w płynie', next: 'T6' },
      { label: 'Trzyma ciśnienie, a dalej się grzeje', next: 'M1' },
    ],
    sources: [`${GM99_2}, s. 6-683 (korek), s. 6-684 (układ), s. 6-678 (ubytek)`],
  },
  T2: {
    id: 'T2', kind: 'check',
    title: 'Test termostatu: na aucie i w garnku',
    short: 'Przepływ przed 87 °C = za wcześnie; brak przepływu przy 97 °C = zablokowany.',
    level: 'z narzędziami',
    graphic: 'termostat',
    sections: [
      {
        heading: 'Test na aucie (manual)',
        body: [
          'Manual używa kredek temperaturowych 87 °C i 97 °C na obudowie termostatu — to normalny zakres pracy. Przepływ płynu do chłodnicy przed stopieniem znaku 97 °C przy przegrzewaniu oznacza, że winny jest inny element; brak przepływu przy 97 °C oznacza termostat do wymiany. Przy wolnym nagrzewaniu przepływ przed 87 °C skazuje termostat (tom 2, s. 6-679–6-680).',
          'Zamiennik kredki w praktyce: pirometr IR na króćcu i górnym wężu oraz odczyt ECT ze skanera. Górny wąż ma zrobić się gorący dopiero, gdy silnik osiągnie temperaturę otwarcia; wąż gorący od zimnego startu = termostat otwarty na stałe albo go nie ma.',
        ],
      },
      {
        heading: 'Test poza autem (manual)',
        steps: [
          'Spuść płyn poniżej termostatu, zdejmij króciec i wyjmij termostat.',
          'Zawieś termostat z termometrem w naczyniu z mieszanką 50/50; nie kładź ich na dnie naczynia.',
          'Podgrzewaj, mieszając płyn. Zawór ma zacząć otwierać w temperaturze nominalnej i być w pełni otwarty po wzroście o 15 °C.',
          'Używany termostat może odbiegać o ok. 6 °C bez konieczności wymiany; poza tym wymień. Termostatu nie da się regulować (tom 2, s. 6-680–6-681).',
        ],
      },
    ],
    partIds: ['termostat-131-113', 'uszczelka-termostatu'],
    toolNames: ['Termometr IR (pirometr)', 'Skaner OBD-II z odczytem ECT na żywo'],
    links: [L.diyTermostat, L.p0128],
    answers: [
      { label: 'Termostat winny — wymiana', next: 'R1' },
      { label: 'Termostat sprawny, dalej się grzeje — rozróżnienie', next: 'M1' },
      { label: 'Jaką temperaturę termostatu wybrać? Obie szkoły', next: 'D2' },
    ],
    sources: [`${GM99_2}, s. 6-679–6-681 (diagnostyka termostatu)`],
  },
  T3: {
    id: 'T3', kind: 'check',
    title: 'Test sprzęgła wiskotycznego wentylatora',
    short: 'Na zimno maks. 5 obrotów ręką; załączenie przy 65–90 °C powietrza.',
    level: 'z narzędziami',
    graphic: 'sprzeglo',
    sections: [
      {
        heading: 'Testy manuala',
        steps: [
          'Zimny silnik: zakręć wentylator ręką. Jeśli obraca się więcej niż 5 razy, sprzęgło jest do wymiany. Lekki opór jest prawidłowy (tom 2, s. 6-681).',
          'Hałas: krótki ryk przez 15 s–1 min po starcie jest normalny (olej silikonowy wraca na miejsce). Ciągły ryk przy 2500 obr/min i wyżej, wentylator nie do obrócenia ręką albo chropowate tarcie = sprzęgło zablokowane, wymiana.',
          'Luz: boczny ruch na końcu łopatki do ok. 6,5 mm jest dopuszczalny; większy luz i wycieki oleju silikonowego przy łożysku (nadmierne) skazują sprzęgło. Małe ślady oleju nie wpływają na pracę.',
          'Test załączenia: termometr między chłodnicą a wentylatorem, osłoń atrapę, włącz A/C, 2000 obr/min. Sprzęgło ma załączyć przy 65–90 °C powietrza (wzrost hałasu i spadek odczytu o 3–10 °C). Nie kontynuuj testu powyżej 88 °C na termometrze (s. 6-681).',
          'Po załączeniu zdejmij osłonę atrapy, wyłącz A/C, trzymaj ok. 1500 obr/min — po kilku minutach sprzęgło ma się rozłączyć (spadek hałasu).',
        ],
      },
    ],
    partIds: ['sprzeglo-wentylatora'],
    toolNames: ['Termometr IR (pirometr)', 'Klucz do sprzęgła wentylatora (fan clutch wrench)'],
    links: [L.diagnoza, L.usterki],
    answers: [
      { label: 'Sprzęgło winne — wymiana', next: 'R3' },
      { label: 'Sprzęgło sprawne, grzeje się dalej — chłodnica/przepływ', next: 'T5' },
      { label: 'Sprzęgło sprawne — pełne rozróżnienie przyczyn', next: 'M1' },
    ],
    sources: [`${GM99_2}, s. 6-681 (Fan Clutch Diagnosis)`],
  },
  T4: {
    id: 'T4', kind: 'check',
    title: 'Pompa wody i przepływ: czy płyn w ogóle krąży?',
    short: 'Wyciek z otworu kontrolnego, luz wałka, brak przepływu przy otwartym termostacie.',
    level: 'z narzędziami',
    graphic: 'uklad',
    sections: [
      {
        heading: 'Objawy pompy',
        body: [
          'Pompa GMT400 to odlewana pompa odśrodkowa z wirnikiem na stalowym wałku w łożysku smarowanym na stałe (tom 2, s. 6-730). Manual w tabeli ubytku rozróżnia wyciek z uszczelki pompy (wymiana uszczelki) od wycieku z uszczelniacza wałka (wymiana pompy) (s. 6-678, kroki 9–12), a w tabeli przegrzewania każe pompę sprawdzić przed chłodnicą (s. 6-677, kroki 7–8).',
          'Praktyka: ślad płynu pod otworem kontrolnym, luz i hałas łożyska, kołysanie koła pasowego. Brak przepływu przy sprawnym termostacie (górny wąż gorący, chłodnica zimna miejscami, brak ruchu płynu w szyjce) kieruje do wirnika — w starszych pompach wirnik potrafi skorodować albo poluzować się na wałku; to hipoteza warsztatowa do potwierdzenia po demontażu.',
        ],
        bullets: [
          'Sprawdź też pasek i napinacz: ślizgający pasek daje objawy słabej pompy i słabego wentylatora naraz.',
          'Po wymianie pompy zawsze odpowietrz układ (węzeł R7) i sprawdź, czy temperatura stabilizuje się w zakresie 87–97 °C.',
        ],
      },
    ],
    partIds: ['pompa-252-711'],
    links: [L.diyPompa, L.diagnoza],
    answers: [
      { label: 'Pompa winna — wymiana', next: 'R2' },
      { label: 'Pompa sprawna — chłodnica i przepływ powietrza', next: 'T5' },
      { label: 'Niepewne — rozróżnienie wszystkich przyczyn', next: 'M1' },
    ],
    sources: [`${GM99_2}, s. 6-730 (opis pompy), s. 6-677–6-678 (tabele)`],
  },
  T5: {
    id: 'T5', kind: 'check',
    title: 'Chłodnica: przepływ powietrza i płynu',
    short: 'Rdzeń zapchany z zewnątrz czy od środka? Skan IR rozstrzyga.',
    level: 'z narzędziami',
    graphic: 'uklad',
    sections: [
      {
        heading: 'Dwa różne zapchania',
        body: [
          'Manual każe sprawdzić żebra chłodnicy pod kątem zatkania i wyczyścić chłodnicę, a potem drożność kanałów układu i płukanie (tom 2, s. 6-677, kroki 9–12). Chłodnica jest poprzeczna, aluminiowa, z plastikowymi zbiornikami; napraw rdzenia i zbiorników manual nie zaleca — uszkodzony element oznacza wymianę całej chłodnicy (s. 6-729).',
          'Test praktyczny: na rozgrzanym silniku przeskanuj rdzeń pirometrem. Równa temperatura = przepływ jest; zimne pasy/strefy = zapchane rurki. Z zewnątrz sprawdź owady, błoto między chłodnicą a skraplaczem A/C oraz brakujące osłony i deflektory (s. 6-727).',
        ],
        bullets: [
          'Płukanie układu: zawsze zdejmij termostat przed płukaniem; środki odkamieniające stosuj krótko i z neutralizatorem (s. 6-687).',
          'Nie używaj wanien do chłodnic miedzianych/mosiężnych do chłodnicy aluminiowej — resztki chemii mogą ją zniszczyć (s. 6-685).',
          'W prawym zbiorniku jest chłodnica ATF: płyn chłodniczy w ATF („truskawkowy shake”) oznacza nieszczelność wewnętrzną i stop z jazdą (opis budowy s. 6-729; wniosek praktyczny).',
        ],
      },
    ],
    partIds: ['chlodnica', 'weze'],
    toolNames: ['Termometr IR (pirometr)'],
    links: [L.diagnoza, L.pojemnosci],
    answers: [
      { label: 'Chłodnica do czyszczenia / wymiany', next: 'R4' },
      { label: 'Chłodnica sprawna — pompa i przepływ', next: 'T4' },
      { label: 'Dalej niepewne — rozróżnienie', next: 'M1' },
    ],
    sources: [`${GM99_2}, s. 6-677 (kroki 9–12), s. 6-687 (płukanie), s. 6-729 (budowa chłodnicy)`],
  },
  T6: {
    id: 'T6', kind: 'check',
    title: 'Test spalin w płynie (block test)',
    short: 'Bąble i wyrzucanie płynu: czy spaliny wchodzą do układu?',
    level: 'warsztat',
    graphic: 'test',
    sections: [
      {
        heading: 'Manualowy test gazów spalinowych',
        body: [
          'Spaliny przechodzące przez nieszczelną uszczelkę głowicy tworzą z wodą kwasy szkodliwe dla układu i silnika — dlatego manual każe to sprawdzić, a nie zgadywać (tom 2, s. 6-685). Procedura manuala: spuść płyn tuż nad głowice, odłącz górny wąż, zdejmij termostat i pasek, uruchom silnik i kilka razy dodaj gazu; bąble albo wyraźny wzrost poziomu oznaczają przedostawanie się spalin, a świece zapłonowe warto obejrzeć pod kątem „umytego” cylindra.',
          'Warsztatowy odpowiednik to block tester z płynem zmieniającym kolor pod wpływem CO2. Wynik dodatni nie mówi jeszcze, czy winna jest uszczelka, głowica czy blok — to rozstrzyga dalsza diagnostyka (kompresja, leak-down, oględziny).',
        ],
      },
    ],
    toolNames: ['Block tester (test CO2 w płynie)', 'Tester ciśnienia układu chłodzenia z adapterem korka'],
    codes: ['P0300'],
    links: [L.uszczelki, L.p0300, L.usterki],
    answers: [
      { label: 'Test dodatni — co dalej (głowica/kolektor)', next: 'R8' },
      { label: 'Test ujemny, ciśnienie ucieka — wróć do testu ciśnieniowego', next: 'T1' },
      { label: 'Test ujemny, dalej się grzeje — rozróżnienie', next: 'M1' },
    ],
    sources: [`${GM99_2}, s. 6-685 (Exhaust Gas Leak Test)`],
  },
  M1: {
    id: 'M1', kind: 'question',
    title: 'Rozróżnienie: korek, termostat, pompa, sprzęgło, chłodnica, ECT',
    short: 'Zestaw objawy w jedną tabelę decyzji.',
    graphic: 'uklad',
    sections: [
      {
        heading: 'Mapa objaw → podejrzany',
        bullets: [
          'Grzeje się w korku, w trasie dobrze → sprzęgło wentylatora, osłona, rdzeń z zewnątrz (T3/T5).',
          'Grzeje się pod obciążeniem, w mieście dobrze → rdzeń od środka, termostat za mało otwarty, pompa, korek (T5/T2/T4).',
          'Górny wąż zimny przy gorącym silniku → termostat zamknięty albo brak przepływu (T2/T4).',
          'Górny wąż gorący od zimnego startu, wolne nagrzewanie, P0128 → termostat otwarty na stałe (T2).',
          'Wyrzuca płyn, bąble, twardy wąż na zimno → spaliny w układzie (T6).',
          'Poziom spada bez śladu → test ciśnieniowy, korek, wyciek wewnętrzny (T1/R8).',
          'Zegar pokazuje gorąco, a silnik i węże normalne → czujnik/wskazówka; porównaj ECT ze skanera z pirometrem na króćcu. Kody P0117/P0118 to obwód ECT.',
          'Brak ogrzewania przy ciepłym silniku → przepływ nagrzewnicy albo HVAC (R6).',
        ],
        body: [
          'Kolejność manuala (ciśnienie → stężenie → pasek → pompa → chłodnica → kanały → sprzęgło → termostat) chroni przed wymianą części na chybił trafił (tom 2, s. 6-677). Jeśli przeszedłeś ją całą i dalej się grzeje, manual zostawia czynniki zewnętrzne: ładunek, klimatyzację, nadmiar oleju, ograniczony przepływ powietrza i skrajną temperaturę otoczenia.',
        ],
      },
    ],
    codes: ['P0128', 'P0117', 'P0118'],
    links: [L.diagnoza, L.p0128, L.diyEct, L.usterki],
    answers: [
      { label: 'Test ciśnieniowy i korek', next: 'T1' },
      { label: 'Test termostatu', next: 'T2' },
      { label: 'Test sprzęgła wentylatora', next: 'T3' },
      { label: 'Pompa i przepływ', next: 'T4' },
      { label: 'Chłodnica', next: 'T5' },
      { label: 'Test spalin w płynie', next: 'T6' },
    ],
    sources: [`${GM99_2}, s. 6-677 (kolejność), s. 6-727 (przyczyny dodatkowe)`],
  },
  D1: {
    id: 'D1', kind: 'info',
    title: 'DEX-COOL czy zielony płyn? Obie szkoły',
    short: 'Szkoła 1: trzymaj się fabrycznego DEX-COOL. Szkoła 2: pełna konwersja po płukaniu.',
    sections: [
      {
        heading: 'Szkoła 1 — fabryczny DEX-COOL (zalecenie manuala)',
        body: [
          'Auta zalane fabrycznie DEX-COOL mają go używać dalej: mieszanka 50/50 z czystą wodą pitną, ochrona do −37 °C, wrzenie do 129 °C, wymiana co 240 000 km lub 60 mies. (tom 2, s. 6-727). Dolanie płynu krzemianowego skraca wymianę do 50 000 km / 24 mies. i grozi korozją silnika, nagrzewnicy i chłodnicy (s. 6-686). Manual zakazuje też glikolu propylenowego w autach z DEX-COOL (s. 6-682).',
        ],
      },
      {
        heading: 'Szkoła 2 — konwersja na płyn zielony/krzemianowy',
        body: [
          'Część właścicieli przechodzi na klasyczny zielony płyn, argumentując osadami po zaniedbanym DEX-COOL i dostępnością. Warunek uczciwej konwersji to dokładne płukanie całego układu (z nagrzewnicą) i świadomość krótszego interwału wymiany płynu krzemianowego. Mieszanie technologii „po trochu” to najgorszy wariant z obu szkół.',
          'Starsze roczniki TBI fabrycznie miały płyn zielony (GM 6038-M, wymiana 48 000 km / 24 mies. wg instrukcji obsługi w danych strony) — dla nich szkoła 1 oznacza zielony. Decyduje fabryczne zalanie i naklejka, nie kolor tego, co ktoś dolał po drodze.',
        ],
      },
    ],
    partIds: ['dexcool'],
    toolNames: ['Refraktometr do płynu chłodniczego'],
    links: [L.pojemnosci, L.uszczelki],
    answers: [
      { label: 'Wymiana płynu i odpowietrzanie krok po kroku', next: 'R7' },
      { label: 'Więcej o DEX-COOL: fakty i mity', next: 'O2' },
      { label: 'Od początku drzewka', next: 'C0' },
    ],
    sources: [`${GM99_2}, s. 6-727 (DEX-COOL), s. 6-686 (domieszka krzemianowa), s. 6-682 (glikol propylenowy)`],
  },
  D2: {
    id: 'D2', kind: 'info',
    title: 'Termostat 195 °F czy niższy? Obie szkoły',
    short: 'Szkoła 1: fabryczne 195 °F. Szkoła 2: 180 °F — z konsekwencjami.',
    graphic: 'termostat',
    sections: [
      {
        heading: 'Szkoła 1 — fabryczna temperatura',
        body: [
          'Manualowy zakres pracy 87–97 °C odpowiada termostatowi nominalnemu ok. 91 °C (195 °F). Komputer, ogrzewanie, odparowanie wilgoci z oleju i emisje są kalibrowane pod tę temperaturę. Przegrzewania nie leczy się zimniejszym termostatem: jeśli układ nie wyrabia przy 195 °F, nie wyrobi też przy 180 °F, tylko później pokaże problem.',
        ],
      },
      {
        heading: 'Szkoła 2 — niższy termostat (np. 180 °F)',
        body: [
          'Argumenty: zapas temperatury przy holowaniu i w upały, chłodniejsza praca pod obciążeniem. Konsekwencje: słabsze ogrzewanie, dłuższe nagrzewanie, możliwy kod P0128 i praca komputera poza optymalnym zakresem. To modyfikacja świadoma, nie naprawa — najpierw udowodnij testami, że reszta układu jest sprawna (węzły T1–T5).',
        ],
      },
    ],
    partIds: ['termostat-131-113'],
    codes: ['P0128'],
    links: [L.p0128, L.diyTermostat],
    answers: [
      { label: 'Wymiana termostatu krok po kroku', next: 'R1' },
      { label: 'Test termostatu przed decyzją', next: 'T2' },
      { label: 'Od początku drzewka', next: 'C0' },
    ],
    sources: [`${GM99_2}, s. 6-679–6-681 (zakres i test termostatu)`],
  },
  R1: {
    id: 'R1', kind: 'solution',
    title: 'Wymiana termostatu',
    short: 'Nowa uszczelka, króciec 28 N·m (5.0/5.7) albo 37 N·m (7.4), odpowietrzenie.',
    level: 'z narzędziami',
    graphic: 'termostat',
    sections: [
      {
        heading: 'Procedura',
        steps: [
          'Na zimnym silniku spuść płyn poniżej poziomu termostatu (korek spustowy chłodnicy, klucz 1/4 cala; tom 2, s. 6-686). Zbierz płyn do pojemnika.',
          'Zdejmij górny wąż z króćca i odkręć króciec termostatu. Wyjmij stary termostat, oczyść powierzchnie przylgowe.',
          'Włóż nowy termostat sprężyną w stronę silnika (kapsuła woskowa w płynie silnika), załóż nową uszczelkę.',
          'Dokręć króciec: 5.0/5.7 — 28 N·m, 7.4 — 37 N·m (tom 2, s. 6-668). Diesel ma osobny crossover 42 N·m — węzeł Z1.',
          'Uzupełnij płyn i odpowietrz wg węzła R7; po otwarciu termostatu poziom może spaść — uzupełnij i sprawdź ogrzewanie oraz zakres 87–97 °C.',
        ],
      },
    ],
    partIds: ['termostat-131-113', 'uszczelka-termostatu', 'dexcool'],
    toolNames: ['Klucz dynamometryczny ok. 10–60 N·m', 'Lejek do odpowietrzania (no-spill funnel)'],
    links: [L.diyTermostat, L.momenty, L.pojemnosci],
    answers: [
      { label: 'Odpowietrzanie i napełnianie', next: 'R7' },
      { label: 'Weryfikacja po naprawie', next: 'K2' },
      { label: 'Jaką temperaturę wybrać? Obie szkoły', next: 'D2' },
    ],
    sources: [`${GM99_2}, s. 6-668 (momenty), s. 6-686 (spuszczanie/napełnianie), s. 6-705 (wymiana, benzyna)`],
  },
  R2: {
    id: 'R2', kind: 'solution',
    title: 'Wymiana pompy wody',
    short: 'Śruby pompy 41 N·m; przy okazji pasek, węże i sprzęgło do oceny.',
    level: 'z narzędziami',
    graphic: 'uklad',
    sections: [
      {
        heading: 'Procedura',
        steps: [
          'Spuść płyn, zdejmij osłonę wentylatora, wentylator ze sprzęgłem i pasek osprzętu.',
          'Odłącz węże pompy i odkręć pompę. Oczyść przylgę bloku; resztki starej uszczelki to najczęstsza przyczyna wycieku po wymianie.',
          'Załóż nową pompę z nową uszczelką; śruby dokręć na 41 N·m (benzyna; tom 2, s. 6-668).',
          'Zamontuj sprzęgło i wentylator: nakrętka sprzęgła 56 N·m (5.0/5.7), śruby łopatek 23 N·m (s. 6-668). Sprawdź kierunek gwintu nakrętki.',
          'Napełnij i odpowietrz (R7), zrób test ciśnieniowy (T1) i jazdę próbną z obserwacją temperatury.',
        ],
        bullets: [
          'Wyciek tylko z uszczelki pompy manual pozwala naprawić samą uszczelką; wyciek z uszczelniacza wałka = wymiana pompy (s. 6-678).',
          'Przy zdjętym wentylatorze oceń sprzęgło (T3) i pasek — drugi demontaż kosztuje więcej niż części.',
        ],
      },
    ],
    partIds: ['pompa-252-711', 'sprzeglo-wentylatora', 'weze'],
    toolNames: ['Klucz do sprzęgła wentylatora (fan clutch wrench)', 'Klucz dynamometryczny ok. 10–60 N·m'],
    links: [L.diyPompa, L.momenty],
    answers: [
      { label: 'Odpowietrzanie i napełnianie', next: 'R7' },
      { label: 'Weryfikacja po naprawie', next: 'K2' },
    ],
    sources: [`${GM99_2}, s. 6-668 (momenty), s. 6-678 (uszczelka vs uszczelniacz), s. 6-708 (wymiana, benzyna)`],
  },
  R3: {
    id: 'R3', kind: 'solution',
    title: 'Wymiana sprzęgła wiskotycznego wentylatora',
    short: 'Nakrętka 56 N·m (5.0/5.7) / 59 N·m (6.5); łopatki 23–24 N·m.',
    level: 'z narzędziami',
    graphic: 'sprzeglo',
    sections: [
      {
        heading: 'Procedura',
        steps: [
          'Zdejmij górną osłonę wentylatora (śruby 9 N·m przy montażu; tom 2, s. 6-668).',
          'Odkręć nakrętkę sprzęgła z piasty pompy kluczem do sprzęgieł, przytrzymując koło pasowe. Sprawdź kierunek gwintu dla swojego silnika przed użyciem siły.',
          'Przełóż łopatki na nowe sprzęgło: śruby 23 N·m (5.0/5.7/6.5) albo 24 N·m (7.4) (s. 6-668). Łopatki zamontowane odwrotnie powodują przegrzewanie — manual ostrzega wprost (s. 6-681).',
          'Dokręć nakrętkę sprzęgła: 5.0/5.7 — 56 N·m, 6.5 — 59 N·m (s. 6-668).',
          'Test: krótki ryk po starcie jest normalny; w korku temperatura ma stabilizować się bez wchodzenia w czerwone pole.',
        ],
      },
    ],
    partIds: ['sprzeglo-wentylatora'],
    toolNames: ['Klucz do sprzęgła wentylatora (fan clutch wrench)', 'Klucz dynamometryczny ok. 10–60 N·m'],
    links: [L.momenty, L.diagnoza],
    answers: [
      { label: 'Weryfikacja po naprawie', next: 'K2' },
      { label: 'Dalej grzeje się w korku — chłodnica/przepływ', next: 'T5' },
    ],
    sources: [`${GM99_2}, s. 6-668 (momenty), s. 6-681 (diagnostyka i kierunek łopatek)`],
  },
  R4: {
    id: 'R4', kind: 'solution',
    title: 'Chłodnica: czyszczenie, płukanie albo wymiana',
    short: 'Rdzeń aluminiowy: manual nie zaleca napraw rdzenia i zbiorników.',
    level: 'z narzędziami',
    graphic: 'uklad',
    sections: [
      {
        heading: 'Decyzja',
        body: [
          'Zatkanie z zewnątrz czyść wodą i powietrzem od strony silnika, bez gięcia żeberek i bez myjki ciśnieniowej z bliska. Zatkanie od środka (zimne strefy na skanie IR) to płukanie układu bez termostatu albo wymiana chłodnicy; środki odkamieniające manual każe stosować krótko, z neutralizatorem (tom 2, s. 6-687).',
          'Pęknięty plastikowy zbiornik, cieknący rdzeń albo nieszczelna chłodnica ATF w zbiorniku oznaczają wymianę całej chłodnicy — manual nie zaleca napraw rdzenia ani zbiorników, a chłodnicy ATF nie da się wymienić osobno (s. 6-729).',
        ],
        steps: [
          'Spuść płyn, odłącz węże, przewody ATF (i oleju silnikowego, jeśli są) oraz osłonę wentylatora.',
          'Wymień chłodnicę na dobraną po silniku, A/C i chłodnicach oleju; sprawdź gumowe poduszki mocowania.',
          'Po montażu napełnij i odpowietrz (R7), zrób test ciśnieniowy (T1) i sprawdź poziom ATF po jeździe próbnej.',
        ],
      },
    ],
    partIds: ['chlodnica', 'weze', 'korek-rc36'],
    links: [L.pojemnosci, L.diagnoza],
    answers: [
      { label: 'Odpowietrzanie i napełnianie', next: 'R7' },
      { label: 'Weryfikacja po naprawie', next: 'K2' },
    ],
    sources: [`${GM99_2}, s. 6-720 (wymiana chłodnicy), s. 6-729 (budowa), s. 6-687 (płukanie)`],
  },
  R5: {
    id: 'R5', kind: 'solution',
    title: 'Korek, węże i połączenia',
    short: 'Najtańsze przyczyny najpierw: korek 103 kPa, węże, opaski, złączka nagrzewnicy.',
    level: 'każdy',
    graphic: 'test',
    sections: [
      {
        heading: 'Procedura',
        steps: [
          'Korek, który nie trzyma 103 kPa w teście (T1), wymień na właściwy dla silnika (benzyna RC-36 wg tabel GM; diesel ma korek na zbiorniku ciśnieniowym).',
          'Węże miękkie, spuchnięte, popękane albo „chrupiące” wymień parami z opaskami. Opaski sprężynowe zakładaj na suche, niemalowane króćce; manual nie zaleca ich ponownego użycia na zamiennych wężach (tom 2, s. 6-689).',
          'Sprawdź złączkę węża nagrzewnicy przy kolektorze i wężyk do zbiorniczka — drobne sączenie tam daje ubytek bez kałuży.',
          'Po naprawie powtórz test ciśnieniowy i obserwuj poziom przez kilka cykli nagrzania.',
        ],
      },
    ],
    partIds: ['korek-rc36', 'weze'],
    toolNames: ['Tester ciśnienia układu chłodzenia z adapterem korka'],
    links: [L.diagnoza, L.pojemnosci],
    answers: [
      { label: 'Weryfikacja po naprawie', next: 'K2' },
      { label: 'Dalej ubywa — test spalin', next: 'T6' },
    ],
    sources: [`${GM99_2}, s. 6-683 (test korka), s. 6-689 (opaski i węże), s. 6-678 (ubytek)`],
  },
  R6: {
    id: 'R6', kind: 'solution',
    title: 'Nagrzewnica: przepływ, zapowietrzenie, wymiana',
    short: 'Oba węże gorące = przepływ jest; jeden zimny = zapchana/zapowietrzona.',
    level: 'z narzędziami',
    graphic: 'uklad',
    sections: [
      {
        heading: 'Diagnostyka przed demontażem deski',
        steps: [
          'Rozgrzej silnik do zakresu 87–97 °C, ogrzewanie na maksimum. Porównaj temperaturę obu węży nagrzewnicy ręką lub pirometrem.',
          'Oba gorące, a w kabinie zimno: przepływ jest — szukaj klapy temperatury, siłownika i sterowania HVAC, nie nagrzewnicy.',
          'Jeden gorący, drugi wyraźnie zimniejszy: brak przepływu. Najpierw odpowietrz układ (R7), potem spróbuj płukania nagrzewnicy wstecznego wodą o niskim ciśnieniu (praktyka warsztatowa; uważaj na stary rdzeń).',
          'Słodki zapach, zaparowane szyby, mokry dywanik pasażera: nieszczelna nagrzewnica. Manual stawia ją na końcu tabeli ubytku (tom 2, s. 6-679, kroki 19–20), a wymiana to praca przy desce rozdzielczej (rozdział HVAC, tom 1, s. 1-185 wg spisu treści).',
        ],
      },
    ],
    partIds: ['nagrzewnica', 'weze'],
    toolNames: ['Termometr IR (pirometr)', 'Lejek do odpowietrzania (no-spill funnel)'],
    links: [L.diagnoza, L.uszczelki],
    answers: [
      { label: 'Odpowietrzanie układu', next: 'R7' },
      { label: 'Silnik za zimny — termostat', next: 'T2' },
      { label: 'Weryfikacja po naprawie', next: 'K2' },
    ],
    sources: [`${GM99_2}, s. 6-679 (nagrzewnica w tabeli ubytku); spis treści HVAC tom 1, s. 1-185`],
  },
  R7: {
    id: 'R7', kind: 'solution',
    title: 'Napełnianie i odpowietrzanie układu',
    short: 'Powoli przez lejek, do 13 mm pod szyjką; po otwarciu termostatu uzupełnij.',
    level: 'każdy',
    graphic: 'uklad',
    sections: [
      {
        heading: 'Procedura manuala',
        steps: [
          'Upewnij się, że korek spustowy chłodnicy jest zamknięty, a korek spustowy bloku dokręcony.',
          'Wlej DEX-COOL (albo właściwy dla rocznika płyn) i czystą wodę pitną w proporcji 50/50. Stary płyn użyj ponownie tylko, gdy jest czysty i klarowny (tom 2, s. 6-686).',
          'Załóż duży lejek na szyjkę chłodnicy (diesel: zbiornik ciśnieniowy) i wlewaj powoli — przy zamkniętym termostacie napełnianie idzie wolno.',
          'Benzyna: napełnij do 13 mm poniżej szyjki. Uruchom silnik i rozgrzej; gdy termostat się otworzy, poziom może spaść — uzupełnij.',
          'Załóż korek, sprawdź poziom w zbiorniczku wyrównawczym i uzupełnij. Ogrzewanie na maksimum pomaga wypchnąć powietrze z nagrzewnicy (praktyka warsztatowa).',
          'Po pierwszym pełnym cyklu nagrzania i ostygnięcia sprawdź poziom na zimno jeszcze raz.',
        ],
        bullets: [
          'Powietrze w układzie daje falującą wskazówkę, bulgotanie i słabe ogrzewanie mimo sprawnych części.',
          'Nie mieszaj technologii płynów przy dolewce — węzeł D1.',
        ],
      },
    ],
    partIds: ['dexcool', 'korek-rc36'],
    toolNames: ['Lejek do odpowietrzania (no-spill funnel)', 'Refraktometr do płynu chłodniczego'],
    links: [L.pojemnosci, L.diyTermostat, L.diyPompa],
    answers: [
      { label: 'Weryfikacja po naprawie', next: 'K2' },
      { label: 'DEX-COOL czy zielony? Obie szkoły', next: 'D1' },
    ],
    sources: [`${GM99_2}, s. 6-686 (Draining and Filling Cooling System)`],
  },
  R8: {
    id: 'R8', kind: 'solution',
    title: 'Płyn w oleju / spaliny w płynie: kolektor czy głowica?',
    short: 'W Vortecu najpierw uszczelki kolektora; głowica po dowodach, nie z objawu.',
    level: 'warsztat',
    graphic: 'test',
    sections: [
      {
        heading: 'Rozróżnienie',
        body: [
          'Manualowa tabela ubytku prowadzi przez uszczelkę głowicy do pękniętej głowicy lub bloku i dopiero potem nagrzewnicy (tom 2, s. 6-679, kroki 15–20), a test spalin (s. 6-685) potwierdza przedostawanie się gazów. W praktyce Vorteców płyn w oleju częściej pochodzi z uszczelek kolektora dolotowego niż z głowic — dlatego ten temat ma osobny przewodnik z testami ciśnieniowym i block testem.',
          'Nie jeździj z płynem w oleju: rozcieńczony olej niszczy panewki. Dodatni block test + misfire na jednym cylindrze + „umyta” świeca wzmacniają podejrzenie głowicy; sam ubytek płynu bez tych dowodów nie skazuje głowicy.',
        ],
      },
    ],
    codes: ['P0300'],
    links: [L.uszczelki, L.p0300, L.usterki, L.l31],
    answers: [
      { label: 'Od początku drzewka (link do uszczelek powyżej)', next: 'C0' },
      { label: 'Test spalin jeszcze raz / potwierdzenie', next: 'T6' },
      { label: 'Weryfikacja po naprawie', next: 'K2' },
    ],
    sources: [`${GM99_2}, s. 6-679 (kroki 15–20), s. 6-685 (test spalin)`],
  },
  K2: {
    id: 'K2', kind: 'check',
    title: 'Weryfikacja po naprawie',
    short: 'Zakres 87–97 °C, stabilny poziom, ogrzewanie działa, brak wycieków.',
    level: 'każdy',
    graphic: 'uklad',
    sections: [
      {
        heading: 'Kontrola końcowa',
        steps: [
          'Rozgrzej silnik: temperatura ma stabilizować się w zakresie 87–97 °C, górny wąż gorący po otwarciu termostatu, ogrzewanie gorące.',
          'Jazda próbna: korek miejski i odcinek pod obciążeniem. Wskazówka nie ma wędrować w czerwone pole.',
          'Po ostygnięciu sprawdź poziom na zimno i obejrzyj miejsca naprawy; powtórz test ciśnieniowy, jeśli był wyciek.',
          'Skasuj kody (P0128/P0117/P0118), jeśli były, i sprawdź po kilku cyklach, czy nie wracają.',
        ],
      },
    ],
    toolNames: ['Skaner OBD-II z odczytem ECT na żywo', 'Tester ciśnienia układu chłodzenia z adapterem korka'],
    codes: ['P0128'],
    links: [L.diagnoza, L.p0128, L.pojemnosci],
    answers: [
      { label: 'Dalej się grzeje — rozróżnienie od nowa', next: 'M1' },
      { label: 'Wszystko dobrze — od początku drzewka', next: 'C0' },
    ],
    sources: [`${GM99_2}, s. 6-679 (zakres pracy), s. 6-684 (test ciśnieniowy)`],
  },
  O1: {
    id: 'O1', kind: 'info',
    title: 'Jak działa układ chłodzenia i po co ciśnienie?',
    short: 'Ciśnienie 103 kPa podnosi wrzenie; zbiorniczek oddaje płyn przy stygnięciu.',
    graphic: 'uklad',
    sections: [
      {
        heading: 'Zasada działania',
        body: [
          'Pompa odśrodkowa tłoczy płyn przez blok i głowice. Zimny silnik: termostat zamknięty, płyn krąży w silniku i nagrzewnicy, silnik szybko osiąga temperaturę. Gorący: termostat otwiera drogę przez chłodnicę poprzeczną z aluminiowym rdzeniem i plastikowymi zbiornikami; w prawym zbiorniku siedzi chłodnica ATF, w lewym opcjonalna oleju silnikowego (tom 2, s. 6-728–6-729).',
          'Korek z zaworem ciśnieniowym i podciśnieniowym trzyma 103 kPa: wrzenie rośnie do ok. 125 °C, a przy nagrzaniu nadmiar płynu idzie do zbiorniczka wyrównawczego i wraca przy stygnięciu, więc chłodnica zawsze jest pełna (s. 6-727). Diesel ma zamiast tego ciśnieniowy zbiornik wyrównawczy z korkiem na zbiorniku.',
          'Wentylator główny napędza pasek przez sprzęgło wiskotyczne; pomocniczy elektryczny (jeśli jest) włącza komputer przy ECT powyżej 107 °C albo wysokim ciśnieniu klimatyzacji (s. 6-730).',
        ],
      },
    ],
    links: [L.l31, L.pojemnosci, L.diagnoza],
    answers: [
      { label: 'DEX-COOL: fakty i mity', next: 'O2' },
      { label: 'Od początku drzewka', next: 'C0' },
    ],
    sources: [`${GM99_2}, s. 6-727–6-730 (Description and Operation)`],
  },
  O2: {
    id: 'O2', kind: 'info',
    title: 'DEX-COOL: fakty z manuala i mity',
    short: '240 000 km / 60 mies., 50/50, maks. 70%; domieszka krzemianowa skraca wymianę.',
    sections: [
      {
        heading: 'Fakty',
        bullets: [
          'DEX-COOL opracowano na 240 000 km (150 000 mil) lub 5 lat; mieszanka 50/50 z wodą pitną daje ochronę do −37 °C i wrzenie do 129 °C (tom 2, s. 6-727).',
          'Silniejszy niż 70% roztwór pogarsza ochronę przed zamarzaniem; czysty koncentrat zamarza przy −22 °C (s. 6-727).',
          'Dolanie płynu krzemianowego: wymiana po 50 000 km / 24 mies. i ryzyko korozji (s. 6-686).',
          'Glikolu propylenowego nie wolno używać w autach fabrycznie z DEX-COOL; stężenie mierz refraktometrem, nie areometrem (s. 6-682).',
        ],
        body: [
          'Mit „DEX-COOL zjada uszczelki” miesza przyczynę ze skutkiem: zaniedbany, stary płyn i powietrze w układzie (niski poziom, słaby korek) robią osady w każdej technologii. Manual nie każe uciekać od DEX-COOL — każe trzymać poziom, ciśnienie i interwał. Obie szkoły wyboru płynu rozpisuje węzeł D1.',
        ],
      },
    ],
    partIds: ['dexcool'],
    toolNames: ['Refraktometr do płynu chłodniczego'],
    links: [L.pojemnosci, L.uszczelki],
    answers: [
      { label: 'DEX-COOL czy zielony? Obie szkoły', next: 'D1' },
      { label: 'Wymiana płynu i odpowietrzanie', next: 'R7' },
      { label: 'Od początku drzewka', next: 'C0' },
    ],
    sources: [`${GM99_2}, s. 6-727, s. 6-686, s. 6-682`],
  },
  Z1: {
    id: 'Z1', kind: 'info',
    title: '7.4, 4.3, diesel 6.5 i TBI — co się różni?',
    short: 'Te same zasady, inne momenty, korek i termostaty. Nie przenoś wartości na ślepo.',
    graphic: 'uklad',
    sections: [
      {
        heading: 'Różnice',
        bullets: [
          '7.4 L29: króciec termostatu 37 N·m (nie 28), śruby łopatek wentylatora 24 N·m; reszta zasad jak 5.0/5.7 (tom 2, s. 6-668).',
          '4.3 L35: układ analogiczny do V8, ale rozdziału jego mechaniki nie ma w manualu 1999 C/K — momenty tego silnika oznaczamy „do zweryfikowania”, nie zgadujemy.',
          'Diesel 6.5: ciśnieniowy zbiornik wyrównawczy z korkiem na zbiorniku (nie na chłodnicy), crossover termostatu 42 N·m, nakrętka sprzęgła 59 N·m, śruby pompy 23/42 N·m wg miejsca (s. 6-668, 6-727). Wczesne 6.5 miały słabsze chłodzenie — szczegóły na karcie silnika.',
          'Starsze TBI 1988–1995: fabrycznie płyn zielony GM 6038-M z wymianą 48 000 km / 24 mies. (dane strony z instrukcji obsługi), pompa o innym kierunku obrotu niż Vortec — dobieraj części po roczniku i VIN.',
        ],
      },
    ],
    links: [L.l29, L.l35, L.l31, L.pojemnosci, L.momenty],
    answers: [
      { label: 'Od początku drzewka', next: 'C0' },
      { label: 'Podstawy kontroli', next: 'K1' },
    ],
    sources: [`${GM99_2}, s. 6-668 (momenty), s. 6-727 (diesel: zbiornik ciśnieniowy)`],
  },
};
