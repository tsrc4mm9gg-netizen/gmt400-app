import type { GuideGraphic, GuideNode, GuidePart, GuideTool, GuideValue } from './guide-tree';

/**
 * Przewodnik Elektryka i masy GMT400 — drzewko decyzyjne.
 * Zakres: masy, kable główne, spadki napięcia, szalone wskazówki i licznik,
 * pobór spoczynkowy, bezpieczniki/fusible links i wiązki.
 * Granica: akumulator, rozrusznik i alternator jako podzespoły opisuje
 * przewodnik /poradniki/rozruch-ladowanie — tu tylko ich obwody i masy.
 * Fakty: źródła otwarte w sesji budowy 25.12.2026 (patrz sources węzłów
 * i sekcja Źródła na stronie). Forum streszczone własnymi słowami.
 * Części: wyłącznie wyszukiwanie Amazon z tagiem gmt400pl-20,
 * bez ASIN i bez cen (nie zweryfikowano konkretnych produktów).
 */

export const ELEKTRYKA_GRAPHICS: Record<string, GuideGraphic> = {
  'mapa-mas': {
    id: 'mapa-mas', src: '/elektryka-illustrations/mapa-mas.svg',
    alt: 'Schemat blueprint GMT400 z boku: akumulator, masa do bloku silnika, taśma głowica–ściana grodziowa, ściana–rama, kabina–rama i masa tylna przy zbiorniku oraz światłach',
    plate: 'Plansza 1', view: 'Mapa głównych mas',
    caption: 'Schemat poglądowy (ilustracja techniczna, nie zdjęcie). Silnik, kabina, rama i akumulator mają być połączone w jeden układ — brak jednego ogniwa zmusza prąd do dróg zastępczych.',
    legend: ['Akumulator minus → blok silnika (kabel główny)', 'Tył głowicy → kołek ściany grodziowej (taśma pleciona)', 'Ściana grodziowa / kabina → rama', 'Masa tylna: zbiornik paliwa i światła przy ramie / skrzyni'],
  },
  'spadek-napiecia': {
    id: 'spadek-napiecia', src: '/elektryka-illustrations/spadek-napiecia.svg',
    alt: 'Schemat blueprint pomiaru spadku napięcia: multimetr między biegunem minus akumulatora a blokiem silnika przy obciążonym obwodzie, z zaznaczoną granicą 0,1–0,2 V',
    plate: 'Plansza 2', view: 'Test spadku napięcia pod obciążeniem',
    caption: 'Schemat poglądowy (ilustracja techniczna, nie zdjęcie). Mierzysz napięcie tracone na odcinku, gdy prąd faktycznie płynie — bez obciążenia nawet skorodowana masa pokaże 0,00 V.',
    legend: ['Sondy obejmują badany odcinek (np. biegun minus → blok)', 'Obwód włączony: rozruch, światła albo dmuchawa', 'Jedno połączenie: cel ≤0,1 V; cała droga masy: ≤0,2 V', 'Wysoki wynik: przesuwaj sondę i zawężaj odcinek'],
  },
  'licznik-zasilanie': {
    id: 'licznik-zasilanie', src: '/elektryka-illustrations/licznik-zasilanie.svg',
    alt: 'Schemat blueprint licznika GMT400: zasilanie stałe i po zapłonie, masa deski, sygnały czujników oraz wyświetlacz przebiegu i PRNDL',
    plate: 'Plansza 3', view: 'Licznik: zasilanie, masa, sygnały',
    caption: 'Schemat poglądowy (ilustracja techniczna, nie zdjęcie). Kilka wskazówek szalejących naraz to zwykle wspólne zasilanie/masa albo sam licznik, a nie kilka czujników jednocześnie.',
    legend: ['Zasilanie stałe (pamięć / przebieg) i po zapłonie', 'Masa deski rozdzielczej i wtyczka licznika', 'Sygnały: paliwo, temperatura, ciśnienie oleju, prędkość', 'Wyświetlacz przebiegu/PRNDL: zimne luty dają zaniki'],
  },
  'pobor-spoczynkowy': {
    id: 'pobor-spoczynkowy', src: '/elektryka-illustrations/pobor-spoczynkowy.svg',
    alt: 'Schemat blueprint pomiaru poboru spoczynkowego: amperomierz szeregowo przy biegunie minus akumulatora, uśpione moduły i bezpieczniki do zawężania obwodu',
    plate: 'Plansza 4', view: 'Pobór spoczynkowy (parasitic draw)',
    caption: 'Schemat poglądowy (ilustracja techniczna, nie zdjęcie). Pomiar szeregowo przy minusie, po uśpieniu modułów; nigdy nie kręć rozrusznikiem z miernikiem wpiętym szeregowo.',
    legend: ['Amperomierz szeregowo, zakres 10 A na start', 'Czekaj na uśpienie: minuty, czasem dłużej', 'Orientacyjnie ≤50 mA; powyżej szukaj obwodu', 'Zawężaj spadkiem napięcia na bezpiecznikach'],
  },
};

export const ELEKTRYKA_PARTS: GuidePart[] = [
  { id: 'tasma-masowa', name: 'Taśma masowa pleciona (engine ground strap)', number: 'ground strap braided', fitment: 'długość i oczka zmierz na aucie; głowica–ściana grodziowa i kabina–rama', search: 'braided ground strap engine to firewall GM truck', note: 'Wymieniaj na nie cieńszą niż fabryczna; końcówki na goły metal.' },
  { id: 'kabel-minus', name: 'Kabel minus akumulatora side-post', number: 'battery cable side post', fitment: 'długość, przekrój i końcówki wg rocznika/silnika; diesel ma inny układ', search: 'side post battery negative cable GM truck 1999', note: 'Korozja potrafi iść pod izolacją — sam wygląd z zewnątrz nie wystarcza.' },
  { id: 'sruby-side-post', name: 'Śruby i podkładki klem side-post', number: 'side post terminal bolts', fitment: 'gwint calowy GM; nie dokręcaj na siłę w ołów akumulatora', search: 'GM side post battery terminal bolt kit', note: 'Zerwany / skorodowany styk side-post imituje martwy akumulator.' },
  { id: 'zestaw-big3', name: 'Zestaw kabli 4 AWG (tzw. Big 3)', number: '4 AWG ground cable kit', fitment: 'opcjonalne wzmocnienie mas i ładowania; trasa i zabezpieczenie jak fabryczne', search: '4 AWG battery ground cable kit truck', note: 'Nie zastępuje naprawy skorodowanych punktów; plus zawsze z zabezpieczeniem.' },
  { id: 'fusible-link', name: 'Przewód bezpiecznikowy (fusible link)', number: 'fusible link wire', fitment: 'przekrój dobierz do chronionego obwodu wg schematu rocznika', search: 'fusible link wire automotive replacement', note: 'NIEPEWNOŚĆ: przekrój i miejsce zależą od rocznika — potwierdź w schemacie, nie zgaduj.' },
  { id: 'koncowki-oczkowe', name: 'Końcówki oczkowe + koszulki termokurczliwe z klejem', number: 'ring terminals heat shrink', fitment: 'przekrój przewodu i średnica śruby punktu masy', search: 'copper ring terminals adhesive heat shrink kit', note: 'Zaciskaj właściwą zaciskarką; lut sam nie zastępuje zacisku.' },
  { id: 'smar-dielektryczny', name: 'Smar dielektryczny / zabezpieczenie styków', number: 'dielectric grease', fitment: 'po oczyszczeniu i dokręceniu styku, nie zamiast czyszczenia', search: 'dielectric grease electrical connections', note: 'Smar na brudny styk konserwuje brud, nie naprawia masy.' },
  { id: 'zarowki-licznika', name: 'Żarówki podświetlenia licznika', number: 'instrument cluster bulbs', fitment: 'typ i oprawki wg rocznika licznika; LED zmienia jasność i ściemnianie', search: 'GM truck instrument cluster bulbs 1995 1999', note: 'Część licznika ciemna nocą to zwykle żarówki, nie masa.' },
];

