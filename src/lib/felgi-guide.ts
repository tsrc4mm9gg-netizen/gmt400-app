import type { GuideGraphic, GuideNode, GuidePart, GuideTool, GuideValue } from './guide-tree';

/**
 * Przewodnik Felgi i opony GMT400 — drzewko decyzyjne.
 * Treść własnymi słowami. Wartości z manuala GM 1999 tom 1:
 * naklejki i RPO (s. 0-10, 0-16–0-18), ciśnienia (s. 0-45),
 * bicie koła (s. 0-81), Tires and Wheels (s. 3-105–3-123),
 * nakrętka piasty K (s. 3-31, 4-54). Rozbieżności ET i momentu
 * kół pokazane wprost. Opinie forum gmt400.com oznaczone jako
 * opinie, streszczone własnymi słowami, z linkiem w źródłach.
 * Bez wymyślonych ASIN i cen — linki do wyszukiwania Amazon.
 */

export const FELGI_GRAPHICS: Record<string, GuideGraphic> = {
  parametry: {
    id: 'parametry',
    src: '/felgi-illustrations/parametry-felgi.svg',
    alt: 'Ilustracja techniczna przekroju felgi: oś symetrii obręczy, płaszczyzna montażu do piasty, odsadzenie ET między osią a płaszczyzną montażu oraz backspacing od wewnętrznej krawędzi obręczy do płaszczyzny montażu',
    plate: 'ET · BACKSPACING',
    view: 'Przekrój felgi',
    caption: 'ET to odległość płaszczyzny montażu od osi symetrii felgi, backspacing to odległość od wewnętrznej krawędzi obręczy do płaszczyzny montażu. Zamiennik ma odpowiadać oryginałowi nośnością, średnicą, szerokością, odsadzeniem i sposobem montażu (tom 1, s. 3-107).',
    legend: ['ET — odsadzenie od osi felgi', 'Backspacing — od krawędzi wewnętrznej', 'Płaszczyzna montażu do piasty', 'Otwór centrujący i piasta'],
  },
  srednice: {
    id: 'srednice',
    src: '/felgi-illustrations/srednice-opon.svg',
    alt: 'Ilustracja techniczna porównania średnic zewnętrznych trzech kół GMT400 stojących na jednej linii podłoża, od rozmiaru fabrycznego przez 265/75R16 do 285/75R16',
    plate: 'ŚREDNICE OPON',
    view: 'Porównanie rozmiarów',
    caption: 'Średnica zewnętrzna rośnie z rozmiarem: wyliczone z oznaczenia 245/75R16 to ok. 774 mm, 265/75R16 ok. 804 mm, a 285/75R16 ok. 834 mm. Rzeczywista średnica zależy od modelu opony i zużycia bieżnika.',
    legend: ['Rozmiar fabryczny z naklejki', '265/75R16 — ok. 804 mm (wyliczone)', '285/75R16 — ok. 834 mm (wyliczone)'],
  },
  ocieranie: {
    id: 'ocieranie',
    src: '/felgi-illustrations/ocieranie-skret.svg',
    alt: 'Ilustracja techniczna widoku z góry na skręcone koło przednie GMT400 w nadkolu, z zaznaczonym miejscem ocierania o zderzak i ramę przy pełnym skręcie',
    plate: 'OCIERANIE PRZY SKRĘCIE',
    view: 'Widok z góry',
    caption: 'Przy pełnym skręcie narożnik opony zbliża się do zderzaka, ramy i nadkola. Forum: 285/75R16 na fabrycznych felgach zwykle mieści się bez lifta, ale inne ET zmienia dopasowanie, a ocieranie tylko po jednej stronie wskazuje też na geometrię lub cofnięty zderzak.',
    legend: ['Koło przy pełnym skręcie', 'Miejsce ocierania — ślad na oponie', 'Kierunek skrętu', 'Zderzak i nadkole'],
  },
  sekwencja: {
    id: 'sekwencja',
    src: '/felgi-illustrations/sekwencja-dokrecania.svg',
    alt: 'Ilustracja techniczna koła sześciośrubowego GMT400 z liniami kolejności dokręcania nakrętek na krzyż, od jednej nakrętki do przeciwległej',
    plate: 'DOKRĘCANIE NA KRZYŻ',
    view: '6 nakrętek',
    caption: 'Nakrętki dokręcaj równomiernie, naprzemiennie na krzyż, kluczem dynamometrycznym, na czystych i suchych powierzchniach. Manual 1999: 170 N·m (125 lb·ft) dla kół 6-śrubowych (tom 1, s. 3-105, 3-111).',
    legend: ['Nakrętki dokręcane na krzyż', 'Kolejność: przeciwległe pary', 'Moment wg manuala dla rocznika'],
  },
};

export const FELGI_PARTS: GuidePart[] = [
  {
    id: 'nakretki-dorman', name: 'Nakrętki kół M14×1,5', number: 'Dorman 611-110',
    fitment: 'gwint M14×1,5, klucz 22 mm — zweryfikuj kształt gniazda (stożek) i długość pod swoją felgę',
    note: 'Numer z planu poradnika Felgi i opony; przed zakupem porównaj z nakrętką z auta.',
    search: 'Dorman 611-110 lug nut M14x1.5',
  },
  {
    id: 'szpilki-dorman', name: 'Szpilki kół', number: 'Dorman 610-434',
    fitment: 'dobieraj po VIN i pozycji (przód/tył); wymiana szpilki wymaga demontażu piasty lub bębna',
    note: 'Numer z planu poradnika; długość i karbowanie muszą zgadzać się z oryginałem.',
    search: 'Dorman 610-434 wheel stud',
  },
  {
    id: 'dekiel-dorman', name: 'Dekiel / kołpak środka koła', number: 'Dorman 909-006',
    fitment: 'dobieraj po średnicy otworu i wzorze felgi — dekiel nie centruje koła',
    note: 'Numer z planu poradnika; sprawdź mocowanie na zaczepy swojej felgi.',
    search: 'Dorman 909-006 wheel center cap',
  },
  {
    id: 'zawory', name: 'Zawory wentylowe z kapturkami', number: 'zawory TR413/TR414',
    fitment: 'typ i długość pod felgę stalową lub aluminiową; wymieniaj przy każdej wymianie opon',
    note: 'Kapturki chronią przed kurzem i wodą (tom 1, s. 0-45). Typ zaworu potwierdź u wulkanizatora.',
    search: 'tire valve stems TR413 caps',
  },
  {
    id: 'pierscienie', name: 'Pierścienie centrujące', number: 'pierścienie centrujące',
    fitment: 'tylko gdy otwór felgi jest większy od piasty; wymiar zewnętrzny = otwór felgi, wewnętrzny = piasta, zmierz suwmiarką',
    note: 'Źródła wtórne podają dla 6-śrubowych GMT400 piastę 78,1 mm — do zweryfikowania pomiarem na aucie.',
    search: 'hub centric rings 78.1',
  },
  {
    id: 'klucze-skretne', name: 'Klucze skrętne (leveling keys)', number: 'klucze skrętne GMT400',
    fitment: 'tylko K1500/K2500 z drążkami skrętnymi; po montażu geometria kół obowiązkowa',
    note: 'Forum ostrzega: mocne podkręcenie zmienia kąty wahaczy i przyspiesza zużycie sworzni oraz osłon przegubów.',
    search: 'GMT400 torsion bar leveling keys K1500',
  },
];

