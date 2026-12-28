import type { GuideGraphic, GuideNode, GuidePart, GuideTool, GuideValue } from './guide-tree';

/**
 * Przewodnik Klimatyzacja retrofit R12→R134a GMT400 — drzewko decyzyjne.
 * Zakres: wyłącznie konwersja czynnika w autach fabrycznie R12 (zwykle
 * 1988–1993) i diagnostyka układu po takiej konwersji. Klapy, dmuchawa,
 * nagrzewnica i panel opisuje przewodnik HVAC — tu ich nie dublujemy.
 * Fakty otwarte w sesji 25.12.2026: manual GM 1999 C/K tom 1 rozdz. 1
 * (specyfikacje s. 1-71, test wydajności s. 1-125, szczelność s. 1-126–1-127,
 * diagnostyka CCOT s. 1-127–1-129, odzysk/próżnia/napełnianie s. 1-144–1-146,
 * opis układu s. 1-206–1-212), katalog części GM Light Trucks 1992–1993
 * (grupy 9.170–9.213), biuletyn GM 331226 ze stycznia 1994 o retrofitach
 * (kopia wtórna, streszczona własnymi słowami), forum gmt400.com (opinie
 * właścicieli, streszczone, linki na stronie) oraz polskie źródła o ustawie
 * z 15.05.2015 r. i zaświadczeniu szkolenia (UDT) — ogólnie, nie porada prawna.
 * Części: wyłącznie wyszukiwanie Amazon przez centralny helper affiliate (tag tylko dla rynku, dla którego go ustawiono), bez ASIN i cen.
 * Numery GM tylko z katalogu 1992–1993 otwartego w tej sesji.
 */

export const KLIMA_R12_GRAPHICS: Record<string, GuideGraphic> = {
  'obieg-ccot': {
    id: 'obieg-ccot', src: '/klimatyzacja-r12-illustrations/obieg-ccot-retrofit.svg',
    alt: 'Schemat blueprint obiegu klimatyzacji CCOT GMT400: sprężarka, skraplacz przed chłodnicą, rurka rozprężna, parownik w skrzyni HVAC i akumulator-osuszacz połączone przewodami w zamknięty obieg ze strzałkami przepływu',
    plate: 'Plansza 1', view: 'Obieg CCOT',
    caption: 'Retrofit nie zmienia zasady układu: sprężarka cyklicznie włącza się i wyłącza, rurka rozprężna dławi czynnik przed parownikiem, akumulator oddziela ciecz od pary. Zmieniają się czynnik, olej, uszczelnienia, porty serwisowe i etykieta (GM 1999 tom 1, s. 1-206–1-208).',
    legend: ['Sprężarka ze sprzęgłem (R4 do 1995, HT6 od 1996)', 'Skraplacz przed chłodnicą — przepływ powietrza decyduje na postoju', 'Rurka rozprężna (orifice tube) z sitkami', 'Parownik w skrzyni HVAC (klapy i dmuchawa: przewodnik HVAC)', 'Akumulator-osuszacz z wkładem osuszającym i otworem powrotu oleju'],
  },
  'porty-etykieta': {
    id: 'porty-etykieta', src: '/klimatyzacja-r12-illustrations/porty-etykieta.svg',
    alt: 'Schemat blueprint dwóch portów serwisowych klimatyzacji: po lewej gwintowany port R12 z nakrętką i białą etykietą, po prawej szybkozłącze R134a o innym rozmiarze z nową etykietą retrofit, strzałka konwersji między nimi',
    plate: 'Plansza 2', view: 'Porty i etykieta',
    caption: 'R12 ma gwintowane porty Schradera z nakrętkami, R134a szybkozłącza o różnych rozmiarach strony niskiej i wysokiej — nie da się ich pomylić przy podłączaniu stacji. Po retrofitcie porty i etykieta muszą mówić prawdę o tym, co jest w środku.',
    legend: ['Port R12: gwint zewnętrzny, nakrętka jest głównym uszczelnieniem', 'Port R134a: szybkozłącze, inny rozmiar LP i HP', 'Etykieta fabryczna: czynnik i masa napełnienia', 'Etykieta retrofit: nowy czynnik, masa, olej i data konwersji'],
  },
  'olej-akumulator': {
    id: 'olej-akumulator', src: '/klimatyzacja-r12-illustrations/olej-akumulator-orifice.svg',
    alt: 'Schemat blueprint sprężarki z poziomem oleju, akumulatora-osuszacza z workiem osuszacza na dnie, rurki rozprężnej z sitkami oraz dwóch oringów uszczelniających złącza',
    plate: 'Plansza 3', view: 'Olej i akumulator',
    caption: 'Serce retrofit to chemia, nie adaptery: olej mineralny zostaje w sprężarce i akumulatorze, wkład osuszacza ma ponad 30 lat, a sitka rurki rozprężnej pokazują, czy sprężarka już się rozpada. Oringi wymienia się na HNBR przy każdym otwartym złączu.',
    legend: ['Sprężarka: stary olej mineralny trzeba zlać i zmierzyć', 'Akumulator: separator cieczy, worek osuszacza, powrót oleju', 'Rurka rozprężna: sitka łapią opiłki — dowód stanu sprężarki', 'Oringi HNBR: nowe przy każdym rozłączonym złączu'],
  },
  'proznia-napelnianie': {
    id: 'proznia-napelnianie', src: '/klimatyzacja-r12-illustrations/proznia-napelnianie.svg',
    alt: 'Schemat blueprint zestawu manometrów strony niskiej i wysokiej, pompy próżniowej oraz butli czynnika na wadze podczas napełniania układu klimatyzacji',
    plate: 'Plansza 4', view: 'Próżnia i waga',
    caption: 'Kolejność serwisu: odzysk, naprawa, próżnia z obserwacją utrzymania, napełnienie wagą i test wydajności z manometrami. Samo „dobicie do ciśnienia” bez wagi nie jest retrofittem ani naprawą (GM 1999 tom 1, s. 1-125, 1-144–1-146).',
    legend: ['Manometr strony niskiej (LP) i wysokiej (HP)', 'Pompa próżniowa / stacja: usunięcie powietrza i wilgoci', 'Butla na wadze: masa czynnika, nie zgadywanie po ciśnieniu'],
  },
};

export const KLIMA_R12_PARTS: GuidePart[] = [
  { id: 'akumulator-2724689', name: 'Akumulator-osuszacz C60 (przykład katalogowy 1993)', number: '2724689', gmNumber: '2724689', fitment: 'katalog 1992–1993: 1993 CK1,2,3 nadwozia 03-53 z C60; inne nadwozia 2724691, tył C69 2724690 — przy retrofitcie potwierdź wkład osuszacza zgodny z R134a (XH-7/XH-9) i kształt złączy', search: '2724689 accumulator GM truck A/C', note: 'Numer jest punktem startu do doboru, nie gwarancją zgodności wkładu z R134a — zapytaj sprzedawcę/serwis o desiccant.' },
  { id: 'orifice-3096068', name: 'Rurka rozprężna (orifice tube) C60', number: '3096068', gmNumber: '3096068', fitment: 'katalog 1992–1993: CK1,2,3 z C60 (bez tylnej klimy C69 w części wersji); tył C69 ma osobny zawór TXV', search: '3096068 orifice tube GM truck', note: 'Kolor rurki nie jest uniwersalnym kodem między producentami — dobieraj po aplikacji, nie po samym kolorze.' },
  { id: 'sprezarka-r4', name: 'Sprężarka R4 (przykład katalogowy 1993)', number: '1131880', gmNumber: '1131880', fitment: 'katalog 1992–1993: jeden z wariantów 1993 CK1,2,3 z C60 (obok 2724794 i 12355387); R4 stosowano do rocznika 1995, HT6 od 1996 — potwierdź mocowanie, koło, złącza i wyłączniki', search: '1131880 R4 compressor GM truck 1993', note: 'Nowa sprężarka często przychodzi z korkiem zamiast wyłącznika HP — sprawdź tył obudowy przed montażem (forum).' },
  { id: 'skraplacz-52455842', name: 'Skraplacz C60 (przykład katalogowy 1992–1993)', number: '52455842', gmNumber: '52455842', fitment: 'katalog 1992–1993: CK1,2,3 nadwozia 03-53 z C60; SUV/crew 52455855, tył C69 52457411 — przy retrofitcie rozważ typ parallel-flow pod R134a', search: '52455842 condenser GM truck GMT400', note: 'Skraplacz parallel-flow poprawia chłodzenie na postoju, ale źle się płucze po awarii sprężarki.' },
  { id: 'txv-tyl-52460954', name: 'Zawór rozprężny TXV tylnej klimy C69', number: '52460954', gmNumber: '52460954', fitment: 'katalog 1992–1993: CK1,2 z tylną klimą C69; przód C60 dławi rurka rozprężna, tył zawór TXV z kapilarą', search: '52460954 expansion valve rear A/C Suburban', note: 'Przy C69 retrofit obejmuje dwa parowniki i długie przewody — masa czynnika i oleju jest inna niż C60.' },
  { id: 'wylacznik-hp-2724335', name: 'Wyłącznik wysokiego ciśnienia sprężarki (1993)', number: '2724335', gmNumber: '2724335', fitment: 'katalog 1992–1993: 1993 CK1,2,3 z C60, 2-stykowy; wartości przełączania potwierdź dla R134a i swojej sprężarki', search: '2724335 high pressure cutoff switch GM compressor', note: 'NIEPEWNOŚĆ: katalog nie podaje progów ciśnienia; nie zakładaj, że wyłącznik z R12 ma właściwe progi dla R134a.' },
  { id: 'zawory-retrofit', name: 'Zestaw zaworów serwisowych retrofit R134a (LP+HP)', number: 'R134a retrofit service fittings', fitment: 'adaptery na stałe na porty R12 albo wymiana portów; strona niska i wysoka mają różne rozmiary szybkozłączy', search: 'R12 to R134a retrofit service port fittings kit', note: 'Adapter zdejmowany po serwisie to proszenie się o pomyłkę następnego serwisu — port ma zostać jednoznaczny.' },
  { id: 'oringi-hnbr', name: 'Zestaw oringów HNBR do klimatyzacji GMT400', number: 'HNBR O-ring kit GMT400', fitment: 'dobieraj po roczniku i złączach; zielony kolor często oznacza HNBR, ale nie jest gwarancją materiału', search: 'GMT400 HNBR air conditioning O-ring kit', note: 'Nowe oringi przy każdym otwartym złączu; smaruj olejem zgodnym z układem, nie zakładaj suchych.' },
  { id: 'olej-ester-pag', name: 'Olej do retrofit: ester (POE) albo PAG wg sprężarki', number: 'POE ester / PAG 150 A/C oil', fitment: 'ester toleruje resztki oleju mineralnego; PAG do układu czystego/nowego i gdy wymaga go producent sprężarki — lepkość potwierdź w instrukcji sprężarki', search: 'POE ester oil R12 R134a retrofit PAG 150', note: 'Nie mieszaj olejów „na oko”: zapisz typ i ilość na etykiecie retrofit.' },
];

