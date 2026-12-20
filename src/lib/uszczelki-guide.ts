import type { GuideGraphic, GuideNode, GuidePart, GuideTool, GuideValue } from './guide-tree';

/**
 * Przewodnik Uszczelki kolektora dolotowego — drzewko decyzyjne dla Vortec
 * 5.0 L30 / 5.7 L31 (główny zakres, manual GM 1999 tom 1–2), z notą o
 * 7.4 L29 (inne momenty) i 4.3 L35 (brak rozdziału mechaniki w manualu
 * 1999 C/K — wartości do zweryfikowania). Treść własnymi słowami; przy
 * wartościach dokument i strona. Ceny świadomie nie są pokazywane.
 * ASIN-ów nie podano: wyszukiwarka była niedostępna w tej sesji, więc
 * wszystkie linki afiliacyjne prowadzą do wyszukiwania Amazon po numerze.
 */

export const USZCZELKI_GRAPHICS: Record<string, GuideGraphic> = {
  kolektor: {
    id: 'kolektor',
    src: '/uszczelki-illustrations/kolektor-rozstrzelony.svg',
    alt: 'Ilustracja techniczna rozstrzelonego kolektora dolotowego Vortec: górny kolektor, dolny kolektor aluminiowy, uszczelki, blok silnika, rozdzielacz i króciec termostatu z wężem',
    plate: 'KOLEKTOR DOLOTOWY VORTEC',
    view: 'Widok rozstrzelony',
    caption: 'Górny kolektor (plenum) schodzi osobno, dolny kolektor aluminiowy siedzi na uszczelkach przy głowicach; kanały płynu chłodzącego przechodzą przez uszczelkę w narożnikach.',
    legend: ['Górny kolektor (plenum)', 'Dolny kolektor aluminiowy', 'Uszczelki dolnego kolektora i rozdzielacz', 'Blok i głowice — powierzchnie uszczelniane'],
  },
  test: {
    id: 'test',
    src: '/uszczelki-illustrations/test-cisnieniowy.svg',
    alt: 'Ilustracja techniczna komory silnika V8 z testerem ciśnieniowym układu chłodzenia na szyjce chłodnicy i zaznaczonymi kroplami miejscami kontroli wycieków',
    plate: 'TEST CIŚNIENIOWY CHŁODZENIA',
    view: 'Widok z góry',
    caption: 'Pompka testera na szyjce chłodnicy podnosi ciśnienie na zimnym silniku; krople pokazują miejsca, które oglądasz w pierwszej kolejności.',
    legend: ['Tester ciśnieniowy na chłodnicy', 'Przednie narożniki kolektora', 'Okolice termostatu i króćca', 'Pompa wody, węże i zbiorniczek'],
  },
  kolejnosc: {
    id: 'kolejnosc',
    src: '/uszczelki-illustrations/kolejnosc-dokrecania.svg',
    alt: 'Ilustracja techniczna dolnego kolektora z góry z ośmioma śrubami ponumerowanymi w kolejności dokręcania 1 do 8 i wałkami RTV na przedniej i tylnej krawędzi bloku',
    plate: 'KOLEJNOŚĆ DOKRĘCANIA 1–8',
    view: 'Rzut z góry',
    caption: 'Strzałka wskazuje przód silnika. Śruby dokręcasz w kolejności 1–8 w trzech etapach; falowane linie na krótkich krawędziach to wałek RTV na „china walls” bloku.',
    legend: ['Śruby 1–4: środek, na krzyż', 'Śruby 5–8: narożniki', 'Wałek RTV przód i tył bloku', 'Strzałka: przód silnika'],
  },
  przekroj: {
    id: 'przekroj',
    src: '/uszczelki-illustrations/uszczelka-przekroj.svg',
    alt: 'Ilustracja techniczna przekroju uszczelki kolektora: po lewej pęknięty nośnik plastikowy, po prawej nośnik z wkładką metalową, kanał płynu chłodzącego pod uszczelką',
    plate: 'USZCZELKA: PLASTIK vs METAL',
    view: 'Przekrój porównawczy',
    caption: 'Po lewej nośnik plastikowy z pęknięciem przy kanale płynu, po prawej nośnik z rdzeniem metalowym. Obie szkoły opisujemy w drzewku bez rozstrzygania na siłę.',
    legend: ['Kolektor aluminiowy', 'Uszczelka z koralikiem gumowym', 'Pęknięcie nośnika plastikowego', 'Głowica i kanał płynu chłodzącego'],
  },
};

export const USZCZELKI_PARTS: GuidePart[] = [
  {
    id: 'ms98000t', name: 'Zestaw uszczelek dolnego kolektora z rdzeniem metalowym (PermaDryPlus)', number: 'Fel-Pro MS98000T',
    fitment: 'Vortec 5.0/5.7, 1996–2000 (wg katalogu części na stronie)',
    note: 'Szkoła „metalowa”: sztywny nośnik ma mniej pracować przy niskim momencie dokręcania. Sprawdź zawartość zestawu (uszczelki pokryw zaworów, o-ringi) przed zamówieniem.',
    search: 'Fel-Pro MS98000T intake manifold gasket set',
  },
  {
    id: 'uszczelka-plastik', name: 'Zestaw uszczelek dolnego kolektora typu OEM (nośnik plastikowy)', number: 'zestaw OEM-style 5.0/5.7 Vortec',
    fitment: 'Vortec 5.0/5.7, 1996–2000 — dobierz po VIN',
    note: 'Szkoła „fabryczna”: taki typ montowano seryjnie. Numeru GM nie potwierdzono w tej sesji (do zweryfikowania po VIN/katalogu) — link prowadzi do wyszukiwania, nie do konkretnego produktu.',
    search: 'Vortec 5.7 intake manifold gasket set 1996 1999',
  },
  {
    id: 'felpro-1255', name: 'Uszczelki kolektora Fel-Pro 1255 (wymieniane w planie poradnika)', number: 'Fel-Pro 1255',
    fitment: 'do zweryfikowania w katalogu Fel-Pro dla Twojego silnika',
    note: 'Numer pochodzi z planu poradników gmt400.pl; dopasowania do L30/L31 nie udało się potwierdzić w tej sesji. Nie zamawiaj bez sprawdzenia katalogu.',
    search: 'Fel-Pro 1255 intake gasket',
  },
  {
    id: 'ms90269', name: 'Zestaw uszczelek górnego kolektora (plenum)', number: 'Fel-Pro MS90269',
    fitment: 'Vortec 5.0/5.7, 1996–2000',
    note: 'Górny kolektor i tak schodzi przy tej naprawie — uszczelka plenum jest jednorazowa.',
    search: 'Fel-Pro MS90269 plenum gasket set',
  },
  {
    id: 'termostat', name: 'Termostat 195 °F (91 °C)', number: 'ACDelco 131-113',
    fitment: 'C/K 1500 1996–1999, 5.0/5.7 (wg katalogu części na stronie)',
    note: 'Manual 1999 nie podaje temperatury otwarcia wprost — zakres pracy 87–97 °C z testu kredkami termicznymi (s. 6-679).',
    search: 'ACDelco 131-113 thermostat',
  },
  {
    id: 'pompa-wody', name: 'Pompa wody', number: 'ACDelco 252-711', gmNumber: '88926225',
    fitment: '4.3/5.0/5.7 Vortec 1996–1999 (wg katalogu części na stronie)',
    note: 'Wymieniaj z nowymi uszczelkami; śruby pompy 41 N·m (manual 1999 tom 2, s. 6-709).',
    asin: 'B000C9NPBA', search: 'ACDelco 252-711 water pump',
  },
  {
    id: 'dexcool', name: 'Płyn chłodniczy DEX-COOL (koncentrat lub gotowy 50/50)', number: 'DEX-COOL',
    fitment: 'fabryczne napełnienie GMT400 od 1996',
    note: 'Mieszanka 50/50 z czystą wodą pitną (manual 1999 tom 1, s. 0-44). Nie mieszaj technologii bez płukania.',
    search: 'DEX-COOL coolant concentrate',
  },
  {
    id: 'rtv', name: 'Masa uszczelniająca RTV do „china walls” (odporna na olej i płyn)', number: 'GM 12346141 / RTV',
    fitment: 'przednia i tylna krawędź bloku pod kolektorem',
    note: 'Manual każe wałek 5 mm przedłużony 13 mm na uszczelki (s. 6-208–6-209). Nadmiar masy szkodzi uszczelnieniu.',
    asin: 'B0002UEN1U', search: 'Permatex Ultra Black RTV gasket maker',
  },
  {
    id: 'threadlock', name: 'Klej do gwintów śrub kolektora', number: 'GM 12345382',
    fitment: 'śruby dolnego i szpilki górnego kolektora',
    note: 'Manual: nałóż na gwinty śrub dolnego kolektora przed dokręcaniem (s. 6-209).',
    search: 'GM 12345382 threadlocker',
  },
  {
    id: 'korek', name: 'Korek chłodnicy 103 kPa (15 psi)', number: 'korek 15 psi',
    fitment: 'silniki benzynowe GMT400',
    note: 'Ciśnienie korka z manuala 1999 tom 2, s. 6-727. Słaby korek obniża temperaturę wrzenia i gubi płyn do zbiorniczka.',
    search: 'radiator cap 15 psi GM truck 1999',
  },
  {
    id: 'weze', name: 'Węże chłodnicy i nagrzewnicy z opaskami', number: 'węże wg silnika/rocznika',
    fitment: 'dobierz po silniku i nadwoziu',
    note: 'Manual odradza ponowne użycie opasek sprężynowych na wężach zamiennych (s. 6-691).',
    search: 'radiator hose set 1999 Suburban 5.7',
  },
  {
    id: 'olej-filtr', name: 'Olej silnikowy i filtr (po naprawie z płynem w oleju)', number: 'filtr PF1218 / PF52 wg silnika',
    fitment: '5.0/5.7: pojemność z filtrem 4,8 l (tom 1, s. 0-43)',
    note: 'Jeśli płyn dostał się do oleju, wymień olej i filtr po naprawie; przy silnym zanieczyszczeniu rozważ drugą wymianę po krótkiej jeździe.',
    search: 'ACDelco PF1218 oil filter',
  },
  {
    id: 'uszczelka-rozdzielacza', name: 'Uszczelka rozdzielacza zapłonu', number: 'uszczelka rozdzielacza Vortec',
    fitment: 'Vortec 5.0/5.7',
    note: 'Manual każe wyrzucić starą i założyć nową przy montażu rozdzielacza (s. 6-108 i 6-210).',
    search: 'distributor gasket Vortec 5.7',
  },
];

