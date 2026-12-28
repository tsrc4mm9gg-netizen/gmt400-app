import type { GuideGraphic, GuideNode, GuidePart, GuideTool, GuideValue } from './guide-tree';

/**
 * Przewodnik Zawieszenie i geometria GMT400 — drzewko decyzyjne:
 * torsion crank, lift IFS, lowering, SAS, rebuild IFS i geometria.
 * Treść własnymi słowami. Fakty: manual GM 1999 t.1 (te same strony, na
 * których stoi przewodnik Kierownica i zawieszenie), instrukcje zestawów
 * Skyjacker i Summit/Performance Accessories, forum gmt400.com (opinie
 * właścicieli oznaczone jako opinie) oraz strony otwarte w sesji budowy
 * 2026-12-25. Kopie serwisowe osób trzecich to nie potwierdzenie producenta.
 * Bez wymyślonych ASIN i cen: afiliacja = wyszukiwanie Amazon, centralny helper affiliate.
 * Przewodnik NIE dubluje diagnostyki luzów z Kierownica i zawieszenie:
 * tam objawy i testy, tutaj wysokość, modyfikacje i geometria po nich.
 */

export const ZAWIESZENIE_GRAPHICS: Record<string, GuideGraphic> = {
  torsion: {
    id: 'torsion', src: '/zawieszenie-illustrations/torsion-crank.svg',
    alt: 'Ilustracja techniczna drążka skrętnego GMT400 4WD: wahacz dolny, długi drążek skrętny do poprzeczki, klucz regulacyjny ze śrubą i koło przednie',
    plate: 'TORSION CRANK', view: 'Drążek skrętny K-series',
    caption: 'Crank to tylko wstępne skręcenie drążka śrubą przy poprzeczce: przód siada wyżej w tym samym zakresie pracy. Nie dokłada skoku zawieszenia — zjada skok odbicia (droop) i zmienia kąty półosi oraz sworzni.',
    legend: ['Wahacz dolny i zwrotnica', 'Drążek skrętny', 'Klucz i śruba regulacyjna', 'Wysokość Z mierzona na aucie'],
  },
  lift: {
    id: 'lift', src: '/zawieszenie-illustrations/lift-ifs.svg',
    alt: 'Ilustracja techniczna liftu IFS GMT400: obniżone mocowania wahaczy, opuszczony przedni dyferencjał na wspornikach, półosie CV i koła',
    plate: 'LIFT IFS 4–6 CALI', view: 'Drop brackets + diff drop',
    caption: 'Prawdziwy lift IFS opuszcza wahacze i dyferencjał na wspornikach, żeby kąty półosi i sworzni wróciły w okolice fabrycznych. Sam crank tego nie robi — dlatego zestawy 4–6 cali to poprzeczki, wsporniki i dłuższe amortyzatory, nie klucze.',
    legend: ['Poprzeczki obniżające wahacze', 'Dyferencjał opuszczony (diff drop)', 'Półosie CV w łagodnym kącie', 'Dłuższe amortyzatory i przewody'],
  },
  lowering: {
    id: 'lowering', src: '/zawieszenie-illustrations/lowering-flip.svg',
    alt: 'Ilustracja techniczna obniżenia tyłu GMT400: most przełożony nad resory (flip kit), wycięcie C-notch w ramie, resory i koła',
    plate: 'LOWERING · FLIP + C-NOTCH', view: 'Tył: most nad resorem',
    caption: 'Klasyczne 4/6 w 2WD: z przodu zwrotnice obniżające i krótsze sprężyny, z tyłu flip kit (most nad resorami) i C-notch dający mostowi miejsce w ramie. Łagodniejsze 2/4 robią wieszaki i jarzma bez cięcia ramy.',
    legend: ['Rama z wycięciem C-notch', 'Most nad resorami (flip)', 'Resory i siodła mostu', 'Krótsze amortyzatory / przedłużki'],
  },
  sas: {
    id: 'sas', src: '/zawieszenie-illustrations/sas-geometria.svg',
    alt: 'Ilustracja techniczna SAS w GMT400: sztywny most przedni na resorach, dyferencjał po stronie kierowcy, wieszaki resorów i kąty kół',
    plate: 'SAS · SZTYWNY MOST', view: 'Resory + crossover steering',
    caption: 'SAS zamienia IFS na sztywny most, zwykle na resorach 73–87 GM i moście Ford high-pinion z dyferencjałem po stronie kierowcy (zgodnie ze skrzynką rozdzielczą GMT400). Do tego crossover steering, dłuższe wały i przewody — to przebudowa, nie zestaw „na weekend”.',
    legend: ['Sztywny most przedni', 'Resory i wieszaki', 'Dyferencjał po stronie kierowcy', 'Geometria: caster i toe mostu'],
  },
};