export const KLIMA_R12_TOOLS: GuideTool[] = [
  { name: 'Termometr do nawiewów (sonda w kratce)', search: 'air conditioning vent thermometer probe', note: 'Test wydajności GM mierzy temperaturę w prawym środkowym nawiewie przy 1500 obr./min — bez termometru „słabo chłodzi” to opinia, nie pomiar.' },
  { name: 'Lampa UV i okulary do barwnika', search: 'UV leak detection lamp automotive A/C dye glasses', note: 'Barwnik dodaje serwis; lampa pomaga właścicielowi znaleźć świecący ślad wycieku przed wizytą.' },
  { name: 'Multimetr cyfrowy', search: 'digital multimeter automotive', note: 'Zasilanie i masa sprzęgła, ciągłość wyłączników ciśnieniowych — elektrykę sprawdzisz bez otwierania obiegu.' },
  { name: 'Narzędzie do wyciągania rurki rozprężnej', search: 'orifice tube removal tool GM', note: 'Tylko po odzysku czynnika przez serwis; rurka potrafi siedzieć mocno i pękać przy szarpaniu szczypcami.' },
  { name: 'Grzebień do prostowania lamel skraplacza', search: 'radiator condenser fin comb straightener', note: 'Zagięte lamele i brud między skraplaczem a chłodnicą podnoszą ciśnienie HP i zabijają chłodzenie na postoju.' },
  { name: 'Klucz do sprzęgła wentylatora (fan clutch)', search: 'fan clutch wrench set GM truck', note: 'Słabe sprzęgło wentylatora udaje słabą klimę w korku; wymiana bez otwierania obiegu czynnika.' },
];

export const KLIMA_R12_VALUES: GuideValue[] = [
  { label: 'Rocznik a czynnik fabryczny', value: '1988–1993 zwykle R12; 1994 to rok zmiany na R134a w GMT400 (stara deska, nowy czynnik); 1995+ R134a. Rozstrzyga etykieta i porty, nie sam rocznik', source: 'forum gmt400.com (1993 R12, 1994 R134a) + biuletyn GM 331226 (01.1994): modele 1994 i starsze z R12' },
  { label: 'Sprężarka wg rocznika', value: 'R4 do rocznika 1995 włącznie (także z fabrycznym R134a 1994–1995); HT6 od 1996, znana z wycieku na łączeniu połówek obudowy („belly leak”)', source: 'forum gmt400.com, wątek o wycieku sprężarki; manual 1999 tom 1 s. 1-71 (HT6, 163,87 cm³)' },
  { label: 'Masa R134a po retrofitcie', value: 'reguła warsztatowa: ok. 80–90% masy R12 z etykiety, zaczynać od dolnej granicy i ważyć; to nie jest specyfikacja GM dla konkretnego auta', source: 'forum gmt400.com (80% masy R12) i źródła warsztatowe otwarte w sesji (80–90%)' },
  { label: 'Masa R134a fabryczna 1999 (odniesienie)', value: 'C60 pickup 0,91 kg; C60 crew/Suburban/Utility 1,02 kg; C69 z tyłem 1,81 kg — nie przenoś tych mas 1:1 na retrofit starszego auta', source: 'GM 1999 tom 1, s. 1-71' },
  { label: 'Olej PAG fabryczny 1999 (odniesienie)', value: 'C60: 240 ml w całym układzie; C69: 330 ml. Przy retrofitcie ilość wg sprężarki i zmierzonego zlanego oleju, nie „dolewka na oko”', source: 'GM 1999 tom 1, s. 1-71 i 1-207 (nowa sprężarka z 240 ml, zlać i uzupełnić tyle, ile zlano ze starej)' },
  { label: 'Cykl sprężarki CCOT (1999)', value: 'wyłączenie ok. 175 kPa (25 psi), włączenie ok. 315 kPa (46 psi) po stronie niskiej; powierzchnia parownika ok. 7 °C', source: 'GM 1999 tom 1, s. 1-206' },
  { label: 'Test wydajności (przykład, nie cała tabela)', value: '1500 obr./min, 10 min, HI, pełne zimno: przy ok. 27 °C i 40% wilgotności maks. LP ok. 220 kPa, HP ok. 1572 kPa, nawiew maks. ok. 10,6 °C; przy 32 °C LP/HP rosną wyraźnie', source: 'GM 1999 tom 1, s. 1-125 (opis własnymi słowami, bez kopiowania tabeli)' },
  { label: 'Wyłączniki ciśnieniowe (1999)', value: 'HP cutoff otwiera ok. 2827–3103 kPa (410–450 psi); zawór bezpieczeństwa sprężarki i recyrkulacja przy wysokim HP to osobne funkcje', source: 'GM 1999 tom 1, s. 1-209 i 1-212' },
  { label: 'Próżnia i obserwacja szczelności', value: 'stacja GM: próżnia 91–101 kPa (27–30 inHg), zatrzymać pompę i obserwować utrzymanie kilka minut; wzrost = wyciek do naprawy przed napełnieniem', source: 'GM 1999 tom 1, s. 1-145–1-146' },
  { label: 'Momenty złączy obiegu (1999, odniesienie)', value: 'akumulator–parownik 41 N·m; rurka parownika 24 N·m; wyłącznik cykliczny 4,5 N·m; śruby sprężarki 50 N·m — starsze roczniki potwierdź w manualu rocznika', source: 'GM 1999 tom 1, s. 1-71' },
  { label: 'Porty R12 (katalog 1992–1993)', value: 'nakrętki portów serwisowych: gwinty 3/8-24 i 7/16-20; nakrętka z uszczelką jest głównym uszczelnieniem portu', source: 'katalog GM 1992–1993, grupa 9.177; GM 1999 tom 1 s. 1-127' },
];

const GM99 = 'Manual GM 1999 C/K Truck, tom 1, rozdział 1 HVAC (otwarty w sesji 25.12.2026)';
const KAT92 = 'Katalog części GM Light Trucks 1992–1993, grupy 9.170–9.213 (otwarty w sesji 25.12.2026)';
const TSB = 'Biuletyn GM 331226 (01.1994) o retrofitach R12→R134a, kopia wtórna streszczona własnymi słowami';
const FORUM = 'Forum gmt400.com, wątki o konwersji R12→R134a (opinie właścicieli, streszczone własnymi słowami, sesja 25.12.2026)';
const PRAWO = 'Ustawa z 15.05.2015 r. o substancjach zubożających warstwę ozonową i F-gazach oraz materiały UDT o zaświadczeniu szkolenia (ogólnie, nie porada prawna)';

export const KLIMA_R12_START = 'S';

