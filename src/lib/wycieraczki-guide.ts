import type { GuideGraphic, GuideNode, GuidePart, GuideTool, GuideValue } from './guide-tree';

/**
 * Przewodnik Wycieraczki GMT400 — drzewko decyzyjne (pulse board).
 * Treść własnymi słowami. Diagnostyka, piny złącza, momenty i opis
 * z manuala GM 1999 C/K Truck tom 4, rozdział 8 (Wipers/Washer
 * Systems): specyfikacje s. 8-221, schemat s. 8-222, lokalizacje
 * s. 8-224, złącza s. 8-230–8-231, diagnostyka s. 8-232–8-239,
 * naprawy s. 8-240–8-252, opis s. 8-252–8-253.
 * Forum gmt400.com tylko jako doświadczenie właścicieli (zimne luty
 * złącza płytki, pin masy, warianty 1988–1990 vs 1991+, swap
 * silniczka, technika przelutowania) — streszczone, z linkami,
 * bez kopiowania tekstu i zdjęć.
 * Numery części z katalogów wtórnych otwartych w sesji; katalogi
 * podają płytkę 906-136 od 1988, a forum rozróżnia inny silniczek
 * 1988–1990 — treść każe rozstrzygać kształtem płytki, nie rokiem
 * z katalogu. Bez wymyślonych ASIN i cen — linki do wyszukiwania.
 */

export const WYCIERACZKI_GRAPHICS: Record<string, GuideGraphic> = {
  uklad: {
    id: 'uklad',
    src: '/wycieraczki-illustrations/uklad-wycieraczek.svg',
    alt: 'Ilustracja techniczna układu wycieraczek GMT400: szyba z dwoma ramionami, cięgna transmisji pod podszybiem, silniczek z płytką pulse board na grodzi, zbiorniczek spryskiwacza z pompką oraz manetka przy kolumnie',
    plate: 'UKŁAD WYCIERACZEK',
    view: 'Schemat poglądowy',
    caption: 'Manetka zadaje tryb, płytka pulse board w pokrywie silniczka steruje przerwami, parkowaniem i pompką spryskiwacza, a transmisja przenosi ruch na oba ramiona. Silniczek siedzi na grodzi w środku komory silnika (GM 1999 tom 4, s. 8-224, 8-252).',
    legend: ['Silniczek z płytką pulse board', 'Ramiona i osie transmisji', 'Zbiorniczek i pompka spryskiwacza', 'Manetka (przełącznik wielofunkcyjny)'],
  },
  plytka: {
    id: 'plytka',
    src: '/wycieraczki-illustrations/pulse-board-luty.svg',
    alt: 'Ilustracja techniczna płytki pulse board: zielona płytka z elementami, złącze wiązki z pięcioma pinami, powiększenie pękniętego lutu przy skrajnym pinie masy',
    plate: 'PULSE BOARD — ZIMNE LUTY',
    view: 'Płytka i złącze',
    caption: 'Klasyczna usterka 1991+: luty pinów złącza na płytce pękają od drgań i cykli temperatury, skrajny pin masy zwykle pierwszy. Efekt: parkowanie gdzie popadnie, brak wyłączania, brak spryskiwacza i trybu przerywanego (forum gmt400.com).',
    legend: ['Złącze wiązki (5 pinów)', 'Luty pinów — tu szukaj pęknięć', 'Elementy płytki sterującej', 'Styki parkowania na rewersie płytki'],
  },
  zlacze: {
    id: 'zlacze',
    src: '/wycieraczki-illustrations/zlacze-5-pin.svg',
    alt: 'Ilustracja techniczna złącza silniczka wycieraczek z pięcioma pinami połączonymi z bezpiecznikiem, manetką, pompką spryskiwacza i masą',
    plate: 'ZŁĄCZE 5-PINOWE',
    view: 'Piny i obwody',
    caption: 'Piny modułu 1999: A zasilanie pompki (obwód 228, czerwony), B masa (150, czarny), C zasilanie po zapłonie (143, żółty), D szybki bieg (92, fioletowy), E sygnał manetki pulse/LO (96, brązowy) — GM 1999 tom 4, s. 8-230.',
    legend: ['Pin A/B: pompka i masa', 'Pin C: zasilanie z bezpiecznika WIPER', 'Pin D/E: sygnały z manetki', 'Bezpiecznik i zasilanie ACC/RUN'],
  },
  mechanika: {
    id: 'mechanika',
    src: '/wycieraczki-illustrations/mechanika-ramiona.svg',
    alt: 'Ilustracja techniczna mechaniki wycieraczek: ramię na szybie, cięgna transmisji, korba silniczka, pióro z gumą oraz tylna wycieraczka na klapie Suburbana/Tahoe',
    plate: 'MECHANIKA I RAMIONA',
    view: 'Transmisja i docisk',
    caption: 'Hałas, przeskakiwanie i smugi to zwykle mechanika: docisk ramienia 7,8–9,5 N, ustawienie gumy pióra w ±15° od osi oraz czysta szyba. Tylna wycieraczka SUV ma własny silniczek z modułem na szybie klapy (s. 8-239, 8-248–8-253).',
    legend: ['Osie i cięgna transmisji', 'Ramię i pióro na szybie', 'Korba silniczka (nie zdejmuj jej)', 'Tylny silniczek na klapie'],
  },
};