export const ELEKTRYKA_TOOLS: GuideTool[] = [
  { name: 'Multimetr cyfrowy (mV DC)', search: 'digital multimeter automotive millivolt', note: 'Podstawa: spadki napięcia i pobór spoczynkowy; zakres 10 A z bezpiecznikiem.' },
  { name: 'Cęgi prądowe DC (mA–A)', search: 'DC clamp meter milliamps automotive', note: 'Pobór i prądy bez rozpinania obwodu; rozdzielczość mA do spoczynkowego.' },
  { name: 'Próbnik napięcia (test light)', search: 'automotive test light 12v', note: 'Szybkie „jest/nie ma”, ale nie zastąpi pomiaru spadku pod obciążeniem.' },
  { name: 'Szczotka druciana i papier ścierny', search: 'wire brush battery terminal cleaner', note: 'Czyszczenie punktów masy do gołego, jasnego metalu.' },
  { name: 'Zaciskarka do końcówek kablowych', search: 'battery cable lug crimper tool', note: 'Prawidłowy zacisk końcówek oczkowych i kabli głównych.' },
  { name: 'Opalarka do koszulek termokurczliwych', search: 'heat gun heat shrink tubing', note: 'Uszczelnienie napraw wiązki; uważaj na izolację sąsiednich przewodów.' },
  { name: 'Długie przewody pomiarowe z krokodylkami', search: 'multimeter test leads alligator clips long', note: 'Pomiar spadku od bieguna akumulatora do odległego punktu masy.' },
];

export const ELEKTRYKA_VALUES: GuideValue[] = [
  { label: 'Spadek na jednym połączeniu / masie', value: 'cel ≤0,1 V pod obciążeniem; >0,2 V = czyść / naprawiaj', source: 'praktyka diagnostyczna otwarta w sesji (limity warsztatowe, nie specyfikacja GM)' },
  { label: 'Spadek całej drogi masy (odbiornik → minus)', value: '≤0,2 V pod obciążeniem', source: 'praktyka diagnostyczna otwarta w sesji' },
  { label: 'Masa silnika przy rozruchu (blok → biegun minus)', value: '≤0,2 V podczas kręcenia', source: 'praktyka diagnostyczna otwarta w sesji' },
  { label: 'Plus rozrusznika (biegun plus → zacisk rozrusznika)', value: '≤0,5 V podczas kręcenia', source: 'praktyka diagnostyczna otwarta w sesji; sam rozrusznik: przewodnik rozruchu' },
  { label: 'Pobór spoczynkowy po uśpieniu', value: 'orientacyjnie ≤50 mA; >50 mA szukaj obwodu (50 mA ≈ 1,2 Ah/dobę)', source: 'materiały o parasitic draw otwarte w sesji; limit rocznika potwierdź w manualu' },
  { label: 'Ładowanie na zegarach (granica przewodników)', value: 'silnik pracuje: kontrolka gaśnie, ok. 13–16 V także pod obciążeniem przy 2500 obr./min', source: 'GM 1999 tom 2, s. 6-748 — za przewodnikiem Rozruch i ładowanie' },
  { label: 'Spadki w teście alternatora pod obciążeniem', value: 'B+–akumulator i obudowa–masa poniżej 0,5 V w teście obciążeniowym', source: 'GM 1999 tom 2, s. 6-761 — za przewodnikiem Rozruch i ładowanie' },
  { label: 'Moment klem akumulatora', value: '15 N·m (nie przeciągaj śrub side-post)', source: 'GM 1999 tom 2 — za przewodnikiem Rozruch i ładowanie' },
];

const SRC_FORUM = 'Forum gmt400.com, wątek o „szalejącym” aucie i masach (opinie właścicieli, streszczone własnymi słowami, sesja 25.12.2026)';
const SRC_DROP = 'Materiały diagnostyczne o teście spadku napięcia otwarte w sesji 25.12.2026 (limity warsztatowe ≤0,1/0,2/0,5 V)';
const SRC_GAUGES = 'Materiały o szalejących wskazówkach Chevy i licznikach GMT400 otwarte w sesji 25.12.2026';
const SRC_DRAW = 'Materiały o pomiarze poboru spoczynkowego otwarte w sesji 25.12.2026 (≤50 mA orientacyjnie)';
const SRC_ROZRUCH = 'Przewodnik Rozruch i ładowanie na tej stronie (GM 1999 tom 2: s. 6-748, 6-761)';

export const ELEKTRYKA_START = 'S';