export const KLIMA_R12_NODES: Record<string, GuideNode> = {
  S: {
    id: 'S', kind: 'start', title: 'Klimatyzacja R12→R134a: od czego zacząć?', short: 'Wybierz sytuację. Najpierw rozpoznaj, co jest w układzie — adaptery i dobijanie „na próbę” to najdroższa droga.',
    graphic: 'obieg-ccot',
    sections: [
      { heading: 'Czym ten przewodnik jest, a czym nie jest', body: [
        'Tu opisujemy konwersję czynnika w GMT400 fabrycznie na R12 (zwykle 1988–1993) oraz diagnostykę układu już po konwersji. Klapy, siłowniki, dmuchawę, nagrzewnicę i panel sterowania opisuje przewodnik HVAC — jeśli powietrze leci nie tam, gdzie trzeba, albo klika pod deską, zacznij tam.',
        'Odzysk czynnika, otwieranie obiegu, próżnię i napełnianie robi serwis z uprawnieniami i stacją. Ten przewodnik pomaga zrozumieć zakres, przygotować części i zadać serwisowi właściwe pytania — nie zastępuje uprawnień ani stacji.',
      ] },
      { heading: 'Trzy zasady przed wszystkim', bullets: [
        'Nie mieszaj R12 z R134a, nawet „trochę dla próby” — manual GM i biuletyn z 1994 r. ostrzegają przed wysokimi ciśnieniami i awarią sprężarki.',
        'Nie wypuszczaj czynnika do atmosfery. R12 to substancja zubożająca warstwę ozonową, R134a to F-gaz; odzysk tylko do butli przez uprawnioną osobę.',
        'Rocznik nie rozstrzyga, co jest w środku po 30 latach. Rozstrzygają etykieta, porty i — przy wątpliwości — identyfikator czynnika w serwisie.',
      ] },
    ],
    links: [
      { href: '/poradniki/hvac', label: 'Przewodnik: HVAC (klapy, dmuchawa, nagrzewnica)' },
      { href: '/diagnoza', label: 'Diagnoza objawów' },
      { href: '/katalog-czesci', label: 'Katalog części' },
      { href: '/poradniki/gdzie-kupic', label: 'Gdzie kupić części' },
    ],
    answers: [
      { label: 'Nie wiem, czy mam R12, czy R134a', next: 'A1' },
      { label: 'Mam R12 i chcę zrobić retrofit porządnie', next: 'A2' },
      { label: 'Auto jest po konwersji, ale słabo chłodzi', next: 'A3' },
      { label: 'Sprężarka hałasuje / opiłki / czarny osad', next: 'A4' },
      { label: 'Układ nie trzyma czynnika albo próżni', next: 'A5' },
      { label: 'Kupiłem auto z adapterami — nie wiadomo, co w środku', next: 'A6' },
      { label: 'Suburban z tylną klimą C69', next: 'A7' },
      { label: 'Czy w ogóle warto? Zostawić R12?', next: 'A8' },
      { label: 'Jak działa układ i co zmienia retrofit?', next: 'O1' },
    ],
    sources: [GM99, TSB, FORUM],
  },
  A1: {
    id: 'A1', kind: 'question', title: 'Nie wiem, co jest w układzie', short: 'Rocznik podpowiada, etykieta i porty rozstrzygają, identyfikator kończy spór.',
    graphic: 'porty-etykieta',
    sections: [
      { heading: 'Szybkie rozpoznanie', bullets: [
        '1988–1993: fabrycznie R12. 1994: rok zmiany — forum potwierdza auta 1994 ze starą deską i fabrycznym R134a. 1995 i nowsze: R134a.',
        'Etykieta pod maską (zwykle na akumulatorze, sprężarce albo pasie przednim) podaje czynnik i masę napełnienia. Etykieta retrofit doklejona obok oznacza konwersję — przeczytaj ją całą.',
        'Porty R12 są gwintowane z nakrętkami; porty R134a to szybkozłącza, strona niska i wysoka o różnych rozmiarach. Adapter nakręcony na gwint R12 oznacza konwersję albo jej próbę.',
      ] },
      { heading: 'Kiedy rozpoznanie wzrokowe nie wystarcza', body: ['Brak etykiety, adaptery bez etykiety retrofit, olej o nieznanym typie albo auto po kilku właścicielach: nie zgaduj. Serwis ma identyfikator czynnika — mieszanina R12/R134a albo zamienniki „drop-in” zmieniają cały plan, bo zanieczyszczonego czynnika nie wolno po prostu dobić ani odzyskać do zwykłej butli.'] },
    ],
    links: [{ href: '/narzedzia/rpo', label: 'Dekoder RPO (C60/C69)' }, { href: '/poradniki/zamiennosc', label: 'Przewodnik: zamienność części' }],
    answers: [
      { label: 'Rozpoznanie krok po kroku: rocznik, etykieta, porty', next: 'C1' },
      { label: 'Wygląda na czysty R12 — plan retrofit', next: 'A2' },
      { label: 'Są adaptery, ale nie ma etykiety retrofit', next: 'A6' },
      { label: 'Prawo i odzysk: kto może otworzyć układ', next: 'C2' },
    ],
    sources: [FORUM, TSB, KAT92],
  },
  A2: {
    id: 'A2', kind: 'question', title: 'Mam R12 i chcę retrofit R134a', short: 'Porządny retrofit to odzysk, olej, akumulator, orifice, oringi, porty, próżnia i napełnienie wagą — w tej kolejności.',
    graphic: 'olej-akumulator',
    sections: [
      { heading: 'Zakres, który ma sens po 30 latach', bullets: [
        'Odzysk R12 przez serwis, ocena sprężarki i sitka rurki rozprężnej — to one mówią, czy układ jest czysty, czy po awarii.',
        'Nowy akumulator-osuszacz, nowa rurka rozprężna, nowe oringi HNBR na otwartych złączach, porty R134a na stałe i etykieta retrofit.',
        'Olej: ester (POE) tolerujący resztki mineralnego albo PAG po dokładnym oczyszczeniu — wybór zapisany na etykiecie.',
        'Próżnia z obserwacją szczelności, napełnienie wagą ok. 80–90% masy R12 i test wydajności z termometrem w nawiewie.',
      ] },
      { heading: 'Czego nie robić', body: ['Nie zakładaj samych adapterów i nie dobijaj R134a do układu z R12 i olejem mineralnym. Forum i biuletyn GM są tu zgodne: to droga do wysokich ciśnień, braku smarowania sprężarki i zanieczyszczenia stacji następnego serwisu.'] },
    ],
    links: [{ href: '/katalog-czesci', label: 'Katalog części' }, { href: '/poradniki/hvac', label: 'Przewodnik: HVAC' }],
    answers: [
      { label: 'Olej: mineralny, PAG czy ester?', next: 'C3' },
      { label: 'Części do wymiany przy retrofitcie', next: 'C4' },
      { label: 'Płukanie układu: kiedy tak, kiedy nie', next: 'C5' },
      { label: 'Sprężarka R4 i wyłączniki ciśnieniowe', next: 'C6' },
      { label: 'Plan: pełny retrofit krok po kroku', next: 'R1' },
      { label: 'Plan minimalny i jego ryzyka', next: 'R2' },
    ],
    sources: [TSB, FORUM, GM99],
  },
  A3: {
    id: 'A3', kind: 'question', title: 'Po konwersji słabo chłodzi', short: 'Najpierw masa czynnika wagą i przepływ powietrza przez skraplacz, potem dopiero części.',
    sections: [
      { heading: 'Czytaj objaw dokładnie', bullets: [
        'Chłodzi w trasie, słabo w korku: przepływ powietrza przez skraplacz — sprzęgło wentylatora, brud między skraplaczem a chłodnicą, zagięte lamele.',
        'Słabo wszędzie, sprężarka szybko cykluje: za mało czynnika albo zapchana rurka rozprężna/akumulator.',
        'Słabo wszędzie, sprężarka chodzi ciągle: za dużo czynnika, powietrze/wilgoć w układzie, słaba sprężarka albo klapa temperatury nie domyka ciepłego powietrza (przewodnik HVAC).',
        'Mrozi parownik i nawiew słabnie po czasie: wyłącznik cykliczny albo za mały przepływ — parownik ma trzymać ok. 7 °C powierzchni, nie zamarzać.',
      ] },
      { heading: 'Pomiar zamiast opinii', body: ['Test wydajności GM: 1500 obr./min, dmuchawa HI, pełne zimno, 10 minut stabilizacji, termometr w prawym środkowym nawiewie i manometry LP/HP porównane z temperaturą i wilgotnością otoczenia. Bez tego nie odróżnisz przeładowania od niedoładowania.'] },
    ],
    links: [{ href: '/poradniki/hvac', label: 'Przewodnik: HVAC (klapa temperatury)' }, { href: '/poradniki/chlodzenie', label: 'Przewodnik: chłodzenie silnika' }],
    answers: [
      { label: 'Diagnostyka słabego chłodzenia krok po kroku', next: 'C10' },
      { label: 'Skraplacz, wentylator i chłodzenie na postoju', next: 'C7' },
      { label: 'Ciśnienia i test wydajności', next: 'C9' },
      { label: 'Plan: słabe chłodzenie po konwersji', next: 'R5' },
    ],
    sources: [GM99, FORUM],
  },
  A4: {
    id: 'A4', kind: 'question', title: 'Sprężarka hałasuje, opiłki, czarny osad', short: 'To nie jest zwykły retrofit — najpierw ustal, czy układ jest zanieczyszczony rozpadającą się sprężarką.',
    graphic: 'olej-akumulator',
    sections: [
      { heading: 'Objawy „black death” i zużycia', bullets: [
        'Czarny, ziarnisty osad na sitku rurki rozprężnej, metaliczne opiłki, olej ciemny jak smoła.',
        'Sprężarka zgrzyta, sprzęgło ślizga się, pasek piszczy przy załączeniu, ciśnienia LP/HP zbliżają się do siebie (sprężarka nie pompuje).',
        'Układ wielokrotnie dobijany bez naprawy wycieku: sprężarka pracowała na sucho i z powietrzem.',
      ] },
      { heading: 'Dlaczego sama wymiana sprężarki nie wystarczy', body: ['Zanieczyszczenie krąży po całym obiegu: skraplacz, parownik, przewody i akumulator trzymają opiłki, które zabiją nową sprężarkę. Zakres czyszczenia albo wymiany elementów ustala serwis po otwarciu układu i oględzinach sitka — koszt rośnie, ale taniej niż druga sprężarka.'] },
    ],
    links: [{ href: '/katalog-czesci', label: 'Katalog części' }, { href: '/diagnoza', label: 'Diagnoza objawów' }],
    answers: [
      { label: 'Płukanie i czyszczenie po awarii sprężarki', next: 'C5' },
      { label: 'Sprężarka R4/HT6: wybór i wyłączniki', next: 'C6' },
      { label: 'Plan: black death / rozpadnięta sprężarka', next: 'R4' },
    ],
    sources: [FORUM, GM99],
  },
  A5: {
    id: 'A5', kind: 'question', title: 'Nie trzyma czynnika albo próżni', short: 'Dobijanie bez znalezienia wycieku to emisja i wyrzucone pieniądze. Najpierw miejsce wycieku, potem napełnienie.',
    graphic: 'proznia-napelnianie',
    sections: [
      { heading: 'Gdzie GMT400 gubi czynnik', bullets: [
        'Złącza z oringami: ślad oleju i brudu przy połączeniu, źle dokręcone albo uszkodzone uszczelnienie.',
        'Uszczelnienie wałka sprężarki i łączenie połówek obudowy (HT6 „belly leak”, R4 na szwie).',
        'Skraplacz: korozja i uszkodzenia od kamieni; parownik: trudny do wykrycia, detektor przy otworze rezystora dmuchawy po postoju.',
        'Porty serwisowe: brakująca albo luźna nakrętka to utrata napełnienia — nakrętka jest głównym uszczelnieniem.',
        'Węże: pęknięcia, wybrzuszenia, pocenie się na zagniotach po 30 latach.',
      ] },
    ],
    links: [{ href: '/poradniki/hvac', label: 'Przewodnik: HVAC (parownik)' }, { href: '/poradniki/korozja-progow', label: 'Przewodnik: korozja' }],
    answers: [
      { label: 'Próżnia, detektor, barwnik: test szczelności', next: 'C8' },
      { label: 'Plan: wyciek i próżnia, która nie trzyma', next: 'R6' },
      { label: 'Części: oringi, węże, akumulator', next: 'C4' },
    ],
    sources: [GM99, FORUM],
  },
  A6: {
    id: 'A6', kind: 'question', title: 'Adaptery są, etykiety nie ma — co jest w środku?', short: 'Najgorszy wariant: nieznany czynnik i nieznany olej. Nie dobijaj, nie mieszaj, zidentyfikuj.',
    graphic: 'porty-etykieta',
    sections: [
      { heading: 'Dlaczego to problem', body: [
        'Adaptery mogły założyć przy porządnym retrofitcie bez etykiety, przy „szybkiej konwersji” z samym dobiciem R134a do resztek R12, albo przy zamienniku typu drop-in. Każda wersja wymaga innego postępowania, a mieszanina zanieczyszcza stację serwisu.',
        'Biuletyn GM z 1994 r. podaje granicę resztkowego R12 poniżej 2% wg SAE J1661 — powyżej tego układ i sprzęt serwisowy są zanieczyszczone.',
      ] },
      { heading: 'Bezpieczna kolejność', bullets: [
        'Nie podłączaj puszek ani własnej stacji. Umów serwis z identyfikatorem czynnika i osobnym odzyskiem mieszaniny.',
        'Po odzysku: oględziny oleju i sitka orifice, nowy akumulator i orifice, oringi, olej od nowa, etykieta z prawdziwymi danymi.',
      ] },
    ],
    links: [{ href: '/poradniki/zakup-w-polsce', label: 'Przewodnik: zakup GMT400 w Polsce' }, { href: '/diagnoza', label: 'Diagnoza objawów' }],
    answers: [
      { label: 'Rozpoznanie: etykieta, porty, identyfikator', next: 'C1' },
      { label: 'Plan: nieznana zawartość / mieszanina', next: 'R3' },
      { label: 'Prawo i odzysk zanieczyszczonego czynnika', next: 'C2' },
    ],
    sources: [TSB, FORUM, PRAWO],
  },
  A7: {
    id: 'A7', kind: 'question', title: 'Tylna klima C69 (Suburban/Utility)', short: 'Dwa parowniki, TXV z tyłu, długie przewody i prawie dwukrotna masa czynnika — retrofit planuj osobno.',
    sections: [
      { heading: 'Co różni C69 od C60', bullets: [
        'Przód dławi rurka rozprężna w odgałęzieniu Y przy pasie przednim, tył ma zawór TXV z kapilarą przy tylnym parowniku.',
        'Masa R134a fabrycznie 1,81 kg i olej 330 ml (1999) wobec 0,91–1,02 kg i 240 ml dla C60 — przy retrofitcie licz od masy R12 swojego auta, nie od tabeli C60.',
        'Długie przewody pod autem to dodatkowe złącza i miejsca korozji; wyciek z tyłu potrafi opróżnić cały układ.',
      ] },
    ],
    links: [{ href: '/poradniki/hvac', label: 'Przewodnik: HVAC (tylny układ)' }, { href: '/narzedzia/rpo', label: 'Dekoder RPO (C69)' }],
    answers: [
      { label: 'Plan: retrofit z tylną klimą C69', next: 'R7' },
      { label: 'Części C69: TXV, akumulator, skraplacz', next: 'C4' },
      { label: 'Słabo chłodzi tylko tył albo tylko przód', next: 'C10' },
    ],
    sources: [GM99, KAT92],
  },
  A8: {
    id: 'A8', kind: 'question', title: 'Czy warto? Zostawić R12?', short: 'R12 chłodził świetnie, ale w Polsce praktycznie nie da się go legalnie serwisować. Decyzja to zakres i stan układu, nie sentyment.',
    sections: [
      { heading: 'Uczciwe porównanie', bullets: [
        'Zostawienie R12: biuletyn GM z 1994 r. mówił, że nie ma obowiązku retrofit i można serwisować R12, dopóki jest dostępny. Dziś R12 jako substancja kontrolowana jest w UE praktycznie niedostępny do zwykłego serwisu — NIEPEWNOŚĆ co do wyjątków, zapytaj serwis o legalną drogę, zanim zapłacisz za „oryginalny czynnik”.',
        'Retrofit R134a: czynnik i części dostępne, chłodzenie zwykle nieco słabsze na postoju przy starym skraplaczu, lepsze po wymianie skraplacza na parallel-flow i sprawnym wentylatorze.',
        'Zamienniki „drop-in”: GM w 1994 r. nie aprobował żadnego poza R134a po pełnej procedurze retrofit. Mieszanki węglowodorowe i inne zamienniki komplikują identyfikację i serwis.',
        'Auto bez klimy / klima martwa od lat: najpierw oceń sprężarkę, skraplacz i parownik — retrofit martwego układu to budowa układu od nowa.',
      ] },
    ],
    links: [{ href: '/poradniki/gdzie-kupic', label: 'Gdzie kupić części' }, { href: '/poradniki/zakup-w-polsce', label: 'Przewodnik: zakup w Polsce' }],
    answers: [
      { label: 'Plan pełnego retrofit', next: 'R1' },
      { label: 'Plan minimalny i ryzyka', next: 'R2' },
      { label: 'Nie robię teraz: przygotowanie i pytania do serwisu', next: 'R8' },
    ],
    sources: [TSB, PRAWO, FORUM],
  },
  O1: {
    id: 'O1', kind: 'info', title: 'Jak działa CCOT i co zmienia retrofit', short: 'Ten sam obieg, inna chemia: czynnik, olej, osuszacz, uszczelnienia, porty i masa napełnienia.',
    graphic: 'obieg-ccot',
    sections: [
      { heading: 'Obieg w czterech krokach', steps: [
        'Sprężarka spręża parę czynnika; gorąca para trafia do skraplacza przed chłodnicą i oddaje ciepło powietrzu.',
        'Ciecz pod wysokim ciśnieniem dławi rurka rozprężna (przód) albo zawór TXV (tył C69) — ciśnienie i temperatura gwałtownie spadają.',
        'W parowniku zimny czynnik odbiera ciepło z powietrza kabiny; wilgoć skrapla się i spływa odpływem.',
        'Akumulator oddziela ciecz od pary, chroni sprężarkę przed zalaniem cieczą i oddaje olej otworem powrotnym. Wyłącznik cykliczny wyłącza sprzęgło ok. 175 kPa i włącza ok. 315 kPa, trzymając parownik ok. 7 °C.',
      ] },
      { heading: 'Co zmienia R134a', bullets: [
        'Inny olej: mineralny nie krąży z R134a, więc sprężarka zostałaby bez smarowania — stąd ester albo PAG.',
        'Inne uszczelnienia i wkład osuszacza zgodne z nowym czynnikiem i olejem.',
        'Wyższe ciśnienia robocze przy tej samej temperaturze otoczenia i mniejsza wydajność starego skraplacza — stąd słabsze chłodzenie na postoju bez poprawek przepływu powietrza.',
        'Inne porty i etykieta, żeby następny serwis nie zgadywał.',
      ] },
    ],
    links: [{ href: '/poradniki/hvac', label: 'Przewodnik: HVAC' }, { href: '/pojemnosci', label: 'Pojemności i płyny' }],
    answers: [
      { label: 'Rozpoznaję swój układ', next: 'A1' },
      { label: 'Planuję retrofit', next: 'A2' },
      { label: 'Po konwersji słabo chłodzi', next: 'A3' },
    ],
    sources: [GM99, TSB],
  },
  C1: {
    id: 'C1', kind: 'check', title: 'Rozpoznanie: rocznik, etykieta, porty', short: 'Trzy dowody w pięć minut, bez otwierania układu.',
    graphic: 'porty-etykieta', level: 'każdy',
    sections: [
      { heading: 'Krok po kroku', steps: [
        'Ustal rocznik modelowy z VIN, nie z daty pierwszej rejestracji. 1988–1993 zwykle R12, 1994 rok zmiany, 1995+ R134a.',
        'Znajdź etykietę czynnika pod maską: typ czynnika i masa. Sfotografuj ją — masa R12 z etykiety jest podstawą obliczenia masy R134a.',
        'Obejrzyj porty serwisowe: gwint z nakrętką to R12, szybkozłącze to R134a, adapter na gwincie to ślad konwersji.',
        'Sprawdź RPO: C60 przód, C69 przód+tył. To zmienia masę czynnika, oleju i listę części.',
        'Brak etykiety retrofit przy adapterach = układ nieznany. Dalej tylko identyfikator w serwisie.',
      ] },
      { heading: 'Pułapki rozpoznania', bullets: [
        'Sprężarka R4 nie oznacza R12 — montowano ją także z fabrycznym R134a w 1994–1995.',
        'Niebieskie nakrętki portów sugerują R134a, ale nakrętki da się przełożyć; kształt portu jest pewniejszy niż kolor.',
        'Etykieta fabryczna R12 przy portach R134a bez etykiety retrofit to niekompletna konwersja, nie „oryginał”.',
      ] },
    ],
    links: [{ href: '/narzedzia/rpo', label: 'Dekoder RPO' }, { href: '/poradniki/historia-wersje-konwersje', label: 'Przewodnik: historia i wersje' }],
    answers: [
      { label: 'Czysty R12 — dalej retrofit', next: 'A2' },
      { label: 'Nieznana zawartość — plan identyfikacji', next: 'R3' },
      { label: 'Fabryczny R134a — słabe chłodzenie', next: 'A3' },
    ],
    sources: [FORUM, KAT92, TSB],
  },
  C2: {
    id: 'C2', kind: 'check', title: 'Prawo PL/UE i odzysk: kto otwiera układ', short: 'Odzysk, napełnianie i zakup czynnika to praca dla uprawnionej osoby. Ogólnie, nie porada prawna.',
    level: 'każdy',
    sections: [
      { heading: 'Zasada ogólna w Polsce', body: [
        'Ustawa z 15 maja 2015 r. o substancjach zubożających warstwę ozonową oraz o niektórych fluorowanych gazach cieplarnianych wymaga, aby odzysk substancji kontrolowanych i F-gazów z klimatyzacji niektórych pojazdów silnikowych wykonywała osoba z zaświadczeniem o odbytym szkoleniu; przyjmowanie dostaw czynnika do prac serwisowych też jest powiązane z uprawnieniami personelu. Materiały UDT rozróżniają to zaświadczenie od certyfikatu F-gaz dla instalacji stacjonarnych.',
        'NIEPEWNOŚĆ: definicja „niektórych pojazdów” i bieżące wymagania unijne (rozporządzenie (UE) 2024/573 i przepisy wykonawcze) zmieniają się, a ciężki GMT400 może nie mieścić się w najprostszej kategorii. Nie rozstrzygamy tu kwalifikacji prawnej — wybierz serwis, który pokaże uprawnienia i sprzęt do odzysku R12 oraz osobnego postępowania z mieszaniną.',
      ] },
      { heading: 'Co właściciel może sam', bullets: [
        'Rozpoznanie etykiet i portów, zdjęcia, termometr w nawiewie, oględziny wycieków i lamel skraplacza, elektryka sprzęgła multimetrem.',
        'Wymiana części nieotwierających obiegu: sprzęgło wentylatora, pasek, przekaźnik, panel i klapy wg przewodnika HVAC.',
        'Nie: wypuszczanie czynnika, odkręcanie złączy obiegu, dobijanie z puszek, mieszanie czynników, zakup butli „na zapas” bez uprawnień.',
      ] },
    ],
    links: [{ href: '/poradniki/zakup-w-polsce', label: 'Przewodnik: zakup w Polsce (formalności ogólnie)' }, { href: '/poradniki/gdzie-kupic', label: 'Gdzie kupić części' }],
    answers: [
      { label: 'Plan pełnego retrofit w serwisie', next: 'R1' },
      { label: 'Pytania do serwisu przed umówieniem', next: 'R8' },
    ],
    sources: [PRAWO, GM99],
  },
  C3: {
    id: 'C3', kind: 'check', title: 'Olej: mineralny → ester (POE) albo PAG', short: 'R134a nie niesie oleju mineralnego. Ester wybacza resztki, PAG wymaga czystego układu.',
    graphic: 'olej-akumulator', level: 'warsztat',
    sections: [
      { heading: 'Dlaczego olej jest krytyczny', body: [
        'W układzie R12 olej mineralny krąży z czynnikiem i smaruje sprężarkę. R134a nie miesza się z olejem mineralnym na tyle, by go nieść — olej zostaje w parowniku i akumulatorze, a sprężarka pracuje na sucho. Biuletyn GM z 1994 r. prostował mit o chemicznej niezgodności resztek mineralnych z PAG, ale nie znosił potrzeby oleju, który R134a faktycznie przenosi.',
        'Ester (POE) jest typowym olejem retrofitowym, bo toleruje śladowe resztki mineralne i oba czynniki. PAG jest olejem fabrycznych układów R134a i wymaga dokładnego usunięcia starego oleju oraz zgodności z producentem sprężarki (forum: PAG 150 w konwersjach GMT400, PAG 46 w części sprężarek zamiennych — NIEPEWNOŚĆ, rozstrzyga instrukcja konkretnej sprężarki).',
      ] },
      { heading: 'Ilość i higiena oleju', bullets: [
        'Zlać olej ze sprężarki i zmierzyć; akumulator zatrzymuje kolejną porcję — dlatego jego wymiana usuwa większość starego oleju.',
        'Odniesienie fabryczne 1999: 240 ml C60, 330 ml C69 w całym układzie. Starsze roczniki i C69 potwierdź w manualu rocznika; forum podaje dla części aut ok. 6–8 oz łącznie, co pokazuje rozrzut, nie normę.',
        'PAG i ester chłoną wilgoć z powietrza: butelka zamknięta, układ otwarty jak najkrócej, nowe oringi smarowane czystym olejem zgodnym z układem.',
        'Typ i ilość oleju zapisz na etykiecie retrofit — następny serwis nie ma zgadywać.',
      ] },
    ],
    partIds: ['olej-ester-pag', 'akumulator-2724689'],
    links: [{ href: '/pojemnosci', label: 'Pojemności i płyny' }, { href: '/katalog-czesci', label: 'Katalog części' }],
    answers: [
      { label: 'Części do wymiany przy retrofitcie', next: 'C4' },
      { label: 'Płukanie: czy usuwać cały stary olej', next: 'C5' },
      { label: 'Plan pełnego retrofit', next: 'R1' },
    ],
    sources: [TSB, GM99, FORUM],
  },
  C4: {
    id: 'C4', kind: 'check', title: 'Części do wymiany: akumulator, orifice, oringi, porty', short: 'Lista minimum porządnego retrofit i kiedy dokładać skraplacz, węże albo sprężarkę.',
    graphic: 'olej-akumulator', level: 'warsztat',
    sections: [
      { heading: 'Zawsze przy retrofitcie', bullets: [
        'Akumulator-osuszacz z wkładem zgodnym z R134a. Biuletyn GM: wkłady do 1992 r. zgłaszano jako niezgodne z R134a/PAG, od 1993 r. zgodne z oboma czynnikami — ale po 30 latach wkład jest zużyty wilgocią niezależnie od typu, a akumulator trzyma stary olej.',
        'Rurka rozprężna (orifice tube): nowa, a stara do oględzin sitka. Opiłki na sitku zmieniają plan na czyszczenie po awarii sprężarki.',
        'Oringi HNBR na każdym otwartym złączu, nowe nakrętki portów, porty R134a na stałe i etykieta retrofit z masą czynnika i olejem.',
        'Wyłącznik cykliczny i wyłącznik HP: sprawdzić progi i stan; kruchy plastik starego wyłącznika sprężarki często pęka przy wykręcaniu (forum).',
      ] },
      { heading: 'Według stanu', bullets: [
        'Skraplacz: parallel-flow poprawia chłodzenie R134a na postoju; stary skraplacz z korozją albo po awarii sprężarki wymień zamiast płukać.',
        'Węże: pęknięte, spocone na zagniotach albo twarde jak plastik — wymiana na przewody barierowe; sprawne węże nie wymagają automatycznej wymiany.',
        'Sprężarka: hałas, opiłki, wyciek wałka/szwu albo słabe pompowanie — wymiana z czyszczeniem układu, nie sam retrofit.',
        'Tył C69: zawór TXV, długie przewody i złącza pod autem do przeglądu w tym samym otwarciu układu.',
      ] },
    ],
    partIds: ['akumulator-2724689', 'orifice-3096068', 'oringi-hnbr', 'zawory-retrofit', 'skraplacz-52455842', 'txv-tyl-52460954'],
    links: [{ href: '/katalog-czesci', label: 'Katalog części' }, { href: '/poradniki/zamiennosc', label: 'Przewodnik: zamienność części' }],
    answers: [
      { label: 'Sprężarka R4/HT6 i wyłączniki', next: 'C6' },
      { label: 'Skraplacz i wentylator', next: 'C7' },
      { label: 'Plan pełnego retrofit', next: 'R1' },
    ],
    sources: [KAT92, TSB, FORUM, GM99],
  },
  C5: {
    id: 'C5', kind: 'check', title: 'Płukanie układu: kiedy tak, kiedy nie', short: 'GM w 1994 r. płukania nie aprobował, warsztaty płuczą po awariach. Rozstrzyga stan układu, nie zwyczaj.',
    level: 'warsztat',
    sections: [
      { heading: 'Dwie prawdy z źródeł', body: [
        'Biuletyn GM 331226 (1994) stwierdzał, że płukanie układu R11 ani innym środkiem nie jest aprobowowane przez GM dla żadnego układu klimatyzacji, a resztki oleju mineralnego nie są chemicznie niezgodne z R134a/PAG. Forum właścicieli opisuje natomiast rutynowe płukanie skraplacza i parownika przy konwersjach oraz po awariach sprężarek.',
        'Praktyczny wniosek: przy czystym, sprawnym układzie R12 wymiana akumulatora, zlanie oleju ze sprężarki i olej ester zwykle wystarczają bez agresywnego płukania. Po rozpadzie sprężarki („black death”) czyszczenie albo wymiana zanieczyszczonych elementów jest konieczna, bo opiłki zabiją nową sprężarkę.',
      ] },
      { heading: 'Zasady, jeśli serwis płucze', bullets: [
        'Nie płucze się akumulatora, rurki rozprężnej ani sprężarki — te elementy wymienia się albo obsługuje osobno.',
        'Skraplacz parallel-flow i parownik o drobnych kanałach źle oddają zanieczyszczenia; po awarii sprężarki wymiana bywa pewniejsza niż płukanie.',
        'Środek płuczący musi zostać całkowicie usunięty i układ wysuszony próżnią; resztki rozpuszczalnika niszczą olej i uszczelnienia.',
        'NIEPEWNOŚĆ: dobór środka i metody należy do serwisu z uprawnieniami; ten przewodnik nie podaje receptury płukania.',
      ] },
    ],
    links: [{ href: '/katalog-czesci', label: 'Katalog części' }, { href: '/diagnoza', label: 'Diagnoza objawów' }],
    answers: [
      { label: 'Plan: black death / awaria sprężarki', next: 'R4' },
      { label: 'Plan pełnego retrofit czystego układu', next: 'R1' },
      { label: 'Olej ester zamiast płukania do zera', next: 'C3' },
    ],
    sources: [TSB, FORUM],
  },
  C6: {
    id: 'C6', kind: 'check', title: 'Sprężarka R4/HT6, wyłącznik HP, zawór bezpieczeństwa', short: 'R4 do 1995, HT6 od 1996. Przy retrofitcie sprawdź tył sprężarki, nie tylko sprzęgło.',
    level: 'warsztat',
    sections: [
      { heading: 'Którą sprężarkę masz', bullets: [
        'R4: GMT400 do rocznika 1995, także fabryczny R134a 1994–1995. Znana z wycieków na szwie po latach i z „grenade” przy pracy na sucho (forum).',
        'HT6: od 1996, tylko fabryczny R134a; wyciek na łączeniu połówek obudowy („belly leak”). Jeśli HT6 jest w aucie 1988–1993, to przeszczep, nie oryginał.',
        'Nowa sprężarka często przychodzi z korkiem zamiast wyłącznika wysokiego ciśnienia — stary wyłącznik trzeba przełożyć albo kupić nowy; kruchy plastik potrafi pęknąć (forum).',
      ] },
      { heading: 'Zabezpieczenia ciśnieniowe', body: [
        'Wyłącznik HP odcina sprzęgło przy nadmiernym ciśnieniu HP; w układzie 1999 otwiera ok. 2827–3103 kPa. Zawór bezpieczeństwa sprężarki upuszcza czynnik przy jeszcze wyższym ciśnieniu — jego zadziałanie oznacza usterkę do znalezienia, nie „normę w upał”.',
        'NIEPEWNOŚĆ: progi wyłącznika z układu R12 nie muszą być właściwe dla R134a. Katalog 1992–1993 podaje numer wyłącznika HP 2724335 bez progów; serwis ma potwierdzić dobór po sprężarce i czynniku.',
        'Forum opisuje skok ciśnienia po krótkim postoju w upale i wyrwany wyłącznik przy braku sprawnego HP cutoff — dlatego nie pomijaj tego elementu przy konwersji.',
      ] },
    ],
    partIds: ['sprezarka-r4', 'wylacznik-hp-2724335'],
    links: [{ href: '/poradniki/elektryka-masy', label: 'Przewodnik: elektryka i masy' }, { href: '/katalog-czesci', label: 'Katalog części' }],
    answers: [
      { label: 'Elektryka sprzęgła i wyłączników', next: 'C11' },
      { label: 'Plan pełnego retrofit', next: 'R1' },
      { label: 'Plan: awaria sprężarki', next: 'R4' },
    ],
    sources: [FORUM, GM99, KAT92],
  },
  C7: {
    id: 'C7', kind: 'check', title: 'Skraplacz i wentylator: chłodzenie na postoju', short: 'R134a w starym skraplaczu przegrywa w korku. Przepływ powietrza to połowa retrofit.',
    level: 'z narzędziami',
    sections: [
      { heading: 'Dlaczego postój jest testem', body: ['W trasie powietrze samo przechodzi przez skraplacz. Na postoju robi to wentylator ze sprzęgłem wiskotycznym: słabe sprzęgło, brak osłony wentylatora, brud między skraplaczem a chłodnicą i zagięte lamele podnoszą ciśnienie HP, a nawiew robi się letni mimo sprawnego obiegu. Manual GM każe przy nieprawidłowych ciśnieniach najpierw sprawdzić zablokowanie rdzeni skraplacza i chłodnicy.'] },
      { heading: 'Sprawdzenie bez otwierania obiegu', bullets: [
        'Obejrzyj skraplacz i przestrzeń między nim a chłodnicą: liście, błoto, owady, zagięte lamele.',
        'Sprzęgło wentylatora: na gorącym silniku wentylator ma wyraźnie ciągnąć powietrze i hałasować przy dodaniu gazu; luźne kręcenie ręką na gorąco to zły znak.',
        'Osłona wentylatora (shroud) ma być kompletna; jej brak psuje przepływ na postoju.',
        'Temperatura silnika: przegrzewający się silnik podnosi ciśnienie klimy — najpierw układ chłodzenia silnika, potem klima.',
      ] },
      { heading: 'Parallel-flow przy retrofitcie', body: ['Forum i praktyka warsztatowa: skraplacz parallel-flow z rocznika R134a poprawia chłodzenie po konwersji, zwłaszcza na postoju. Wymaga doboru złączy i uchwytów do rocznika; po awarii sprężarki taki skraplacz wymienia się zamiast płukać.'] },
    ],
    partIds: ['skraplacz-52455842'],
    toolNames: ['Grzebień do prostowania lamel skraplacza', 'Klucz do sprzęgła wentylatora (fan clutch)'],
    links: [{ href: '/poradniki/chlodzenie', label: 'Przewodnik: chłodzenie silnika' }, { href: '/katalog-czesci', label: 'Katalog części' }],
    answers: [
      { label: 'Diagnostyka słabego chłodzenia', next: 'C10' },
      { label: 'Plan: słabe chłodzenie po konwersji', next: 'R5' },
    ],
    sources: [GM99, FORUM],
  },
  C8: {
    id: 'C8', kind: 'check', title: 'Próżnia i test szczelności', short: 'Próżnia usuwa powietrze i wilgoć oraz wstępnie pokazuje wyciek. Detektor i barwnik znajdują miejsce.',
    graphic: 'proznia-napelnianie', level: 'warsztat',
    sections: [
      { heading: 'Próżnia wg manuala GM', body: ['Stacja GM wytwarza próżnię 91–101 kPa (27–30 inHg), zatrzymuje pompę i obserwuje utrzymanie przez kilka minut; wzrost ciśnienia oznacza wyciek do naprawy przed napełnieniem. Forum opisuje dłuższe próżniowanie, nawet godzinę i głębiej (500–1000 mikronów), zwłaszcza po długim otwarciu układu — dłuższa próżnia lepiej suszy układ, ale nie zastępuje znalezienia wycieku.'] },
      { heading: 'Znajdowanie miejsca wycieku', bullets: [
        'Detektor elektroniczny: sonda powoli wokół każdego złącza, skraplacza, sprężarki i portów; powierzchnie czyste i suche, bo rozpuszczalniki dają fałszywe alarmy (manual GM).',
        'Barwnik UV dodany przez serwis: świecący ślad przy złączu po jeździe pokazuje wyciek właścicielowi i serwisowi.',
        'Parownik: dmuchawa HI na 15 s, potem postój 10 min i sonda detektora przy otworze rezystora dmuchawy (procedura manuala).',
        'Próba azotem pod ciśnieniem to metoda warsztatowa serwisu; NIEPEWNOŚĆ co do ciśnienia próby dla starego układu — ustala serwis, nie ten przewodnik.',
      ] },
    ],
    toolNames: ['Lampa UV i okulary do barwnika'],
    links: [{ href: '/poradniki/hvac', label: 'Przewodnik: HVAC (parownik)' }, { href: '/diagnoza', label: 'Diagnoza objawów' }],
    answers: [
      { label: 'Plan: wyciek i próżnia, która nie trzyma', next: 'R6' },
      { label: 'Napełnianie wagą po szczelności', next: 'C9' },
    ],
    sources: [GM99, FORUM],
  },
  C9: {
    id: 'C9', kind: 'check', title: 'Napełnianie: masa 80–90%, ciśnienia, test wydajności', short: 'Waga rozstrzyga masę, manometry i termometr potwierdzają efekt. Ciśnienie samo nie jest miarą napełnienia.',
    graphic: 'proznia-napelnianie', level: 'warsztat',
    sections: [
      { heading: 'Masa po retrofitcie', body: [
        'Reguła warsztatowa potwierdzona na forum i w źródłach retrofitowych: R134a ok. 80–90% masy R12 z etykiety auta, zaczynać od dolnej granicy. Przykład rachunkowy: etykieta R12 1,00 kg → start ok. 0,80 kg R134a i korekta po teście wydajności, nie od razu 0,90 kg.',
        'Fabryczne masy 1999 (C60 0,91–1,02 kg, C69 1,81 kg) są odniesieniem dla układu fabrycznego R134a, nie receptą na retrofit starszego auta z innym skraplaczem i parownikiem.',
        'Masę, typ oleju i datę zapisz na etykiecie retrofit pod maską.',
      ] },
      { heading: 'Ciśnienia i test wydajności', bullets: [
        'Warunki GM: cień, 1500 obr./min, HI, pełne zimno, 10 min stabilizacji, termometr w prawym środkowym nawiewie, zapis LP/HP, temperatury i wilgotności.',
        'Przykład z manuala: ok. 27 °C i 40% wilgotności → maks. LP ok. 220 kPa, HP ok. 1572 kPa, nawiew maks. ok. 10,6 °C. W upał 32–38 °C ciśnienia i temperatura nawiewu rosną wyraźnie — porównuj z warunkami, nie z jedną liczbą.',
        'Szybkie cyklowanie sprzęgła przy upale oznacza zwykle za mało czynnika albo zapchany orifice/akumulator; ciągła praca bez chłodzenia to m.in. przeładowanie, powietrze w układzie albo słaba sprężarka.',
        'Reguła forum „HP ok. 3× temperatura otoczenia w °F” to przybliżenie właścicieli, nie specyfikacja GM — nie napełniaj według niej.',
      ] },
    ],
    toolNames: ['Termometr do nawiewów (sonda w kratce)'],
    links: [{ href: '/pojemnosci', label: 'Pojemności i płyny' }, { href: '/poradniki/hvac', label: 'Przewodnik: HVAC' }],
    answers: [
      { label: 'Diagnostyka słabego chłodzenia', next: 'C10' },
      { label: 'Plan pełnego retrofit', next: 'R1' },
    ],
    sources: [GM99, FORUM],
  },
  C10: {
    id: 'C10', kind: 'check', title: 'Diagnostyka słabego chłodzenia po retrofitcie', short: 'Kolejność: nawiew i klapy, przepływ powietrza, masa czynnika, orifice, sprężarka.',
    level: 'z narzędziami',
    sections: [
      { heading: 'Kolejność, która oszczędza części', steps: [
        'Nawiew: czy powietrze leci z właściwych kratek i klapa temperatury domyka ciepło? Klikanie i mieszanie ciepłego powietrza to przewodnik HVAC, nie czynnik.',
        'Przepływ powietrza: skraplacz czysty, wentylator ciągnie na gorąco, osłona kompletna, silnik nie przegrzewa się.',
        'Sprzęgło: załącza się i cykluje? Brak załączenia to elektryka, wyłączniki albo brak czynnika — sprawdź C11.',
        'Masa czynnika: tylko odzysk i ważenie albo napełnienie wagą w serwisie; ciśnienie na manometrze zależy od temperatury i nie mówi, ile gramów jest w środku.',
        'Test wydajności GM z termometrem i manometrami; dopiero potem orifice, akumulator i sprężarka.',
      ] },
      { heading: 'Objawy szczególne', bullets: [
        'Zimna rurka przed orifice i szron w jednym miejscu przewodu HP: zwężenie/zapchanie w tym miejscu.',
        'Parownik zimny na wejściu, ciepły na wyjściu przy słabym chłodzeniu: za mało czynnika albo zapchany orifice (logika diagnostyki CCOT manuala).',
        'Przód zimny, tył C69 ciepły: TXV tyłu, klapa tyłu albo przepływ do tylnego parownika; tył zimny, przód ciepły: orifice przodu.',
        'Chłodzi po jeździe, słabnie na postoju: skraplacz/wentylator, nie masa czynnika.',
      ] },
    ],
    links: [
      { href: '/poradniki/hvac', label: 'Przewodnik: HVAC' },
      { href: '/poradniki/chlodzenie', label: 'Przewodnik: chłodzenie silnika' },
      { href: '/kody-obd', label: 'Kody OBD' },
    ],
    answers: [
      { label: 'Skraplacz i wentylator', next: 'C7' },
      { label: 'Ciśnienia i masa czynnika', next: 'C9' },
      { label: 'Plan: słabe chłodzenie po konwersji', next: 'R5' },
    ],
    sources: [GM99, FORUM],
  },
  C11: {
    id: 'C11', kind: 'check', title: 'Elektryka sprzęgła i wyłączników ciśnieniowych', short: 'Sprzęgło nie załącza się także przy braku czynnika — to zabezpieczenie, nie od razu awaria cewki.',
    level: 'z narzędziami',
    sections: [
      { heading: 'Sprawdzenie bez otwierania obiegu', steps: [
        'Bezpiecznik i przekaźnik klimy, zasilanie i masa cewki sprzęgła multimetrem przy włączonej klimie.',
        'Wyłącznik cykliczny na akumulatorze: przy pustym układzie jest otwarty i blokuje sprzęgło. Nie zwieraj go na stałe „żeby chłodziło” — sprężarka bez czynnika i oleju się zatrze.',
        'Wyłącznik HP na sprężarce: otwarty przy nadmiernym ciśnieniu albo uszkodzony; kruchy plastik i skorodowane styki po 30 latach.',
        'Panel sterowania i klapy: jeśli panel nie żąda klimy, sprężarka nie dostanie komendy — diagnostyka panelu w przewodniku HVAC.',
      ] },
      { heading: 'Pułapki', bullets: [
        'Krótkie podanie zasilania na sprzęgło do testu robi się z bezpiecznikiem i tylko na chwilę; praca sprężarki przy pustym układzie niszczy ją.',
        'Szczelina sprzęgła i ślizganie: sprzęgło załącza się, ale nie napędza sprężarki pod obciążeniem — objaw mylony ze słabą sprężarką.',
        'Kody OBD nie diagnozują obiegu czynnika w tych rocznikach; manometry i termometr mówią więcej niż skaner.',
      ] },
    ],
    toolNames: ['Multimetr cyfrowy'],
    links: [
      { href: '/poradniki/elektryka-masy', label: 'Przewodnik: elektryka i masy' },
      { href: '/poradniki/hvac', label: 'Przewodnik: HVAC (panel)' },
      { href: '/kody-obd', label: 'Kody OBD' },
    ],
    answers: [
      { label: 'Sprężarka i wyłączniki ciśnieniowe', next: 'C6' },
      { label: 'Diagnostyka słabego chłodzenia', next: 'C10' },
      { label: 'Plan: słabe chłodzenie / brak załączenia', next: 'R5' },
    ],
    sources: [GM99, FORUM],
  },
  R1: {
    id: 'R1', kind: 'solution', title: 'Plan: pełny retrofit R12→R134a', short: 'Zakres dla czystego, sprawnego układu R12. Wykonanie w serwisie z uprawnieniami.',
    graphic: 'proznia-napelnianie', level: 'warsztat',
    sections: [
      { heading: 'Kolejność prac', steps: [
        'Rozpoznanie: rocznik, etykieta z masą R12, porty, RPO C60/C69, zdjęcia.',
        'Odzysk R12 przez uprawniony serwis; zapis masy odzyskanego czynnika i oleju.',
        'Otwarcie układu: oględziny sitka rurki rozprężnej i oleju. Opiłki/czarny osad → plan R4, nie zwykły retrofit.',
        'Zlanie i zmierzenie oleju ze sprężarki; wymiana akumulatora, rurki rozprężnej, oringów HNBR na otwartych złączach; przegląd węży i skraplacza.',
        'Olej ester (POE) albo PAG wg sprężarki i czystości układu; ilość wg manualu rocznika i zmierzonego oleju.',
        'Porty R134a na stałe, nakrętki, etykieta retrofit: czynnik, masa, olej, data, wykonawca.',
        'Próżnia 91–101 kPa z obserwacją utrzymania; przy wzroście ciśnienia najpierw wyciek, potem napełnienie.',
        'Napełnienie wagą: start ok. 80% masy R12, test wydajności GM, korekta w stronę 90% tylko na podstawie pomiaru.',
        'Kontrola szczelności detektorem, test drogowy w upał i na postoju, zapis ciśnień i temperatury nawiewu.',
      ] },
    ],
    partIds: ['akumulator-2724689', 'orifice-3096068', 'oringi-hnbr', 'zawory-retrofit', 'olej-ester-pag'],
    links: [{ href: '/katalog-czesci', label: 'Katalog części' }, { href: '/poradniki/hvac', label: 'Przewodnik: HVAC' }, { href: '/poradniki/gdzie-kupic', label: 'Gdzie kupić części' }],
    answers: [],
    sources: [GM99, TSB, FORUM, PRAWO],
  },
  R2: {
    id: 'R2', kind: 'solution', title: 'Plan minimalny i jego ryzyka', short: 'Adaptery + olej + napełnienie bez wymiany akumulatora/orifice: taniej dziś, drożej przy pierwszej awarii.',
    level: 'warsztat',
    sections: [
      { heading: 'Co minimalny zakres pomija', bullets: [
        'Stary akumulator z zużytym wkładem i resztką oleju mineralnego zostaje w układzie.',
        'Stara rurka rozprężna z sitkiem, którego nikt nie obejrzał — nie wiesz, czy sprężarka się rozpada.',
        'Stare oringi na złączach, których nie otwierano; R134a ucieka przez nie szybciej niż R12.',
        'Brak etykiety i nieznany olej komplikują każdy następny serwis.',
      ] },
      { heading: 'Kiedy właściciele to robią i co ryzykują', body: ['Forum opisuje konwersje minimalne działające latami oraz takie, które kończyły się awarią sprężarki i czyszczeniem całego układu. Różnica zwykle wychodzi dopiero po otwarciu układu. Jeśli budżet wymusza minimum, umów z serwisem przynajmniej odzysk, olej ester, porty na stałe, etykietę, próbę szczelności i napełnienie wagą — oraz pisemnie zakres, którego nie wykonano. NIEPEWNOŚĆ: trwałości takiego układu nie da się obiecać bez oględzin sitka i oleju.'] },
    ],
    partIds: ['zawory-retrofit', 'olej-ester-pag', 'oringi-hnbr'],
    links: [{ href: '/katalog-czesci', label: 'Katalog części' }, { href: '/diagnoza', label: 'Diagnoza objawów' }],
    answers: [],
    sources: [FORUM, TSB],
  },
  R3: {
    id: 'R3', kind: 'solution', title: 'Plan: nieznana zawartość / mieszanina czynników', short: 'Identyfikator, osobny odzysk, czyszczenie chemii układu i etykieta z prawdą.',
    graphic: 'porty-etykieta', level: 'warsztat',
    sections: [
      { heading: 'Kolejność', steps: [
        'Nie dobijaj i nie podłączaj własnego sprzętu. Umów serwis z identyfikatorem czynnika.',
        'Identyfikacja: R12, R134a, mieszanina albo zamiennik. Mieszanina powyżej granicy resztkowej 2% R12 (SAE J1661 wg biuletynu GM) idzie do osobnego odzysku i utylizacji, nie do butli z czystym czynnikiem.',
        'Po odzysku otwarcie układu: olej, sitko orifice, akumulator, oringi — jak pełny retrofit, bo historia chemii jest nieznana.',
        'Olej od nowa (ester przy resztkach mineralnych), porty jednoznaczne, etykieta retrofit z masą i olejem.',
        'Próżnia, szczelność, napełnienie wagą i test wydajności jak w planie R1.',
      ] },
    ],
    partIds: ['akumulator-2724689', 'orifice-3096068', 'olej-ester-pag'],
    links: [{ href: '/poradniki/zakup-w-polsce', label: 'Przewodnik: zakup w Polsce' }, { href: '/katalog-czesci', label: 'Katalog części' }],
    answers: [],
    sources: [TSB, PRAWO, FORUM],
  },
  R4: {
    id: 'R4', kind: 'solution', title: 'Plan: black death / rozpadnięta sprężarka', short: 'Nowa sprężarka w brudnym układzie umrze szybko. Najpierw czyszczenie albo wymiana zanieczyszczonych elementów.',
    graphic: 'olej-akumulator', level: 'warsztat',
    sections: [
      { heading: 'Zakres po potwierdzeniu zanieczyszczenia', steps: [
        'Odzysk czynnika, demontaż sprężarki, oględziny oleju i sitka rurki rozprężnej — dokumentacja zdjęciowa.',
        'Wymiana: sprężarka z właściwym wyłącznikiem HP, akumulator, rurka rozprężna, oringi; skraplacz parallel-flow zwykle wymiana zamiast płukania.',
        'Parownik i przewody: płukanie metodą serwisu albo wymiana, zależnie od ilości opiłków; filtr ssawny tylko jeśli serwis stosuje go świadomie i zapisuje w dokumentacji.',
        'Olej wg nowej sprężarki, porty i etykieta, długa próżnia, napełnienie wagą, test wydajności.',
        'Kontrola sitka orifice po pierwszym sezonie albo przy spadku wydajności — wczesny sygnał, czy czyszczenie się udało.',
      ] },
      { heading: 'Czego nie obiecywać', body: ['Przy ciężkim zanieczyszczeniu żaden serwis uczciwie nie zagwarantuje, że jedno płukanie usunie wszystko z parownika i przewodów. Ustal przed pracą, co jest wymieniane, co płukane i co się stanie, jeśli sitko znów złapie opiłki.'] },
    ],
    partIds: ['sprezarka-r4', 'akumulator-2724689', 'orifice-3096068', 'skraplacz-52455842', 'wylacznik-hp-2724335'],
    links: [{ href: '/katalog-czesci', label: 'Katalog części' }, { href: '/diagnoza', label: 'Diagnoza objawów' }],
    answers: [],
    sources: [FORUM, GM99],
  },
  R5: {
    id: 'R5', kind: 'solution', title: 'Plan: słabe chłodzenie po konwersji', short: 'Pomiar wydajności, przepływ powietrza, masa wagą — dopiero potem wymiana części obiegu.',
    level: 'z narzędziami',
    sections: [
      { heading: 'Kolejność naprawy', steps: [
        'Test wydajności GM: termometr w nawiewie, LP/HP, temperatura i wilgotność otoczenia, 1500 obr./min przez 10 min.',
        'Powietrze: klapa temperatury i tryb wg przewodnika HVAC; skraplacz czysty, wentylator i osłona sprawne, silnik nie przegrzewa się.',
        'Elektryka sprzęgła i wyłączników (C11), pasek i szczelina sprzęgła.',
        'Masa czynnika wagą w serwisie: korekta przeładowania/niedoładowania, przy okazji detektor szczelności.',
        'Dopiero przy prawidłowej masie i przepływie powietrza: orifice, akumulator, TXV tyłu, sprężarka.',
      ] },
    ],
    toolNames: ['Termometr do nawiewów (sonda w kratce)', 'Multimetr cyfrowy'],
    links: [{ href: '/poradniki/hvac', label: 'Przewodnik: HVAC' }, { href: '/poradniki/chlodzenie', label: 'Przewodnik: chłodzenie silnika' }],
    answers: [],
    sources: [GM99, FORUM],
  },
  R6: {
    id: 'R6', kind: 'solution', title: 'Plan: wyciek i próżnia, która nie trzyma', short: 'Znaleźć miejsce, naprawić, dopiero napełnić. Dobijanie „na sezon” nie jest planem.',
    graphic: 'proznia-napelnianie', level: 'warsztat',
    sections: [
      { heading: 'Kolejność', steps: [
        'Odzysk reszty czynnika; detektor elektroniczny i/lub barwnik UV na złącza, skraplacz, sprężarkę, porty i parownik.',
        'Naprawa miejsca: oringi HNBR, węże, skraplacz, uszczelnienie sprężarki albo parownik — zależnie od dowodu, nie od zgadywania.',
        'Przy otwarciu układu: akumulator i orifice do oceny, olej uzupełniony o zmierzoną ilość.',
        'Próżnia z obserwacją utrzymania; wzrost ciśnienia = dalszy wyciek, nie napełnianie.',
        'Napełnienie wagą, kontrola detektorem po napełnieniu, nakrętki portów na miejscu.',
      ] },
    ],
    partIds: ['oringi-hnbr', 'akumulator-2724689', 'orifice-3096068'],
    toolNames: ['Lampa UV i okulary do barwnika'],
    links: [{ href: '/poradniki/hvac', label: 'Przewodnik: HVAC (parownik)' }, { href: '/katalog-czesci', label: 'Katalog części' }],
    answers: [],
    sources: [GM99, FORUM],
  },
  R7: {
    id: 'R7', kind: 'solution', title: 'Plan: retrofit z tylną klimą C69', short: 'Jak R1, plus TXV tyłu, długie przewody i masa liczona od etykiety C69.',
    level: 'warsztat',
    sections: [
      { heading: 'Różnice wobec C60', steps: [
        'Rozpoznanie C69 z RPO i etykiety; masa R12 z etykiety tego auta jest podstawą 80–90% R134a.',
        'Odzysk, oględziny sitka orifice przodu i stanu TXV tyłu; akumulator w wersji C69.',
        'Przegląd długich przewodów i złączy pod autem oraz tylnego parownika; oringi HNBR na otwartych złączach przodu i tyłu.',
        'Olej w ilości dla układu z tyłem (odniesienie 1999: 330 ml), porty, etykieta z masą i olejem.',
        'Długa próżnia ze względu na objętość układu, napełnienie wagą, test wydajności przodu i tyłu osobno.',
      ] },
    ],
    partIds: ['txv-tyl-52460954', 'akumulator-2724689', 'orifice-3096068', 'olej-ester-pag'],
    links: [{ href: '/poradniki/hvac', label: 'Przewodnik: HVAC (tylny układ)' }, { href: '/narzedzia/rpo', label: 'Dekoder RPO (C69)' }],
    answers: [],
    sources: [GM99, KAT92, FORUM],
  },
  R8: {
    id: 'R8', kind: 'solution', title: 'Plan: nie robię teraz — przygotowanie do serwisu', short: 'Zbierz dowody, zapytaj o zakres i uprawnienia, nie dobijaj „na próbę”.',
    level: 'każdy',
    sections: [
      { heading: 'Przygotuj przed telefonem do serwisu', bullets: [
        'Rocznik z VIN, RPO C60/C69, zdjęcia etykiety czynnika, portów i sprężarki.',
        'Objawy: czy sprzęgło załącza się, czy chłodzi w trasie/na postoju, hałasy, ślady oleju przy złączach.',
        'Historia: adaptery, etykieta retrofit, wcześniejsze dobijanie, wymiana sprężarki/skraplacza.',
      ] },
      { heading: 'Pytania, które odsiewają przypadkowy serwis', bullets: [
        'Czy macie sprzęt do odzysku R12 i identyfikator czynnika przy nieznanej zawartości?',
        'Czy wymieniacie akumulator i rurkę rozprężną oraz oglądacie sitko, czy tylko zakładacie adaptery?',
        'Jaki olej i ile gramów czynnika planujecie — i czy zapiszecie to na etykiecie retrofit?',
        'Czy napełniacie wagą i robicie test wydajności z termometrem, czy tylko „do ciśnienia”?',
        'Jakie uprawnienia ma osoba wykonująca odzysk i napełnianie?',
      ] },
      { heading: 'Do czasu serwisu', body: ['Nie używaj klimy z hałasującą sprężarką ani nie zwieraj wyłącznika cyklicznego. Sam nawiew bez klimy nie szkodzi układowi; praca sprężarki bez czynnika i oleju szkodzi.'] },
    ],
    links: [{ href: '/poradniki/gdzie-kupic', label: 'Gdzie kupić części' }, { href: '/diagnoza', label: 'Diagnoza objawów' }],
    answers: [],
    sources: [PRAWO, FORUM, GM99],
  },
};