export const USZCZELKI_TOOLS: GuideTool[] = [
  { name: 'Tester ciśnieniowy układu chłodzenia z adapterem na korek', search: 'cooling system pressure tester kit', note: 'Manual: normalne ciśnienie robocze, nie przekraczać 138 kPa (20 psi), s. 6-684.' },
  { name: 'Barwnik UV do płynu chłodzącego i lampa UV', search: 'coolant UV dye leak detection kit' },
  { name: 'Lusterko inspekcyjne teleskopowe i latarka', search: 'telescopic inspection mirror automotive' },
  { name: 'Zestaw block tester (test spalin w płynie)', search: 'combustion leak tester block tester kit' },
  { name: 'Tester kompresji cylindrów', search: 'engine compression tester kit' },
  { name: 'Tester szczelności cylindrów (leak-down)', search: 'cylinder leak down tester kit' },
  { name: 'Klucz dynamometryczny małego zakresu (ok. 3–25 N·m)', search: 'low range torque wrench 3-25 Nm', note: 'Momenty kolektora Vortec są niskie: 3, 12 i 15 N·m.' },
  { name: 'Plastikowy skrobak do uszczelek i środek do czyszczenia powierzchni', search: 'plastic gasket scraper surface cleaner' },
  { name: 'Skaner OBD-II (kody, liczniki misfire, temperatura ECT)', search: 'OBD2 scanner live data' },
  { name: 'Lejek do odpowietrzania chłodnicy (spill-free funnel)', search: 'spill free coolant funnel kit' },
];

const GM99_2 = 'Manual serwisowy GM 1999 C/K Truck, tom 2 (GMT/99-CK-2)';
const GM99_1 = 'Manual serwisowy GM 1999 C/K Truck, tom 1 (GMT/99-CK-1)';
const KATALOG = 'Katalog części gmt400.pl (numery zamienników zweryfikowane wcześniej na stronie, nie w manualu GM)';

export const USZCZELKI_VALUES: GuideValue[] = [
  { label: 'Śruby dolnego kolektora 5.0/5.7 — 3 etapy w kolejności 1–8', value: '3 N·m → 12 N·m → 15 N·m', source: 'GM 1999 tom 2, s. 6-20 i 6-209' },
  { label: 'Szpilki górnego kolektora 5.0/5.7 — 2 etapy', value: '5 N·m → 10 N·m', source: 'GM 1999 tom 2, s. 6-21 i 6-176' },
  { label: 'Śruby dolnego kolektora 7.4 L29 (inny silnik!)', value: '30 N·m → 40 N·m w kolejności', source: 'GM 1999 tom 2, s. 6-439' },
  { label: 'Wałek masy na „china walls” bloku', value: '5 mm, przedłużony 13 mm na każdą uszczelkę', source: 'GM 1999 tom 2, s. 6-208–6-209' },
  { label: 'Klej do gwintów śrub kolektora', value: 'GM 12345382 lub odpowiednik', source: 'GM 1999 tom 2, s. 6-209' },
  { label: 'Ciśnienie korka chłodnicy', value: '103 kPa (15 psi)', source: 'GM 1999 tom 2, s. 6-727' },
  { label: 'Test ciśnieniowy układu — sufit', value: 'nie przekraczać 138 kPa (20 psi)', source: 'GM 1999 tom 2, s. 6-684' },
  { label: 'Test korka na testerze', value: '103 kPa (15 psi), trzyma ok. 10 s w segmencie skali', source: 'GM 1999 tom 2, s. 6-683' },
  { label: 'Płyn fabryczny i mieszanka', value: 'DEX-COOL 50/50 z czystą wodą pitną', source: 'GM 1999 tom 1, s. 0-44; tom 2, s. 6-686' },
  { label: 'Interwał serwisu chłodzenia (DEX-COOL)', value: '240 000 km / 150 000 mil lub 60 miesięcy', source: 'GM 1999 tom 1, harmonogram; tom 2, s. 6-727' },
  { label: 'Po dolaniu płynu z krzemianami', value: 'wymiana po 50 000 km / 30 000 mil lub 24 mies.', source: 'GM 1999 tom 2, s. 6-686' },
  { label: 'Pojemność układu 5.7 z klimatyzacją', value: '19,0 l (20,0 qt); bez klimy 16,6 l', source: 'GM 1999 tom 1, s. 0-43' },
  { label: 'Pojemność układu 5.0 z klimatyzacją', value: '17,0 l (18,0 qt); bez klimy 16,6 l', source: 'GM 1999 tom 1, s. 0-43' },
  { label: 'Pojemność układu 7.4 z klimatyzacją', value: '26,0 l (27,5 qt); bez klimy 23,5 l', source: 'GM 1999 tom 1, s. 0-43' },
  { label: 'Zakres pracy termostatu (test kredkami)', value: '87–97 °C; termostat zamienny 195 °F (91 °C)', source: 'GM 1999 tom 2, s. 6-679; katalog części' },
  { label: 'Śruby pompy wody (benzyna)', value: '41 N·m (30 lb-ft)', source: 'GM 1999 tom 2, s. 6-668 i 6-709' },
  { label: 'Króciec termostatu 5.0/5.7 — rozbieżność manuala', value: '28 N·m (s. 6-668/6-705) vs 25 N·m (s. 6-21)', source: 'GM 1999 tom 2 — obie wartości w manualu' },
  { label: 'Kompresja — minimum', value: 'nie mniej niż 690 kPa (100 psi) i 70% najwyższego cylindra', source: 'GM 1999 tom 2, s. 6-32' },
  { label: 'Ochrona przed zamarzaniem / wrzeniem (50/50)', value: '−37 °C / do 129 °C', source: 'GM 1999 tom 2, s. 6-727' },
];

export const USZCZELKI_START = 'U0';

