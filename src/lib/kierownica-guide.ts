import type { GuideGraphic, GuideNode, GuidePart, GuideTool, GuideValue } from './guide-tree';

/**
 * Przewodnik: luz w układzie kierowniczym i przednim zawieszeniu GMT400.
 * Treść własnymi słowami. Źródła faktycznie otwarte w sesji 2026-12-22:
 * manual GM 1999 C/K tom 1 (GMT/99-CK-1) — układ kierowniczy s. 2-68–2-83,
 * diagnostyka zawieszenia s. 3-3–3-18, geometria s. 3-19–3-30, zawieszenie
 * przednie s. 3-31–3-86 (plik 1999__CK_Truck_SM_Volume_1.pdf) oraz publiczne
 * wątki gmt400.com wymienione przy węzłach (streszczenia, bez kopiowania).
 * Bez wymyślonych ASIN i cen; numery części tylko z forum/manuala, z dopiskiem
 * o weryfikacji dopasowania po VIN/RPO/GVW. Afiliacja: wyszukiwanie Amazon.
 */

export const KIEROWNICA_GRAPHICS: Record<string, GuideGraphic> = {
  uklad: {
    id: 'uklad',
    src: '/kierownica-illustrations/uklad-kierowniczy.svg',
    alt: 'Ilustracja techniczna układu kierowniczego GMT400: kierownica, wałek z łącznikiem gumowym, przekładnia, ramię pitmana, drążek środkowy relay rod, ramię idlera, drążki kierownicze i zwrotnice z kołami',
    plate: 'UKŁAD KIEROWNICZY',
    view: 'Widok z góry',
    caption: 'GMT400 nie ma listwy zębatej: kierownica przez wałek i łącznik gumowy (rag joint) obraca przekładnię, pitman przesuwa drążek środkowy (relay rod / center link), idler trzyma drugi koniec, a drążki kierownicze skręcają zwrotnice. Luz może siedzieć w każdym z tych połączeń.',
    legend: ['Kierownica i wałek z rag joint', 'Przekładnia i ramię pitmana', 'Relay rod i ramię idlera', 'Drążki i zwrotnice'],
  },
  drypark: {
    id: 'drypark',
    src: '/kierownica-illustrations/test-dry-park.svg',
    alt: 'Ilustracja techniczna testu dry park: auto na kołach, pomocnik porusza kierownicą w zakresie luzu, obserwator pod przodem patrzy na pitmana, idlera i końcówki drążków, z zaznaczonym miejscem utraty ruchu',
    plate: 'TEST DRY PARK',
    view: 'Diagnostyka',
    caption: 'Test „dry park”: koła na ziemi, pomocnik kołysze kierownicą tylko w zakresie luzu, a Ty patrzysz pod przodem, w którym połączeniu ruch przestaje się przenosić dalej. To najszybszy sposób, żeby nie wymieniać części w ciemno.',
    legend: ['Koła na ziemi, silnik zgaszony lub na wolnych', 'Ruch tylko w zakresie luzu', 'Obserwuj każde połączenie po kolei', 'Miejsce utraty ruchu = winowajca'],
  },
  sworznie: {
    id: 'sworznie',
    src: '/kierownica-illustrations/sworznie-wahacze.svg',
    alt: 'Ilustracja techniczna przedniego zawieszenia: wahacz górny i dolny, sworznie górny i dolny, zwrotnica, sprężyna lub drążek skrętny, amortyzator i stabilizator z łącznikami',
    plate: 'SWORZNIE · WAHACZE',
    view: 'Zawieszenie przednie',
    caption: 'Zwrotnica wisi na dwóch sworzniach: górnym i dolnym. Górny w oryginale jest nitowany do wahacza, dolny bywa wciskany albo przykręcany — wariant zależy od wahacza i liczby śrub koła. Tuleje wahaczy i łączniki stabilizatora dokładają stukanie i „pływanie”.',
    legend: ['Wahacz górny i sworzeń górny', 'Wahacz dolny i sworzeń dolny', 'Zwrotnica i piasta', 'Stabilizator i amortyzator'],
  },
  geometria: {
    id: 'geometria',
    src: '/kierownica-illustrations/geometria-kol.svg',
    alt: 'Ilustracja techniczna geometrii kół przednich: pochylenie koła camber, wyprzedzenie sworznia caster i zbieżność toe pokazane na trzech schematach koła',
    plate: 'GEOMETRIA',
    view: 'Camber · caster · toe',
    caption: 'Po każdej wymianie drążków, sworzni, wahaczy, pitmana czy idlera geometria jest obowiązkowa: camber i caster ustawia się na wahaczu górnym, toe na drążkach. Kolejność z manuala: caster, camber, na końcu toe.',
    legend: ['Camber: pochylenie koła', 'Caster: wyprzedzenie sworznia', 'Toe: zbieżność', 'Kolejność: caster → camber → toe'],
  },
};

export const KIEROWNICA_PARTS: GuidePart[] = [
  { id: 'pitman', name: 'Ramię pitmana (pitman arm)', number: 'Pitman arm GMT400', fitment: 'dobieraj po roczniku, napędzie 2WD/4WD i serii — warianty nie są zamienne wprost', note: 'Nakrętka do przekładni 250 N·m (manual 1999 t.1 s. 2-68). Bez numeru OE z katalogu nie kupuj „na oko”.', search: 'GMT400 pitman arm K1500 C1500' },
  { id: 'idler', name: 'Ramię idlera + wspornik (idler arm & bracket)', number: 'Idler arm GMT400', fitment: 'ramię i wspornik wymienia się zwykle w parze; dobór po napędzie i serii', note: 'Test graniczny: max 2 mm ruchu przy sile wg manuala (s. 2-69).', search: 'GMT400 idler arm bracket K1500' },
  { id: 'tie-rod', name: 'Końcówki drążków wewnętrzne i zewnętrzne', number: 'Tie rod end GMT400', fitment: 'lewy/prawy gwint, wewnętrzna/zewnętrzna — komplet na stronę to 2 końcówki + tuleja regulacyjna', note: 'Zmierz długość zespołu sworzeń–sworzeń przed demontażem.', search: 'GMT400 inner outer tie rod end Moog' },
  { id: 'rag-joint', name: 'Łącznik gumowy wałka (rag joint)', number: 'Rag joint GMT400', fitment: 'gumowy dysk między wałkiem a przekładnią; stan widać po zsunięciu osłony', note: 'Alternatywy z forum: wałek Jeep XJ, eliminator z przegubem — patrz węzeł R5, to modyfikacja, nie część fabryczna.', search: 'GMT400 steering rag joint coupler' },
  { id: 'txk6292', name: 'Sworzeń górny Mevotech TTX (6 śrub)', number: 'Mevotech TXK6292', fitment: 'wg forum: K-series 6-śrubowy; zweryfikuj po VIN/GVW przed zakupem', note: 'Numer z wątku gmt400.com „Front end rebuild” — opinia forum, nie katalog GM.', search: 'Mevotech TXK6292 ball joint' },
  { id: 'txms50574', name: 'Sworzeń górny Mevotech TTX (8 śrub)', number: 'Mevotech TXMS50574', fitment: 'wg forum: K-series 8-śrubowy; zweryfikuj po VIN/GVW przed zakupem', note: 'Numer z wątku gmt400.com „Front end rebuild”.', search: 'Mevotech TXMS50574 ball joint' },
  { id: 'txk6477', name: 'Sworzeń dolny wciskany Mevotech TTX', number: 'Mevotech TXK6477', fitment: 'wg forum: wahacz tłoczony z kutymi końcami (press-in), 6 i 8 śrub', note: 'Najpierw rozpoznaj typ wahacza — patrz węzeł R3.', search: 'Mevotech TXK6477 ball joint' },
  { id: 'txk6291', name: 'Sworzeń dolny przykręcany Mevotech TTX', number: 'Mevotech TXK6291', fitment: 'wg forum: wariant bolt-in, 6 i 8 śrub', note: 'Numer z wątku gmt400.com „Front end rebuild”.', search: 'Mevotech TXK6291 ball joint' },
  { id: 'txms50570', name: 'Sworzeń dolny Mevotech TTX (wahacz kuty)', number: 'Mevotech TXMS50570', fitment: 'wg forum: 8-śrubowy, wahacz kuty (forged arm)', note: 'Trzeci wariant dolnego sworznia — pomyłka = zwrot i przestój.', search: 'Mevotech TXMS50570 ball joint' },
  { id: 'k201426', name: 'Odbojnik wahacza górnego Moog (heavy duty)', number: 'Moog K201426', fitment: 'wg forum: 1500/2500/3500; zweryfikuj dopasowanie', note: 'Brakujący odbojnik zmienia pracę zawieszenia — sprawdź przy remoncie.', search: 'Moog K201426 bump stop' },
  { id: 'rs77401', name: 'Amortyzator skrętu Rancho', number: 'Rancho RS77401', fitment: 'tylko auta z fabrycznym mocowaniem damperu; zweryfikuj rocznik/napęd', note: 'Numer z wątku forum; damper maskuje luz, nie usuwa go.', search: 'Rancho RS77401 steering damper' },
  { id: 'bilstein-damper', name: 'Amortyzator skrętu Bilstein', number: 'Bilstein 33-174525', fitment: 'wg forum do GMT400 z damperem; zweryfikuj mocowania', note: 'Numer z wątku gmt400.com „Front end rebuild”.', search: 'Bilstein 33-174525 steering damper' },
  { id: 'tuleje-poli', name: 'Tuleje wahaczy poliuretanowe (wkładki)', number: 'Poly bushings GMT400', fitment: 'wkładki w oryginalne tuleje zewnętrzne; dobór po 2WD/4WD i serii', note: 'Forum: łatwiejszy montaż niż guma, twardsza praca, czasem skrzypienie.', search: 'GMT400 polyurethane control arm bushings' },
  { id: 'laczniki-stab', name: 'Łączniki i gumy stabilizatora', number: 'Sway bar links GMT400', fitment: 'komplet na obie strony; długość zależy od napędu/wysokości', note: 'Moment nakrętek łączników 18 N·m (manual s. 3-31).', search: 'GMT400 sway bar end links bushings' },
];

