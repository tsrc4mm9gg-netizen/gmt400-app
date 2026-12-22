import type { GuideGraphic, GuideNode, GuidePart, GuideTool, GuideValue } from './guide-tree';

/**
 * Przewodnik: przewody chłodnicy oleju silnikowego GMT400 — drzewko decyzyjne.
 * Treść własnymi słowami. Procedury, momenty i wartości z manuali GM 1999
 * C/K Truck: tom 2, wymiana przewodów chłodnicy oleju s. 6-693–6-699,
 * adapter filtra 5.0/5.7 s. 6-83–6-84, 6-114 i 6-199, diagnostyka
 * ciśnienia i wycieków s. 6-35–6-37, smarowanie 5.0/5.7 s. 6-221–6-222,
 * smarowanie i zawór obejścia chłodnicy 6.5 s. 6-430–6-431, złączki
 * 6.5 s. 6-397, porty 7.4 s. 6-554 i 6-617; tom 1, pojemności s. 0-43.
 * Forum gmt400.com tylko jako doświadczenie właścicieli (zagnioty,
 * plastikowe klipsy, AN/PTFE, delete, holowanie) — streszczone, z linkami,
 * bez kopiowania tekstu i zdjęć. Numery części z katalogów wtórnych
 * otwartych w sesji 22.12.2026; rozjazdy (gwinty AN, rozmiar -6/-8)
 * oznaczone jako NIEPEWNE. Bez wymyślonych ASIN i cen — wyszukiwanie Amazon.
 * Bezpieczeństwo na pierwszym planie: zerwane połączenie opróżnia silnik
 * z oleju w sekundy, a olej na gorącym wydechu grozi pożarem.
 */

export const OLEJ_GRAPHICS: Record<string, GuideGraphic> = {
  obieg: {
    id: 'obieg',
    src: '/przewody-oleju-illustrations/obieg-chlodnicy-oleju.svg',
    alt: 'Ilustracja techniczna obiegu chłodnicy oleju GMT400: chłodnica z wbudowaną sekcją olejową po lewej, dwa przewody z odcinkiem elastycznym pośrodku, blok silnika z adapterem i filtrem oleju po prawej oraz wskaźnik ciśnienia',
    plate: 'OBIEG CHŁODNICY OLEJU',
    view: 'Schemat poglądowy',
    caption: 'Opcjonalna chłodnica oleju jest wbudowana w chłodnicę cieczy albo stoi osobno przed nią, a przewody i węże są wymienne (GM 1999 tom 2, s. 6-693). Silnik pracuje na poduszkach, chłodnica nie — dlatego w trasie przewodu musi zostać odcinek elastyczny.',
    legend: ['Sekcja olejowa w chłodnicy', 'Przewody z odcinkiem elastycznym', 'Adapter i filtr oleju', 'Ciśnienie oleju — kontrola'],
  },
  zagniot: {
    id: 'zagniot',
    src: '/przewody-oleju-illustrations/zagniot-guma-metal.svg',
    alt: 'Ilustracja techniczna przekroju zagniotu przewodu chłodnicy oleju: stalowa rurka po lewej, tuleja zagniatana pośrodku, gumowy wąż po prawej i kropla oleju pod połączeniem',
    plate: 'ZAGNIOT GUMA–METAL',
    view: 'Przekrój poglądowy',
    caption: 'Typowe miejsce wycieku: połączenie stalowej rurki z gumowym wężem pod tuleją zagniataną. Właściciele opisują pełzanie gumy pod zagniotem po latach ciepła i ciśnienia — objaw zaczyna się od wilgotnej tulei, a skończyć może rozerwaniem węża.',
    legend: ['Stalowa rurka przewodu', 'Tuleja zagniatana', 'Gumowy odcinek elastyczny', 'Wyciek spod zagniotu'],
  },
  szybkozlacze: {
    id: 'szybkozlacze',
    src: '/przewody-oleju-illustrations/szybkozlacze-klips.svg',
    alt: 'Ilustracja techniczna szybkozłącza przewodu chłodnicy oleju w widoku rozstrzelonym: końcówka rurki z żółtym paskiem identyfikacyjnym, korpus złączki z pierścieniem zabezpieczającym, gwintowana część złączki i plastikowy kapturek',
    plate: 'SZYBKOZŁĄCZE I KLIPS',
    view: 'Widok rozstrzelony',
    caption: 'Manual każe wyrzucać stary pierścień zabezpieczający i zakładać nowy, wciskać przewód do kliknięcia, sprawdzać mocnym pociągnięciem i chować żółty pasek identyfikacyjny wewnątrz złączki (s. 6-695–6-698). Pęknięty plastikowy klips potrafi wypuścić przewód w trasie.',
    legend: ['Końcówka rurki z żółtym paskiem', 'Korpus złączki z klipsem', 'Gwint złączki', 'Plastikowy kapturek'],
  },
  warianty: {
    id: 'warianty',
    src: '/przewody-oleju-illustrations/warianty-oem-an-delete.svg',
    alt: 'Ilustracja techniczna trzech wariantów naprawy przewodów chłodnicy oleju: przewód fabryczny z zagniotami, przewód AN z wężem PTFE w oplocie oraz zaślepione porty po usunięciu chłodnicy ze wskaźnikiem temperatury oleju',
    plate: 'OEM · AN/PTFE · DELETE',
    view: 'Trzy warianty',
    caption: 'Trzy drogi: nowe przewody fabryczne, dorabiane przewody AN z wężem o wkładce PTFE albo usunięcie chłodnicy i zaślepienie portów. Delete bez wskaźnika temperatury oleju i przy holowaniu to decyzja w ciemno — konsekwencje opisuje węzeł T7.',
    legend: ['Przewód fabryczny z zagniotami', 'Przewód AN / PTFE z elastycznością', 'Zaślepione porty po delete', 'Wskaźnik temperatury oleju'],
  },
};