export const WYCIERACZKI_PARTS: GuidePart[] = [
  {
    id: 'pulse-board-dorman', name: 'Płytka pulse board (moduł silniczka)', number: 'Dorman 906-136',
    fitment: 'kwadratowa płytka silniczka 1991+; katalogi wtórne piszą 1988–1999, ale 1988–1990 ma inny silniczek i inną płytkę — rozstrzyga kształt starej płytki i 5-pinowe złącze, nie rok z katalogu',
    note: 'Najpierw spróbuj przelutować oryginał: właściciele oceniają fabryczną płytkę wyżej niż współczesne zamienniki. Dorman 88136 to ta sama funkcja w linii HELP.',
    search: 'Dorman 906-136 wiper pulse board GMT400',
  },
  {
    id: 'pulse-board-acdelco', name: 'Płytka pulse board ACDelco / GM', number: 'ACDelco 19254082',
    fitment: 'numer GM podawany m.in. dla Suburbana 1999; zamienniki katalogowe: GM 12463090, 19178233, Cardone 81-158PB — potwierdź po kształcie płytki i złączu',
    note: 'Relacja z forum: nowa płytka ACDelco pogorszyła objawy, bo winna była wiązka/masa, nie płytka. Mierz przed wymianą.',
    search: 'ACDelco 19254082 wiper pulse board module',
  },
  {
    id: 'silniczek-przedni', name: 'Silniczek wycieraczek przednich z płytką', number: 'silniczek 1991+ wg złącza',
    fitment: 'komplet z płytką pulse i czarnym złączem 5-pinowym; numery OE z katalogów wtórnych m.in. 12368702 / 15740719 / 22100736 (przykład, potwierdź rocznik i nadwozie)',
    note: 'Do 1988–1990 to też droga modernizacji: silniczek 1991+ wchodzi w miejsce starego, wtyczka pasuje (forum). Używany oryginał przelutuj profilaktycznie.',
    search: 'GMT400 front wiper motor with pulse board 1991 1999',
  },
  {
    id: 'pompka-przednia', name: 'Pompka spryskiwacza przedniego', number: 'pompka wg zbiorniczka',
    fitment: 'w zbiorniczku przy lewym tylnym narożniku wspornika chłodnicy; w SUV obok siedzi druga pompka tylnej szyby — nie pomyl złączy',
    note: 'Brak napięcia na pompce to zwykle płytka albo obwód 228, nie pompka. Najpierw lampka próbna na pinie A (manual s. 8-233).',
    search: 'GMT400 windshield washer pump front Suburban Tahoe',
  },
  {
    id: 'pompka-tylna', name: 'Pompka spryskiwacza tylnej szyby', number: 'pompka tylna wg zbiorniczka',
    fitment: 'Tahoe/Suburban/Yukon z tylną wycieraczką; zasilanie obwodem 392 (ciemnozielony) prosto z przełącznika tylnej wycieraczki',
    note: 'Manual: tylna pompka ma osobny obwód i bezpiecznik RR WIPER — diagnozuj niezależnie od przodu (s. 8-233–8-234).',
    search: 'GMT400 rear window washer pump Suburban Tahoe',
  },
  {
    id: 'manetka', name: 'Przełącznik wielofunkcyjny (manetka)', number: 'manetka wg wyposażenia',
    fitment: 'warianty różnią się tempomatem, regulacją kolumny i rocznikiem; przykład katalogowy Dorman 2330815 to 1995–1999 bez tempomatu i bez regulacji — nie kupuj z samego rocznika',
    note: 'Manetkę podejrzewaj dopiero po pomiarach na złączu silniczka i teście rezystancji delay (680 Ω / ok. 450 kΩ, s. 8-237).',
    search: 'GMT400 multifunction turn signal wiper switch cruise tilt',
  },
  {
    id: 'pioro-przednie', name: 'Pióro wycieraczki przedniej 18 cali (45 cm)', number: 'GM 22154886 / Bosch 18A',
    fitment: '45 cm wg danych GM 1998–1999 na stronie pojemności; zmierz stare pióro i hak ramienia przed zakupem pary',
    note: 'Smugi po wymianie piór to często docisk ramienia albo brudna szyba, nie guma (manual s. 8-248).',
    search: 'Bosch 18A Icon wiper blade 18 inch',
  },
  {
    id: 'pioro-tylne', name: 'Pióro wycieraczki tylnej 14 cali (35,5 cm)', number: 'GM 22154396',
    fitment: 'Tahoe/Suburban 1999 wg danych GM; tylne ramię ma mocowanie na sworzeń, inne niż przedni hak',
    note: 'Wymieniaj razem z kontrolą docisku tylnego ramienia — słaby docisk daje pas niesprzątanej szyby.',
    search: 'rear wiper blade 14 inch Suburban Tahoe GMT400',
  },
  {
    id: 'ramie-przednie', name: 'Ramię wycieraczki przedniej', number: 'ramię wg strony',
    fitment: 'lewe i prawe różnią się wygięciem; dobieraj po roczniku i stronie, porównaj długość i kąt ze starym',
    note: 'Wymień, gdy docisk końcówki wychodzi poza 7,8–9,5 N albo sprężyna/zawias są skorodowane (s. 8-239).',
    search: 'GMT400 windshield wiper arm driver passenger',
  },
  {
    id: 'transmisja', name: 'Transmisja wycieraczek (cięgna i osie)', number: 'transmisja wg nadwozia',
    fitment: 'zespół cięgien pod podszybiem; luzy na przegubach dają stukanie i nierówny zakres ruchu ramion',
    note: 'Przy demontażu zaznacz położenie prawego i lewego cięgna; nakrętki cięgien 5 N·m, śruby do grodzi 7 N·m (s. 8-246–8-247).',
    search: 'GMT400 wiper transmission linkage assembly',
  },
  {
    id: 'zlacze-naprawcze', name: 'Złącze naprawcze silniczka 5-pinowe', number: 'GM 12124634 (obudowa)',
    fitment: 'obudowa złącza modułu wg manuala 1999 (5F M/P 280, czarna); pigtail dobieraj po liczbie pinów i kolorach przewodów',
    note: 'Na nadpalone/rozluźnione piny i urwane przewody przy wtyczce — częsty winowajca objawów jak zimne luty.',
    search: 'GM wiper motor connector pigtail 5 pin GMT400',
  },
  {
    id: 'silniczek-tylny', name: 'Silniczek tylnej wycieraczki z modułem', number: 'silniczek tylny wg klapy',
    fitment: 'Tahoe/Suburban/Yukon/Escalade z tylną wycieraczką; moduł sterujący jest częścią silniczka na szybie klapy, złącze 4-pinowe',
    note: 'Opóźnienie tylne ok. 9 s jest nieregulowane, a silnik ma samoczynny bezpiecznik termiczny przy zablokowaniu (s. 8-253).',
    search: 'GMT400 rear wiper motor module Suburban Tahoe',
  },
];

export const WYCIERACZKI_TOOLS: GuideTool[] = [
  { name: 'Lutownica z regulacją temperatury', search: 'temperature controlled soldering iron station', note: 'Do przelutowania lutów złącza; właściciele chwalą ok. 25 W ołówkowej — gorąca i szybka praca mniej grzeje płytkę niż słaba lutownica.' },
  { name: 'Cyna z topnikiem i topnik kalafoniowy', search: 'rosin core solder flux electronics', note: 'Dokładaj tylko odrobinę: celem jest roztopienie starego lutu, nie zalanie pinów nową cyną.' },
  { name: 'Plecionka do odsysania cyny', search: 'desoldering wick braid', note: 'Zbiera nadmiar cyny i mostki między pinami po nieudanym lutowaniu.' },
  { name: 'Lupa / mikroskop warsztatowy', search: 'magnifying lamp inspection electronics', note: 'Pęknięcia lutów widać dopiero w powiększeniu — pierścień wokół pina to klasyczny obraz.' },
  { name: 'Multimetr i lampka próbna', search: 'digital multimeter automotive test light', note: 'Pomiary pinów A–E wg manuala: zasilanie, masa, sygnały manetki i rezystancja delay.' },
  { name: 'Zestaw Torx i nasadki', search: 'torx screwdriver set socket set', note: 'Pokrywa silniczka trzyma się na trzech śrubach Torx; moment dokręcenia tylko 2,6 N·m.' },
  { name: 'Alkohol izopropylowy i szczoteczka', search: 'isopropyl alcohol electronics cleaning brush', note: 'Czyszczenie płytki i styków parkowania z utwardzonego smaru przed oceną lutów.' },
  { name: 'Smar do przekładni i złączki termokurczliwe', search: 'gear grease heat shrink butt connectors automotive', note: 'Odświeżenie smaru ślimaka przy otwartej pokrywie oraz naprawy przewodów przy złączu.' },
];

export const WYCIERACZKI_VALUES: GuideValue[] = [
  { label: 'Bezpiecznik WIPER (przód)', value: '25 A, zasilanie w ACC lub RUN', source: 'GM 1999 tom 4, s. 8-222; dane bezpieczników gmt400.pl' },
  { label: 'Piny modułu przedniego', value: 'A: pompka 228 czerwony · B: masa 150 czarny · C: zasilanie 143 żółty · D: HI 92 fioletowy · E: pulse/LO 96 brązowy', source: 'GM 1999 tom 4, s. 8-230' },
  { label: 'Opóźnienie trybu przerywanego', value: 'regulowane ok. 1–22 s rezystorem w manetce', source: 'GM 1999 tom 4, s. 8-253' },
  { label: 'Rezystancja manetki (test delay)', value: 'LO ok. 680 Ω; rosnąco skokowo do ok. 450 kΩ przy maks. opóźnieniu (piny E5–E4 złącza C266)', source: 'GM 1999 tom 4, s. 8-237' },
  { label: 'Spryskiwacz z przodu', value: 'po puszczeniu manetki wycieraczki robią jeszcze 2–4 ruchy wg testu funkcji (opis układu: 3–5) i parkują albo wracają do poprzedniego trybu', source: 'GM 1999 tom 4, s. 8-232, 8-253' },
  { label: 'Śruby pokrywy silniczka (płytka)', value: '2,6 N·m (23 lb·in) — trzy śruby', source: 'GM 1999 tom 4, s. 8-221, 8-247' },
  { label: 'Silniczek i transmisja do grodzi', value: 'śruby silniczka 7 N·m; śruby transmisji 7 N·m; nakrętki cięgien korby 5 N·m', source: 'GM 1999 tom 4, s. 8-221, 8-245–8-247' },
  { label: 'Zbiorniczek spryskiwacza', value: 'śruby 6 N·m (53 lb·in)', source: 'GM 1999 tom 4, s. 8-221, 8-240' },
  { label: 'Docisk końcówki ramienia', value: '7,8–9,5 N (28–34 oz) mierzony wagą na końcu ramienia', source: 'GM 1999 tom 4, s. 8-239' },
  { label: 'Ustawienie gumy pióra', value: 'krawędź gumy w osi pióra ±15°; poza tym wymień wkład/pióro', source: 'GM 1999 tom 4, s. 8-239' },
  { label: 'Tylna wycieraczka (SUV)', value: 'opóźnienie ok. 9 s nieregulowane; po spryskaniu praca jeszcze ok. 6 s; nakrętka i śruba silniczka 6 N·m', source: 'GM 1999 tom 4, s. 8-221, 8-252–8-253' },
  { label: 'Płytka 1988–1990 vs 1991+', value: 'NIEPEWNE w katalogach: wtórne listy piszą 906-136 od 1988, forum rozróżnia inny silniczek/płytkę 1988–1990 i kwadratową płytkę od 1991 — rozstrzyga kształt', source: 'forum gmt400.com + katalogi wtórne, sesja 22.12.2026' },
];

