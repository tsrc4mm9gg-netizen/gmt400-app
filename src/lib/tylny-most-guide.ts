import type { GuideGraphic, GuideNode, GuidePart, GuideTool, GuideValue } from './guide-tree';

/**
 * Przewodnik Tylny most i blokada G80 Gov-Loc — drzewko decyzyjne GMT400.
 * Treść własnymi słowami; przy wartościach dokument i strona manuala
 * GM 1999 tom 1 (GMT/99-CK-1): identyfikacja s. 0-14, RPO s. 0-16,
 * płyny s. 0-44, most tylny s. 4-103–4-180. Doświadczenie forum
 * gmt400.com oznaczone wprost jako doświadczenie, z linkami do wątków.
 * Ceny świadomie nie są pokazywane. ASIN-ów nie podano — linki afiliacyjne
 * prowadzą do wyszukiwania Amazon po nazwie/numerze; części dobieraj po
 * rozmiarze koła talerzowego, RPO i VIN.
 */

export const MOST_GRAPHICS: Record<string, GuideGraphic> = {
  rozpoznanie: {
    id: 'rozpoznanie',
    src: '/tylny-most-illustrations/rozpoznanie-mostow.svg',
    alt: 'Ilustracja techniczna rozpoznania tylnych mostów GMT400 po pokrywie: okrągła pokrywa 10-bolt 8,5 cala, kanciasta pokrywa 14-bolt semi-float 9,5 cala oraz 14-bolt full-float 10,5 cala z kołnierzem piasty',
    plate: 'ROZPOZNANIE MOSTÓW',
    view: 'Pokrywy od tyłu',
    caption: 'Licz śruby pokrywy: 10-bolt to koło talerzowe 8,5/8,625 cala, 14-bolt semi-float 9,5 cala, a 14-bolt full-float 10,5 cala poznasz dodatkowo po kołnierzu piasty na końcu półosi. Dana 80 (11 cali) występuje w 3500HD (tom 1, s. 4-163).',
    legend: ['10-bolt · 8,5/8,625 cala', '14-bolt SF · 9,5 cala', '14-bolt FF · 10,5 cala', 'Kołnierz piasty (full-float)'],
  },
  g80: {
    id: 'g80',
    src: '/tylny-most-illustrations/g80-zasada.svg',
    alt: 'Ilustracja techniczna zasady blokady G80 Gov-Loc: koło talerzowe napędza kosz, pakiety sprzęgieł wielopłytkowych po obu stronach kół koronowych oraz regulator odśrodkowy z ciężarkami załączający blokadę',
    plate: 'G80 GOV-LOC',
    view: 'Zasada działania',
    caption: 'Regulator odśrodkowy reaguje na różnicę prędkości kół ok. 100 obr./min: ciężarki zaczepiają zapadkę, krzywka dociska pakiety sprzęgieł i oba koła blokują się z koszem. Powyżej ok. 32 km/h blokada się nie załącza (tom 1, s. 4-163–4-164).',
    legend: ['Koło talerzowe i kosz', 'Pakiety sprzęgieł', 'Koła koronowe i satelity', 'Regulator odśrodkowy'],
  },
  olej: {
    id: 'olej',
    src: '/tylny-most-illustrations/olej-serwis.svg',
    alt: 'Ilustracja techniczna serwisu oleju tylnego mostu: pokrywa kosza, poziom oleju do dolnej krawędzi korka wlewowego oraz wąż odpowietrznika na obudowie',
    plate: 'OLEJ I POZIOM',
    view: 'Serwis',
    caption: 'Poziom oleju to dolna krawędź otworu korka wlewowego. Do mostu z blokadą G80 manual każe lać tylko SAE 80W-90 GM 1052271 i wyraźnie zakazuje dodatku friction modifier (tom 1, s. 0-44, 4-121).',
    legend: ['Pokrywa kosza i uszczelka', 'Korek wlewowy = poziom', 'Odpowietrznik', 'Olej 80W-90 bez friction modifier'],
  },
  swap: {
    id: 'swap',
    src: '/tylny-most-illustrations/swap-14bolt-sf.svg',
    alt: 'Ilustracja techniczna kompletnego mostu 14-bolt semi-float przygotowanego do swapu: obudowa z pokrywą 14 śrub, resory piórowe, bębny hamulcowe 6-śrubowe i jarzmo wałka ataku',
    plate: 'SWAP 14-BOLT SF',
    view: 'Kompletny zespół',
    caption: 'Swap z 10-bolt na 6-śrubowy 14-bolt semi-float z 2500 zachowuje koła 6-śrubowe; przed zakupem porównaj przełożenie z przodem, bębny, linki postojowego, jarzmo wału i mocowania resorów/amortyzatorów (doświadczenie forum gmt400.com).',
    legend: ['Most 14-bolt SF 9,5 cala', 'Resory i mocowania', 'Bębny 6-śrubowe', 'Jarzmo wałka ataku'],
  },
};

export const MOST_PARTS: GuidePart[] = [
  {
    id: 'olej-80w90', name: 'Olej do mostu SAE 80W-90 GL-5', number: 'GM 1052271 · 80W-90', gmNumber: '1052271',
    fitment: 'mosty American Axle 8,5/8,625, 9,5 i 10,5 cala; przy G80 tylko ten olej, bez friction modifier',
    note: 'Manual: tylny most z blokadą — SAE 80W-90, tylko GM 1052271, nie dodawać friction modifier (tom 1, s. 0-44). Pojemności: 2,0 / 2,6 / 3,08 l zależnie od mostu (s. 4-104).',
    search: 'ACDelco 80W-90 gear lubricant 1052271',
  },
  {
    id: 'olej-dana', name: 'Olej syntetyczny SAE 75W-140 do Dana 80', number: 'GM 12346140 · 75W-140', gmNumber: '12346140',
    fitment: 'tylko C3500HD z mostem Dana 11 cali; pojemność 4,0 l',
    note: 'Manual: Differential C3 (HD3500) z Dana — SAE 75W-140 syntetyk GM 12346140 lub odpowiednik (tom 1, s. 0-44, 4-104).',
    search: '75W-140 synthetic gear oil GL-5',
  },
  {
    id: 'uszczelka-10bolt', name: 'Uszczelka pokrywy mostu 10-bolt', number: 'uszczelka 8,5 cala',
    fitment: 'most 10-bolt 8,5/8,625 cala; śruby pokrywy 27 N·m na krzyż',
    note: 'Manual dopuszcza uszczelkę albo RTV; dokręcanie na krzyż 27 N·m (tom 1, s. 4-103, 4-121).',
    search: 'GM 8.5 10 bolt differential cover gasket',
  },
  {
    id: 'uszczelka-14bolt', name: 'Uszczelka pokrywy mostu 14-bolt SF', number: 'uszczelka 9,5 cala',
    fitment: 'most 14-bolt semi-float 9,5 cala; śruby pokrywy 27 N·m, korek wlewowy 24 N·m',
    note: 'Momenty z tabeli manuala dla koła 9,5 cala (tom 1, s. 4-103).',
    search: 'GM 9.5 14 bolt semi float differential cover gasket',
  },
  {
    id: 'uszczelniacz-kola', name: 'Uszczelniacz półosi (koła) semi-float', number: 'uszczelniacz półosi SF',
    fitment: 'osobny rozmiar dla 8,5/8,625 i 9,5 cala — dobieraj po moście i VIN',
    note: 'Wymiana wymaga zdjęcia pokrywy i wysunięcia półosi po wyjęciu zabezpieczenia C-clip (tom 1, s. 4-116–4-121).',
    search: 'GM 10 bolt axle shaft seal 1999 Suburban',
  },
  {
    id: 'lozysko-kola', name: 'Łożysko koła tylnego semi-float', number: 'łożysko półosi SF',
    fitment: 'dobieraj po rozmiarze mostu; w SF bieżnią jest sama półoś — obejrzyj ją przed zakupem',
    note: 'Manual: ściągacz za łożysko, montaż dobijakiem do oporu o rurę (tom 1, s. 4-118–4-119). Uszkodzona półoś wymaga wymiany albo łożyska naprawczego — zweryfikuj po VIN.',
    search: 'GM 8.5 rear axle wheel bearing 1999 Tahoe',
  },
  {
    id: 'uszczelniacz-ataku', name: 'Uszczelniacz wałka ataku', number: 'uszczelniacz pinion',
    fitment: 'osobny dla 8,5/8,625, 9,5 i 10,5 cala; wymiana bez zdejmowania kosza',
    note: 'Przed odkręceniem nakrętki zmierz i zapisz moment obrotu wałka oraz oznacz pozycje — preload łożysk zależy od tej nakrętki (tom 1, s. 4-121–4-124).',
    search: 'GM 10 bolt pinion seal 1999 Suburban',
  },
  {
    id: 'mechanizm-g80', name: 'Mechanizm różnicowy G80 Gov-Loc (kosz z blokadą)', number: 'G80 Gov-Loc',
    fitment: 'osobny kosz dla 8,5/8,625, 9,5 i 10,5 cala; producent blokady to Eaton',
    note: 'Manual: części mostu z blokadą są wymienne z mostem otwartym poza zespołem kosza (tom 1, s. 4-163–4-164). Używany kosz sprawdź pod kątem pęknięć i zużycia pakietów.',
    search: 'Eaton G80 Gov Lock carrier GM 9.5 14 bolt',
  },
  {
    id: 'zestaw-przelozenia', name: 'Zestaw koło talerzowe + wałek ataku', number: 'ring and pinion',
    fitment: 'przełożenie musi zgadzać się z przednim mostem w 4x4; dobieraj po moście i RPO',
    note: 'Po wymianie ustaw głębokość wałka, preload i luz międzyzębny 0,13–0,23 mm oraz ślad współpracy (tom 1, s. 4-138–4-147).',
    search: 'GM 9.5 14 bolt ring and pinion 3.73',
  },
  {
    id: 'cylinderki', name: 'Cylinderki hamulcowe tylne (przy swapie)', number: 'cylinderki bębnów',
    fitment: 'dobieraj po średnicy bębna dawcy; przy swapie na 14-bolt SF zwykle większe bębny niż w 10-bolt',
    note: 'Doświadczenie forum: przy swapie wymień cylinderki i uszczelniacze półosi od razu, póki most jest na ziemi (wątek swapu 14-bolt SF, gmt400.com).',
    search: 'rear wheel cylinder 1999 Chevy K2500 drum',
  },
];