export const ZAWIESZENIE_PARTS: GuidePart[] = [
  { id: 'klucze-leveling', name: 'Klucze leveling / obniżające do drążków skrętnych', number: 'Torsion keys GMT400', fitment: 'K-series 4WD; klucze zmieniają punkt startu regulacji, nie zakres pracy zawieszenia — dobór po roczniku i serii', note: 'Forum: seryjne klucze da się dokręcić aż do ograniczników; klucz „leveling” nie chroni sworzni ani półosi.', search: 'GMT400 torsion bar leveling keys K1500' },
  { id: 'lift-ifs-kit', name: 'Zestaw liftu IFS 4–6 cali z diff drop', number: 'Lift kit 4-6 inch GMT400', fitment: 'osobne zestawy dla 1500/2500/3500, SUV i pickup; 4-drzwiowe Tahoe/Suburban/Yukon mogą wymagać dodatkowej poprzeczki drążków (np. Rough Country 89501 wg opisu producenta przywołanego w sesji)', note: 'Sprawdź listę zawartości: poprzeczki, wsporniki dyferencjału, amortyzatory, przewody, łączniki stabilizatora.', search: 'GMT400 4 inch 6 inch IFS lift kit differential drop' },
  { id: 'body-lift', name: 'Body lift 2–3 cale z przedłużkami', number: 'Body lift GMT400', fitment: 'osobno pickup/SUV i kabina; zestaw ma zawierać przedłużkę wałka kierowniczego, osłony wentylatora i wsporniki zderzaków wg instrukcji producenta', note: 'Body lift nie zmienia geometrii zawieszenia ani prześwitu pod mostami — tylko miejsce na oponę w nadkolu.', search: 'GMT400 body lift kit 2 inch 3 inch' },
  { id: 'drop-spindles', name: 'Zwrotnice obniżające 2 cale (2WD)', number: 'Drop spindles C1500', fitment: 'tylko 2WD; krytyczna grubość tarczy hamulcowej 1 cal vs 1,25 cala (np. McGaughy 33141 tylko pod 1,25 cala wg opisu przywołanego w sesji) — zmierz przed zakupem', note: 'Zwrotnica obniża bez zmiany pracy sprężyny; sprawdź też wymaganą średnicę felgi i poszerzenie rozstawu.', search: 'C1500 2 inch drop spindles 1988-1998' },
  { id: 'flip-cnotch', name: 'Flip kit tyłu + C-notch', number: 'Belltech 6605 / 6607', fitment: 'wg opisu przywołanego w sesji: 6605 standard cab, 6607 extended cab (zakres zależny od wersji); potwierdź nadwozie przed zakupem', note: 'Flip bez C-notch przy dużym obniżeniu kończy się biciem mostu w ramę.', search: 'Belltech flip kit C-notch C1500 6605 6607' },
  { id: 'shackles-hangers', name: 'Wieszaki i jarzma obniżające tył', number: 'Drop shackles hangers GMT400', fitment: 'łagodne obniżenie tyłu bez cięcia ramy; w 4x4 forum zgłasza kolizje wieszaków z mocowaniem paki — przymierz przed wierceniem', note: 'Po zmianie wysokości ustaw kąt wału/pinionu podkładkami (shims), jeśli zestaw tego wymaga.', search: 'GMT400 drop shackles hangers lowering' },
  { id: 'sworznie-ttx', name: 'Sworznie Mevotech TTX (rebuild IFS)', number: 'TXK6292 / TXK6477', fitment: 'numery z wątku forum „Front end rebuild”: TXK6292 górny 6-śrub, TXK6477 dolny wciskany; inne warianty w przewodniku Kierownica — zweryfikuj wahacz i GVW', note: 'Rebuild przed liftem: lift na zużytych sworzniach mnoży luzy.', search: 'Mevotech TTX ball joint GMT400 TXK6292 TXK6477' },
  { id: 'odbojnik-k201426', name: 'Odbojnik wahacza górnego Moog', number: 'Moog K201426', fitment: 'wg forum 1500/2500/3500; zweryfikuj dopasowanie', note: 'Brakujący lub zgnieciony odbojnik zmienia koniec skoku — przy cranku i lowering to element geometrii, nie gumka.', search: 'Moog K201426 bump stop' },
  { id: 'amortyzatory-drop', name: 'Amortyzatory do obniżenia (przykład z forum 4x4)', number: 'Belltech 8519 / 8502', fitment: 'właściciel z forum gmt400.com użył Nitro Drop 2: 8519 przód, 8502 tył w obniżonym 4x4 — to przykład, nie gwarancja dopasowania do Twojej wersji', note: 'Długość robocza ma pasować do nowej wysokości; seryjny amortyzator może dobijać.', search: 'Belltech Nitro Drop 2 8519 8502' },
  { id: 'przewody-hamulcowe', name: 'Dłuższe przewody hamulcowe elastyczne', number: 'Extended brake lines GMT400', fitment: 'dobieraj pod lift/SAS i pełny zwis koła; sprawdź przy skręcie do oporu i pełnym droopie', note: 'Napięty przewód przy zwisie to awaria hamulców, nie drobiazg.', search: 'GMT400 extended stainless brake lines lift' },
];

export const ZAWIESZENIE_TOOLS: GuideTool[] = [
  { name: 'Narzędzie do odciążania drążków skrętnych', search: 'torsion bar unloading tool GM', note: 'Bezpieczne zdjęcie napięcia z klucza; nie improwizuj ściągaczem do łożysk.' },
  { name: 'Prasa do sworzni (ball joint press)', search: 'ball joint press kit 4wd', note: 'Sworznie wciskane w rebuildzie IFS.' },
  { name: 'Ściągacz sprężyn śrubowych (2WD)', search: 'coil spring compressor internal', note: 'Sprężyna 2WD jest pod napięciem także na podnośniku — pracuj z zabezpieczeniem.' },
  { name: 'Czujnik zegarkowy z podstawą magnetyczną', search: 'dial indicator magnetic base automotive', note: 'Pomiar luzu sworzni i idlera wg manuala przed geometrią.' },
  { name: 'Kątomierz cyfrowy / inclinometer', search: 'digital angle finder magnetic', note: 'Kąty półosi, wału i pinionu po lifcie/lowering/SAS.' },
  { name: 'Klucz dynamometryczny 40–300 N·m', search: 'torque wrench 1/2 inch 300 Nm', note: 'Wahacze, pitman, jarzma mostu — momenty z manuala/instrukcji zestawu.' },
  { name: 'Podstawki warsztatowe (kobyłki) + podnośnik', search: 'jack stands 3 ton pair', note: 'Nigdy pod samym podnośnikiem, zwłaszcza przy drążkach i sprężynach.' },
];

export const ZAWIESZENIE_VALUES: GuideValue[] = [
  { label: 'Geometria C (bez C3500HD)', value: 'caster 2,75–4,75° (pref. 3,75), camber 0–1° (pref. 0,5), toe całkowite 0,04–0,44° (pref. 0,24)', source: 'Manual GM 1999 t.1 s. 3-19 (przewodnik Kierownica i zawieszenie)' },
  { label: 'Geometria K poniżej 8600 GVW', value: 'caster 2,0–4,0° (pref. 3,0), camber 0,15–1,15° (pref. 0,65), toe 0,04–0,44° (pref. 0,24)', source: 'Manual GM 1999 t.1 s. 3-19' },
  { label: 'Geometria K 8600 GVW i więcej', value: 'caster 2,0–4,0° (pref. 3,0), camber 0–1,0° (pref. 0,5), toe 0,04–0,44° (pref. 0,24); cross caster/camber max 0,5°', source: 'Manual GM 1999 t.1 s. 3-19' },
  { label: 'Wysokość Z: 1 obrót śruby', value: 'ok. 6,0 mm (0,2 cala) zmiany wysokości Z na obrót śruby regulacyjnej — NIEPEWNOŚĆ: wartość z kopii serwisowej osoby trzeciej otwartej w sesji, nie potwierdzenie producenta; docelową Z bierz z manuala swojego rocznika', source: 'kopia procedury trim height (Mitchell) otwarta w sesji 2026-12-25' },
  { label: 'Wysokość Z: różnica stron', value: 'strony w granicach 12 mm (0,47 cala) — ta sama kopia osoby trzeciej, NIEPEWNOŚĆ jak wyżej; forum: ustawiaj po wysokości nadkoli, nie po liczbie obrotów', source: 'kopia Mitchell + forum gmt400.com „Re-installing torsion bars” (opinie)' },
  { label: 'Crank: rozsądny zakres (opinie)', value: 'wyrównanie przodu zwykle ok. 1–2 cale; powyżej rośnie zużycie sworzni/półosi i znika droop — opinie właścicieli, nie specyfikacja GM', source: 'forum gmt400.com: leveling kit, wheel hitting bumper (opinie)' },
  { label: 'Lift IFS: luz odbojnika (Skyjacker)', value: 'przy maksymalnej wysokości jazdy co najmniej 3/16 cala luzu przy odbojniku wg instrukcji zestawu Skyjacker C4626K/C4636K', source: 'instrukcja Skyjacker 1988+ Full-Size 4WD otwarta w sesji' },
  { label: 'Lowering 2WD: kombinacje', value: '2/3–2/4: zwrotnice 2 cale + wieszaki/jarzma; 4/6: zwrotnice + sprężyny + flip + C-notch; liczby nominalne, zależne od silnika/kabiny/zużycia sprężyn', source: 'przewodnik lowering C1500 otwarty w sesji (True Suspension, streszczenie ofert producentów)' },
  { label: 'Lowering 4x4: klucze (opinie)', value: 'właściciele zgłaszają ok. 3–4,5 cala obniżenia przodu kluczami zależnie od napięcia i zużycia drążków; tył jak w 2WD', source: 'forum gmt400.com „4x4 lowering FAQ” (opinie właścicieli)' },
  { label: 'SAS: zestaw ORU', value: 'wsporniki ORU same dokładają co najmniej ok. 3 cale liftu przodu wg wątku technicznego; resory z liftu 73–87 GM, crossover steering obowiązkowy wg autora wątku', source: 'forum gmt400.com „Solid Axle Conversion Tech” (opinie/doświadczenia)' },
  { label: 'Sworznie: luz graniczny', value: 'max 3,18 mm (0,125 cala) na czujniku zegarkowym wg procedury; pęknięta osłona = wymiana', source: 'Manual GM 1999 t.1 s. 3-36–3-37' },
  { label: 'Momenty rebuildu (wybrane)', value: 'wahacz górny do ramy 190 N·m, dolny 165 N·m; sworzeń górny/dolny do zwrotnicy 100/128 N·m; gumowe tuleje dokręcaj na wysokości jazdy', source: 'Manual GM 1999 t.1 s. 3-31' },
];