export const FELGI_TOOLS: GuideTool[] = [
  { name: 'Klucz dynamometryczny ok. 40–200 N·m', search: 'torque wrench 40-200 Nm', note: 'Nakrętki kół 170 N·m wg manuala 1999; nakrętka piasty K 225 N·m wymaga większego zakresu (tom 1, s. 3-105, 3-31).' },
  { name: 'Nasadka 22 mm do nakrętek kół', search: '22mm lug nut socket', note: 'Rozmiar klucza z danych fabrycznych planu poradnika; do felg aluminiowych nasadka z osłoną.' },
  { name: 'Manometr do opon', search: 'tire pressure gauge', note: 'Ciśnienie mierz na zimno: auto stoi ponad 3 h albo przejechało mniej niż 1,6 km (tom 1, s. 0-45).' },
  { name: 'Kompresor 12 V', search: '12V tire inflator compressor', note: 'Do korekty ciśnienia i koła zapasowego; zapas też sprawdzaj co miesiąc.' },
  { name: 'Podnośnik i podstawki warsztatowe', search: 'axle stands jack stands 3 ton', note: 'Manual: auto podnoś i podpieraj podstawkami, nie pracuj na samym podnośniku (tom 1, s. 3-110).' },
  { name: 'Suwmiarka i miarka', search: 'digital caliper measuring tape', note: 'Pomiar otworu centrującego, backspacingu i średnicy opony przed zakupem felg.' },
  { name: 'Kreda / marker do opon', search: 'tire chalk marker', note: 'Oznacz ślady ocierania i pozycję koła względem piasty przed demontażem (tom 1, s. 3-110).' },
];

export const FELGI_VALUES: GuideValue[] = [
  { label: 'Rozstaw śrub 4WD / 6-śrubowe', value: '6×139,7 mm (6×5,5 cala); uwaga: C1500 2WD ma zwykle 5×127, a HD 2500/3500 — 8×165,1', source: 'plan poradnika sekcja 7; źródła wtórne w źródłach strony' },
  { label: 'Gwint nakrętek i klucz', value: 'M14×1,5, klucz 22 mm (6-śrubowe GMT400)', source: 'plan poradnika sekcja 7 — zweryfikuj na aucie' },
  { label: 'Moment nakrętek kół', value: '170 N·m (125 lb·ft) dla 5, 6 i 8 szpilek; C3500HD 10 szpilek 220 N·m. Rozbieżność: plan poradnika podaje do potwierdzenia 140 lb·ft dla 1995–98 — stosuj manual swojego rocznika', source: 'GM 1999 tom 1, s. 3-105, 3-111; plan sekcja 7' },
  { label: 'Nakrętka piasty / półosi (K)', value: '225 N·m (165 lb·ft) — to wartość GMT400, nie 240 N·m znane z GMT800; śruby piasty do zwrotnicy 180 N·m', source: 'GM 1999 tom 1, s. 3-31, 4-54' },
  { label: 'ET fabrycznej felgi', value: 'ROZBIEŻNOŚĆ NIEROZSTRZYGNIĘTA: ET44 vs ET50 dla Tahoe 4WD 1999 — rozstrzyga stempel na feldze (kod i numer na odwrocie felgi aluminiowej, kod przy wentylu stalowej)', source: 'plan sekcja 7; GM 1999 tom 1, s. 3-107' },
  { label: 'Średnice opon (wyliczone)', value: '245/75R16 ok. 774 mm; 265/75R16 ok. 804 mm; 285/70R16 ok. 805 mm; 285/75R16 ok. 834 mm', source: 'wyliczenie z oznaczenia rozmiaru' },
  { label: 'Indeksy z RPO', value: 'P245/75R16 ALS 109S; P265/75R16 AT 114S — nie schodź poniżej indeksu z naklejki/SPID', source: 'GM 1999 tom 1, s. 0-17–0-18' },
  { label: 'Ciśnienie', value: 'wg naklejki na tylnej krawędzi drzwi kierowcy, na zimno; kontrola co miesiąc i przed dłuższą trasą; 1 psi = 6,9 kPa', source: 'GM 1999 tom 1, s. 0-45, 3-123' },
  { label: 'Rotacja', value: 'co 10 000 km (cykl miejski) albo 12 500 km (trasa) dla benzyny; schemat dla 4 i 5 kół w manualu', source: 'GM 1999 tom 1, s. 0-47, 3-114–3-115' },
  { label: 'Bicie koła', value: 'felga aluminiowa osiowe/promieniowe maks. 0,762 mm; stalowa 1,143/1,015 mm; zespół koła poza autem 1,27 mm, na aucie 1,52 mm', source: 'GM 1999 tom 1, s. 0-81' },
  { label: 'Zużycie bieżnika', value: 'wymiana przy 1,6 mm lub mniej, gdy wskaźniki zużycia pokażą się w dwóch sąsiednich rowkach w trzech miejscach', source: 'GM 1999 tom 1, s. 3-122' },
  { label: 'Łańcuchy śniegowe', value: 'maks. 70 km/h lub limit producenta łańcuchów, dociągnąć po 0,4–0,8 km, tylko koła napędowe', source: 'GM 1999 tom 1, s. 3-121–3-122' },
];

const GM99_1 = 'Manual serwisowy GM 1999 C/K Truck, tom 1 (GMT/99-CK-1)';
const FORUM_BIG = 'Forum gmt400.com, wątek „Biggest Tire Possible on Stock Suspension and Setup” (opinie właścicieli): https://www.gmt400.com/threads/biggest-tire-possible-on-stock-suspension-and-setup.36076/';
const FORUM_RUB = 'Forum gmt400.com, wątek „Wheel hitting bumper — will new torsion key fix it?” (opinie właścicieli): https://www.gmt400.com/threads/wheel-hitting-bumper-will-new-torsion-key-fix-it.61708/';
const L = {
  rpo: { href: '/narzedzia/rpo', label: 'Dekoder RPO' },
  modele: { href: '/modele', label: 'Modele GMT400' },
  hamulce: { href: '/poradniki/hamulce-abs', label: 'Przewodnik: hamulce i ABS' },
  naped: { href: '/poradniki/naped-4x4', label: 'Przewodnik: napęd 4x4 NVG 246' },
  skrzynia: { href: '/poradniki/skrzynia-4l60e', label: 'Przewodnik: skrzynia 4L60-E' },
  momenty: { href: '/momenty-dokrecania', label: 'Momenty dokręcania' },
  diagnoza: { href: '/diagnoza', label: 'Diagnoza objawów' },
  usterki: { href: '/usterki', label: 'Baza usterek' },
};

export const FELGI_START = 'E0';