const GM4 = 'Manual serwisowy GM 1999 C/K Truck, tom 4, rozdział 8 Wipers/Washer Systems';
const FORUM_FIX = 'Forum gmt400.com, wątek o naprawie wycieraczek (3 torxy, przelutowanie lutów złącza, pin masy, ACDelco 19254082): https://www.gmt400.com/threads/wiper-fix.39394/';
const FORUM_PULSE = 'Forum gmt400.com, wątek o płytce pulse board (stary typ 1988–1990, swap silniczka 1991+, technika lutowania): https://www.gmt400.com/threads/wiper-pulse-board.52013/';
const FORUM_RANDOM = 'Forum gmt400.com, wątek o parkowaniu w losowych miejscach i braku zasilania pompki (płytka przed manetką, swap 1991+): https://www.gmt400.com/threads/windshield-wiper-stops-in-random-places-new-wiper-pump-has-no-power-to-pump.70977/';
const FORUM_DELAY = 'Forum gmt400.com, post o trybie przerywanym (6 lutów złącza, styki parkowania, utwardzony smar): https://www.gmt400.com/posts/1008514/';
const L = {
  diagnoza: { href: '/diagnoza', label: 'Diagnoza objawów' },
  usterki: { href: '/usterki', label: 'Baza usterek' },
  schematy: { href: '/schematy', label: 'Schematy i bezpieczniki' },
  eksploatacja: { href: '/katalog-czesci#wycieraczki', label: 'Katalog części (pióra)' },
  wnetrze: { href: '/poradniki/wnetrze', label: 'Przewodnik: wnętrze i deska' },
  rozruch: { href: '/poradniki/rozruch-ladowanie', label: 'Przewodnik: rozruch i ładowanie' },
  zamiennosc: { href: '/poradniki/zamiennosc', label: 'Przewodnik: zamienność części' },
  gdzieKupic: { href: '/poradniki/gdzie-kupic', label: 'Przewodnik: gdzie kupić części' },
  momenty: { href: '/momenty-dokrecania', label: 'Momenty dokręcania' },
  pojemnosci: { href: '/pojemnosci', label: 'Pojemności i płyny (pióra GM)' },
  modele: { href: '/modele', label: 'Modele GMT400' },
  kody: { href: '/kody-obd', label: 'Kody błędów OBD' },
};

export const WYCIERACZKI_START = 'E0';