const GM99 = 'Manual serwisowy GM 1999 C/K Truck tom 1: geometria s. 3-19–3-30, zawieszenie przednie s. 3-31–3-86 (jak w przewodniku Kierownica i zawieszenie)';
const F_CRANK = 'Forum gmt400.com (opinie właścicieli): leveling kit https://www.gmt400.com/threads/leveling-kit.71119/ oraz wheel hitting bumper https://www.gmt400.com/threads/wheel-hitting-bumper-will-new-torsion-key-fix-it.61708/';
const F_Z = 'Forum gmt400.com (opinie): re-installing torsion bars / wysokość Z https://www.gmt400.com/posts/1488999/';
const SKY = 'Instrukcja Skyjacker C4626K/C4636K 1988+ Full-Size 4WD (PDF otwarty w sesji): wsporniki dyferencjału i poprzeczki drążków, luz odbojnika 3/16 cala';
const F_LOW4 = 'Forum gmt400.com (opinie właścicieli): 4x4 lowering FAQ https://www.gmt400.com/threads/4x4-lowering-faq.75486/';
const LOW2 = 'Przewodnik lowering 1988–98 C1500 otwarty w sesji: https://truesuspension.com/obs-lowering-kit-1988-98-chevy-c1500-guide (streszczenie ofert producentów, własnymi słowami)';
const F_SAS = 'Forum gmt400.com (doświadczenia właścicieli): Solid Axle Conversion Tech https://www.gmt400.com/threads/solid-axle-conversion-tech.7718/';
const BODY = 'Instrukcja body lift Summit SUM-7811300 1995–1998 Chevy Truck otwarta w sesji: przedłużka wałka, osłona wentylatora, wsporniki';
const PL = 'Przepisy PL opisane ogólnie (informacja ogólna, nie porada prawna): zmiany konstrukcyjne zmieniające dane w dowodzie wymagają dodatkowego badania technicznego (art. 81 ust. 11 pkt 3 Prawa o ruchu drogowym wg omówienia otwartego w sesji); przy wątpliwościach diagnosta/rzeczoznawca przed przebudową';

const L = {
  kierownica: { href: '/poradniki/kierownica-zawieszenie', label: 'Przewodnik: kierownica i zawieszenie (luzy, testy)' },
  felgi: { href: '/poradniki/felgi-opony', label: 'Przewodnik: felgi i opony' },
  naped: { href: '/poradniki/naped-4x4', label: 'Przewodnik: napęd 4x4' },
  most: { href: '/poradniki/tylny-most', label: 'Przewodnik: tylny most i G80' },
  hamulce: { href: '/poradniki/hamulce-abs', label: 'Przewodnik: hamulce i ABS' },
  zamiennosc: { href: '/poradniki/zamiennosc', label: 'Przewodnik: zamienność części' },
  gdzie: { href: '/poradniki/gdzie-kupic', label: 'Przewodnik: gdzie kupić części' },
  korozja: { href: '/poradniki/korozja-progow', label: 'Przewodnik: korozja progów i ramy' },
  drac: { href: '/poradniki/drac-vssb', label: 'Przewodnik: DRAC/VSSB (prędkościomierz po zmianie opon)' },
  momenty: { href: '/momenty-dokrecania', label: 'Momenty dokręcania' },
  vin: { href: '/vin', label: 'Dekoder VIN' },
  rpo: { href: '/narzedzia/rpo', label: 'Dekoder RPO / SPID' },
  diagnoza: { href: '/diagnoza', label: 'Diagnoza objawów' },
};

type Sec = [string, string[]];
function N(id: string, kind: GuideNode['kind'], title: string, short: string, graphic: string,
  secs: Sec[], answers: [string, string][], sources: string[],
  extra: Partial<GuideNode> = {}): GuideNode {
  return {
    id, kind, title, short, graphic,
    sections: secs.map(([heading, bullets]) => ({ heading, bullets })),
    answers: answers.map(([label, next]) => ({ label, next })),
    sources, ...extra,
  };
}

export const ZAWIESZENIE_START = 'E0';