export const MOST_TOOLS: GuideTool[] = [
  { name: 'Pompa / strzykawka do oleju przekładniowego', search: 'fluid transfer pump gear oil', note: 'Napełnianie do dolnej krawędzi korka wlewowego; pojemności 2,0–3,08 l (tom 1, s. 4-104, 4-121).' },
  { name: 'Klucz dynamometryczny ok. 10–60 N·m', search: 'torque wrench 10-60 Nm', note: 'Pokrywa 27–34 N·m, korki 24–35 N·m, śruba sworznia satelitów 34–50 N·m (tom 1, s. 4-103, 4-167).' },
  { name: 'Ściągacz udarowy do łożysk półosi', search: 'slide hammer axle bearing puller', note: 'Manualowe narzędzia J 23689/J 29712 chwytają łożysko od tyłu i wyciągają je z rury (tom 1, s. 4-118).' },
  { name: 'Czujnik zegarowy z podstawą magnetyczną', search: 'dial indicator magnetic base backlash', note: 'Pomiar luzu międzyzębnego 0,13–0,23 mm w trzech punktach koła talerzowego (tom 1, s. 4-146).' },
  { name: 'Podnośnik i podstawki warsztatowe', search: 'axle stands jack stands 3 ton', note: 'Serwis oleju, uszczelniacze i swap wymagają uniesionego, podpartego auta; most 14-bolt jest ciężki — planuj pomocnika.' },
  { name: 'Zestaw do odpowietrzania hamulców', search: 'brake bleeder kit vacuum', note: 'Po swapie mostu układ hamulcowy trzeba odpowietrzyć; patrz przewodnik hamulców i ABS.' },
];

export const MOST_VALUES: GuideValue[] = [
  { label: 'Olej mostu z blokadą G80', value: 'SAE 80W-90, tylko GM 1052271 — nie dodawać friction modifier', source: 'GM 1999 tom 1, s. 0-44' },
  { label: 'Olej mostu otwartego', value: 'SAE 80W-90 GM 1052271 lub odpowiednik', source: 'GM 1999 tom 1, s. 0-44' },
  { label: 'Olej Dana 80 (3500HD)', value: 'SAE 75W-140 syntetyk GM 12346140 lub odpowiednik', source: 'GM 1999 tom 1, s. 0-44' },
  { label: 'Pojemności oleju', value: '8,5/8,625 cala: 2,0 l · 9,5 cala: 2,6 l · 10,5 cala: 3,08 l · Dana 11 cali: 4,0 l; poziom do korka wlewowego', source: 'GM 1999 tom 1, s. 4-104, 4-121' },
  { label: 'Załączanie G80', value: 'różnica prędkości kół ok. 100 obr./min lub więcej; powyżej ok. 32 km/h (20 mph) blokada się nie załącza', source: 'GM 1999 tom 1, s. 4-163–4-164' },
  { label: 'RPO przełożeń i G80', value: 'GU4 3.08 · GU6 3.42 · GT4 3.73 · GT5 4.10 · HC4 4.56 · GK9 4.63 · G80 = blokada (w liście RPO nazwana Positraction)', source: 'GM 1999 tom 1, s. 0-16' },
  { label: 'Kody broadcast na rurze', value: 'ZTM 3.08 · ZTN/ZTU/ZTW/ZSY/ZA2/ZC2 3.42 · ZTP/ZTR/ZTS/ZTX/ZSZ/ZB2/ZD2 3.73 · ZTT/ZF2 4.10 · ZH2 4.56 (prawa rura przy koszu)', source: 'GM 1999 tom 1, s. 0-14' },
  { label: 'Momenty pokrywy i korka', value: 'pokrywa: 27 N·m (8,5 i 9,5 cala), 34 N·m (10,5), 47 N·m (Dana 11); korek wlewowy: 34 / 24 / 35 / 33 N·m', source: 'GM 1999 tom 1, s. 4-103' },
  { label: 'Śruba sworznia satelitów', value: '34 N·m (8,5/8,625 i 9,5 cala); śruba blokująca mechanizmu G80: 36 N·m (8,5) / 50 N·m (9,5)', source: 'GM 1999 tom 1, s. 4-103, 4-167' },
  { label: 'Luz międzyzębny (backlash)', value: '0,13–0,23 mm; różnica między punktami pomiaru maks. 0,05 mm', source: 'GM 1999 tom 1, s. 4-146' },
  { label: 'Normalny hałas mostu', value: 'lekki hałas w wąskim zakresie, szczyt zwykle 60–100 km/h, sam w sobie nie oznacza usterki', source: 'GM 1999 tom 1, s. 4-109' },
];

const GM99_1 = 'Manual serwisowy GM 1999 C/K Truck, tom 1 (GMT/99-CK-1)';
const FORUM_SWAP = 'Forum gmt400.com, wątek „K1500 Rear axle swap (6-lug 10-bolt to 6-lug 14-bolt sf)” — doświadczenie użytkowników, nie procedura GM: https://www.gmt400.com/threads/k1500-rear-axle-swap-6-lug-10-bolt-to-6-lug-14-bolt-sf.34127/';
const FORUM_G80 = 'Forum gmt400.com, wątki o G80 (doświadczenie użytkowników): https://www.gmt400.com/threads/lets-talk-about-the-g80.75762/ · https://www.gmt400.com/threads/g80-9-5-rear-end.53297/ · https://www.gmt400.com/threads/rear-axle-question-g80-4-10.49294/';
const L = {
  diagnoza: { href: '/diagnoza', label: 'Diagnoza objawów' },
  usterki: { href: '/usterki', label: 'Baza usterek' },
  naped: { href: '/poradniki/naped-4x4', label: 'Przewodnik: napęd 4x4 NVG 246' },
  hamulce: { href: '/poradniki/hamulce-abs', label: 'Przewodnik: hamulce i ABS' },
  zamiennosc: { href: '/poradniki/zamiennosc', label: 'Przewodnik: zamienność części' },
  holowanie: { href: '/poradniki/holowanie-14-bolt', label: 'Przewodnik: holowanie i 14-bolt (masy, hak, swap)' },
  gdzieKupic: { href: '/poradniki/gdzie-kupic', label: 'Przewodnik: gdzie kupić części' },
  skrzynia: { href: '/poradniki/skrzynia-4l60e', label: 'Przewodnik: skrzynia 4L60-E' },
  rpo: { href: '/narzedzia/rpo', label: 'Dekoder RPO (G80, GU6, GT4, GT5)' },
  momenty: { href: '/momenty-dokrecania', label: 'Momenty dokręcania' },
  pojemnosci: { href: '/pojemnosci', label: 'Pojemności i płyny' },
  diyVss: { href: '/diy/wymiana-czujnika-vss', label: 'DIY: wymiana czujnika VSS' },
};

export const MOST_START = 'E0';