export const WYCIERACZKI_NODES: Record<string, GuideNode> = {
  E0: {
    id: 'E0', kind: 'start',
    title: 'Wycieraczki żyją własnym życiem — co robią?',
    short: 'Parkują gdzie popadnie, nie wyłączają się, brak przerywanego, brak spryskiwacza, martwe albo hałasują.',
    graphic: 'uklad',
    sections: [
      {
        heading: 'Najpierw dobra wiadomość',
        body: [
          'W GMT400 1991+ za parkowanie, tryb przerywany i spryskiwacz odpowiada mała płytka elektroniczna (pulse board) w pokrywie silniczka wycieraczek na grodzi. Jej luty przy złączu wiązki pękają po latach — i zwykle wystarczy je przelutować, zamiast wymieniać silniczek czy manetkę. To naprawa za grosze na ok. 30 minut.',
          'Zanim cokolwiek kupisz, nazwij objaw i zrób test funkcji. Manetkę i kolumnę kierownicy zostaw na koniec: forum i manual zgodnie każą zacząć od płytki i pomiarów na jej złączu.',
        ],
        bullets: [
          'Testuj na mokrej szybie — manual ostrzega, że silniczek na sucho może się przegrzać.',
          '1988–1990 ma inny silniczek i inną płytkę niż 1991+; objawy te same, dostęp gorszy, a silniczek 1991+ pasuje w zamian.',
          'Bezpiecznik WIPER 25 A zasila układ tylko w ACC/RUN — bez zapłonu wycieraczki milczą z definicji.',
        ],
      },
    ],
    links: [L.diagnoza, L.schematy, L.usterki, L.eksploatacja],
    answers: [
      { label: 'Parkują gdzie popadnie / stają w połowie szyby', next: 'A1' },
      { label: 'Nie chcą się wyłączyć', next: 'A2' },
      { label: 'Brak trybu przerywanego (delay)', next: 'A3' },
      { label: 'Nie działa spryskiwacz', next: 'A4' },
      { label: 'Nie działają wcale / tylko jeden bieg', next: 'A5' },
      { label: 'Hałas, przeskakiwanie, smugi, tylna wycieraczka', next: 'A6' },
      { label: 'Jak działa pulse board?', next: 'I1' },
    ],
    sources: [`${GM4}, s. 8-232 (test funkcji), 8-252–8-253 (opis)`, FORUM_FIX, FORUM_RANDOM],
  },
  A1: {
    id: 'A1', kind: 'question',
    title: 'Parkują gdzie popadnie',
    short: 'Stają w losowych miejscach, w połowie ruchu, trzeba je „dopchnąć” manetką do parkowania.',
    graphic: 'plytka',
    sections: [
      {
        heading: 'Dlaczego tak się dzieje',
        body: [
          'Po wyłączeniu manetki silniczek ma zasilanie tylko na pinie C i jedzie dalej, aż wewnętrzny wyłącznik parkowania otworzy obwód w dolnym położeniu. Gdy lut masy albo innego pina złącza płytki pęka, elektronika gubi odniesienie i zatrzymuje ramiona tam, gdzie akurat są — za każdym razem inaczej.',
          'Ten sam objaw potrafi dać urwany przewód przy wtyczce albo słaba masa. Dlatego kolejność jest stała: test funkcji, oględziny płytki, dopiero potem zakupy.',
        ],
        bullets: [
          'Objaw nasila się na wybojach i po ruszeniu wiązką przy silniczku — klasyczny zimny lut albo pin.',
          'Spryskiwacz też nie działa? To wzmacnia podejrzenie płytki, bo pompka dostaje zasilanie przez nią.',
        ],
      },
    ],
    links: [L.diagnoza, L.schematy],
    answers: [
      { label: 'Zrób test funkcji wg manuala', next: 'T1' },
      { label: 'Od razu oględziny płytki', next: 'T2' },
    ],
    sources: [`${GM4}, s. 8-253 (parkowanie)`, FORUM_FIX, FORUM_RANDOM],
  },
  A2: {
    id: 'A2', kind: 'question',
    title: 'Wycieraczki nie chcą się wyłączyć',
    short: 'Jadą dalej po wyłączeniu manetki, czasem minutami, czasem do wyjęcia bezpiecznika.',
    graphic: 'zlacze',
    sections: [
      {
        heading: 'Dwie możliwe przyczyny',
        body: [
          'Manual rozdziela ten objaw pomiarowo: jeśli przy wyłączonej manetce na pinie E albo D złącza silniczka nadal jest napięcie, winne jest zwarcie do zasilania w wiązce albo sama manetka. Jeśli sygnałów nie ma, a silniczek jedzie — winny jest moduł, czyli płytka.',
          'W praktyce właścicieli pęknięty lut masy płytki też potrafi dać „nie wyłączają się”, więc nie pomijaj oględzin płytki nawet przy dobrych pomiarach.',
        ],
        bullets: [
          'Awaryjnie wyjmij bezpiecznik WIPER — jazda z wycieraczkami na suchej szybie niszczy pióra i silniczek.',
          'Nie wymieniaj manetki w ciemno: to najdroższa i najbardziej pracochłonna opcja z tej listy.',
        ],
      },
    ],
    links: [L.schematy, L.wnetrze],
    answers: [
      { label: 'Pomiary na złączu 5-pinowym', next: 'T3' },
      { label: 'Test funkcji najpierw', next: 'T1' },
    ],
    sources: [`${GM4}, s. 8-235–8-236 (Wipers Always On)`, FORUM_PULSE, FORUM_RANDOM],
  },
  A3: {
    id: 'A3', kind: 'question',
    title: 'Brak trybu przerywanego (delay)',
    short: 'LO i HI działają, a przerywany milczy, jedzie bez przerw albo nie reaguje na regulację.',
    graphic: 'uklad',
    sections: [
      {
        heading: 'Kto odpowiada za przerwy',
        body: [
          'Przerwę 1–22 s odmierza elektronika płytki, a jej długość zadaje rezystor w manetce. Sygnał idzie przewodem 96 (brązowy) na pin E. Awaria może więc siedzieć w manetce, przewodzie albo płytce — manual każe zmierzyć rezystancję manetki, zanim cokolwiek wymienisz.',
          'Gdy do braku delay dochodzi złe parkowanie albo brak spryskiwacza, podejrzenie wraca na płytkę i jej luty.',
        ],
      },
    ],
    links: [L.schematy, L.diagnoza],
    answers: [
      { label: 'Test rezystancji manetki', next: 'T5' },
      { label: 'Oględziny płytki', next: 'T2' },
    ],
    sources: [`${GM4}, s. 8-237 (Delay Mode Inoperative), 8-253 (opis pulse)`, FORUM_DELAY],
  },
  A4: {
    id: 'A4', kind: 'question',
    title: 'Nie działa spryskiwacz',
    short: 'Pompka milczy, albo pracuje, a na szybę nic nie leci. Wycieraczki mogą działać normalnie.',
    graphic: 'uklad',
    sections: [
      {
        heading: 'Pompka dostaje prąd przez płytkę',
        body: [
          'Po wciśnięciu spryskiwacza manetka podaje sygnał na pin E, a płytka zasila pompkę pinem A obwodem 228 (czerwony) i dokłada kilka ruchów wycieraczek. Brak napięcia na pompce przy sprawnej manetce to więc znowu płytka albo przerwa w obwodzie 228.',
          'Jeśli pompka buczy, a płyn nie leci, szukaj mechanicznie: poziom płynu, zatkane dysze, sparciały wężyk, nieszczelność przy zbiorniczku.',
        ],
        bullets: [
          'Nowa pompka bez pomiaru napięcia to najczęstszy zbędny zakup w tym temacie.',
          'Tylny spryskiwacz SUV ma osobną pompkę i obwód — testuj go niezależnie.',
        ],
      },
    ],
    links: [L.pojemnosci, L.eksploatacja],
    answers: [
      { label: 'Test spryskiwacza lampką próbną', next: 'T4' },
      { label: 'Oględziny płytki', next: 'T2' },
    ],
    sources: [`${GM4}, s. 8-233 (Washers Inoperative), 8-253 (opis spryskiwacza)`, FORUM_RANDOM],
  },
  A5: {
    id: 'A5', kind: 'question',
    title: 'Nie działają wcale / tylko jeden bieg',
    short: 'Cisza we wszystkich trybach, albo działa tylko LO, albo tylko HI.',
    graphic: 'zlacze',
    sections: [
      {
        heading: 'Zasilanie, masa, sygnały — w tej kolejności',
        body: [
          'Układ potrzebuje trzech rzeczy: zasilania 12 V na pinie C z bezpiecznika WIPER, masy na pinie B oraz sygnału z manetki — pin E dla LO/pulse i pin D dla HI. Brak któregokolwiek daje martwe wycieraczki albo jeden bieg.',
          'Działa tylko HI? Podejrzewaj obwód 96/manetkę/płytkę. Działa tylko LO? Obwód 92. Nie działa nic, a bezpiecznik cały? Masa i złącze przy silniczku.',
        ],
        bullets: [
          'Bezpiecznik wymieniaj tylko na 25 A — większy nie naprawia zwarcia, tylko pozwala spalić wiązkę.',
          'Poruszaj wtyczką silniczka przy włączonych wycieraczkach: reakcja na nacisk wskazuje piny/luty.',
        ],
      },
    ],
    links: [L.schematy, L.rozruch],
    answers: [
      { label: 'Pomiary na złączu 5-pinowym', next: 'T3' },
      { label: 'Test funkcji wg manuala', next: 'T1' },
    ],
    sources: [`${GM4}, s. 8-234–8-235 (All Modes), 8-237 (High Mode)`, FORUM_DELAY],
  },
  A6: {
    id: 'A6', kind: 'question',
    title: 'Hałas, przeskakiwanie, smugi albo tył',
    short: 'Stukanie, chatter na szybie, pasy brudu, luźne ramiona, problemy tylnej wycieraczki SUV.',
    graphic: 'mechanika',
    sections: [
      {
        heading: 'To zwykle nie elektronika',
        body: [
          'Przeskakiwanie i smugi manual każe leczyć kompletem: czysta szyba, czysta guma pióra, docisk ramienia 7,8–9,5 N i ustawienie gumy w osi pióra ±15°. Stukanie i nierówny zakres to luzy transmisji albo źle ustawione ramiona na osiach.',
          'Tylna wycieraczka Tahoe/Suburbana ma własny silniczek z modułem, przełącznik i pompkę — diagnozuj ją jako osobny układ.',
        ],
      },
    ],
    links: [L.eksploatacja, L.pojemnosci],
    answers: [
      { label: 'Test mechaniki przodu', next: 'T7' },
      { label: 'Tylna wycieraczka SUV', next: 'T8' },
    ],
    sources: [`${GM4}, s. 8-239 (docisk i guma), 8-248 (chatter), 8-238–8-239 (tył)`],
  },
  I1: {
    id: 'I1', kind: 'info',
    title: 'Jak działa pulse board',
    short: 'Płytka w pokrywie silniczka: timer przerw, parkowanie, spryskiwacz, biegi LO/HI.',
    graphic: 'plytka',
    sections: [
      {
        heading: 'Jedna płytka, cztery zadania',
        body: [
          'W trybie przerywanym elektronika płytki odmierza przerwę 1–22 s zadaną rezystorem manetki. W LO sygnał z manetki przez stały rezystor załącza przekaźnik niskiego biegu, w HI napięcie na pinie D daje bieg szybki. Po wyłączeniu silniczek dokańcza ruch do pozycji parkowania, a przy spryskiwaniu płytka zasila pompkę i dokłada kilka ruchów.',
          'Na rewersie płytki pracują styki ślizgowe po tarczy parkowania w obudowie silniczka — utwardzony smar na stykach też potrafi namieszać, więc przy otwartej pokrywie warto je obejrzeć i wyczyścić.',
        ],
        bullets: [
          'Złącze wiązki wisi na płytce, a lut trzyma pin mechanicznie tylko pozornie — drgania i cykle temperatury robią resztę.',
          'Skrajny pin to masa; jej utrata potrafi rozstroić cały układ naraz.',
        ],
      },
    ],
    links: [L.schematy, L.zamiennosc, L.modele],
    answers: [
      { label: 'Który mam wariant: 1988–1990 czy 1991+?', next: 'T6' },
      { label: 'Numery części i zakupy', next: 'I3' },
    ],
    sources: [`${GM4}, s. 8-252–8-253 (opis układu)`, FORUM_FIX, FORUM_DELAY],
  },
  T1: {
    id: 'T1', kind: 'check', level: 'każdy',
    title: 'Test funkcji wg manuala GM',
    short: 'Siedem kroków na mokrej szybie: spryskiwacz, delay, LO, HI, OFF, MIST.',
    graphic: 'uklad',
    sections: [
      {
        heading: 'Przebieg testu (s. 8-232)',
        steps: [
          'Zwilż szybę. Zapłon ON, manetka OFF: przytrzymaj spryskiwacz 2–4 s — ma pryskać, wycieraczki mają ruszyć w LO, a po puszczeniu zrobić jeszcze 2–4 ruchy i zaparkować.',
          'Tryb przerywany: jeden ruch, pauza; regulacja ma zmieniać długość pauzy.',
          'Spryskiwacz w trybie przerywanym: pryska, wycieraczki jadą w LO, po puszczeniu 2–4 ruchy i powrót do przerw.',
          'LO: praca ciągła wolna. HI: praca ciągła szybka.',
          'OFF: powrót do parkowania w wolnym biegu. MIST: jeden pełny ruch i parkowanie.',
        ],
        bullets: [
          'Zapisz, które kroki nie przechodzą — kombinacja objawów wskazuje płytkę, manetkę albo zasilanie.',
          'Wszystko działa na postoju, a wariuje w trasie? To też wynik: zimny lut lub pin reagujący na drgania.',
        ],
      },
    ],
    links: [L.diagnoza, L.schematy],
    answers: [
      { label: 'Objawy jak płytka: oględziny lutów', next: 'T2' },
      { label: 'Martwe / jeden bieg: pomiary złącza', next: 'T3' },
      { label: 'Tylko spryskiwacz nie działa', next: 'T4' },
      { label: 'Tylko delay nie działa', next: 'T5' },
    ],
    sources: [`${GM4}, s. 8-232 (System Check Front)`],
  },
  T2: {
    id: 'T2', kind: 'check', level: 'z narzędziami',
    title: 'Oględziny płytki: szukaj zimnych lutów',
    short: 'Wtyczka, 3 śruby Torx pokrywy, płytka wysuwa się prosto; lupa na luty złącza.',
    graphic: 'plytka',
    sections: [
      {
        heading: 'Dostęp do płytki 1991+',
        steps: [
          'Zapłon wyłączony. Odepnij wtyczkę silniczka na grodzi.',
          'Odkręć trzy śruby pokrywy silniczka — trzymają też płytkę.',
          'Zdejmij pokrywę i wysuń płytkę prosto z obudowy; nie podważaj jej śrubokrętem za elementy.',
          'Obejrzyj w powiększeniu luty pinów złącza: pęknięcie to cienki pierścień wokół pina, czasem matowy, ziarnisty lut.',
          'Sprawdź też styki parkowania na rewersie i stan smaru ślimaka.',
        ],
        bullets: [
          'Brak widocznych pęknięć nie wyklucza zimnego lutu — właściciele przelutowują komplet pinów złącza profilaktycznie.',
          '1988–1990: płytka siedzi głębiej w innym silniczku, dostęp jest gorszy — patrz warianty rocznikowe.',
        ],
      },
    ],
    toolNames: ['Lupa / mikroskop warsztatowy', 'Zestaw Torx i nasadki', 'Alkohol izopropylowy i szczoteczka'],
    links: [L.momenty, L.zamiennosc],
    answers: [
      { label: 'Lutuję: zasady przelutowania', next: 'I2' },
      { label: 'Płytka zniszczona: wymiana płytki', next: 'R2' },
      { label: 'Mam rocznik 1988–1990', next: 'T6' },
    ],
    sources: [`${GM4}, s. 8-247 (Wiper Motor Module Replacement)`, FORUM_FIX, FORUM_DELAY],
  },
  T3: {
    id: 'T3', kind: 'check', level: 'z narzędziami',
    title: 'Pomiary na złączu 5-pinowym',
    short: 'Lampka próbna: C zasilanie, B masa, E sygnał LO/pulse, D sygnał HI, A pompka.',
    graphic: 'zlacze',
    sections: [
      {
        heading: 'Pomiary wg manuala (piny 1999, s. 8-230)',
        steps: [
          'Odepnij wtyczkę silniczka. Zapłon RUN: lampka między pinem C (żółty 143) a masą ma świecić — brak to bezpiecznik WIPER albo przerwa zasilania.',
          'Lampka między B+ a pinem B (czarny 150): świecenie potwierdza masę modułu.',
          'Manetka LO: napięcie na pinie E (brązowy 96). Manetka HI: napięcie na pinie D (fioletowy 92).',
          'Manetka OFF: na E i D nie ma być napięcia — jest, to zwarcie do zasilania albo manetka.',
          'Wszystkie sygnały dobre, a silniczek wariuje: winna płytka albo sam silniczek.',
        ],
        bullets: [
          'Mierz przy poruszaniu wiązką — przerwa ujawniająca się przy ruchu to pin albo przewód przy wtyczce.',
          'Kolory i numery obwodów potwierdź dla swojego rocznika na schematach; piny A–E dotyczą modułu 1999.',
        ],
      },
    ],
    values: [
      { label: 'Pin C', value: '12 V w ACC/RUN (obwód 143)', source: 'GM 1999 tom 4, s. 8-230, 8-253' },
      { label: 'Pin E / D', value: 'sygnał LO/pulse (96) / HI (92) z manetki', source: 'GM 1999 tom 4, s. 8-230' },
    ],
    toolNames: ['Multimetr i lampka próbna'],
    links: [L.schematy, L.rozruch],
    answers: [
      { label: 'Brak zasilania lub masy', next: 'R4' },
      { label: 'Sygnały dobre, winna płytka/silniczek', next: 'R2' },
      { label: 'Sygnał zły: manetka lub wiązka', next: 'R5' },
    ],
    sources: [`${GM4}, s. 8-234–8-237 (diagnostyka trybów), 8-230 (piny)`, FORUM_FIX],
  },
  T4: {
    id: 'T4', kind: 'check', level: 'z narzędziami',
    title: 'Test spryskiwacza',
    short: 'Lampka na wtyczce pompki, potem sygnał manetki na pinie E i obwód 228.',
    graphic: 'zlacze',
    sections: [
      {
        heading: 'Kolejność z manuala (s. 8-233)',
        steps: [
          'Odepnij wtyczkę pompki. Lampka między przewodem czerwonym 228 a masą, zapłon ACC/RUN, wciśnij spryskiwacz: świeci = zasilanie dochodzi.',
          'Lampka między 228 a czarnym 150 na tej samej wtyczce: świeci = pompka ma zasilanie i masę, więc wymień pompkę.',
          'Nie świeci: sprawdź ciągłość obwodu 228 między pinem A modułu a pompką.',
          'Obwód cały: lampka na pinie E modułu przy wciśniętym spryskiwaczu — sygnał jest, a pompka bez prądu, to płytka; sygnału brak, to obwód 96 albo manetka.',
        ],
        bullets: [
          'Pompka buczy, płyn nie leci: dysze, wężyk, poziom i sitko zbiorniczka przed zakupami elektryki.',
          'Zbiorniczek zdejmiesz po odpięciu węży i wtyczek; śruby 6 N·m.',
        ],
      },
    ],
    toolNames: ['Multimetr i lampka próbna'],
    links: [L.schematy, L.pojemnosci],
    answers: [
      { label: 'Pompka / węże / dysze', next: 'R6' },
      { label: 'Winna płytka', next: 'R2' },
      { label: 'Brak zasilania/masy', next: 'R4' },
    ],
    sources: [`${GM4}, s. 8-233 (Washers Inoperative), 8-240–8-241 (zbiorniczek i pompka)`, FORUM_RANDOM],
  },
  T5: {
    id: 'T5', kind: 'check', level: 'z narzędziami',
    title: 'Test manetki: rezystancja delay',
    short: 'Multimetr na złączu C266: LO ok. 680 Ω, maks. opóźnienie ok. 450 kΩ.',
    graphic: 'zlacze',
    sections: [
      {
        heading: 'Pomiar z manuala (s. 8-237)',
        steps: [
          'Odepnij złącze manetki C266 przy kolumnie.',
          'Multimetr między pinem E5 (obwód 96) a E4 (obwód 143), manetka w LO: ok. 680 Ω.',
          'Przesuwaj regulację delay do maksimum: odczyt ma rosnąć skokowo do ok. 450 kΩ.',
          'Wynik dobry: sprawdź obwody 96/143 do modułu; całe = płytka. Wynik zły: manetka.',
        ],
        bullets: [
          'To pomiar rozstrzygający przed zakupem manetki — zrób go, zamiast zgadywać.',
          'Przy kolumnie uważaj na poduszkę powietrzną: bez doświadczenia oddaj wymianę manetki warsztatowi.',
        ],
      },
    ],
    values: [
      { label: 'LO', value: 'ok. 680 Ω (E5–E4)', source: 'GM 1999 tom 4, s. 8-237' },
      { label: 'Maks. delay', value: 'ok. 450 kΩ, wzrost skokowy', source: 'GM 1999 tom 4, s. 8-237' },
    ],
    toolNames: ['Multimetr i lampka próbna'],
    links: [L.schematy, L.wnetrze],
    answers: [
      { label: 'Manetka do wymiany', next: 'R5' },
      { label: 'Manetka dobra: płytka', next: 'R2' },
    ],
    sources: [`${GM4}, s. 8-237 (Delay Mode Inoperative Front)`],
  },
  T6: {
    id: 'T6', kind: 'check', level: 'każdy',
    title: 'Wariant rocznikowy: 1988–1990 czy 1991+?',
    short: 'Stary silniczek z inną płytką vs kwadratowa płytka 1991+; swap jest prosty.',
    graphic: 'plytka',
    sections: [
      {
        heading: 'Jak rozpoznać i co z tego wynika',
        body: [
          'Właściciele rozróżniają dwa pokolenia: 1988–1990 ma większy, inny silniczek i inną płytkę, do której dostęp jest gorszy, a nowe płytki tego typu są trudne do kupienia. Od 1991 silniczek ma kwadratową płytkę pod pokrywą na trzech śrubach — to ona ma numer Dorman 906-136 / ACDelco 19254082.',
          'Katalogi wtórne potrafią pisać 906-136 „od 1988” — nie ufaj temu przy starym silniczku. Rozstrzyga kształt płytki po zdjęciu pokrywy.',
        ],
        bullets: [
          'Silniczek 1991+ wchodzi w miejsce 1988–1990, a wtyczka wiązki pasuje bez przeróbek (forum).',
          'Używany silniczek 1991+ ze złomu przelutuj profilaktycznie przed montażem — oryginał po naprawie zwykle przeżyje zamiennik.',
          'Starej płytki 1988–1990 też da się przelutować luty, tylko dostęp jest mniej wygodny.',
        ],
      },
    ],
    links: [L.zamiennosc, L.modele, L.gdzieKupic],
    answers: [
      { label: 'Swap na silniczek 1991+', next: 'R3' },
      { label: 'Przelutowuję swoją płytkę', next: 'I2' },
      { label: 'Numery części i zakupy', next: 'I3' },
    ],
    sources: [FORUM_PULSE, FORUM_RANDOM, `${GM4}, s. 8-245–8-247 (wymiana silniczka i modułu 1999)`],
  },
  T7: {
    id: 'T7', kind: 'check', level: 'każdy',
    title: 'Test mechaniki: ramiona, pióra, transmisja',
    short: 'Docisk 7,8–9,5 N, guma w osi ±15°, czysta szyba, luzy cięgien i ustawienie ramion.',
    graphic: 'mechanika',
    sections: [
      {
        heading: 'Kontrola wg manuala',
        steps: [
          'Umyj szybę środkiem do szyb i przetrzyj gumę pióra płynem spryskiwacza; szyba jest czysta, gdy woda spływa taflą, a nie perli się.',
          'Obejrzyj gumę wzdłuż pióra: krawędź robocza ma być w osi pióra ±15° — skręcona guma przeskakuje.',
          'Zmierz docisk: ramiona w połowie ruchu, pióra zdjęte, waga na końcu ramienia — 7,8–9,5 N do oderwania do wysokości roboczej.',
          'Poruszaj ramionami ręcznie przy zaparkowanych wycieraczkach: duży luz to przeguby transmisji albo luźne mocowanie na osi.',
          'Zaznacz taśmą położenie piór na szybie przed zdjęciem ramion — wrócą w to samo miejsce.',
        ],
        bullets: [
          'Nie zdejmuj korby z wałka silniczka — manual wyraźnie tego zabrania przy wymianie silniczka.',
          'Ramiona zdejmiesz po podniesieniu i zwolnieniu zatrzasku śrubokrętem; wężyk spryskiwacza idzie z ramieniem.',
        ],
      },
    ],
    values: [
      { label: 'Docisk ramienia', value: '7,8–9,5 N (28–34 oz)', source: 'GM 1999 tom 4, s. 8-239' },
    ],
    links: [L.eksploatacja, L.pojemnosci, L.momenty],
    answers: [
      { label: 'Pióra / ramiona / docisk', next: 'R7' },
      { label: 'Transmisja i cięgna', next: 'R8' },
    ],
    sources: [`${GM4}, s. 8-239 (docisk i guma), 8-241–8-244 (ramiona i pióra), 8-248 (chatter)`],
  },
  T8: {
    id: 'T8', kind: 'check', level: 'z narzędziami',
    title: 'Tylna wycieraczka SUV: osobny układ',
    short: 'Własny silniczek z modułem, przełącznik, pompka i bezpiecznik RR WIPER.',
    graphic: 'mechanika',
    sections: [
      {
        heading: 'Test funkcji tyłu (s. 8-232)',
        steps: [
          'DELAY: jeden ruch i pauza ok. 9 s (nieregulowana). ON: praca ciągła.',
          'Spryskiwacz 2–4 s: pryska tak długo, jak trzymasz; po puszczeniu wycieraczka pracuje jeszcze ok. 6 s.',
          'OFF: powrót do parkowania przy krawędzi szyby.',
          'Martwy tył: sprawdź bezpiecznik RR WIPER i zasilanie przełącznika obwodem 393 (biały), potem sygnał 391 (szary) do modułu i masę 150.',
        ],
        bullets: [
          'Silniczek ma samoczynny bezpiecznik termiczny: zablokowana wycieraczka (lód) wyłączy go do ostygnięcia.',
          'Nie wyłączając się tył: odepnij przełącznik — stanął, winny przełącznik; jedzie dalej, zwarcie obwodu 391 albo moduł.',
        ],
      },
    ],
    toolNames: ['Multimetr i lampka próbna'],
    links: [L.schematy, L.diagnoza],
    answers: [
      { label: 'Tylny silniczek / moduł / przełącznik', next: 'R9' },
      { label: 'Tylna pompka i spryskiwacz', next: 'R6' },
    ],
    sources: [`${GM4}, s. 8-232 (System Check Rear), 8-233–8-234 i 8-238–8-239 (diagnostyka tyłu), 8-253 (opis)`],
  },
  I2: {
    id: 'I2', kind: 'info', level: 'z narzędziami',
    title: 'Zasady przelutowania płytki',
    short: 'Roztop stary lut, dokładaj minimum cyny, nie przegrzewaj, sprawdź mostki.',
    graphic: 'plytka',
    sections: [
      {
        heading: 'Technika właścicieli, krok po kroku',
        steps: [
          'Pracuj na wyjętej płytce, zapłon wyłączony, płytka sucha i czysta.',
          'Grot lutownicy czysty i pobielony; kropla cyny na grocie pomaga przekazać ciepło.',
          'Grzej jednocześnie pin i pole lutownicze, aż stary lut się roztopi i sam połączy — nowej cyny dokładaj tylko odrobinę, z topnikiem.',
          'Przelutuj komplet pinów złącza (5–6 lutów), nie tylko ten z widocznym pęknięciem; skrajny pin masy obowiązkowo.',
          'Nadmiar cyny i mostki zbierz plecionką; gotowy lut jest gładki i błyszczący, matowy i ziarnisty to zimny lut.',
          'Wyczyść styki parkowania z utwardzonego smaru, odśwież smar ślimaka, włóż płytkę i pokrywę; śruby tylko 2,6 N·m.',
        ],
        bullets: [
          'Za słaba lutownica grzeje długo i przegrzewa płytkę; gorąca i szybka praca jest bezpieczniejsza dla elementów.',
          'Nie lutuj pinów zalanych czerwoną powłoką ochronną bez potrzeby — właściciele zostawiają je w spokoju, jeśli wyglądają dobrze.',
          'Pierwszy raz lutujesz? Poćwicz na złomie elektronicznym, nie na jedynej płytce z auta.',
        ],
      },
    ],
    toolNames: ['Lutownica z regulacją temperatury', 'Cyna z topnikiem i topnik kalafoniowy', 'Plecionka do odsysania cyny', 'Smar do przekładni i złączki termokurczliwe'],
    links: [L.momenty, L.gdzieKupic],
    answers: [
      { label: 'Gotowe: finał przelutowania', next: 'R1' },
    ],
    sources: [FORUM_FIX, FORUM_PULSE, FORUM_DELAY, `${GM4}, s. 8-247 (montaż modułu, 2,6 N·m)`],
  },
  I3: {
    id: 'I3', kind: 'info',
    title: 'Numery części i zakupy bez pomyłek',
    short: 'Płytka 906-136 / 19254082, silniczek, pompki, manetka — kształt i złącze rozstrzygają.',
    graphic: 'zlacze',
    sections: [
      {
        heading: 'Co kupić, gdy naprawa nie wystarczy',
        bullets: [
          'Płytka 1991+: Dorman 906-136 (HELP: 88136) albo ACDelco 19254082; zamienniki katalogowe m.in. GM 12463090, Cardone 81-158PB.',
          '1988–1990: nie kupuj kwadratowej płytki do starego silniczka — albo przelutuj swoją, albo wymień kompletny silniczek na 1991+.',
          'Manetka: warianty z tempomatem/regulacją kolumny i rocznikiem; przykład bez tempomatu 1995–1999 to Dorman 2330815 — porównaj wyposażenie.',
          'Pióra przednie 18 cali / 45 cm (GM 22154886), tylne 14 cali / 35,5 cm (GM 22154396) — zmierz stare przed zakupem.',
          'Zdjęcie starej części i złącza przed zamówieniem oszczędza zwrotów; numer z katalogu to wskazówka, nie gwarancja.',
        ],
      },
    ],
    partIds: ['pulse-board-dorman', 'pulse-board-acdelco', 'silniczek-przedni', 'manetka'],
    links: [L.gdzieKupic, L.zamiennosc, L.eksploatacja],
    answers: [
      { label: 'Wymiana płytki', next: 'R2' },
      { label: 'Wymiana / swap silniczka', next: 'R3' },
      { label: 'Kiedy oddać do warsztatu?', next: 'I5' },
    ],
    sources: ['Katalogi wtórne otwarte 22.12.2026: Dorman 906-136 / 88136, ACDelco 19254082, GM 12463090, Cardone 81-158PB, Dorman 2330815', FORUM_PULSE],
  },
  R1: {
    id: 'R1', kind: 'solution',
    title: 'Finał: płytka przelutowana, wycieraczki parkują',
    short: 'Test funkcji na mokrej szybie: delay, LO, HI, spryskiwacz, parkowanie, MIST.',
    graphic: 'plytka',
    sections: [
      {
        heading: 'Kontrola końcowa',
        steps: [
          'Wepnij wtyczkę i przejdź test funkcji: spryskiwacz z 2–4 ruchami, delay z regulacją pauzy, LO, HI, OFF z parkowaniem, MIST jeden ruch.',
          'Wyłączaj z każdego trybu kilka razy — ramiona mają parkować zawsze w tym samym miejscu.',
          'Przejedź się po nierównościach z włączonym delay: objaw nie wraca na drganiach.',
        ],
        bullets: [
          'Zachowaj zdjęcia płytki przed naprawą — przydadzą się, gdyby objaw wrócił i trzeba było porównać luty.',
          'Objaw wraca mimo dobrych lutów: mierz wiązkę i masę przy wtyczce, poruszając przewodami.',
        ],
      },
    ],
    links: [L.diagnoza, L.schematy, L.eksploatacja],
    answers: [{ label: 'Test końcowy i profilaktyka', next: 'I4' }],
    sources: [`${GM4}, s. 8-232 (test funkcji)`, FORUM_FIX, FORUM_DELAY],
  },
  R2: {
    id: 'R2', kind: 'solution',
    title: 'Finał: płytka pulse board wymieniona',
    short: 'Nowa płytka w pokrywie silniczka, śruby 2,6 N·m, pełny test funkcji.',
    graphic: 'plytka',
    sections: [
      {
        heading: 'Wymiana i kontrola',
        steps: [
          'Odepnij wtyczkę, odkręć trzy śruby pokrywy, wysuń starą płytkę prosto z obudowy.',
          'Włóż nową płytkę o tym samym kształcie i złączu; pokrywę dokręć tylko 2,6 N·m.',
          'Wepnij wtyczkę i przejdź test funkcji na mokrej szybie we wszystkich trybach.',
        ],
        bullets: [
          'Nowa płytka pogorszyła objawy? Wróć do pomiarów wiązki i masy — tak kończy się wymiana bez diagnostyki.',
          'Starą płytkę zachowaj: po przelutowaniu może być lepszym zapasem niż kolejny zamiennik.',
        ],
      },
    ],
    partIds: ['pulse-board-dorman', 'pulse-board-acdelco'],
    links: [L.gdzieKupic, L.zamiennosc, L.momenty],
    answers: [{ label: 'Test końcowy i profilaktyka', next: 'I4' }],
    sources: [`${GM4}, s. 8-247 (wymiana modułu)`, FORUM_FIX],
  },
  R3: {
    id: 'R3', kind: 'solution',
    title: 'Finał: silniczek wymieniony / swap na 1991+',
    short: 'Ramiona zaznaczone, podszybie zdjęte, korby nie ruszasz, momenty 7 i 5 N·m.',
    graphic: 'mechanika',
    sections: [
      {
        heading: 'Wymiana silniczka wg manuala (s. 8-245)',
        steps: [
          'Zaznacz położenie piór na szybie taśmą i zdejmij ramiona (zatrzask śrubokrętem, wężyk z ramienia).',
          'Zdejmij kratkę podszybia i odepnij wtyczkę silniczka.',
          'Poluzuj nakrętki cięgien na korbie i zdejmij cięgna — korby z wałka nie zdejmuj.',
          'Odkręć trzy śruby silniczka do grodzi i wyjmij silniczek.',
          'Montaż odwrotnie: śruby silniczka 7 N·m, prawe cięgno bliżej silniczka, nakrętki cięgien 5 N·m, ramiona na znaki.',
        ],
        bullets: [
          'Swap 1988–1990 → 1991+: wtyczka pasuje, a używany oryginał przelutuj profilaktycznie przed montażem.',
          'Po montażu test funkcji i kontrola zakresu ruchu: ramiona nie mogą uderzać w słupki ani podszybie.',
        ],
      },
    ],
    partIds: ['silniczek-przedni', 'transmisja'],
    links: [L.zamiennosc, L.momenty, L.gdzieKupic],
    answers: [{ label: 'Test końcowy i profilaktyka', next: 'I4' }],
    sources: [`${GM4}, s. 8-245 (Wiper Motor Replacement), 8-241–8-242 (ramiona)`, FORUM_PULSE, FORUM_RANDOM],
  },
  R4: {
    id: 'R4', kind: 'solution',
    title: 'Finał: zasilanie, masa i złącze naprawione',
    short: 'Bezpiecznik 25 A, obwody 143/150, piny wtyczki i przewody przy silniczku.',
    graphic: 'zlacze',
    sections: [
      {
        heading: 'Naprawa obwodów',
        steps: [
          'Bezpiecznik WIPER wymień tylko na 25 A i znajdź przyczynę spalenia, jeśli pali się ponownie.',
          'Przerwę w zasilaniu 143 (żółty) albo masie 150 (czarny) napraw lutem i termokurczem, nie skrętką na taśmę.',
          'Rozluźnione/nadpalone piny wtyczki wymień albo zastosuj złącze naprawcze; wiązkę podeprzyj, żeby nie wisiała na złączu.',
          'Powtórz pomiary pinów A–E i test funkcji przy poruszaniu wiązką.',
        ],
        bullets: [
          'Masa modułu idzie obwodem 150 do punktu G200 — skorodowany punkt masy daje objawy jak płytka.',
          'Pali bezpiecznik od razu po włączeniu: szukaj zwarcia, nie dokładaj większego bezpiecznika.',
        ],
      },
    ],
    partIds: ['zlacze-naprawcze'],
    toolNames: ['Multimetr i lampka próbna', 'Smar do przekładni i złączki termokurczliwe'],
    links: [L.schematy, L.rozruch, L.diagnoza],
    answers: [{ label: 'Test końcowy i profilaktyka', next: 'I4' }],
    sources: [`${GM4}, s. 8-222 (schemat), 8-224 (G200), 8-234–8-235 (diagnostyka)`, FORUM_FIX],
  },
  R5: {
    id: 'R5', kind: 'solution',
    title: 'Finał: manetka wymieniona',
    short: 'Tylko po pomiarach: rezystancja delay albo zwarcie sygnału potwierdziły manetkę.',
    graphic: 'uklad',
    sections: [
      {
        heading: 'Wymiana z głową',
        body: [
          'Manetka jest częścią przełącznika wielofunkcyjnego przy kolumnie kierownicy, razem z kierunkowskazami i często tempomatem. Manual odsyła do procedury wymiany przełącznika w rozdziale układu kierowniczego — przy poduszce powietrznej i sprężynie zegarowej nie improwizuj.',
        ],
        bullets: [
          'Dobierz wariant po tempomacie, regulacji kolumny i roczniku; zdjęcie starej manetki i złącza przed zakupem.',
          'Po wymianie: test delay z regulacją, spryskiwacz, kierunkowskazy, światła drogowe i tempomat.',
          'Bez doświadczenia przy kolumnie oddaj wymianę warsztatowi — diagnoza z tego przewodnika obniży rachunek.',
        ],
      },
    ],
    partIds: ['manetka'],
    links: [L.wnetrze, L.schematy, L.zamiennosc],
    answers: [
      { label: 'Test końcowy i profilaktyka', next: 'I4' },
      { label: 'Kiedy oddać do warsztatu?', next: 'I5' },
    ],
    sources: [`${GM4}, s. 8-235–8-237 (manetka w diagnostyce), 8-224 (lokalizacja)`],
  },
  R6: {
    id: 'R6', kind: 'solution',
    title: 'Finał: spryskiwacz działa — pompka, węże, dysze',
    short: 'Pompka w zbiorniczku, drożne dysze, szczelne wężyki, strumień na środek szyby.',
    graphic: 'uklad',
    sections: [
      {
        heading: 'Naprawa strony hydraulicznej',
        steps: [
          'Zbiorniczek: odepnij węże i wtyczki pompek, odkręć dwie śruby; pompki wyjmiesz ze zbiorniczka po jego zdjęciu.',
          'Wymień pompkę tylko, gdy ma zasilanie i masę, a nie pracuje; uszczelkę pompki włóż na czysto, bez silikonu.',
          'Przepchaj dysze cienkim drutem/igłą od zewnątrz i sprawdź wężyki na całej długości, zwłaszcza przy zawiasach maski i ramionach.',
          'Montaż: śruby zbiorniczka 6 N·m, test spryskiwacza przodu i tyłu osobno.',
        ],
        bullets: [
          'Zimą płyn letni zamarza w dyszach i wężykach — objaw jak martwa pompka, przyczyna w zbiorniczku.',
          'Słaby strumień z jednej dyszy to zwykle dysza, nie pompka.',
        ],
      },
    ],
    partIds: ['pompka-przednia', 'pompka-tylna'],
    links: [L.pojemnosci, L.eksploatacja, L.momenty],
    answers: [{ label: 'Test końcowy i profilaktyka', next: 'I4' }],
    sources: [`${GM4}, s. 8-240–8-241 (zbiorniczek i pompka), 8-233 (diagnostyka)`],
  },
  R7: {
    id: 'R7', kind: 'solution',
    title: 'Finał: pióra i ramiona — cicha, czysta szyba',
    short: 'Nowe pióra 18 cali, docisk w normie, guma w osi, szyba odtłuszczona.',
    graphic: 'mechanika',
    sections: [
      {
        heading: 'Komplet na chatter i smugi',
        steps: [
          'Wymień pióra parami; hak ramienia ma zatrzasnąć się na sworzniu pióra bez luzu.',
          'Docisk ramienia poza 7,8–9,5 N albo skorodowana sprężyna: wymień ramię, nie doginaj go na siłę.',
          'Umyj szybę do tafli wody i przetrzyj gumę płynem spryskiwacza.',
          'Test na mokrej szybie w LO i HI: bez przeskakiwania, stukania i pasów brudu.',
        ],
        bullets: [
          'Ramiona zakładaj na znaki z taśmy; po teście parkowania popraw ustawienie o jeden ząb wielowypustu, jeśli trzeba.',
          'Tylne pióro 14 cali wymieniaj razem z kontrolą docisku tylnego ramienia.',
        ],
      },
    ],
    partIds: ['pioro-przednie', 'pioro-tylne', 'ramie-przednie'],
    links: [L.eksploatacja, L.pojemnosci],
    answers: [{ label: 'Test końcowy i profilaktyka', next: 'I4' }],
    sources: [`${GM4}, s. 8-239 (docisk i guma), 8-243–8-244 (pióra), 8-248 (chatter i czyszczenie)`],
  },
  R8: {
    id: 'R8', kind: 'solution',
    title: 'Finał: transmisja bez luzów',
    short: 'Cięgna i osie pod podszybiem: luzy usunięte, momenty 7 i 5 N·m, zakres ruchu równy.',
    graphic: 'mechanika',
    sections: [
      {
        heading: 'Wymiana transmisji (s. 8-246–8-247)',
        steps: [
          'Zdejmij ramiona na znaki i kratkę podszybia.',
          'Poluzuj nakrętki cięgien na korbie silniczka i zdejmij cięgna; zaznacz prawe i lewe.',
          'Odkręć śruby transmisji do grodzi i wyjmij zespół; obejrzyj przeguby i tuleje osi.',
          'Montaż: śruby transmisji 7 N·m, cięgna na korbę (prawe bliżej silniczka), nakrętki 5 N·m.',
          'Ramiona na znaki, test zakresu ruchu i parkowania.',
        ],
        bullets: [
          'Stukanie tylko w jednym skrajnym położeniu to często luz jednego przegubu — wymiana kompletu kończy temat na lata.',
          'Przy okazji wyczyść podszybie z liści: woda ma odpływać, nie stać przy silniczku.',
        ],
      },
    ],
    partIds: ['transmisja', 'silniczek-przedni'],
    links: [L.momenty, L.zamiennosc, L.gdzieKupic],
    answers: [{ label: 'Test końcowy i profilaktyka', next: 'I4' }],
    sources: [`${GM4}, s. 8-246–8-247 (Wiper Transmission Replacement)`],
  },
  R9: {
    id: 'R9', kind: 'solution',
    title: 'Finał: tylna wycieraczka działa',
    short: 'Silniczek/moduł, przełącznik i pompka tyłu przetestowane osobno, parkowanie przy krawędzi.',
    graphic: 'mechanika',
    sections: [
      {
        heading: 'Naprawa tyłu SUV',
        steps: [
          'Silniczek: zdejmij ramię, pokrywę na czterech zaczepach, odepnij wtyczkę, odkręć śrubę i nakrętkę na szybie klapy.',
          'Montaż: podkładka, dystans i nakrętka wałka 6 N·m, śruba silniczka 6 N·m, ramię równolegle do krawędzi szyby w parkowaniu.',
          'Przełącznik podejrzewaj, gdy odpięcie go zatrzymuje samoczynną pracę; moduł, gdy sygnały dobre, a silniczek wariuje.',
          'Test: DELAY z pauzą ok. 9 s, ON ciągły, spryskiwacz z pracą ok. 6 s po puszczeniu, OFF z parkowaniem.',
        ],
        bullets: [
          'Zablokowana lodem tylna wycieraczka wyłączy się termicznie i wróci po ostygnięciu — nie wymieniaj silniczka po jednym mroźnym poranku.',
          'Wężyk spryskiwacza tyłu idzie przez klapę: nieszczelność moczy tapicerkę, nie szybę.',
        ],
      },
    ],
    partIds: ['silniczek-tylny', 'pompka-tylna', 'pioro-tylne'],
    links: [L.schematy, L.momenty, L.eksploatacja],
    answers: [{ label: 'Test końcowy i profilaktyka', next: 'I4' }],
    sources: [`${GM4}, s. 8-248–8-252 (tylne ramię, pióro, silniczek), 8-238–8-239 (diagnostyka)`],
  },
  I4: {
    id: 'I4', kind: 'info',
    title: 'Test końcowy i profilaktyka',
    short: 'Pełny test funkcji, jazda próbna na drganiach, wiązka podparta, pióra i płyn na sezon.',
    graphic: 'uklad',
    sections: [
      {
        heading: 'Zamknięcie naprawy',
        steps: [
          'Mokra szyba, test funkcji: spryskiwacz, delay z regulacją, LO, HI, OFF, MIST — wszystko jak w manualu.',
          'Jazda próbna po nierównościach z delay: objaw nie wraca.',
          'Wiązka przy silniczku podparta tak, by nie wisiała na złączu płytki — to ona wyrywała luty.',
          'Płyn spryskiwacza na sezon, dysze drożne, pióra bez pęknięć gumy.',
        ],
        bullets: [
          'Zapisz datę i zakres naprawy w historii auta; następny właściciel podziękuje.',
          'Objaw wraca po tygodniach: wróć do pomiarów złącza przy poruszaniu wiązką, nie do zakupów.',
        ],
      },
    ],
    links: [L.diagnoza, L.eksploatacja, L.usterki],
    answers: [
      { label: 'Kiedy oddać do warsztatu?', next: 'I5' },
    ],
    sources: [`${GM4}, s. 8-232 (test funkcji)`, FORUM_FIX],
  },
  I5: {
    id: 'I5', kind: 'info',
    title: 'Kiedy oddać do warsztatu',
    short: 'Kolumna z poduszką, zwarcia palące bezpiecznik, brak lutownicy i czasu — z diagnozą taniej.',
    graphic: 'zlacze',
    sections: [
      {
        heading: 'Granice samodzielnej naprawy',
        bullets: [
          'Wymiana manetki przy kolumnie z poduszką powietrzną i sprężyną zegarową — bez doświadczenia warsztat.',
          'Bezpiecznik pali się od razu albo wiązka jest stopiona: elektryk samochodowy, nie większy bezpiecznik.',
          'Nie masz lutownicy ani wprawy: przelutowanie płytki to dla elektronika kilkanaście minut, a płytka jest mała i wyjmowalna.',
          'Zabierz do warsztatu wyniki testu funkcji i pomiarów pinów — diagnoza z tego przewodnika skraca płatne godziny.',
        ],
        body: [
          'Wycieraczki to wyposażenie bezpieczeństwa: jeśli nie parkują albo nie działają w deszczu, nie odkładaj naprawy na „kiedyś”. Płytka zwykle wraca do życia za grosze.',
        ],
      },
    ],
    links: [L.diagnoza, L.gdzieKupic, L.wnetrze],
    answers: [],
    sources: [`${GM4}, s. 8-232–8-239 (diagnostyka)`, FORUM_RANDOM],
  },
};