export const ZAWIESZENIE_NODES: Record<string, GuideNode> = {
  E0: N('E0', 'start', 'Zawieszenie i geometria GMT400 — co chcesz zmienić?',
    'Crank, lift IFS, lowering, SAS, rebuild czy sama geometria: najpierw cel i opona, potem części.',
    'torsion',
    [['Zasada: wysokość to geometria, nie tylko wygląd', [
      'Każda zmiana wysokości zmienia camber, caster, toe, kąty półosi i wałów oraz koniec skoku zawieszenia. Geometria po zmianie jest obowiązkowa, nie „jak będzie ściągać”.',
      'Luzy i stukanie diagnozuj najpierw w przewodniku Kierownica i zawieszenie — lift na zużytym przodzie mnoży problemy.',
      'C (2WD, sprężyny śrubowe) i K (4WD, drążki skrętne) to inne zawieszenia i inne zestawy. Nie kupuj części „do GMT400” bez napędu, serii i GVW.',
    ]], ['Bezpieczeństwo', [
      'Drążki skrętne i sprężyny śrubowe trzymają energię także na podnośniku. Kobyłki, odciążenie narzędziem i zero pracy pod samym podnośnikiem.',
      'W Polsce duża przebudowa (SAS, cięcie ramy pod C-notch) to temat dla diagnosty/rzeczoznawcy przed robotą — patrz plan C7.',
    ]]],
    [['Najpierw rozpoznaj auto: C/K, GVW, wysokość', 'A1'], ['Torsion crank: wyrównać przód tanio', 'A2'],
     ['Lift IFS 4–6 cali pod większą oponę', 'A3'], ['Lowering: obniżyć 2WD albo 4x4', 'A4'],
     ['SAS: sztywny most zamiast IFS', 'A5'], ['Rebuild IFS: remont przodu do stanu fabrycznego', 'A6'],
     ['Geometria: wartości i kolejność ustawiania', 'A7'], ['Mity i czego nie robić', 'I1']],
    [GM99, F_CRANK], { links: [L.kierownica, L.felgi, L.vin] }),

  A1: N('A1', 'question', 'Rozpoznaj auto, zanim kupisz cokolwiek',
    'Napęd, seria, GVW, liczba śrub i obecna wysokość decydują o zestawie i wartościach geometrii.',
    'torsion',
    [['Co ustalić', [
      'C = 2WD na sprężynach śrubowych, K = 4WD na drążkach skrętnych. Tahoe/Yukon/Suburban mają własne zestawy i poprzeczki.',
      'GVW z tabliczki: geometria K zmienia się przy 8600 GVW, a sworznie/wahacze różnią się między 6- i 8-śrubowymi wersjami.',
      'Zmierz wysokość nadkoli na równym i zapisz; w K docelowa jest wysokość Z z manuala rocznika, nie liczba obrotów śruby.',
      'Opona docelowa i jej średnica: to ona wybiera między crankiem, liftem IFS a SAS — patrz przewodnik Felgi i opony.',
    ]]],
    [['Mam K 4WD: crank', 'A2'], ['Chcę lift IFS', 'A3'], ['Chcę lowering', 'A4'], ['Rozważam SAS', 'A5'], ['Najpierw rebuild', 'A6'], ['Tylko geometria', 'A7']],
    [GM99, F_Z], { links: [L.vin, L.rpo, L.felgi] }),

  A2: N('A2', 'question', 'Torsion crank: wyrównanie przodu, nie lift',
    'Dokręcenie śrub drążków podnosi przód w tym samym zakresie pracy. Tanio, ale z granicami.',
    'torsion',
    [['Co crank robi, a czego nie', [
      'Podnosi punkt spoczynku: mniej rake, miejsce na nieco większą oponę na postoju. Skoku zawieszenia nie dokłada.',
      'Zjada droop: wahacz górny zbliża się do ogranicznika, auto twardnieje na dziurach i „dobija” w dół.',
      'Kąty półosi CV i sworzni rosną; geometria ucieka (forum: więcej toe-in, ujemny camber, mniej casteru po cranku).',
      'Klucze leveling zmieniają tylko punkt startu regulacji — granice wyznacza zawieszenie, nie klucz.',
    ]]],
    [['Procedura cranku krok po kroku', 'B1'], ['Granice: droop, CV, sworznie', 'B2'], ['Klucze leveling: mit czy pomoc?', 'B3'], ['Plan: lekki crank pod 33 cale', 'C1']],
    [F_CRANK, F_Z], { links: [L.kierownica, L.felgi] }),

  A3: N('A3', 'question', 'Lift IFS 4–6 cali: poprzeczki i diff drop',
    'Prawdziwy lift opuszcza wahacze i dyferencjał, żeby kąty wróciły w okolice fabrycznych.',
    'lift',
    [['Dlaczego zestaw, a nie crank', [
      'Zestawy 4–6 cali dokładają poprzeczki obniżające wahacze dolne, wsporniki dyferencjału (diff drop) i relokację poprzeczki drążków.',
      'Do tego dłuższe amortyzatory, łączniki stabilizatora, przewody hamulcowe i korekta układu kierowniczego wg instrukcji producenta.',
      'Tył: klocki, resory liftowe albo shackle flip — z kontrolą kąta pinionu i długości wału.',
      'SUV 4-drzwiowe mogą wymagać dodatkowej poprzeczki drążków; sprawdź listę zawartości dla swojego nadwozia.',
    ]]],
    [['Składniki zestawu IFS', 'B4'], ['Tył, wały, przewody, prędkościomierz', 'B5'], ['Body lift jako alternatywa/dodatek', 'B6'], ['Plan: lift IFS pod 35 cali', 'C2']],
    [SKY, F_CRANK], { links: [L.naped, L.drac, L.hamulce], partIds: ['lift-ifs-kit'] }),

  A4: N('A4', 'question', 'Lowering: 2WD klasycznie, 4x4 kluczami',
    '2WD: zwrotnice, sprężyny, flip i C-notch. 4x4: klucze obniżające z przodu, tył jak w 2WD.',
    'lowering',
    [['Dwie różne drogi', [
      '2WD ma sprężyny śrubowe: zwrotnica obniżająca 2 cale zachowuje pracę sprężyny, krótsza sprężyna dokłada obniżenie kosztem skoku.',
      '4WD ma drążki: klucze obniżające albo odwrócone klucze seryjne (forum), z kontrolą odbojników i półosi.',
      'Tył wspólny: wieszaki/jarzma na łagodnie, flip kit + C-notch na 4/6 i niżej.',
      'Zapis 4/6 znaczy ok. 4 cale przód i 6 cali tył od wysokości seryjnej; liczby są nominalne.',
    ]]],
    [['Lowering 2WD: 2/4 i 4/6', 'B7'], ['Lowering 4x4: klucze i pułapki', 'B8'], ['Plan obniżenia krok po kroku', 'C4']],
    [LOW2, F_LOW4], { links: [L.felgi, L.kierownica] }),

  A5: N('A5', 'question', 'SAS: sztywny most zamiast IFS',
    'Dla dużych opon i ciężkiego terenu. Przebudowa ramy, kierowania, hamulców i napędów.',
    'sas',
    [['Kiedy SAS ma sens', [
      'Gdy opona i teren przekraczają to, co IFS zniesie bez ciągłej wymiany sworzni, półosi i idlera.',
      'Most z dyferencjałem po stronie kierowcy (Ford high-pinion 1978–79 wg wątku) współpracuje ze seryjną skrzynką rozdzielczą; most GM z dyferencjałem po stronie pasażera wymaga innej skrzynki.',
      'Resory zwykle z liftu 73–87 GM, wsporniki kupne (ORU) albo własne, crossover steering jako standard.',
      'W Polsce: najpierw diagnosta/rzeczoznawca i plan formalny, potem cięcie — patrz C7.',
    ]]],
    [['Most, resory, skrzynka, przełożenia', 'B9'], ['Kierowanie, hamulce, rama, wały', 'B10'], ['Plan SAS bez niespodzianek', 'C3']],
    [F_SAS, PL], { links: [L.naped, L.most, L.hamulce] }),

  A6: N('A6', 'question', 'Rebuild IFS: remont przodu przed modyfikacjami',
    'Sworznie, tuleje, drążki, pitman/idler, amortyzatory i odbojniki — w jednej robocie.',
    'lift',
    [['Kolejność ma znaczenie', [
      'Najpierw pomiary luzów (sworznie max 3,18 mm, idler wg manuala), potem lista części po wahaczu/GVW.',
      'Wymiana „wszystkiego na raz” oszczędza powtórnych geometrii, ale relay rod i drążek stabilizatora wymieniaj tylko przy uszkodzeniu.',
      'Gumowe tuleje dokręcaj na wysokości jazdy; poliuretan pracuje twardziej i czasem skrzypi (opinie forum).',
      'Na końcu wysokość Z (K) albo sprężyny (C), smarowanie kalamitek i geometria z wydrukiem.',
    ]]],
    [['Lista i kolejność rebuildu', 'B11'], ['Plan: powrót do serii', 'C5'], ['Geometria po rebuildzie', 'B12']],
    [GM99], { links: [L.kierownica, L.momenty], partIds: ['sworznie-ttx', 'odbojnik-k201426'] }),

  A7: N('A7', 'question', 'Geometria: caster, camber, toe — w tej kolejności',
    'Wartości zależą od C/K i GVW. Bez luzów, na docelowej wysokości i ciśnieniu z tabliczki.',
    'sas',
    [['Zasady pomiaru', [
      'Kolejność z manuala: caster, camber, na końcu toe. Regulacja camber/caster na wahaczu górnym, toe na drążkach.',
      'Zero luzów, równa podłoga, docelowa wysokość nadwozia, opony i ciśnienie jak na co dzień.',
      'Cross caster/camber powyżej 0,5° ściąga auto nawet przy wartościach „w normie”.',
      'Wydruk przed/po obowiązkowy: bez niego nie wiesz, co ustawiono.',
    ]]],
    [['Wartości z manuala GM', 'B12'], ['Geometria po cranku/lifcie/lowering', 'B13'], ['Kontrola po modyfikacji', 'C6']],
    [GM99], { links: [L.kierownica, L.momenty] }),

  B1: N('B1', 'check', 'Crank krok po kroku: mierz wysokość, nie obroty',
    'Odciąż przód, kręć małymi krokami, osiadaj zawieszenie i mierz nadkola na równym.',
    'torsion',
    [['Procedura (własnymi słowami)', [
      'Zapisz wysokość nadkoli i liczbę obrotów/wystawanie śrub przed robotą; spryskaj śruby penetrantem dzień wcześniej.',
      'Odciąż drążki podnośnikiem pod ramę (forum: nie kręć śrub pod pełnym obciążeniem), kręć po pół obrotu na stronę.',
      'Opuść, przetocz auto i „rozkołysz” przód, zmierz ponownie; strony wyrównuj wysokością, nie równą liczbą obrotów — każdy drążek jest inny.',
      'Sprawdź luz wahacza górnego do ogranicznika i kąty półosi; potem geometria i ustawienie świateł.',
    ]], ['NIEPEWNOŚĆ pomiaru Z', [
      'Kopia procedury osoby trzeciej podaje ok. 6 mm na obrót śruby i 12 mm różnicy stron — to nie potwierdzenie producenta. Docelową wysokość Z bierz z manuala swojego rocznika.',
    ]]],
    [['Granice cranku', 'B2'], ['Kontrola po zmianie wysokości', 'C6']],
    [F_Z, F_CRANK], { links: [L.kierownica], toolNames: ['Podstawki warsztatowe (kobyłki) + podnośnik'] }),

  B2: N('B2', 'check', 'Granice cranku: droop, półosie, sworznie',
    'Gdy wahacz siedzi na ograniczniku, a półosie pracują pod ostrym kątem, crank się skończył.',
    'torsion',
    [['Objawy przesady (opinie właścicieli)', [
      'Stuk przy odbiciu, twarda jazda, szybkie zużycie sworzni i końcówek, osłony półosi zsuwające się lub pękające.',
      'Forum wprost: seryjne klucze da się dokręcić do ograniczników i „zabić” sworznie; wymiana części staje się coroczna.',
      'Wyrównanie ok. 1–2 cale zwykle mieści się w rozsądku właścicieli; powyżej planuj lift IFS albo SAS.',
      'Większa opona po cranku i tak może ocierać przy ugięciu zawieszenia i skręcie — crank daje miejsce na postoju, nie w skoku.',
    ]]],
    [['Plan lekki: crank + rebuild', 'C1'], ['Więcej wysokości: lift IFS', 'B4']],
    [F_CRANK], { links: [L.felgi, L.kierownica] }),

  B3: N('B3', 'info', 'Klucze leveling: inny punkt startu, te same granice',
    'Klucz nie dokłada skoku ani nie prostuje półosi. Pomaga, gdy seryjnej regulacji brakuje.',
    'torsion',
    [['Mit vs fakt', [
      'Forum: „leveling kit to glorified crank” — efekt ten sam, co dokręcenie seryjnych śrub.',
      'Klucz ma sens, gdy śruby są na końcu gwintu, drążki osiadły albo chcesz obniżyć przód kluczami lowering.',
      'Po każdej zmianie kluczy: wysokość, odbojniki, kąty półosi i geometria — jak po cranku.',
      'Odwracanie seryjnych kluczy z nowym wgłębieniem na śrubę opisuje forum przy lowering 4x4; wgłębienie ma być co najmniej tak głębokie jak fabryczne (opinia właściciela).',
    ]]],
    [['Procedura ustawienia wysokości', 'B1'], ['Mity zawieszenia', 'I1']],
    [F_CRANK, F_LOW4], { links: [L.gdzie], partIds: ['klucze-leveling'] }),

  B4: N('B4', 'check', 'Lift IFS: co musi być w zestawie',
    'Poprzeczki wahaczy, diff drop, relokacja drążków, amortyzatory, przewody i kierowanie.',
    'lift',
    [['Lista kontrolna zestawu', [
      'Poprzeczki obniżające wahacze dolne i wsporniki przedniego dyferencjału (instrukcja Skyjacker wymienia oba).',
      'Wsporniki poprzeczki drążków skrętnych; w 4-drzwiowych SUV-ach czasem dodatkowa poprzeczka (przykład Rough Country 89501).',
      'Amortyzatory o właściwej długości, łączniki stabilizatora, dłuższe przewody hamulcowe, korekta drążków kierowniczych.',
      'Przy maksymalnej wysokości Skyjacker wymaga co najmniej 3/16 cala luzu przy odbojniku — sprawdź w instrukcji swojego zestawu.',
      'Cięcie wspornika dyferencjału/ramy bywa częścią instrukcji: przeczytaj ją przed zakupem, nie po rozebraniu auta.',
    ]]],
    [['Tył i napędy po lifcie', 'B5'], ['Plan liftu IFS', 'C2']],
    [SKY], { links: [L.naped, L.hamulce], partIds: ['lift-ifs-kit', 'przewody-hamulcowe'] }),

  B5: N('B5', 'check', 'Po lifcie: tył, wały, hamulce, prędkościomierz',
    'Klocki lub resory z tyłu, kąt pinionu, długość wałów i korekta wskazań po oponach.',
    'lift',
    [['Tył i linia napędowa', [
      'Tył podnosi się klockami, resorami liftowymi albo shackle flip; każdy wariant zmienia kąt pinionu — mierz kątomierzem.',
      'Wał przedni/tylny może wymagać przedłużenia; wibracje po lifcie diagnozuj od kątów, nie od wyważania na ślepo.',
      'Przewody hamulcowe i czujniki ABS sprawdź przy pełnym zwisie i skręcie do oporu.',
      'Większa opona zmienia wskazania prędkościomierza i punkty zmiany biegów: korekta DRAC/VSSB albo kalibracja PCM zależnie od rocznika.',
      'Światła ustaw na nowo; zapas i winda mają pasować do nowej opony.',
    ]]],
    [['Plan liftu IFS', 'C2'], ['Kontrola po modyfikacji', 'C6']],
    [SKY, F_SAS], { links: [L.drac, L.most, L.hamulce], toolNames: ['Kątomierz cyfrowy / inclinometer'] }),

  B6: N('B6', 'info', 'Body lift: miejsce na oponę bez ruszania geometrii',
    'Podkładki między ramą a nadwoziem. Prześwit pod mostami bez zmian, środek ciężkości wyżej.',
    'lift',
    [['Co body lift zmienia', [
      'Nadwozie idzie w górę o 2–3 cale, zawieszenie i geometria zostają seryjne; opona zyskuje miejsce w nadkolu.',
      'Instrukcja Summit 1995–98 wymaga m.in. przedłużki wałka kierowniczego, relokacji osłony wentylatora i wsporników zderzaków.',
      'Sprawdź: przewody i wiązki między ramą a nadwoziem, wlew paliwa, cięgna skrzynki rozdzielczej, hamulec postojowy.',
      'Producent ostrzega o zmianie środka ciężkości i prowadzenia; większe opony wydłużają hamowanie.',
      'Po montażu dokręć śruby nadwozia po pierwszych kilometrach wg instrukcji zestawu.',
    ]]],
    [['Plan liftu z body liftem', 'C2'], ['Formalności w Polsce', 'C7']],
    [BODY], { links: [L.felgi, L.korozja], partIds: ['body-lift'] }),

  B7: N('B7', 'check', 'Lowering 2WD: zwrotnice, sprężyny, flip, C-notch',
    '2/4 bez cięcia ramy, 4/6 z flipem i C-notch. Zmierz tarczę hamulcową przed zakupem zwrotnic.',
    'lowering',
    [['Kombinacje (nominalne)', [
      '2/3–2/4: zwrotnice 2 cale + wieszaki/jarzma tyłu — daily bez cięcia ramy.',
      '4/6: zwrotnice 2 cale + sprężyny ok. 2 cale + flip kit + C-notch; 5/7 to już show truck.',
      'Zwrotnica zachowuje pracę sprężyny; sprężyna obniżająca zjada skok do odbojnika.',
      'Pułapki: tarcza 1 cal vs 1,25 cala, sprężyny pod V6/V8 i kabinę, minimalna felga i poszerzenie rozstawu po zwrotnicach.',
      'C-notch przy obniżeniu tyłu powyżej ok. 4 cali planuj jako obowiązkowy (reguła producenta przywołana w sesji).',
    ]], ['Po robocie', [
      'Krótsze amortyzatory lub przedłużki, odbojniki, kąt pinionu, geometria do wartości fabrycznych po jeździe próbnej (zalecenie Belltech przywołane w sesji).',
    ]]],
    [['Plan lowering', 'C4'], ['Geometria po lowering', 'B13']],
    [LOW2], { links: [L.felgi, L.hamulce], partIds: ['drop-spindles', 'flip-cnotch', 'shackles-hangers'] }),

  B8: N('B8', 'check', 'Lowering 4x4: klucze, odbojniki, półosie',
    'Forum: klucze obniżające dają ok. 3–4,5 cala; tył jak w 2WD. Rama K wisi niżej niż C.',
    'lowering',
    [['Doświadczenia właścicieli (opinie)', [
      'Klucze Belltech albo odwrócone seryjne z nowym wgłębieniem; wynik zależy od zużycia i twardości drążków (F44/heavy half).',
      'Przy mocnym obniżeniu półosie chcą się rozciągać: forum sugeruje półosie z przegubem ślizgowym albo dystanse CV.',
      'Przycinanie przednich odbojników ok. o połowę zmieniło jazdę „z okropnej na dobrą” u właściciela z forum — rób to świadomie, odbojnik jest końcem skoku.',
      'Wieszaki tyłu mogą kolidować z mocowaniem paki w extended cab; przymierzaj przed cięciem.',
      'Amortyzatory pod nową wysokość (przykład forum: Belltech 8519/8502) i podkładki pod kąt pinionu.',
    ]]],
    [['Plan lowering', 'C4'], ['Kontrola po modyfikacji', 'C6']],
    [F_LOW4], { links: [L.naped, L.felgi], partIds: ['klucze-leveling', 'amortyzatory-drop'] }),

  B9: N('B9', 'check', 'SAS: most, resory, skrzynka i przełożenia',
    'Dyferencjał po stronie kierowcy, resory 73–87, re-gear pod oponę i hamulce mostu.',
    'sas',
    [['Wybór zespołów', [
      'Ford high-pinion 1978–79: dyferencjał po stronie kierowcy, wyższy pinion pomaga kątom wału (wątek techniczny).',
      'Końcówki/rozstaw śrub dopasuj do tyłu (np. zewnętrzne elementy GM przy moście Forda) albo wymień tył na 14-bolt full float.',
      'Most GM z dyferencjałem po stronie pasażera wymaga skrzynki rozdzielczej z wyjściem po tej stronie (NP205/208/203 i adaptery).',
      'Rebuild mostu przed montażem: uszczelniacze, łożyska, hamulce; przełożenia dobierz do opony, przód i tył identyczne.',
      'Resory przednie z liftu 73–87 GM; tylne resory z tego zestawu są za krótkie do GMT400 wg wątku.',
    ]]],
    [['Kierowanie i rama', 'B10'], ['Plan SAS', 'C3']],
    [F_SAS], { links: [L.most, L.naped, L.zamiennosc] }),

  B10: N('B10', 'check', 'SAS: crossover, hamulce, rama i wały',
    'Kierowanie crossover, dłuższe przewody, wzmocnienie ramy i wały na miarę.',
    'sas',
    [['Bezpieczeństwo najpierw', [
      'Crossover steering: opuszczone ramię pitmana, drag link, ramię na zwrotnicy pasażera; autor wątku odradza gięty drag link.',
      'Panhard bar autor wątku poleca po jeździe bez niego: pomaga kierowaniu i ogranicza „doglegging”.',
      'Hamulce mostu nowe (klocki, zaciski, tarcze), przewody dłuższe na pełny skok zawieszenia.',
      'Wsporniki kupne albo własne z crossmemberem; autor wątku zaleca przykręcenie i spawanie wsporników oraz planowanie czasu dostawy.',
      'Wały przedni i tylny przedłużane na miarę; kąty pinionu i caster mostu ustaw przed spawaniem siodeł na gotowo.',
    ]]],
    [['Plan SAS', 'C3'], ['Formalności w Polsce', 'C7']],
    [F_SAS, PL], { links: [L.hamulce, L.korozja], partIds: ['przewody-hamulcowe'] }),

  B11: N('B11', 'check', 'Rebuild IFS: lista, warianty, kolejność',
    'Rozpoznaj wahacz i liczbę śrub, zmierz luzy, wymień komplet i ustaw wysokość.',
    'lift',
    [['Przed zakupem', [
      'Wariant dolnego sworznia: wciskany, przykręcany albo wahacz kuty — pomyłka to zwrot i przestój (numery TTX w przewodniku Kierownica).',
      'Górny sworzeń w oryginale nitowany do wahacza; przy wymianie wiercisz nity i przykręcasz nowy.',
      'Tuleje: guma cichsza i dokręcana na wysokości jazdy, poliuretan łatwiejszy w montażu wkładek, twardszy.',
      'Pitman/idler, końcówki drążków, łączniki stabilizatora, odbojniki, amortyzatory, piasty/łożyska wg pomiarów.',
    ]], ['Kolejność w skrócie', [
      'Zdjęcia mimośrodów i długości drążków przed demontażem; idler/pitman wcześnie; półosie przed łącznikami; drążki na zmierzoną długość; geometria na końcu.',
    ]]],
    [['Plan powrotu do serii', 'C5'], ['Geometria po rebuildzie', 'B12']],
    [GM99], { links: [L.kierownica, L.momenty], partIds: ['sworznie-ttx', 'odbojnik-k201426'],
      toolNames: ['Prasa do sworzni (ball joint press)', 'Czujnik zegarkowy z podstawą magnetyczną'] }),

  B12: N('B12', 'solution', 'Geometria: wartości z manuala GM 1999',
    'C: caster pref. 3,75°, K: pref. 3,0°; toe pref. 0,24°. Podaj warsztatowi swoją wersję.',
    'sas',
    [['Wartości (manual 1999 t.1 s. 3-19)', [
      'C bez C3500HD: caster 2,75–4,75° (pref. 3,75), camber 0–1° (pref. 0,5), toe całkowite 0,04–0,44° (pref. 0,24).',
      'K poniżej 8600 GVW: caster 2,0–4,0° (pref. 3,0), camber 0,15–1,15° (pref. 0,65), toe jak wyżej.',
      'K 8600 GVW i więcej: caster 2,0–4,0° (pref. 3,0), camber 0–1,0° (pref. 0,5), toe jak wyżej.',
      'Cross caster/camber max 0,5°; kolejność caster → camber → toe; wydruk przed/po.',
    ]], ['Warunki', [
      'Docelowa wysokość, zero luzów, ciśnienie z tabliczki, obciążenie jak na co dzień, kierownica prosto przy kołach prosto.',
    ]]],
    [['Kontrola po modyfikacji', 'C6'], ['Geometria po zmianie wysokości', 'B13']],
    [GM99], { links: [L.kierownica, L.momenty] }),

  B13: N('B13', 'check', 'Geometria po cranku, lifcie i lowering',
    'Ustawiaj do wartości fabrycznych na docelowej wysokości; knockouty i mimośrody mogą być potrzebne.',
    'sas',
    [['Praktyka warsztatowa', [
      'Po cranku/lowering camber i toe uciekają najmocniej; po lifcie IFS zestaw ma przywrócić zakres regulacji.',
      'Regulacja na wahaczu górnym może wymagać usunięcia „knockoutów” z uchwytów ramy i śrub mimośrodowych — uprzedź warsztat.',
      'Belltech zaleca geometrię do specyfikacji fabrycznej po jeździe próbnej i zakończeniu wszystkich modyfikacji (przywołane w sesji).',
      'Gdy zakresu regulacji brakuje, nie „ustawiaj na oko”: wróć do wysokości/zestawu, bo opony zapłacą za to zużyciem.',
      'Po SAS geometria to caster i toe sztywnego mostu oraz centrowanie mostu; wartości IFS nie obowiązują.',
    ]]],
    [['Kontrola po modyfikacji', 'C6'], ['Formalności w Polsce', 'C7']],
    [GM99, LOW2], { links: [L.kierownica, L.felgi] }),

  C1: N('C1', 'solution', 'Plan: lekki crank + rebuild pod ok. 33 cale',
    'Najtańsza sensowna droga: zdrowy przód, wyrównanie 1–2 cale, geometria, kontrola ocierania.',
    'torsion',
    [['Plan w krokach', [
      'Rebuild luzów (sworznie, idler, końcówki) i odbojniki przed crankiem.',
      'Crank tylko do wyrównania z tyłem, z zachowanym droopem i łagodnymi kątami półosi.',
      'Geometria do wartości K, światła, test skrętu do oporu i ugięcia (najazd) pod kątem ocierania opony.',
      'Korekta prędkościomierza po zmianie średnicy opony; zapas tej samej średnicy.',
    ]]],
    [['Kontrola po modyfikacji', 'C6'], ['Formalności w Polsce', 'C7']],
    [F_CRANK, GM99], { links: [L.felgi, L.drac, L.kierownica], partIds: ['sworznie-ttx', 'odbojnik-k201426'] }),

  C2: N('C2', 'solution', 'Plan: lift IFS 4–6 cali pod ok. 35 cali',
    'Kompletny zestaw z diff drop, rebuild przodu, tył z kątem pinionu, wały i geometria.',
    'lift',
    [['Plan w krokach', [
      'Wybierz zestaw pod napęd/serię/nadwozie i przeczytaj instrukcję przed zakupem (cięcia, poprzeczki SUV).',
      'Rebuild IFS w tej samej robocie: sworznie, tuleje, drążki, pitman/idler.',
      'Montaż wg instrukcji producenta, momenty z instrukcji/manuala, przewody i łączniki na pełny zwis.',
      'Tył, kąty wałów, geometria, światła, korekta prędkościomierza, kontrola po pierwszych kilometrach.',
      'Body lift dokładaj tylko świadomie: miejsce na oponę, wyższy środek ciężkości, formalności jak w C7.',
    ]]],
    [['Kontrola po modyfikacji', 'C6'], ['Formalności w Polsce', 'C7']],
    [SKY, BODY], { links: [L.naped, L.drac, L.hamulce], partIds: ['lift-ifs-kit', 'przewody-hamulcowe'] }),

  C3: N('C3', 'solution', 'Plan: SAS pod duże opony i ciężki teren',
    'Most, wsporniki, resory, crossover, hamulce, wały, przełożenia i formalności przed cięciem.',
    'sas',
    [['Plan w krokach', [
      'Formalności i budżet całości (most, rebuild, wsporniki, resory, kierowanie, wały, hamulce, przełożenia, opony) przed zakupem pierwszego elementu.',
      'Most z dyferencjałem po stronie kierowcy albo plan wymiany skrzynki rozdzielczej; przełożenia przód=tył pod oponę.',
      'Wsporniki i crossmember, resory 73–87, caster mostu i kąty pinionu przed finalnym spawaniem.',
      'Crossover steering, panhard, hamulce i przewody na pełny skok, wały na miarę.',
      'Geometria mostu, testy skrętu/zwisu, kontrola spawów i dokręceń po pierwszych kilometrach.',
    ]]],
    [['Kontrola po modyfikacji', 'C6'], ['Formalności w Polsce', 'C7']],
    [F_SAS, PL], { links: [L.most, L.naped, L.hamulce] }),

  C4: N('C4', 'solution', 'Plan: lowering 2/4 albo 4/6 bez wtopy',
    'Etapami: tył wieszakami, przód zwrotnicami/kluczami, potem flip i C-notch, jeśli chcesz niżej.',
    'lowering',
    [['Plan w krokach', [
      'Zmierz obecną wysokość i prześwit ramy; w 4x4 rama wisi niżej niż w 2WD (forum).',
      'Etap łagodny: wieszaki/jarzma tyłu + zwrotnice 2 cale (2WD) albo klucze (4x4), amortyzatory pod wysokość.',
      'Etap 4/6: sprężyny przodu (2WD), flip kit i C-notch tyłu, odbojniki, kąt pinionu.',
      'Koła: offset zbliżony do seryjnego pomaga schować oponę w nadkolu (forum 4x4); sprawdź ocieranie przy skręcie i ugięciu.',
      'Geometria do fabrycznych wartości po jeździe próbnej; światła na nowo.',
    ]]],
    [['Kontrola po modyfikacji', 'C6'], ['Formalności w Polsce', 'C7']],
    [LOW2, F_LOW4], { links: [L.felgi, L.kierownica], partIds: ['drop-spindles', 'flip-cnotch', 'shackles-hangers', 'amortyzatory-drop'] }),

  C5: N('C5', 'solution', 'Plan: rebuild IFS do wysokości fabrycznej',
    'Komplet części po pomiarach, wysokość Z/sprężyny, geometria z wydrukiem i kontrola po 50–100 km.',
    'lift',
    [['Plan w krokach', [
      'Pomiary luzów i lista części po wahaczu, liczbie śrub i GVW; zdjęcia mimośrodów przed demontażem.',
      'Wymiana kompletu w jednej robocie, momenty z manuala, gumowe tuleje na wysokości jazdy.',
      'Wysokość: Z z manuala rocznika (K) albo nowe sprężyny (C), gdy auto siadło.',
      'Geometria caster → camber → toe do wartości swojej wersji, wydruk przed/po.',
      'Kontrola dokręceń i smarowania po 50–100 km (praktyka z przewodnika Kierownica).',
    ]]],
    [['Wartości geometrii', 'B12'], ['Kontrola po modyfikacji', 'C6']],
    [GM99], { links: [L.kierownica, L.momenty], partIds: ['sworznie-ttx', 'odbojnik-k201426'] }),

  C6: N('C6', 'solution', 'Kontrola po każdej zmianie wysokości',
    'Dokręcenia, przewody przy zwisie, ocieranie, światła, geometria i jazda próbna.',
    'sas',
    [['Checklista', [
      'Momenty: wahacze, sworznie, jarzma mostu, śruby nadwozia (body lift) — ponownie po pierwszych kilometrach wg instrukcji zestawu.',
      'Pełny zwis i skręt do oporu: przewody hamulcowe, czujniki ABS, półosie, drążki, opona vs nadkole/rama.',
      'Geometria z wydrukiem, kierownica prosto, światła ustawione, prędkościomierz skorygowany po oponach.',
      'Jazda próbna: ściąganie, stuk przy odbiciu, wibracje wału, hamowanie prosto.',
      'Zapisz wysokości i ustawienia — przy następnej zmianie będziesz wiedzieć, od czego startujesz.',
    ]]],
    [['Formalności w Polsce', 'C7'], ['Mity i czego nie robić', 'I1']],
    [GM99, SKY], { links: [L.diagnoza, L.hamulce, L.drac] }),

  C7: N('C7', 'solution', 'Polska: diagnosta i rzeczoznawca przed przebudową',
    'Informacja ogólna, nie porada prawna: duże zmiany konstrukcyjne omawiaj przed cięciem ramy.',
    'sas',
    [['Formalności w praktyce', [
      'Dodatkowe badanie techniczne dotyczy pojazdu po zmianach konstrukcyjnych lub wymianie elementów powodujących zmianę danych w dowodzie rejestracyjnym (art. 81 ust. 11 pkt 3, wg omówienia otwartego w sesji).',
      'SAS, C-notch, body lift i duże opony mogą wpływać na wymiary/masę i bezpieczeństwo: diagnosta może zażądać opinii rzeczoznawcy.',
      'Zbieraj faktury, instrukcje zestawów i dokumentację części; zdjęcia przed/po pomagają rzeczoznawcy.',
      'Koła nie mogą wystawać poza obrys ani ocierać; zawieszenie ma zachować zakres pracy, przewody nie mogą być napięte.',
      'Uzgodnij zakres z diagnostą/rzeczoznawcą przed robotą — po cięciu ramy negocjacje są droższe.',
    ]]],
    [['Mity i czego nie robić', 'I1'], ['Wróć do rozpoznania auta', 'A1']],
    [PL], { links: [L.felgi, L.korozja] }),

  I1: N('I1', 'info', 'Mity zawieszenia GMT400 i czego nie robić',
    'Klucze nie leczą geometrii, crank nie dokłada skoku, a cięte sprężyny to proszenie się o kłopoty.',
    'torsion',
    [['Mity', [
      '„Klucze leveling chronią sworznie” — nie: granice wyznacza zakres pracy zawieszenia, nie klucz.',
      '„Crank to lift” — nie: to przesunięcie punktu spoczynku kosztem droopu.',
      '„Geometria po cranku niepotrzebna, bo tylko śruby” — forum i manual mówią odwrotnie: camber/toe uciekają od razu.',
      '„Większa opona zmieści się, bo na postoju nie ociera” — sprawdź ugięcie i skręt, nie postój.',
      '„SAS jest tańszy niż lift IFS” — licz całość: most, kierowanie, wały, hamulce, przełożenia, formalności.',
    ]], ['Czego nie robić', [
      'Nie tnij sprężyn, nie grzej drążków, nie spawaj elementów zawieszenia „na oko”, nie jeździj z napiętymi przewodami hamulcowymi.',
      'Nie pracuj pod samym podnośnikiem przy drążkach i sprężynach; odciążaj narzędziem.',
      'Nie ustawiaj geometrii na zużytych sworzniach i idlerze — najpierw luzy, potem kąty.',
    ]]],
    [['Rozpoznaj auto i wybierz drogę', 'A1'], ['Kontrola po modyfikacji', 'C6']],
    [F_CRANK, PL], { links: [L.kierownica, L.diagnoza] }),
};