export const MOST_NODES: Record<string, GuideNode> = {
  E0: {
    id: 'E0', kind: 'start',
    title: 'Co robi tylny most?',
    short: 'Wybierz objaw albo zadanie: blokada, hałas, wyciek, rozpoznanie, swap.',
    graphic: 'rozpoznanie',
    sections: [
      {
        heading: 'Zasada: najpierw rozpoznaj most, potem diagnozuj',
        body: [
          'GMT400 ma cztery tylne mosty: 10-bolt 8,5/8,625 cala, 14-bolt semi-float 9,5 cala, 14-bolt full-float 10,5 cala i Dana 80 11 cali w 3500HD. Manual identyfikuje je rozmiarem koła talerzowego, producentem (American Axle albo Dana) i typem półosi; blokadę G80 dostarcza Eaton (tom 1, s. 4-163).',
          'Od rozpoznania zależy wszystko: olej i pojemność, uszczelki, łożyska i to, czy blokada w ogóle ma prawo działać przy danej prędkości.',
        ],
        bullets: [
          'Kod G80 na naklejce SPID oznacza blokadę z fabryki — ale most mógł być wymieniony przez poprzedniego właściciela.',
          'Do mostu z G80 nie dodawaj friction modifier — manual zakazuje tego wprost (s. 0-44).',
          'Przełożenie tylnego mostu w 4x4 musi zgadzać się z przednim, inaczej napęd się wiąże.',
        ],
      },
    ],
    links: [L.rpo, L.naped, L.diagnoza, L.pojemnosci],
    answers: [
      { label: 'Jedno koło się kręci, drugie stoi', next: 'A1' },
      { label: 'Wycie / szum z tyłu przy jeździe', next: 'A2' },
      { label: 'Stuki przy ruszaniu i zmianie obciążenia', next: 'A3' },
      { label: 'Wyciek oleju z mostu', next: 'A4' },
      { label: 'Jaki mam most i przełożenie? Czy mam G80?', next: 'A5' },
      { label: 'Chcę mocniejszy most: swap 14-bolt SF', next: 'A6' },
      { label: 'Wibracje / dudnienie przy 90–100 km/h', next: 'A7' },
      { label: 'Jak działa G80 Gov-Loc?', next: 'T3' },
    ],
    sources: [`${GM99_1}, s. 4-163 (rodzaje mostów), s. 0-44 (oleje)`],
  },
  A1: {
    id: 'A1', kind: 'question',
    title: 'Jedno koło się kręci, drugie stoi — czy blokada działa?',
    short: 'G80 blokuje dopiero przy różnicy ok. 100 obr./min i tylko przy małej prędkości auta.',
    graphic: 'g80',
    sections: [
      {
        heading: 'Kiedy G80 ma prawo nie blokować',
        body: [
          'Blokada załącza się, gdy różnica prędkości kół osiągnie ok. 100 obr./min, a powyżej ok. 32 km/h zapadka odsuwa się od ciężarków regulatora i most celowo się nie blokuje (tom 1, s. 4-163–4-164). Powolne kręcenie kołem na podnośniku albo delikatny poślizg na lodzie mogą więc wyglądać jak „brak blokady”, choć mechanizm jest sprawny.',
          'Przy lekkim obciążeniu same pakiety sprzęgieł stawiają opór i koła na podnośniku potrafią kręcić się razem — to też nie dowodzi pełnej blokady pod obciążeniem.',
        ],
        bullets: [
          'Najpierw potwierdź, że G80 w ogóle jest w moście: kod na SPID to za mało po latach wymian.',
          'Sprawdź olej: zły olej z friction modifier to częsty powód słabej pracy blokady według forum — manual zakazuje dodatku.',
          'Uszkodzony regulator, pęknięty kosz albo zużyte pakiety dają brak blokady mimo spełnionych warunków.',
        ],
      },
    ],
    partIds: ['olej-80w90', 'mechanizm-g80'],
    links: [L.rpo, L.naped, L.usterki],
    answers: [
      { label: 'Jak działa G80 — mechanizm krok po kroku', next: 'T3' },
      { label: 'Bezpieczny test blokady', next: 'T4' },
      { label: 'Olej bez friction modifier i poziom', next: 'T5' },
      { label: 'Czy na pewno mam G80? Rozpoznanie', next: 'T1' },
    ],
    sources: [`${GM99_1}, s. 4-163–4-164 (działanie blokady), s. 0-44 (olej)`, FORUM_G80],
  },
  A2: {
    id: 'A2', kind: 'question',
    title: 'Wycie lub szum z tyłu — most, opony czy łożysko?',
    short: 'Manual każe najpierw wykluczyć opony, drogę, silnik i skrzynię, potem rozdzielić hałas kół zębatych od łożysk.',
    sections: [
      {
        heading: 'Kolejność wykluczania według manuala',
        body: [
          'Hałas opon zmienia się z nawierzchnią, hałas mostu nie; chwilowe dopompowanie opon do 345 kPa (50 psi) tylko do testu zmienia hałas opon, a mostu nie. Hałas mostu zwykle cichnie przy toczeniu poniżej ok. 48 km/h i zmienia się między napędem a toczeniem, opony brzmią podobnie (tom 1, s. 4-109).',
          'Jeśli hałas da się wywołać na postoju, kręcąc silnikiem na neutralu do obrotów odpowiadających prędkości jazdy, źródłem jest silnik albo skrzynia, nie most. Lekki hałas mostu w wąskim zakresie ze szczytem 60–100 km/h manual uznaje za normalny.',
        ],
        bullets: [
          'Wycie zmieniające się drive/float/coast = zwykle zazębienie koła talerzowego i wałka.',
          'Stały, szorstki szum rosnący z prędkością = łożyska; ton łożysk zmienia się z prędkością, ton kół zębatych trzyma się zakresu.',
          'Nie testuj hałasu mostu na podniesionych kołach — manual odradza, testuj na gładkiej, równej drodze.',
        ],
      },
    ],
    links: [L.diagnoza, L.usterki, L.hamulce],
    answers: [
      { label: 'Test drive / float / coast krok po kroku', next: 'T6' },
      { label: 'Łożyska kół semi-float: objawy i wymiana', next: 'T7' },
      { label: 'Poziom i rodzaj oleju', next: 'T5' },
      { label: 'To może być normalny hałas', next: 'R6' },
    ],
    sources: [`${GM99_1}, s. 4-109–4-111 (diagnostyka hałasu)`],
  },
  A3: {
    id: 'A3', kind: 'question',
    title: 'Stuki przy ruszaniu, zmianie biegu i obciążenia',
    short: 'Luz w napędzie sumuje się z wału, krzyżaków, zazębienia mostu i półosi — mierz, nie zgaduj.',
    sections: [
      {
        heading: 'Gdzie szukać luzu',
        body: [
          'Pojedynczy stuk przy zmianie kierunku obciążenia to zwykle suma luzów: krzyżaki wału, wielowypusty, luz międzyzębny koła talerzowego (norma 0,13–0,23 mm, s. 4-146) i luzy półosi w koszu. Sam luz międzyzębny w normie potrafi być wyczuwalny ręką na jarzmie.',
          'Manual ostrzega też przed uszkodzeniami zębów: wyszczerbienia od przeciążenia albo uderzenia dają hałas w całym zakresie prędkości, a zatarte satelity od długiego kręcenia jednym kołem potrafią się zakleszczyć na sworzniu (s. 4-110–4-111).',
        ],
        bullets: [
          'Stuk co ok. dwa obroty koła = podejrzane łożysko koła (wgniecione bieżnie), nie zazębienie.',
          'Hałas głównie na zakrętach = satelity i koła koronowe, bo na prostej prawie się nie obracają względem siebie.',
          'Metaliczny odgłos przy załączaniu G80 na śliskim bywa normalny — blokada zapina się mechanicznie.',
        ],
      },
    ],
    partIds: ['zestaw-przelozenia', 'lozysko-kola'],
    links: [L.diagnoza, L.naped, L.skrzynia],
    answers: [
      { label: 'Pomiar luzu i śladu współpracy', next: 'T6' },
      { label: 'Łożyska kół: test i wymiana', next: 'T7' },
      { label: 'Wał napędowy i krzyżaki', next: 'R7' },
      { label: 'Regeneracja mechanizmu różnicowego', next: 'R4' },
    ],
    sources: [`${GM99_1}, s. 4-110–4-111 (hałasy), s. 4-146 (backlash)`],
  },
  A4: {
    id: 'A4', kind: 'question',
    title: 'Wyciek oleju z mostu — pokrywa, półosie czy wałek ataku?',
    short: 'Miejsce wycieku mówi wszystko; zatkany odpowietrznik wypycha olej uszczelniaczami.',
    graphic: 'olej',
    sections: [
      {
        heading: 'Trzy typowe miejsca',
        body: [
          'Pokrywa kosza cieknie po starej uszczelce/RTV i przy zbyt wysokim poziomie. Uszczelniacze półosi w mostach semi-float ciekną na bębny hamulcowe — olej na szczękach to nie tylko wyciek, ale i słabszy hamulec. Uszczelniacz wałka ataku zostawia ślad na przedzie obudowy i na wale.',
          'Wąż odpowietrznika siedzi na obudowie mostów 8,5/8,625 i 9,5 cala (s. 4-129). Zatkany albo zagięty podnosi ciśnienie w moście i wypycha olej najsłabszym uszczelniaczem — sprawdź go przed wymianą uszczelniaczy.',
        ],
        bullets: [
          'Umyj most i przejedź krótko: świeży ślad pokaże źródło lepiej niż stary osad.',
          'Poziom poniżej korka wlewowego przy wycieku = nie jeździj daleko, koła zębate pracują na sucho.',
          'Olej w bębnie: wymień uszczelniacz i sprawdź szczęki — nasiąknięte olejem nadają się do wymiany.',
        ],
      },
    ],
    partIds: ['uszczelka-10bolt', 'uszczelka-14bolt', 'uszczelniacz-kola', 'uszczelniacz-ataku'],
    links: [L.hamulce, L.pojemnosci, L.diagnoza],
    answers: [
      { label: 'Serwis oleju i uszczelka pokrywy', next: 'R1' },
      { label: 'Uszczelniacz i łożysko koła SF', next: 'R2' },
      { label: 'Uszczelniacz wałka ataku i odpowietrznik', next: 'R3' },
      { label: 'Jaki olej i ile go wchodzi', next: 'T5' },
    ],
    sources: [`${GM99_1}, s. 4-116–4-129 (uszczelniacze, odpowietrznik)`],
  },
  A5: {
    id: 'A5', kind: 'question',
    title: 'Jaki mam most, przełożenie i czy jest G80?',
    short: 'Trzy niezależne źródła: naklejka SPID, kod na rurze mostu i oględziny po zdjęciu pokrywy.',
    graphic: 'rozpoznanie',
    sections: [
      {
        heading: 'Od najłatwiejszego do pewnego',
        body: [
          'Naklejka SPID podaje fabryczne RPO: G80 to blokada, GU4/GU6/GT4/GT5/HC4/GK9 to przełożenia 3.08–4.63 (s. 0-16). Kod broadcast wybity na prawej rurze mostu przy koszu podaje przełożenie, producenta i datę budowy samego mostu (s. 0-14) — to ważniejsze, gdy most był wymieniany.',
          'Pewność daje dopiero zdjęcie pokrywy: policzysz zęby koła talerzowego i wałka oraz zobaczysz, czy w koszu jest mechanizm blokady z regulatorem, czy otwarty mechanizm z satelitami.',
        ],
        bullets: [
          'Śruby pokrywy: 10 = 8,5/8,625 cala, 14 = 9,5 SF albo 10,5 FF; kołnierz piasty rozstrzyga full-float.',
          'Forum zwraca uwagę, że sprzedawcy często ogłaszają „posi” bez kodu G80 — weryfikuj oględzinami, nie ogłoszeniem.',
          'Przełożenie z oznaczeń na kole talerzowym (liczba zębów) to doświadczenie forum; manual pewniej wskazuje kod na rurze i RPO.',
        ],
      },
    ],
    links: [L.rpo, L.zamiennosc, L.gdzieKupic],
    answers: [
      { label: 'Rozpoznanie mostu po pokrywie i półosiach', next: 'T1' },
      { label: 'Przełożenie: RPO, kod na rurze, liczenie zębów', next: 'T2' },
      { label: 'Checklista oględzin używanego mostu', next: 'T11' },
      { label: 'Jak wygląda mechanizm G80 w środku', next: 'T3' },
    ],
    sources: [`${GM99_1}, s. 0-14 (kod broadcast), s. 0-16 (RPO), s. 4-163 (rodzaje mostów)`, FORUM_SWAP],
  },
  A6: {
    id: 'A6', kind: 'question',
    title: 'Swap na 14-bolt semi-float — czy warto i co sprawdzić?',
    short: '6-śrubowy 14-bolt SF z 2500 to najprostsze wzmocnienie 1500 bez zmiany kół.',
    graphic: 'swap',
    sections: [
      {
        heading: 'Dlaczego ludzie to robią',
        body: [
          'Most 9,5 cala ma większe koło talerzowe, grubsze półosie i zwykle większe bębny niż 10-bolt 8,5 cala, a wersja 6-śrubowa z K2500 pasuje do kół 1500. Forum opisuje kompletny swap krok po kroku, łącznie z przygotowaniem dawcy i regulacją linek postojowego po montażu.',
          'Warunek krytyczny w 4x4: przełożenie dawcy musi zgadzać się z przednim mostem. Drugi warunek to zgodność mocowań resorów, amortyzatorów, linek hamulca postojowego, przewodu hamulcowego i jarzma wału — porównaj przed zakupem, nie po.',
        ],
        bullets: [
          'Dawca z G80 to bonus, ale sprawdź blokadę oględzinami — ogłoszeniowe „posi” bywa otwartym mechanizmem.',
          'Przy okazji wymień uszczelniacze półosi i cylinderki hamulcowe, póki most leży na ziemi (doświadczenie forum).',
          'Po swapie: nowy olej bez friction modifier, odpowietrzenie hamulców, regulacja postojowego i kontrola luzu międzyzębnego.',
        ],
      },
    ],
    partIds: ['uszczelniacz-kola', 'cylinderki', 'olej-80w90', 'uszczelka-14bolt'],
    links: [L.holowanie, L.zamiennosc, L.hamulce, L.naped, L.gdzieKupic],
    answers: [
      { label: 'Checklista zgodności przed zakupem dawcy', next: 'T9' },
      { label: '„Gov-bomb” w 10-bolt vs trwałość w 14-bolt', next: 'T10' },
      { label: 'Swap krok po kroku', next: 'R5' },
      { label: 'Przełożenie dawcy a przód i prędkościomierz', next: 'T12' },
    ],
    sources: [`${GM99_1}, s. 4-103–4-104 (specyfikacje 9,5 cala), s. 4-163`, FORUM_SWAP, FORUM_G80],
  },
  A7: {
    id: 'A7', kind: 'question',
    title: 'Wibracje i dudnienie przy ok. 90–100 km/h',
    short: 'Manual wskazuje najpierw wał napędowy: wyważenie, błoto, brak ciężarków, uszkodzenia.',
    sections: [
      {
        heading: 'Body boom według manuala',
        body: [
          'Dudnienie nadwozia przy 90–100 km/h (55–65 mph) manual łączy z niewyważonym wałem napędowym; luz na wielowypuście pogarsza wyważenie. Przyczyny z listy: błoto lub konserwacja na wale, brak ciężarków wyważających wału lub kołnierza, wygięcia i wgniecenia wału oraz nierówne opony (s. 4-109).',
          'Dopiero po wykluczeniu wału, opon i łożysk kół podejrzewaj sam most. Wibracja zależna od obciążenia (gaz/toczenie) kieruje raczej na krzyżaki i kąty wału niż na zazębienie.',
        ],
        bullets: [
          'Oznacz pozycje wału i kołnierzy przed demontażem — manual każe składać w tej samej relacji (s. 4-122).',
          'Sprawdź krzyżaki ręką: luz, zatarcie albo rdza na panewkach dyskwalifikują.',
          'Po swapie mostu albo podniesieniu zawieszenia kąty wału zmieniają się — to częste źródło wibracji.',
        ],
      },
    ],
    links: [L.diagnoza, L.naped, L.usterki],
    answers: [
      { label: 'Wał napędowy i krzyżaki: naprawa', next: 'R7' },
      { label: 'Test hałasu drive / float / coast', next: 'T6' },
      { label: 'Łożyska kół: test', next: 'T7' },
    ],
    sources: [`${GM99_1}, s. 4-109 (body boom), s. 4-122 (oznaczanie wału)`],
  },
  T1: {
    id: 'T1', kind: 'check', level: 'każdy',
    title: 'Rozpoznanie mostu: pokrywa, półosie, piasty',
    short: 'Policz śruby pokrywy i sprawdź końce półosi — to rozstrzyga typ mostu bez rozbierania.',
    graphic: 'rozpoznanie',
    sections: [
      {
        heading: 'Cztery mosty GMT400',
        body: [
          'American Axle dostarczał mosty 8,5, 8,625, 9,5 i 10,5 cala, Dana most 11 cali (Dana 80) do 3500HD; blokada jest produkcji Eaton (s. 4-163). Rozmiar oznacza średnicę koła talerzowego.',
        ],
        bullets: [
          '10 śrub pokrywy, okrągły kształt = 10-bolt 8,5/8,625 cala, półosie semi-float na zabezpieczeniach C-clip.',
          '14 śrub, kanciasta pokrywa, brak kołnierza piasty = 14-bolt semi-float 9,5 cala, też C-clip.',
          '14 śrub i kołnierz piasty przykręcany na końcu półosi = 14-bolt full-float 10,5 cala; półoś można wyjąć bez zdejmowania koła z piasty.',
          'Dana 80: numer części i data na prawej rurze od strony pokrywy, model odlany na obudowie, tabliczki na pokrywie z przełożeniem i smarowaniem; brak korka spustowego (s. 4-164).',
        ],
      },
      {
        heading: 'Semi-float a full-float w praktyce',
        body: [
          'W semi-float półoś niesie ciężar auta i jest bieżnią łożyska koła; jej złamanie oznacza utratę koła. W full-float ciężar niosą łożyska piasty, a półoś tylko napędza — dlatego 10,5 cala i Dana 80 trafiały do najcięższych wersji.',
        ],
      },
    ],
    links: [L.rpo, L.zamiennosc, L.pojemnosci],
    answers: [
      { label: 'Przełożenie i kod na rurze', next: 'T2' },
      { label: 'Olej i pojemność mojego mostu', next: 'T5' },
      { label: 'Swap na 14-bolt SF', next: 'A6' },
    ],
    sources: [`${GM99_1}, s. 4-163–4-164 (rodzaje mostów, Dana 80)`],
  },
  T2: {
    id: 'T2', kind: 'check', level: 'każdy',
    title: 'Przełożenie: RPO, kod broadcast i liczenie zębów',
    short: 'SPID mówi, co wyjechało z fabryki; kod na rurze i zęby mówią, co jest w aucie dziś.',
    sections: [
      {
        heading: 'Trzy źródła, od najsłabszego',
        steps: [
          'Naklejka SPID: GU4 3.08, GU6 3.42, GT4 3.73, GT5 4.10, HC4 4.56, GK9 4.63; G80 osobno oznacza blokadę (s. 0-16).',
          'Kod broadcast na prawej rurze mostu przy koszu, od przodu: przełożenie, producent i data budowy mostu; przykładowo ZTM to 3.08, ZTT/ZF2 to 4.10, ZH2 to 4.56 (s. 0-14).',
          'Po zdjęciu pokrywy: podziel liczbę zębów koła talerzowego przez liczbę zębów wałka ataku — to przełożenie rzeczywiste, niezależne od papierów.',
        ],
      },
      {
        heading: 'Dlaczego to ważne',
        body: [
          'W 4x4 przełożenie tyłu musi zgadzać się z przodem; niezgodność wiąże napęd i niszczy skrzynkę rozdzielczą. Zmiana przełożenia albo rozmiaru opon zmienia też wskazania prędkościomierza i punkty zmiany biegów — kalibracja siedzi w module sterującym, a czujnik prędkości bierze sygnał z wału.',
        ],
        bullets: [
          'Kupując dawcę do swapu, żądaj zdjęcia kodu na rurze albo policz zęby przy oględzinach.',
          'Oznaczenia na kole talerzowym forum traktuje jako szybką weryfikację — traktuj je jako wskazówkę, liczenie zębów jest pewne.',
        ],
      },
    ],
    links: [L.rpo, L.naped, L.diyVss, L.zamiennosc],
    answers: [
      { label: 'Przełożenie a opony i prędkościomierz', next: 'T12' },
      { label: 'Checklista zakupu dawcy', next: 'T9' },
      { label: 'Rozpoznanie typu mostu', next: 'T1' },
    ],
    sources: [`${GM99_1}, s. 0-14 (broadcast), s. 0-16 (RPO)`, FORUM_G80],
  },
  T3: {
    id: 'T3', kind: 'info',
    title: 'Jak działa G80 Gov-Loc — regulator, krzywka, pakiety',
    short: 'To automatyczna blokada, nie LSD: przy małej różnicy kół działa jak otwarty mechanizm.',
    graphic: 'g80',
    sections: [
      {
        heading: 'Mechanizm według manuala',
        body: [
          'Na co dzień most z blokadą zachowuje się jak zwykły mechanizm różnicowy. Przy lekkim obciążeniu pakiety sprzęgieł wielopłytkowych stawiają pewien opór dzięki sile rozdzielającej zęby, więc koła nie są całkowicie wolne względem siebie (s. 4-163).',
          'Gdy jedno koło zacznie kręcić się wyraźnie szybciej, ciężarki regulatora odśrodkowego wychodzą na zewnątrz i zaczepiają zapadkę przy różnicy ok. 100 obr./min. Zapadka przytrzymuje krzywkę, krzywka dociska pakiety sprzęgieł i oba koła koronowe blokują się z koszem — koła obracają się razem. Różnica 100 obr./min pozwala normalnie skręcać bez załączania blokady.',
          'Powyżej ok. 32 km/h zapadka pokonuje napięcie sprężyny i odsuwa się od ciężarków: blokada celowo się nie załącza, bo przy tej prędkości dodatkowa trakcja zwykle nie jest potrzebna (s. 4-164).',
        ],
        bullets: [
          'G80 to nie klasyczne LSD/posi z preloadem — stąd zaskoczenie, że na podnośniku koła kręcą się przeciwnie.',
          'W liście RPO manual nazywa G80 „Positraction”, choć mechanizm jest blokadą Gov-Loc Eaton (s. 0-16, 4-163).',
          'Części mostu z blokadą są wymienne z mostem otwartym poza zespołem kosza (s. 4-164).',
        ],
      },
    ],
    partIds: ['mechanizm-g80', 'olej-80w90'],
    links: [L.rpo, L.naped],
    answers: [
      { label: 'Test blokady w praktyce', next: 'T4' },
      { label: 'G80 a LSD — mity i różnice', next: 'I1' },
      { label: 'Trwałość: 10-bolt kontra 14-bolt', next: 'T10' },
    ],
    sources: [`${GM99_1}, s. 4-163–4-164 (opis blokady), s. 0-16 (RPO G80)`],
  },
  T4: {
    id: 'T4', kind: 'check', level: 'każdy',
    title: 'Bezpieczny test blokady G80',
    short: 'Testuj powoli, na śliskiej nawierzchni, bez gwałtownego gazu — blokada zapina się uderzeniowo.',
    graphic: 'g80',
    sections: [
      {
        heading: 'Test drogowy (doświadczenie forum, warunki z manuala)',
        steps: [
          'Znajdź bezpieczne miejsce: jedno koło na śliskim (lód, mokra trawa, żwir), drugie na przyczepnym; prędkość auta mała, wyraźnie poniżej 32 km/h.',
          'Ruszaj płynnie, dodając gazu stopniowo. Sprawna blokada po krótkim uślizgu zapina drugie koło — auto rusza oboma kołami, czasem ze słyszalnym stukiem zapadki.',
          'Powtórz z drugiej strony. Brak zapinania przy wyraźnym kręceniu jednym kołem i małej prędkości = podejrzenie zużycia pakietów, uszkodzenia regulatora albo braku G80 w moście.',
        ],
        bullets: [
          'Nie testuj gwałtownym gazem z miejsca na asfalcie: uderzeniowe zapinanie przy dużej różnicy prędkości to właśnie scenariusz uszkodzeń kosza w 10-bolt według forum.',
          'Kręcenie kołem ręką na podnośniku nie rozstrzyga: nie osiągniesz różnicy 100 obr./min w kontrolowany sposób.',
          'Przed werdyktem sprawdź olej i jego poziom — zły olej potrafi osłabić blokadę.',
        ],
      },
    ],
    partIds: ['olej-80w90', 'mechanizm-g80'],
    links: [L.diagnoza, L.naped],
    answers: [
      { label: 'Olej i poziom — najpierw to', next: 'T5' },
      { label: 'Zdjęcie pokrywy i oględziny kosza', next: 'T11' },
      { label: 'Wymiana kosza / regeneracja', next: 'R4' },
    ],
    sources: [`${GM99_1}, s. 4-163–4-164 (warunki załączania)`, FORUM_G80],
  },
  T5: {
    id: 'T5', kind: 'check', level: 'każdy',
    title: 'Olej mostu: 80W-90 bez friction modifier',
    short: 'Manual zakazuje dodatku do LSD w moście z G80. Poziom do korka wlewowego.',
    graphic: 'olej',
    sections: [
      {
        heading: 'Co lać i ile',
        body: [
          'Most otwarty: SAE 80W-90 GM 1052271 lub odpowiednik. Most z blokadą G80: ten sam olej, ale manual pisze wprost „tylko GM 1052271, nie dodawać friction modifier” — także w wersji z silnikiem diesla. Dana 80 w 3500HD to wyjątek: syntetyk SAE 75W-140 GM 12346140 (s. 0-44).',
          'Pojemności: 8,5/8,625 cala 2,0 l, 9,5 cala 2,6 l, 10,5 cala 3,08 l, Dana 11 cali 4,0 l (s. 4-104). Poziom ustala dolna krawędź otworu korka wlewowego przy aucie na równym podłożu (s. 4-121).',
        ],
        bullets: [
          'Olej „do LSD” z gotowym friction modifier to zły wybór do G80 mimo podobnej nazwy na etykiecie — czytaj skład, nie marketing.',
          'Przy C3500HD w ciężkiej eksploatacji manual skraca wymianę oleju Dana do 3 000 mil/3 miesięcy, a syntetyk wydłuża ją do 30 000 mil (s. 4-104).',
          'Większość mostów nie ma korka spustowego: olej spuszczasz, zdejmując pokrywę — przy okazji obejrzysz kosz i magnes.',
        ],
      },
    ],
    partIds: ['olej-80w90', 'olej-dana', 'uszczelka-10bolt', 'uszczelka-14bolt'],
    toolNames: ['Pompa / strzykawka do oleju przekładniowego'],
    links: [L.pojemnosci, L.momenty],
    answers: [
      { label: 'Wymiana oleju i uszczelki pokrywy', next: 'R1' },
      { label: 'Momenty pokrywy i korków', next: 'T13' },
      { label: 'Test blokady po wymianie oleju', next: 'T4' },
    ],
    sources: [`${GM99_1}, s. 0-44 (oleje), s. 4-104 (pojemności), s. 4-121 (poziom)`],
  },
  T6: {
    id: 'T6', kind: 'check', level: 'z narzędziami',
    title: 'Diagnostyka hałasu: drive, float, coast i pomiar luzu',
    short: 'Trzy stany obciążenia rozdzielają zazębienie od łożysk; luz mierzysz czujnikiem zegarowym.',
    sections: [
      {
        heading: 'Test drogowy z manuala',
        body: [
          'Drive to przyspieszanie i mocne ciągnięcie, float to lekkie trzymanie gazu bez napędu i bez hamowania silnikiem, coast to toczenie bez gazu. Hałas zazębienia pojawia się w jednym z tych stanów i trzyma się wąskiego zakresu prędkości; hałas łożysk zmienia ton razem z prędkością (s. 4-110–4-111).',
          'Łożyska wałka ataku dają ciągły, niski szum od małej prędkości, bo kręcą się szybciej niż koła. Łożyska kosza brzmią niżej i bardziej szorstko. Satelity hałasują głównie na zakrętach.',
        ],
        bullets: [
          'Wycie tylko pod obciążeniem, cicho przy toczeniu = strona napędowa zębów albo ustawienie wałka.',
          'Wycie przy toczeniu, cicho pod gazem = strona coast, też ustawienie zazębienia.',
          'Uszkodzone zęby hałasują w całym zakresie; przyczyny z manuala: za mało oleju, zły olej, za mały luz, złe ustawienie, poluzowana nakrętka wałka.',
        ],
      },
      {
        heading: 'Pomiar luzu międzyzębnego',
        steps: [
          'Czujnik zegarowy na podstawie magnetycznej, końcówka na pięcie zęba koła talerzowego.',
          'Norma 0,13–0,23 mm, mierzona w trzech punktach; różnica między punktami maks. 0,05 mm (s. 4-146).',
          'Regulacja przekładaniem podkładek między stronami kosza — suma grubości ma zostać ta sama, inaczej zmieni się preload łożysk kosza.',
        ],
      },
    ],
    toolNames: ['Czujnik zegarowy z podstawą magnetyczną'],
    links: [L.diagnoza, L.usterki, L.momenty],
    answers: [
      { label: 'Łożyska kół semi-float', next: 'T7' },
      { label: 'Regeneracja / ustawienie zazębienia', next: 'R4' },
      { label: 'Normalny hałas — zostawić?', next: 'R6' },
    ],
    sources: [`${GM99_1}, s. 4-109–4-111 (hałasy), s. 4-146 (backlash)`],
  },
  T7: {
    id: 'T7', kind: 'check', level: 'z narzędziami',
    title: 'Łożyska kół semi-float: objawy i droga wymiany',
    short: 'Szorstki szum przy toczeniu na neutralu i stuk co ok. dwa obroty koła to ich sygnatura.',
    sections: [
      {
        heading: 'Rozpoznanie',
        body: [
          'Zużyte łożysko koła daje wibrację i pomruk, który trwa przy toczeniu ze skrzynią na neutralu. Wgniecione bieżnie stukają lub klikają mniej więcej co dwa obroty koła, bo wałeczki obracają się wolniej niż półoś. Na podnośniku obracaj kołem ręką i słuchaj przy piaście (s. 4-110).',
          'W mostach semi-float bieżnią łożyska jest powierzchnia półosi. Jeśli półoś jest wytarta lub wżarta, nowe łożysko na starej półosi szybko wróci z hałasem — obejrzyj półoś przed zamówieniem części.',
        ],
        bullets: [
          'Olej na bębnie i szczękach często idzie w parze: uszczelniacz i łożysko wymieniaj razem.',
          'W full-float 10,5 cala łożyska piasty reguluje nakrętka: dokręcenie 68 N·m przy obracaniu piasty, potem 47 N·m i cofnięcie o 135–150 stopni (s. 4-163) — inna procedura niż SF.',
        ],
      },
      {
        heading: 'Wymiana w SF w skrócie (manual s. 4-116–4-121)',
        steps: [
          'Koło i bęben w dół, pokrywa kosza w dół, olej do miski.',
          'Śruba sworznia satelitów w dół; w moście z blokadą wysuń sworzeń częściowo i ustaw mechanizm tak, by zdjąć zabezpieczenie półosi (C-clip).',
          'Wsuń półoś do środka, zdejmij C-clip, wysuń półoś ostrożnie, by nie uszkodzić uszczelniacza.',
          'Uszczelniacz i łożysko wyciągnij ściągaczem; nowe łożysko dobij do oporu, uszczelniacz osadź równo, wnękę między wargami uszczelniacza nasmaruj.',
          'Złóż w odwrotnej kolejności, śruby pokrywy na krzyż 27 N·m, olej do korka wlewowego.',
        ],
      },
    ],
    partIds: ['lozysko-kola', 'uszczelniacz-kola', 'uszczelka-10bolt', 'uszczelka-14bolt', 'olej-80w90'],
    toolNames: ['Ściągacz udarowy do łożysk półosi', 'Podnośnik i podstawki warsztatowe'],
    links: [L.hamulce, L.diagnoza],
    answers: [
      { label: 'Wymiana łożyska i uszczelniacza — rozwiązanie', next: 'R2' },
      { label: 'Olej po naprawie', next: 'T5' },
      { label: 'Hałas to nie łożysko koła', next: 'T6' },
    ],
    sources: [`${GM99_1}, s. 4-110 (objawy), s. 4-116–4-121 (wymiana), s. 4-163 (regulacja FF)`],
  },
  T8: {
    id: 'T8', kind: 'check', level: 'z narzędziami',
    title: 'Wycieki: pokrywa, wałek ataku, odpowietrznik',
    short: 'Najgroźniejszy jest uszczelniacz wałka ataku — jego nakrętka ustala preload łożysk.',
    sections: [
      {
        heading: 'Uszczelniacz wałka ataku bez rozbierania mostu',
        body: [
          'Manual pozwala wymienić uszczelniacz i kołnierz wałka przy moście w aucie (s. 4-121). Warunki: oznacz pozycje wału, kołnierza i nakrętki, policz odsłonięte gwinty i zmierz moment potrzebny do obrotu wałka przed demontażem — po złożeniu preload ma wrócić do zapisanego pomiaru, a nie do zgadywanej wartości.',
          'Poluzowana nakrętka wałka to jedna z przyczyn zatarcia zębów z listy manuala (s. 4-110). Jeśli nakrętka była luźna, sam uszczelniacz nie wystarczy — zazębienie i łożyska wymagają oględzin.',
        ],
        bullets: [
          'Pokrywa: stara uszczelka/RTV i dokręcanie na krzyż 27 N·m (8,5 i 9,5 cala) rozwiązują większość wycieków.',
          'Odpowietrznik na obudowie 8,5/8,625 i 9,5 cala (s. 4-129): zatkany wypycha olej uszczelniaczami, zagięty wąż działa tak samo.',
          'Po każdej naprawie wycieku uzupełnij olej do korka i sprawdź poziom po krótkiej jeździe.',
        ],
      },
    ],
    partIds: ['uszczelniacz-ataku', 'uszczelka-10bolt', 'uszczelka-14bolt', 'olej-80w90'],
    toolNames: ['Klucz dynamometryczny ok. 10–60 N·m'],
    links: [L.momenty, L.pojemnosci, L.diagnoza],
    answers: [
      { label: 'Naprawa uszczelniacza wałka i odpowietrznika', next: 'R3' },
      { label: 'Serwis oleju i pokrywy', next: 'R1' },
      { label: 'Momenty dokręcania mostu', next: 'T13' },
    ],
    sources: [`${GM99_1}, s. 4-121–4-124 (uszczelniacz wałka), s. 4-129 (odpowietrznik), s. 4-110`],
  },
  T9: {
    id: 'T9', kind: 'check', level: 'z narzędziami',
    title: 'Swap 14-bolt SF: checklista zgodności dawcy',
    short: 'Przełożenie, koła, hamulce, linki, wał i mocowania — porównaj przed zakupem.',
    graphic: 'swap',
    sections: [
      {
        heading: 'Co musi się zgadzać',
        bullets: [
          'Przełożenie dawcy równe przedniemu mostowi (4x4) — kod na rurze albo policzenie zębów, nie słowo sprzedawcy.',
          'Rozstaw śrub kół: 6-śrubowy SF z 2500 pasuje do kół 1500; 8-śrubowa wersja wymaga innych kół.',
          'Bębny i cylinderki dawcy: średnica bębna, linki postojowego i ich mocowania do ramy.',
          'Jarzmo wałka ataku i długość wału: porównaj z obecnym mostem, różnice wymagają przeróbki wału.',
          'Mocowania resorów i amortyzatorów oraz przewód hamulcowy i odpowietrznik.',
          'Blokada G80 w dawcy potwierdzona oględzinami po zdjęciu pokrywy.',
        ],
      },
      {
        heading: 'Przygotowanie dawcy (doświadczenie forum)',
        body: [
          'Wątek swapu na gmt400.com radzi przygotować most na ziemi: uszczelniacze półosi, cylinderki hamulcowe, oględziny szczęk, czyszczenie magnesu i wnętrza kosza, kontrola śladu współpracy i luzu międzyzębnego przed zalaniem olejem. To tańsze niż ponowny demontaż po montażu.',
        ],
      },
    ],
    partIds: ['uszczelniacz-kola', 'cylinderki', 'olej-80w90'],
    links: [L.zamiennosc, L.hamulce, L.gdzieKupic, L.naped],
    answers: [
      { label: 'Oględziny używanego mostu', next: 'T11' },
      { label: 'Swap krok po kroku', next: 'R5' },
      { label: 'Przełożenie a prędkościomierz', next: 'T12' },
    ],
    sources: [FORUM_SWAP, `${GM99_1}, s. 4-103–4-104 (specyfikacje 9,5 cala)`],
  },
  T10: {
    id: 'T10', kind: 'info',
    title: '„Gov-bomb”: trwałość G80 w 10-bolt kontra 14-bolt',
    short: 'Reputacja z forum dotyczy głównie małego mostu, dużych kół i gwałtownego zapinania.',
    sections: [
      {
        heading: 'Co mówi doświadczenie forum, a co manual',
        body: [
          'Na forum gmt400.com blokada w 10-bolt 8,5 cala ma ksywę „gov-bomb”: przy dużych kołach i gwałtownym gazie uderzeniowe zapinanie potrafi uszkodzić kosz. W 14-bolt SF 9,5 cala ten sam mechanizm uchodzi za znacznie trwalszy, bo cały most jest mocniejszy. To opinia użytkowników, nie dane GM — manual nie podaje limitów kół ani momentu dla G80.',
          'Manual potwierdza za to mechanikę ryzyka: blokada zapina się dopiero przy różnicy ok. 100 obr./min, więc zapinanie zawsze jest zdarzeniem dynamicznym, a długie kręcenie jednym kołem grozi zatarciem satelitów na sworzniu (s. 4-111).',
        ],
        bullets: [
          'Płynne dodawanie gazu na śliskim zmniejsza uderzenie zapinania w każdym moście.',
          'Duże koła, lift i teren to argument za swapem na 14-bolt SF zamiast wzmacniania 10-bolt.',
          'Pęknięty kosz G80 często kończy się wymianą całego mostu — obejrzyj kosz przy każdej wymianie oleju.',
        ],
      },
    ],
    partIds: ['mechanizm-g80'],
    links: [L.zamiennosc, L.usterki],
    answers: [
      { label: 'Swap na 14-bolt SF', next: 'A6' },
      { label: 'Test blokady bez ryzyka', next: 'T4' },
      { label: 'Oględziny kosza przy oleju', next: 'R1' },
    ],
    sources: [FORUM_G80, FORUM_SWAP, `${GM99_1}, s. 4-111, 4-163–4-164`],
  },
  T11: {
    id: 'T11', kind: 'check', level: 'z narzędziami',
    title: 'Checklista oględzin używanego mostu i kosza G80',
    short: 'Pokrywa w dół przed zakupem: zęby, kosz, magnes i olej mówią prawdę.',
    sections: [
      {
        heading: 'Oględziny krok po kroku',
        steps: [
          'Kod broadcast na prawej rurze: przełożenie i data; porównaj z ogłoszeniem i z przednim mostem.',
          'Zdejmij pokrywę: policz zęby koła i wałka, potwierdź obecność mechanizmu G80 z regulatorem.',
          'Obejrzyj zęby: wyszczerbienia, wżery i ślady zatarcia dyskwalifikują albo obniżają cenę do wartości obudowy.',
          'Magnes i olej: drobny szary osad to zużycie, opiłki i kawałki metalu to uszkodzenie.',
          'Obróć jarzmem: płynny obrót bez zacięć, wyczuwalny luz międzyzębny bez stuków, brak luzu promieniowego wałka.',
          'Półosie i bębny: ślady oleju na bębnach, stan szczęk i cylinderków, luzy łożysk kół.',
        ],
        bullets: [
          'Sprzedawca niechętny zdjęciu pokrywy przy moście „z posi” to czerwona flaga z doświadczenia forum.',
          'Zdjęcia kodu na rurze i wnętrza kosza żądaj przed wyjazdem po most z daleka.',
        ],
      },
    ],
    links: [L.gdzieKupic, L.zamiennosc, L.rpo],
    answers: [
      { label: 'Zgodność dawcy do swapu', next: 'T9' },
      { label: 'Przygotowanie i montaż', next: 'R5' },
      { label: 'Przełożenie: weryfikacja', next: 'T2' },
    ],
    sources: [`${GM99_1}, s. 0-14 (kod), s. 4-110–4-111 (uszkodzenia zębów)`, FORUM_SWAP],
  },
  T12: {
    id: 'T12', kind: 'info',
    title: 'Przełożenie, rozmiar opon i prędkościomierz',
    short: 'Zmiana przełożenia lub opon zmienia wskazania i kalibrację — zaplanuj to razem ze swapem.',
    sections: [
      {
        heading: 'Zależności',
        body: [
          'Prędkościomierz i sterowanie skrzynią biorą sygnał z czujnika prędkości wału, więc przełożenie mostu i obwód opon wchodzą do kalibracji modułu. Po zmianie przełożenia albo wyraźnej zmianie rozmiaru opon wskazania prędkości i punkty zmiany biegów rozjadą się z rzeczywistością do czasu korekty kalibracji.',
          'W napędzie 4x4 dochodzi twardy warunek: przód i tył muszą mieć to samo przełożenie. Różnica „o jeden ząb” to wiązanie napędu na przyczepnej nawierzchni i obciążenie skrzynki rozdzielczej.',
        ],
        bullets: [
          'Większe koła bez zmiany przełożenia wydłużają napęd: słabsze ruszanie i częstsze redukcje skrzyni.',
          'Krótsze przełożenie (np. 3.42 → 4.10) pomaga przy dużych kołach, ale podnosi obroty w trasie.',
          'Po swapie zweryfikuj prędkość z GPS i zaplanuj korektę kalibracji; czujnik VSS ma osobny DIY.',
        ],
      },
    ],
    partIds: ['zestaw-przelozenia'],
    links: [L.diyVss, L.naped, L.skrzynia, L.rpo],
    answers: [
      { label: 'Jak ustalić obecne przełożenie', next: 'T2' },
      { label: 'Checklista swapu', next: 'T9' },
      { label: 'Napęd 4x4 i wiązanie', next: 'A1' },
    ],
    sources: [`${GM99_1}, s. 0-14, 0-16 (przełożenia)`, FORUM_G80],
  },
  T13: {
    id: 'T13', kind: 'check', level: 'z narzędziami',
    title: 'Momenty dokręcania mostu według rozmiaru',
    short: 'Pokrywa, korek i śruba sworznia mają inne momenty dla każdego mostu — nie mieszaj tabel.',
    sections: [
      {
        heading: 'Tabela manuala (s. 4-103, 4-167)',
        bullets: [
          '8,5/8,625 cala: pokrywa 27 N·m, korek wlewowy 34 N·m, śruba sworznia satelitów 34 N·m, tarcza hamulca 47 N·m.',
          '9,5 cala: pokrywa 27 N·m, korek 24 N·m, śruba sworznia 34 N·m, tarcza hamulca 142 N·m.',
          '10,5 cala: pokrywa 34 N·m, korek 35 N·m, śruby kołnierza półosi 150 N·m, tarcza 150 N·m.',
          'Dana 11 cali: pokrywa 47 N·m, korek 33 N·m, śruby koła talerzowego 298 N·m, nakrętka wałka 637 N·m.',
          'Śruba blokująca mechanizmu G80: 36 N·m (8,5 cala) i 50 N·m (9,5 cala).',
        ],
      },
      {
        heading: 'Zasady',
        body: [
          'Śruby pokrywy dokręcaj na krzyż, stopniowo, na czystej powierzchni z nową uszczelką albo świeżym RTV (s. 4-121). Nakrętki wałka ataku nie dokręcaj „na moment z tabeli” przy wymianie uszczelniacza — tam obowiązuje pomiar preload sprzed demontażu.',
        ],
      },
    ],
    toolNames: ['Klucz dynamometryczny ok. 10–60 N·m'],
    links: [L.momenty, L.pojemnosci],
    answers: [
      { label: 'Serwis oleju i pokrywy', next: 'R1' },
      { label: 'Uszczelniacz wałka ataku', next: 'R3' },
      { label: 'Olej i pojemności', next: 'T5' },
    ],
    sources: [`${GM99_1}, s. 4-103 (momenty), s. 4-167 (śruba G80), s. 4-121 (pokrywa na krzyż)`],
  },
  I1: {
    id: 'I1', kind: 'info',
    title: 'G80 to nie LSD: mity o „posi” w GMT400',
    short: 'Nazwa Positraction w RPO myli — mechanizm jest automatyczną blokadą Eaton.',
    graphic: 'g80',
    sections: [
      {
        heading: 'Trzy nieporozumienia',
        bullets: [
          '„Koła na podnośniku kręcą się przeciwnie, więc nie mam blokady” — G80 bez różnicy 100 obr./min zachowuje się jak otwarty mechanizm, więc ten test niczego nie dowodzi.',
          '„Doleję dodatku do LSD, blokada będzie mocniejsza” — manual zakazuje friction modifier w moście z G80 (s. 0-44).',
          '„Blokada działa przy każdej prędkości” — powyżej ok. 32 km/h zapadka celowo nie załącza mechanizmu (s. 4-164).',
        ],
      },
      {
        heading: 'Skąd zamieszanie',
        body: [
          'Lista RPO w manualu opisuje G80 jako „Rear Axle: Positraction” (s. 0-16), a opis działania nazywa go mostem blokującym z pakietami sprzęgieł i regulatorem odśrodkowym produkcji Eaton (s. 4-163). Sprzedawcy używają słowa „posi” na wszystko, dlatego weryfikacja oględzinami wygrywa z ogłoszeniem.',
        ],
      },
    ],
    links: [L.rpo, L.zamiennosc],
    answers: [
      { label: 'Jak działa mechanizm', next: 'T3' },
      { label: 'Bezpieczny test', next: 'T4' },
      { label: 'Olej bez friction modifier', next: 'T5' },
    ],
    sources: [`${GM99_1}, s. 0-16, 0-44, 4-163–4-164`, FORUM_G80],
  },
  R1: {
    id: 'R1', kind: 'solution', level: 'każdy',
    title: 'Wymiana oleju i uszczelki pokrywy — serwis podstawowy',
    short: 'Pokrywa w dół, oględziny kosza, nowy olej 80W-90 bez friction modifier.',
    graphic: 'olej',
    sections: [
      {
        heading: 'Procedura',
        steps: [
          'Auto na równym, podparte; miska pod most, śruby pokrywy w dół, pokrywa odchylana od dołu, olej spływa.',
          'Obejrzyj kosz: mechanizm G80 czy otwarty, zęby, magnes, osad. Zrób zdjęcie do dokumentacji auta.',
          'Oczyść powierzchnie, nowa uszczelka albo RTV, pokrywa na krzyż 27 N·m (8,5 i 9,5 cala) albo 34 N·m (10,5).',
          'Nalej SAE 80W-90 GM 1052271 do dolnej krawędzi korka wlewowego: ok. 2,0 / 2,6 / 3,08 l zależnie od mostu; korek 34 / 24 / 35 N·m.',
          'Krótka jazda, kontrola wycieków i poziomu.',
        ],
        bullets: [
          'Bez friction modifier — także gdy olej na półce obiecuje „lepszą pracę LSD”.',
          'Opiłki na magnesie albo wyszczerbione zęby: nie kończ na oleju, przejdź do diagnostyki hałasu i oględzin.',
        ],
      },
    ],
    partIds: ['olej-80w90', 'uszczelka-10bolt', 'uszczelka-14bolt'],
    toolNames: ['Pompa / strzykawka do oleju przekładniowego', 'Klucz dynamometryczny ok. 10–60 N·m'],
    links: [L.pojemnosci, L.momenty],
    answers: [
      { label: 'Test blokady po serwisie', next: 'T4' },
      { label: 'Hałas mimo świeżego oleju', next: 'T6' },
    ],
    sources: [`${GM99_1}, s. 0-44, 4-103, 4-104, 4-121`],
  },
  R2: {
    id: 'R2', kind: 'solution', level: 'z narzędziami',
    title: 'Łożysko i uszczelniacz koła semi-float — wymiana',
    short: 'Razem, bo droga do obu jest ta sama: pokrywa, C-clip, półoś.',
    sections: [
      {
        heading: 'Zakres i kolejność',
        steps: [
          'Koło, bęben, pokrywa kosza i olej w dół; śruba sworznia satelitów w dół.',
          'W moście z G80 ustaw mechanizm tak, by wyjąć zabezpieczenie C-clip półosi; wsuń półoś, zdejmij clip, wysuń półoś.',
          'Uszczelniacz i łożysko wyciągnij ściągaczem; obejrzyj bieżnię na półosi — wytarta półoś wymaga wymiany albo rozwiązania naprawczego po weryfikacji numeru.',
          'Nowe łożysko dobij do oporu, uszczelniacz osadź równo i nasmaruj wnękę między wargami.',
          'Półoś z powrotem, C-clip, sworzeń i śruba 34 N·m, pokrywa na krzyż 27 N·m, olej do korka.',
          'Jeśli olej doszedł do szczęk, wymień szczęki i odtłuść bęben; sprawdź hamulec postojowy.',
        ],
      },
    ],
    partIds: ['lozysko-kola', 'uszczelniacz-kola', 'olej-80w90', 'uszczelka-10bolt', 'uszczelka-14bolt'],
    toolNames: ['Ściągacz udarowy do łożysk półosi', 'Podnośnik i podstawki warsztatowe'],
    links: [L.hamulce, L.momenty],
    answers: [
      { label: 'Objawy łożyska — weryfikacja', next: 'T7' },
      { label: 'Olej i poziom po naprawie', next: 'T5' },
    ],
    sources: [`${GM99_1}, s. 4-116–4-121 (wymiana), s. 4-103 (momenty)`],
  },
  R3: {
    id: 'R3', kind: 'solution', level: 'z narzędziami',
    title: 'Uszczelniacz wałka ataku i odpowietrznik — naprawa wycieku',
    short: 'Oznacz pozycje, zmierz preload przed demontażem i wróć do tego pomiaru.',
    sections: [
      {
        heading: 'Procedura z manuala (s. 4-121–4-124, 4-129)',
        steps: [
          'Oznacz relację wału, kołnierza i nakrętki; policz odsłonięte gwinty wałka.',
          'Zmierz moment obrotu wałka przed demontażem i zapisz — to suma preloadu łożysk wałka, kosza i półosi.',
          'Przytrzymaj kołnierz, odkręć nakrętkę, zdejmij kołnierz i uszczelniacz; obejrzyj powierzchnię kołnierza pod wargą uszczelniacza.',
          'Nowy uszczelniacz osadź równo właściwym dobijakiem dla rozmiaru mostu.',
          'Złóż na oznaczenia i dokręcaj nakrętkę do odzyskania zapisanego momentu obrotu, nie „na wyczucie”.',
          'Sprawdź wąż odpowietrznika: drożność, zagięcia, mocowanie; uzupełnij olej do korka.',
        ],
        bullets: [
          'Luźna nakrętka znaleziona przy demontażu = oględziny zazębienia i łożysk, nie sam uszczelniacz.',
          'Rowek na kołnierzu pod uszczelniaczem wymaga tulei naprawczej albo wymiany kołnierza — zweryfikuj po VIN.',
        ],
      },
    ],
    partIds: ['uszczelniacz-ataku', 'olej-80w90'],
    toolNames: ['Klucz dynamometryczny ok. 10–60 N·m'],
    links: [L.momenty, L.diagnoza],
    answers: [
      { label: 'Inne miejsca wycieku', next: 'T8' },
      { label: 'Hałas po naprawie wycieku', next: 'T6' },
    ],
    sources: [`${GM99_1}, s. 4-121–4-124, 4-129`],
  },
  R4: {
    id: 'R4', kind: 'solution', level: 'warsztat',
    title: 'Regeneracja mechanizmu: kosz, zazębienie, preload',
    short: 'Praca warsztatowa: głębokość wałka, preload, luz 0,13–0,23 mm i ślad współpracy.',
    sections: [
      {
        heading: 'Zakres prac według manuala',
        body: [
          'Wymiana kosza G80, zestawu koło+wałek albo łożysk kosza wymaga ustawienia czterech rzeczy: głębokości wałka ataku podkładkami, preloadu łożysk wałka, preloadu łożysk kosza i luzu międzyzębnego 0,13–0,23 mm, a na końcu kontroli śladu współpracy pod obciążeniem (s. 4-138–4-147).',
          'Ślad współpracy sprawdza się pastą znakującą przy obciążeniu hamulcem postojowym do momentu ok. 61 N·m na wałku; sam ślad nie zastępuje ustawienia głębokości i luzu (s. 4-146–4-147).',
        ],
        bullets: [
          'Kosz G80 dobieraj do rozmiaru mostu; części poza koszem są wymienne z mostem otwartym (s. 4-164).',
          'Śruba blokująca G80: 36 N·m (8,5 cala) / 50 N·m (9,5 cala); blokada mechanizmu do ustawienia: grubości podkładek oporowych dobiera się z tabeli kolorów (s. 4-167).',
          'Po regeneracji: olej bez friction modifier, spokojne docieranie i ponowna kontrola hałasu drive/float/coast.',
        ],
      },
    ],
    partIds: ['mechanizm-g80', 'zestaw-przelozenia', 'olej-80w90'],
    toolNames: ['Czujnik zegarowy z podstawą magnetyczną'],
    links: [L.momenty, L.zamiennosc, L.gdzieKupic],
    answers: [
      { label: 'Pomiar luzu i hałasu', next: 'T6' },
      { label: 'Zamiast regeneracji: swap 14-bolt SF', next: 'A6' },
    ],
    sources: [`${GM99_1}, s. 4-138–4-147, 4-164, 4-167`],
  },
  R5: {
    id: 'R5', kind: 'solution', level: 'warsztat',
    title: 'Swap 10-bolt → 14-bolt SF krok po kroku',
    short: 'Przygotuj dawcę na ziemi, wymień zespół, wyreguluj hamulce i postojowy.',
    graphic: 'swap',
    sections: [
      {
        heading: 'Kolejność prac (doświadczenie forum + specyfikacje manuala)',
        steps: [
          'Przygotuj dawcę: pokrywa w dół, oględziny kosza i zębów, uszczelniacze półosi, cylinderki, szczęki, magnes czysty, luz międzyzębny sprawdzony.',
          'Zabezpiecz auto: kliny pod przednie koła, podpory pod ramę, most opuszczany podnośnikiem — 14-bolt jest ciężki, pracuj z pomocnikiem.',
          'Odłącz wał (oznacz pozycję), przewód hamulcowy, linki postojowego, odpowietrznik, amortyzatory i resory.',
          'Wsuń nowy most, skręć resory i amortyzatory, podłącz wał na oznaczenia, przewód hamulcowy i linki.',
          'Zalej olej 80W-90 bez friction modifier do korka: 2,6 l dla 9,5 cala; pokrywa 27 N·m na krzyż, korek 24 N·m.',
          'Odpowietrz hamulce, wyreguluj szczęki i linki postojowego, sprawdź poziom oleju po jeździe próbnej.',
          'Zweryfikuj prędkość z GPS; przy innym przełożeniu niż fabryczne zaplanuj korektę kalibracji.',
        ],
        bullets: [
          'Przełożenie dawcy równe przodowi to warunek, nie opcja.',
          'Nie podnoś auta za most przy pracy pod nim i nie ufaj samemu podnośnikowi — podpory pod ramę.',
        ],
      },
    ],
    partIds: ['uszczelniacz-kola', 'cylinderki', 'olej-80w90', 'uszczelka-14bolt'],
    toolNames: ['Podnośnik i podstawki warsztatowe', 'Zestaw do odpowietrzania hamulców'],
    links: [L.hamulce, L.zamiennosc, L.naped, L.momenty],
    answers: [
      { label: 'Checklista przed zakupem dawcy', next: 'T9' },
      { label: 'Test blokady po swapie', next: 'T4' },
    ],
    sources: [FORUM_SWAP, `${GM99_1}, s. 4-103–4-104, 4-122 (oznaczanie wału)`],
  },
  R6: {
    id: 'R6', kind: 'solution', level: 'każdy',
    title: 'Normalny hałas mostu — obserwuj, nie rozbieraj',
    short: 'Lekkie wycie w wąskim zakresie 60–100 km/h manual uznaje za normalne.',
    sections: [
      {
        heading: 'Kiedy zostawić w spokoju',
        body: [
          'Manual opisuje normalny hałas mostu jako lekki, słyszalny tylko przy określonej prędkości albo w szczególnych warunkach, ze szczytem zwykle 60–100 km/h zależnie od drogi, obciążenia, przełożenia i opon. Sam taki hałas nie świadczy o usterce (s. 4-109).',
          'Warunki spokoju: olej świeży i na poziomie, brak opiłków na magnesie, hałas nie rośnie z miesiąca na miesiąc i nie towarzyszą mu stuki, wibracje ani wycieki.',
        ],
        bullets: [
          'Zapisz, przy jakiej prędkości i obciążeniu hałas występuje — zmiana charakteru to sygnał do ponownej diagnostyki.',
          'Przy następnej wymianie oleju obejrzyj magnes i zęby; to najtańszy przegląd mostu.',
        ],
      },
    ],
    partIds: ['olej-80w90'],
    links: [L.diagnoza, L.pojemnosci],
    answers: [
      { label: 'Serwis oleju i oględziny', next: 'R1' },
      { label: 'Hałas się nasila — diagnostyka', next: 'T6' },
    ],
    sources: [`${GM99_1}, s. 4-109 (normalny hałas)`],
  },
  R7: {
    id: 'R7', kind: 'solution', level: 'z narzędziami',
    title: 'Wał napędowy i krzyżaki — stuk i wibracje spoza mostu',
    short: 'Oznacz pozycje przed demontażem, wymień krzyżaki parami, sprawdź wyważenie.',
    sections: [
      {
        heading: 'Zakres',
        body: [
          'Manual każe oznaczyć relacje wału, kołnierzy i wyjść przed rozbiórką i składać dokładnie tak samo, z momentami i pomiarami sprzed demontażu (s. 4-122). Dudnienie 90–100 km/h to zwykle wyważenie wału: błoto, brak ciężarków, wgniecenia albo luz wielowypustu (s. 4-109).',
        ],
        steps: [
          'Oznacz wał względem kołnierzy skrzynki i mostu; zabezpiecz panewki krzyżaków taśmą po zdjęciu.',
          'Sprawdź krzyżaki: luz, zatarcie, rdza; wymieniaj parami i smaruj, jeśli mają kalamitki.',
          'Oczyść wał z błota i konserwacji, sprawdź ciężarki wyważające i prostoliniowość.',
          'Złóż na oznaczenia; jeśli wibracja zostaje, wał do wyważenia w warsztacie.',
        ],
      },
    ],
    links: [L.diagnoza, L.naped, L.skrzynia],
    answers: [
      { label: 'Wibracje dalej obecne', next: 'A7' },
      { label: 'Stuki z mostu, nie z wału', next: 'A3' },
    ],
    sources: [`${GM99_1}, s. 4-109 (body boom), s. 4-122 (oznaczanie)`],
  },
};