export const FELGI_NODES: Record<string, GuideNode> = {
  E0: {
    id: 'E0', kind: 'start',
    title: 'Felgi i opony — co chcesz ustalić?',
    short: 'Zacznij od fabrycznego rozmiaru z naklejki i SPID, potem dobieraj felgę i oponę.',
    graphic: 'parametry',
    sections: [
      {
        heading: 'Zasada: najpierw fabryka, potem zmiana',
        body: [
          'Manual wymaga, by zamienna felga odpowiadała oryginałowi nośnością, średnicą, szerokością, odsadzeniem ET i sposobem montażu, a opona — rozmiarem, zakresem nośności i konstrukcją. Inny rozmiar wpływa na żywotność łożysk, chłodzenie hamulców, kalibrację prędkościomierza, prześwit i luz opony do nadwozia (tom 1, s. 3-107, 3-122).',
          'Zakres główny: 6-śrubowe GMT400 4WD (K1500, Tahoe, Yukon, Suburban 1500) — rozstaw 6×139,7, gwint M14×1,5, klucz 22 mm. C1500 2WD i wersje HD mają inne rozstawy, co omawia węzeł doboru felgi.',
        ],
        bullets: [
          'Fabryczny rozmiar: naklejka na drzwiach kierowcy i kody RPO na SPID.',
          'ET fabrycznej felgi jest nierozstrzygnięte (ET44 vs ET50) — sprawdź stempel.',
          'Moment nakrętek z manuala 1999 to 170 N·m; wartość 140 lb·ft z planu wymaga potwierdzenia dla rocznika.',
        ],
      },
    ],
    links: [L.rpo, L.modele, L.diagnoza, L.momenty],
    answers: [
      { label: 'Jaki rozmiar był fabrycznie?', next: 'A1' },
      { label: 'Dobieram felgi', next: 'A2' },
      { label: 'Dobieram opony', next: 'A3' },
      { label: 'Największa opona bez lifta / lift', next: 'A4' },
      { label: 'Ociera, ściąga, wibruje, zużywa się', next: 'A5' },
      { label: 'Montaż, ciśnienie, rotacja, zapas', next: 'A6' },
      { label: 'Jak czytać rozmiar i ET?', next: 'I1' },
    ],
    sources: [`${GM99_1}, s. 3-107 (wymagania dla felg zamiennych), s. 3-122 (opony zamienne)`],
  },
  A1: {
    id: 'A1', kind: 'question',
    title: 'Fabryczny rozmiar — naklejka drzwi i SPID',
    short: 'Naklejka podaje rozmiar i ciśnienie na zimno, SPID kody RPO opon i felg.',
    sections: [
      {
        heading: 'Dwa źródła prawdy o twoim aucie',
        body: [
          'Naklejka informacyjna opon jest na tylnej krawędzi drzwi kierowcy i podaje maksymalne obciążenie, rozmiar opony oraz ciśnienie na zimno (tom 1, s. 3-123). Naklejka certyfikacyjna pokazuje dodatkowo GVWR, GAWR przód/tył, ładowność oraz fabryczne rozmiary opon z zalecanymi ciśnieniami (s. 0-10).',
          'Lista RPO jest wydrukowana na naklejce SPID (Service Parts Identification) i identyfikuje oryginalne części oraz wyposażenie auta (s. 0-16). Kody opon zaczynają się zwykle od Q, X, Y lub Z (przód/tył/zapas), a felg np. PF4 (16×7 aluminiowa) czy N83/PC5 (15×7).',
        ],
      },
    ],
    links: [L.rpo, L.modele],
    answers: [
      { label: 'Sprawdzam SPID i naklejkę krok po kroku', next: 'T1' },
      { label: 'Mam rozmiar — dobieram oponę', next: 'A3' },
      { label: 'Mam rozmiar — dobieram felgę', next: 'A2' },
    ],
    sources: [`${GM99_1}, s. 0-10 (naklejka certyfikacyjna), s. 0-16 (SPID i RPO), s. 3-123 (naklejka opon)`],
  },
  A2: {
    id: 'A2', kind: 'question',
    title: 'Dobór felgi — rozstaw, ET, otwór, nośność',
    short: '6×139,7 i M14×1,5 to za mało: liczą się ET/backspacing, centrowanie i nośność.',
    graphic: 'parametry',
    sections: [
      {
        heading: 'Pięć parametrów, nie jeden',
        body: [
          'Manual: zamienna felga ma być równoważna oryginałowi pod względem nośności, średnicy, szerokości, odsadzenia i konfiguracji montażu. Felgi niefabryczne mogą uszkodzić łożyska, mocowania i oponę, pogorszyć stabilność przez zmianę promienia zataczania (scrub radius), zmniejszyć prześwit i przekłamać prędkościomierz (tom 1, s. 3-107).',
          'Rozstawy w GMT400 nie są jeden: 6-śrubowe 4WD i lekkie 2500 mają 6×139,7, większość C1500 2WD ma 5×127, a ciężkie 2500 i 3500 — 8×165,1 (źródła wtórne, do zweryfikowania liczbą szpilek na aucie).',
        ],
      },
    ],
    links: [L.rpo, L.modele, L.momenty],
    answers: [
      { label: 'Parametry felgi krok po kroku', next: 'T2' },
      { label: 'ET44 czy ET50 — rozbieżność', next: 'T2' },
      { label: 'Felga dobrana — finał', next: 'R2' },
    ],
    sources: [`${GM99_1}, s. 3-107 (równoważność felgi zamiennej)`],
  },
  A3: {
    id: 'A3', kind: 'question',
    title: 'Dobór opony — średnica, indeksy, bieżnik',
    short: 'Średnica zewnętrzna, indeks nośności i prędkości oraz typ bieżnika do zastosowania.',
    graphic: 'srednice',
    sections: [
      {
        heading: 'Opona zamienna wg manuala',
        body: [
          'Opony zamienne powinny mieć ten sam rozmiar, zakres nośności i konstrukcję co fabryczne, najlepiej ten sam numer specyfikacji TPC z boku opony. Inny rozmiar lub typ może poważnie wpłynąć na prowadzenie, kalibrację prędkościomierza, prześwit i luz do nadwozia (tom 1, s. 3-122).',
          'Nowe opony zakładaj parami na tę samą oś; przy wymianie jednej łącz ją z oponą o najgłębszym bieżniku. Nie mieszaj konstrukcji radialnej, diagonalnej i opasanej poza awarią (s. 3-122).',
        ],
      },
    ],
    links: [L.rpo, L.diagnoza],
    answers: [
      { label: 'Średnica i indeksy krok po kroku', next: 'T3' },
      { label: 'AT, MT, szosowe czy zimowe?', next: 'T4' },
      { label: 'Opona dobrana — finał', next: 'R3' },
    ],
    sources: [`${GM99_1}, s. 3-122 (TPC, pary na oś, zakaz mieszania konstrukcji)`],
  },
  A4: {
    id: 'A4', kind: 'question',
    title: 'Największa opona bez lifta, klucze skrętne i lift',
    short: 'Forum: 285/75R16 na fabrycznych felgach zwykle bez lifta; dalej zaczyna się koszt.',
    graphic: 'srednice',
    sections: [
      {
        heading: 'Granica bez przeróbek',
        body: [
          'Opinie właścicieli z forum gmt400.com są zgodne co do rzędu wielkości: 285/75R16 na fabrycznych felgach mieści się zwykle na fabrycznej wysokości albo przy lekkim podkręceniu drążków, natomiast inne ET felgi zmienia dopasowanie. To opinie, nie gwarancja — stan zawieszenia, szerokość bieżnika i zderzak robią różnicę.',
          '35-calowe opony na pełnym podkręceniu drążków i z podciętym zderzakiem forum opisuje jako rozwiązanie, którego autor nie powtórzyłby. Większa opona to też większa masa nieresorowana i dłuższe przełożenie.',
        ],
      },
    ],
    links: [L.naped, L.skrzynia, L.hamulce],
    answers: [
      { label: '285 bez lifta — warunki', next: 'T5' },
      { label: 'Klucze skrętne / lift — koszt', next: 'T6' },
      { label: 'Skutki większych kół', next: 'T7' },
    ],
    sources: [FORUM_BIG],
  },
  A5: {
    id: 'A5', kind: 'question',
    title: 'Objawy złego doboru — ocieranie, ściąganie, wibracje',
    short: 'Ślad na oponie, ściąganie i nierówne zużycie rozdzielają felgę, oponę i geometrię.',
    graphic: 'ocieranie',
    sections: [
      {
        heading: 'Objaw prowadzi do przyczyny',
        body: [
          'Nierówne lub przedwczesne zużycie ma wiele przyczyn: styl jazdy, złe ciśnienie, brak rotacji i zła geometria (tom 1, s. 3-105–3-106). Ściąganie (lead/pull) manual rozdziela tabelą: ciśnienie, zużycie, rozmiar, bicie, wyważenie, zawieszenie, wspomaganie, potem zamiana kół przód na krzyż (s. 3-108).',
          'Ocieranie tylko po jednej stronie przy skręcie forum wiąże też z geometrią po wymianie wahaczy, cofniętym po kolizji zderzakiem albo innym ET — nie tylko z rozmiarem opony.',
        ],
      },
    ],
    links: [L.diagnoza, L.hamulce, L.usterki],
    answers: [
      { label: 'Ociera przy skręcie', next: 'T8' },
      { label: 'Ściąga / zużywa / wibruje', next: 'T9' },
      { label: 'Korekta doboru — finał', next: 'R6' },
    ],
    sources: [`${GM99_1}, s. 3-105–3-108 (zużycie i lead/pull)`, FORUM_RUB],
  },
  A6: {
    id: 'A6', kind: 'question',
    title: 'Montaż, ciśnienie, rotacja i zapas',
    short: 'Czyste powierzchnie, dokręcanie na krzyż, ciśnienie z naklejki, rotacja co ok. 10–12,5 tys. km.',
    graphic: 'sekwencja',
    sections: [
      {
        heading: 'Eksploatacja decyduje o bezpieczeństwie',
        body: [
          'Koło montuj na oczyszczonej z korozji powierzchni, nakrętki dokręcaj równomiernie na krzyż kluczem dynamometrycznym, bez smarów na szpilkach i powierzchniach — smar zawyża rzeczywisty moment bez wskazania klucza (tom 1, s. 3-111).',
          'Ciśnienie ustawiaj wg naklejki drzwi, na zimno, sprawdzaj co miesiąc. Rotacja dla benzyny co 10 000 km w cyklu miejskim albo 12 500 km w trasie (s. 0-45, 0-47).',
        ],
      },
    ],
    links: [L.momenty, L.hamulce],
    answers: [
      { label: 'Montaż i momenty krok po kroku', next: 'T10' },
      { label: 'Ciśnienia — ile i kiedy', next: 'T11' },
      { label: 'Rotacja i koło zapasowe', next: 'T12' },
      { label: 'Przepisy PL — ogólnie', next: 'T13' },
    ],
    sources: [`${GM99_1}, s. 3-111 (montaż), s. 0-45 (ciśnienie), s. 0-47 (rotacja)`],
  },
  T1: {
    id: 'T1', kind: 'check',
    title: 'SPID i naklejka drzwi — odczyt krok po kroku',
    short: 'Zapisz rozmiar, ciśnienie, GVWR/GAWR i kody RPO opon oraz felg.',
    level: 'każdy',
    sections: [
      {
        heading: 'Kroki',
        steps: [
          'Otwórz drzwi kierowcy: z naklejki opon spisz rozmiar, ciśnienie na zimno przód/tył i maksymalne obciążenie (tom 1, s. 3-123).',
          'Z naklejki certyfikacyjnej spisz GVWR i GAWR przód/tył — suma nośności opon osi nie może być niższa od GAWR (s. 0-10).',
          'Znajdź naklejkę SPID z listą RPO (s. 0-16) i wypisz kody opon (Q/X/Y/Z) oraz felg (np. PF4 16×7 aluminiowa, N83/PC5 15×7).',
          'Porównaj z autem: rozmiar na boku opony, liczba szpilek, stempel felgi. Rozjazd oznacza, że poprzedni właściciel zmienił koła.',
        ],
      },
      {
        heading: 'Przykładowe kody z manuala 1999',
        bullets: [
          'QGA/QGB: P245/75R16 ALS 109S; QGC/QGD: P265/75R16 AT 114S (s. 0-17).',
          'QBN/QBX: LT245/75R16/C; QMJ: P265/70R16 111S; QFL/QFN: P235/75R15 105S.',
          'XGB/XGC/XGD to opony przednie, YBN/YBX tylne, ZGA/ZGC zapasowe w tych samych rozmiarach (s. 0-17–0-18).',
        ],
      },
    ],
    links: [L.rpo, L.modele],
    answers: [
      { label: 'Mam dane fabryczne — finał', next: 'R1' },
      { label: 'Dobieram teraz felgę', next: 'A2' },
      { label: 'Dobieram teraz oponę', next: 'A3' },
    ],
    sources: [`${GM99_1}, s. 0-10, 0-16–0-18, 3-123`],
  },
  T2: {
    id: 'T2', kind: 'check',
    title: 'Parametry felgi: ET, backspacing, otwór, nośność',
    short: 'Zmierz backspacing i otwór, odczytaj stempel, porównaj nośność z GAWR.',
    level: 'z narzędziami',
    graphic: 'parametry',
    sections: [
      {
        heading: 'Rozbieżność ET44 vs ET50',
        body: [
          'Dla Tahoe 4WD 1999 źródła wtórne podają raz ET44, raz ET50 — plan poradnika zostawia to jako nierozstrzygnięte do sprawdzenia stemplem na feldze. Manual podpowiada, gdzie szukać: felga stalowa ma 2–3-literowy kod wybity przy wentylu, aluminiowa ma kod, numer części i producenta odlane na odwrocie (tom 1, s. 3-107).',
          'Różnica 6 mm przesuwa koło o 6 mm na zewnątrz lub do środka — przy 285/75R16 to może zdecydować o ocieraniu. Nie kupuj felg „pod Tahoe” bez zmierzonego ET/backspacingu.',
        ],
      },
      {
        heading: 'Pomiar backspacingu i otworu',
        steps: [
          'Połóż prostą listwę na wewnętrznej krawędzi obręczy i zmierz odległość do płaszczyzny montażu — to backspacing.',
          'Przeliczenie poglądowe (wyliczone): felga 16×7 przy ET44 ma backspacing ok. 5,73 cala, przy ET50 ok. 5,97 cala.',
          'Suwmiarką zmierz otwór centrujący felgi i średnicę piasty. Źródła wtórne podają piastę 78,1 mm dla 6-śrubowych GMT400 — do zweryfikowania pomiarem, bo nowsze generacje GM mają inne otwory.',
          'Sprawdź nośność felgi (stempel producenta) względem połowy GAWR osi z naklejki certyfikacyjnej.',
          'Sprawdź gniazda nakrętek: stożek, długość gwintu M14×1,5 i czy nakrętka nie opiera się o dekiel.',
        ],
      },
    ],
    partIds: ['nakretki-dorman', 'pierscienie', 'dekiel-dorman'],
    toolNames: ['Suwmiarka i miarka'],
    links: [L.rpo, L.momenty],
    answers: [
      { label: 'Parametry zgodne — finał felgi', next: 'R2' },
      { label: 'Ociera po zmianie felg', next: 'T8' },
    ],
    sources: [`${GM99_1}, s. 3-107 (kody felg, równoważność zamiennika)`, 'Plan poradników sekcja 7: ET44 vs ET50 do rozstrzygnięcia stemplem'],
  },
  T3: {
    id: 'T3', kind: 'check',
    title: 'Średnica opony i indeksy nośności/prędkości',
    short: 'Policz średnicę z oznaczenia i nie schodź poniżej indeksów z SPID.',
    level: 'każdy',
    graphic: 'srednice',
    sections: [
      {
        heading: 'Średnice wyliczone z oznaczenia',
        bullets: [
          '235/75R15: ok. 734 mm (28,9 cala); 245/75R16: ok. 774 mm (30,5 cala).',
          '265/70R16: ok. 777 mm; 265/75R16: ok. 804 mm (31,7 cala).',
          '285/70R16: ok. 805 mm; 285/75R16: ok. 834 mm (32,8 cala).',
          'Rzeczywista średnica konkretnego modelu różni się o kilka mm i maleje ze zużyciem bieżnika.',
        ],
      },
      {
        heading: 'Indeksy',
        body: [
          'Manual w liście RPO podaje m.in. 109S dla P245/75R16 i 114S dla P265/75R16 (tom 1, s. 0-17). Indeks nośności dobieraj co najmniej na poziomie fabrycznym i tak, by para opon osi uniosła GAWR; indeks prędkości nie niższy niż fabryczny. Opony LT mają zakres nośności (np. C, D, E) i wymagają ciśnień z tabeli producenta opony, nie z naklejki dla opon P.',
        ],
      },
    ],
    links: [L.rpo, L.modele],
    answers: [
      { label: 'Rozmiar i indeksy OK — typ bieżnika', next: 'T4' },
      { label: 'Większa średnica — skutki', next: 'T7' },
      { label: 'Opona dobrana — finał', next: 'R3' },
    ],
    sources: [`${GM99_1}, s. 0-17 (indeksy w RPO), s. 3-122–3-123 (oznaczenie P-metric)`],
  },
  T4: {
    id: 'T4', kind: 'check',
    title: 'AT, MT, szosowe i zimowe — wybór bieżnika',
    short: 'Bieżnik do nawierzchni: AT kompromis, MT teren, HT cisza, zima osobny komplet.',
    level: 'każdy',
    sections: [
      {
        heading: 'Typy bieżnika',
        bullets: [
          'Szosowe HT: najcichsze i najoszczędniejsze na asfalcie, słabe w błocie i głębokim śniegu.',
          'AT (all-terrain): kompromis asfalt/teren; forum chwali m.in. Cooper Discoverer AT3 za trwałość i trakcję, ale to opinie właścicieli, nie test.',
          'MT (mud-terrain): agresywny bieżnik w teren, głośniejszy i szybsze zużycie na asfalcie; forum podaje przykład Mastercraft Courser MXT dobrze radzącego sobie w śniegu u jednego właściciela.',
          'Zimowe: szukaj symbolu 3PMSF (góra ze śnieżynką) na boku; samo M+S manual opisuje dla opon całorocznych rynku USA (tom 1, s. 3-122) i nie jest równe zimowej homologacji europejskiej — do zweryfikowania na oponie.',
        ],
      },
      {
        heading: 'Zima i łańcuchy',
        body: [
          'Łańcuchy dobieraj rozmiarem do opony, zakładaj na koła napędowe, dociągaj po 0,4–0,8 km i nie przekraczaj 70 km/h ani limitu producenta łańcuchów. Manual ostrzega przed łańcuchami na kołach nienapędowych bez sprawdzenia luzu (tom 1, s. 3-121–3-122).',
        ],
      },
    ],
    links: [L.naped, L.diagnoza],
    answers: [
      { label: 'Bieżnik wybrany — finał opony', next: 'R3' },
      { label: 'Największa opona bez lifta', next: 'T5' },
    ],
    sources: [`${GM99_1}, s. 3-121–3-122 (łańcuchy, M+S)`, FORUM_BIG],
  },
  T5: {
    id: 'T5', kind: 'check',
    title: '285/75R16 bez lifta — warunki forum',
    short: 'Fabryczne felgi, sprawne zawieszenie, kontrola pełnego skrętu i ugięcia.',
    level: 'z narzędziami',
    graphic: 'ocieranie',
    sections: [
      {
        heading: 'Co mówi forum (opinie)',
        bullets: [
          '285/75R16 na Suburbanie na fabrycznej wysokości jeździło u właściciela bez ocierania; inny właściciel zaleca 285/75R16 bez podkręcania lub z lekkim podkręceniem drążków.',
          '285/70R16 (ok. 805 mm, jak 265/75R16) wskazano jako rozmiar mieszczący się bez zwiększania napięcia drążków.',
          'Zastrzeżenie forum: 285 może pasować na fabrycznych felgach, ale felgi o innym ET zmieniają dopasowanie.',
          'Przy przełożeniu 3,42 forum ostrzega przed odczuwalną utratą dynamiki po przejściu na 285; przy 3,73 jest łagodniej.',
        ],
      },
      {
        heading: 'Kontrola przed zakupem',
        steps: [
          'Zmierz wysokość auta i stan drążków: opadnięty przód zabiera luz, który forum zakłada jako fabryczny.',
          'Załóż jedno koło testowe i sprawdź pełny skręt w obie strony oraz ugięcie zawieszenia.',
          'Sprawdź luz do zderzaka, ramy, nadkola i przewodów hamulcowych; oznacz kredą miejsca styku.',
          'Uwzględnij szerokość bieżnika konkretnego modelu — 285 AT i 285 MT to nie ta sama szerokość rzeczywista.',
        ],
      },
    ],
    toolNames: ['Kreda / marker do opon', 'Suwmiarka i miarka'],
    links: [L.naped, L.skrzynia],
    answers: [
      { label: 'Mieści się — finał 285', next: 'R4' },
      { label: 'Ociera — diagnoza', next: 'T8' },
      { label: 'Chcę wyżej — klucze/lift', next: 'T6' },
    ],
    sources: [FORUM_BIG, FORUM_RUB],
  },
  T6: {
    id: 'T6', kind: 'check',
    title: 'Klucze skrętne i lift — co naprawdę zmieniają',
    short: 'Podkręcenie podnosi przód, ale zmienia kąty wahaczy, geometrię i zużycie.',
    level: 'warsztat',
    sections: [
      {
        heading: 'Koszt podkręcenia (forum)',
        body: [
          'Właściciele na forum ostrzegają, że fabryczne klucze da się podkręcić aż do ograniczników, ale cierpią na tym sworznie wahaczy; po podkręceniu auto ma większą zbieżność, bardziej ujemny camber i mniejszy caster, więc geometria kół jest konieczna. Mocno podkręcony przód wiążą też z regularną wymianą sworzni i osłon przegubów napędowych.',
          'W wątku o ocieraniu o zderzak podkręcenie śrub drążków usunęło ocieranie, ale autor zgłaszał też wrażenie przeciążenia śruby regulacyjnej — to sygnał, by nie traktować podkręcenia jako darmowego lifta.',
        ],
      },
      {
        heading: 'Zasady bezpiecznej zmiany wysokości',
        bullets: [
          'Mierz wysokość przed i po (środek koła do krawędzi nadkola), obie strony osobno.',
          'Po każdej zmianie wysokości: geometria kół i ustawienie świateł.',
          'Sprawdź kąty półosi i sworzni oraz długość amortyzatorów przy pełnym wywieszeniu.',
          'Właściwy lift zawieszenia zmienia punkty mocowania i geometrię w sposób projektowany — dobieraj zestaw do modelu i rocznika, nie same klucze.',
        ],
      },
    ],
    partIds: ['klucze-skretne'],
    links: [L.naped, L.diagnoza, L.momenty],
    answers: [
      { label: 'Decyzja lift/klucze — finał', next: 'R5' },
      { label: 'Zostaję bez lifta', next: 'T5' },
    ],
    sources: [FORUM_RUB, FORUM_BIG],
  },
  T7: {
    id: 'T7', kind: 'info',
    title: 'Skutki większych kół: prędkościomierz, przełożenia, hamulce, łożyska',
    short: 'Większa średnica to dłuższe przełożenie, większy moment hamowania i obciążenie łożysk.',
    sections: [
      {
        heading: 'Prędkościomierz i przełożenia (wyliczone)',
        body: [
          'Przejście z 245/75R16 (ok. 774 mm) na 285/75R16 (ok. 834 mm) to +7,8% średnicy: przy wskazaniu 100 km/h rzeczywista prędkość to ok. 108 km/h, jeśli kalibracja była pod 245. Forum podaje podobny rząd: wskazanie 60 mph przy rzeczywistych ok. 66 mph na 285 przy naklejce 245.',
          'Efektywne przełożenie główne 3,42 zachowuje się jak ok. 3,17, a 3,73 jak ok. 3,46 (wyliczone). Stąd forumowe ostrzeżenia o utracie dynamiki przy 3,42 i wskazówka, że zmiana przełożeń nie jest obowiązkowa, ale może być pożądana.',
        ],
      },
      {
        heading: 'Hamulce, łożyska i masa',
        bullets: [
          'Większa średnica wymaga większego momentu hamowania; manual łączy zły rozmiar felgi/opony z chłodzeniem hamulców i żywotnością łożysk (tom 1, s. 3-107).',
          'Forumowy przykład mas: opona AT 245/75R16 ok. 48 funtów, 285/75R16 ok. 59 funtów — rośnie masa nieresorowana, którą amortyzator musi kontrolować.',
          'Felga wysunięta na zewnątrz (mniejsze ET) zmienia promień zataczania i obciążenie łożysk oraz elementów układu kierowniczego (forum, tom 1, s. 3-107).',
          'Wszystkie cztery koła w 4WD muszą mieć tę samą średnicę zewnętrzną — różnice obciążają skrzynkę rozdzielczą.',
        ],
      },
    ],
    links: [L.hamulce, L.naped, L.skrzynia],
    answers: [
      { label: 'Akceptuję skutki — finał 285', next: 'R4' },
      { label: 'Wracam do rozmiaru fabrycznego', next: 'R1' },
    ],
    sources: [`${GM99_1}, s. 3-107 (skutki złego rozmiaru)`, FORUM_BIG],
  },
  T8: {
    id: 'T8', kind: 'check',
    title: 'Ocieranie przy skręcie — diagnoza miejsca styku',
    short: 'Ślad kredy pokaże, czy winna jest opona, ET, zderzak czy geometria.',
    level: 'z narzędziami',
    graphic: 'ocieranie',
    sections: [
      {
        heading: 'Kroki',
        steps: [
          'Oznacz kredą wewnętrzne i zewnętrzne barki opon oraz krawędzie zderzaka i nadkola, wykonaj pełny skręt w obie strony na równej nawierzchni.',
          'Ocieranie tylko po jednej stronie: porównaj położenie zderzaka, wysokość przodu i geometrię; forum opisuje taki przypadek po wymianie wahaczy i przy uszkodzonym zderzaku, przy oponie 265/75R16 i naklejce 245/75R16.',
          'Ocieranie o ramę przy pełnym skręcie: typowe dla szerokiej opony na feldze o dużym backspacingu; forumowy przykład 285/70R17 lekko dotyka ramy przy lekkim podkręceniu.',
          'Ocieranie o krawędź nadkola przy ugięciu: za duża średnica/szerokość albo za małe ET wysuwające koło.',
          'Nie rozwiązuj ocierania samym podkręceniem drążków bez geometrii — patrz węzeł kluczy skrętnych.',
        ],
      },
    ],
    toolNames: ['Kreda / marker do opon'],
    links: [L.diagnoza, L.hamulce],
    answers: [
      { label: 'Korekta doboru — finał', next: 'R6' },
      { label: 'Rozważam klucze/lift', next: 'T6' },
    ],
    sources: [FORUM_RUB, `${GM99_1}, s. 3-107 (luz opony do nadwozia i podwozia)`],
  },
  T9: {
    id: 'T9', kind: 'check',
    title: 'Ściąganie, nierówne zużycie i wibracje',
    short: 'Tabela manuala: ciśnienie, zużycie, rozmiar, bicie, wyważenie, zawieszenie.',
    level: 'z narzędziami',
    sections: [
      {
        heading: 'Kolejność z manuala (lead/pull)',
        steps: [
          'Sprawdź ciśnienie, zużycie, rozmiar opon, bicie promieniowe/osiowe i wyważenie (tom 1, s. 3-108).',
          'Sprawdź zawieszenie przód/tył: uszkodzenia, zużycie, luzy, luz łożysk kół.',
          'Sprawdź przekładnię i pompę wspomagania oraz kody Variable Effort Steering.',
          'Zamień koła przednie na krzyż i zrób jazdę próbną: ściąganie w drugą stronę oznacza oponę, bez zmiany — geometrię.',
          'Dalsze kroki tabeli zamieniają przód z tyłem po każdej stronie, by wskazać konkretną oponę.',
        ],
      },
      {
        heading: 'Zużycie i bicie',
        bullets: [
          'Zużycie środka bieżnika: za wysokie ciśnienie; barków: za niskie; piórkowanie krawędzi: geometria (s. 0-45, 3-105–3-106).',
          'Bicie felgi aluminiowej maks. 0,762 mm, stalowej 1,143 mm osiowo i 1,015 mm promieniowo; zespół koła na aucie maks. 1,52 mm (s. 0-81).',
          'Felgę pogiętą, z pękniętym gniazdem nakrętki lub zapadniętym bossem wymień, nie prostuj spawaniem ani grzaniem (s. 3-106–3-107, 3-123).',
        ],
      },
    ],
    toolNames: ['Manometr do opon'],
    links: [L.diagnoza, L.usterki, L.hamulce],
    answers: [
      { label: 'Przyczyna znaleziona — finał korekty', next: 'R6' },
      { label: 'Montaż i wyważenie', next: 'T10' },
    ],
    sources: [`${GM99_1}, s. 3-105–3-108, 0-81 (bicie), 3-123 (zakaz naprawy felg stalowych grzaniem/spawaniem)`],
  },
  T10: {
    id: 'T10', kind: 'check',
    title: 'Montaż koła i momenty dokręcania',
    short: 'Czysto i sucho, na krzyż, 170 N·m wg manuala 1999; piasta K 225 N·m.',
    level: 'z narzędziami',
    graphic: 'sekwencja',
    sections: [
      {
        heading: 'Procedura montażu',
        steps: [
          'Podnieś auto i podeprzyj podstawkami; zaznacz pozycję koła względem piasty przed demontażem (tom 1, s. 3-110).',
          'Oczyść nakrętki, szpilki oraz powierzchnie montażowe felgi i tarczy/bębna ze rdzy — słaby kontakt metal-metal luzuje nakrętki (s. 3-111).',
          'Załóż koło, nakrętki dokręć wstępnie, potem równomiernie na krzyż kluczem dynamometrycznym do momentu z manuala rocznika.',
          'Nie smaruj szpilek, nakrętek ani powierzchni i nie używaj penetrantu na powierzchniach montażowych — koło może się poluzować (s. 3-110–3-111).',
          'Nie grzej zapieczonego koła; penetrant tylko oszczędnie na piastę, lekkie stuknięcie gumowym młotkiem w bok opony jest dopuszczalne (s. 3-110).',
        ],
      },
      {
        heading: 'Momenty i rozbieżność',
        bullets: [
          'Manual 1999: nakrętki kół 170 N·m (125 lb·ft) dla 5, 6 i 8 szpilek; C3500HD 10 szpilek 220 N·m (162 lb·ft) (s. 3-105).',
          'Rozbieżność: plan poradnika podaje do potwierdzenia 140 lb·ft dla lat 1995–98. Stosuj wartość z manuala swojego rocznika, nie z forum.',
          'Nakrętka piasty/półosi K: 225 N·m (165 lb·ft); śruby zespołu piasty do zwrotnicy 180 N·m (s. 3-31, 4-54). Wartość 240 N·m znana z GMT800 nie dotyczy GMT400.',
        ],
      },
    ],
    partIds: ['nakretki-dorman', 'szpilki-dorman'],
    toolNames: ['Klucz dynamometryczny ok. 40–200 N·m', 'Nasadka 22 mm do nakrętek kół', 'Podnośnik i podstawki warsztatowe'],
    links: [L.momenty, L.hamulce],
    answers: [
      { label: 'Montaż końcowy — finał', next: 'R7' },
      { label: 'Ciśnienia po montażu', next: 'T11' },
    ],
    sources: [`${GM99_1}, s. 3-105, 3-110–3-111, 3-31, 4-54`, 'Plan poradników sekcja 7: 140 lb·ft dla 1995–98 do potwierdzenia'],
  },
  T11: {
    id: 'T11', kind: 'check',
    title: 'Ciśnienia — naklejka, zimne opony, kontrola co miesiąc',
    short: 'Ciśnienie z naklejki drzwi na zimno; bok opony podaje maksimum, nie zalecenie.',
    level: 'każdy',
    sections: [
      {
        heading: 'Zasady manuala',
        bullets: [
          'Mierz na zimno: auto stoi ponad 3 godziny albo przejechało mniej niż 1,6 km; sprawdzaj co miesiąc i przed dłuższą trasą (tom 1, s. 0-45).',
          'Ustawiaj ciśnienie z naklejki opon na drzwiach kierowcy i zakładaj kapturki zaworów (s. 0-45, 3-123).',
          'Za wysokie: twarda jazda, obicia opony, szybkie zużycie środka bieżnika. Za niskie: pisk w zakrętach, ciężkie kierowanie, zużycie barków, przegrzewanie, większe spalanie (s. 0-45).',
          'Różne ciśnienia na osi: nierówne hamowanie, ściąganie, gorsze prowadzenie (s. 0-45).',
          'Przeliczenie: 1 psi = 6,9 kPa; np. 35 psi to 240 kPa, 40 psi to 275 kPa (s. 0-45).',
        ],
      },
      {
        heading: 'Opony LT i większe rozmiary',
        body: [
          'Dla opon LT i rozmiarów innych niż fabryczne ciśnienie dobieraj z tabeli obciążenia producenta opony dla rzeczywistego obciążenia osi (GAWR i waga auta), a nie z maksymalnego ciśnienia na boku opony. To zasada doboru do potwierdzenia u producenta opony.',
        ],
      },
    ],
    partIds: ['zawory'],
    toolNames: ['Manometr do opon', 'Kompresor 12 V'],
    links: [L.momenty, L.diagnoza],
    answers: [
      { label: 'Ciśnienia ustawione — finał montażu', next: 'R7' },
      { label: 'Rotacja i zapas', next: 'T12' },
    ],
    sources: [`${GM99_1}, s. 0-45, 3-121, 3-123`],
  },
  T12: {
    id: 'T12', kind: 'check',
    title: 'Rotacja opon i koło zapasowe',
    short: 'Rotacja co 10–12,5 tys. km wg schematu; zapas tej samej średnicy co reszta.',
    level: 'każdy',
    sections: [
      {
        heading: 'Rotacja',
        body: [
          'Rotuj w interwałach z harmonogramu obsługi i zawsze przy nierównym zużyciu. Opony radialne zużywają się szybciej na barkach, zwłaszcza z przodu, a na pozycjach nienapędowych mogą hałasować przy nieregularnym zużyciu (tom 1, s. 3-114). Schematy dla czterech i pięciu kół oraz bliźniaków są na s. 3-114–3-115; opony kierunkowe przekładaj tylko przód–tył po tej samej stronie (zasada ogólna, sprawdź strzałkę rotacji na boku).',
          'Przy rotacji manual zaleca też kontrolę hamulców (s. 0-49).',
        ],
      },
      {
        heading: 'Zapas i jego mocowanie',
        bullets: [
          'Suburban: zapas przy lewym tylnym nadkolu, mocowanie jest częścią nadwozia; śruby podpory 5 N·m (s. 3-116).',
          'Pickup: wyciągarka linkowa pod tyłem, nakrętka wyciągarki do poprzeczki 25 N·m, opuszczanie kluczem przez otwór w zderzaku (s. 3-118–3-119).',
          '4-drzwiowe utility: wyciągarka na wsporniku, nakrętki 47 N·m (s. 3-120).',
          'Zapas ma mieć tę samą średnicę zewnętrzną co pozostałe koła, zwłaszcza w 4WD; sprawdzaj jego ciśnienie co miesiąc.',
        ],
      },
    ],
    toolNames: ['Manometr do opon', 'Kompresor 12 V'],
    links: [L.naped, L.momenty],
    answers: [
      { label: 'Zapas i przepisy — finał', next: 'R8' },
      { label: 'Montaż końcowy — finał', next: 'R7' },
    ],
    sources: [`${GM99_1}, s. 0-47, 0-49, 3-114–3-120`],
  },
  T13: {
    id: 'T13', kind: 'info',
    title: 'Przepisy PL — ogólnie, bez porady prawnej',
    short: 'Homologacja felgi, indeksy i wystające koła potwierdź u diagnosty przed zakupem.',
    sections: [
      {
        heading: 'Co sprawdzić przed zmianą rozmiaru',
        bullets: [
          'Czy felga ma homologację/dopuszczenie do ruchu i nośność odpowiednią do GAWR auta.',
          'Czy indeksy nośności i prędkości opony nie są niższe od fabrycznych z naklejki/SPID.',
          'Czy koło nie wystaje poza obrys nadwozia i nie ociera przy skręcie oraz ugięciu zawieszenia.',
          'Czy zmiana rozmiaru wymaga wpisu lub badania — potwierdź w stacji kontroli pojazdów lub wydziale komunikacji dla swojego auta.',
          'Po zmianie średnicy prędkościomierz i licznik kilometrów przekłamują proporcjonalnie do różnicy średnic.',
        ],
      },
      {
        heading: 'Zastrzeżenie',
        body: [
          'To informacje ogólne, nie porada prawna. Plan poradnika zostawia pytanie o zgłoszenie zmiany rozmiaru kół do potwierdzenia z diagnostą — tak samo zrób przed zakupem felg o innym ET lub opon większych od fabrycznych.',
        ],
      },
    ],
    links: [L.modele, L.diagnoza],
    answers: [
      { label: 'Checklista końcowa — finał', next: 'R8' },
      { label: 'Wracam do doboru felgi', next: 'A2' },
    ],
    sources: ['Plan poradników sekcja 7: prawo PL do potwierdzenia z diagnostą', `${GM99_1}, s. 3-107 (prędkościomierz i prześwit przy złym rozmiarze)`],
  },
  I1: {
    id: 'I1', kind: 'info',
    title: 'Jak czytać rozmiar opony, ET i backspacing',
    short: '245/75R16: szerokość, profil, konstrukcja, felga; ET i backspacing opisują położenie.',
    graphic: 'parametry',
    sections: [
      {
        heading: 'Oznaczenie opony',
        body: [
          'Manual rozkłada oznaczenie P-metric na przykładzie P245/50R16: P to opona osobowa (LT to lekka ciężarowa), 245 to szerokość przekroju w mm, 75/50 to stosunek wysokości boku do szerokości, R to konstrukcja radialna, 16 to średnica felgi w calach, a liczba z literą po rozmiarze to indeks nośności i symbol prędkości (tom 1, s. 3-123).',
        ],
      },
      {
        heading: 'ET i backspacing',
        bullets: [
          'ET (odsadzenie): odległość płaszczyzny montażu od osi symetrii felgi; większe ET chowa koło do środka, mniejsze wysuwa na zewnątrz.',
          'Backspacing: odległość od wewnętrznej krawędzi obręczy do płaszczyzny montażu; decyduje o luzie do ramy, wahaczy i przewodów.',
          'Ta sama felga opisana ET i backspacingiem musi się zgadzać po przeliczeniu z szerokością — rozjazd oznacza błąd w ofercie.',
        ],
      },
    ],
    links: [L.rpo, L.modele],
    answers: [
      { label: 'Dobieram felgę', next: 'A2' },
      { label: 'Dobieram oponę', next: 'A3' },
    ],
    sources: [`${GM99_1}, s. 3-123 (oznaczenie P-metric), s. 3-107 (odsadzenie)`],
  },
  R1: {
    id: 'R1', kind: 'solution',
    title: 'Rozwiązanie: zestaw fabryczny z naklejki i SPID',
    short: 'Kup rozmiar i indeksy z naklejki drzwi oraz kodów RPO, ciśnienie wg naklejki.',
    sections: [
      {
        heading: 'Checklista zakupu fabrycznego',
        steps: [
          'Rozmiar i indeksy co najmniej jak w SPID (np. P245/75R16 109S albo P265/75R16 114S).',
          'Felga o parametrach oryginału: rozstaw, ET/backspacing ze stempla, otwór centrujący, nośność.',
          'Nowe zawory, wyważenie, moment nakrętek z manuala rocznika, ciśnienie z naklejki na zimno.',
          'Zapas tej samej średnicy, sprawdzony manometrem.',
        ],
      },
    ],
    partIds: ['zawory', 'nakretki-dorman'],
    links: [L.rpo, L.momenty],
    answers: [],
    sources: [`${GM99_1}, s. 0-10, 0-16–0-18, 3-105, 3-123`],
  },
  R2: {
    id: 'R2', kind: 'solution',
    title: 'Rozwiązanie: felga dobrana parametrami, nie wyglądem',
    short: 'Rozstaw, ET/backspacing, otwór, nośność i gniazda nakrętek zgodne z oryginałem.',
    graphic: 'parametry',
    sections: [
      {
        heading: 'Przed zapłatą',
        steps: [
          'Porównaj stempel felgi z pomiarem: szerokość, ET, backspacing, otwór centrujący, nośność.',
          'Przymierz jedną felgę przód: luz do zacisku, wahacza, ramy i nadkola przy pełnym skręcie.',
          'Dobierz nakrętki M14×1,5 o właściwym stożku i długości; dekiel nie może przeszkadzać w dokręceniu.',
          'Pamiętaj o rozbieżności ET44/ET50 — decyduje pomiar twojej fabrycznej felgi.',
        ],
      },
    ],
    partIds: ['nakretki-dorman', 'pierscienie', 'dekiel-dorman'],
    toolNames: ['Suwmiarka i miarka'],
    links: [L.rpo, L.momenty, L.modele],
    answers: [],
    sources: [`${GM99_1}, s. 3-107`, 'Plan poradników sekcja 7: ET44 vs ET50'],
  },
  R3: {
    id: 'R3', kind: 'solution',
    title: 'Rozwiązanie: opona dobrana rozmiarem, indeksami i bieżnikiem',
    short: 'Średnica świadomie wybrana, indeksy nie niższe od fabrycznych, bieżnik do nawierzchni.',
    graphic: 'srednice',
    sections: [
      {
        heading: 'Przed montażem',
        steps: [
          'Sprawdź datę produkcji i stan boków; opony zakładaj parami na oś, nie mieszaj konstrukcji.',
          'Ustal ciśnienie: naklejka dla rozmiaru fabrycznego, tabela producenta dla LT/innego rozmiaru.',
          'Po montażu wyważ koła i sprawdź bicie, jeśli wibracje zostaną.',
          'Zapisz nowy rozmiar i ciśnienie w aucie dla następnej rotacji.',
        ],
      },
    ],
    partIds: ['zawory'],
    links: [L.rpo, L.diagnoza],
    answers: [],
    sources: [`${GM99_1}, s. 3-122–3-123, 0-45`],
  },
  R4: {
    id: 'R4', kind: 'solution',
    title: 'Rozwiązanie: 285/75R16 bez lifta, ze świadomymi skutkami',
    short: 'Fabryczne felgi, kontrola skrętu, korekta prędkościomierza w głowie, przełożenia ocenione.',
    graphic: 'srednice',
    sections: [
      {
        heading: 'Warunki powodzenia',
        steps: [
          'Fabryczne ET/backspacing albo przymierzone koło testowe bez ocierania przy skręcie i ugięciu.',
          'Sprawne zawieszenie na fabrycznej wysokości; geometria po montażu, jeśli przód był ruszany.',
          'Świadomość skutków: ok. +7,8% średnicy względem 245, dłuższe przełożenie, większa masa i moment hamowania.',
          'Zapas 285 albo plan awaryjny — jazda na zapasie innej średnicy w 4WD obciąża napęd.',
        ],
      },
    ],
    links: [L.naped, L.skrzynia, L.hamulce],
    answers: [],
    sources: [FORUM_BIG, `${GM99_1}, s. 3-107`],
  },
  R5: {
    id: 'R5', kind: 'solution',
    title: 'Rozwiązanie: lift lub klucze z geometrią i kontrolą kątów',
    short: 'Wysokość kupiona świadomie: geometria, światła, kąty półosi i sworzni sprawdzone.',
    sections: [
      {
        heading: 'Po zmianie wysokości',
        steps: [
          'Zmierz wysokość obu stron i zapisz ustawienie śrub drążków.',
          'Geometria kół i ustawienie świateł od razu po zmianie.',
          'Kontrola osłon przegubów, sworzni i amortyzatorów przy pełnym wywieszeniu koła.',
          'Przymiarka opony przy skręcie i ugięciu — lift nie usuwa ocierania o ramę przy złym ET.',
        ],
      },
    ],
    partIds: ['klucze-skretne'],
    links: [L.naped, L.diagnoza],
    answers: [],
    sources: [FORUM_RUB],
  },
  R6: {
    id: 'R6', kind: 'solution',
    title: 'Rozwiązanie: korekta doboru po objawach',
    short: 'Usuń przyczynę: ET, rozmiar, geometrię, ciśnienie albo uszkodzoną felgę/oponę.',
    graphic: 'ocieranie',
    sections: [
      {
        heading: 'Korekta krok po kroku',
        steps: [
          'Zidentyfikuj miejsce styku lub przyczynę ściągania tabelą manuala, nie zgaduj.',
          'Zmień jeden parametr naraz: ciśnienie, pozycję kół, geometrię, ET albo rozmiar.',
          'Felgę pogiętą lub z uszkodzonym gniazdem wymień; oponę z wybrzuszeniem, przecięciem do kordu lub bieżnikiem 1,6 mm wymień.',
          'Po korekcie jazda próbna: pełny skręt, hamowanie, prędkość autostradowa bez wibracji.',
        ],
      },
    ],
    links: [L.diagnoza, L.hamulce, L.usterki],
    answers: [],
    sources: [`${GM99_1}, s. 3-105–3-108, 3-122`],
  },
  R7: {
    id: 'R7', kind: 'solution',
    title: 'Rozwiązanie: montaż końcowy — moment, ciśnienie, rotacja',
    short: 'Czyste powierzchnie, krzyż, 170 N·m wg manuala 1999, ciśnienie z naklejki.',
    graphic: 'sekwencja',
    sections: [
      {
        heading: 'Finał montażu',
        steps: [
          'Dokręć nakrętki na krzyż kluczem dynamometrycznym do momentu z manuala swojego rocznika (1999: 170 N·m).',
          'Ustaw ciśnienie na zimno wg naklejki lub tabeli producenta opony, załóż kapturki.',
          'Zapisz przebieg rotacji; następna za 10–12,5 tys. km.',
          'Po pierwszych kilometrach skontroluj dokręcenie, jeśli felgi były nowe lub malowane (zasada warsztatowa).',
        ],
      },
    ],
    partIds: ['nakretki-dorman', 'zawory'],
    toolNames: ['Klucz dynamometryczny ok. 40–200 N·m', 'Nasadka 22 mm do nakrętek kół', 'Manometr do opon'],
    links: [L.momenty, L.hamulce],
    answers: [],
    sources: [`${GM99_1}, s. 3-105, 3-111, 0-45, 0-47`],
  },
  R8: {
    id: 'R8', kind: 'solution',
    title: 'Rozwiązanie: zapas, przepisy i checklista przed drogą',
    short: 'Zapas tej samej średnicy, ciśnienie sprawdzone, formalności potwierdzone u diagnosty.',
    sections: [
      {
        heading: 'Checklista',
        steps: [
          'Zapas: rozmiar i średnica jak reszta, ciśnienie co miesiąc, mocowanie wyciągarki/wspornika sprawne.',
          'Klucz 22 mm, podnośnik i instrukcja opuszczania zapasu znane przed awarią na drodze.',
          'Formalności zmiany rozmiaru potwierdzone w stacji kontroli pojazdów — bez zgadywania.',
          'Łańcuchy, jeśli używasz: rozmiar do opony, limit 70 km/h, dociągnięcie po 0,4–0,8 km.',
        ],
      },
    ],
    toolNames: ['Kompresor 12 V', 'Manometr do opon'],
    links: [L.modele, L.diagnoza, L.momenty],
    answers: [],
    sources: [`${GM99_1}, s. 3-116–3-122`, 'Plan poradników sekcja 7: prawo PL do potwierdzenia z diagnostą'],
  },
};