export const KIEROWNICA_TOOLS: GuideTool[] = [
  { name: 'Ściągacz ramienia pitmana', search: 'pitman arm puller', note: 'Bez niego pitman schodzi tylko młotem — a to szkodzi przekładni.' },
  { name: 'Prasa do sworzni (ball joint press)', search: 'ball joint press kit 4wd', note: 'Do sworzni wciskanych; zestaw z tulejami pod GMT400.' },
  { name: 'Separator sworzni / końcówek (puller, nie widelec)', search: 'ball joint separator puller tool', note: 'Forum i manual: właściwy ściągacz zamiast pickle fork, który niszczy osłony i gniazda stożka.' },
  { name: 'Czujnik zegarkowy z podstawą magnetyczną', search: 'dial indicator magnetic base automotive', note: 'Pomiar luzu idlera (max 2 mm) i sworzni (max 3,18 mm) wg manuala.' },
  { name: 'Klucz dynamometryczny 40–300 N·m', search: 'torque wrench 1/2 inch 300 Nm', note: 'Pitman 250 N·m, wahacze 165–190 N·m — mały klucz nie wystarczy.' },
  { name: 'Waga sprężynowa / dynamometr ręczny', search: 'spring scale 25 lb', note: 'Test idlera siłą z manuala, nie „szarpaniem” koła.' },
  { name: 'Smarownica i smar chassis NLGI 2', search: 'grease gun NLGI 2 chassis grease', note: 'Nowe sworznie i końcówki z kalamitkami smaruj po montażu.' },
  { name: 'Podstawki warsztatowe (kobyłki) + podnośnik', search: 'jack stands 3 ton pair', note: 'Nigdy nie pracuj pod samym podnośnikiem — zwłaszcza przy sprężynach i drążkach skrętnych.' },
];

export const KIEROWNICA_VALUES: GuideValue[] = [
  { label: 'Idler — luz graniczny', value: 'max 2 mm (0,078 in) ruchu końca ramienia przy sile 110 N·m (25 lb ft) w górę/dół wg procedury; nie szarp kołem', source: 'Manual GM 1999 t.1, s. 2-69–2-70' },
  { label: 'Sworznie — luz graniczny', value: 'max 3,18 mm (0,125 in) na czujniku zegarkowym (poziomo i pionowo wg procedury); pęknięta osłona = wymiana', source: 'Manual GM 1999 t.1, s. 3-36–3-37' },
  { label: 'Pitman do przekładni', value: '250 N·m (184 lb ft)', source: 'Manual GM 1999 t.1, s. 2-68' },
  { label: 'Pitman / idler do relay rod', value: '62 N·m (46 lb ft) — nakrętki nowe, stożek najpierw osadź', source: 'Manual GM 1999 t.1, s. 2-68' },
  { label: 'Idler: wspornik do ramy / ramię do wałka wspornika', value: '99 N·m (73 lb ft) / 100 N·m (74 lb ft)', source: 'Manual GM 1999 t.1, s. 2-68' },
  { label: 'Końcówka drążka do zwrotnicy', value: '62 N·m (46 lb ft), nakrętka nowa, nie używaj ponownie', source: 'Manual GM 1999 t.1, s. 2-68, 2-70–2-71' },
  { label: 'Końcówka wewnętrzna do relay rod — uwaga', value: 'procedura montażu: 62 N·m (s. 2-71); tabela s. 2-68 podaje 47 N·m — rozbieżność w manualu, zweryfikuj dla swojego rocznika', source: 'Manual GM 1999 t.1, s. 2-68 vs 2-71' },
  { label: 'Zacisk tulei regulacyjnej drążka', value: '25 N·m (18 lb ft) wg tabeli układu; przy geometrii tuleja 19 N·m (14 lb ft) — warianty wg procedury', source: 'Manual GM 1999 t.1, s. 2-68 i 3-19' },
  { label: 'Sworzeń górny / dolny do zwrotnicy', value: '100 N·m (74 lb ft) / 128 N·m (94 lb ft); nakrętki sworznia górnego do wahacza (C) 24 N·m', source: 'Manual GM 1999 t.1, s. 3-31' },
  { label: 'Wahacz górny / dolny do ramy', value: '190 N·m (140 lb ft) / 165 N·m (121 lb ft); gumowe tuleje dokręcaj na wysokości jazdy', source: 'Manual GM 1999 t.1, s. 3-31; forum o tulejach gumowych' },
  { label: 'Geometria C (bez C3500HD)', value: 'caster 2,75–4,75° (pref. 3,75), camber 0–1° (pref. 0,5), toe całkowite 0,04–0,44° (pref. 0,24)', source: 'Manual GM 1999 t.1, s. 3-19' },
  { label: 'Geometria K poniżej 8600 GVW', value: 'caster 2,0–4,0° (pref. 3,0), camber 0,15–1,15° (pref. 0,65), toe 0,04–0,44° (pref. 0,24)', source: 'Manual GM 1999 t.1, s. 3-19' },
  { label: 'Geometria K 8600 GVW i więcej', value: 'caster 2,0–4,0° (pref. 3,0), camber 0–1,0° (pref. 0,5), toe 0,04–0,44° (pref. 0,24)', source: 'Manual GM 1999 t.1, s. 3-19' },
  { label: 'Łączniki stabilizatora / mocowanie do ramy', value: '18 N·m (13 lb ft) / 33 N·m (24 lb ft)', source: 'Manual GM 1999 t.1, s. 3-31' },
];

const GM99 = 'Manual serwisowy GM 1999 C/K Truck, tom 1 (GMT/99-CK-1), plik 1999__CK_Truck_SM_Volume_1.pdf';
const F_PLAY = 'Forum gmt400.com: Help figuring out steering play — https://www.gmt400.com/threads/help-figuring-out-steering-play.54337/';
const F_SLACK = 'Forum gmt400.com: Steering slack — https://www.gmt400.com/threads/steering-slack.38811/';
const F_ORDER = 'Forum gmt400.com: How do I rebuild the front end? — https://www.gmt400.com/threads/how-do-i-rebuild-the-front-end-order-of-operation.42886/';
const F_FIRST = 'Forum gmt400.com: My first suspension rebuild — https://www.gmt400.com/threads/my-first-suspension-rebuild-have-questions.60748/';
const F_REBUILD = 'Forum gmt400.com: Front end rebuild — https://www.gmt400.com/threads/front-end-rebuild.65781/post-1411727';

const L = {
  diagnoza: { href: '/diagnoza', label: 'Diagnoza objawów' },
  hamulce: { href: '/poradniki/hamulce-abs', label: 'Przewodnik: hamulce i ABS' },
  naped: { href: '/poradniki/naped-4x4', label: 'Przewodnik: napęd 4x4' },
  zamiennosc: { href: '/poradniki/zamiennosc', label: 'Przewodnik: zamienność części' },
  gdzie: { href: '/poradniki/gdzie-kupic', label: 'Przewodnik: gdzie kupić części' },
  wnetrze: { href: '/poradniki/wnetrze', label: 'Przewodnik: wnętrze' },
  vin: { href: '/vin', label: 'Dekoder VIN' },
  rpo: { href: '/narzedzia/rpo', label: 'Dekoder RPO / SPID' },
  modele: { href: '/modele', label: 'Modele GMT400' },
  silniki: { href: '/silniki', label: 'Karty silników' },
  skrzynie: { href: '/skrzynie', label: 'Karty skrzyń' },
  kody: { href: '/kody-obd', label: 'Kody OBD' },
  momenty: { href: '/momenty-dokrecania', label: 'Momenty dokręcania' },
  pojemnosci: { href: '/pojemnosci', label: 'Pojemności i płyny' },
  schematy: { href: '/schematy', label: 'Schematy i bezpieczniki' },
};