export const ELEKTRYKA_NODES: Record<string, GuideNode> = {
  S: {
    id: 'S', kind: 'start', title: 'Co robi elektryka Twojego GMT400?', short: 'Wybierz objaw — masy i kable sprawdzamy pomiarem, nie wymianą części na ślepo.',
    graphic: 'mapa-mas',
    sections: [
      { heading: 'Zasada tego przewodnika', body: [
        'W GMT400 rama, kabina, silnik i akumulator tworzą jeden układ powrotu prądu. Skorozowana albo brakująca masa zmusza prąd do dróg zastępczych: wskazówki szaleją, światła świecą przez inne żarówki, rozrusznik klika mimo dobrego akumulatora. Objawy wyglądają na kilka usterek naraz, a przyczyna bywa jedna.',
        'Granica zakresu: akumulator, rozrusznik i alternator jako podzespoły oraz ich testy obciążeniowe opisuje przewodnik Rozruch i ładowanie. Tutaj diagnozujemy obwody: masy, kable, spadki napięcia, licznik, pobór spoczynkowy i wiązki.',
      ] },
      { heading: 'Zanim zaczniesz', bullets: [
        'Najpierw napięcie akumulatora i ładowanie — słabe zasilanie imituje awarię licznika i modułów.',
        'Mierz spadek napięcia pod obciążeniem; test omomierzem na martwym obwodzie potrafi pokazać „dobrą” masę, która siada pod prądem.',
        'Przy pracy przy kablach głównych odłącz najpierw minus; plus side-post łatwo zewrzeć kluczem o nadwozie.',
      ] },
    ],
    links: [
      { href: '/poradniki/rozruch-ladowanie', label: 'Przewodnik: rozruch i ładowanie' },
      { href: '/diagnoza', label: 'Diagnoza objawów' },
      { href: '/schematy/bezpieczniki', label: 'Bezpieczniki' },
    ],
    answers: [
      { label: 'Wskazówki szaleją / licznik gaśnie lub kłamie', next: 'A1' },
      { label: 'Słabo kręci / klika, a akumulator jest dobry', next: 'A2' },
      { label: 'Światła przygasają, migają albo świecą „przez inne”', next: 'A3' },
      { label: 'Akumulator rozładowuje się na postoju', next: 'A4' },
      { label: 'Jeden obwód martwy / pali bezpiecznik', next: 'A5' },
      { label: 'Problemy po wymianie silnika, skrzyni albo swapie', next: 'A6' },
      { label: 'Radio szumi, okna wolne, akcesoria kapryszą', next: 'A7' },
      { label: 'Jak działają masy i gdzie ich szukać?', next: 'O1' },
    ],
    sources: [SRC_FORUM, SRC_DROP, SRC_ROZRUCH],
  },
  A1: {
    id: 'A1', kind: 'question', title: 'Szalone wskazówki i licznik', short: 'Kilka wskazówek naraz = wspólne zasilanie/masa albo licznik; jedna = czujnik i jego obwód.',
    graphic: 'licznik-zasilanie',
    sections: [
      { heading: 'Rozdziel objaw', bullets: [
        'Kilka wskazówek skacze razem, licznik gaśnie i wraca, wyświetlacz przebiegu/PRNDL zanika: wspólne zasilanie, masa deski, wtyczka albo zimne luty licznika.',
        'Jedna wskazówka kłamie (np. tylko paliwo albo tylko temperatura): najpierw czujnik, jego masa i przewód sygnałowy.',
        'Wskazówki i światła migają razem: najpierw ładowanie i masy główne, nie licznik.',
        'Pomaga puknięcie w deskę: luźna wtyczka albo zimny lut — to wskazówka diagnostyczna, nie naprawa.',
      ] },
      { heading: 'Porównaj z rzeczywistością', body: ['Jeśli skaner pokazuje normalną temperaturę, a wskazówka leży na czerwonym, czujnik PCM może być zdrowy, a problem siedzi w obwodzie wskazówki albo liczniku. Jeśli skaner i wskazówka kłamią tak samo, szukaj w czujniku i jego masie. Pamiętaj: wskazówka temperatury i czujnik PCM to w wielu rocznikach osobne czujniki.'] },
    ],
    links: [{ href: '/kody-obd', label: 'Kody OBD' }, { href: '/poradniki/wnetrze', label: 'Przewodnik: wnętrze' }],
    answers: [
      { label: 'Sprawdź zasilanie i masę licznika', next: 'C4' },
      { label: 'Kłamie tylko wskazówka paliwa', next: 'C5' },
      { label: 'Migają też światła / napięcie niestabilne', next: 'C9' },
      { label: 'Plan: szalone wskazówki', next: 'R1' },
    ],
    sources: [SRC_GAUGES],
  },
  A2: {
    id: 'A2', kind: 'question', title: 'Słaby rozruch mimo dobrego akumulatora', short: 'Kable główne i masa silnika potrafią ukraść wolty, których rozrusznikowi brakuje.',
    graphic: 'spadek-napiecia',
    sections: [
      { heading: 'Najpierw granica przewodników', body: ['Test akumulatora, rozrusznika i alternatora robi przewodnik Rozruch i ładowanie. Tutaj sprawdzasz tylko drogę prądu: bieguny side-post, kabel plus do rozrusznika, kabel minus do bloku i taśmy masowe. Skorozowany styk side-post albo korozja pod izolacją kabla dają klikanie i wolne kręcenie przy zdrowym akumulatorze.'] },
    ],
    links: [{ href: '/poradniki/rozruch-ladowanie', label: 'Przewodnik: rozruch i ładowanie' }],
    answers: [
      { label: 'Metoda: test spadku napięcia', next: 'C1' },
      { label: 'Klemy side-post i kable główne', next: 'C2' },
      { label: 'Plan: masy główne', next: 'R2' },
    ],
    sources: [SRC_DROP, SRC_ROZRUCH],
  },
  A3: {
    id: 'A3', kind: 'question', title: 'Światła przygasają, migają, świecą „przez inne”', short: 'Żarówka bez masy szuka powrotu przez inne obwody — stąd świecenie połową mocy i dziwne kombinacje.',
    sections: [
      { heading: 'Czytaj objaw', bullets: [
        'Jedna lampa słabsza, kierunkowskaz zmienia jasność pozycji: masa tej lampy / skrzyni / nadwozia.',
        'Wszystko przygasa przy dmuchawie, ogrzewaniu szyby albo na wolnych obrotach: ładowanie i masy główne (C9, C3).',
        'Tył kaprysi, przyczepa dokłada objawy: masa tylna przy ramie i gniazdo przyczepy (C10).',
        'Reflektory słabe mimo dobrych żarówek: spadek na plusie i masie reflektora pod obciążeniem; modyfikacja 4-Hi ma własny przewodnik.',
      ] },
    ],
    links: [{ href: '/poradniki/swiatla-4hi', label: 'Przewodnik: światła 4-Hi' }],
    answers: [
      { label: 'Masy główne silnik–rama–kabina', next: 'C3' },
      { label: 'Masa tylna, światła i przyczepa', next: 'C10' },
      { label: 'Ładowanie: granica i spadki B+', next: 'C9' },
      { label: 'Plan: światła tył i przyczepa', next: 'R7' },
    ],
    sources: [SRC_FORUM, SRC_DROP],
  },
  A4: {
    id: 'A4', kind: 'question', title: 'Akumulator rozładowuje się na postoju', short: 'Najpierw wyklucz akumulator i ładowanie, potem mierz pobór spoczynkowy po uśpieniu modułów.',
    graphic: 'pobor-spoczynkowy',
    sections: [
      { heading: 'Kolejność ma znaczenie', body: ['Akumulator, który nie trzyma ładunku, wygląda dokładnie jak pobór spoczynkowy. Naładuj go, sprawdź ładowanie w przewodniku rozruchu, a dopiero potem mierz pobór. Orientacyjnie po uśpieniu cel to ≤50 mA; 50 mA zjada ok. 1,2 Ah na dobę, a 1 A potrafi unieruchomić auto w dzień–dwa.'] },
    ],
    links: [{ href: '/poradniki/rozruch-ladowanie', label: 'Przewodnik: rozruch i ładowanie' }],
    answers: [
      { label: 'Pomiar poboru spoczynkowego krok po kroku', next: 'C6' },
      { label: 'Plan: pobór spoczynkowy', next: 'R4' },
    ],
    sources: [SRC_DRAW, SRC_ROZRUCH],
  },
  A5: {
    id: 'A5', kind: 'question', title: 'Jeden obwód martwy albo pali bezpiecznik', short: 'Bezpiecznik, przekaźnik, fusible link, złącze, przetarty przewód — w tej kolejności, z pomiarem.',
    sections: [
      { heading: 'Dwa różne objawy', bullets: [
        'Bezpiecznik cały, obwód martwy: brak zasilania przed bezpiecznikiem, fusible link, przekaźnik, złącze albo masa odbiornika.',
        'Bezpiecznik pali od razu: zwarcie do masy — nie wkładaj większego; szukaj przetarcia wiązki i uszkodzonego odbiornika.',
        'Całe auto martwe przy dobrym akumulatorze: klemy side-post, kabel główny albo fusible link przy rozruszniku / skrzynce.',
        'Fusible link potrafi wyglądać dobrze, a być przerwany w środku albo miękki i rozciągnięty pod izolacją.',
      ] },
    ],
    links: [{ href: '/schematy/bezpieczniki', label: 'Bezpieczniki' }],
    answers: [
      { label: 'Bezpieczniki, przekaźniki i fusible links', next: 'C7' },
      { label: 'Wiązki, złącza i przetarcia', next: 'C8' },
      { label: 'Plan: martwy obwód', next: 'R5' },
    ],
    sources: [SRC_DROP],
  },
  A6: {
    id: 'A6', kind: 'question', title: 'Problemy po wymianie silnika / skrzyni / swapie', short: 'Brakująca albo przeniesiona masa po naprawie to klasyka: auto „szaleje” bez jednej wyraźnej usterki.',
    graphic: 'mapa-mas',
    sections: [
      { heading: 'Co zwykle ginie przy naprawie', bullets: [
        'Taśma tył głowicy → ściana grodziowa i taśma ściana → rama zostają odkręcone albo lądują na lakierze.',
        'Masy wiązki silnika przykręcone w inne miejsce niż fabryczne: na forum właściciele podkreślają, by masy głowicy zostawały na głowicy, kolektora na kolektorze, bloku na bloku — przeniesienie zmienia drogę powrotu i potrafi dać objawy nie do namierzenia.',
        'Brak masy skrzyni / silnika po zmianie poduszek: prąd szuka drogi m.in. przez linki i łożyska; forum ostrzega, że zła masa potrafi szkodzić skrzyni.',
        'Po swapie (np. LS) masy PCM i czujników muszą iść dokładnie wg schematu dawcy — własny przewodnik LS swap.',
      ] },
    ],
    links: [{ href: '/poradniki/ls-swap', label: 'Przewodnik: LS swap' }, { href: '/poradniki/zamiennosc', label: 'Przewodnik: zamienność' }],
    answers: [
      { label: 'Mapa punktów masy', next: 'O2' },
      { label: 'Czyszczenie i odtworzenie mas', next: 'C3' },
      { label: 'Plan: po naprawie / swapie', next: 'R6' },
    ],
    sources: [SRC_FORUM],
  },
  A7: {
    id: 'A7', kind: 'question', title: 'Radio szumi, okna wolne, akcesoria kapryszą', short: 'Wspólna masa deski i drzwi oraz spadki na zasilaniu robią objawy „niepowiązane”.',
    sections: [
      { heading: 'Typowe tropy', bullets: [
        'Szum radia rosnący z obrotami: masa radia / anteny i taśmy silnik–kabina; brak taśm potrafi dać zakłócenia, które znikają po ich odtworzeniu.',
        'Wolne szyby i słaba dmuchawa: spadek na zasilaniu i masie pod obciążeniem, nie od razu silnik podnośnika.',
        'Kilka akcesoriów gaśnie razem: wspólny bezpiecznik, przekaźnik, masa deski albo złącze w słupku/drzwiach.',
        'Objaw zależy od otwarcia drzwi: wiązka w przelotce drzwi — przetarte przewody.',
      ] },
    ],
    links: [{ href: '/poradniki/drzwi', label: 'Przewodnik: drzwi' }, { href: '/poradniki/wnetrze', label: 'Przewodnik: wnętrze' }, { href: '/poradniki/hvac', label: 'Przewodnik: HVAC' }],
    answers: [
      { label: 'Wiązki, złącza i przetarcia', next: 'C8' },
      { label: 'Masy główne i masa deski', next: 'C3' },
      { label: 'Bezpieczniki i przekaźniki', next: 'C7' },
    ],
    sources: [SRC_FORUM, SRC_DROP],
  },
  O1: {
    id: 'O1', kind: 'info', title: 'Jak działa masa w GMT400', short: 'Masa to droga powrotu prądu do akumulatora — połowa każdego obwodu, nie „dodatkowy kabelek”.',
    graphic: 'mapa-mas',
    sections: [
      { heading: 'Model w głowie', body: [
        'Prąd wypływa z plusa, wykonuje pracę w odbiorniku i wraca do minusa przez masę: blok silnika, taśmy, kabinę, ramę i kabel minus. Każdy skorodowany styk na tej drodze działa jak opornik: zabiera wolty odbiornikowi i podnosi potencjał „masy” ponad zero, więc czujniki i licznik mierzą względem fałszywego punktu odniesienia.',
        'Dlatego słaba masa daje objawy w kilku układach naraz i dlatego test spadku napięcia pod obciążeniem jest dowodem, a oględziny i omomierz tylko wskazówką.',
      ] },
      { heading: 'Zasady, które oszczędzają czas', bullets: [
        'Nie przenoś mas wiązki w „wygodniejsze” miejsce — fabryczny punkt jest częścią projektu obwodu.',
        'Dodatkowa taśma nie naprawi skorodowanego punktu; najpierw czysty metal i pewny docisk.',
        'Po czyszczeniu zabezpiecz styk z zewnątrz; smar dielektryczny idzie po montażu, nie między brudne powierzchnie.',
      ] },
    ],
    links: [{ href: '/poradniki/tips-tricks', label: 'Przewodnik: Tips & tricks' }],
    answers: [
      { label: 'Mapa punktów masy', next: 'O2' },
      { label: 'Metoda: test spadku napięcia', next: 'C1' },
      { label: 'Mity o masach', next: 'M1' },
      { label: 'Wróć do objawów', next: 'S' },
    ],
    sources: [SRC_FORUM, SRC_DROP],
  },
  O2: {
    id: 'O2', kind: 'info', title: 'Mapa głównych punktów masy', short: 'Akumulator–blok, głowica–ściana, ściana–rama, kabina–rama, tył przy zbiorniku i światłach.',
    graphic: 'mapa-mas',
    sections: [
      { heading: 'Punkty do sprawdzenia w pierwszej kolejności', bullets: [
        'Minus akumulatora → blok silnika (kabel główny, droga rozrusznika i alternatora).',
        'Minus / pomocniczy przewód → nadwozie przy wsporniku chłodnicy lub błotniku (światła przednie).',
        'Tył głowicy (zwykle pasażera) → kołek ściany grodziowej: taśma pleciona.',
        'Kołek ściany grodziowej → rama: druga taśma; razem łączą silnik, kabinę i ramę.',
        'Kabina / podłoga → rama oraz masy deski rozdzielczej pod deską.',
        'Tył: masa pompy i czujnika paliwa przy ramie, masa świateł tylnych przy skrzyni/nadwoziu, masa gniazda przyczepy.',
      ] },
      { heading: 'NIEPEWNOŚĆ roczników', body: ['Dokładne miejsca i oznaczenia (np. G101, G111) różnią się rocznikiem, silnikiem i nadwoziem. Traktuj mapę jako listę miejsc do odnalezienia na aucie i potwierdź w schemacie swojego rocznika; nie kopiuj lokalizacji z innego rocznika jako pewnika.'] },
    ],
    links: [{ href: '/narzedzia/rpo', label: 'Dekoder RPO' }, { href: '/poradniki/gdzie-kupic', label: 'Gdzie kupić części' }],
    answers: [
      { label: 'Czyszczenie mas krok po kroku', next: 'C3' },
      { label: 'Klemy i kable główne', next: 'C2' },
      { label: 'Masa tylna i przyczepa', next: 'C10' },
    ],
    sources: [SRC_FORUM],
  },
  C1: {
    id: 'C1', kind: 'check', title: 'Test spadku napięcia — metoda', short: 'Multimetr na V DC, obwód pod obciążeniem, sondy obejmują badany odcinek.',
    graphic: 'spadek-napiecia', level: 'z narzędziami',
    sections: [
      { heading: 'Procedura', steps: [
        'Naładuj akumulator; słabe zasilanie fałszuje każdy pomiar.',
        'Ustaw multimetr na napięcie stałe (zakres mV/V DC).',
        'Włącz obwód tak, by prąd płynął: kręcenie rozrusznikiem, światła, dmuchawa HI — zależnie od badanego odcinka.',
        'Sondy postaw na końcach odcinka, np. jedna na biegunie minus (sam ołów, nie klema), druga na bloku silnika.',
        'Odczytaj spadek: jedno połączenie cel ≤0,1 V, cała droga masy ≤0,2 V, masa silnika przy rozruchu ≤0,2 V, plus rozrusznika ≤0,5 V.',
        'Wynik za wysoki? Przesuwaj jedną sondę krokami (biegun→klema→końcówka→śruba→blok), aż spadek zniknie — ostatni krok to winowajca.',
      ] },
      { heading: 'Pułapki', bullets: [
        'Bez obciążenia wynik zawsze wyjdzie ok. 0 V — to nie dowód sprawności.',
        'Omomierz mierzy bez prądu roboczego; masa „0 Ω” potrafi siadać pod obciążeniem.',
        'Mierz na biegunie akumulatora, nie na klemie, inaczej ominiesz styk klema–biegun.',
      ] },
    ],
    toolNames: ['Multimetr cyfrowy (mV DC)', 'Długie przewody pomiarowe z krokodylkami'],
    answers: [
      { label: 'Spadek na kablach głównych / klemach', next: 'C2' },
      { label: 'Spadek na masach silnik–rama–kabina', next: 'C3' },
      { label: 'Spadek w obwodzie licznika', next: 'C4' },
    ],
    sources: [SRC_DROP],
  },
  C2: {
    id: 'C2', kind: 'check', title: 'Klemy side-post i kable główne', short: 'Styk side-post i korozja pod izolacją to najtańsze przyczyny „martwego” auta.',
    level: 'każdy',
    sections: [
      { heading: 'Oględziny i pomiar', steps: [
        'Odłącz minus jako pierwszy; przy side-post uważaj, by klucz nie zwarł plusa do nadwozia.',
        'Rozkręć styki side-post: biały/zielony nalot między klemą a biegunem czyść do jasnego metalu; sprawdź śruby i podkładki.',
        'Obejrzyj kable na całej długości: spuchnięta, sztywna izolacja i nalot przy końcówkach sugerują korozję pod izolacją.',
        'Po złożeniu zmierz spadek biegun→klema i biegun minus→blok przy kręceniu (C1).',
        'Dokręć klemy z wyczuciem (manual: 15 N·m); przeciągnięta śruba side-post niszczy gwint w ołowiu.',
      ] },
    ],
    partIds: ['kabel-minus', 'sruby-side-post', 'smar-dielektryczny'],
    toolNames: ['Szczotka druciana i papier ścierny', 'Multimetr cyfrowy (mV DC)'],
    answers: [
      { label: 'Plan: masy główne', next: 'R2' },
      { label: 'Dalej: taśmy masowe', next: 'C3' },
    ],
    sources: [SRC_DROP, SRC_ROZRUCH],
  },
  C3: {
    id: 'C3', kind: 'check', title: 'Masy silnik–rama–kabina: czyszczenie', short: 'Rozkręć, oczyść do gołego metalu, dokręć, zabezpiecz, zmierz spadek.',
    graphic: 'mapa-mas', level: 'każdy',
    sections: [
      { heading: 'Procedura dla każdego punktu', steps: [
        'Odłącz minus akumulatora.',
        'Rozkręć punkt masy; oczyść końcówkę, śrubę i miejsce na nadwoziu/ramie do jasnego metalu (usuń lakier i rdzę tylko w miejscu styku).',
        'Taśmę plecioną z urwanymi żyłami, sztywną od korozji albo z luźnymi końcówkami wymień, nie „ratuj” smarem.',
        'Złóż na suchy, czysty styk i dokręć pewnie; dopiero potem zabezpiecz z zewnątrz.',
        'Podłącz akumulator i zmierz spadek pod obciążeniem (C1): blok→minus, ściana grodziowa→minus, rama→minus.',
      ] },
      { heading: 'Kolejność punktów', body: ['Zacznij od mapy O2: minus–blok, głowica–ściana, ściana–rama, kabina–rama, masa deski. Rób wszystkie główne punkty w jednej sesji — naprawa połowy układu daje połowę efektu i objawy potrafią się tylko przesunąć.'] },
    ],
    partIds: ['tasma-masowa', 'koncowki-oczkowe', 'smar-dielektryczny'],
    toolNames: ['Szczotka druciana i papier ścierny', 'Multimetr cyfrowy (mV DC)'],
    answers: [
      { label: 'Plan: masy główne', next: 'R2' },
      { label: 'Objawy zostały: licznik', next: 'C4' },
      { label: 'Objawy zostały: tył auta', next: 'C10' },
    ],
    sources: [SRC_FORUM, SRC_DROP],
  },
  C4: {
    id: 'C4', kind: 'check', title: 'Licznik: zasilanie, masa, wtyczka', short: 'Stałe +12 V, +12 V po zapłonie i masa pod obciążeniem — zanim kupisz drugi licznik.',
    graphic: 'licznik-zasilanie', level: 'z narzędziami',
    sections: [
      { heading: 'Pomiary na wtyczce licznika', steps: [
        'Sprawdź bezpieczniki licznika/deski i ich gniazda — bezpiecznik tracący kontakt od wibracji resetuje wskazówki.',
        'Na wtyczce licznika (piny wg schematu rocznika — NIEPEWNOŚĆ bez schematu nie zgaduj pinów) zmierz zasilanie stałe i po zapłonie względem bieguna minus.',
        'Zmierz spadek na masie licznika: sonda na pinie masy wtyczki i na biegunie minus, zapłon włączony, światła i dmuchawa jako obciążenie; cel ≤0,1–0,2 V.',
        'Poruszaj wiązką i wtyczką przy włączonym zapłonie: reakcja wskazówek wskazuje złącze / zimny lut.',
        'Zasilanie i masa dobre, a kilka wskazówek dalej szaleje albo wyświetlacz zanika: podejrzany sam licznik (zimne luty, silniczki wskazówek) — R3.',
      ] },
      { heading: 'Uwaga o przebiegu', body: ['W tej generacji przebieg siedzi w liczniku (pamięć EEPROM), nie w PCM/BCM — używany licznik pokaże przebieg dawcy. Regeneracja własnego licznika omija ten problem; wymiana wymaga specjalisty od korekty przebiegu i dokumentacji.'] },
    ],
    partIds: ['zarowki-licznika'],
    toolNames: ['Multimetr cyfrowy (mV DC)', 'Próbnik napięcia (test light)'],
    links: [{ href: '/schematy/bezpieczniki', label: 'Bezpieczniki' }, { href: '/kody-obd', label: 'Kody OBD' }],
    answers: [
      { label: 'Plan: szalone wskazówki', next: 'R1' },
      { label: 'Plan: regeneracja / wymiana licznika', next: 'R3' },
      { label: 'Kłamie tylko paliwo', next: 'C5' },
    ],
    sources: [SRC_GAUGES],
  },
  C5: {
    id: 'C5', kind: 'check', title: 'Wskazówka paliwa kłamie / skacze', short: 'Najpierw masa przy ramie przy zbiorniku, potem czujnik poziomu, na końcu licznik.',
    level: 'z narzędziami',
    sections: [
      { heading: 'Kolejność', steps: [
        'Znajdź masę pompy i czujnika paliwa przy ramie (zwykle lewa podłużnica przy zbiorniku) i oczyść ją jak w C3 — to częsta i tania przyczyna skaczącej wskazówki.',
        'Sprawdź złącze przy zbiorniku: korozja i luźne piny dają skoki na wybojach i w zakrętach.',
        'Zmierz spadek na masie czujnika pod obciążeniem pompy; cel ≤0,1–0,2 V.',
        'Masa dobra, a wskazówka dalej skacze albo stoi na F/E: czujnik poziomu (ścieżka oporowa / pływak) albo silniczek wskazówki; kody P0461–P0464 w nowszych rocznikach wskazują obwód czujnika.',
        'Wymiana czujnika to zwykle opuszczenie zbiornika — nie rób tego przed pomiarem masy i złącza.',
      ] },
    ],
    partIds: ['koncowki-oczkowe', 'smar-dielektryczny'],
    toolNames: ['Multimetr cyfrowy (mV DC)', 'Szczotka druciana i papier ścierny'],
    links: [{ href: '/poradniki/paliwo-csfi', label: 'Przewodnik: paliwo CSFI' }, { href: '/kody-obd', label: 'Kody OBD' }],
    answers: [
      { label: 'Masa tylna i światła', next: 'C10' },
      { label: 'Plan: szalone wskazówki', next: 'R1' },
    ],
    sources: [SRC_GAUGES, SRC_FORUM],
  },
  C6: {
    id: 'C6', kind: 'check', title: 'Pomiar poboru spoczynkowego', short: 'Amperomierz szeregowo przy minusie, bez przerywania obwodu, po uśpieniu modułów.',
    graphic: 'pobor-spoczynkowy', level: 'z narzędziami',
    sections: [
      { heading: 'Procedura', steps: [
        'Naładuj akumulator i wyklucz ładowanie (przewodnik rozruchu). Wyłącz wszystko, zamknij drzwi, wyjmij kluczyk; lampkę podsufitki itp. uwzględnij w teście.',
        'Ustaw miernik na zakres 10 A DC. Podepnij przewody tak, by nie przerwać obwodu przy zdejmowaniu klemy minus (mostek / „make before break”) — przerwanie budzi moduły i restartuje oczekiwanie.',
        'Czekaj na uśpienie: od kilku minut do dłużej; odczyt spada schodkowo.',
        'Oceń wynik: orientacyjnie ≤50 mA dobrze; >50 mA szukaj obwodu. Nigdy nie włączaj zapłonu ani rozrusznika z miernikiem szeregowo — spalisz bezpiecznik miernika.',
        'Zawężaj spadkiem napięcia na bezpiecznikach (mV na bezpieczniku = płynący prąd) zamiast wyciągać je po kolei i budzić moduły; wyciąganie zostaw na potwierdzenie.',
        'Pobór w normie, a akumulator dalej pada: pobór okresowy (moduł budzi się później) albo sam akumulator.',
      ] },
    ],
    toolNames: ['Multimetr cyfrowy (mV DC)', 'Cęgi prądowe DC (mA–A)'],
    links: [{ href: '/schematy/bezpieczniki', label: 'Bezpieczniki' }],
    answers: [
      { label: 'Plan: pobór spoczynkowy', next: 'R4' },
      { label: 'Winny obwód znaleziony: wiązki i złącza', next: 'C8' },
    ],
    sources: [SRC_DRAW],
  },
  C7: {
    id: 'C7', kind: 'check', title: 'Bezpieczniki, przekaźniki, fusible links', short: 'Napięcie przed i za elementem pod obciążeniem mówi więcej niż oględziny.',
    level: 'z narzędziami',
    sections: [
      { heading: 'Bezpieczniki i przekaźniki', bullets: [
        'Mierz napięcie po obu stronach bezpiecznika przy włączonym obwodzie; spadek na bezpieczniku i gnieździe ma być bliski zeru.',
        'Skorozowane / rozgięte gniazda bezpieczników dają usterki od wibracji i temperatury.',
        'Przekaźnik: klik to nie dowód — zmierz spadek na stykach pod obciążeniem albo zamień z identycznym przekaźnikiem z mniej ważnego obwodu.',
        'Pali bezpiecznik: szukaj zwarcia, nie zwiększaj wartości.',
      ] },
      { heading: 'Fusible links', body: ['Przewód bezpiecznikowy chroni obwody o dużym prądzie (m.in. zasilania przy rozruszniku / skrzynce). Uszkodzony potrafi przepuszczać 12 V bez obciążenia i siadać pod prądem. Mierz napięcie przed i za linkiem oraz spadek na nim pod obciążeniem; miękka, rozciągnięta albo spuchnięta izolacja to znak wymiany. Przekrój zamiennika dobierz wg schematu rocznika (NIEPEWNOŚĆ bez schematu).'] },
    ],
    partIds: ['fusible-link'],
    toolNames: ['Multimetr cyfrowy (mV DC)', 'Próbnik napięcia (test light)'],
    links: [{ href: '/schematy/bezpieczniki', label: 'Bezpieczniki' }],
    answers: [
      { label: 'Plan: martwy obwód', next: 'R5' },
      { label: 'Wiązki i przetarcia', next: 'C8' },
    ],
    sources: [SRC_DROP],
  },
  C8: {
    id: 'C8', kind: 'check', title: 'Wiązki, złącza, korozja, przetarcia', short: 'Zielona korozja w złączu i przetarta izolacja robią usterki „od pogody i wybojów”.',
    level: 'z narzędziami',
    sections: [
      { heading: 'Gdzie patrzeć', bullets: [
        'Złącza pod maską i przy ramie: wilgoć, zielony nalot, cofnięte piny, uszkodzone uszczelki.',
        'Przelotki drzwi i klapy, okolice zawiasów maski, wiązka przy gorącym kolektorze i przy ostrych krawędziach blachy.',
        'Miejsca po wcześniejszych naprawach: skrętki na taśmę, niezaizolowane złączki, dokładane alarmy i audio.',
        'Test poruszania wiązką przy włączonym obwodzie pomaga namierzyć przerywanie; potwierdź pomiarem spadku.',
      ] },
      { heading: 'Naprawa', body: ['Wycinaj skorodowany odcinek do jasnej miedzi, łącz końcówkami zaciskanymi i koszulką termokurczliwą z klejem; prowadź wiązkę fabryczną trasą, z dala od ciepła i krawędzi. Sama taśma izolacyjna na przetarciu to odroczenie usterki.'] },
    ],
    partIds: ['koncowki-oczkowe', 'smar-dielektryczny'],
    toolNames: ['Zaciskarka do końcówek kablowych', 'Opalarka do koszulek termokurczliwych'],
    answers: [
      { label: 'Plan: martwy obwód', next: 'R5' },
      { label: 'Bezpieczeństwo i mity', next: 'M2' },
    ],
    sources: [SRC_FORUM, SRC_DROP],
  },
  C9: {
    id: 'C9', kind: 'check', title: 'Ładowanie: granica przewodników i spadki B+', short: 'Alternator i akumulator testuje przewodnik rozruchu; tu sprawdzasz drogę prądu ładowania.',
    level: 'z narzędziami',
    sections: [
      { heading: 'Podział pracy', body: [
        'Kontrolka ładowania, napięcie 13–16 V pod obciążeniem przy 2500 obr./min, test obciążeniowy alternatora i akumulatora: przewodnik Rozruch i ładowanie (GM 1999 tom 2, s. 6-748 i 6-761). Nie wymieniaj alternatora, zanim nie sprawdzisz spadków na jego obwodzie.',
        'Tu mierzysz: spadek B+ alternatora → biegun plus oraz obudowa alternatora → biegun minus przy pracującym silniku i włączonych odbiornikach. W teście obciążeniowym manuala granica to poniżej 0,5 V; w praktyce warsztatowej celuj wyraźnie niżej (≤0,2 V na drodze masy).',
        'Słabe masy manual wymienia wśród przyczyn awarii akumulatora i ładowania — niedoładowanie zabija nowy akumulator w tygodnie.',
      ] },
    ],
    toolNames: ['Multimetr cyfrowy (mV DC)', 'Cęgi prądowe DC (mA–A)'],
    links: [{ href: '/poradniki/rozruch-ladowanie', label: 'Przewodnik: rozruch i ładowanie' }],
    answers: [
      { label: 'Masy główne', next: 'C3' },
      { label: 'Plan: masy główne', next: 'R2' },
    ],
    sources: [SRC_ROZRUCH, SRC_DROP],
  },
  C10: {
    id: 'C10', kind: 'check', title: 'Masa tylna: światła, skrzynia, przyczepa', short: 'Tył auta ma własne masy — ich korozja daje najdziwniejsze kombinacje świateł.',
    level: 'każdy',
    sections: [
      { heading: 'Punkty i objawy', bullets: [
        'Masa wiązki świateł tylnych przy skrzyni/nadwoziu (za lampą) i połączenie skrzynia–rama: luźne śruby skrzyni potrafią odciąć masę świateł.',
        'Masa przy ramie przy zbiorniku: pompa i czujnik paliwa (C5).',
        'Gniazdo przyczepy: osobna, pewna masa do ramy; masa „przez kulę haka” to loteria.',
        'Objaw: kierunkowskaz przygasza pozycję, stop zapala kierunkowskazy, przyczepa świeci połową mocy — szukaj masy, nie żarówek.',
      ] },
      { heading: 'Pomiar', body: ['Włącz światła i zmierz spadek: punkt masy lampy → biegun minus (długi przewód pomiarowy). Cel ≤0,1–0,2 V. Dodatkowa taśma skrzynia–rama jest dopuszczalnym wzmocnieniem po oczyszczeniu fabrycznych punktów.'] },
    ],
    partIds: ['tasma-masowa', 'koncowki-oczkowe'],
    toolNames: ['Multimetr cyfrowy (mV DC)', 'Długie przewody pomiarowe z krokodylkami'],
    answers: [
      { label: 'Plan: światła tył i przyczepa', next: 'R7' },
      { label: 'Wskazówka paliwa', next: 'C5' },
    ],
    sources: [SRC_FORUM, SRC_DROP],
  },
  R1: {
    id: 'R1', kind: 'solution', title: 'Plan: szalone wskazówki', short: 'Zasilanie i ładowanie → masy główne → masa deski i wtyczka → czujnik → licznik.',
    sections: [
      { heading: 'Kolejność naprawy', steps: [
        'Potwierdź akumulator i ładowanie (przewodnik rozruchu); niestabilne napięcie napraw najpierw.',
        'Oczyść masy główne (C3) i zmierz spadki pod obciążeniem.',
        'Sprawdź bezpieczniki licznika, zasilanie stałe/po zapłonie i masę licznika (C4).',
        'Jedna wskazówka: idź w jej czujnik i masę (paliwo: C5); kilka naraz: wtyczka, zimne luty, licznik (R3).',
        'Po naprawie test drogowy na wybojach i z obciążeniem (światła, dmuchawa, ogrzewanie szyby).',
      ] },
    ],
    partIds: ['tasma-masowa', 'zarowki-licznika'],
    links: [{ href: '/poradniki/rozruch-ladowanie', label: 'Przewodnik: rozruch i ładowanie' }, { href: '/kody-obd', label: 'Kody OBD' }],
    answers: [{ label: 'Wróć do startu', next: 'S' }],
    sources: [SRC_GAUGES, SRC_DROP],
  },
  R2: {
    id: 'R2', kind: 'solution', title: 'Plan: masy główne (i ostrożnie Big 3)', short: 'Odtwórz fabryczny układ, zmierz spadki; wzmocnienie kabli dopiero na zdrowych punktach.',
    sections: [
      { heading: 'Plan', steps: [
        'Klemy side-post i kable główne (C2); skorodowany kabel wymień, nie czyść w nieskończoność.',
        'Wszystkie główne punkty masy w jednej sesji (C3, mapa O2).',
        'Pomiar końcowy: blok→minus przy rozruchu ≤0,2 V; ściana/rama→minus pod obciążeniem ≤0,2 V; plus rozrusznika ≤0,5 V.',
        'Opcjonalnie Big 3 (4 AWG): minus–blok, minus–nadwozie, B+ alternatora–plus z zabezpieczeniem i fabryczną trasą. To wzmocnienie, nie zamiennik czyszczenia.',
        'Zapisz wyniki pomiarów — przydadzą się, gdy objaw wróci.',
      ] },
    ],
    partIds: ['tasma-masowa', 'kabel-minus', 'zestaw-big3', 'sruby-side-post'],
    links: [{ href: '/poradniki/rozruch-ladowanie', label: 'Przewodnik: rozruch i ładowanie' }, { href: '/poradniki/gdzie-kupic', label: 'Gdzie kupić części' }],
    answers: [{ label: 'Wróć do startu', next: 'S' }],
    sources: [SRC_FORUM, SRC_DROP],
  },
  R3: {
    id: 'R3', kind: 'solution', title: 'Plan: regeneracja albo wymiana licznika', short: 'Zasilanie/masa dobre, a licznik dalej szaleje: zimne luty i silniczki wskazówek.',
    sections: [
      { heading: 'Decyzja', bullets: [
        'Regeneracja własnego licznika (przelutowanie zimnych lutów, wymiana silniczków/wyświetlacza) zachowuje przebieg i zgodność z rocznikiem/silnikiem.',
        'Używany licznik: przebieg dawcy w pamięci licznika, zgodność diesel/benzyna i rocznika krytyczna; korekta przebiegu tylko u specjalisty i z dokumentacją.',
        'Częściowo ciemny licznik nocą: najpierw żarówki podświetlenia.',
        'Po montażu sprawdź wszystkie wskazówki, kontrolki, podświetlenie i PRNDL na zimno i po rozgrzaniu.',
      ] },
    ],
    partIds: ['zarowki-licznika'],
    links: [{ href: '/poradniki/wnetrze', label: 'Przewodnik: wnętrze' }, { href: '/poradniki/zamiennosc', label: 'Przewodnik: zamienność' }],
    answers: [{ label: 'Wróć do startu', next: 'S' }],
    sources: [SRC_GAUGES],
  },
  R4: {
    id: 'R4', kind: 'solution', title: 'Plan: pobór spoczynkowy', short: 'Zmierz po uśpieniu, zawęź do obwodu spadkiem na bezpiecznikach, napraw przyczynę.',
    sections: [
      { heading: 'Plan', steps: [
        'Akumulator naładowany i sprawdzony; ładowanie potwierdzone.',
        'Pomiar szeregowy bez przerywania obwodu (C6); wynik >50 mA po uśpieniu = szukasz dalej.',
        'Spadek mV na bezpiecznikach wskazuje obwód; potem odbiorniki tego obwodu: lampki, radio, alarm, moduły, przekaźniki sklejone, dokładane akcesoria.',
        'Napraw przyczynę (nie odłączaj „na stałe” bezpiecznika ważnego obwodu) i powtórz pomiar do ≤50 mA.',
        'Auto stoi tygodniami: rozważ ładowarkę podtrzymującą zamiast odpinania klemy.',
      ] },
    ],
    partIds: ['sruby-side-post'],
    toolNames: ['Multimetr cyfrowy (mV DC)', 'Cęgi prądowe DC (mA–A)'],
    links: [{ href: '/schematy/bezpieczniki', label: 'Bezpieczniki' }, { href: '/poradniki/rozruch-ladowanie', label: 'Przewodnik: rozruch i ładowanie' }],
    answers: [{ label: 'Wróć do startu', next: 'S' }],
    sources: [SRC_DRAW],
  },
  R5: {
    id: 'R5', kind: 'solution', title: 'Plan: martwy obwód', short: 'Zasilanie przed/za bezpiecznikiem → przekaźnik → fusible link → złącze → masa odbiornika.',
    sections: [
      { heading: 'Plan', steps: [
        'Schemat rocznika w rękę: skąd obwód bierze plus i gdzie ma masę.',
        'Napięcie po obu stronach bezpiecznika pod obciążeniem; brak przed bezpiecznikiem = szukaj wyżej (skrzynka, fusible link, kabel główny).',
        'Przekaźnik zmierz na stykach, nie na słuch.',
        'Spadek na masie odbiornika ≤0,1–0,2 V; masa otwarta daje „pływające” napięcia na odbiorniku.',
        'Pali bezpiecznik: odłączaj odbiorniki obwodu i szukaj zwarcia/przetarcia (C8); większy bezpiecznik jest zakazany.',
      ] },
    ],
    partIds: ['fusible-link', 'koncowki-oczkowe'],
    links: [{ href: '/schematy/bezpieczniki', label: 'Bezpieczniki' }],
    answers: [{ label: 'Wróć do startu', next: 'S' }],
    sources: [SRC_DROP],
  },
  R6: {
    id: 'R6', kind: 'solution', title: 'Plan: po naprawie silnika / skrzyni / swapie', short: 'Odtwórz wszystkie fabryczne masy w fabrycznych miejscach, potem mierz.',
    sections: [
      { heading: 'Plan', steps: [
        'Lista kontrolna z mapy O2: minus–blok, głowica–ściana, ściana–rama, kabina–rama, masy wiązki silnika, masa skrzyni, masa tylna.',
        'Masy wiązki wróć dokładnie na fabryczne punkty (głowica/kolektor/blok) — nie przenoś dla wygody.',
        'Nowe poduszki silnika/skrzyni nie zastępują taśm masowych.',
        'Po swapie masy PCM/czujników wg schematu dawcy (przewodnik LS swap), a nie „gdzie sięgnie”.',
        'Pomiar spadków przy rozruchu i pod obciążeniem elektrycznym; test drogowy z obserwacją wskazówek.',
      ] },
    ],
    partIds: ['tasma-masowa', 'koncowki-oczkowe'],
    links: [{ href: '/poradniki/ls-swap', label: 'Przewodnik: LS swap' }, { href: '/poradniki/zamiennosc', label: 'Przewodnik: zamienność' }],
    answers: [{ label: 'Wróć do startu', next: 'S' }],
    sources: [SRC_FORUM],
  },
  R7: {
    id: 'R7', kind: 'solution', title: 'Plan: światła tył i przyczepa', short: 'Masa lamp i skrzyni, masa przyczepy do ramy, pomiar spadku przy włączonych światłach.',
    sections: [
      { heading: 'Plan', steps: [
        'Oczyść masę wiązki świateł tylnych i połączenie skrzynia–rama (C10).',
        'Sprawdź gniazdo przyczepy i jego masę do ramy; wymień skorodowane piny zamiast doginać.',
        'Zmierz spadek masa lampy→minus przy światłach i kierunkowskazach; cel ≤0,1–0,2 V.',
        'Przetestuj wszystkie kombinacje: pozycja + stop + kierunkowskaz + przyczepa.',
      ] },
    ],
    partIds: ['tasma-masowa', 'koncowki-oczkowe', 'smar-dielektryczny'],
    links: [{ href: '/poradniki/swiatla-4hi', label: 'Przewodnik: światła 4-Hi' }],
    answers: [{ label: 'Wróć do startu', next: 'S' }],
    sources: [SRC_FORUM, SRC_DROP],
  },
  M1: {
    id: 'M1', kind: 'info', title: 'Mity o masach', short: 'Omomierz, „więcej mas”, smar na brud i grubszy kabel bez zabezpieczenia.',
    sections: [
      { heading: 'Mity i fakty', bullets: [
        'MIT: „Omomierz pokazuje 0 Ω, masa jest dobra.” FAKT: bez prądu roboczego korozja potrafi być niewidoczna; decyduje spadek napięcia pod obciążeniem.',
        'MIT: „Dołożę pięć dodatkowych mas i problem zniknie.” FAKT: dodatkowe taśmy na skorodowane punkty maskują usterkę; najpierw fabryczny układ na czystym metalu.',
        'MIT: „Smar dielektryczny naprawia styk.” FAKT: smar zabezpiecza po czyszczeniu i dokręceniu; między brudnymi powierzchniami konserwuje problem.',
        'MIT: „Grubszy kabel plus bez bezpiecznika jest bezpieczniejszy.” FAKT: niezabezpieczony plus przy zwarciu do nadwozia to ryzyko pożaru; każde wzmocnienie B+ wymaga zabezpieczenia.',
        'MIT: „Masa to masa, przykręcę gdziekolwiek.” FAKT: punkt masy wiązki jest częścią projektu obwodu; przeniesienie zmienia drogę powrotu sygnałów.',
      ] },
    ],
    links: [{ href: '/poradniki/tips-tricks', label: 'Przewodnik: Tips & tricks' }],
    answers: [
      { label: 'Bezpieczeństwo', next: 'M2' },
      { label: 'Wróć do startu', next: 'S' },
    ],
    sources: [SRC_DROP, SRC_FORUM],
  },
  M2: {
    id: 'M2', kind: 'info', title: 'Bezpieczeństwo przy elektryce', short: 'Minus pierwszy, żadnego kręcenia z miernikiem szeregowo, zwarcie side-post pali kable.',
    sections: [
      { heading: 'Zasady', bullets: [
        'Odłączaj minus jako pierwszy i podłączaj jako ostatni; przy side-post osłaniaj plus przed kluczem.',
        'Nigdy nie włączaj zapłonu/rozrusznika z amperomierzem wpiętym szeregowo w obwód akumulatora.',
        'Nie wkładaj większego bezpiecznika „na próbę” i nie mostkuj fusible linka zwykłym przewodem.',
        'Praca przy wiązkach poduszek powietrznych (roczniki z airbag): odłącz akumulator i odczekaj wg manuala; nie mierz obwodów zapalników omomierzem.',
        'Gorący kabel, zapach topionej izolacji albo dym: odłącz minus i szukaj zwarcia, nie jeździj „zobaczyć, czy przejdzie”.',
      ] },
    ],
    links: [{ href: '/poradniki/rozruch-ladowanie', label: 'Przewodnik: rozruch i ładowanie' }],
    answers: [{ label: 'Wróć do startu', next: 'S' }],
    sources: [SRC_DRAW, SRC_DROP],
  },
};