export const USZCZELKI_NODES: Record<string, GuideNode> = {
  U0: {
    id: 'U0', kind: 'start',
    title: 'Co dzieje się z Twoim autem?',
    short: 'Wybierz objaw. Drzewko poprowadzi Cię testami do źródła ubytku płynu.',
    graphic: 'kolektor',
    sections: [
      {
        heading: 'Dlaczego uszczelka kolektora w Vortec to osobny temat',
        body: [
          'W Vortec 5.0/5.7 dolny kolektor aluminiowy uszczelnia jednocześnie kanały dolotowe i kanały płynu chłodzącego przy głowicach, a dokręcany jest bardzo niskim momentem (finalnie tylko 15 N·m). Gdy uszczelka straci docisk albo jej nośnik pęknie przy kanale płynu, płyn ucieka na zewnątrz w narożnikach kolektora, do doliny silnika i oleju, albo do kanału dolotowego.',
          'Te same objawy dają jednak pompa wody, termostat, węże, chłodnica, korek i uszczelka głowicy. Dlatego drzewko zaczyna od objawu, a rozstrzyga testami — nie wymianą części na próbę.',
        ],
        bullets: [
          'Główny zakres: Vortec 5.0 L30 i 5.7 L31, 1996–2000 (wartości z manuala GM 1999).',
          '7.4 L29 ma inną konstrukcję i znacznie wyższe momenty kolektora (30 → 40 N·m) — nie przenoś wartości między silnikami.',
          '4.3 L35: w manualu 1999 C/K nie ma rozdziału mechaniki tego silnika, więc jego momenty oznaczamy „do zweryfikowania” i nie zgadujemy.',
          'Nie otwieraj korka chłodnicy na gorącym silniku — płyn pod ciśnieniem wrze gwałtownie po zdjęciu korka (ostrzeżenie manuala, s. 6-686).',
        ],
      },
    ],
    codes: ['P0300', 'P0171', 'P0174'],
    links: [
      { href: '/silniki/5-7-vortec-l31', label: 'Karta silnika L31 5.7 Vortec' },
      { href: '/silniki/5-0-vortec-l30', label: 'Karta silnika L30 5.0 Vortec' },
      { href: '/silniki/7-4-vortec-l29', label: 'Karta silnika L29 7.4 Vortec' },
      { href: '/silniki/4-3-vortec-l35', label: 'Karta silnika L35 4.3 Vortec' },
      { href: '/poradniki/zaplon', label: 'Przewodnik: zapłon Vortec' },
      { href: '/poradniki/paliwo-csfi', label: 'Przewodnik: paliwo CSFI' },
      { href: '/diagnoza', label: 'Diagnoza objawów' },
    ],
    answers: [
      { label: 'Ubywa płynu / widać wyciek / plama pod autem', next: 'A1' },
      { label: 'Płyn w oleju, „majonez” pod korkiem, rośnie poziom oleju', next: 'A2' },
      { label: 'Nierówno pracuje, misfire, świeci Check Engine', next: 'A3' },
      { label: 'Przegrzewa się, biała para z wydechu, zapach płynu', next: 'A4' },
      { label: 'Chcę od razu zrobić test ciśnieniowy', next: 'C1' },
      { label: 'Czy mogę tak jeździć? Poziom i bezpieczeństwo', next: 'B1' },
      { label: 'Mam 7.4 L29 albo 4.3 L35 — co się różni?', next: 'Z1' },
    ],
    sources: [`${GM99_2}, s. 6-19–6-21 (specyfikacje 5.0/5.7) i 6-727 (opis układu chłodzenia)`],
  },
  A1: {
    id: 'A1', kind: 'question',
    title: 'Ubytek płynu — gdzie widać ślady?',
    short: 'Miejsce śladu zawęża źródło: narożniki kolektora, przód silnika, czy nigdzie.',
    graphic: 'test',
    sections: [
      {
        heading: 'Typowe miejsca',
        bullets: [
          'Przód lub tył kolektora, przy głowicach — klasyczny wyciek uszczelki dolnego kolektora; płyn spływa po bloku i bywa mylony z wyciekiem z tyłu silnika.',
          'Okolice termostatu i króćca — uszczelka króćca, wąż górny albo sam kolektor przy przednim kanale płynu.',
          'Przód silnika, pod pompą wody — uszczelnienie wałka pompy (otwór drenażowy) albo uszczelki pompy.',
          'Chłodnica, węże, zbiorniczek wyrównawczy — manual każe sprawdzać je w tej kolejności przy ubytku płynu (s. 6-678).',
          'Śladów nie widać, a poziom spada — wyciek wewnętrzny (olej, dolot, cylinder) albo korek nie trzyma ciśnienia.',
        ],
      },
    ],
    links: [
      { href: '/diagnoza', label: 'Diagnoza objawów — wycieki i przegrzewanie' },
      { href: '/usterki', label: 'Usterki GMT400' },
    ],
    answers: [
      { label: 'Ślady przy kolektorze (przód/tył, przy głowicach)', next: 'C2' },
      { label: 'Ślady przy termostacie / wężach / chłodnicy', next: 'C3' },
      { label: 'Śladów nie widać — poziom tylko spada', next: 'C1' },
      { label: 'Nie wiem — test ciśnieniowy na zimno', next: 'C1' },
      { label: 'Najpierw zmierzę tempo ubytku', next: 'H1' },
    ],
    sources: [`${GM99_2}, s. 6-678–6-679 (Loss of Coolant — kolejność kontroli)`],
  },
  A2: {
    id: 'A2', kind: 'check', level: 'każdy',
    title: 'Płyn w oleju i „majonez” — jak poważnie?',
    short: 'Emulsja pod korkiem to sygnał, nie wyrok. Rozstrzygają poziom oleju i testy.',
    sections: [
      {
        heading: 'Co sprawdzić od razu',
        steps: [
          'Poziom oleju na bagnecie: rosnący poziom i mleczny olej na bagnecie oznaczają płyn w misce — nie jeździj tak, płyn niszczy panewki.',
          'Sam „majonez” pod korkiem wlewu przy krótkich trasach zimą bywa kondensatem wilgoci. Znaczenie ma połączenie: ubytek płynu + emulsja + ewentualnie misfire.',
          'Zapach płynu w oleju i słodkawy zapach z wydechu wzmacniają podejrzenie wycieku wewnętrznego.',
          'W Vortec płyn do doliny silnika i oleju najczęściej wpuszcza uszczelka dolnego kolektora; uszczelka głowicy częściej daje spaliny w płynie i parę z wydechu — rozróżniają to testy z tego drzewka.',
        ],
      },
    ],
    toolNames: ['Tester ciśnieniowy układu chłodzenia z adapterem na korek', 'Zestaw block tester (test spalin w płynie)'],
    links: [{ href: '/pojemnosci', label: 'Pojemności i płyny — olej 4,8 l z filtrem' }],
    answers: [
      { label: 'Olej mleczny / poziom rośnie — nie jeżdżę, testuję', next: 'C1' },
      { label: 'Tylko majonez pod korkiem, płyn nie ubywa', next: 'O1' },
      { label: 'Do tego biała para z wydechu', next: 'C4' },
    ],
    sources: [`${GM99_2}, s. 6-727 (uszkodzony kolektor/uszczelka jako przyczyna problemów chłodzenia) i 6-685 (spaliny w płynie)`],
  },
  A3: {
    id: 'A3', kind: 'info',
    title: 'Misfire i kody — czy to może być kolektor?',
    short: 'Nieszczelność dolotu daje ubogą mieszankę; płyn w kanale daje wypadanie cylindra.',
    sections: [
      {
        heading: 'Związki przyczynowe',
        bullets: [
          'Uszczelka kolektora nieszczelna od strony dolotu wpuszcza „lewe powietrze”: korekty paliwowe rosną, możliwe P0171/P0174 i nierówny bieg jałowy.',
          'Płyn przedostający się do kanału dolotowego zalewa świecę cylindra: wypadanie zapłonów P0300–P0308, czasem biała para i zapach płynu.',
          'Te same kody dają zapłon i paliwo CSFI — dlatego równolegle korzystaj z przewodników Zapłon i Paliwo, a kolektor potwierdź testami chłodzenia.',
          'Kod P0128 (termostat nie osiąga temperatury) dotyczy głównie późniejszych roczników; w manualu 1999 C/K go nie znaleźliśmy — przy wolnym nagrzewaniu sprawdź termostat procedurą z s. 6-680.',
        ],
      },
    ],
    codes: ['P0300', 'P0301', 'P0171', 'P0174'],
    toolNames: ['Skaner OBD-II (kody, liczniki misfire, temperatura ECT)'],
    links: [
      { href: '/poradniki/zaplon', label: 'Przewodnik: zapłon (P0300–P0308)' },
      { href: '/poradniki/paliwo-csfi', label: 'Przewodnik: paliwo CSFI (P0171/P0174)' },
    ],
    answers: [
      { label: 'Odczytaj kody i liczniki misfire', next: 'K1' },
      { label: 'Do tego ubywa płynu — test ciśnieniowy', next: 'C1' },
    ],
    sources: [`${GM99_2}, s. 6-680 (diagnostyka termostatu — wolne nagrzewanie)`],
  },
  A4: {
    id: 'A4', kind: 'question',
    title: 'Przegrzewanie, para, zapach płynu — który objaw dominuje?',
    short: 'Manual prowadzi przegrzewanie od ciśnienia układu, nie od wymiany części.',
    sections: [
      {
        heading: 'Kolejność z manuala (własnymi słowami)',
        bullets: [
          'Najpierw utrata ciśnienia układu (test ciśnieniowy), potem stężenie płynu, pasek, pompa wody, chłodnica, drożność kanałów, sprzęgło wentylatora i termostat (s. 6-677).',
          'Biała, słodkawa para z wydechu po nagrzaniu + ubytek płynu kieruje do testu spalin w płynie i kompresji — to ścieżka uszczelki głowicy.',
          'Sam zapach płynu po jeździe, bez plamy: mały wyciek odparowuje na gorącym silniku — lokalizuj barwnikiem UV i lusterkiem.',
        ],
      },
    ],
    answers: [
      { label: 'Przegrzewa się (temperatura rośnie)', next: 'G1' },
      { label: 'Biała para z wydechu + ubytek płynu', next: 'C4' },
      { label: 'Tylko zapach płynu, bez plamy', next: 'C2' },
    ],
    sources: [`${GM99_2}, s. 6-677 (Engine Overheating) i 6-685 (Exhaust Gas Leak Test)`],
  },
  O1: {
    id: 'O1', kind: 'info', level: 'każdy',
    title: 'Sam „majonez” pod korkiem — obserwacja zamiast rozbiórki',
    short: 'Bez ubytku płynu i bez emulsji na bagnecie to zwykle kondensat z krótkich tras.',
    sections: [
      {
        heading: 'Plan obserwacji',
        steps: [
          'Zaznacz poziom płynu w zbiorniczku na zimnym silniku i kontroluj co kilka dni w tych samych warunkach.',
          'Przejedź dłuższą trasę z pełnym nagrzaniem silnika — kondensat pod korkiem powinien zniknąć.',
          'Sprawdź odmę/PCV: zapchana wentylacja skrzyni korbowej nasila emulsję pod korkiem.',
          'Jeśli poziom płynu zacznie spadać albo olej na bagnecie zmlecznieje — wróć do testu ciśnieniowego.',
        ],
      },
    ],
    links: [{ href: '/diagnoza', label: 'Diagnoza objawów' }],
    answers: [
      { label: 'Poziom płynu jednak spada', next: 'C1' },
      { label: 'Chcę poznać płyn i interwały (DEX-COOL)', next: 'D1' },
    ],
    sources: [`${GM99_2}, s. 6-678 (kontrola ubytku płynu od oględzin i ciśnienia)`],
  },
  K1: {
    id: 'K1', kind: 'check', level: 'z narzędziami',
    title: 'Kody OBD — co pokazuje skaner?',
    short: 'Zapisz kody i ramkę zamrożoną. Kod zawęża drzewo, ale nie zastępuje testów.',
    sections: [
      {
        heading: 'Jak czytać kody w tym temacie',
        bullets: [
          'P0300–P0308: wypadanie zapłonów. Jeden cylinder + ubytek płynu = podejrzenie płynu w kanale/cylindrze; losowe wypadanie = częściej zapłon, paliwo albo nieszczelność dolotu.',
          'P0171/P0174: uboga mieszanka. Oba banki — przyczyna wspólna (dolut, paliwo, MAF); jeden bank — przyczyna miejscowa.',
          'Brak kodów nie wyklucza wycieku płynu — układ chłodzenia nie ma czujnika poziomu w chłodnicy w tych rocznikach; rozstrzyga test ciśnieniowy.',
        ],
      },
    ],
    codes: ['P0300', 'P0171', 'P0174'],
    toolNames: ['Skaner OBD-II (kody, liczniki misfire, temperatura ECT)'],
    links: [
      { href: '/poradniki/zaplon', label: 'Przewodnik: zapłon Vortec' },
      { href: '/poradniki/paliwo-csfi', label: 'Przewodnik: paliwo CSFI' },
    ],
    answers: [
      { label: 'Misfire jednego cylindra + ubytek płynu', next: 'M1' },
      { label: 'P0171/P0174 — podejrzenie nieszczelności dolotu', next: 'C2' },
      { label: 'Kody jak z zapłonu/paliwa, płynu nie ubywa', next: 'R6' },
    ],
    sources: [`${GM99_2}, s. 6-32 (kompresja przy wypadaniu cylindra)`],
  },
  G1: {
    id: 'G1', kind: 'check', level: 'z narzędziami',
    title: 'Przegrzewanie — kolejność kontroli z manuala',
    short: 'Ciśnienie, stężenie, pasek, pompa, chłodnica, wentylator, termostat.',
    sections: [
      {
        heading: 'Kroki (własnymi słowami za manualem s. 6-677)',
        steps: [
          'Test ciśnieniowy układu: utrata ciśnienia obniża temperaturę wrzenia i sama powoduje przegrzewanie.',
          'Stężenie płynu refraktometrem: ochrona do −37 °C; słaby płyn wymień. Manual odradza glikol propylenowy w autach fabrycznie z DEX-COOL (s. 6-682).',
          'Pasek napędowy: zużycie i napięcie napędzają pompę wody i wentylator.',
          'Pompa wody, drożność chłodnicy i kanałów, sprzęgło wentylatora (włączenie 65–90 °C na termometrze przy chłodnicy, s. 6-681).',
          'Termostat: test kredkami 87/97 °C albo poza autem w kąpieli — zaczyna otwierać w temperaturze znamionowej, pełne otwarcie po +15 °C (s. 6-679–6-681).',
        ],
      },
    ],
    values: [
      { label: 'Ochrona płynu 50/50', value: '−37 °C / wrzenie do 129 °C', source: 'GM 1999 tom 2, s. 6-727' },
      { label: 'Zakres pracy termostatu', value: '87–97 °C (kredki termiczne)', source: 'GM 1999 tom 2, s. 6-679' },
    ],
    toolNames: ['Tester ciśnieniowy układu chłodzenia z adapterem na korek'],
    answers: [
      { label: 'Układ nie trzyma ciśnienia', next: 'C1' },
      { label: 'Termostat podejrzany', next: 'R3' },
      { label: 'Pompa / wentylator / chłodnica podejrzane', next: 'C3' },
      { label: 'Sprawdź stężenie płynu', next: 'S1' },
    ],
    sources: [`${GM99_2}, s. 6-677 i 6-681–6-682`],
  },
  C1: {
    id: 'C1', kind: 'check', level: 'z narzędziami',
    title: 'Test ciśnieniowy układu chłodzenia — test główny',
    short: 'Na zimnym silniku: ciśnienie robocze, sufit 138 kPa. Obserwuj wskazówkę i wycieki.',
    graphic: 'test',
    sections: [
      {
        heading: 'Wykonanie (za manualem s. 6-684, własnymi słowami)',
        steps: [
          'Silnik zimny. Zdejmij korek chłodnicy powoli, do pierwszego oporu, odczekaj syk, dopiero potem odkręć do końca (s. 6-730).',
          'Podepnij tester J 24460-01 lub odpowiednik do szyjki chłodnicy. Pompuj do normalnego ciśnienia roboczego — nie przekraczaj 138 kPa (20 psi).',
          'Obserwuj wskazówkę i oglądaj wszystkie połączenia i elementy, w tym chłodnicę i nagrzewnicę. Miejsce wycieku na chłodnicy zaznacz do późniejszej lokalizacji.',
          'Osobno przetestuj sam korek na testerze: 103 kPa (15 psi), wskazówka ma zostać w segmencie skali ok. 10 sekund (s. 6-683).',
          'Ciśnienie spada, a wycieku nie widać: wyciek wewnętrzny — olej, dolot albo cylinder. Idź do lokalizacji i testu spalin.',
        ],
      },
      {
        heading: 'Interpretacja',
        bullets: [
          'Wyciek w narożniku kolektora przy ciśnieniu = uszczelka dolnego kolektora potwierdzona oględzinami.',
          'Wyciek spod pompy wody / z otworu drenażowego = pompa; z króćca = uszczelka króćca lub wąż.',
          'Układ trzyma ciśnienie na zimno, a płyn ubywa w jeździe: korek, zbiorniczek, wyciek tylko na gorąco albo spaliny wypychające płyn — test spalin.',
        ],
      },
    ],
    values: [
      { label: 'Sufit testu ciśnieniowego', value: '138 kPa (20 psi)', source: 'GM 1999 tom 2, s. 6-684' },
      { label: 'Korek chłodnicy', value: '103 kPa (15 psi), test ok. 10 s', source: 'GM 1999 tom 2, s. 6-683 i 6-727' },
    ],
    partIds: ['korek'],
    toolNames: ['Tester ciśnieniowy układu chłodzenia z adapterem na korek', 'Lusterko inspekcyjne teleskopowe i latarka'],
    answers: [
      { label: 'Wyciek przy kolektorze', next: 'D2', note: 'wybór uszczelek i naprawa' },
      { label: 'Wyciek: pompa / termostat / węże / chłodnica', next: 'C3' },
      { label: 'Ciśnienie spada, wycieku nie widać', next: 'C4' },
      { label: 'Układ trzyma, korek słaby', next: 'R4' },
      { label: 'Nie mam testera', next: 'C2', note: 'lokalizacja bez testera' },
    ],
    sources: [`${GM99_2}, s. 6-683–6-684 i 6-730`],
  },
  C2: {
    id: 'C2', kind: 'check', level: 'każdy',
    title: 'Lokalizacja wycieku: mycie, lusterko, barwnik UV',
    short: 'Czysty silnik i obserwacja po jeździe pokazują początek śladu, nie jego koniec.',
    sections: [
      {
        heading: 'Metoda',
        steps: [
          'Umyj i osusz okolice kolektora, pompy wody i króćca termostatu. Stary osad płynu myli lokalizację.',
          'Przejedź do pełnego nagrzania, zaparkuj na czystej kartce/kartonie i oglądaj lusterkiem: przednie i tylne narożniki kolektora przy głowicach, spód pompy wody, króciec, końce węży nagrzewnicy przy ścianie grodziowej.',
          'Mały wyciek: barwnik UV do płynu, jazda, oględziny lampą UV w ciemności. Ślad świeci od miejsca wycieku, nie od miejsca kapania.',
          'Pamiętaj o grawitacji i pędzie powietrza: płyn z tylnego narożnika kolektora potrafi spływać po skrzyni i wyglądać jak wyciek z tyłu silnika.',
        ],
      },
    ],
    toolNames: ['Barwnik UV do płynu chłodzącego i lampa UV', 'Lusterko inspekcyjne teleskopowe i latarka'],
    answers: [
      { label: 'Ślad zaczyna się przy kolektorze', next: 'D2' },
      { label: 'Ślad przy pompie / termostacie / wężach', next: 'C3' },
      { label: 'Nadal nie widać źródła', next: 'C1', note: 'test ciśnieniowy' },
    ],
    sources: [`${GM99_2}, s. 6-678 (oględziny układu i podłoża jako krok 1)`],
  },
  C3: {
    id: 'C3', kind: 'check', level: 'z narzędziami',
    title: 'Rozróżnienie: kolektor czy pompa, termostat, węże, chłodnica?',
    short: 'Każde źródło ma swoje miejsce śladu i swój test. Nie zgaduj po plamie na ziemi.',
    graphic: 'test',
    sections: [
      {
        heading: 'Mapa źródeł (kolejność manuala s. 6-678)',
        bullets: [
          'Chłodnica i zbiorniczek: ślady na zbiornikach bocznych, szyjce, korku i wężu przelewowym.',
          'Węże i opaski: wilgoć na końcach węży, zwłaszcza na zimno; opaski sprężynowe na wężach zamiennych manual odradza używać ponownie (s. 6-691).',
          'Uszczelka pompy wody: ślad na styku pompy z blokiem. Uszczelnienie wałka pompy: krople z otworu drenażowego pod pompą, często po postoju.',
          'Króciec termostatu: ślad na styku króćca z kolektorem — uwaga, tuż obok jest przedni kanał płynu uszczelki kolektora, więc oglądaj dokładnie miejsce startu śladu.',
          'Kolektor: ślad w narożnikach przy głowicach, przód lub tył, czasem tylko po jednej stronie.',
          'Nagrzewnica: zapach płynu w kabinie, zaparowane szyby, wilgoć pod dywanikiem pasażera.',
        ],
      },
    ],
    answers: [
      { label: 'Pompa wody cieknie', next: 'R2' },
      { label: 'Króciec / termostat cieknie', next: 'R3' },
      { label: 'Węże / opaski / chłodnica / korek', next: 'R4' },
      { label: 'Jednak kolektor', next: 'D2' },
      { label: 'Zapach płynu w kabinie — nagrzewnica?', next: 'F1' },
      { label: 'Niepewne źródło', next: 'R6' },
    ],
    sources: [`${GM99_2}, s. 6-678–6-679 i 6-691`],
  },
  C4: {
    id: 'C4', kind: 'check', level: 'warsztat',
    title: 'Test spalin w płynie (block test) — głowica czy kolektor?',
    short: 'Spaliny w płynie wskazują uszczelkę głowicy, nie kolektora. Dwa sposoby sprawdzenia.',
    sections: [
      {
        heading: 'Metoda z manuala (s. 6-685, własnymi słowami)',
        steps: [
          'Spaliny przedostające się do płynu przez uszczelkę głowicy łączą się z wodą w kwasy szkodliwe dla układu i silnika — dlatego test ma znaczenie, nie tylko diagnostyczne.',
          'Spuść płyn do poziomu tuż nad głowicami, odepnij górny wąż chłodnicy, wyjmij termostat i zdejmij pasek napędowy.',
          'Uruchom silnik i kilka razy przyspiesz. Bąble albo wyraźny wzrost poziomu płynu oznaczają przedmuch do układu chłodzenia; obejrzyj wtedy świece.',
        ],
      },
      {
        heading: 'Zestaw block tester (chemiczny)',
        bullets: [
          'Płyn wskaźnikowy zmienia kolor pod wpływem CO₂ znad szyjki chłodnicy — szybki test bez rozbiórki, stosuj wg instrukcji zestawu i na rozgrzanym silniku.',
          'Wynik dodatni + biała para + twardniejące węże na zimno = ścieżka uszczelki głowicy. Wynik ujemny przy ubytku płynu kieruje z powrotem do kolektora i wycieków zewnętrznych.',
          'Test nie rozróżnia pękniętej głowicy/bloku od uszczelki — to rozstrzyga rozbiórka i oględziny w warsztacie.',
        ],
      },
    ],
    toolNames: ['Zestaw block tester (test spalin w płynie)', 'Tester kompresji cylindrów'],
    answers: [
      { label: 'Spaliny w płynie — podejrzenie głowicy', next: 'C5' },
      { label: 'Brak spalin — wracam do kolektora/wycieków', next: 'C2' },
    ],
    sources: [`${GM99_2}, s. 6-685 (Exhaust Gas Leak Test)`],
  },
  C5: {
    id: 'C5', kind: 'check', level: 'warsztat',
    title: 'Kompresja i leak-down — który cylinder i dlaczego?',
    short: 'Minimum 100 psi i 70% najwyższego. Dwa sąsiednie niskie = podejrzenie głowicy.',
    sections: [
      {
        heading: 'Test kompresji (za manualem s. 6-32)',
        steps: [
          'Odłącz cewkę i wtryski, wyjmij wszystkie świece, zablokuj przepustnicę w pełni otwartą, naładuj akumulator.',
          'Kręć każdy cylinder przez cztery suwy sprężania, zapisuj wyniki jednakowo dla wszystkich.',
          'Norma manuala: żaden cylinder poniżej 690 kPa (100 psi) i żaden poniżej 70% najwyższego wyniku.',
          'Niski wynik + łyżka oleju do cylindra: poprawa = pierścienie; bez poprawy = zawory albo uszczelka. Dwa sąsiednie niskie bez poprawy po oleju = podejrzenie uszczelki głowicy między cylindrami.',
        ],
      },
      {
        heading: 'Leak-down',
        bullets: [
          'Sprężone powietrze w cylindrze w GMP: syczenie w dolocie = zawór dolotowy, w wydechu = wydechowy, bąble w chłodnicy = przedmuch do płynu, syczenie w skrzyni korbowej = pierścienie.',
          'Świeca „umyta” płynem (czysta, jasna) przy cylindrze z misfire wzmacnia podejrzenie płynu w cylindrze.',
        ],
      },
    ],
    values: [
      { label: 'Kompresja minimum', value: '690 kPa (100 psi) i ≥70% najwyższego cylindra', source: 'GM 1999 tom 2, s. 6-32' },
    ],
    codes: ['P0300'],
    toolNames: ['Tester kompresji cylindrów', 'Tester szczelności cylindrów (leak-down)'],
    links: [{ href: '/poradniki/zaplon', label: 'Przewodnik: zapłon — świece i misfire' }],
    answers: [
      { label: 'Dwa sąsiednie niskie / bąble w chłodnicy', next: 'R5' },
      { label: 'Kompresja równa — nie głowica', next: 'D2', note: 'kolektor / dalsza lokalizacja' },
      { label: 'Niska kompresja z innej przyczyny', next: 'R6' },
    ],
    sources: [`${GM99_2}, s. 6-32 (Engine Compression Test)`],
  },
  D1: {
    id: 'D1', kind: 'info',
    title: 'DEX-COOL czy zielony płyn? Obie szkoły, fakty z manuala',
    short: 'Fabrycznie DEX-COOL. Zielony jako alternatywa po płukaniu — z krótszym interwałem.',
    sections: [
      {
        heading: 'Co mówi manual GM 1999',
        bullets: [
          'Auto wyjechało z fabryki na GM Goodwrench DEX-COOL, opracowanym na 240 000 km / 150 000 mil lub 5 lat; przy dolewaniu/wymianie manual każe używać tylko DEX-COOL (s. 6-727).',
          'Mieszanka 50/50 z czystą wodą pitną: ochrona do −37 °C, wrzenie do 129 °C. Nie stosuj roztworu mocniejszego niż 70% — czysty płyn zamarza przy −22 °C (s. 6-727).',
          'Dolanie płynu z krzemianami (klasyczny zielony) do układu DEX-COOL: manual ostrzega przed przedwczesną korozją i skraca wymianę do 50 000 km / 30 000 mil lub 24 miesięcy (s. 6-686).',
          'Glikolu propylenowego manual wprost odradza w autach fabrycznie z DEX-COOL (s. 6-682).',
        ],
      },
      {
        heading: 'Dwie szkoły właścicieli (opinie, nie rozstrzygamy)',
        bullets: [
          'Szkoła DEX-COOL: trzymaj fabryczną technologię, długi interwał, pod warunkiem szczelnego układu i trzymania poziomu — niski poziom i powietrze w układzie to najczęstszy zarzut wobec osadów.',
          'Szkoła zielonego płynu: po dokładnym płukaniu klasyczny płyn z krzemianami i wymiana co ok. 2 lata; zwolennicy wskazują na osady i degradację uszczelek przy zaniedbanym DEX-COOL.',
          'Wspólny mianownik obu szkół: nie mieszaj technologii bez płukania, trzymaj poziom i ciśnienie układu, wymieniaj płyn w terminie swojej technologii.',
        ],
      },
      {
        heading: 'TSB 00-06-02-006D — status weryfikacji',
        body: [
          'Biuletyn o DEX-COOL o tym numerze jest wymieniany w planie poradników gmt400.pl jako „do zweryfikowania”. W tej sesji nie udało się otworzyć jego treści (wyszukiwarka niedostępna, w manualach lokalnych go nie ma), więc nie streszczamy go z pamięci. Oznaczamy: do zweryfikowania przed publikacją treści biuletynu.',
        ],
      },
    ],
    values: [
      { label: 'Interwał DEX-COOL', value: '240 000 km / 150 000 mil lub 60 mies.', source: 'GM 1999 tom 1, harmonogram; tom 2, s. 6-727' },
      { label: 'Po dolaniu płynu z krzemianami', value: '50 000 km / 30 000 mil lub 24 mies.', source: 'GM 1999 tom 2, s. 6-686' },
    ],
    partIds: ['dexcool'],
    links: [
      { href: '/pojemnosci', label: 'Pojemności i płyny GMT400' },
      { href: '/momenty-dokrecania', label: 'Momenty dokręcania' },
    ],
    answers: [
      { label: 'Wybór uszczelek kolektora — dwie szkoły', next: 'D2' },
      { label: 'Procedura wymiany uszczelek', next: 'R1' },
    ],
    sources: [`${GM99_2}, s. 6-682, 6-686 i 6-727`, `${GM99_1}, s. 0-44`],
  },
  D2: {
    id: 'D2', kind: 'info',
    title: 'Wybór uszczelek: rdzeń metalowy czy nośnik plastikowy?',
    short: 'Decyzja Pawła: pokazujemy obie szkoły z argumentami, bez rozstrzygania na siłę.',
    graphic: 'przekroj',
    sections: [
      {
        heading: 'Szkoła metalowa (np. Fel-Pro MS98000T PermaDryPlus)',
        bullets: [
          'Argument: sztywny nośnik z rdzeniem metalowym mniej „płynie” i mniej pęka przy kanale płynu przy niskim momencie 15 N·m i cyklach cieplnych.',
          'Argument: koraliki gumowe na metalu mają lepiej trzymać docisk przez lata; forumowe doświadczenia właścicieli Vortec często wskazują ten typ jako trwalszą naprawę.',
          'Zastrzeżenie: wyższa cena zestawu i konieczność idealnie czystych, równych powierzchni — sztywna uszczelka mniej wybacza nierówności.',
        ],
      },
      {
        heading: 'Szkoła fabryczna (nośnik plastikowy, OEM-style)',
        bullets: [
          'Argument: taki typ montowano seryjnie i przy prawidłowym momencie oraz czystych powierzchniach pracuje latami; tańszy i łatwiej dostępny.',
          'Argument przeciw: plastikowy nośnik z wiekiem i temperaturą potrafi pękać przy kanałach płynu — to właśnie typowa awaria opisywana przez właścicieli; jeden z użytkowników w planie poradnika zgłaszał pęknięte uszczelki gumowe.',
          'Zastrzeżenie: numeru GM zestawu nie potwierdzono w tej sesji — dobieraj po VIN i katalogu, nie po zdjęciu w ogłoszeniu.',
        ],
      },
      {
        heading: 'Co decyduje niezależnie od szkoły',
        bullets: [
          'Czyste, odtłuszczone, nieuszkodzone powierzchnie i płaskość kolektora (manual: oględziny powierzchni i kanałów, s. 6-175).',
          'Moment i kolejność: 3 → 12 → 15 N·m w kolejności 1–8, klej na gwintach, wałek RTV 5 mm na „china walls” przedłużony 13 mm na uszczelki.',
          'Montaż i dokręcanie, gdy masa jest jeszcze mokra w dotyku; nadmiar masy szkodzi uszczelnieniu (s. 6-208).',
        ],
      },
    ],
    partIds: ['ms98000t', 'uszczelka-plastik', 'felpro-1255', 'ms90269', 'rtv', 'threadlock'],
    links: [{ href: '/diy/wymiana-uszczelki-kolektora', label: 'DIY: wymiana uszczelki kolektora' }],
    answers: [
      { label: 'Przygotowanie: części i narzędzia', next: 'W1' },
      { label: 'Procedura wymiany krok po kroku', next: 'R1' },
      { label: 'Najpierw płyn: DEX-COOL czy zielony', next: 'D1' },
    ],
    sources: [`${GM99_2}, s. 6-175 i 6-208–6-209`, KATALOG],
  },
  R1: {
    id: 'R1', kind: 'solution', level: 'warsztat',
    title: 'Wymiana uszczelek dolnego kolektora — procedura',
    short: 'Demontaż osprzętu, czyszczenie, RTV w narożnikach, 3 etapy momentu, odpowietrzenie.',
    graphic: 'kolejnosc',
    sections: [
      {
        heading: 'Przygotowanie i demontaż (za manualem s. 6-56–6-62)',
        steps: [
          'Odłącz ujemny przewód akumulatora. Spuść płyn chłodniczy (kranik chłodnicy i korek spustowy bloku, s. 6-686) — na zimnym silniku.',
          'Zdejmij obudowę filtra powietrza, węże chłodnicy i nagrzewnicy, odpnij złącza elektryczne i zabezpiecz je poza polem pracy.',
          'Wyjmij rozdzielacz zapłonu (zaznacz pozycję palca i obudowy; uszczelkę rozdzielacza wyrzuć), linki gazu/tempomatu, pasek napędowy.',
          'Odsuń sprężarkę klimatyzacji bez rozpinania układu (manual: nie trzeba spuszczać czynnika), odpnij rurkę EGR i przewody paliwowe z tyłu kolektora — najpierw odciąż ciśnienie paliwa wg przewodnika Paliwo CSFI.',
          'Zdejmij wspornik pompy wspomagania, pokrywy zaworów, odkręć śruby dolnego kolektora i zdejmij kolektor jako zespół. Nie rozbieraj CSFI bez potrzeby i zabezpiecz końce układu paliwowego przed brudem (s. 6-108).',
          'Wyrzuć stare uszczelki. Oczyść wszystkie powierzchnie; obejrzyj kolektor: uszkodzenia powierzchni, niedrożne kanały EGR i chłodzenia, pęknięcia, gwinty (s. 6-175).',
        ],
      },
      {
        heading: 'Montaż — masa, uszczelki, momenty (s. 6-208–6-209)',
        steps: [
          'Nałóż łatki masy GM 12346141 lub odpowiednika ok. 4 mm na stronę głowicy uszczelki przy każdym końcu i osadź uszczelki na kołkach ustalających głowic.',
          'Wałek masy 5 mm na przedniej i tylnej górnej krawędzi bloku („china walls”), przedłużony 13 mm na każdą uszczelkę. Powierzchnie czyste i odtłuszczone; nadmiar masy szkodzi.',
          'Posadź dolny kolektor, gdy masa jest jeszcze mokra w dotyku. Nałóż klej GM 12345382 na gwinty śrub.',
          'Dokręcaj w kolejności 1–8 z rysunku w trzech etapach: 3 N·m, potem 12 N·m, finalnie 15 N·m. Manual ostrzega: kolejność i moment są krytyczne, błąd może odkształcić łożyskowanie wału korbowego.',
          'Górny kolektor na nowej uszczelce plenum: szpilki 5 N·m, potem 10 N·m (s. 6-176), klej na gwintach przy ponownym użyciu śrub.',
          'Złóż osprzęt w odwrotnej kolejności: pokrywy zaworów, wspornik wspomagania 41 N·m, sprężarka klimy 50 N·m, rozdzielacz z nową uszczelką i ustawieniem zapłonu (cam retard — przewodnik Zapłon), przewody, węże, pasek.',
        ],
      },
      {
        heading: 'Napełnienie, odpowietrzenie, kontrola (s. 6-686 i 6-705–6-706)',
        steps: [
          'Napełniaj powoli przez szyjkę chłodnicy; przy zamkniętym termostacie idzie wolno. Poziom ok. 13 mm poniżej szyjki, potem uruchom silnik i dogrzej do otwarcia termostatu — poziom może opaść, uzupełnij.',
          'Załóż korek (strzałki na korek w linii z rurką przelewową), sprawdź poziom w zbiorniczku wyrównawczym i uzupełnij.',
          'Kontrola szczelności na gorąco: narożniki kolektora, króciec, węże, pompa. Po pierwszej jeździe sprawdź poziom na zimno.',
          'Jeśli płyn był w oleju: wymień olej i filtr po naprawie i obserwuj bagnet. Skasuj kody i sprawdź liczniki misfire po jeździe próbnej.',
        ],
      },
      {
        heading: '7.4 L29 i 4.3 L35 — nie mieszaj wartości',
        bullets: [
          '7.4 L29: śruby dolnego kolektora 30 N·m, finalnie 40 N·m w kolejności (s. 6-439) — ponad dwa razy więcej niż 5.0/5.7.',
          '4.3 L35: momentów nie potwierdzono w manualu 1999 C/K (brak rozdziału) — do zweryfikowania w manualu dla tego silnika przed pracą.',
        ],
      },
    ],
    values: [
      { label: 'Dolny kolektor 5.0/5.7, kolejność 1–8', value: '3 → 12 → 15 N·m', source: 'GM 1999 tom 2, s. 6-209' },
      { label: 'Górny kolektor 5.0/5.7', value: '5 → 10 N·m', source: 'GM 1999 tom 2, s. 6-176' },
      { label: 'Wałek RTV na bloku', value: '5 mm, +13 mm na uszczelki', source: 'GM 1999 tom 2, s. 6-208–6-209' },
    ],
    partIds: ['ms98000t', 'uszczelka-plastik', 'ms90269', 'rtv', 'threadlock', 'dexcool', 'uszczelka-rozdzielacza', 'olej-filtr'],
    toolNames: ['Klucz dynamometryczny małego zakresu (ok. 3–25 N·m)', 'Plastikowy skrobak do uszczelek i środek do czyszczenia powierzchni', 'Lejek do odpowietrzania chłodnicy (spill-free funnel)', 'Tester ciśnieniowy układu chłodzenia z adapterem na korek'],
    links: [
      { href: '/diy/wymiana-uszczelki-kolektora', label: 'DIY: wymiana uszczelki kolektora' },
      { href: '/poradniki/zaplon', label: 'Przewodnik: zapłon — rozdzielacz i cam retard' },
      { href: '/poradniki/paliwo-csfi', label: 'Przewodnik: paliwo CSFI — odciążenie ciśnienia' },
      { href: '/momenty-dokrecania', label: 'Momenty dokręcania' },
      { href: '/pojemnosci', label: 'Pojemności i płyny' },
    ],
    answers: [{ label: 'Kontrola po naprawie — lista sprawdzeń', next: 'P1' }],
    sources: [`${GM99_2}, s. 6-56–6-62, 6-108, 6-175–6-176, 6-208–6-209 i 6-686`],
  },
  R2: {
    id: 'R2', kind: 'solution', level: 'z narzędziami',
    title: 'Wymień pompę wody',
    short: 'Nowe uszczelki, śruby 41 N·m, odpowietrzenie do otwarcia termostatu.',
    sections: [
      {
        heading: 'Procedura (za manualem s. 6-708–6-710)',
        steps: [
          'Spuść płyn z chłodnicy, zdejmij górną osłonę wentylatora, pasek, wentylator ze sprzęgłem i koło pasowe pompy.',
          'Odepnij dolny wąż chłodnicy i wąż nagrzewnicy od pompy, odkręć pompę od bloku i oczyść powierzchnie styku.',
          'Nowa pompa z nowymi uszczelkami, śruby dokręć na 41 N·m (30 lb-ft).',
          'Złóż węże, koło, wentylator, pasek i osłonę. Napełnij układ, pracuj na zdjętym korku do nagrzania górnego węża (termostat otwarty), uzupełnij do dolnej krawędzi szyjki, załóż korek i sprawdź szczelność.',
        ],
      },
      {
        heading: 'Uwagi',
        bullets: [
          'Krople z otworu drenażowego pompy oznaczają zużyte uszczelnienie wałka — samej uszczelki pompy wtedy nie wymieniaj, wymień pompę.',
          'Przy okazji obejrzyj sprzęgło wentylatora i pasek — manual łączy je z przegrzewaniem (s. 6-677).',
        ],
      },
    ],
    values: [{ label: 'Śruby pompy wody', value: '41 N·m (30 lb-ft)', source: 'GM 1999 tom 2, s. 6-709' }],
    partIds: ['pompa-wody', 'dexcool'],
    toolNames: ['Lejek do odpowietrzania chłodnicy (spill-free funnel)'],
    links: [{ href: '/diy/wymiana-pompy-wody', label: 'DIY: wymiana pompy wody' }],
    answers: [],
    sources: [`${GM99_2}, s. 6-708–6-710`, KATALOG],
  },
  R3: {
    id: 'R3', kind: 'solution', level: 'każdy',
    title: 'Wymień termostat i uszczelkę króćca',
    short: 'Termostat 195 °F (91 °C). Króciec: manual podaje 28 i 25 N·m — pokazujemy obie.',
    sections: [
      {
        heading: 'Procedura (za manualem s. 6-705–6-706)',
        steps: [
          'Spuść płyn do poziomu poniżej termostatu. Odkręć śruby/szpilki króćca, zdejmij króciec, termostat i uszczelkę, jeśli występuje.',
          'Oczyść powierzchnie króćca i kolektora. Nowy termostat w gnieździe, nowa uszczelka, króciec na miejscu.',
          'Dokręć śruby/szpilki króćca. Rozbieżność manuala: rozdział chłodzenia podaje 28 N·m (21 lb-ft, s. 6-668 i 6-705), tabela mechaniki silnika 25 N·m (18 lb-ft, s. 6-21). Nie przekraczaj wyższej wartości i dokręcaj równomiernie na krzyż.',
          'Uzupełnij płyn, pracuj na zdjętym korku do nagrzania górnego węża, uzupełnij na biegu jałowym do dolnej krawędzi szyjki, załóż korek strzałkami do rurki przelewowej i sprawdź szczelność.',
        ],
      },
      {
        heading: 'Test starego termostatu',
        bullets: [
          'W kąpieli 50/50 z termometrem: zaczyna otwierać w temperaturze znamionowej, pełne otwarcie po wzroście o 15 °C; używany termostat może odbiegać o ok. 6 °C bez szkody (s. 6-680–6-681).',
          'Wolne nagrzewanie i niedogrzany silnik to termostat otwarty na stałe; przegrzewanie z zimnym górnym wężem to termostat zamknięty.',
        ],
      },
    ],
    values: [
      { label: 'Termostat zamienny', value: '195 °F (91 °C), ACDelco 131-113', source: 'Katalog części; zakres 87–97 °C: GM 1999 tom 2, s. 6-679' },
      { label: 'Króciec termostatu 5.0/5.7', value: '28 N·m (s. 6-705) vs 25 N·m (s. 6-21)', source: 'GM 1999 tom 2 — rozbieżność w manualu' },
    ],
    partIds: ['termostat', 'dexcool'],
    links: [{ href: '/diy/wymiana-termostatu', label: 'DIY: wymiana termostatu' }],
    answers: [],
    sources: [`${GM99_2}, s. 6-679–6-681 i 6-705–6-706`, KATALOG],
  },
  R4: {
    id: 'R4', kind: 'solution', level: 'każdy',
    title: 'Węże, opaski, korek, chłodnica, zbiorniczek',
    short: 'Najtańsze źródła ubytku najpierw: korek 15 psi, końce węży, zbiorniki chłodnicy.',
    sections: [
      {
        heading: 'Kolejność napraw',
        steps: [
          'Korek chłodnicy: przetestuj na testerze (103 kPa, ok. 10 s) albo wymień na nowy 15 psi — słaby korek gubi płyn do zbiorniczka i obniża wrzenie.',
          'Węże: spuchnięte, popękane, miękkie przy opaskach wymień; opasek sprężynowych nie zakładaj ponownie na węże zamienne (s. 6-691). Węże zakładaj na suche, niemalowane powierzchnie przy opaskach sprężynowych.',
          'Chłodnica aluminiowa z plastikowymi zbiornikami: naprawa rdzenia i zbiorników nie jest zalecana — przy uszkodzeniu wymienia się całą chłodnicę (s. 6-729).',
          'Zbiorniczek wyrównawczy i wężyk przelewowy: pęknięcia i nieszczelność powodują ubytek bez śladu na silniku.',
          'Po naprawie: napełnienie, odpowietrzenie do otwarcia termostatu, kontrola poziomu na zimno po jeździe.',
        ],
      },
    ],
    values: [{ label: 'Korek chłodnicy', value: '103 kPa (15 psi)', source: 'GM 1999 tom 2, s. 6-727' }],
    partIds: ['korek', 'weze', 'dexcool'],
    toolNames: ['Tester ciśnieniowy układu chłodzenia z adapterem na korek'],
    links: [
      { href: '/pojemnosci', label: 'Pojemności i płyny' },
      { href: '/usterki', label: 'Usterki GMT400' },
    ],
    answers: [],
    sources: [`${GM99_2}, s. 6-678, 6-691 i 6-729`],
  },
  R5: {
    id: 'R5', kind: 'solution', level: 'warsztat',
    title: 'Uszczelka głowicy — naprawa warsztatowa',
    short: 'Spaliny w płynie i sąsiednie niskie cylindry to nie kolektor. Nie jeździj na siłę.',
    sections: [
      {
        heading: 'Dlaczego warsztat',
        bullets: [
          'Wymiana uszczelki głowicy wymaga zdjęcia głowic, kontroli płaskości i pęknięć, nowych śrub/momentów z sekwencją i kątem — manual podaje metodę preferowaną: 30 N·m i dokręcanie kątowe zależne od długości śruby (s. 6-19).',
          'Spaliny w płynie tworzą kwasy niszczące układ chłodzenia i silnik (s. 6-685), a płyn w cylindrze grozi uderzeniem hydraulicznym przy rozruchu.',
          'Przed rozbiórką warsztat powinien potwierdzić: block test, kompresję/leak-down i oględziny świec, żeby nie zdejmować głowic przy winie kolektora.',
        ],
      },
      {
        heading: 'Co ustalić z warsztatem',
        bullets: [
          'Kontrola głowic (płaskość, pęknięcia, zawory) i bloku, nowe uszczelki i śruby, wymiana oleju i płynu po naprawie.',
          'Przy okazji: uszczelki kolektora i tak schodzą przy tej pracy — ustal ich typ (szkoła metalowa/plastikowa) przed montażem.',
        ],
      },
    ],
    values: [
      { label: 'Śruby głowicy 5.0/5.7 (metoda preferowana)', value: '30 N·m, potem kąt: długa 75°, średnia 65°, krótka 55°', source: 'GM 1999 tom 2, s. 6-19' },
    ],
    partIds: ['ms98000t', 'dexcool', 'olej-filtr'],
    links: [
      { href: '/silniki/5-7-vortec-l31', label: 'Karta silnika L31' },
      { href: '/diagnoza', label: 'Diagnoza objawów' },
    ],
    answers: [],
    sources: [`${GM99_2}, s. 6-19 i 6-685`],
  },
  R6: {
    id: 'R6', kind: 'solution', level: 'warsztat',
    title: 'Dalsza diagnostyka / warsztat',
    short: 'Gdy testy nie wskazują źródła, nie wymieniaj części na próbę — zleć pomiary.',
    sections: [
      {
        heading: 'Co zlecić i co zabrać',
        bullets: [
          'Test ciśnieniowy na zimno i na gorąco, barwnik UV, block test, kompresja/leak-down — z wynikami zapisanymi per cylinder.',
          'Nagrzewnica: test ciśnieniowy obwodu nagrzewnicy przy zapachu płynu w kabinie i zaparowanych szybach.',
          'Kody OBD i liczniki misfire: przy objawach zapłonu/paliwa najpierw przewodniki Zapłon i Paliwo CSFI, dopiero potem rozbiórka kolektora.',
          'Zabierz: historię ubytku (ile płynu na ile kilometrów), typ płynu w układzie i listę już wymienionych części.',
        ],
      },
    ],
    toolNames: ['Tester ciśnieniowy układu chłodzenia z adapterem na korek', 'Zestaw block tester (test spalin w płynie)', 'Skaner OBD-II (kody, liczniki misfire, temperatura ECT)'],
    links: [
      { href: '/diagnoza', label: 'Diagnoza objawów' },
      { href: '/poradniki/zaplon', label: 'Przewodnik: zapłon Vortec' },
      { href: '/poradniki/paliwo-csfi', label: 'Przewodnik: paliwo CSFI' },
      { href: '/usterki', label: 'Usterki GMT400' },
    ],
    answers: [],
    sources: [`${GM99_2}, s. 6-677–6-685 (diagnostyka chłodzenia)`],
  },

  B1: {
    id: 'B1', kind: 'info', level: 'każdy',
    title: 'Czy mogę tak jeździć? Poziom, temperatura, olej',
    short: 'Mały ubytek bez przegrzewania to dojazd do diagnozy. Płyn w oleju to stop.',
    sections: [
      {
        heading: 'Zasady bezpieczeństwa',
        bullets: [
          'Nie otwieraj korka na gorącym silniku i nie dolewaj zimnej wody do przegrzanego silnika.',
          'Mleczny olej na bagnecie, rosnący poziom oleju albo stukanie silnika: nie jeździj — płyn w oleju niszczy panewki.',
          'Temperatura w czerwonym polu, para spod maski, brak ogrzewania przy gorącym silniku: zatrzymaj się i gaś silnik.',
          'Dolewaj tylko płyn tej samej technologii, co w układzie; wodę traktuj jako awaryjną i potem wymień płyn z płukaniem.',
        ],
      },
    ],
    partIds: ['dexcool'],
    links: [{ href: '/diagnoza', label: 'Diagnoza objawów — przegrzewanie' }],
    answers: [
      { label: 'Zmierzę tempo ubytku', next: 'H1' },
      { label: 'Od razu test ciśnieniowy', next: 'C1' },
    ],
    sources: [`${GM99_2}, s. 6-686 i 6-730 (ostrzeżenia o korku i ciśnieniu)`],
  },
  H1: {
    id: 'H1', kind: 'check', level: 'każdy',
    title: 'Pomiar tempa ubytku — ile płynu na ile kilometrów?',
    short: 'Zaznacz poziom na zimno i zapisuj dolewki. Tempo ubytku zawęża źródło.',
    sections: [
      {
        heading: 'Wykonanie',
        steps: [
          'Na zimnym silniku zaznacz poziom w zbiorniczku wyrównawczym i sprawdź poziom w chłodnicy (korek tylko na zimno).',
          'Zapisuj datę, przebieg i ilość każdej dolewki przez tydzień normalnej jazdy.',
          'Szybki ubytek (litry na setki kilometrów) + ślady zewnętrzne = wyciek pod ciśnieniem; powolny ubytek bez śladów = korek, nagrzewnica albo wyciek wewnętrzny.',
          'Równolegle kontroluj bagnet oleju i zapach z wydechu.',
        ],
      },
    ],
    answers: [
      { label: 'Ubytek szybki / ślady zewnętrzne', next: 'C2' },
      { label: 'Ubytek powolny, śladów brak', next: 'C1' },
    ],
    sources: [`${GM99_2}, s. 6-678 (oględziny i kontrola ciśnienia przy ubytku)`],
  },
  F1: {
    id: 'F1', kind: 'check', level: 'warsztat',
    title: 'Nagrzewnica — zapach płynu w kabinie i zaparowane szyby',
    short: 'Manual stawia nagrzewnicę na końcu listy ubytku płynu — po chłodnicy i pompie.',
    sections: [
      {
        heading: 'Objawy i potwierdzenie',
        bullets: [
          'Słodkawy zapach w kabinie, tłusta mgła na szybie od środka, wilgoć pod dywanikiem pasażera, ubytek bez śladów w komorze silnika.',
          'Potwierdzenie: test ciśnieniowy układu z oględzinami odpływu klimatyzacji i wnętrza; barwnik UV pomaga odróżnić nagrzewnicę od węży przy ścianie grodziowej.',
          'Węże nagrzewnicy i szybkozłącza przy ścianie grodziowej sprawdź przed skazaniem samej nagrzewnicy — to częstsze i tańsze źródło.',
        ],
      },
    ],
    toolNames: ['Tester ciśnieniowy układu chłodzenia z adapterem na korek', 'Barwnik UV do płynu chłodzącego i lampa UV'],
    answers: [
      { label: 'Węże/szybkozłącza przy grodzi cieką', next: 'R4' },
      { label: 'Sama nagrzewnica — warsztat', next: 'R6' },
    ],
    sources: [`${GM99_2}, s. 6-679 (heater core jako ostatni krok Loss of Coolant)`],
  },
  M1: {
    id: 'M1', kind: 'check', level: 'z narzędziami',
    title: 'Świece i misfire jednego cylindra przy ubytku płynu',
    short: 'Świeca „umyta” płynem i licznik misfire wskazują cylinder do kompresji.',
    graphic: 'przekroj',
    sections: [
      {
        heading: 'Oględziny',
        steps: [
          'Odczytaj liczniki misfire per cylinder i zapisz, który cylinder wypada.',
          'Wyjmij świece w kolejności cylindrów i porównaj: świeca czysta i jasna przy pozostałych ciemniejszych bywa „umyta” płynem chłodzącym.',
          'Mokra, czarna świeca to raczej paliwo/olej; biała para i zapach płynu przy tym cylindrze wzmacniają podejrzenie płynu w cylindrze.',
          'Dalej: kompresja i leak-down tego cylindra oraz block test.',
        ],
      },
    ],
    codes: ['P0300'],
    toolNames: ['Skaner OBD-II (kody, liczniki misfire, temperatura ECT)', 'Tester kompresji cylindrów'],
    links: [{ href: '/poradniki/zaplon', label: 'Przewodnik: zapłon — świece i misfire' }],
    answers: [
      { label: 'Kompresja i leak-down', next: 'C5' },
      { label: 'Świece jak z zapłonu/paliwa', next: 'R6' },
    ],
    sources: [`${GM99_2}, s. 6-32 i 6-685 (oględziny świec przy spalinach w płynie)`],
  },
  W1: {
    id: 'W1', kind: 'info', level: 'warsztat',
    title: 'Przygotowanie do wymiany uszczelek — części i narzędzia',
    short: 'Zestaw uszczelek, plenum, RTV, klej, płyn, olej. Klucz małego zakresu obowiązkowy.',
    sections: [
      {
        heading: 'Lista przed rozbiórką',
        bullets: [
          'Zestaw uszczelek dolnego kolektora (wybrana szkoła), uszczelka plenum, uszczelka rozdzielacza, ewentualnie uszczelki pokryw zaworów.',
          'Masa RTV na „china walls”, klej do gwintów GM 12345382, płyn DEX-COOL 50/50 w ilości na układ (5.7 z klimą 19,0 l), olej i filtr, jeśli płyn był w oleju.',
          'Klucz dynamometryczny małego zakresu obejmujący 3 N·m — zwykły klucz 20–200 N·m nie ustawi pierwszego etapu.',
          'Zdjęcia podłączeń węży podciśnienia i złączy przed demontażem oraz oznaczenie pozycji rozdzielacza oszczędzają godziny przy składaniu.',
          'Przy okazji oceń: termostat, węże nagrzewnicy, szybkozłącza i pompę wody — dostęp jest teraz najlepszy.',
        ],
      },
    ],
    partIds: ['ms98000t', 'ms90269', 'rtv', 'threadlock', 'dexcool', 'uszczelka-rozdzielacza'],
    toolNames: ['Klucz dynamometryczny małego zakresu (ok. 3–25 N·m)', 'Plastikowy skrobak do uszczelek i środek do czyszczenia powierzchni'],
    answers: [{ label: 'Procedura wymiany krok po kroku', next: 'R1' }],
    sources: [`${GM99_2}, s. 6-60–6-62 i 6-208–6-209`, `${GM99_1}, s. 0-43`],
  },
  Z1: {
    id: 'Z1', kind: 'info',
    title: '7.4 L29 i 4.3 L35 — inne wartości, nie kopiuj 5.7',
    short: 'L29: kolektor 30 → 40 N·m. L35: brak rozdziału w manualu 1999 — do zweryfikowania.',
    sections: [
      {
        heading: 'Różnice potwierdzone w manualu 1999',
        bullets: [
          '7.4 L29: śruby dolnego kolektora w kolejności 30 N·m, finalnie 40 N·m (s. 6-439); króciec termostatu 37 N·m (s. 6-668); pojemność układu z klimą 26,0 l (tom 1, s. 0-43).',
          '5.0/5.7: dolny kolektor tylko 3 → 12 → 15 N·m. Zastosowanie momentów L29 do L31 grozi uszkodzeniem uszczelek i kolektora.',
          '4.3 L35: manual 1999 C/K tom 2 zawiera mechanikę 5.0/5.7, 6.5 i 7.4 — rozdziału 4.3 nie ma. Momenty i procedura L35: do zweryfikowania w manualu dla tego silnika; diagnostyka chłodzenia (test ciśnieniowy, korek, płyn) jest wspólna.',
        ],
      },
    ],
    values: [
      { label: 'Dolny kolektor 7.4 L29', value: '30 → 40 N·m w kolejności', source: 'GM 1999 tom 2, s. 6-439' },
      { label: 'Dolny kolektor 5.0/5.7', value: '3 → 12 → 15 N·m w kolejności 1–8', source: 'GM 1999 tom 2, s. 6-209' },
    ],
    links: [
      { href: '/silniki/7-4-vortec-l29', label: 'Karta silnika L29 7.4 Vortec' },
      { href: '/silniki/4-3-vortec-l35', label: 'Karta silnika L35 4.3 Vortec' },
    ],
    answers: [
      { label: 'Test ciśnieniowy (wspólny dla silników)', next: 'C1' },
      { label: 'Procedura dla 5.0/5.7', next: 'R1' },
    ],
    sources: [`${GM99_2}, s. 6-439 i 6-668`, `${GM99_1}, s. 0-43`],
  },
  S1: {
    id: 'S1', kind: 'check', level: 'z narzędziami',
    title: 'Stężenie płynu — refraktometr zamiast zgadywania koloru',
    short: 'Ochrona do −37 °C przy 50/50. Areometr myli się przy innych glikolach.',
    sections: [
      {
        heading: 'Pomiar (za manualem s. 6-682)',
        steps: [
          'Użyj refraktometru (J 23688/J 26568 lub odpowiednik): mierzy załamanie światła i nie zależy od gęstości glikolu jak areometr.',
          'Pobierz próbkę spod korka na zimnym silniku, odczytaj ochronę przed zamarzaniem na skali płynu.',
          'Słaba ochrona albo brudny płyn: wymień z płukaniem i napełnij 50/50 właściwą technologią.',
          'Nie dolewaj czystego koncentratu „na zapas”: powyżej 70% ochrona przed zamarzaniem spada, czysty płyn zamarza przy −22 °C.',
        ],
      },
    ],
    values: [
      { label: 'Ochrona 50/50 DEX-COOL', value: '−37 °C, wrzenie do 129 °C', source: 'GM 1999 tom 2, s. 6-727' },
    ],
    partIds: ['dexcool'],
    answers: [
      { label: 'Płyn do wymiany — DEX-COOL czy zielony', next: 'D1' },
      { label: 'Stężenie dobre — szukaj wycieku', next: 'C1' },
    ],
    sources: [`${GM99_2}, s. 6-682 i 6-727`],
  },
  P1: {
    id: 'P1', kind: 'solution', level: 'każdy',
    title: 'Kontrola po naprawie — pierwsze dni po wymianie uszczelek',
    short: 'Poziom na zimno, szczelność na gorąco, olej, kody i liczniki misfire.',
    sections: [
      {
        heading: 'Lista sprawdzeń',
        steps: [
          'Po pierwszej jeździe do pełnego nagrzania: oględziny narożników kolektora, króćca, węży i pompy na gorąco (bez otwierania korka).',
          'Następnego ranka na zimno: poziom w chłodnicy i zbiorniczku; uzupełnij i zaznacz poziom do dalszej obserwacji.',
          'Bagnet oleju: brak emulsji i stabilny poziom; przy płynie w oleju przed naprawą wymień olej i filtr, rozważ drugą wymianę po krótkim przebiegu.',
          'Skaner: brak kodów P0300/P0171/P0174, liczniki misfire zerowe, temperatura ECT stabilna w zakresie pracy termostatu.',
          'Po tygodniu: tempo ubytku ma być zerowe. Powrót ubytku oznacza powrót do testu ciśnieniowego, nie dolewanie w ciemno.',
        ],
      },
    ],
    partIds: ['dexcool', 'olej-filtr'],
    toolNames: ['Skaner OBD-II (kody, liczniki misfire, temperatura ECT)', 'Tester ciśnieniowy układu chłodzenia z adapterem na korek'],
    links: [
      { href: '/diagnoza', label: 'Diagnoza objawów' },
      { href: '/pojemnosci', label: 'Pojemności i płyny' },
    ],
    answers: [],
    sources: [`${GM99_2}, s. 6-686 i 6-705–6-706 (napełnienie i kontrola szczelności)`],
  },
};