export const OLEJ_PARTS: GuidePart[] = [
  {
    id: 'przewod-dolny', name: 'Przewód chłodnicy oleju dolny (outlet)', number: 'Sunsong 5801010 / Dorman 625-123',
    fitment: 'katalog wtórny: dolny wylot m.in. Tahoe/Yukon 1996–2000 i Suburban 1999, zamienniki numerów OE 15112870 i 15996517; potwierdź pozycję, silnik i trasę po VIN',
    note: 'Właściciele chwalą stalowe przewody GM/ACDelco i Sunsong, a tanie zamienniki z aluminiową rurką i plastikowymi klipsami opisują jako krótkotrwałe. Materiał rurki sprawdź w opisie konkretnej oferty.',
    search: 'Sunsong 5801010 Dorman 625-123 engine oil cooler hose GMT400',
  },
  {
    id: 'przewod-gorny', name: 'Przewód chłodnicy oleju górny (inlet)', number: 'przewód górny wg VIN',
    fitment: 'górny i dolny przewód to różne części; długość i gięcia zależą od silnika, napędu i chłodnicy — dobieraj parę po roczniku, silniku i pozycji, nie po samym zdjęciu',
    note: 'Jeśli jeden przewód cieknie na zagniocie, drugi ma zwykle ten sam wiek i przebieg. Wymiana pary oszczędza drugi demontaż i drugie ryzyko w trasie.',
    search: 'GMT400 engine oil cooler hose inlet upper 5.7 Suburban Tahoe',
  },
  {
    id: 'zlaczka-qd', name: 'Złączka szybkozłącza przewodu oleju (connector)', number: 'Dorman 800-705 / 800-701',
    fitment: 'katalogi wtórne: 800-705 m.in. C/K i Tahoe 1996–2000, 800-701 m.in. C1500 1988–1995 i Tahoe 1995; gwint i pozycję (adapter czy chłodnica) potwierdź na starym elemencie',
    note: 'To właśnie plastikowy element takiej złączki pękł właścicielowi po kilku miesiącach i przewód wyskoczył przy zerowym ciśnieniu oleju. Nowy klips to minimum, nie ozdoba.',
    search: 'Dorman 800-705 800-701 oil cooler line connector GMT400',
  },
  {
    id: 'klipsy-oringi', name: 'Klipsy zabezpieczające i o-ringi szybkozłączy', number: 'klips + o-ring wg złączki',
    fitment: 'dobieraj do konkretnej złączki; manual wymaga nowego pierścienia przy każdej instalacji przewodu (tom 2, s. 6-695)',
    note: 'Starego klipsa nie zakładaj ponownie, nawet jeśli wygląda dobrze. Pęknięcie plastiku nie zawsze widać przed awarią.',
    search: 'GM oil cooler line retaining clip o-ring quick connect',
  },
  {
    id: 'uszczelka-adaptera', name: 'Uszczelka i o-ring adaptera filtra oleju', number: 'uszczelka adaptera GM wg silnika',
    fitment: '5.0/5.7: manual każe wyrzucić stary o-ring i uszczelkę adaptera oraz założyć nowe (s. 6-114, 6-199); kształt porównaj ze starymi przed montażem',
    note: 'Cieknięcie spod adaptera udaje wyciek przewodów. Przy wymianie przewodów uszczelnienie adaptera robi się za jednym podejściem.',
    search: 'GMT400 5.7 oil filter adapter gasket o-ring seal kit GM',
  },
  {
    id: 'adapter-filtra', name: 'Adapter filtra oleju z portami chłodnicy', number: 'adapter wg silnika i napędu',
    fitment: 'aluminiowy blok między silnikiem a filtrem w silnikach small block; orientacja filtra i portów zależy od wersji — porównaj ze starym i potwierdź po VIN',
    note: 'W adapterze pracują zawory obejścia filtra i chłodnicy. Uszkodzony gwint portu albo pęknięty korpus to wymiana adaptera, nie dokręcanie na siłę.',
    search: 'GMT400 5.7 oil filter adapter oil cooler ports',
  },
  {
    id: 'waz-ptfe-an', name: 'Wąż AN z wkładką PTFE w oplocie', number: 'wąż PTFE AN -6 lub -8',
    fitment: 'rozmiar z recept właścicieli jest rozjechany: jedni budują -6, inni -8; średnicę dobierz do portów i przepływu, a wąż musi być przeznaczony do gorącego oleju silnikowego',
    note: 'Wkładka PTFE nie pełznie pod zagniotem tak jak guma — to główny argument za tą przeróbką. Złączki muszą pasować do węża PTFE, nie do gumowego.',
    search: 'PTFE braided AN hose oil cooler -8 -6',
  },
  {
    id: 'zlaczki-an', name: 'Złączki AN do adaptera i chłodnicy', number: 'AN do NPT / M20x1.5 (zweryfikuj)',
    fitment: 'NIEPEWNE: recepty właścicieli podają 3/8 cala NPT po stronie adaptera i M20x1.5 z o-ringiem po stronie chłodnicy, a inne 1/4 cala — gwint zmierz na swoim aucie przed zakupem',
    note: 'Złączka do chłodnicy z uszczelnieniem o-ringiem to najtrudniejszy element konwersji; zwykły gwint rurowy bez o-ringa nie zastąpi fabrycznego uszczelnienia czołowego.',
    search: 'M20x1.5 o-ring to AN fitting oil cooler radiator GM',
  },
  {
    id: 'chlodnica', name: 'Chłodnica cieczy z sekcją olejową / osobna chłodnica oleju', number: 'chłodnica wg VIN i wyposażenia',
    fitment: 'manual rozróżnia chłodnicę oleju wbudowaną w chłodnicę cieczy i osobną przed nią (s. 6-693); przy ograniczonym przepływie przez sekcję olejową każe wymieniać chłodnicę (s. 6-696)',
    note: 'Przed zamówieniem potwierdź, czy auto ma sekcję olejową, sekcję ATF i ile rzędów ma rdzeń. Zła chłodnica to brak portów albo porty w złym miejscu.',
    search: 'GMT400 radiator engine oil cooler Suburban Tahoe 5.7',
  },
  {
    id: 'filtr-olej', name: 'Filtr oleju i olej silnikowy', number: 'filtr + olej wg silnika',
    fitment: 'manual przy wymianie przewodów każe zdjąć i wyrzucić filtr (s. 6-695); pojemność z filtrem: 5.0/5.7 4,8 l, 6.5 7,6 l, 7.4 6,5 l (tom 1, s. 0-43), poziom zawsze na bagnecie',
    note: 'Po awarii z zerowym ciśnieniem wymień olej i filtr oraz obejrzyj spuszczony olej pod kątem opiłków, zanim uznasz silnik za uratowany.',
    search: 'ACDelco oil filter 5.7 Vortec GMT400 engine oil',
  },
  {
    id: 'korki-delete', name: 'Korki zaślepiające porty chłodnicy (delete)', number: 'korki 3/8 NPT (zweryfikuj gwint)',
    fitment: 'właściciele small blocków zaślepiają porty adaptera korkami rurowymi 3/8 cala; 7.4 ma fabryczne korki bloku bez chłodnicy dokręcane 30 N·m (s. 6-617), a 6.5 diesla nie zaślepiaj bez projektu układu',
    note: 'Korek to najtańsza część delete i najdroższa w skutkach, jeśli decyzja była zła. Najpierw węzeł T7 o holowaniu i temperaturze oleju.',
    search: '3/8 NPT pipe plug brass oil cooler delete',
  },
  {
    id: 'wskaznik-temp-oleju', name: 'Wskaźnik temperatury oleju z czujnikiem', number: 'wskaźnik temp. oleju + czujnik',
    fitment: 'czujnik w misce, adapterze filtra albo porcie galerii olejowej; zakres i gwint dobierz do miejsca montażu',
    note: 'Po delete to jedyny sposób, żeby wiedzieć, czy olej nie przegrzewa się przy holowaniu i w upale. Bez pomiaru decyzja o delete jest zgadywaniem.',
    search: 'oil temperature gauge sensor kit automotive',
  },
];

export const OLEJ_TOOLS: GuideTool[] = [
  { name: 'Manometr ciśnienia oleju', search: 'engine oil pressure gauge tester kit', note: 'Pomiar po naprawie w miejsce czujnika; minima 5.7 z manuala: 42 kPa przy 1000 obr/min, 125 kPa przy 2000, 166 kPa przy 4000 (tom 2, s. 6-36).' },
  { name: 'Klucz dynamometryczny', search: 'torque wrench 5-60 Nm automotive', note: 'Złączki chłodnicy 24 N·m, śruba klipsa 6 N·m, obejma wspornika 9 N·m (s. 6-699); adapter filtra 5.0/5.7 25 N·m (s. 6-199).' },
  { name: 'Haczyk / pick do klipsów', search: 'pick hook tool set automotive', note: 'Manual: mały haczyk albo śrubokręt do zwolnienia końca pierścienia zabezpieczającego szybkozłącza (s. 6-693).' },
  { name: 'Klucze AN aluminiowe', search: 'AN fitting wrench set aluminum', note: 'Do złączek AN/JIC 37° bez niszczenia anodowanego aluminium zwykłym kluczem.' },
  { name: 'Przyrząd do kielichowania 37°', search: '37 degree flare tool AN JIC tubing', note: 'Tylko przy dorabianiu stalowych końcówek pod nakrętki AN; kielich 45° od hamulców to inny standard.' },
  { name: 'Barwnik UV do oleju i lampa', search: 'UV oil leak detection dye kit automotive', note: 'Gdy po umyciu silnika nadal nie widać źródła wycieku; manual zaczyna od czyszczenia, papieru i proszku (s. 6-36–6-37).' },
  { name: 'Miska, sorbent i rękawice olejoodporne', search: 'oil drain pan absorbent pads nitrile gloves', note: 'Gorący olej parzy, a rozlany na wydech grozi pożarem. Pracuj na zimnym silniku i miej czym zebrać wyciek.' },
  { name: 'Gaśnica samochodowa', search: 'car fire extinguisher ABC 1kg', note: 'Olej pod ciśnieniem na gorącym kolektorze to scenariusz pożarowy. Gaśnica w aucie to element tej naprawy, nie dodatek.' },
];

export const OLEJ_VALUES: GuideValue[] = [
  { label: 'Złączki przewodów przy chłodnicy', value: '24 N·m (18 lb·ft) — 5.0/5.7, 7.4 i diesel', source: 'GM 1999 tom 2, s. 6-699' },
  { label: 'Śruba klipsa przewodów / obejma wspornika', value: 'klips 6 N·m (53 lb·in); obejma 9 N·m (80 lb·in)', source: 'GM 1999 tom 2, s. 6-699' },
  { label: 'Śruby adaptera filtra 5.0/5.7', value: '25 N·m (18 lb·ft), nowy o-ring i uszczelka', source: 'GM 1999 tom 2, s. 6-199' },
  { label: 'Śruby zaworu obejścia filtra 5.0/5.7', value: '25 N·m (18 lb·ft), nowa uszczelka', source: 'GM 1999 tom 2, s. 6-84' },
  { label: 'Porty chłodnicy 7.4 w bloku', value: 'korki bez chłodnicy 30 N·m; złączki węży z chłodnicą 23 N·m, uszczelniacz na gwint', source: 'GM 1999 tom 2, s. 6-617' },
  { label: 'Złączki przewodów 6.5 w bloku', value: '57 N·m (43 lb·ft) — nie mylić z 24 N·m przy chłodnicy', source: 'GM 1999 tom 2, s. 6-397' },
  { label: 'Ciśnienie oleju min. 5.7 (ciepły silnik)', value: '42 kPa przy 1000 obr/min; 125 kPa przy 2000; 166 kPa przy 4000', source: 'GM 1999 tom 2, s. 6-23 i 6-36' },
  { label: 'Pojemność oleju z filtrem', value: '5.0/5.7: 4,8 l; 6.5: 7,6 l; 7.4: 6,5 l — wartości przybliżone, poziom na bagnecie', source: 'GM 1999 tom 1, s. 0-43' },
  { label: 'Szybkozłącze — montaż', value: 'nowy klips, kliknięcie, mocne pociągnięcie, żółty pasek ukryty w złączce, kapturek bez luzu', source: 'GM 1999 tom 2, s. 6-695–6-698' },
  { label: 'Przepływ przez chłodnicę oleju', value: 'sprawdzić przed podłączeniem; ograniczenie przepływu = wymiana chłodnicy', source: 'GM 1999 tom 2, s. 6-696' },
  { label: 'Numery przykładowe 96–00', value: 'dolny przewód Sunsong 5801010 / Dorman 625-123; złączki Dorman 800-705 (96–00) i 800-701 (88–95)', source: 'katalogi wtórne otwarte 22.12.2026' },
  { label: 'Gwinty konwersji AN', value: 'NIEPEWNE: forum podaje 3/8 NPT przy adapterze i M20x1.5 z o-ringiem przy chłodnicy, rozmiar -6 albo -8 — zmierz na aucie', source: 'forum gmt400.com, sesja 22.12.2026' },
];