export const KIEROWNICA_START = 'E0';

export const KIEROWNICA_NODES: Record<string, GuideNode> = {
  E0: {
    id: 'E0', kind: 'start',
    title: 'Auto pływa po drodze — luz w kierownicy i zawieszeniu',
    short: 'Wybierz objaw. Najpierw test dry park, potem wymiana tylko tego, co naprawdę ma luz.',
    graphic: 'uklad',
    sections: [
      {
        heading: '⚠️ Bezpieczeństwo najpierw',
        body: [
          'Luz w układzie kierowniczym to nie „urok starego trucka”. Zużyty sworzeń, końcówka drążka albo idler potrafi puścić w trasie i koło przestaje słuchać kierownicy. Jeśli luz jest duży, auto ściąga albo stuka metalicznie — nie jeździj normalnie, tylko do warsztatu, powoli.',
          'GMT400 ma klasyczny układ: przekładnia śrubowa, pitman, drążek środkowy (relay rod), idler i drążki do zwrotnic — nie listwę zębatą. Luz sumuje się z wielu połączeń, dlatego diagnoza idzie po kolei od kierownicy do koła, a nie od wymiany najdroższej części.',
        ],
        bullets: [
          'Nie spawaj i nie „regeneruj” elementów układu kierowniczego — manual każe wymieniać uszkodzone części (s. 2-69).',
          'Po każdej wymianie drążków, sworzni, wahaczy, pitmana lub idlera: geometria kół obowiązkowo.',
          'Nakrętki stożkowych sworzni i końcówek: nowe, moment z manuala, zawleczka tam, gdzie była.',
        ],
      },
      {
        heading: 'Jak działa to drzewko',
        body: ['Wybierz objaw, zrób wskazany test i dopiero potem kupuj części. Forum gmt400.com powtarza jedną zasadę: wymieniaj etapami i sprawdzaj efekt, bo przekładnia jest ostatnia w kolejce — regenerowane przekładnie ze sklepów bywają loterią.'],
      },
    ],
    links: [L.diagnoza, L.momenty, L.zamiennosc, L.gdzie],
    answers: [
      { label: 'Luz na kierownicy, auto pływa', next: 'T1' },
      { label: 'Ściąga w jedną stronę', next: 'T2' },
      { label: 'Stukanie / klikanie przy skręcie i na nierównościach', next: 'T3' },
      { label: 'Nierówne zużycie opon', next: 'T4' },
      { label: 'Drgania kierownicy / shimmy', next: 'T5' },
      { label: 'Zrób najpierw test dry park', next: 'A1' },
      { label: 'Czy mogę tym jeździć?', next: 'A2' },
      { label: 'Budowa układu — co jest co', next: 'I1' },
    ],
    sources: [`${GM99}, s. 2-68–2-83 (układ), 3-3–3-18 (diagnostyka)`, F_PLAY, F_SLACK],
  },
  A1: {
    id: 'A1', kind: 'check', level: 'każdy',
    title: 'Test dry park: gdzie ginie ruch kierownicy',
    short: 'Koła na ziemi, pomocnik kołysze kierownicą w zakresie luzu, Ty obserwujesz połączenia.',
    graphic: 'drypark',
    sections: [
      {
        heading: 'Wykonanie krok po kroku',
        steps: [
          'Postaw auto na równym, twardym podłożu, koła prosto, hamulec postojowy. Nie podnoś przodu — obciążenie kół pokazuje luz tak, jak w jeździe.',
          'Pomocnik siada za kierownicą i porusza nią tylko w zakresie martwego ruchu, bez skręcania kół na siłę.',
          'Ty, z latarką, patrzysz kolejno: łącznik gumowy wałka przy przekładni → pitman na wałku przekładni → pitman–relay rod → idler–relay rod → końcówki wewnętrzne → końcówki zewnętrzne przy zwrotnicach.',
          'Zaznacz pierwsze połączenie, w którym wejście się rusza, a wyjście stoi. To jest winowajca albo pierwszy z kilku.',
          'Osobno, na podniesionym i zabezpieczonym aucie, sprawdź sworznie i łożyska kołysaniem koła (węzły C3 i C7).',
        ],
      },
      {
        heading: 'Pułapki testu',
        bullets: [
          'Idler ma fabryczny ruch konstrukcyjny — nie skazuj go samym „szarpaniem”; manual ma pomiar czujnikiem i limit 2 mm (węzeł C1).',
          'Luz na wielowypuście pitmana wygląda jak luz przekładni — najpierw sprawdź dokręcenie nakrętki 250 N·m.',
          'Mały ruch wałka przekładni bez ruchu pitmana przy oporze kół to też praca zaworu wspomagania — forum opisuje ten efekt; duży, wyczuwalny luz to już zużycie.',
        ],
      },
    ],
    links: [L.diagnoza, L.momenty],
    toolNames: ['Czujnik zegarkowy z podstawą magnetyczną'],
    answers: [
      { label: 'Ruch ginie na pitmanie / idlerze', next: 'C1' },
      { label: 'Ruch ginie na końcówkach drążków', next: 'C2' },
      { label: 'Ruch ginie na wałku / łączniku gumowym', next: 'C5' },
      { label: 'Wałek obraca się, pitman stoi — przekładnia?', next: 'C6' },
      { label: 'Połączenia sztywne, a luz dalej jest', next: 'C3' },
    ],
    sources: [F_PLAY, F_SLACK, `${GM99}, s. 2-69 (inspekcja drążków i idlera)`],
  },
  A2: {
    id: 'A2', kind: 'info', level: 'każdy',
    title: 'Czy mogę tym jeździć? Ocena ryzyka',
    short: 'Duży luz, stuk metalu, pęknięta osłona sworznia = stop. Mały luz = diagnoza teraz, nie „kiedyś”.',
    sections: [
      {
        heading: 'Nie jeździj (tylko laweta / powoli do warsztatu)',
        bullets: [
          'Kierownica ma duży martwy ruch, a auto wymaga ciągłych korekt, żeby jechać prosto.',
          'Metaliczne stukanie przy skręcie, wyczuwalny luz koła góra–dół albo na boki.',
          'Pęknięta lub zsunięta osłona sworznia/końcówki z widocznym luzem — manual: pęknięta osłona sworznia = wymiana (s. 3-36).',
          'Wyciek płynu wspomagania z przekładni/pompy i ciężka kierownica.',
        ],
      },
      {
        heading: 'Możesz dojechać na diagnozę, ale nie odkładaj',
        body: ['Niewielki luz bez stuków i bez ściągania: umów test dry park i przegląd przodu w najbliższych dniach, unikaj autostrady i holowania. Luz rośnie, a zużyte połączenie przyspiesza zużycie sąsiednich.'],
      },
    ],
    links: [L.diagnoza, L.hamulce],
    answers: [
      { label: 'Robię test dry park', next: 'A1' },
      { label: 'Sprawdzam opony, ciśnienie i łożyska', next: 'A3' },
    ],
    sources: [`${GM99}, s. 3-36 (osłony sworzni), 2-69 (wymiana uszkodzonych części)`, F_PLAY],
  },
  A3: {
    id: 'A3', kind: 'check', level: 'każdy',
    title: 'Zanim rozkręcisz przód: opony, ciśnienie, wysokość',
    short: 'Manual zaczyna diagnostykę od opon, ciśnienia, zużycia i wysokości nadwozia (trim height).',
    sections: [
      {
        heading: 'Kontrola wstępna z manuala',
        bullets: [
          'Ciśnienie w oponach wg tabliczki auta, ten sam rozmiar i podobne zużycie na osi — różnica ciśnień ściąga auto jak luz.',
          'Nierówne zużycie bieżnika, wybrzuszenia, bicie koła — to przyczyny ściągania i drgań mylone z zawieszeniem.',
          'Wysokość nadwozia (trim height / „Z” przy drążkach skrętnych): za nisko/krzywo = geometria poza zakresem mimo dobrych części.',
          'Luźne śruby zawieszenia, amortyzatory i stabilizator sprawdź przed pomiarem geometrii — manual wprost zakazuje regulacji na zużytych częściach (s. 3-20).',
        ],
      },
    ],
    links: [L.diagnoza, L.modele],
    answers: [
      { label: 'Opony i ciśnienie OK — test dry park', next: 'A1' },
      { label: 'Ściąga dalej mimo dobrych opon', next: 'T2' },
      { label: 'Drgania mimo wyważonych kół', next: 'T5' },
    ],
    sources: [`${GM99}, s. 3-3–3-18 (diagnostyka ogólna), 3-20 (inspekcja przed geometrią)`],
  },
  T1: {
    id: 'T1', kind: 'question',
    title: 'Luz na kierownicy, auto pływa po drodze',
    short: 'Martwy ruch kierownicy i ciągłe korekty: idź od wałka przez pitmana/idlera do końcówek.',
    graphic: 'drypark',
    sections: [
      {
        heading: 'Kolejność podejrzanych',
        body: ['Z wątków forum wynika stała kolejność: łącznik gumowy wałka (rag joint) i końcówki/pitman/idler najpierw, przekładnia na końcu. Wymiana samej przekładni na regenerowaną często nie usuwa luzu, bo siedział on w wałku i połączeniach.'],
        bullets: [
          'Kliknięcie przy zmianie kierunku + luz: rag joint albo wielowypust wałka.',
          'Luz rośnie na nierównościach: idler, końcówki, sworznie.',
          'Luz tylko na wprost, po skręcie mniej: zużycie przekładni w pozycji środkowej — ale potwierdź po wykluczeniu reszty.',
        ],
      },
    ],
    links: [L.diagnoza, L.momenty],
    answers: [
      { label: 'Test dry park krok po kroku', next: 'A1' },
      { label: 'Podejrzewam pitmana / idlera', next: 'C1' },
      { label: 'Podejrzewam końcówki drążków', next: 'C2' },
      { label: 'Podejrzewam rag joint / wałek', next: 'C5' },
      { label: 'Wszystko nowe, a luz został', next: 'C6' },
    ],
    sources: [F_PLAY, F_SLACK],
  },
  T2: {
    id: 'T2', kind: 'question',
    title: 'Ściąga w jedną stronę',
    short: 'Najpierw opony i ciśnienie, potem hamulec, geometria i dopiero części zawieszenia.',
    sections: [
      {
        heading: 'Rozróżnij przyczyny',
        bullets: [
          'Ściąga zawsze w tę samą stronę, też przy toczeniu: ciśnienie/rozmiar opon, „tire lead” (opona sama ciągnie), geometria (cross caster/camber max 0,5° wg manuala s. 3-19).',
          'Ściąga tylko przy hamowaniu: hamulec — idź do przewodnika hamulców, nie do zawieszenia.',
          'Ściąga po wymianie części bez geometrii: toe/camber poza zakresem — węzeł R7.',
          'Kierownica krzywo przy jeździe prosto: źle ustawione toe albo przekładnia nie na środku po wymianie drążków.',
        ],
      },
      {
        heading: 'Test zamiany kół',
        body: ['Manualowa diagnostyka „lead/pull” zaczyna od opon: zamień przednie koła stronami (jeśli bieżnik nie jest kierunkowy). Jeśli ściąganie zmieni stronę — winna opona/koło, nie zawieszenie.'],
      },
    ],
    links: [L.hamulce, L.diagnoza],
    answers: [
      { label: 'Opony sprawdzone — geometria', next: 'R7' },
      { label: 'Ściąga przy hamowaniu', next: 'A3' },
      { label: 'Do tego luz na kierownicy', next: 'T1' },
    ],
    sources: [`${GM99}, s. 3-19 (cross caster/camber), 3-3–3-18 (lead/pull)`, F_SLACK],
  },
  T3: {
    id: 'T3', kind: 'question',
    title: 'Stukanie i klikanie: skręt, nierówności, hamowanie',
    short: 'Stuk na nierównościach to zwykle stabilizator/sworznie; klik przy skręcie — wałek i końcówki.',
    graphic: 'sworznie',
    sections: [
      {
        heading: 'Dopasuj dźwięk do miejsca',
        bullets: [
          'Stuk na małych nierównościach, luzu brak: łączniki i gumy stabilizatora, amortyzatory, odbojniki wahaczy.',
          'Klik/stuk przy zmianie kierunku skrętu na postoju: rag joint, wielowypust pitmana, końcówki drążków.',
          'Stuk przy hamowaniu i ruszaniu: tuleje wahaczy, sworznie, luźne mocowania wahaczy do ramy.',
          'Trzask przy pełnym skręcie w 4WD: przeguby półosi — to napęd, nie kierownica; sprawdź przewodnik 4x4.',
        ],
      },
    ],
    links: [L.naped, L.diagnoza],
    answers: [
      { label: 'Sprawdzam sworznie', next: 'C3' },
      { label: 'Sprawdzam tuleje i stabilizator', next: 'C4' },
      { label: 'Sprawdzam wałek i rag joint', next: 'C5' },
      { label: 'Sprawdzam końcówki', next: 'C2' },
    ],
    sources: [`${GM99}, s. 3-3–3-18 (hałasy zawieszenia)`, F_ORDER, F_FIRST],
  },
  T4: {
    id: 'T4', kind: 'question',
    title: 'Nierówne zużycie opon',
    short: 'Krawędzie = camber/toe, „zęby piły” = toe i luzy, środek/boki = ciśnienie.',
    graphic: 'geometria',
    sections: [
      {
        heading: 'Czytaj bieżnik',
        bullets: [
          'Wewnętrzna krawędź zjedzona: za duży ujemny camber albo rozbieżność (toe-out) — często po zużyciu sworzni/tulei.',
          'Zewnętrzna krawędź: dodatni camber, zbieżność, jazda z luzem i korektami.',
          'Pierzasty bieżnik („zęby” pod palcem): toe poza zakresem albo luźne końcówki/idler.',
          'Obie krawędzie / sam środek: ciśnienie, nie geometria.',
        ],
      },
      {
        heading: 'Zasada',
        body: ['Geometrii nie ustawia się na zużytych częściach: manual każe najpierw usunąć luzy sworzni, drążków i łożysk, sprawdzić wysokość nadwozia i dopiero mierzyć kąty (s. 3-20). Nowa opona na starym luzie zje się tak samo.'],
      },
    ],
    links: [L.diagnoza, L.momenty],
    answers: [
      { label: 'Sprawdzam luzy przed geometrią', next: 'A1' },
      { label: 'Luzy usunięte — ustawiam geometrię', next: 'R7' },
      { label: 'Sprawdzam sworznie i tuleje', next: 'C3' },
    ],
    sources: [`${GM99}, s. 3-19–3-20 (geometria i inspekcja wstępna)`],
  },
  T5: {
    id: 'T5', kind: 'question',
    title: 'Drgania kierownicy i shimmy',
    short: 'Prędkość, hamowanie czy nierówności? Shimmy po dziurze to często idler i luzy.',
    sections: [
      {
        heading: 'Kiedy drga',
        bullets: [
          'Stała prędkość (np. 80–100 km/h): wyważenie, bicie koła/opony, łożysko piasty.',
          'Tylko przy hamowaniu: tarcze/hamulce — przewodnik hamulców.',
          'Po najechaniu na nierówność kierownica „żyje” chwilę (shimmy): luźny idler, końcówki, sworznie; manual ostrzega, że luźny idler bywa przyczyną shimmy (s. 2-70).',
          'Damper skrętu tłumi objaw, ale nie naprawia luzu — najpierw części, potem damper.',
        ],
      },
    ],
    links: [L.hamulce, L.diagnoza],
    answers: [
      { label: 'Shimmy po nierównościach — idler', next: 'C1' },
      { label: 'Sprawdzam łożyska i piasty', next: 'C7' },
      { label: 'Sprawdzam sworznie', next: 'C3' },
    ],
    sources: [`${GM99}, s. 2-70 (shimmy a idler), 3-3–3-18 (drgania)`, F_REBUILD],
  },
  C1: {
    id: 'C1', kind: 'check', level: 'z narzędziami',
    title: 'Pitman i idler: test z manuala, nie „na szarpanie”',
    short: 'Idler: max 2 mm przy sile z manuala. Pitman: najpierw nakrętka 250 N·m i wielowypust.',
    sections: [
      {
        heading: 'Idler — procedura pomiaru',
        steps: [
          'Podnieś przód, zabezpiecz podstawkami, koła prosto, układ ma się swobodnie obracać (manual s. 2-69).',
          'Nie szarp prawym kołem tam i z powrotem — manual wprost tego zakazuje, bo siła jest niekontrolowana.',
          'Wagą sprężynową przy końcu ramienia od strony relay rod przyłóż siłę 110 N·m (25 lb ft) w górę, potem w dół, mierząc całkowity ruch ramienia.',
          'Dopuszczalne: max 2 mm (0,078 in). Więcej = wymiana idlera (zwykle razem ze wspornikiem).',
        ],
      },
      {
        heading: 'Pitman — trzy miejsca luzu',
        bullets: [
          'Stożek pitman–relay rod: luz jak końcówka drążka, nakrętka 62 N·m.',
          'Wielowypust pitman–wałek przekładni: sprawdź dokręcenie nakrętki 250 N·m, zanim skazisz przekładnię.',
          'Sam wałek przekładni rusza się w obudowie: to już przekładnia — węzeł C6.',
        ],
      },
    ],
    values: [
      { label: 'Idler luz graniczny', value: 'max 2 mm', source: 'Manual GM 1999 t.1 s. 2-69' },
      { label: 'Pitman do przekładni', value: '250 N·m', source: 'Manual GM 1999 t.1 s. 2-68' },
    ],
    links: [L.momenty, L.zamiennosc],
    toolNames: ['Czujnik zegarkowy z podstawą magnetyczną', 'Waga sprężynowa / dynamometr ręczny', 'Ściągacz ramienia pitmana'],
    answers: [
      { label: 'Idler/pitman do wymiany', next: 'R1' },
      { label: 'Tu sztywno — końcówki drążków', next: 'C2' },
      { label: 'Luz w samej przekładni', next: 'C6' },
    ],
    sources: [`${GM99}, s. 2-68–2-70`, F_PLAY],
  },
  C2: {
    id: 'C2', kind: 'check', level: 'każdy',
    title: 'Końcówki drążków kierowniczych',
    short: 'Luz góra–dół albo martwy ruch sworznia = wymiana. Osłona pęknięta = wymiana.',
    sections: [
      {
        heading: 'Kryteria z manuala',
        body: ['Manual (s. 2-69): końcówkę wymienia się przy nadmiernym ruchu góra–dół albo nadmiernym luzie/martwym ruchu sworznia kulowego. W teście dry park końcówka, która rusza się względem zwrotnicy lub relay rod, jest zużyta — bez „jeszcze pojeździ”.'],
        bullets: [
          'Sprawdź wszystkie cztery: wewnętrzne przy relay rod i zewnętrzne przy zwrotnicach.',
          'Tuleja regulacyjna skorodowana: manual każe wyrzucić śruby/nakrętki, gdy moment odkręcania po ruszeniu przekracza 9 N·m (80 lb in) — w praktyce licz się z nową tuleją.',
          'Przed demontażem zmierz długość zespołu i policz gwinty: po montażu liczba gwintów wewnętrznej i zewnętrznej ma się różnić max o 3 (s. 2-71).',
        ],
      },
    ],
    links: [L.momenty, L.gdzie],
    partIds: ['tie-rod'],
    answers: [
      { label: 'Końcówki do wymiany', next: 'R2' },
      { label: 'Końcówki sztywne — sworznie', next: 'C3' },
    ],
    sources: [`${GM99}, s. 2-69–2-72`, F_ORDER],
  },
  C3: {
    id: 'C3', kind: 'check', level: 'z narzędziami',
    title: 'Sworznie wahaczy: pomiar czujnikiem, limit 3,18 mm',
    short: 'Kołysanie koła + czujnik zegarkowy. Pęknięta osłona = wymiana bez pomiaru.',
    graphic: 'sworznie',
    sections: [
      {
        heading: 'Procedura w skrócie (manual s. 3-36–3-37)',
        steps: [
          'Auto na równym, podniesione i zabezpieczone; wahacz dolny podeprzyj jak najdalej na zewnątrz, odbojnik wahacza górnego nie może dotykać ramy.',
          'Oczyść sworznie i obejrzyj osłony: przecięta/pęknięta osłona = wymiana sworznia.',
          'W 2WD najpierw wyreguluj łożyska kół, inaczej pomiar kłamie.',
          'Czujnik na najniższym zewnętrznym punkcie felgi, kołysz koło do środka/na zewnątrz: odczyt max 3,18 mm (0,125 in) dla obu sworzni razem.',
          'Za dużo: sprawdź dolny w pionie (podważanie wahacz–zwrotnica, czujnik na zwrotnicy) — limit też 3,18 mm; dolny w normie, a poziomo za dużo = górny do sprawdzenia po rozpięciu.',
        ],
      },
      {
        heading: 'Wskazówka zużycia dolnego (2WD)',
        body: ['Manual opisuje „wskaźnik” na obudowie dolnego sworznia: w nowym wystaje 1,27 mm (0,050 in) ponad pokrywę; gdy jest równo z pokrywą albo schowany — sworzeń do wymiany.'],
      },
    ],
    values: [{ label: 'Luz sworzni graniczny', value: 'max 3,18 mm (0,125 in)', source: 'Manual GM 1999 t.1 s. 3-36–3-37' }],
    links: [L.momenty, L.zamiennosc],
    toolNames: ['Czujnik zegarkowy z podstawą magnetyczną', 'Podstawki warsztatowe (kobyłki) + podnośnik'],
    answers: [
      { label: 'Sworznie do wymiany — warianty', next: 'R3' },
      { label: 'Sworznie OK — tuleje i stabilizator', next: 'C4' },
      { label: 'Luz koła to może łożysko', next: 'C7' },
    ],
    sources: [`${GM99}, s. 3-36–3-37`, F_PLAY, F_FIRST],
  },
  C4: {
    id: 'C4', kind: 'check', level: 'z narzędziami',
    title: 'Tuleje wahaczy, stabilizator, amortyzatory',
    short: 'Pęknięta guma tulei i luźne łączniki stabilizatora dają stuk i „pływanie” bez luzu kierownicy.',
    sections: [
      {
        heading: 'Co obejrzeć',
        bullets: [
          'Tuleje wahaczy: pęknięcia, odklejona guma, przesunięcie wahacza względem śruby — podważaj delikatnie łyżką, obserwuj ruch.',
          'Łączniki stabilizatora: luz, pęknięte gumy, urwane śruby; gumy mocowania drążka do ramy.',
          'Amortyzatory: wycieki, luźne mocowania; zużyty amortyzator nie robi luzu kierownicy, ale auto „pływa” i nurkuje.',
          'Odbojniki wahacza górnego: brakujące zmieniają pracę zawieszenia (forum zwraca na to uwagę przy remontach).',
        ],
      },
    ],
    links: [L.momenty, L.diagnoza],
    partIds: ['laczniki-stab', 'k201426'],
    answers: [
      { label: 'Tuleje do wymiany: guma czy poliuretan', next: 'R4' },
      { label: 'Stabilizator / amortyzatory / damper', next: 'R9' },
      { label: 'Tu OK — wałek kierowniczy', next: 'C5' },
    ],
    sources: [`${GM99}, s. 3-20 (inspekcja przed geometrią), 3-31 (momenty)`, F_FIRST, F_REBUILD],
  },
  C5: {
    id: 'C5', kind: 'check', level: 'każdy',
    title: 'Wałek kierowniczy i rag joint',
    short: 'Zsuń osłonę przy przekładni i patrz na gumowy dysk podczas kołysania kierownicą.',
    sections: [
      {
        heading: 'Diagnostyka',
        bullets: [
          'Rag joint: popękana, rozwarstwiona guma, luz na nitach/śrubach dysku — ruch wałka nie przechodzi na przekładnię.',
          'Przegub wałka i wielowypusty: klik przy zmianie kierunku, luz wyczuwalny ręką przy obracaniu wałka i obserwacji pitmana (silnik zgaszony, kluczyk odblokowany — metoda z forum).',
          'Kolumna: luz kierownicy góra–dół/boki, klik przy obrocie — łożyska kolumny, nie układ pod autem.',
        ],
      },
      {
        heading: 'Dlaczego to częsty winowajca',
        body: ['W wątkach forum wymiana/eliminacja rag joint wielokrotnie usuwała większość luzu po remoncie całego przodu. Dlatego wałek sprawdza się przed zakupem przekładni.'],
      },
    ],
    links: [L.wnetrze, L.diagnoza],
    partIds: ['rag-joint'],
    answers: [
      { label: 'Rag joint do wymiany / eliminacji', next: 'R5' },
      { label: 'Wałek sztywny — przekładnia', next: 'C6' },
    ],
    sources: [F_PLAY, F_SLACK, F_ORDER],
  },
  C6: {
    id: 'C6', kind: 'check', level: 'warsztat',
    title: 'Przekładnia kierownicza: ostatni podejrzany',
    short: 'Najpierw wyklucz wałek, pitmana i połączenia. Regenerowana przekładnia to loteria jakości.',
    sections: [
      {
        heading: 'Jak potwierdzić luz przekładni',
        bullets: [
          'Wałek wejściowy obraca się wyraźnie, a pitman stoi — przy sztywnym rag joint i dokręconej nakrętce pitmana 250 N·m.',
          'Forumowa metoda izolacji: odpiąć wałek i obracać wałek wejściowy przekładni nasadką/dźwignią, porównując ruch z pitmanem; uważaj na wielowypust.',
          'Mały sprężysty ruch to praca zaworu wspomagania (skręcanie wałka zaworu pod oporem) — nie każdy ruch jest zużyciem.',
          'Regulacja luzu śrubą na przekładni bez procedury z manuala (preload wałka pitmana) potrafi zablokować układ na wprost — to praca warsztatowa, nie „dokręć ćwierć obrotu”.',
        ],
      },
      {
        heading: 'Jakość regeneracji',
        body: ['Forum zgodnie ostrzega: tanie regenerowane przekładnie ze sklepów często mają luz od nowości, czasem kilka sztuk z rzędu. Lepiej oceniane są wyspecjalizowane firmy regenerujące (w wątkach padają Redhead i Blue-Top) — to opinia forum, nie gwarancja; kupuj z prawem zwrotu i sprawdź luz przed montażem.'],
      },
    ],
    links: [L.gdzie, L.zamiennosc, L.pojemnosci],
    answers: [
      { label: 'Przekładnia do wymiany — zasady', next: 'R6' },
      { label: 'Wracam do wałka / rag joint', next: 'C5' },
      { label: 'Planuję remont całego przodu', next: 'R8' },
    ],
    sources: [F_PLAY, F_SLACK, `${GM99}, s. 2-7–2-67 (przekładnia i wspomaganie)`],
  },
  C7: {
    id: 'C7', kind: 'check', level: 'z narzędziami',
    title: 'Łożyska i piasty kół przednich',
    short: 'Luz koła góra–dół przy sztywnych sworzniach: łożysko. Szum rosnący ze skrętem też.',
    sections: [
      {
        heading: 'Rozróżnienie',
        bullets: [
          '2WD: łożyska stożkowe regulowane — luz kasuje się regulacją, zużyte wymienia; przed pomiarem sworzni łożyska muszą być wyregulowane (manual s. 3-36).',
          '4WD: piasta z łożyskiem jako zespół przykręcany do zwrotnicy; śruby piasty 180 N·m, nakrętka półosi 225 N·m (s. 3-31).',
          'Kołysanie koła na boki (3–9) miesza luz łożyska, końcówek i sworzni — obserwuj, co dokładnie się rusza, albo przytrzymaj hamulec: z wciśniętym hamulcem luz łożyska znika.',
        ],
      },
    ],
    links: [L.hamulce, L.naped, L.momenty],
    answers: [
      { label: 'To sworznie, nie łożysko', next: 'C3' },
      { label: 'Remont przodu w jednej robocie', next: 'R8' },
    ],
    sources: [`${GM99}, s. 3-31 (momenty piasty), 3-36 (regulacja łożysk 2WD)`, F_SLACK],
  },
  R1: {
    id: 'R1', kind: 'solution', level: 'z narzędziami',
    title: 'Wymiana pitmana i idlera — momenty i kolejność',
    short: 'Ściągacz, znaki na wielowypuście, nowe nakrętki, momenty z manuala, potem geometria.',
    sections: [
      {
        heading: 'Zasady montażu',
        steps: [
          'Oznacz położenie pitmana względem wałka przekładni przed demontażem; koła i kierownica na wprost.',
          'Pitman zdejmuj ściągaczem, nie młotem — uderzenia niszczą przekładnię. W 4WD dostęp bywa tak ciasny, że forum/manual przewidują opuszczenie lub wyjęcie przekładni.',
          'Stożki osadź narzędziem instalacyjnym (ok. 54–62 N·m wg procedury), potem nowe nakrętki: pitman/idler do relay rod 62 N·m.',
          'Nakrętka pitmana do przekładni: 250 N·m. Wspornik idlera do ramy 99 N·m, ramię idlera do wałka wspornika 100 N·m.',
          'Po wymianie ustaw toe/geometrię (R7) — relay rod zmienił położenie.',
        ],
      },
    ],
    values: [
      { label: 'Pitman–przekładnia', value: '250 N·m', source: 'Manual GM 1999 t.1 s. 2-68' },
      { label: 'Pitman/idler–relay rod', value: '62 N·m', source: 'Manual GM 1999 t.1 s. 2-68' },
      { label: 'Wspornik idlera–rama', value: '99 N·m', source: 'Manual GM 1999 t.1 s. 2-68' },
    ],
    links: [L.momenty, L.gdzie],
    partIds: ['pitman', 'idler'],
    toolNames: ['Ściągacz ramienia pitmana', 'Klucz dynamometryczny 40–300 N·m'],
    answers: [{ label: 'Geometria po wymianie', next: 'R7' }, { label: 'Kontrola po naprawie', next: 'R10' }],
    sources: [`${GM99}, s. 2-75–2-82 (idler, relay rod, pitman 2WD/4WD)`, F_FIRST],
  },
  R2: {
    id: 'R2', kind: 'solution', level: 'z narzędziami',
    title: 'Wymiana końcówek drążków bez utraty zbieżności',
    short: 'Zmierz długość zespołu, zachowaj gwinty, nowe nakrętki 62 N·m, geometria na końcu.',
    sections: [
      {
        heading: 'Montaż',
        steps: [
          'Przed demontażem zmierz długość zespołu końcówka–końcówka (sworzeń–sworzeń) i sfotografuj położenie tulei oraz zacisków.',
          'Nowe końcówki wkręć na tę samą długość; różnica liczby gwintów wewnętrznej/zewnętrznej max 3 (manual s. 2-71).',
          'Stożki czyste i suche, osadź, nowe nakrętki: zewnętrzna do zwrotnicy 62 N·m; wewnętrzna do relay rod wg procedury 62 N·m (tabela s. 2-68 podaje 47 N·m — zweryfikuj rocznik).',
          'Zacisk tulei regulacyjnej 25 N·m; ustawienie zacisków jak przed demontażem.',
          'Nasmaruj kalamitki, sprawdź osłony, jedź na geometrię — długość „na miarę” to tylko dojazd, nie ustawienie.',
        ],
      },
    ],
    links: [L.momenty, L.gdzie],
    partIds: ['tie-rod'],
    toolNames: ['Separator sworzni / końcówek (puller, nie widelec)', 'Smarownica i smar chassis NLGI 2'],
    answers: [{ label: 'Geometria po wymianie', next: 'R7' }, { label: 'Kontrola po naprawie', next: 'R10' }],
    sources: [`${GM99}, s. 2-70–2-72`, F_ORDER, F_FIRST],
  },
  R3: {
    id: 'R3', kind: 'solution', level: 'warsztat',
    title: 'Sworznie: trzy warianty dolnego, nitowany górny',
    short: 'Najpierw rozpoznaj wahacz i liczbę śrub koła. Zły wariant = część nie wejdzie.',
    graphic: 'sworznie',
    sections: [
      {
        heading: 'Warianty wg forum (K-series)',
        bullets: [
          'Górny: 6 śrub — inny niż 8 śrub (przykładowe Mevotech TTX: TXK6292 dla 6, TXMS50574 dla 8). Oryginał nitowany: nity ścinasz/wiercisz, nowy przykręcasz śrubami z zestawu; alternatywa to cały wahacz górny z tulejami.',
          'Dolny wciskany (wahacz tłoczony z kutymi końcami): TXK6477 — prasa do sworzni obowiązkowa.',
          'Dolny przykręcany (bolt-in): TXK6291.',
          'Dolny do wahacza kutego (8 śrub): TXMS50570.',
          'Numery to przykłady z wątku forum — dopasowanie potwierdź po VIN, GVW i typie wahacza przed zakupem.',
        ],
      },
      {
        heading: 'Montaż i momenty',
        bullets: [
          'Stożek sworznia czysty i suchy, bez smaru na stożku i gwincie (forum + praktyka manuala).',
          'Górny do zwrotnicy 100 N·m, dolny do zwrotnicy 128 N·m; nakrętki górnego do wahacza (C) 24 N·m (manual s. 3-31).',
          'Nakrętki koronowe dokręcaj do momentu i dalej do zawleczki — nigdy nie cofaj nakrętki, żeby trafić w otwór; luźny stożek niszczy gniazdo zwrotnicy.',
          'Sprężyna (2WD) i drążek skrętny (4WD) magazynują energię: podparcie wahacza i procedura z manuala, inaczej warsztat.',
        ],
      },
    ],
    links: [L.zamiennosc, L.vin, L.momenty],
    partIds: ['txk6292', 'txms50574', 'txk6477', 'txk6291', 'txms50570'],
    toolNames: ['Prasa do sworzni (ball joint press)', 'Separator sworzni / końcówek (puller, nie widelec)'],
    answers: [{ label: 'Geometria po wymianie', next: 'R7' }, { label: 'Remont całego przodu', next: 'R8' }],
    sources: [F_REBUILD, F_FIRST, `${GM99}, s. 3-31, 3-44–3-54 (wymiana sworzni 2WD/4WD)`],
  },
  R4: {
    id: 'R4', kind: 'solution', level: 'warsztat',
    title: 'Tuleje wahaczy: guma czy poliuretan',
    short: 'Guma = komfort i dokręcanie na wysokości jazdy. Poliuretan = łatwiejszy montaż, twardsza praca.',
    sections: [
      {
        heading: 'Wybór materiału',
        bullets: [
          'Guma fabryczna: cicha, wymaga prasy i dokręcenia śrub wahacza dopiero na wysokości jazdy (inaczej guma skręca się i pęka). Momenty: górny 190 N·m, dolny 165 N·m.',
          'Poliuretanowe wkładki (forum): zostawiasz zewnętrzną tuleję w wahaczu, starą gumę wypalasz palnikiem na zewnątrz, wkładkę wsuwasz bez prasy; dokręcać można w dowolnej pozycji. Minusy: twardsza praca, czasem skrzypienie, ogień i dym przy wypalaniu — gaśnica/woda pod ręką, z dala od paliwa i przewodów.',
          'Cały wahacz z tulejami i sworzniem: najszybsza droga przy skorodowanych wahaczach, ale sprawdź jakość sworznia w zestawie.',
        ],
      },
    ],
    links: [L.momenty, L.gdzie],
    partIds: ['tuleje-poli'],
    answers: [{ label: 'Geometria po wymianie', next: 'R7' }, { label: 'Remont całego przodu', next: 'R8' }],
    sources: [F_ORDER, F_FIRST, F_REBUILD, `${GM99}, s. 3-31, 3-55–3-62 (wahacze)`],
  },
  R5: {
    id: 'R5', kind: 'solution', level: 'z narzędziami',
    title: 'Rag joint: wymiana, wałek Jeep XJ, eliminator',
    short: 'Fabryczna guma, swap na wałek z przegubem albo eliminator — modyfikacja na Twoją odpowiedzialność.',
    sections: [
      {
        heading: 'Opcje od najprostszej',
        bullets: [
          'Nowy rag joint: zachowuje fabryczną konstrukcję i tłumienie; najtańszy powrót do sprawności.',
          'Wałek Jeep Cherokee XJ (forum: roczniki 84–00, osobne instrukcje dla 88–94 i 95+): przegub zamiast gumy, w wątkach usuwał większość luzu. To przeróbka — długość, wielowypusty i centrowanie kierownicy muszą się zgadzać; w 96+ dodatkowy przegub potrafi przesunąć środek kierownicy.',
          'Eliminator rag joint z przegubem (firmy z forum: Cunningham, Borgeson, Flaming River): dedykowane zestawy pod GMT400, droższe, bez szukania używki.',
          'Wałek fabryczny C3500HD z przegubem (forum): droga „oryginalna”, wymaga dopasowania śruby i weryfikacji numerów.',
        ],
      },
      {
        heading: 'Po montażu',
        body: ['Kierownica i koła muszą wrócić na środek: ustaw koła prosto, przekładnię na środku zakresu, dopiero potem łącz wałek. Krzywa kierownica po swapie to błąd montażu, nie „cecha”.'],
      },
    ],
    links: [L.zamiennosc, L.gdzie],
    partIds: ['rag-joint'],
    answers: [{ label: 'Kontrola po naprawie', next: 'R10' }, { label: 'Luz został — przekładnia', next: 'C6' }],
    sources: [F_PLAY, F_SLACK, F_FIRST, F_REBUILD],
  },
  R6: {
    id: 'R6', kind: 'solution', level: 'warsztat',
    title: 'Wymiana przekładni kierowniczej bez loterii',
    short: 'Sprawdź luz przed montażem, kupuj z zwrotem, pitman 250 N·m, płyn i odpowietrzenie.',
    sections: [
      {
        heading: 'Zasady zakupu i montażu',
        bullets: [
          'Najpierw udowodnij luz przekładni (C6) — inaczej wymienisz sprawną część.',
          'Regenerowane „sklepowe” przekładnie forum ocenia jako loterię; wyspecjalizowana regeneracja (Redhead/Blue-Top w wątkach) ma lepsze opinie, ale to opinie, nie pomiar.',
          'Przed montażem obróć wałek wejściowy i sprawdź martwy ruch względem pitmana; luz wyczuwalny ręką na stole to powód do zwrotu.',
          'Oznacz pitmana, moment nakrętki 250 N·m, nowe uszczelki przewodów, płyn wspomagania wg pojemności i odpowietrzenie układu; kontrola wycieków po jeździe próbnej.',
          'Po wymianie: środek przekładni = koła prosto = kierownica prosto, potem geometria.',
        ],
      },
    ],
    links: [L.pojemnosci, L.gdzie, L.momenty],
    answers: [{ label: 'Geometria po wymianie', next: 'R7' }, { label: 'Kontrola po naprawie', next: 'R10' }],
    sources: [F_PLAY, F_SLACK, `${GM99}, s. 2-7–2-67`],
  },
  R7: {
    id: 'R7', kind: 'solution', level: 'warsztat',
    title: 'Geometria kół po naprawie — wartości z manuala',
    short: 'Kolejność caster → camber → toe. Wartości zależą od C/K i GVW — podaj je warsztatowi.',
    graphic: 'geometria',
    sections: [
      {
        heading: 'Wartości (manual 1999 t.1 s. 3-19)',
        bullets: [
          'C (bez C3500HD): caster 2,75–4,75° (pref. 3,75), camber 0–1° (pref. 0,5), toe całkowite 0,04–0,44° (pref. 0,24).',
          'K poniżej 8600 GVW: caster 2,0–4,0° (pref. 3,0), camber 0,15–1,15° (pref. 0,65), toe 0,04–0,44° (pref. 0,24).',
          'K 8600 GVW i więcej: caster 2,0–4,0° (pref. 3,0), camber 0–1,0° (pref. 0,5), toe 0,04–0,44° (pref. 0,24).',
          'Różnica stron (cross caster/camber) max 0,5° — większa ściąga auto.',
        ],
      },
      {
        heading: 'Warunki pomiaru',
        bullets: [
          'Zero luzów, ciśnienie wg tabliczki, wysokość nadwozia w normie, zbiornik/balast jak zwykle, równa podłoga.',
          'Regulacja camber/caster na wahaczu górnym może wymagać usunięcia „knockoutów” z uchwytów ramy i śrub mimośrodowych — warsztat ma to wiedzieć przed pomiarem.',
          'Po regulacji nakrętki wahacza górnego 190 N·m; zaciski tulei drążków wg procedury (19–25 N·m).',
          'Wydruk przed/po z wartościami — bez wydruku nie wiesz, co ustawiono.',
        ],
      },
    ],
    values: [
      { label: 'Toe całkowite (C i K)', value: '0,04–0,44°, pref. 0,24°', source: 'Manual GM 1999 t.1 s. 3-19' },
      { label: 'Cross caster/camber', value: 'max 0,5°', source: 'Manual GM 1999 t.1 s. 3-19' },
    ],
    links: [L.momenty, L.diagnoza],
    answers: [{ label: 'Kontrola po naprawie', next: 'R10' }, { label: 'Dalej ściąga — wróć do objawu', next: 'T2' }],
    sources: [`${GM99}, s. 3-19–3-30 (geometria)`, F_FIRST],
  },
  R8: {
    id: 'R8', kind: 'solution', level: 'warsztat',
    title: 'Remont całego przodu: kolejność prac',
    short: 'Jedna robota zamiast pięciu: części, pomiary przed demontażem, geometria na końcu.',
    sections: [
      {
        heading: 'Kolejność z forum i manuala',
        steps: [
          'Przed demontażem: długość zespołów drążków, zdjęcia mimośrodów wahaczy górnych, znaki pitmana, wysokość nadwozia.',
          'Idler i pitman wcześnie, póki nic nie zasłania; w 4WD licz się z opuszczeniem przekładni do pitmana.',
          'Wahacze dolne i sworznie dolne, potem półosie (4WD) przed łącznikami stabilizatora i drążkami — inaczej brak miejsca.',
          'Wahacze górne/sworznie górne po osadzeniu dolnych i półosi; wahacz dolny podeprzyj podnośnikiem przy łączeniu górnego sworznia.',
          'Drążki kierownicze na zmierzoną długość, stabilizator, amortyzatory, hamulce na końcu (czyste tarcze).',
          'Gumowe tuleje dokręć na wysokości jazdy; drążki skrętne ustaw na wysokość „Z”; smarowanie kalamitek; geometria; kontrola po 50–100 km.',
        ],
      },
      {
        heading: 'Czego nie wymieniać bez powodu',
        body: ['Relay rod (center link) i drążek stabilizatora wymienia się przy uszkodzeniu, nie „przy okazji” — forum zwraca uwagę, że to zwykle zbędny koszt. Tuleje regulacyjne drążków: nowe ułatwiają ustawienie długości przed geometrią, stare po oczyszczeniu też działają.'],
      },
    ],
    links: [L.gdzie, L.zamiennosc, L.hamulce],
    partIds: ['pitman', 'idler', 'tie-rod', 'laczniki-stab'],
    toolNames: ['Prasa do sworzni (ball joint press)', 'Ściągacz ramienia pitmana', 'Klucz dynamometryczny 40–300 N·m'],
    answers: [{ label: 'Geometria po remoncie', next: 'R7' }, { label: 'Kontrola po naprawie', next: 'R10' }],
    sources: [F_ORDER, F_FIRST, F_REBUILD, `${GM99}, s. 2-68–2-83, 3-31–3-86`],
  },
  R9: {
    id: 'R9', kind: 'solution', level: 'z narzędziami',
    title: 'Stabilizator, amortyzatory i damper skrętu',
    short: 'Stuk i kołysanie nadwozia: łączniki 18 N·m, mocowania 33 N·m. Damper nie leczy luzu.',
    sections: [
      {
        heading: 'Montaż i momenty',
        bullets: [
          'Łączniki stabilizatora: nakrętki 18 N·m; mocowanie drążka do ramy 33 N·m (manual s. 3-31). Części lewej/prawej strony trzymaj osobno.',
          'Amortyzatory: mocowania wg wariantu (C: śruby do wahacza 27 N·m, górna nakrętka 11 N·m; K: 90 N·m) — potwierdź w manualu dla swojego auta.',
          'Damper skrętu (jeśli fabrycznie jest): do ramy 40 N·m, do relay rod 62 N·m (s. 2-68). Przykładowe numery z forum: Rancho RS77401, Bilstein 33-174525.',
          'Damper zakładaj po usunięciu luzów — inaczej maskuje zużycie i utrudnia diagnozę.',
        ],
      },
    ],
    links: [L.momenty, L.gdzie],
    partIds: ['laczniki-stab', 'rs77401', 'bilstein-damper'],
    answers: [{ label: 'Kontrola po naprawie', next: 'R10' }, { label: 'Stuk został — sworznie/tuleje', next: 'C4' }],
    sources: [`${GM99}, s. 2-68, 3-31, 3-41 (stabilizator)`, F_REBUILD],
  },
  R10: {
    id: 'R10', kind: 'solution', level: 'każdy',
    title: 'Kontrola po naprawie i jazda próbna',
    short: 'Dry park jeszcze raz, środek kierownicy, wycieki, dokręcenie po krótkim przebiegu.',
    sections: [
      {
        heading: 'Checklista odbioru',
        steps: [
          'Test dry park: ruch kierownicy od razu rusza koła, bez klików i martwego zakresu.',
          'Jazda prosto: kierownica na środku, auto nie ściąga, wraca po skręcie, brak shimmy po nierównościach.',
          'Hamowanie z małej prędkości: bez ściągania i stuków.',
          'Pod autem: osłony sworzni/końcówek całe, zawleczki na miejscu, brak wycieków wspomagania, przewody hamulcowe i czujniki ABS nie naciągnięte.',
          'Po 50–100 km: kontrola dokręcenia kół i połączeń, które ruszałeś; geometria z wydrukiem w teczce auta.',
        ],
      },
    ],
    links: [L.diagnoza, L.hamulce, L.momenty],
    answers: [{ label: 'Wszystko OK — budowa układu', next: 'I1' }, { label: 'Luz został — od nowa dry park', next: 'A1' }],
    sources: [`${GM99}, s. 2-83 (kontrola geometrii po naprawie układu), 3-20`, F_ORDER],
  },
  I1: {
    id: 'I1', kind: 'info',
    title: 'Budowa układu: od kierownicy do koła',
    short: 'Wałek → rag joint → przekładnia → pitman → relay rod + idler → drążki → zwrotnice.',
    graphic: 'uklad',
    sections: [
      {
        heading: 'Droga ruchu',
        body: [
          'Kierownica obraca wałek kolumny; łącznik gumowy (rag joint) łączy wałek z przekładnią śrubową ze wspomaganiem. Ramię pitmana na wałku wyjściowym przekładni przesuwa drążek środkowy (relay rod / center link) w bok; drugi koniec trzyma ramię idlera na wsporniku ramy, żeby drążek poruszał się równolegle.',
          'Z relay rod wychodzą drążki kierownicze (wewnętrzna końcówka, tuleja regulacyjna, zewnętrzna końcówka) do ramion zwrotnic. Zwrotnica obraca się na sworzniach wahaczy górnego i dolnego. Toe ustawia się długością drążków, camber/caster położeniem wahacza górnego.',
        ],
      },
    ],
    links: [L.modele, L.silniki, L.skrzynie, L.kody],
    answers: [
      { label: 'Różnice 2WD / 4WD / C3500HD', next: 'I2' },
      { label: 'Dobór części po VIN/RPO/GVW', next: 'I3' },
      { label: 'Wracam do objawów', next: 'E0' },
    ],
    sources: [`${GM99}, s. 2-83 (opis układu), 3-31–3-35 (komponenty zawieszenia)`],
  },
  I2: {
    id: 'I2', kind: 'info',
    title: '2WD, 4WD i C3500HD — inne zawieszenie, inne części',
    short: 'C: sprężyny śrubowe. K: drążki skrętne i półosie. C3500HD: belka I-beam i drag link.',
    graphic: 'sworznie',
    sections: [
      {
        heading: 'Warianty',
        bullets: [
          'C1500/2500/3500 (2WD): sprężyny śrubowe, łożyska stożkowe regulowane, górny sworzeń nitowany, dolny wciskany/przykręcany wg wahacza.',
          'K1500/2500/3500 (4WD): drążki skrętne, półosie, piasty przykręcane, wysokość „Z” na śrubach drążków; pitman trudniejszy w dostępie.',
          'C3500HD: sztywna belka I-beam, resory, drag link zamiast relay rod, inne momenty (np. końcówka do zwrotnicy 88 N·m, tuleje 104 N·m — manual s. 2-68). Ten przewodnik dotyczy głównie C/K z wahaczami; HD diagnozuj z manualem.',
          'Liczba śrub koła (5/6/8) i GVW zmieniają sworznie i piasty — nie dobieraj po samym „1500”.',
        ],
      },
    ],
    links: [L.modele, L.naped, L.zamiennosc],
    answers: [
      { label: 'Dobór części po VIN/RPO/GVW', next: 'I3' },
      { label: 'Test dry park', next: 'A1' },
    ],
    sources: [`${GM99}, s. 2-68 (momenty C3500HD), 3-31–3-35`, F_REBUILD],
  },
  I3: {
    id: 'I3', kind: 'info',
    title: 'Dobór części: VIN, RPO, GVW, liczba śrub, typ wahacza',
    short: 'Te pięć danych rozstrzyga o sworzniach, pitmanie i końcówkach. Bez nich nie kupuj.',
    sections: [
      {
        heading: 'Checklista przed zakupem',
        bullets: [
          'VIN: napęd (C/K), seria (1500/2500/3500), rocznik — dekoder VIN na stronie.',
          'SPID/RPO: opcje zawieszenia i hamulców, przełożenie, GVW z tabliczki drzwi.',
          'Liczba śrub koła: 5/6/8 — zmienia górny sworzeń i piastę.',
          'Typ wahacza dolnego: tłoczony z kutymi końcami / przykręcany / kuty — zmienia dolny sworzeń (R3).',
          'Zdjęcia starych części z miarką dla sprzedawcy; numer OE z katalogu, gdy dostępny — zasada z przewodnika zamienności.',
        ],
      },
    ],
    links: [L.vin, L.rpo, L.zamiennosc, L.gdzie, L.schematy],
    answers: [
      { label: 'Warianty sworzni', next: 'R3' },
      { label: 'Gdzie kupić części', next: 'E0' },
    ],
    sources: [F_REBUILD, `${GM99}, s. 3-31 (warianty C/K/C3500HD)`],
  },
};