const GM2 = 'Manual serwisowy GM 1999 C/K Truck, tom 2';
const FORUM_LINES = 'Forum gmt400.com, wątek o przewodach chłodnicy oleju (zagnioty, PTFE, odcinek elastyczny, jakość zamienników): https://www.gmt400.com/threads/oil-cooler-lines.60859/';
const FORUM_OIL = 'Forum gmt400.com, wątek o przewodach AN i restryktorze 7.4 (recepta -6, M20x1.5, holowanie): https://www.gmt400.com/threads/oil-lines.44328/page-2';
const FORUM_DELETE = 'Forum gmt400.com, wątek o usuwaniu chłodnicy oleju (korki 3/8, holowanie, trwałość zamienników): https://www.gmt400.com/threads/delete-oil-cooler-lines.27927/page-2';
const FORUM_BAD = 'Forum gmt400.com, wątek o nagłej utracie ciśnienia oleju (pęknięty plastikowy klips złączki w trasie): https://www.gmt400.com/threads/bad-day.72181/';
const L = {
  chlodzenie: { href: '/poradniki/chlodzenie', label: 'Przewodnik: chłodzenie silnika' },
  skrzynia: { href: '/poradniki/skrzynia-4l60e', label: 'Przewodnik: skrzynia 4L60-E' },
  uszczelki: { href: '/poradniki/uszczelki-kolektora', label: 'Przewodnik: uszczelki kolektora' },
  zamiennosc: { href: '/poradniki/zamiennosc', label: 'Przewodnik: zamienność części' },
  gdzieKupic: { href: '/poradniki/gdzie-kupic', label: 'Przewodnik: gdzie kupić części' },
  diagnoza: { href: '/diagnoza', label: 'Diagnoza objawów' },
  usterki: { href: '/usterki', label: 'Baza usterek' },
  momenty: { href: '/momenty-dokrecania', label: 'Momenty dokręcania' },
  pojemnosci: { href: '/pojemnosci', label: 'Pojemności i płyny' },
  holowanie: { href: '/holowanie', label: 'Holowanie przyczepy' },
  diyOlej: { href: '/diy/wymiana-oleju-silnikowego', label: 'DIY: wymiana oleju silnikowego' },
  silnik57: { href: '/silniki/5-7-vortec-l31', label: 'Silnik 5.7 Vortec L31' },
  silnik74: { href: '/silniki/7-4-vortec-l29', label: 'Silnik 7.4 Vortec L29' },
  silnik65: { href: '/silniki/6-5-turbodiesel-l56-l65', label: 'Silnik 6.5 turbodiesel' },
};

export const OLEJ_START = 'E0';

export const OLEJ_NODES: Record<string, GuideNode> = {
  E0: {
    id: 'E0', kind: 'start',
    title: 'Przewody chłodnicy oleju — co się dzieje?',
    short: 'Plama pod przodem, ubywa oleju, cieknie na zagniocie, albo ciśnienie zniknęło w trasie. Najpierw bezpieczeństwo.',
    graphic: 'obieg',
    sections: [
      {
        heading: 'STOP: kiedy nie jechać dalej',
        bullets: [
          'Wskaźnik ciśnienia oleju na zerze, kontrolka CHECK GAUGES, dym spod maski albo ślad oleju za autem: silnik gaś od razu, zjedź bezpiecznie i nie odpalaj ponownie. Sekundy pracy bez ciśnienia przy wysokich obrotach potrafią zniszczyć panewki.',
          'Olej pod ciśnieniem na gorącym kolektorze wydechowym grozi pożarem. Jeśli widać dym lub płomień, nie otwieraj maski na oścież i użyj gaśnicy albo dzwoń po straż.',
          'Wilgotny zagniot to nie „poczeka do przeglądu”: pęknięty wąż albo klips opróżnia silnik z oleju w czasie jazdy, a nie na postoju.',
        ],
      },
      {
        heading: 'Jak działa układ w jednym zdaniu',
        body: [
          'Pompa tłoczy olej przez adapter filtra i przewody do chłodnicy oleju wbudowanej w chłodnicę cieczy albo stojącej osobno przed nią, a potem olej wraca do filtra i galerii silnika. Zawory obejścia chronią układ przy zimnym, gęstym oleju i zapchanym filtrze, ale nie chronią przed rozerwanym przewodem — to jest wyciek na zewnątrz, poza silnikiem.',
          'Wybierz objaw. Drzewko prowadzi od lokalizacji wycieku przez decyzję fabryczne przewody / AN-PTFE / delete do kontroli ciśnienia po naprawie.',
        ],
      },
    ],
    links: [L.diagnoza, L.chlodzenie, L.silnik57, L.usterki],
    answers: [
      { label: 'Plama oleju / ubywa oleju powoli', next: 'A1' },
      { label: 'Nagła utrata ciśnienia w trasie', next: 'A2' },
      { label: 'Cieknie na zagniocie guma–metal', next: 'A3' },
      { label: 'Cieknie przy szybkozłączu / adapterze filtra', next: 'A4' },
      { label: 'Decyzja: oryginał, AN/PTFE czy delete?', next: 'A5' },
      { label: 'Po naprawie: ciśnienie i kontrola', next: 'A6' },
    ],
    sources: [`${GM2}, s. 6-693 (układ chłodnicy), 6-35–6-36 (ciśnienie oleju)`, FORUM_BAD],
  },
  A1: {
    id: 'A1', kind: 'question',
    title: 'Plama pod przodem i ubywa oleju',
    short: 'Najpierw potwierdź, że to olej silnikowy i że źródłem są przewody, a nie adapter, filtr albo miska.',
    graphic: 'obieg',
    sections: [
      {
        heading: 'Nie zgaduj źródła po plamie',
        body: [
          'Olej z przewodów chłodnicy ląduje zwykle z przodu, po stronie kierowcy i na osłonie pod silnikiem, ale pęd powietrza rozmazuje go po całym spodzie. Ten sam obraz daje cieknący adapter filtra, uszczelka miski, czujnik ciśnienia i uszczelniacz wału.',
          'Manual zaczyna diagnostykę wycieku od czystego silnika, jazdy do temperatury roboczej, papieru pod autem i 15 minut oczekiwania, a przy trudnych przypadkach od proszku na podejrzanej powierzchni (s. 6-36–6-37).',
        ],
        bullets: [
          'Sprawdź poziom na bagnecie na równym podłożu po 2–3 minutach od zgaszenia — tak każe manual przy diagnostyce ciśnienia (s. 6-35).',
          'Rozróżnij płyny: olej silnikowy jest ciemny i śliski, ATF zwykle czerwonawy, płyn wspomagania też potrafi cieknąć z przodu.',
          'Dolewanie oleju bez znalezienia źródła to tylko kupowanie czasu; wilgotny zagniot wymienia się, nie obserwuje miesiącami.',
        ],
      },
    ],
    links: [L.diagnoza, L.diyOlej, L.pojemnosci, L.usterki],
    answers: [
      { label: 'Lokalizacja wycieku krok po kroku', next: 'T2' },
      { label: 'Mapa układu i warianty silników', next: 'T1' },
      { label: 'To jednak zagniot przewodu', next: 'A3' },
      { label: 'To jednak szybkozłącze / adapter', next: 'A4' },
    ],
    sources: [`${GM2}, s. 6-35–6-37 (poziom, ciśnienie, diagnostyka wycieku)`, FORUM_LINES],
  },
  A2: {
    id: 'A2', kind: 'question',
    title: 'Nagła utrata ciśnienia oleju w trasie',
    short: 'Zero na wskaźniku, dym, ślad oleju: gaś silnik, nie odpalaj, diagnozuj na postoju albo laweta.',
    graphic: 'szybkozlacze',
    sections: [
      {
        heading: 'Pierwsze minuty decydują o silniku',
        steps: [
          'Zgaś silnik natychmiast, wrzuć luz i zjedź w bezpieczne miejsce. Nie „dojeżdżaj do zjazdu” na zerowym ciśnieniu.',
          'Jeśli spod maski idzie dym, nie otwieraj jej gwałtownie; gaśnica albo straż pożarna mają pierwszeństwo przed diagnozą.',
          'Po ostygnięciu sprawdź bagnet i spód auta: pusty bagnet plus olej na osłonie i nadwoziu oznacza wyciek ciśnieniowy, najczęściej przewód, klips złączki, filtr albo adapter.',
          'Nie dolewaj oleju i nie odpalaj „żeby zobaczyć”, dopóki nie znajdziesz i nie usuniesz przyczyny. Każde odpalenie bez ciśnienia dokłada zużycia panewkom.',
        ],
        body: [
          'Właściciel opisał dokładnie ten scenariusz: kilka tysięcy obrotów pod górę, zero ciśnienia, chmura dymu i ślad oleju, a przyczyną był pęknięty plastikowy element złączki przewodu założonej kilka miesięcy wcześniej. Szybka reakcja dała silnikowi szansę, ale pewności nie ma do kontroli oleju, filtra i ciśnienia manometrem.',
        ],
      },
    ],
    links: [L.diagnoza, L.usterki, L.silnik57],
    answers: [
      { label: 'Bezpieczeństwo i kiedy laweta', next: 'T8' },
      { label: 'Klips / szybkozłącze wyskoczyło', next: 'T4' },
      { label: 'Wąż pękł na zagniocie', next: 'T3' },
      { label: 'Auto unieruchomione — plan naprawy', next: 'R7' },
    ],
    sources: [FORUM_BAD, `${GM2}, s. 6-35–6-36 (ciśnienie oleju)`],
  },
  A3: {
    id: 'A3', kind: 'question',
    title: 'Cieknie na zagniocie guma–metal',
    short: 'Klasyczna usterka GMT400: guma pod tuleją zagniataną starzeje się i pełznie, aż puści.',
    graphic: 'zagniot',
    sections: [
      {
        heading: 'Dlaczego zagniot cieknie',
        body: [
          'Fabryczny przewód łączy stalową rurkę z gumowym wężem tuleją zagniataną. Guma po latach ciepła, ciśnienia i oleju traci sprężystość i pełznie spod zagniotu, więc połączenie najpierw się poci, potem kapie, a na końcu potrafi rozerwać wąż w trasie. Właściciele opisują to jako regułę, nie wyjątek, a tanie zamienniki potrafią cieknąć szybciej niż oryginał.',
          'Opaska ślimakowa na zagniot, taśma i uszczelniacz to nie naprawa przewodu ciśnieniowego. Jedyna uczciwa opcja to wymiana przewodu albo przebudowa na AN/PTFE.',
        ],
        bullets: [
          'Wymieniaj oba przewody parą: drugi ma ten sam wiek, temperaturę i przebieg.',
          'Odcinek elastyczny musi zostać w każdej wersji: silnik pracuje na poduszkach, chłodnica jest sztywna, sztywna rurka pęknie na złączkach.',
          'Przy okazji wymień klipsy szybkozłączy i uszczelnienie adaptera filtra — to te same miejsca, które ciekną następne.',
        ],
      },
    ],
    links: [L.zamiennosc, L.gdzieKupic, L.chlodzenie],
    answers: [
      { label: 'Dlaczego gumowy zagniot pada', next: 'T3' },
      { label: 'Wymiana na przewody fabryczne', next: 'T5' },
      { label: 'Przebudowa AN / PTFE', next: 'T6' },
      { label: 'Rozważam delete chłodnicy', next: 'T7' },
    ],
    sources: [FORUM_LINES, FORUM_DELETE, `${GM2}, s. 6-693–6-699`],
  },
  A4: {
    id: 'A4', kind: 'question',
    title: 'Cieknie przy szybkozłączu albo adapterze filtra',
    short: 'Klips, o-ring, gwint złączki albo uszczelka adaptera — każde z tych miejsc naprawia się inaczej.',
    graphic: 'szybkozlacze',
    sections: [
      {
        heading: 'Rozdziel cztery możliwe źródła',
        bullets: [
          'Mokro dokładnie na złączce przewodu: klips, o-ring albo niedociśnięta końcówka rurki. Żółty pasek ma być ukryty w złączce, a przewód ma trzymać mocne pociągnięcie (manual, s. 6-697–6-698).',
          'Mokro na gwincie złączki w adapterze lub chłodnicy: uszczelnienie gwintu, pęknięty korpus albo przekręcona złączka. Moment przy chłodnicy to 24 N·m, nie „ile fabryka dała” (s. 6-699).',
          'Mokro spod aluminiowego bloku adaptera: uszczelka i o-ring adaptera do wymiany, śruby 25 N·m w 5.0/5.7 (s. 6-199).',
          'Mokro na filtrze: uszczelka filtra, podwójna uszczelka po wymianie albo filtr niedokręcony. Sprawdź to przed demontażem przewodów.',
        ],
      },
    ],
    links: [L.diyOlej, L.momenty, L.diagnoza],
    answers: [
      { label: 'Szybkozłącze i klips krok po kroku', next: 'T4' },
      { label: 'Lokalizacja wycieku po umyciu', next: 'T2' },
      { label: 'Adapter filtra uszczelniony — finał', next: 'R5' },
      { label: 'Tylko klips wymieniony — finał z zastrzeżeniem', next: 'R4' },
    ],
    sources: [`${GM2}, s. 6-693–6-699, 6-83–6-84, 6-199`, FORUM_BAD],
  },
  A5: {
    id: 'A5', kind: 'question',
    title: 'Oryginał, AN/PTFE czy delete?',
    short: 'Decyzja zależy od holowania, klimatu, silnika i jakości części, a nie od samej ceny przewodu.',
    graphic: 'warianty',
    sections: [
      {
        heading: 'Trzy drogi w skrócie',
        bullets: [
          'Przewody fabryczne GM/ACDelco albo stalowe Sunsong: najprostszy montaż, fabryczna trasa i szybkozłącza. Słaby punkt zostaje: gumowy zagniot i plastikowy klips, więc jakość producenta ma znaczenie.',
          'AN/PTFE: wkładka PTFE nie pełznie pod zagniotem, złączki gwintowane zamiast klipsów. Wymaga poprawnych gwintów, odcinka elastycznego, mocowania i kontroli po montażu.',
          'Delete: usuwa przewody i chłodnicę, ale podnosi temperaturę oleju pod obciążeniem. Przy holowaniu, upale, ciężkiej pracy i dieslu 6.5 to zła wymiana; bez wskaźnika temperatury oleju to decyzja w ciemno.',
        ],
      },
    ],
    links: [L.holowanie, L.gdzieKupic, L.zamiennosc, L.silnik74, L.silnik65],
    answers: [
      { label: 'Jakość zamienników: co kupować', next: 'T12' },
      { label: 'Projekt AN / PTFE bez błędów', next: 'T6' },
      { label: 'Delete: kiedy tak, kiedy absolutnie nie', next: 'T7' },
      { label: 'Dobór części per silnik i rocznik', next: 'T11' },
    ],
    sources: [FORUM_LINES, FORUM_OIL, FORUM_DELETE],
  },
  A6: {
    id: 'A6', kind: 'question',
    title: 'Po naprawie: ciśnienie, poziom, kontrola',
    short: 'Naprawa kończy się manometrem i suchym spodem po jeździe próbnej, nie dokręceniem ostatniej złączki.',
    graphic: 'obieg',
    sections: [
      {
        heading: 'Kontrola obowiązkowa',
        steps: [
          'Uzupełnij olej do poziomu na bagnecie, wymień filtr, jeśli manual albo awaria tego wymagały, i odpal silnik na postoju, obserwując złączki.',
          'Sprawdź ciśnienie manometrem na ciepłym silniku i porównaj z minimami manuala dla swojego silnika; sam wskaźnik na desce to za mało po awarii.',
          'Jazda próbna do pełnej temperatury, potem papier pod autem i oględziny zagniotów, klipsów, adaptera i chłodnicy.',
          'Przez pierwszy tydzień kontroluj bagnet i miejsce postoju. Mały wyciek po naprawie to nie „docieranie uszczelek”, tylko niedokończona naprawa.',
        ],
      },
    ],
    links: [L.pojemnosci, L.momenty, L.diyOlej, L.diagnoza],
    answers: [
      { label: 'Pomiar ciśnienia krok po kroku', next: 'T9' },
      { label: 'Kontrola zaliczona — finał', next: 'R10' },
      { label: 'Nadal cieknie — lokalizacja od nowa', next: 'T2' },
    ],
    sources: [`${GM2}, s. 6-35–6-37, 6-699 (kontrola wycieków po montażu)`],
  },
  T1: {
    id: 'T1', kind: 'check',
    title: 'Mapa układu i warianty silników',
    short: 'Adapter filtra w small blocku, porty w bloku 7.4, zawór obejścia 6.5 i dwie wersje chłodnicy.',
    graphic: 'obieg',
    level: 'każdy',
    sections: [
      {
        heading: 'Wspólny schemat',
        body: [
          'Manual 1999 mówi wprost: opcjonalna chłodnica oleju jest integralną częścią chłodnicy cieczy albo osobnym zespołem przed chłodnicą, a przewody i węże są wymienne (tom 2, s. 6-693). Procedura wymiany obejmuje silniki 5.0, 5.7, 7.4 i 6.5 diesel; dla innych roczników i 4.3 potwierdź trasę oraz złączki na aucie.',
        ],
      },
      {
        heading: 'Różnice, które zmieniają naprawę',
        bullets: [
          '5.0/5.7: przewody idą do aluminiowego adaptera filtra; adapter zdejmuje się po odłączeniu przewodów, a jego uszczelkę i o-ring wymienia się na nowe (s. 6-84, 6-114, 6-199).',
          '7.4: filtr wkręca się w blok, a porty chłodnicy są w bloku; bez chłodnicy fabryka zakłada korki 30 N·m, ze złączkami węży 23 N·m (s. 6-554, 6-617). Właściciele ostrzegają, że jedna złączka 7.4 ma restryktor tworzący różnicę ciśnień — zwykła złączka bez niego może nie wymusić przepływu przez chłodnicę.',
          '6.5 diesel: olej płynie z pompy do chłodnicy przy chłodnicy cieczy, a zawór obejścia chroni ją przed wysokim ciśnieniem zimnego oleju; zawór siedzi za filtrem lub adapterem (s. 6-430–6-431). Złączki w bloku dokręca się 57 N·m (s. 6-397).',
          'Smarowanie 5.0/5.7: pompa zębatą napędzana przez rozdzielacz smaruje łożyska wału i wałka oraz popychacze; olej wraca z głowic do miski (s. 6-221–6-222). Przewód chłodnicy jest więc częścią obiegu ciśnieniowego, nie dodatkiem.',
        ],
      },
    ],
    links: [L.silnik57, L.silnik74, L.silnik65, L.chlodzenie],
    answers: [
      { label: 'Lokalizacja wycieku', next: 'T2' },
      { label: 'Dobór części per silnik', next: 'T11' },
      { label: 'Decyzja o wariancie naprawy', next: 'A5' },
    ],
    sources: [`${GM2}, s. 6-693, 6-83–6-84, 6-221–6-222, 6-397, 6-430–6-431, 6-554, 6-617`, FORUM_OIL],
  },
  T2: {
    id: 'T2', kind: 'check',
    title: 'Lokalizacja wycieku krok po kroku',
    short: 'Umyj, przejedź, papier i 15 minut: metoda manuala zamiast zgadywania po brudnym spodzie.',
    graphic: 'zagniot',
    level: 'każdy',
    sections: [
      {
        heading: 'Metoda z manuala, własnymi słowami',
        steps: [
          'Rozgrzej silnik do temperatury roboczej, zaparkuj na równym, podłóż duży papier lub czystą powierzchnię i poczekaj 15 minut. Oceń rodzaj płynu i przybliżone miejsce kapania.',
          'Jeśli źródła nie widać, umyj cały silnik i okolice, przejedź kilka kilometrów przy różnych prędkościach i powtórz test z papierem.',
          'Oglądaj lusterkiem powierzchnie uszczelnień, złączki i pęknięte elementy: zagnioty, klipsy, adapter, filtr, czujnik ciśnienia, miskę.',
          'Przy uporczywym przypadku manual dopuszcza proszek na podejrzanej powierzchni; przebarwienie pokazuje drogę oleju. Barwnik UV działa podobnie, ale wymaga lampy i czystego startu.',
        ],
        body: [
          'Zasada manuala jest prosta: napraw przyczynę wycieku, nie tylko jego ślad. Dokręcenie złączki na pękniętym klipsie albo opaska na zagniot nie spełniają tej zasady.',
        ],
      },
    ],
    links: [L.diagnoza, L.usterki, L.diyOlej],
    answers: [
      { label: 'Źródło to zagniot', next: 'T3' },
      { label: 'Źródło to szybkozłącze', next: 'T4' },
      { label: 'Źródło to adapter filtra', next: 'R5' },
      { label: 'To nie przewody — inna przyczyna', next: 'R8' },
    ],
    sources: [`${GM2}, s. 6-36–6-37 (diagnostyka wycieku oleju)`],
  },
  T3: {
    id: 'T3', kind: 'check',
    title: 'Dlaczego gumowy zagniot pada',
    short: 'Pełzanie gumy pod tuleją, ciepło i ciśnienie; odcinek elastyczny musi zostać w każdej wersji.',
    graphic: 'zagniot',
    level: 'każdy',
    sections: [
      {
        heading: 'Mechanizm awarii',
        body: [
          'Właściciele tłumaczą to wprost: problemem nie jest sam wąż, tylko gumowy wąż, który pod zagniotem pełznie i traci docisk. Wkładka PTFE tego pełzania nie ma, dlatego przewody AN/PTFE uchodzą za trwalszą przebudowę. Do tego dochodzą lata temperatury oleju, ciśnienia i drgań silnika.',
          'Sztywna rurka od adaptera do chłodnicy wygląda na „ostateczne rozwiązanie”, ale silnik kołysze się na poduszkach, a chłodnica stoi sztywno. Bez odcinka elastycznego ruch przenosi się na złączki i gięcia, aż coś pęknie — zwykle w najgorszym momencie.',
        ],
        bullets: [
          'Wilgotna tuleja zagniotu = przewód do wymiany, nie do obserwacji.',
          'Pęcherze, przetarcia i miękka, spuchnięta guma dyskwalifikują przewód od razu.',
          'Tanie zamienniki z aluminiową rurką właściciele opisują jako gorsze od stalowych GM/ACDelco; materiał rurki sprawdzaj przed zakupem.',
        ],
      },
    ],
    links: [L.zamiennosc, L.gdzieKupic],
    answers: [
      { label: 'Wymiana na fabryczne przewody', next: 'T5' },
      { label: 'Przebudowa AN / PTFE', next: 'T6' },
      { label: 'Jakość zamienników', next: 'T12' },
    ],
    sources: [FORUM_LINES, FORUM_DELETE],
  },
  T4: {
    id: 'T4', kind: 'check',
    title: 'Szybkozłącze i klips krok po kroku',
    short: 'Nowy klips, kliknięcie, żółty pasek schowany, mocne pociągnięcie i kapturek bez luzu.',
    graphic: 'szybkozlacze',
    level: 'z narzędziami',
    sections: [
      {
        heading: 'Demontaż według manuala',
        steps: [
          'Zaciągnij hamulec postojowy i pracuj na zimnym silniku; przygotuj miskę, bo w przewodach i chłodnicy stoi olej.',
          'Zsuń plastikowy kapturek wzdłuż rurki, haczykiem zwolnij koniec pierścienia zabezpieczającego i obróć pierścień tak, aby wyjąć go całkowicie.',
          'Wyrzuć stary pierścień. Wysuń rurkę ze złączki i zabezpiecz otwory przed brudem.',
        ],
      },
      {
        heading: 'Montaż, który nie wypuści przewodu',
        steps: [
          'Załóż nowy pierścień tak, aby wszedł we wszystkie trzy gniazda złączki i poruszał się swobodnie; manual ostrzega, że źle założony klips pozwala przewodowi się rozłączyć i uszkodzić silnik (s. 6-695).',
          'Przewód ma mieć sprawny plastikowy kapturek na końcówce; bez niego albo z uszkodzonym załóż nowy przed montażem.',
          'Wciśnij końcówkę do kliknięcia, nie używając kapturka jako narzędzia. Pociągnij mocno wstecz — przewód ma trzymać.',
          'Nasun kapturek do oporu, bez luzu między kapturkiem a złączką. Żółty pasek identyfikacyjny ma zniknąć wewnątrz złączki; widoczny pasek oznacza niedociśnięcie.',
          'Jeśli kapturka nie da się dosunąć, zdejmij pierścień, sprawdź czy pierścień i końcówka nie są pogięte i wymień uszkodzony element zamiast dociskać siłą.',
        ],
      },
    ],
    partIds: ['zlaczka-qd', 'klipsy-oringi'],
    toolNames: ['Haczyk / pick do klipsów', 'Miska, sorbent i rękawice olejoodporne'],
    links: [L.momenty, L.diagnoza],
    answers: [
      { label: 'Klips i złączka wymienione — finał', next: 'R4' },
      { label: 'Przy okazji wymieniam przewody', next: 'T5' },
      { label: 'Rezygnuję z klipsów: AN / PTFE', next: 'T6' },
    ],
    sources: [`${GM2}, s. 6-693–6-698`, FORUM_BAD],
  },
  T5: {
    id: 'T5', kind: 'check',
    title: 'Wymiana na przewody fabryczne',
    short: 'Para przewodów, nowe klipsy, filtr, przepływ chłodnicy i momenty 24/6/9 N·m.',
    graphic: 'obieg',
    level: 'z narzędziami',
    sections: [
      {
        heading: 'Przygotowanie',
        bullets: [
          'Kup parę przewodów pod silnik, rocznik i chłodnicę, nowe klipsy i o-ringi, filtr, olej oraz uszczelnienie adaptera, jeśli adapter będzie ruszany.',
          'Pracuj na zimnym silniku, z miską pod adapterem i chłodnicą. W przewodach i sekcji olejowej zostaje olej, który wyleci przy rozłączaniu.',
          'Zrób zdjęcia trasy i mocowań przed demontażem; przewód ułożony o centymetr inaczej potrafi ocierać o ramę, pasek albo kolektor.',
        ],
      },
      {
        heading: 'Montaż i wartości z manuala',
        steps: [
          'Odłącz przewody od złączek chłodnicy i adaptera lub bloku, zdejmij obejmy wsporników i wyrzuć filtr oleju, jak każe procedura (s. 6-694–6-695).',
          'Wyczyść elementy i przepłucz wstecznie chłodnicę oraz przewody czystym rozpuszczalnikiem i sprężonym powietrzem, potem przepłucz olejem tego samego typu; obejrzyj złączki i przewody pod kątem uszkodzeń (s. 6-695).',
          'Przed podłączeniem sprawdź przepływ oleju przez chłodnicę. Ograniczenie przepływu oznacza wymianę chłodnicy, nie podłączanie nowych przewodów do zapchanej sekcji (s. 6-696).',
          'Załóż nowe klipsy, wciśnij przewody do kliknięcia, sprawdź pociągnięciem, żółtym paskiem i kapturkami.',
          'Dokręć złączki przy chłodnicy 24 N·m, śrubę klipsa 6 N·m, a obejmę wspornika 9 N·m (s. 6-699). Uzupełnij olej, załóż nowy filtr, odpal i sprawdź wycieki.',
        ],
      },
    ],
    partIds: ['przewod-dolny', 'przewod-gorny', 'klipsy-oringi', 'filtr-olej'],
    toolNames: ['Klucz dynamometryczny', 'Haczyk / pick do klipsów', 'Miska, sorbent i rękawice olejoodporne'],
    links: [L.momenty, L.pojemnosci, L.gdzieKupic, L.diyOlej],
    answers: [
      { label: 'Przewody fabryczne wymienione — finał', next: 'R1' },
      { label: 'Chłodnica ma ograniczony przepływ', next: 'T10' },
      { label: 'Kontrola ciśnienia po naprawie', next: 'T9' },
    ],
    sources: [`${GM2}, s. 6-693–6-699`, FORUM_LINES],
  },
  T6: {
    id: 'T6', kind: 'check',
    title: 'Przebudowa AN / PTFE bez błędów',
    short: 'Elastyczny wąż PTFE, gwintowane złączki zamiast klipsów i zmierzone gwinty zamiast recept z forum.',
    graphic: 'warianty',
    level: 'warsztat',
    sections: [
      {
        heading: 'Zasady projektu',
        bullets: [
          'Zostaw odcinek elastyczny na całej trasie albo w jej części: silnik pracuje, chłodnica nie. Wąż PTFE w oplocie spełnia ten warunek i nie pełznie pod zagniotem jak guma.',
          'Złączki AN/JIC mają kielich 37°. Mieszanie ich z kielichami 45° od przewodów hamulcowych daje nieszczelność, która wygląda jak dokręcona.',
          'Prowadź przewody fabryczną trasą, z dala od kolektora, paska i ostrych krawędzi, i zamocuj obejmą wspornika. Luźny wąż przetrze się o ramę.',
          'Warsztat hydrauliczny może zakuc nowe elastyczne odcinki na stalowych końcówkach albo wykonać komplet; to często pewniejsze niż pierwsze samodzielne zakuwanie PTFE.',
        ],
      },
      {
        heading: 'Gwinty i rozmiary: NIEPEWNE, mierz na aucie',
        body: [
          'Recepty właścicieli nie są zgodne: jedna podaje węże -6 o długościach ok. 40 i 50 cali, złączki -6 do 3/8 cala NPT przy adapterze i M20x1.5 do -6 przy chłodnicy; inni budują -8, tną końcówki szybkozłączy i kielichują rurkę na 37°, a jeszcze inni podają 1/4 cala przy adapterze. Traktuj to jako punkt startu do pomiaru, nie listę zakupów.',
          'Najtrudniejsza jest strona chłodnicy: fabryczne uszczelnienie ma o-ring na czole złączki M20x1.5 według relacji właścicieli. Złączka, która tylko wkręca się w gwint, ale nie uszczelnia czoła, będzie cieknąć. Po stronie 7.4 pamiętaj o restryktorze w jednej złączce bloku — bez różnicy ciśnień olej może omijać chłodnicę.',
        ],
      },
    ],
    partIds: ['waz-ptfe-an', 'zlaczki-an', 'uszczelka-adaptera'],
    toolNames: ['Klucze AN aluminiowe', 'Przyrząd do kielichowania 37°', 'Klucz dynamometryczny'],
    links: [L.zamiennosc, L.gdzieKupic, L.momenty],
    answers: [
      { label: 'AN / PTFE wykonane — finał', next: 'R2' },
      { label: 'Dobór części i gwintów', next: 'T11' },
      { label: 'Kontrola ciśnienia po naprawie', next: 'T9' },
    ],
    sources: [FORUM_LINES, FORUM_OIL, FORUM_BAD, `${GM2}, s. 6-693–6-699`],
  },
  T7: {
    id: 'T7', kind: 'check',
    title: 'Delete chłodnicy: kiedy tak, kiedy nie',
    short: 'Usunięcie chłodnicy usuwa wycieki, ale podnosi temperaturę oleju. Holowanie i upał rozstrzygają.',
    graphic: 'warianty',
    level: 'warsztat',
    sections: [
      {
        heading: 'Kiedy delete jest złą decyzją',
        bullets: [
          'Holujesz przyczepę, wozisz ciężkie ładunki albo auto pracuje jako ciężarówka: właściciele i warsztaty zostawiają chłodnicę właśnie przy holowaniu. Gorący olej traci lepkość, ciśnienie spada, a zużycie panewek rośnie.',
          'Jeździsz w upale, w górach albo z klimatyzacją pod obciążeniem: chłodnica oleju oddaje ciepło, którego po delete nie odda nic.',
          'Silnik 6.5 diesel: chłodnica jest częścią projektu smarowania z zaworem obejścia (manual, s. 6-430–6-431). Nie zaślepiaj jej jak w small blocku bez projektu całego układu.',
          'Nie masz wskaźnika temperatury oleju: nie wiesz, czy delete jest bezpieczny w twoim aucie, tylko zgadujesz na podstawie cudzych relacji.',
        ],
      },
      {
        heading: 'Kiedy właściciele to robią i z czym',
        body: [
          'Delete wybierają zwykle właściciele aut jeżdżących lekko, bez holowania, zmęczeni cieknącymi zamiennikami. W small blocku zaślepiają porty adaptera korkami rurowymi 3/8 cala według relacji forum; 7.4 ma fabryczne korki bloku bez chłodnicy dokręcane 30 N·m (manual, s. 6-617), co pokazuje, że wersje bez chłodnicy istniały, ale nie dowodzi, że każde auto z chłodnicą może ją stracić bez konsekwencji.',
          'Konsekwencje trzeba nazwać: wyższa temperatura oleju pod obciążeniem, wolniejsze nagrzewanie oleju zimą po stronie chłodnicy cieczy, utrata zapasu cieplnego przy holowaniu i konieczność monitorowania temperatury. Olej syntetyczny lepiej znosi ciepło, ale nie zastępuje chłodnicy i nie obniża temperatury.',
          'Jeśli delete ma zostać, załóż wskaźnik temperatury oleju, sprawdź ciśnienie manometrem na ciepłym silniku i zapisz decyzję tak, aby następny właściciel wiedział, że chłodnicy nie ma. Porty chłodnicy w chłodnicy cieczy zabezpiecz przed brudem, a przewody usuń albo zaślep tak, aby nie ocierały i nie kapały resztkami oleju.',
        ],
      },
    ],
    partIds: ['korki-delete', 'wskaznik-temp-oleju', 'filtr-olej'],
    toolNames: ['Manometr ciśnienia oleju', 'Klucz dynamometryczny'],
    links: [L.holowanie, L.silnik65, L.silnik74, L.pojemnosci],
    answers: [
      { label: 'Delete świadomie, z monitoringiem — finał', next: 'R3' },
      { label: 'Holuję / upał: zostawiam chłodnicę', next: 'R9' },
      { label: 'Zamiast delete: AN / PTFE', next: 'T6' },
    ],
    sources: [FORUM_DELETE, FORUM_OIL, FORUM_BAD, `${GM2}, s. 6-430–6-431, 6-617`],
  },
  T8: {
    id: 'T8', kind: 'check',
    title: 'Bezpieczeństwo: kiedy nie jeździć',
    short: 'Zero ciśnienia, strumień oleju, dym i gorący olej na wydechu oznaczają stop i lawetę.',
    graphic: 'szybkozlacze',
    level: 'każdy',
    sections: [
      {
        heading: 'Czerwone linie',
        bullets: [
          'Nie jedź z zerowym ciśnieniem oleju, nawet powoli i nawet blisko domu. Panewki bez filmu olejowego niszczą się w sekundy, a remont silnika kosztuje więcej niż laweta.',
          'Nie odpalaj silnika po awarii, dopóki przyczyna nie jest usunięta, olej uzupełniony, a filtr wymieniony. „Tylko sprawdzić” to kolejna porcja pracy bez smarowania.',
          'Olej na gorącym kolektorze i katalizatorze grozi pożarem. Dym spod maski traktuj jak pożar do udowodnienia, że nim nie jest.',
          'Nie pracuj pod autem tylko na podnośniku i nie rozłączaj przewodów na gorącym silniku: olej pod ciśnieniem i gorący olej parzą.',
          'Rozlany olej na drodze to zagrożenie dla innych; po awarii zabezpiecz miejsce i zgłoś dużą plamę odpowiednim służbom, jeśli jest na jezdni.',
        ],
      },
      {
        heading: 'Po awarii, przed pierwszym odpaleniem',
        steps: [
          'Znajdź przyczynę: klips, wąż, filtr, adapter albo złączka. Wymień uszkodzony element i jego parę, jeśli ma ten sam wiek.',
          'Spuszczony olej obejrzyj pod światło; metaliczny brokat albo opiłki oznaczają uszkodzenie panewek i diagnozę warsztatową, nie jazdę próbną.',
          'Załóż nowy filtr, uzupełnij olej i przy pierwszym odpaleniu obserwuj ciśnienie oraz złączki. Hałas popychaczy, który nie znika, albo niskie ciśnienie manometrem kończy próbę.',
        ],
      },
    ],
    toolNames: ['Gaśnica samochodowa', 'Manometr ciśnienia oleju', 'Miska, sorbent i rękawice olejoodporne'],
    links: [L.diagnoza, L.usterki, L.diyOlej],
    answers: [
      { label: 'Auto unieruchomione — plan naprawy', next: 'R7' },
      { label: 'Przyczyna to klips złączki', next: 'T4' },
      { label: 'Kontrola ciśnienia po naprawie', next: 'T9' },
    ],
    sources: [FORUM_BAD, `${GM2}, s. 6-35–6-36`],
  },
  T9: {
    id: 'T9', kind: 'check',
    title: 'Ciśnienie oleju po naprawie',
    short: 'Manometr w miejsce czujnika, ciepły silnik i minima manuala zamiast wiary we wskaźnik deski.',
    graphic: 'obieg',
    level: 'z narzędziami',
    sections: [
      {
        heading: 'Pomiar według manuala',
        steps: [
          'Na równym podłożu odczekaj 2–3 minuty po zgaszeniu i uzupełnij olej do FULL na bagnecie (manual, s. 6-35).',
          'Sprawdź rozcieńczenie oleju paliwem lub wodą, lepkość, zapchany filtr i zawór obejścia filtra, jeśli ciśnienie jest niskie.',
          'Wykręć czujnik ciśnienia albo korek galerii, wkręć manometr, rozgrzej silnik do temperatury roboczej i zmierz ciśnienie przy obrotach z tabeli.',
          'Dla 5.7 minima to 42 kPa przy 1000 obr/min, 125 kPa przy 2000 i 166 kPa przy 4000 (s. 6-36). Dla innych silników weź minima z ich rozdziału manuala, nie z tego węzła.',
          'Poniżej minimum manual każe szukać zużytej pompy, zaworu regulacji, smoka, luzów panewek, galerii i popychaczy. Nowe przewody nie naprawią zużytego silnika.',
        ],
      },
    ],
    values: [
      { label: 'Ciśnienie min. 5.7 przy 1000 obr/min', value: '42 kPa (6 psi)', source: 'GM 1999 tom 2, s. 6-36' },
      { label: 'Ciśnienie min. 5.7 przy 2000 obr/min', value: '125 kPa (18 psi)', source: 'GM 1999 tom 2, s. 6-36' },
      { label: 'Ciśnienie min. 5.7 przy 4000 obr/min', value: '166 kPa (24 psi)', source: 'GM 1999 tom 2, s. 6-36' },
    ],
    toolNames: ['Manometr ciśnienia oleju'],
    links: [L.momenty, L.pojemnosci, L.silnik57, L.diagnoza],
    answers: [
      { label: 'Ciśnienie i szczelność OK — finał', next: 'R10' },
      { label: 'Nadal cieknie — lokalizacja', next: 'T2' },
      { label: 'Ciśnienie za niskie — bezpieczeństwo', next: 'T8' },
    ],
    sources: [`${GM2}, s. 6-35–6-36, 6-23`],
  },
  T10: {
    id: 'T10', kind: 'check',
    title: 'Chłodnica oleju: przepływ i nieszczelność',
    short: 'Zapchana sekcja olejowa, olej w płynie albo płyn w oleju zmieniają zakres naprawy.',
    graphic: 'obieg',
    level: 'warsztat',
    sections: [
      {
        heading: 'Przepływ przed podłączeniem',
        body: [
          'Manual każe przed podłączeniem przewodów sprawdzić przepływ oleju przez chłodnicę; przy ograniczeniu przepływu wymienia się chłodnicę cieczy z wbudowaną sekcją, zamiast podłączać nowe przewody do zapchanego rdzenia (s. 6-696). Przy czyszczeniu dopuszcza wsteczne płukanie rozpuszczalnikiem i sprężonym powietrzem, a potem olejem tego samego typu (s. 6-695).',
          'Po awarii silnika, opiłkach w oleju albo długim postoju z otwartym układem sekcja olejowa może trzymać zanieczyszczenia, które wrócą do panewek. Wtedy płukanie albo wymiana chłodnicy jest częścią naprawy silnika, nie dodatkiem.',
        ],
        bullets: [
          'Olej w zbiorniczku płynu chłodzącego albo emulsja na bagnecie: podejrzewaj nieszczelność wewnętrzną sekcji olejowej, ale potwierdź diagnozą układu chłodzenia i uszczelek, zanim wymienisz chłodnicę.',
          'Osobna chłodnica przed chłodnicą cieczy: sprawdź rdzeń, mocowania i złączki; uderzenie kamienia potrafi cieknąć tylko pod ciśnieniem.',
          'Nie podłączaj przewodów oleju do sekcji ATF ani odwrotnie. Porty silnika i skrzyni są blisko siebie, a pomyłka miesza dwa układy.',
        ],
      },
    ],
    partIds: ['chlodnica', 'filtr-olej'],
    links: [L.chlodzenie, L.skrzynia, L.pojemnosci],
    answers: [
      { label: 'Chłodnica wymieniona / przepłukana — finał', next: 'R6' },
      { label: 'Wymiana przewodów fabrycznych', next: 'T5' },
      { label: 'Kontrola ciśnienia po naprawie', next: 'T9' },
    ],
    sources: [`${GM2}, s. 6-693, 6-695–6-696`],
  },
  T11: {
    id: 'T11', kind: 'check',
    title: 'Dobór części per silnik i rocznik',
    short: 'Pozycja górna/dolna, silnik, napęd, chłodnica i gwinty decydują; zdjęcie z ogłoszenia nie.',
    graphic: 'warianty',
    level: 'każdy',
    sections: [
      {
        heading: 'Co potwierdzić przed zakupem',
        bullets: [
          'Silnik i rocznik: procedura 1999 rozróżnia 5.0/5.7 z adapterem, 7.4 z portami w bloku i 6.5 diesel z zaworem obejścia. Przewody między tymi silnikami nie są zamienne z założenia.',
          'Pozycja: górny wlot i dolny wylot to osobne przewody o innej długości i gięciach. Katalog wtórny podaje dolny Sunsong 5801010 / Dorman 625-123 m.in. dla Tahoe/Yukon 1996–2000 i Suburban 1999, z zamiennikami OE 15112870 i 15996517.',
          'Złączki: Dorman 800-705 katalogi wtórne przypisują m.in. C/K i Tahoe 1996–2000, a 800-701 starszym C1500 1988–1995. Gwint, długość i pozycję porównaj ze starym elementem.',
          'Chłodnica: wbudowana sekcja olejowa czy osobna chłodnica, obecność sekcji ATF i miejsce portów. Zła chłodnica unieważnia dobór przewodów.',
          'AN/PTFE: zmierz gwinty adaptera i chłodnicy, średnicę rurki i długość trasy. Recepty forum -6/-8, 3/8 NPT i M20x1.5 są NIEPEWNE do czasu pomiaru na twoim aucie.',
        ],
      },
    ],
    partIds: ['przewod-dolny', 'przewod-gorny', 'zlaczka-qd', 'chlodnica'],
    links: [L.zamiennosc, L.gdzieKupic, L.silnik57, L.silnik74, L.silnik65],
    answers: [
      { label: 'Kupuję przewody fabryczne', next: 'T5' },
      { label: 'Buduję AN / PTFE', next: 'T6' },
      { label: 'Jakość zamienników', next: 'T12' },
    ],
    sources: ['Katalogi wtórne otwarte 22.12.2026: Sunsong 5801010, Dorman 625-123, 800-705, 800-701', FORUM_OIL, `${GM2}, s. 6-693–6-699`],
  },
  T12: {
    id: 'T12', kind: 'check',
    title: 'Jakość zamienników: co kupować',
    short: 'Stalowa rurka i markowy klips kontra aluminiowa rurka i plastik, który pęka w trasie.',
    graphic: 'zagniot',
    level: 'każdy',
    sections: [
      {
        heading: 'Doświadczenie właścicieli, bez uogólnień',
        body: [
          'Relacje forum są zgodne co do kierunku, choć nie co do każdej marki: przewody GM/ACDelco ze stalową rurką i stalowe Sunsong zbierają lepsze opinie niż tanie zamienniki z aluminiową rurką, a gumowe elementy niektórych zamienników ciekną po roku lub dwóch. Jednocześnie właścicielowi pękł plastikowy element złączki znanej marki zamienniczej po kilku miesiącach, więc sama marka nie zwalnia z kontroli klipsa i montażu.',
          'Cen tu nie podajemy, bo zmieniają się szybciej niż treść przewodnika. Porównuj materiał rurki, komplet klipsów i o-ringów, zgodność pozycji oraz możliwość zwrotu, a nie tylko kwotę na ogłoszeniu.',
        ],
        bullets: [
          'Kupuj parę przewodów i nowe klipsy; oszczędność na jednym przewodzie wraca jako drugi demontaż.',
          'Sprawdź, czy oferta zawiera kapturek i klips, czy tylko sam przewód.',
          'Po montażu zrób test pociągnięcia, kontrolę żółtego paska i jazdę próbną z oględzinami. Jakość części nie zastępuje montażu według manuala.',
        ],
      },
    ],
    partIds: ['przewod-dolny', 'przewod-gorny', 'zlaczka-qd', 'klipsy-oringi'],
    links: [L.gdzieKupic, L.zamiennosc],
    answers: [
      { label: 'Wymiana fabryczna krok po kroku', next: 'T5' },
      { label: 'AN / PTFE zamiast zamienników', next: 'T6' },
      { label: 'Dobór numerów per silnik', next: 'T11' },
    ],
    sources: [FORUM_LINES, FORUM_DELETE, FORUM_BAD, FORUM_OIL],
  },
  R1: {
    id: 'R1', kind: 'solution',
    title: 'Rozwiązanie: przewody fabryczne wymienione',
    short: 'Para stalowych przewodów, nowe klipsy, nowy filtr i suchy spód po jeździe próbnej.',
    graphic: 'obieg',
    sections: [
      {
        heading: 'Finał i kontrola',
        bullets: [
          'Złączki przy chłodnicy 24 N·m, klips przewodów 6 N·m, obejma wspornika 9 N·m (manual, s. 6-699).',
          'Każde szybkozłącze: kliknięcie, mocne pociągnięcie, żółty pasek ukryty, kapturek bez luzu.',
          'Poziom oleju na bagnecie, ciśnienie manometrem na ciepłym silniku i oględziny po jeździe próbnej.',
          'Przez pierwszy tydzień kontroluj bagnet i miejsce postoju; zagnioty oglądaj przy każdej wymianie oleju.',
        ],
      },
    ],
    partIds: ['przewod-dolny', 'przewod-gorny', 'klipsy-oringi', 'filtr-olej'],
    links: [L.momenty, L.pojemnosci, L.diyOlej],
    answers: [],
    sources: [`${GM2}, s. 6-693–6-699`, FORUM_LINES],
  },
  R2: {
    id: 'R2', kind: 'solution',
    title: 'Rozwiązanie: przewody AN / PTFE wykonane',
    short: 'Elastyczny wąż PTFE, gwintowane złączki, fabryczna trasa i kontrola ciśnienia.',
    graphic: 'warianty',
    sections: [
      {
        heading: 'Finał i kontrola',
        bullets: [
          'Odcinek elastyczny zachowany, przewody zamocowane obejmą i odsunięte od wydechu, paska oraz ostrych krawędzi.',
          'Złączki AN/JIC 37° dokręcone kluczami AN, bez mieszania kielichów 45°.',
          'Strona chłodnicy uszczelniona o-ringiem czołowym, a w 7.4 zachowany restryktor różnicy ciśnień.',
          'Ciśnienie manometrem, jazda próbna i ponowne oględziny złączek po kilku dniach; zapisz rozmiary i gwinty dla następnej naprawy.',
        ],
      },
    ],
    partIds: ['waz-ptfe-an', 'zlaczki-an', 'filtr-olej'],
    links: [L.zamiennosc, L.momenty, L.pojemnosci],
    answers: [],
    sources: [FORUM_LINES, FORUM_OIL, `${GM2}, s. 6-693–6-699`],
  },
  R3: {
    id: 'R3', kind: 'solution',
    title: 'Rozwiązanie: delete z monitoringiem temperatury',
    short: 'Tylko lekka eksploatacja bez holowania, korki zweryfikowane gwintem i wskaźnik temperatury oleju.',
    graphic: 'warianty',
    sections: [
      {
        heading: 'Warunki, które muszą zostać spełnione',
        bullets: [
          'Auto nie holuje, nie pracuje ciężko i nie jest dieslem 6.5 z fabrycznym układem chłodnicy.',
          'Porty zaślepione korkami o zweryfikowanym gwincie i uszczelnieniu; w 7.4 fabryczne korki bloku dokręca się 30 N·m (manual, s. 6-617).',
          'Wskaźnik temperatury oleju zamontowany, ciśnienie sprawdzone manometrem na ciepłym silniku.',
          'Decyzja zapisana w dokumentacji auta. Jeśli zmieni się użycie na holowanie, chłodnica wraca przed pierwszą przyczepą, nie po niej.',
        ],
      },
    ],
    partIds: ['korki-delete', 'wskaznik-temp-oleju', 'filtr-olej'],
    links: [L.holowanie, L.pojemnosci, L.diagnoza],
    answers: [],
    sources: [FORUM_DELETE, `${GM2}, s. 6-617, 6-430–6-431`],
  },
  R4: {
    id: 'R4', kind: 'solution',
    title: 'Rozwiązanie: klips / złączka wymienione',
    short: 'Nowy klips i o-ring, test pociągnięcia i żółty pasek — z kontrolą wieku przewodów.',
    graphic: 'szybkozlacze',
    sections: [
      {
        heading: 'Finał z zastrzeżeniem',
        body: [
          'Wymiana samego klipsa ma sens, gdy przewód i zagnioty są zdrowe, a przyczyną był uszkodzony pierścień albo niedociśnięta końcówka. Jeśli przewody mają kilkanaście lat i wilgotne zagnioty, nowy klips tylko odsuwa awarię węża.',
        ],
        bullets: [
          'Nowy klips we wszystkich trzech gniazdach, kliknięcie, mocne pociągnięcie, żółty pasek ukryty, kapturek bez luzu.',
          'Oględziny po jeździe próbnej i po tygodniu; bagnet pod kontrolą.',
          'Zaplanuj wymianę pary przewodów, jeśli zagnioty są wilgotne albo wiek przewodów jest nieznany.',
        ],
      },
    ],
    partIds: ['zlaczka-qd', 'klipsy-oringi'],
    links: [L.momenty, L.diagnoza],
    answers: [],
    sources: [`${GM2}, s. 6-693–6-698`, FORUM_BAD],
  },
  R5: {
    id: 'R5', kind: 'solution',
    title: 'Rozwiązanie: adapter filtra uszczelniony',
    short: 'Nowa uszczelka i o-ring adaptera, śruby 25 N·m w 5.0/5.7 i suchy blok po próbie.',
    graphic: 'obieg',
    sections: [
      {
        heading: 'Finał',
        bullets: [
          'Stary o-ring i uszczelka adaptera wyrzucone, nowe założone na czyste powierzchnie; o-ring posmarowany czystym olejem silnikowym według procedury montażu (manual, s. 6-199).',
          'Śruby adaptera 5.0/5.7 dokręcone 25 N·m, przewody podłączone nowymi klipsami, filtr nowy.',
          'Kontrola po rozgrzaniu: adapter, porty, filtr i zagnioty mają być suche.',
        ],
      },
    ],
    partIds: ['uszczelka-adaptera', 'adapter-filtra', 'filtr-olej'],
    links: [L.momenty, L.diyOlej, L.silnik57],
    answers: [],
    sources: [`${GM2}, s. 6-83–6-84, 6-114, 6-199`],
  },
  R6: {
    id: 'R6', kind: 'solution',
    title: 'Rozwiązanie: chłodnica wymieniona / przepłukana',
    short: 'Przepływ sekcji olejowej przywrócony, przewody podłączone do sprawnego rdzenia.',
    graphic: 'obieg',
    sections: [
      {
        heading: 'Finał',
        bullets: [
          'Ograniczony przepływ sekcji olejowej usunięty wymianą chłodnicy zgodnie z manualem (s. 6-696) albo płukaniem wstecznym, jeśli rdzeń był tylko zanieczyszczony.',
          'Porty silnika i skrzyni niepomylone, złączki chłodnicy dokręcone 24 N·m, nowe klipsy i kapturki na miejscu.',
          'Poziom oleju i płynu chłodzącego sprawdzone po rozgrzaniu i odpowietrzeniu układu chłodzenia.',
        ],
      },
    ],
    partIds: ['chlodnica', 'klipsy-oringi', 'filtr-olej'],
    links: [L.chlodzenie, L.skrzynia, L.pojemnosci],
    answers: [],
    sources: [`${GM2}, s. 6-693, 6-695–6-699`],
  },
  R7: {
    id: 'R7', kind: 'solution',
    title: 'Rozwiązanie: auto unieruchomione po awarii',
    short: 'Silnik zgaszony, przyczyna znaleziona, laweta zamiast jazdy bez ciśnienia.',
    graphic: 'szybkozlacze',
    sections: [
      {
        heading: 'Plan bezpiecznej naprawy',
        steps: [
          'Nie odpalaj silnika do czasu usunięcia przyczyny, wymiany filtra i uzupełnienia oleju.',
          'Wymień uszkodzony przewód lub klips wraz z parą o tym samym wieku; obejrzyj spuszczony olej pod kątem opiłków.',
          'Pierwsze odpalenie z manometrem i obserwacją złączek. Hałas, brokat w oleju albo niskie ciśnienie oznaczają diagnozę panewek w warsztacie.',
          'Dopiero suchy spód po jeździe próbnej i prawidłowe ciśnienie zamykają awarię.',
        ],
      },
    ],
    partIds: ['przewod-dolny', 'przewod-gorny', 'klipsy-oringi', 'filtr-olej'],
    links: [L.diagnoza, L.usterki, L.diyOlej],
    answers: [],
    sources: [FORUM_BAD, `${GM2}, s. 6-35–6-36`],
  },
  R8: {
    id: 'R8', kind: 'solution',
    title: 'Rozwiązanie: wyciek nie z przewodów chłodnicy',
    short: 'Źródło znalezione poza przewodami: adapter, filtr, miska, czujnik albo uszczelniacz.',
    graphic: 'zagniot',
    sections: [
      {
        heading: 'Finał diagnostyki',
        body: [
          'To dobry wynik, jeśli lokalizacja po umyciu silnika jednoznacznie wskazała inne źródło. Napraw je według jego procedury i nie wymieniaj przewodów w ciemno — ale przy okazji oceń zagnioty i klipsy, bo ich wiek nie zależy od tego wycieku.',
        ],
        bullets: [
          'Adapter filtra: nowa uszczelka i o-ring, śruby 25 N·m w 5.0/5.7.',
          'Filtr: jedna uszczelka, czysta powierzchnia, dokręcenie według producenta filtra.',
          'Miska, czujnik i uszczelniacze: diagnoza po umyciu i papierze, nie po plamie na osłonie.',
        ],
      },
    ],
    partIds: ['uszczelka-adaptera', 'filtr-olej'],
    links: [L.uszczelki, L.diagnoza, L.usterki, L.diyOlej],
    answers: [],
    sources: [`${GM2}, s. 6-36–6-37, 6-199`],
  },
  R9: {
    id: 'R9', kind: 'solution',
    title: 'Rozwiązanie: chłodnica zostaje — plan naprawy',
    short: 'Holowanie, upał albo diesel rozstrzygnęły: napraw przewody, nie usuwaj chłodnicy.',
    graphic: 'warianty',
    sections: [
      {
        heading: 'Decyzja i następny krok',
        bullets: [
          'Wybierz stalowe przewody fabryczne albo AN/PTFE; delete odpada przy twoim użytkowaniu auta.',
          'Zamów parę przewodów, klipsy, filtr i uszczelnienie adaptera przed demontażem, aby auto nie stało rozebrane.',
          'Po naprawie kontrola ciśnienia manometrem i suchy spód po jeździe z obciążeniem.',
        ],
      },
    ],
    partIds: ['przewod-dolny', 'przewod-gorny', 'waz-ptfe-an', 'klipsy-oringi'],
    links: [L.holowanie, L.gdzieKupic, L.zamiennosc],
    answers: [],
    sources: [FORUM_DELETE, FORUM_OIL, `${GM2}, s. 6-693–6-699`],
  },
  R10: {
    id: 'R10', kind: 'solution',
    title: 'Rozwiązanie: kontrola po naprawie zaliczona',
    short: 'Ciśnienie w normie, poziom stabilny, spód suchy po jeździe próbnej i po tygodniu.',
    graphic: 'obieg',
    sections: [
      {
        heading: 'Zamknięcie naprawy',
        bullets: [
          'Ciśnienie manometrem na ciepłym silniku spełnia minima manuala dla silnika; dla 5.7 to 42/125/166 kPa przy 1000/2000/4000 obr/min.',
          'Bagnet stabilny, papier pod autem czysty, zagnioty, klipsy, adapter i chłodnica suche.',
          'Zapisz datę, przebieg, producenta przewodów i rozmiary złączek. Przy następnej wymianie oleju obejrzyj zagnioty i kapturki.',
        ],
      },
    ],
    partIds: ['filtr-olej'],
    links: [L.pojemnosci, L.momenty, L.diyOlej, L.diagnoza],
    answers: [],
    sources: [`${GM2}, s. 6-35–6-37, 6-699`],
  },
};
