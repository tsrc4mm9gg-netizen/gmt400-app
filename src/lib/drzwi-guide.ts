import type { GuideGraphic, GuideNode, GuidePart, GuideTool, GuideValue } from './guide-tree';

/**
 * Przewodnik Opadające drzwi GMT400 — drzewko decyzyjne.
 * Treść własnymi słowami. Procedury, szczeliny i momenty z manuala
 * GM 1999 C/K Truck tom 4, sekcja Doors (8-1001–8-1126):
 * regulacja 8-1072–8-1073, demontaż drzwi 8-1073–8-1078,
 * zawiasy spawane/przykręcane 8-1079–8-1086, ogranicznik 8-1086,
 * klamki 8-1087–8-1092, zamek 8-1092–8-1095, wkładka 8-1095–8-1096,
 * striker 8-1098–8-1099, smarowanie 8-1100, opis 8-1122.
 * Numery LMC z katalogu Door Components 1988–98 (strona 51),
 * tuleja GM 16632192 z parts.chevrolet.com, zestaw Dorman 38416
 * z katalogu sprzedawcy (Chevrolet/GMC 1988–2000).
 * Forum gmt400.com streszczone własnymi słowami, z linkami.
 * Bez wymyślonych ASIN i cen — linki do wyszukiwania Amazon.
 */

export const DRZWI_GRAPHICS: Record<string, GuideGraphic> = {
  zawias: {
    id: 'zawias',
    src: '/drzwi-illustrations/zawias-sworzen.svg',
    alt: 'Ilustracja techniczna zawiasu drzwi GMT400: pionowy sworzeń przechodzący przez górne i dolne ucho zawiasu, tuleje w uszach oraz sprężyna ogranicznika między zawiasami',
    plate: 'ZAWIAS — SWORZEŃ',
    view: 'Przekrój zawiasu',
    caption: 'Górny sworzeń wkłada się czubkiem do góry, dolny czubkiem w dół, każdy z nowym zabezpieczeniem; tuleje smaruje się olejem silnikowym (tom 4, s. 8-1075–8-1076). Sprężynę ogranicznika ściska narzędzie J 36604 przed wyjęciem sworzni (s. 8-1074).',
    legend: ['Sworzeń zawiasu', 'Tuleja (bushing)', 'Sprężyna ogranicznika', 'Ucho zawiasu spawane do słupka/drzwi'],
  },
  szczeliny: {
    id: 'szczeliny',
    src: '/drzwi-illustrations/drzwi-szczeliny.svg',
    alt: 'Ilustracja techniczna drzwi GMT400 z boku: zawiasy przy słupku przednim, klamka, szczelina dolna nad progiem i szczelina tylna przy słupku zamka, linia opadania tylnej krawędzi',
    plate: 'DRZWI — SZCZELINY',
    view: 'Widok z boku',
    caption: 'Szczeliny z manuala obowiązują przy zawiasach przykręcanych: dół 4,0–8,0 mm, tył 3,0–5,0 mm, błotnik 4,0–6,0 mm, dach 3,0–9,0 mm, lico w jednej płaszczyźnie do 1,0 mm (tom 4, s. 8-1073). Zawiasy fabryczne są spawane i nie mają regulacji (s. 8-1122).',
    legend: ['Zawiasy górny i dolny', 'Klamka zewnętrzna', 'Szczelina dolna 4,0–8,0 mm', 'Szczelina tylna 3,0–5,0 mm'],
  },
  zamek: {
    id: 'zamek',
    src: '/drzwi-illustrations/zamek-striker.svg',
    alt: 'Ilustracja techniczna zamka drzwi GMT400: mechanizm zatrzaskowy w krawędzi drzwi, trzpień zaczepu striker na słupku oraz cięgna klamki i blokady dochodzące do zamka',
    plate: 'ZAMEK — STRIKER',
    view: 'Zamek i zaczep',
    caption: 'Pozycja strikera nie jest regulowana — zaznacz podkładkę przed demontażem i wróć w to samo miejsce; przód 63 N·m, tył 28 N·m, klucz Torx T47 (tom 4, s. 8-1098–8-1099). Opadnięte drzwi niszczą striker i zamek, więc najpierw usuń luz zawiasów.',
    legend: ['Zamek (latch) w drzwiach', 'Striker na słupku', 'Cięgna klamki i blokady', 'Kierunek zamykania drzwi'],
  },
  klamka: {
    id: 'klamka',
    src: '/drzwi-illustrations/klamka-ciegna.svg',
    alt: 'Ilustracja techniczna wnętrza drzwi GMT400: klamka zewnętrzna z wkładką zamka, klamka wewnętrzna oraz dwa cięgna prowadzące do zamka w krawędzi drzwi',
    plate: 'KLAMKA — CIĘGNA',
    view: 'Wnętrze drzwi',
    caption: 'Klamka zewnętrzna trzyma się na śrubach 4 N·m, a wkładka siedzi w jej obudowie (tom 4, s. 8-1087–8-1088). W zamku przednim górne cięgno jest od klamki wewnętrznej, dolne od blokady; plastikowe zaczepy cięgien wymień po rozebraniu (s. 8-1093).',
    legend: ['Klamka zewnętrzna', 'Wkładka zamka', 'Klamka wewnętrzna', 'Zamek z cięgnami'],
  },
};

export const DRZWI_PARTS: GuidePart[] = [
  {
    id: 'zestaw-dorman-38416', name: 'Zestaw sworzeń + tuleje (1 sworzeń)', number: 'Dorman 38416',
    fitment: 'Chevrolet/GMC 1988–2000 wg katalogu sprzedawcy; zestaw to 1 sworzeń, 2 tuleje i klips — na jedne drzwi potrzeba 2 zestawy',
    note: 'Forum ostrzega, że tanie zamienniki bywają gorsze od oryginału/Cunninghama. Porównaj średnice tulei ze starymi przed montażem.',
    search: 'Dorman 38416 door hinge pin bushing kit',
  },
  {
    id: 'zestaw-lmc-31-2701', name: 'Zestaw sworzni zawiasów LMC', number: 'LMC 31-2701',
    fitment: 'Chevy/GMC 88–98 wg katalogu LMC; ilość w katalogu: 2 na auto (po jednym zestawie na stronę — potwierdź zawartość)',
    note: 'Numer z katalogu LMC Door Components, strona 51. Dla 1999–2000 potwierdź w katalogu przed zamówieniem.',
    search: 'LMC Truck 31-2701 door hinge pin kit',
  },
  {
    id: 'tuleja-gm-16632192', name: 'Tuleja zawiasu GM (sintered bronze)', number: 'GM 16632192',
    fitment: 'C1500 1988–1999 i pokrewne wg parts.chevrolet.com; śr. wewn. 9,76 mm, zewn. 18 mm, opakowanie 5 szt.',
    note: 'Forum: tuleje GM trzymają się najlepiej. Dwie wielkości tulei w zawiasie — większa od strony główki sworznia; zmierz starą.',
    search: 'GM 16632192 door hinge bushing',
  },
  {
    id: 'cunningham-sworznie', name: 'Sworznie Cunningham Machine (nierdzewne)', number: 'Cunningham Machine door pins',
    fitment: 'zestawy na 1, 2 albo 4 drzwi; większość z tulejami mosiężnymi i/lub klipsami wg opisu Summit Racing',
    note: 'Forum i raport polecają Cunningham jako lepszy od tanich zestawów. Brak numeru katalogowego w otwartym źródle — szukaj po nazwie i roczniku.',
    search: 'Cunningham Machine GMT400 door hinge pins bushings',
  },
  {
    id: 'rolka-cunningham', name: 'Rolka ogranicznika Cunningham Machine', number: 'Cunningham Machine door hinge roller',
    fitment: 'zestaw: 1 rolka, podkładka i śruba Grade 8; starą rolkę wycina się, nową przykręca wg opisu Summit Racing',
    note: 'Do drzwi, które nie trzymają pozycji otwarcia albo strzelają przy otwieraniu. Przy montażu zalecane narzędzie do sprężyny.',
    search: 'Cunningham Machine door hinge roller GMT400',
  },
  {
    id: 'sprezyna-lmc-31-3101', name: 'Sprężyna zawiasu/ogranicznika', number: 'LMC 31-3101',
    fitment: 'Chevy/GMC 88–98 wg LMC; 2 na auto (po jednej na przednie drzwi)',
    note: 'Pęknięta albo słaba sprężyna = drzwi nie trzymają pozycji i trzaskają. Zdejmuj tylko kompresorem J 36604 lub odpowiednikiem.',
    search: 'LMC 31-3101 door hinge spring GMT400',
  },
  {
    id: 'zawiasy-lmc', name: 'Zawiasy przykręcane kompletne LMC', number: 'LMC 39-6620 / 39-6621 / 39-6622 / 39-6623',
    fitment: '88–98: górny LH 39-6620, górny RH 39-6621, dolny LH 39-6622, dolny RH 39-6623; zestaw ze sprężyną, śrubami i instrukcją wg LMC',
    note: 'Ostateczność przy wyrobionych otworach: fabryczne zawiasy są spawane, wymiana wymaga wiercenia zgrzewów (tom 4, s. 8-1081–8-1083).',
    search: 'LMC Truck 39-6620 39-6622 door hinge assembly',
  },
  {
    id: 'striker-lmc', name: 'Striker (zaczep zamka na słupku)', number: 'LMC 29-7775',
    fitment: 'Chevy/GMC 88–98 wg LMC; 2 na auto. Zamiennie Dorman 38428 występuje w katalogu NAPA m.in. dla Tahoe 1995–2000 — gwint i długość potwierdź przed zakupem',
    note: 'Wyżłobiony striker grzechocze i utrudnia zamykanie. Pozycja nie jest regulowana: zaznacz podkładkę (tom 4, s. 8-1098).',
    search: 'LMC 29-7775 door striker GMT400',
  },
  {
    id: 'zamek-lmc', name: 'Zamek drzwi (latch) L/LH i R/RH', number: 'LMC 29-7712 / 29-7713',
    fitment: 'Chevy/GMC 88–98 wg LMC: LH 29-7712, RH 29-7713',
    note: 'Forum: zamki z tylnych drzwi Suburbana nie mają elementów do otwierania kluczykiem z zewnątrz — nie zastąpią wprost zamka przedniego.',
    search: 'LMC 29-7712 29-7713 door latch GMT400',
  },
  {
    id: 'klamka-zewn-lmc', name: 'Klamka zewnętrzna', number: 'LMC 39-6490 / 39-6491 / 39-6494 / 39-6495',
    fitment: '88–94 gładka: LH 39-6490, RH 39-6491; 95–98 teksturowana: LH 39-6494, RH 39-6495 wg LMC',
    note: 'Generacje klamek nie są zamienne wprost. Śruby klamki tylko 4 N·m (tom 4, s. 8-1088) — plastik pęka od przekręcania.',
    search: 'LMC Truck GMT400 outside door handle 39-6494',
  },
  {
    id: 'uszczelka-lmc', name: 'Uszczelka drzwi (weatherstrip)', number: 'LMC 38-8310',
    fitment: 'Chevy/GMC 88–98 LH/RH wg LMC; uwaga katalogu: nie pasuje na prawą stronę z opcjonalnymi trzecimi drzwiami — tam osobny numer 38-8311 (96–98)',
    note: 'Zgnieciona uszczelka daje grzechotanie i szum mimo dobrych zawiasów: to ona dociska drzwi do zamka (doświadczenie z forum).',
    search: 'LMC 38-8310 door weatherstrip GMT400',
  },
  {
    id: 'klipsy-ciegien', name: 'Klipsy i prowadnice cięgien zamka', number: 'LMC 31-1603 / 31-1355',
    fitment: 'klips metalowy 31-1603 i prowadnica cięgna 31-1355, Chevy/GMC 88–98 wg LMC',
    note: 'Manual każe wymieniać plastikowe zaczepy cięgien po rozebraniu zamka (tom 4, s. 8-1093). Kup zapas przed demontażem panelu.',
    search: 'LMC 31-1603 door lock rod clip GMT400',
  },
  {
    id: 'smar-gm', name: 'Smar do wkładek i mechanizmów drzwi', number: 'GM 12345120 / 1052349 / 1052196',
    fitment: '12345120 do wkładek zamka; Lubriplate Spray-Lube A 1052349 albo Auto-Lube A 1052196 do mechanizmów (tom 4, s. 8-1096, 8-1100)',
    note: 'Nie używaj WD-40 ani penetrantów do wkładek: wypłukują smar i odparowują (s. 8-1096). Sworznie i rolki: olej silnikowy 30.',
    search: 'GM 12345120 lock lubricant 1052349 Lubriplate',
  },
];

export const DRZWI_TOOLS: GuideTool[] = [
  { name: 'Kompresor sprężyny zawiasu (J 36604 / LMC 38-1309)', search: 'door hinge spring compressor GM J 36604', note: 'Manual wymaga J 36604: ostrza między zwoje, nakrętka ściska i trzyma sprężynę (tom 4, s. 8-1074). Bez niego sprężyna może wyskoczyć.' },
  { name: 'Narzędzie do sworzni zawiasów (LMC 31-2698)', search: 'LMC 31-2698 door hinge pin tool', note: 'Wygięty wybijak omija drzwi i nie niszczy lakieru; w zestawie narzędzie do zabezpieczeń sworzni wg katalogu LMC.' },
  { name: 'Torx T47 (J 29843-9)', search: 'Torx T47 bit socket', note: 'Do śrub strikera i regulacji drzwi (tom 4, s. 8-1072, 8-1098). Zwykły T45/T50 może obrobić gniazdo.' },
  { name: 'Podnośnik drzwi / żuraw z pasem', search: 'door jack lift automotive door holder', note: 'Forum: drzwi ważą ok. 40 kg; podparcie od góry pasem/żurawiem albo podnośnik z miękką podkładką, nie sam lewarek pod krawędź.' },
  { name: 'Klucz dynamometryczny 4–63 N·m', search: 'torque wrench 5-80 Nm', note: 'Zakres od 4 N·m (klamka) przez 35 N·m (zawias przykręcany) do 63 N·m (striker przedni) wg tom 4.' },
  { name: 'Narzędzie do paneli (odpowiednik J 38778)', search: 'trim panel remover tool set', note: 'Do retainerów panelu drzwi i uszczelki dolnej (tom 4, s. 8-1115). Kup zapas klipsów panelu przed zdjęciem.' },
  { name: 'Nitownica (odpowiednik J 34940) + wiertło 5 mm', search: 'rivet gun automotive 5mm rivets', note: 'Klamka wewnętrzna jest nitowana: łeb nita rozwiercasz wiertłem 5 mm, nowy nit zakładasz nitownicą (tom 4, s. 8-1090).' },
  { name: 'Frez do zgrzewów 13 mm + punktak', search: 'spot weld cutter 13mm drill bit', note: 'Tylko przy wymianie zawiasów spawanych: pilot 3,0 mm, potem 13,0 mm wyłącznie przez podstawę zawiasu (tom 4, s. 8-1081).' },
];

export const DRZWI_VALUES: GuideValue[] = [
  { label: 'Zawias przykręcany: śruby/nakrętki', value: '35 N·m (26 lb·ft)', source: 'GM 1999 tom 4, s. 8-1001, 8-1073, 8-1083' },
  { label: 'Striker drzwi przednich', value: '63 N·m (46 lb·ft), Torx T47; pozycja nieregulowana, zaznacz podkładkę', source: 'GM 1999 tom 4, s. 8-1098–8-1099' },
  { label: 'Striker drzwi tylnych', value: '28 N·m (21 lb·ft), Torx T47', source: 'GM 1999 tom 4, s. 8-1099' },
  { label: 'Tabela momentów: striker / mini-wedge', value: '28 N·m / 63 N·m — stosuj moment z procedury dla danej pozycji drzwi', source: 'GM 1999 tom 4, s. 8-1001' },
  { label: 'Ogranicznik (check strap): śruby', value: '10 N·m (89 lb·in)', source: 'GM 1999 tom 4, s. 8-1001, 8-1086' },
  { label: 'Zamek i siłownik centralnego: śruby', value: '9 N·m (80 lb·in)', source: 'GM 1999 tom 4, s. 8-1001' },
  { label: 'Klamka zewnętrzna: śruby', value: '4 N·m (35 lb·in) — nie przekręcać plastiku', source: 'GM 1999 tom 4, s. 8-1001, 8-1088' },
  { label: 'Zatrzaski access door (górny/dolny)', value: '24 N·m (18 lb·ft)', source: 'GM 1999 tom 4, s. 8-1097–8-1098' },
  { label: 'Szczelina drzwi–próg', value: '4,0–8,0 mm (0,16–0,31 in)', source: 'GM 1999 tom 4, s. 8-1073' },
  { label: 'Szczelina drzwi–dach / drzwi–słupek tylny', value: '3,0–9,0 mm / 3,0–5,0 mm', source: 'GM 1999 tom 4, s. 8-1073' },
  { label: 'Szczelina drzwi–błotnik; lico paneli', value: '4,0–6,0 mm; powierzchnie w jednej płaszczyźnie do 1,0 mm', source: 'GM 1999 tom 4, s. 8-1073' },
  { label: 'Wiercenie zgrzewów zawiasu', value: 'pilot 3,0 mm, potem 13,0 mm tylko przez podstawę zawiasu; otwory mocujące 13,0 mm w 3 krokach', source: 'GM 1999 tom 4, s. 8-1081–8-1082' },
  { label: 'Smarowanie sworzni i rolek', value: 'olej silnikowy 30 w normalnych interwałach; NIE smaruj styku rolki z ramieniem ogranicznika', source: 'GM 1999 tom 4, s. 8-1100' },
  { label: 'Wkładka zamka: smary wg kolejności', value: 'GM 12345120, potem olej 5W-30, potem silikon GM 1052276; bez WD-40/penetrantów', source: 'GM 1999 tom 4, s. 8-1096' },
  { label: 'Klamka wewnętrzna: nit', value: 'rozwierć łeb wiertłem 5 mm, nowy nit nitownicą J 34940 lub odpowiednikiem', source: 'GM 1999 tom 4, s. 8-1090' },
];

const GM4 = 'Manual serwisowy GM 1999 C/K Truck, tom 4, sekcja Doors';
const LMC = 'Katalog LMC Truck, Door Components 1988–98, strona 51: https://media.lmctruck.com/pdf/CD/0051.pdf';
const FORUM_PINS = 'Forum gmt400.com, „Door Handle and Door Pin Replacement” (opinie i kolejność prac właścicieli): https://www.gmt400.com/threads/door-handle-and-door-pin-replacement.123/';
const FORUM_HINGE = 'Forum gmt400.com, „Hinge Assembly Replacement” (wyrobione otwory, zawiasy LMC): https://www.gmt400.com/threads/hinge-assembly-replacement.30507/';
const FORUM_RATTLE = 'Forum gmt400.com, „doors rattle when hitting bumps” (luz, striker, uszczelki, jakość zestawów): https://www.gmt400.com/threads/doors-rattle-when-hitting-bumps-in-road.33346/';
const GM_BUSHING = 'GM Genuine Parts, tuleja 16632192 (wymiary i zastosowania): https://parts.chevrolet.com/product/gm-genuine-parts-side-door-hinge-bushing-16632192';
const L = {
  wnetrze: { href: '/poradniki/wnetrze', label: 'Przewodnik: wnętrze i panele drzwi' },
  zamiennosc: { href: '/poradniki/zamiennosc', label: 'Przewodnik: zamienność części' },
  gdzie: { href: '/poradniki/gdzie-kupic', label: 'Przewodnik: gdzie kupić części' },
  diagnoza: { href: '/diagnoza', label: 'Diagnoza objawów' },
  usterki: { href: '/usterki', label: 'Baza usterek' },
  momenty: { href: '/momenty-dokrecania', label: 'Momenty dokręcania' },
  modele: { href: '/modele', label: 'Modele GMT400' },
};

export const DRZWI_START = 'E0';

export const DRZWI_NODES: Record<string, GuideNode> = {
  E0: {
    id: 'E0', kind: 'start',
    title: 'Opadające drzwi — co się dzieje?',
    short: 'Sworznie, tuleje, rolka, sprężyna, zamek, striker i zawiasy spawane.',
    graphic: 'szczeliny',
    sections: [
      {
        heading: 'Najpierw luz, potem reszta',
        body: [
          'Drzwi GMT400 wiszą na dwóch zawiasach spawanych do słupka i do drzwi — fabrycznie nie ma regulacji (tom 4, s. 8-1122). Opadanie bierze się zwykle ze zużycia sworzni i tulei, a dopiero potem niszczy striker, zamek i uszczelkę. Dlatego kolejność jest stała: test luzu, sworznie/tuleje, rolka i sprężyna, na końcu zamek i striker.',
          'Drzwi są ciężkie (forum: ok. 40 kg) i mają sprężynę ogranicznika pod napięciem. Podparcie i kompresor sprężyny J 36604 to nie dodatki, tylko warunek bezpiecznej pracy.',
        ],
        bullets: [
          'Trzaskanie przy zamykaniu i „wjeżdżanie” drzwi na striker = zwykle luz zawiasów.',
          'Grzechotanie na nierównościach przy braku luzu = striker, zamek albo zgnieciona uszczelka.',
          'Drzwi nie trzymają pozycji otwarcia = rolka, sprężyna albo ogranicznik, nie sworznie.',
        ],
      },
    ],
    links: [L.wnetrze, L.diagnoza, L.gdzie, L.zamiennosc],
    answers: [
      { label: 'Drzwi opadają, trzeba trzaskać', next: 'A1' },
      { label: 'Drzwi grzechoczą na nierównościach', next: 'A2' },
      { label: 'Drzwi nie trzymają pozycji / strzelają', next: 'A3' },
      { label: 'Klamka, zamek albo kluczyk nie działa', next: 'A4' },
      { label: 'Szczeliny, wiatr, woda, uszczelka', next: 'A5' },
      { label: 'Tylne drzwi, access door, konserwacja', next: 'A6' },
    ],
    sources: [`${GM4}, s. 8-1122 (zawiasy spawane, brak regulacji)`, FORUM_RATTLE],
  },
  A1: {
    id: 'A1', kind: 'question',
    title: 'Drzwi opadają — luz zawiasów czy wyrobione otwory?',
    short: 'Test podnoszenia, ocena tulei i otworów, zawias spawany czy przykręcany.',
    graphic: 'zawias',
    sections: [
      {
        heading: 'Dlaczego drzwi opadają',
        body: [
          'Tuleje zawiasów są elementem zużywalnym: gdy znikną, sworzeń pracuje bezpośrednio w blasze ucha zawiasu i wyrabia otwór w owal. Forum podkreśla też otwór bez tulei, w którym siedzi cienki koniec sworznia — on też się wyrabia i wtedy same nowe sworznie nie wystarczą.',
          'Jazda z luzem dokłada szkody: zamek uderza w striker, wyżłabia go i rozbija mechanizm, a krawędź drzwi ociera o próg i słupek. Im wcześniej wymienisz tuleje, tym mniejsza szansa na wymianę całych zawiasów.',
        ],
      },
    ],
    links: [L.usterki, L.gdzie],
    answers: [
      { label: 'Zrób test luzu drzwi', next: 'T1' },
      { label: 'Sworznie już wymienione, dalej opadają', next: 'T2' },
      { label: 'Czy moje zawiasy są spawane czy przykręcane?', next: 'T3' },
    ],
    sources: [FORUM_RATTLE, FORUM_HINGE, `${GM4}, s. 8-1122`],
  },
  A2: {
    id: 'A2', kind: 'question',
    title: 'Drzwi grzechoczą — zawias, striker, zamek czy uszczelka?',
    short: 'Rozróżnij luz pionowy od luzu na zamku i braku docisku uszczelki.',
    graphic: 'zamek',
    sections: [
      {
        heading: 'Trzy różne grzechoty',
        body: [
          'Grzechotanie na wybojach ma trzy typowe źródła i każde leczy się inaczej: luz sworzni/tulei (drzwi ruszają się w pionie), wyrobiony striker lub zamek (drzwi ruszają się na zaczepie) oraz zgnieciona uszczelka, która przestała dociskać drzwi na zewnątrz i zostawiła luz na zamku mimo sprawnych zawiasów.',
          'Taśma izolacyjna na strikerze pojawia się na forum jako doraźny test i prowizorka — nie traktuj jej jako naprawy: strzępy taśmy trafiają do zamka. Jeśli po owinięciu jest ciszej, winny jest luz striker–zamek albo uszczelka.',
        ],
      },
    ],
    links: [L.wnetrze, L.diagnoza],
    answers: [
      { label: 'Rozróżnij źródło grzechotania', next: 'T4' },
      { label: 'Drzwi też opadają przy zamykaniu', next: 'T1' },
    ],
    sources: [FORUM_RATTLE],
  },
  A3: {
    id: 'A3', kind: 'question',
    title: 'Drzwi nie trzymają pozycji — rolka, sprężyna, ogranicznik',
    short: 'Pozycje otwarcia trzyma rolka ze sprężyną, zakres ruchu ogranicznik.',
    graphic: 'zawias',
    sections: [
      {
        heading: 'Kto trzyma drzwi otwarte',
        body: [
          'W przednich drzwiach pozycje otwarcia daje rolka ogranicznika dociskana sprężyną zawiasu: rolka przeskakuje po ramieniu i „klika” w pozycjach. Zatarte albo wyrobione rolki i pęknięta sprężyna kończą się drzwiami, które same się zamykają, strzelają albo nie trzymają na wietrze.',
          'Osobny element to ogranicznik (check strap) przykręcany do słupka i drzwi — on ogranicza maksymalny kąt otwarcia. Jego śruby dokręca się tylko 10 N·m (tom 4, s. 8-1086).',
        ],
        bullets: [
          'Uwaga bezpieczeństwa: sprężyna jest pod napięciem. Zdejmuj ją kompresorem J 36604, nie śrubokrętem (s. 8-1074).',
          'Nie smaruj styku rolki z ramieniem ogranicznika — rolka ma się toczyć, nie ślizgać (s. 8-1100).',
        ],
      },
    ],
    links: [L.momenty, L.gdzie],
    answers: [
      { label: 'Sprawdź rolkę, sprężynę i ogranicznik', next: 'T5' },
    ],
    sources: [`${GM4}, s. 8-1074, 8-1086, 8-1100`],
  },
  A4: {
    id: 'A4', kind: 'question',
    title: 'Klamka, zamek, kluczyk — mechanika czy elektryka?',
    short: 'Klamki i cięgna, zamek ze strikerem, wkładka i siłownik centralnego.',
    graphic: 'klamka',
    sections: [
      {
        heading: 'Najpierw mechanika, potem prąd',
        body: [
          'Klamka zewnętrzna, klamka wewnętrzna, blokada i wkładka działają przez cięgna na jeden zamek w krawędzi drzwi. Siłownik centralnego zamka tylko porusza blokadą — jeśli drzwi nie otwierają się klamką, winna jest mechanika, nie elektryka.',
          'Zanim rozbierzesz panel, sprawdź opadanie drzwi: zamek, który nie trafia w striker, zachowuje się jak uszkodzony, choć jest sprawny. Panel drzwi i folię wodną opisuje przewodnik Wnętrze — tu ich nie dublujemy.',
        ],
      },
    ],
    links: [L.wnetrze, L.zamiennosc],
    answers: [
      { label: 'Klamka luźna, pęknięta albo bez oporu', next: 'T6' },
      { label: 'Zamek nie trzyma / nie puszcza / centralny śpi', next: 'T7' },
      { label: 'Kluczyk ciężko chodzi albo zamarza', next: 'R10' },
    ],
    sources: [`${GM4}, s. 8-1087–8-1096`],
  },
  A5: {
    id: 'A5', kind: 'question',
    title: 'Szczeliny i uszczelnienie — regulacja tylko na zawiasach przykręcanych',
    short: 'Szczeliny z manuala, lico paneli, uszczelka i folia wodna.',
    graphic: 'szczeliny',
    sections: [
      {
        heading: 'Czego nie regulować na siłę',
        body: [
          'Fabryczne zawiasy spawane nie mają regulacji, a pozycja strikera też nie jest regulowana (tom 4, s. 8-1098, 8-1122). Podginanie zawiasów lewarkiem pod drzwiami forum odrzuca wprost: to nie naprawia zużycia, tylko maskuje je kosztem geometrii.',
          'Prawdziwa regulacja szczelin istnieje dopiero po montażu zawiasów przykręcanych serwisowych. Szum wiatru i woda przy sprawnej geometrii to zwykle uszczelka, listwy zgarniające albo folia wodna pod panelem.',
        ],
      },
    ],
    links: [L.wnetrze, L.momenty],
    answers: [
      { label: 'Zmierz szczeliny i oceń geometrię', next: 'T8' },
      { label: 'Wiatr, woda, zgnieciona uszczelka', next: 'T9' },
    ],
    sources: [`${GM4}, s. 8-1072–8-1073, 8-1098, 8-1122`, FORUM_HINGE],
  },
  A6: {
    id: 'A6', kind: 'question',
    title: 'Tylne drzwi, access door i konserwacja',
    short: 'Crew Cab/Suburban/Tahoe, trzecie drzwi extended cab, smarowanie.',
    graphic: 'szczeliny',
    sections: [
      {
        heading: 'Te same zasady, inne detale',
        body: [
          'Tylne drzwi Crew Caba, Suburbana i 4-drzwiowego Tahoe/Yukona mają te same sworznie i tuleje, ale striker dokręca się 28 N·m, a nie 63 N·m jak z przodu (tom 4, s. 8-1099). Wiązka tylnych drzwi rozłącza się w słupku zamka po zdjęciu jego panelu (s. 8-1077).',
          'Access door (trzecie drzwi extended cab) ma zatrzaski górny i dolny po 24 N·m oraz własne zawiasy; przy zawiasach przykręcanych manual każe zachować 2 mm luzu między stroną drzwi a śrubami strony nadwozia (s. 8-1080).',
        ],
      },
    ],
    links: [L.modele, L.wnetrze],
    answers: [
      { label: 'Sprawdź tylne / access door krok po kroku', next: 'T10' },
      { label: 'Plan konserwacji wszystkich drzwi', next: 'R12' },
    ],
    sources: [`${GM4}, s. 8-1077–8-1080, 8-1097–8-1099`],
  },
  T1: {
    id: 'T1', kind: 'check',
    title: 'Test luzu: podnieś drzwi za tylną krawędź',
    short: 'Otwórz drzwi, unieś tylny dół i obserwuj zawiasy, nie zamek.',
    graphic: 'szczeliny',
    sections: [
      {
        heading: 'Wykonanie testu',
        steps: [
          'Otwórz drzwi na ok. 30–45 stopni, na równym podłożu, z zaciągniętym hamulcem postojowym.',
          'Chwyć drzwi za tylną krawędź na dole i unieś je mocno w górę, potem opuść. Druga osoba patrzy na górny i dolny zawias.',
          'Ruch sworznia w uchu zawiasu albo „klikanie” na zawiasie = zużyte tuleje/sworznie. Brak ruchu na zawiasie przy opadaniu przy zamykaniu = sprawdź striker, zamek i uszczelkę.',
          'Porównaj szczeliny: dół nad progiem, tył przy słupku, lico względem błotnika i tylnego panelu. Rosnąca szczelina u góry z tyłu i ocieranie u dołu potwierdzają opadanie.',
          'Obejrzyj striker: wyżłobienie, spłaszczenie i ślady uderzeń zamka mówią, jak długo drzwi jeździły z luzem.',
        ],
      },
      {
        heading: 'Interpretacja',
        bullets: [
          'Wyraźny luz na zawiasie → zestaw sworzni i tulei, zanim otwory wyrobią się w owal.',
          'Luz minimalny, drzwi „wjeżdżają” na striker → tuleje są na granicy; wymiana nadal tańsza niż zawiasy.',
          'Brak luzu, a drzwi trzeba trzaskać → idź do testu zamka/strikera i uszczelki, nie wymieniaj sworzni w ciemno.',
        ],
      },
    ],
    links: [L.usterki],
    answers: [
      { label: 'Jest luz na zawiasach', next: 'R1' },
      { label: 'Luzu brak, problem przy zamykaniu', next: 'T4' },
      { label: 'Luz jest, ale otwory wyglądają na owalne', next: 'T2' },
    ],
    sources: [FORUM_RATTLE, `${GM4}, s. 8-1073 (szczeliny)`],
  },
  T2: {
    id: 'T2', kind: 'check',
    title: 'Ocena otworów: tuleja, otwór bez tulei, owal',
    short: 'Po zdjęciu drzwi zmierz otwory — od nich zależy zakres naprawy.',
    graphic: 'zawias',
    sections: [
      {
        heading: 'Co obejrzeć po demontażu',
        steps: [
          'Zabezpiecz lakier taśmą na drzwiach i słupku, podeprzyj drzwi i zdejmij sprężynę kompresorem J 36604 (tom 4, s. 8-1073–8-1074).',
          'Wyjmij zabezpieczenia i sworznie: dolny najpierw, w jego miejsce włóż tymczasowo śrubę, potem górny (s. 8-1075). Wiązkę przednich drzwi rozłącz pod deską i wypchnij gumowy przepust ze słupka (s. 8-1074).',
          'Wybij stare tuleje i obejrzyj każde ucho: otwór ma być okrągły, tuleja ma wchodzić na lekki wcisk. Owal, pęknięcie tulei na kawałki i ślad pracy sworznia w blasze = otwór wyrobiony.',
          'Sprawdź też otwór bez tulei, w którym siedzi cienki koniec sworznia (góra górnego zawiasu, dół dolnego) — forum: jego wyrobienie daje luz mimo nowych tulei.',
          'Zmierz średnice: tuleja GM 16632192 ma 9,76 mm wewnątrz i 18 mm na zewnątrz; w zawiasie są dwie wielkości tulei, większa od strony główki sworznia.',
        ],
      },
      {
        heading: 'Decyzja',
        bullets: [
          'Otwory okrągłe → standardowy zestaw sworzni i tulei wystarczy.',
          'Otwór lekko powiększony, ale okrągły → tuleja nadwymiarowa (oversize) dobrana pomiarem, nie „na oko”.',
          'Owal, pęknięte ucho, luz na otworze bez tulei → naprawa otworu albo całe zawiasy przykręcane; sam zestaw nie pomoże.',
        ],
      },
    ],
    partIds: ['tuleja-gm-16632192'],
    toolNames: ['Kompresor sprężyny zawiasu (J 36604 / LMC 38-1309)', 'Podnośnik drzwi / żuraw z pasem'],
    links: [L.gdzie],
    answers: [
      { label: 'Otwory okrągłe — standardowy zestaw', next: 'R1' },
      { label: 'Otwór powiększony / owalny', next: 'R2' },
      { label: 'Ucho pęknięte albo luz nie do usunięcia', next: 'R3' },
    ],
    sources: [`${GM4}, s. 8-1073–8-1076`, FORUM_RATTLE, GM_BUSHING],
  },
  T3: {
    id: 'T3', kind: 'check',
    title: 'Zawias spawany czy przykręcany? Rozpoznanie',
    short: 'Zgrzewy punktowe = fabryka; śruby i płytki = zawias serwisowy.',
    graphic: 'zawias',
    sections: [
      {
        heading: 'Jak rozpoznać',
        bullets: [
          'Fabryka: podstawa zawiasu jest zgrzana punktowo do słupka i drzwi, bez śrub; regulacji nie ma (tom 4, s. 8-1122).',
          'Serwis: zawias trzymają śruby z nakrętkami i płytką wzmacniającą od drugiej strony blachy; taki zawias da się regulować w trzech kierunkach (s. 8-1072–8-1073).',
          'Ślady szlifowania, inny kolor lakieru na zawiasie i śruby z podkładkami zwykle oznaczają wcześniejszą wymianę — sprawdź moment 35 N·m i stan otworów.',
          'Access door i tylne drzwi rozpoznajesz tak samo; różnią się momenty strikera i zatrzasków, nie zasada działania.',
        ],
      },
    ],
    links: [L.zamiennosc, L.momenty],
    answers: [
      { label: 'Spawany i ma luz — najpierw sworznie/tuleje', next: 'R1' },
      { label: 'Przykręcany, szczeliny złe — regulacja', next: 'R11' },
      { label: 'Spawany, otwory wyrobione — wymiana zawiasów', next: 'R3' },
    ],
    sources: [`${GM4}, s. 8-1072–8-1073, 8-1122`],
  },
  T4: {
    id: 'T4', kind: 'check',
    title: 'Grzechotanie: test zamka, strikera i uszczelki',
    short: 'Zamknięte drzwi poruszaj w pionie i w poprzek; obejrzyj striker.',
    graphic: 'zamek',
    sections: [
      {
        heading: 'Testy przy zamkniętych drzwiach',
        steps: [
          'Zamknij drzwi normalnie, bez trzaskania. Pociągnij i popchnij tylną krawędź w poprzek auta: wyczuwalny luz i stuk na wysokości zamka = striker/zamek/uszczelka.',
          'Unieś zamknięte drzwi za krawędź: ruch w pionie przy nieruchomym zamku wraca do zawiasów (test T1).',
          'Otwórz drzwi i obejrzyj striker: rowek, spłaszczenie, polerowane ślady i luźna podkładka. Sprawdź dokręcenie Torxem T47 — przód 63 N·m, tył 28 N·m, bez zmiany pozycji.',
          'Włóż pasek papieru między uszczelkę a słupek w kilku miejscach i zamknij drzwi: papier ma stawiać opór przy wyciąganiu. Brak oporu = zgnieciona lub porwana uszczelka.',
          'Sprawdź zamek śrubokrętem przy otwartych drzwiach: zatrzask ma zaskakiwać w dwóch stopniach i puszczać klamką; luźny, wyrobiony mechanizm wymień, nie reguluj strikerem.',
        ],
      },
    ],
    toolNames: ['Torx T47 (J 29843-9)'],
    links: [L.wnetrze],
    answers: [
      { label: 'Striker wyżłobiony albo zamek luźny', next: 'R4' },
      { label: 'Uszczelka zgnieciona, papier bez oporu', next: 'R5' },
      { label: 'Luz w pionie — wracam do zawiasów', next: 'T1' },
    ],
    sources: [FORUM_RATTLE, `${GM4}, s. 8-1098–8-1099`],
  },
  T5: {
    id: 'T5', kind: 'check',
    title: 'Rolka, sprężyna i ogranicznik — co padło?',
    short: 'Klik pozycji, stan rolki i sprężyny, śruby ogranicznika 10 N·m.',
    graphic: 'zawias',
    sections: [
      {
        heading: 'Objawy i oględziny',
        bullets: [
          'Brak „klika” pozycji i drzwi zamykające się same: rolka zatarta/wyrobiona albo sprężyna pęknięta/słaba.',
          'Strzelanie przy otwieraniu i ślady na ramieniu ogranicznika: rolka nie toczy się, tylko ślizga — często po smarowaniu styku, którego manual zabrania (s. 8-1100).',
          'Drzwi otwierają się za daleko i uderzają błotnik: ogranicznik (check strap) urwany albo jego śruby luźne; moment tylko 10 N·m (s. 8-1086).',
          'Oględziny rób przy drzwiach podpartych i sprężynie ściśniętej kompresorem J 36604 — sprężyna zdjęta śrubokrętem potrafi wyskoczyć z siłą.',
        ],
      },
      {
        heading: 'Kolejność prac',
        steps: [
          'Otwórz drzwi do pozycji, w której masz dostęp do sprężyny, podeprzyj je i ściśnij sprężynę kompresorem (s. 8-1074).',
          'Zdejmij sprężynę, oceń rolkę: ma obracać się swobodnie, bez płaskich miejsc i luzu na sworzniu rolki.',
          'Ogranicznik wymienia się bez zdejmowania drzwi: pełne otwarcie, śruby od strony nadwozia i drzwi, wysunięcie paska z wnętrza drzwi (s. 8-1086).',
        ],
      },
    ],
    toolNames: ['Kompresor sprężyny zawiasu (J 36604 / LMC 38-1309)'],
    answers: [
      { label: 'Rolka albo sprężyna do wymiany', next: 'R6' },
      { label: 'Ogranicznik urwany / luźny', next: 'R7' },
    ],
    sources: [`${GM4}, s. 8-1074, 8-1086, 8-1100`],
  },
  T6: {
    id: 'T6', kind: 'check',
    title: 'Klamka zewnętrzna i wewnętrzna — diagnoza',
    short: 'Pęknięcie, luz cięgna, klips, nit klamki wewnętrznej.',
    graphic: 'klamka',
    sections: [
      {
        heading: 'Klamka zewnętrzna',
        bullets: [
          'Klamka chodzi lekko bez oporu: cięgno spadło z klipsa albo klips pękł. Klamka pęknięta przy wkładce: wymiana klamki, generacja 88–94 gładka / 95–98 teksturowana wg LMC.',
          'Dostęp: panel drzwi, folia wodna, panel modułu; cięgna klamki i wkładki odpinaj z klipsów, śruby klamki tylko 4 N·m (tom 4, s. 8-1087–8-1088).',
          'Wkładka zostaje z obudową klamki: przy wymianie klamki przełóż wkładkę, żeby zachować jeden kluczyk; nowy cylinder smaruj GM 12345120 (s. 8-1088).',
        ],
      },
      {
        heading: 'Klamka wewnętrzna',
        bullets: [
          'Klamka wewnętrzna jest nitowana do blachy: rozwierć łeb nita wiertłem 5 mm, przesuń zespół do przodu i odepnij cięgna klamki i blokady (s. 8-1090).',
          'Montaż odwrotnie: cięgna, wsunięcie w szczelinę, przesunięcie do tyłu i nowy nit nitownicą J 34940 lub odpowiednikiem.',
          'Luźna klamka przy sprawnym nicie to zwykle wyrobione cięgno/klips przy zamku, nie sama klamka.',
        ],
      },
    ],
    links: [L.wnetrze],
    answers: [
      { label: 'Klamka zewnętrzna do wymiany', next: 'R8' },
      { label: 'Cięgno, klips albo klamka wewnętrzna', next: 'R9' },
    ],
    sources: [`${GM4}, s. 8-1087–8-1092`, LMC],
  },
  T7: {
    id: 'T7', kind: 'check',
    title: 'Zamek, striker i siłownik centralnego — diagnoza',
    short: 'Dwa stopnie zatrzasku, cięgna góra/dół, siłownik 9 N·m.',
    graphic: 'zamek',
    sections: [
      {
        heading: 'Test mechaniki zamka',
        steps: [
          'Przy otwartych drzwiach zamknij zatrzask zamka śrubokrętem: ma zaskoczyć w pierwszym i drugim stopniu. Otwórz klamką zewnętrzną i wewnętrzną — obie mają zwalniać bez szarpania.',
          'Jeśli zatrzask nie trzyma albo ma duży luz boczny, zamek jest wyrobiony; striker wymień razem z nim, gdy ma rowek.',
          'Cięgna w zamku przednim: górne od klamki wewnętrznej, dolne od blokady (s. 8-1093). Zamiana miejscami daje objawy „zamek zepsuty” przy sprawnym zamku.',
          'Plastikowe zaczepy cięgien wymień po każdym rozebraniu (s. 8-1093) — stary klips pęka zwykle tydzień po montażu panelu.',
        ],
      },
      {
        heading: 'Siłownik centralnego zamka',
        bullets: [
          'Siłownik wymienia się po zdjęciu panelu i folii, po odłączeniu minusa akumulatora; śruby zamka i siłownika 9 N·m (s. 8-1001, 8-1087).',
          'Jeśli blokada chodzi ręcznie, a z przycisku nie, sprawdź zasilanie i masę na złączu siłownika, zanim kupisz nowy.',
          'Tylne drzwi: w Utility zamek ma dodatkowo blokadę dziecięcą przekładaną na nowy zamek (s. 8-1094–8-1095).',
        ],
      },
    ],
    links: [L.wnetrze, L.diagnoza],
    answers: [
      { label: 'Zamek / striker wyrobione', next: 'R4' },
      { label: 'Cięgno albo klips spadł', next: 'R9' },
      { label: 'Kluczyk nie obraca wkładki', next: 'R10' },
    ],
    sources: [`${GM4}, s. 8-1087, 8-1092–8-1095`],
  },
  T8: {
    id: 'T8', kind: 'check',
    title: 'Pomiar szczelin i geometrii drzwi',
    short: 'Szczeliny z manuala, lico do 1 mm, bez podginania zawiasów.',
    graphic: 'szczeliny',
    sections: [
      {
        heading: 'Pomiary',
        steps: [
          'Mierz na równym podłożu, drzwi zamknięte na drugi stopień zamka, bez dociskania ręką.',
          'Szczelina dolna drzwi–próg: 4,0–8,0 mm. Tylna drzwi–słupek: 3,0–5,0 mm. Przednia drzwi–błotnik: 4,0–6,0 mm. Górna drzwi–dach: 3,0–9,0 mm (tom 4, s. 8-1073).',
          'Lico drzwi względem błotnika i tylnego panelu: różnica do 1,0 mm. Większy uskok przy dobrych szczelinach to zwykle wcześniejsza naprawa blacharska, nie zawias.',
          'Porównaj lewą i prawą stronę: asymetria szczelin przy braku luzu zawiasów wskazuje na historię powypadkową albo zawiasy przykręcane ustawione byle jak.',
        ],
      },
      {
        heading: 'Wnioski',
        bullets: [
          'Zawiasy spawane + złe szczeliny + luz = najpierw sworznie/tuleje, pomiar powtórz po naprawie.',
          'Zawiasy przykręcane + złe szczeliny bez luzu = regulacja wg procedury manuala, striker na końcu.',
          'Nie podginaj zawiasów lewarkiem i nie przesuwaj strikera „żeby się zamykało” — pozycja strikera nie jest regulowana (s. 8-1098).',
        ],
      },
    ],
    links: [L.momenty],
    answers: [
      { label: 'Zawiasy przykręcane — reguluję', next: 'R11' },
      { label: 'Jest luz zawiasów — najpierw naprawa', next: 'T1' },
      { label: 'Szczeliny dobre, szumi / leje się', next: 'T9' },
    ],
    sources: [`${GM4}, s. 8-1072–8-1073, 8-1098`],
  },
  T9: {
    id: 'T9', kind: 'check',
    title: 'Uszczelka, listwy i folia wodna',
    short: 'Docisk uszczelki, odpływy drzwi, folia pod panelem.',
    graphic: 'szczeliny',
    sections: [
      {
        heading: 'Kontrola uszczelnienia',
        bullets: [
          'Uszczelka otworu drzwi siedzi na kołnierzu blachy i zaczyna się od uformowanego narożnika u góry z tyłu; porwana lub zgnieciona traci docisk i daje grzechot oraz szum (tom 4, s. 8-1117–8-1118).',
          'Uszczelka dolna pomocnicza trzyma się retainerami i zdejmuje narzędziem J 38778 (s. 8-1115). Listwa zgarniająca zewnętrzna wciska się w kanał drzwi; wewnętrzna jest zszywana z panelem — nie zdejmuj jej bez potrzeby (s. 8-1113–8-1114).',
          'Woda w kabinie przy suchych uszczelkach: folia wodna pod panelem drzwi ma uszczelniać blachę wewnętrzną; klejona taśmą wodoodporną lub 3M 777 (s. 8-1071–8-1072). Szczegóły panelu: przewodnik Wnętrze.',
          'Przeczyść odpływy w dole drzwi: woda stojąca w drzwiach niszczy dół drzwi, zamek i głośnik, a zimą zamarza w mechanizmie.',
        ],
      },
    ],
    links: [L.wnetrze],
    answers: [
      { label: 'Uszczelka do wymiany', next: 'R5' },
      { label: 'Grzechot mimo dobrej uszczelki', next: 'T4' },
    ],
    sources: [`${GM4}, s. 8-1071–8-1072, 8-1113–8-1118`, FORUM_RATTLE],
  },
  T10: {
    id: 'T10', kind: 'check',
    title: 'Tylne drzwi i access door — różnice w procedurze',
    short: 'Striker tył 28 N·m, zatrzaski 24 N·m, wiązka w słupku.',
    graphic: 'zamek',
    sections: [
      {
        heading: 'Tylne drzwi Crew Cab / Suburban / Tahoe',
        bullets: [
          'Sworznie i tuleje wymienia się tak samo jak z przodu: taśma na lakier, dolny sworzeń, śruba tymczasowa, górny sworzeń, nowe zabezpieczenia, smar olejowy (tom 4, s. 8-1077–8-1078).',
          'Wiązkę rozłącz w słupku zamka po zdjęciu panelu słupka; minus akumulatora odłącz przy elektryce drzwi (s. 8-1077).',
          'Striker tylny: Torx T47, 28 N·m — nie 63 N·m jak z przodu (s. 8-1099). Klamka zewnętrzna tylna trzyma się klipsem gwintowanym (Suburban/Crew) albo wciskowym (Tahoe/Yukon 4D), śruby 4 N·m (s. 8-1089, 8-1094–8-1095).',
          'Forum: zamek z tylnych drzwi nie zastąpi przedniego, bo brakuje mu elementów otwierania kluczykiem z zewnątrz.',
        ],
      },
      {
        heading: 'Access door (extended cab)',
        bullets: [
          'Zatrzaski górny i dolny dokręca się 24 N·m; przy montażu górnego najpierw ręcznie wkręć śruby, żeby trafić w otwory ustalające (s. 8-1096–8-1098).',
          'Zawiasy access door wymienia się jak przednie (wiercenie zgrzewów), ale przy przykręcanych zachowaj 2 mm luzu między stroną drzwi a śrubami strony nadwozia (s. 8-1079–8-1080).',
          'Uszczelka prawej strony z trzecimi drzwiami jest inna — katalog LMC rozróżnia wersje „A” i „B” (38-8310/38-8311).',
        ],
      },
    ],
    links: [L.modele, L.zamiennosc],
    answers: [
      { label: 'Luz sworzni tylnych drzwi', next: 'R1' },
      { label: 'Zamek / striker tylnych drzwi', next: 'R4' },
      { label: 'Wszystko sprawne — konserwacja', next: 'R12' },
    ],
    sources: [`${GM4}, s. 8-1077–8-1080, 8-1089, 8-1094–8-1099`, LMC, FORUM_RATTLE],
  },
  R1: {
    id: 'R1', kind: 'solution', level: 'z narzędziami',
    title: 'Rozwiązanie: zestaw sworzni i tulei',
    short: 'Standardowa naprawa opadania przy okrągłych otworach zawiasów.',
    graphic: 'zawias',
    sections: [
      {
        heading: 'Przygotowanie i bezpieczeństwo',
        bullets: [
          'Kup zestaw na obie strony zawiasu: Dorman 38416 to 1 sworzeń i 2 tuleje, więc na jedne drzwi 2 zestawy; LMC 31-2701 i tuleje GM 16632192 dobieraj pomiarem. Forum: oryginał/Cunningham lepsze niż najtańsze zamienniki.',
          'Drzwi podeprzyj żurawiem/pasem od góry albo podnośnikiem z miękką podkładką; druga osoba do asekuracji. Lakier na drzwiach i słupku zabezpiecz taśmą (tom 4, s. 8-1073).',
          'Sprężynę ogranicznika ściśnij kompresorem J 36604 przed wyjęciem sworzni (s. 8-1074). Minus akumulatora odłącz przy elektryce drzwi.',
        ],
      },
      {
        heading: 'Wymiana krok po kroku',
        steps: [
          'Rozłącz wiązkę przednich drzwi pod deską i wypchnij gumowy przepust ze słupka; tylne drzwi: złącza w słupku zamka (s. 8-1074, 8-1077).',
          'Zdejmij zabezpieczenie i wybij dolny sworzeń (szczypce blokujące + miękki młotek wg manuala, albo wygięte narzędzie LMC 31-2698); w otwory włóż tymczasowo śrubę.',
          'Zdejmij zabezpieczenie i wybij górny sworzeń, wyjmij śrubę tymczasową i zdejmij drzwi z pomocnikiem (s. 8-1075).',
          'Wybij stare tuleje, oczyść otwory pilnikiem okrągłym tylko z zadziorów — otwór ma zostać okrągły, tuleja na lekki wcisk. Dwie wielkości tulei: większa od strony główki sworznia; górne tuleje po stronie nadwozia, dolne po stronie drzwi.',
          'Wbij/wciągnij nowe tuleje prosto, bez przekoszenia. Pęknięta przy montażu tuleja = zły rozmiar albo owalny otwór: wróć do oceny otworów.',
          'Załóż drzwi, śruba tymczasowa w dolnym zawiasie, górny sworzeń czubkiem do góry i nowe zabezpieczenie; potem dolny czubkiem w dół i nowe zabezpieczenie (s. 8-1075–8-1076).',
          'Załóż sprężynę kompresorem, podłącz wiązkę, nasmaruj tuleje olejem silnikowym, zdejmij taśmę (s. 8-1076).',
          'Sprawdź zamykanie bez trzaskania i szczeliny. Striker z rowkiem wymień teraz, nie „kiedyś” — inaczej rozbije nowy układ.',
        ],
      },
    ],
    partIds: ['zestaw-dorman-38416', 'zestaw-lmc-31-2701', 'tuleja-gm-16632192', 'cunningham-sworznie'],
    toolNames: ['Kompresor sprężyny zawiasu (J 36604 / LMC 38-1309)', 'Narzędzie do sworzni zawiasów (LMC 31-2698)', 'Podnośnik drzwi / żuraw z pasem'],
    links: [L.gdzie, L.wnetrze],
    answers: [],
    sources: [`${GM4}, s. 8-1073–8-1078`, FORUM_PINS, FORUM_RATTLE, LMC],
  },
  R2: {
    id: 'R2', kind: 'solution', level: 'warsztat',
    title: 'Rozwiązanie: tuleja nadwymiarowa albo naprawa otworu',
    short: 'Gdy otwór jest powiększony, ale ucho zawiasu jest całe.',
    graphic: 'zawias',
    sections: [
      {
        heading: 'Opcje od najmniej inwazyjnej',
        bullets: [
          'Tuleja oversize: forum wspomina tuleje +0,010 i +0,020 cala. Otwór doprowadź pilnikiem okrągłym do okrągłego kształtu pod tuleję — wiertło nie robi idealnie okrągłych otworów w cienkiej blasze.',
          'Otwór bez tulei wyrobiony w owal: forum opisuje punktowe przyspawanie sworznia do ucha po dociśnięciu luzu podnośnikiem. To naprawa warsztatowa, nie domowa: spawa się przy zdjętych drzwiach, z ochroną lakieru i wnętrza, a potem zabezpiecza goły metal.',
          'Spawanie otworu i ponowne wiercenie/filowanie pod standardową tuleję zostaw blacharzowi — geometria osi obu zawiasów musi się zgadzać, inaczej drzwi będą pracować na przekos.',
          'Jeśli owal jest duży, ucho pęknięte albo po naprawie nadal jest luz: nie dokładaj kolejnych tulei, wymień zawiasy na przykręcane.',
        ],
      },
      {
        heading: 'Kontrola po naprawie',
        bullets: [
          'Sworzeń ma chodzić w tulei bez luzu promieniowego i bez oporu; zabezpieczenia nowe, tuleje nasmarowane olejem.',
          'Goły metal po spawaniu/szlifowaniu zabezpiecz podkładem antykorozyjnym i lakierem — zawias pracuje w wodzie i soli.',
        ],
      },
    ],
    partIds: ['tuleja-gm-16632192', 'cunningham-sworznie'],
    toolNames: ['Podnośnik drzwi / żuraw z pasem', 'Kompresor sprężyny zawiasu (J 36604 / LMC 38-1309)'],
    links: [L.gdzie],
    answers: [],
    sources: [FORUM_RATTLE, `${GM4}, s. 8-1073–8-1076`],
  },
  R3: {
    id: 'R3', kind: 'solution', level: 'warsztat',
    title: 'Rozwiązanie: zawiasy przykręcane zamiast spawanych',
    short: 'Wiercenie zgrzewów, płytki wzmacniające, regulacja szczelin.',
    graphic: 'zawias',
    sections: [
      {
        heading: 'Kiedy to ma sens',
        body: [
          'Gdy otwory są wyrobione w owal, ucho pęknięte albo po wymianie sworzni luz wraca. Forumowy przykład: nowe sworznie nie pomogły, bo otwory były wydłużone — dopiero zawiasy LMC i regulacja usunęły trzaskanie. To praca blacharska na kilka godzin, nie „wymiana części”.',
        ],
      },
      {
        heading: 'Procedura wg manuala',
        steps: [
          'Zdejmij drzwi (sprężyna kompresorem, sworznie, wiązka), usuń nadmiar uszczelniacza wokół zawiasów i zaznacz rysikiem położenie zawiasów na słupku i drzwiach (tom 4, s. 8-1081).',
          'Zapunktuj środki zgrzewów. Wierć pilot 3,0 mm tylko przez podstawę zawiasu, potem 13,0 mm też tylko przez podstawę — nie w słupek ani drzwi (s. 8-1081).',
          'Wbij przecinak między zawias a słupek/drzwi i zdejmij stary zawias. Dostęp do nakrętek: lewa strona przez zdjęcie progu, osłony słupka i zespołu hamulca postojowego; prawa przez schowek (s. 8-1082).',
          'Ustaw nowy zawias w rysach, zapunktuj otwory i wierć 13,0 mm w trzech krokach dla dokładnego położenia (s. 8-1082).',
          'Powierzchnie oczyść pilnikiem, pokryj uszczelniaczem o średniej gęstości; goły metal zabezpiecz antykorozyjnie (s. 8-1080, 8-1082).',
          'Załóż zawias, płytkę wzmacniającą, śruby i nakrętki; dokręć 35 N·m i uszczelnij wokół zawiasów (s. 8-1083).',
          'Załóż drzwi, wyreguluj szczeliny przy zdjętym strikerze, dokręć zawiasy 35 N·m, na końcu striker 63 N·m z przodu (s. 8-1072–8-1073).',
        ],
      },
      {
        heading: 'Uwagi z praktyki',
        bullets: [
          'Forum: przy zawiasach LMC bywa potrzebne zdjęcie błotnika dla dostępu i regulacji, a śrub nie wolno przekręcać na resztkach zgrzewów od spodu — powierzchnia ma być równa.',
          'Lakieruj zawiasy przed montażem (podkład + kolor), bo po montażu dostęp jest słaby, a goły metal rdzewieje szybko.',
        ],
      },
    ],
    partIds: ['zawiasy-lmc'],
    toolNames: ['Frez do zgrzewów 13 mm + punktak', 'Klucz dynamometryczny 4–63 N·m', 'Kompresor sprężyny zawiasu (J 36604 / LMC 38-1309)'],
    links: [L.momenty, L.gdzie],
    answers: [],
    sources: [`${GM4}, s. 8-1072–8-1073, 8-1081–8-1086`, FORUM_HINGE, LMC],
  },
  R4: {
    id: 'R4', kind: 'solution', level: 'z narzędziami',
    title: 'Rozwiązanie: nowy striker i/lub zamek',
    short: 'Striker LMC 29-7775, zamek 29-7712/29-7713, momenty wg pozycji.',
    graphic: 'zamek',
    sections: [
      {
        heading: 'Striker',
        steps: [
          'Zaznacz położenie podkładki strikera na słupku — pozycja nie jest regulowana i musisz wrócić w to samo miejsce (tom 4, s. 8-1098).',
          'Odkręć striker Torxem T47 (J 29843-9). Sprawdź płytkę gwintowaną za słupkiem: nie może wpaść do środka.',
          'Nowy striker ustaw na znakach, przytrzymaj podkładkę i dokręć: przód 63 N·m, tył 28 N·m (s. 8-1099).',
          'Zamknij drzwi kilka razy bez trzaskania: zamek ma zaskakiwać na drugi stopień lekkim pchnięciem. Jeśli trzeba trzaskać, wróć do luzu zawiasów.',
        ],
      },
      {
        heading: 'Zamek',
        steps: [
          'Zdejmij panel i folię wodną, panel modułu, odepnij cięgna klamki wewnętrznej i blokady, odkręć śruby zamka i odepnij cięgna zewnętrzne; plastikowe zaczepy wymień (s. 8-1092–8-1093).',
          'Nowy zamek: cięgno klamki zewnętrznej nasuń na dźwignię, obróć zamek w drzwi i przykręć 3 śrubami; moment zamka/siłownika 9 N·m (s. 8-1001, 8-1093).',
          'Cięgno klamki wewnętrznej jest górne, blokady dolne. Włóż kluczyk i ustaw cięgno wkładki obracając kluczyk przez otwór (s. 8-1093).',
          'Przetestuj wszystkie drogi otwierania przed założeniem panelu: klamka zewn., wewn., blokada, kluczyk, centralny.',
        ],
      },
    ],
    partIds: ['striker-lmc', 'zamek-lmc', 'klipsy-ciegien'],
    toolNames: ['Torx T47 (J 29843-9)', 'Klucz dynamometryczny 4–63 N·m'],
    links: [L.wnetrze, L.momenty],
    answers: [],
    sources: [`${GM4}, s. 8-1092–8-1099`, LMC, FORUM_RATTLE],
  },
  R5: {
    id: 'R5', kind: 'solution', level: 'każdy',
    title: 'Rozwiązanie: nowa uszczelka drzwi',
    short: 'Docisk uszczelki kasuje luz na zamku i szum wiatru.',
    graphic: 'szczeliny',
    sections: [
      {
        heading: 'Wymiana',
        steps: [
          'Dobierz uszczelkę do nadwozia: LMC 38-8310 LH/RH 88–98, ale prawa strona z trzecimi drzwiami ma osobną wersję 38-8311 (96–98) wg katalogu LMC.',
          'Starą uszczelkę ściągnij z kołnierza blachy otworu drzwi; kołnierz oczyść z rdzy i resztek kleju, ubytki zabezpiecz.',
          'Nową zakładaj od uformowanego narożnika u góry z tyłu, dociskając równomiernie na kołnierz wokół otworu (tom 4, s. 8-1117–8-1118).',
          'Zamknij drzwi i sprawdź docisk paskiem papieru w kilku miejscach; drzwi mają zamykać się nieco ciężej niż na starej uszczelce, ale bez trzaskania.',
          'Uszczelkę dolną pomocniczą wymienia się na retainerach narzędziem J 38778 (s. 8-1115); listwę zgarniającą wciskaj w kanał drzwi (s. 8-1114).',
        ],
      },
      {
        heading: 'Po wymianie',
        bullets: [
          'Nowa uszczelka potrafi uciszyć drzwi, które grzechotały mimo sprawnych zawiasów i zamka — to docisk na zewnątrz kasuje luz na strikerze (doświadczenie z forum).',
          'Cienka warstwa smaru silikonowego na uszczelkę ułatwia zamykanie zimą i ogranicza przymarzanie.',
        ],
      },
    ],
    partIds: ['uszczelka-lmc'],
    toolNames: ['Narzędzie do paneli (odpowiednik J 38778)'],
    links: [L.wnetrze],
    answers: [],
    sources: [`${GM4}, s. 8-1115–8-1118`, LMC, FORUM_RATTLE],
  },
  R6: {
    id: 'R6', kind: 'solution', level: 'z narzędziami',
    title: 'Rozwiązanie: rolka ogranicznika i sprężyna',
    short: 'Rolka Cunningham przykręcana, sprężyna LMC 31-3101.',
    graphic: 'zawias',
    sections: [
      {
        heading: 'Bezpieczeństwo sprężyny',
        body: [
          'Sprężynę zdejmuj i zakładaj wyłącznie kompresorem J 36604 lub odpowiednikiem: ostrza między zwoje, nakrętka baryłkowa ściska i trzyma sprężynę (tom 4, s. 8-1074, 8-1076). Drzwi podeprzyj, ręce trzymaj poza torem sprężyny.',
        ],
      },
      {
        heading: 'Wymiana',
        steps: [
          'Ściśnij i zdejmij sprężynę. Oceń rolkę: płaskie miejsca, luz, zatarcie = wymiana. Ramię ogranicznika obejrzyj pod kątem wyrobienia.',
          'Rolka Cunningham: starą wycina się, nową przykręca śrubą Grade 8 z podkładką z zestawu wg opisu producenta/sprzedawcy; przy montażu zalecane narzędzie do sprężyny.',
          'Sprężynę LMC 31-3101 zakładaj kompresorem w odwrotnej kolejności; upewnij się, że siedzi w gniazdach obu końców, zanim zwolnisz kompresor.',
          'Nasmaruj sworznie zawiasów i oś rolki olejem silnikowym 30, ale nie smaruj styku rolki z ramieniem ogranicznika (s. 8-1100).',
          'Przetestuj pozycje otwarcia: wyraźne „kliki”, drzwi trzymają na lekkim wietrze i nie strzelają.',
        ],
      },
    ],
    partIds: ['rolka-cunningham', 'sprezyna-lmc-31-3101'],
    toolNames: ['Kompresor sprężyny zawiasu (J 36604 / LMC 38-1309)'],
    links: [L.gdzie],
    answers: [],
    sources: [`${GM4}, s. 8-1074, 8-1076, 8-1100`, LMC],
  },
  R7: {
    id: 'R7', kind: 'solution', level: 'każdy',
    title: 'Rozwiązanie: ogranicznik drzwi (check strap)',
    short: 'Wymiana bez zdejmowania drzwi, śruby 10 N·m.',
    graphic: 'zawias',
    sections: [
      {
        heading: 'Wymiana wg manuala',
        steps: [
          'Otwórz drzwi całkowicie i zabezpiecz je przed zamknięciem wiatrem.',
          'Odkręć śruby ogranicznika od strony nadwozia i od strony drzwi, wyciągnij pasek z wnętrza drzwi (tom 4, s. 8-1086).',
          'Nowy ogranicznik ustaw języczkiem montażowym, włóż w drzwi i przykręć do nadwozia.',
          'Śruby dokręć tylko 10 N·m (89 lb·in) — to mały moment, przekręcenie urywa gwint w blasze (s. 8-1086).',
          'Sprawdź pełny zakres otwarcia: drzwi nie mogą uderzać błotnika ani słupka, a wiązka w przepuście nie może się napinać.',
        ],
      },
    ],
    partIds: ['sprezyna-lmc-31-3101'],
    toolNames: ['Klucz dynamometryczny 4–63 N·m'],
    links: [L.momenty],
    answers: [],
    sources: [`${GM4}, s. 8-1086`],
  },
  R8: {
    id: 'R8', kind: 'solution', level: 'z narzędziami',
    title: 'Rozwiązanie: klamka zewnętrzna',
    short: 'Generacja 88–94 / 95–98, śruby 4 N·m, wkładka zostaje Twoja.',
    graphic: 'klamka',
    sections: [
      {
        heading: 'Wymiana krok po kroku',
        steps: [
          'Zdejmij panel drzwi, folię wodną i panel modułu (szczegóły panelu: przewodnik Wnętrze). Odepnij cięgno klamki i cięgno wkładki z klipsów (tom 4, s. 8-1087).',
          'Odkręć śruby mocujące klamkę, wyjmij wkładkę z obudowy klamki i wyjmij klamkę. Forumowy skrót przy Suburbanie 98: śruby klamki są w słupku drzwi i przez otwór w blasze wewnętrznej, a odkręcenie 3 śrub zamka ułatwia wypięcie wkładki.',
          'Przełóż wkładkę do nowej klamki, żeby zachować jeden kluczyk; wnętrze obudowy i rowek kluczyka posmaruj GM 12345120 (s. 8-1088).',
          'Podepnij cięgna wkładki i klamki na nowe klipsy, dokręć śruby klamki tylko 4 N·m (s. 8-1088).',
          'Przetestuj klamkę, kluczyk i blokadę przed założeniem folii i panelu. Folię przyklej szczelnie taśmą wodoodporną lub 3M 777 (s. 8-1071).',
        ],
      },
      {
        heading: 'Dobór części',
        bullets: [
          'LMC: 88–94 gładka LH 39-6490 / RH 39-6491; 95–98 teksturowana LH 39-6494 / RH 39-6495. Generacje nie są zamienne wprost.',
          'Tania klamka pęka zwykle przy wkładce — jeśli drzwi opadają, najpierw napraw zawiasy, inaczej nowa klamka dostaje podwójne obciążenie przy trzaskaniu.',
        ],
      },
    ],
    partIds: ['klamka-zewn-lmc', 'klipsy-ciegien', 'smar-gm'],
    toolNames: ['Narzędzie do paneli (odpowiednik J 38778)', 'Klucz dynamometryczny 4–63 N·m'],
    links: [L.wnetrze, L.zamiennosc],
    answers: [],
    sources: [`${GM4}, s. 8-1087–8-1089`, LMC, FORUM_PINS],
  },
  R9: {
    id: 'R9', kind: 'solution', level: 'z narzędziami',
    title: 'Rozwiązanie: cięgna, klipsy i klamka wewnętrzna',
    short: 'Nowe klipsy po rozebraniu, nit 5 mm, cięgna góra/dół.',
    graphic: 'klamka',
    sections: [
      {
        heading: 'Cięgna i klipsy',
        bullets: [
          'Manual każe wymieniać plastikowe zaczepy cięgien po rozebraniu zamka (tom 4, s. 8-1093). Klips metalowy LMC 31-1603 i prowadnica 31-1355 dobieraj do rocznika; cięgna różnią się między 88–94 a 95–98 (katalog LMC).',
          'W zamku przednim górne cięgno jest od klamki wewnętrznej, dolne od blokady (s. 8-1093). Po podpięciu sprawdź pełny skok klamki i blokady przed montażem panelu.',
          'Cięgno wygięte „żeby działało” wymień na proste o właściwej długości — wyginanie zmienia skok i obciąża klipsy.',
        ],
      },
      {
        heading: 'Klamka wewnętrzna na nicie',
        steps: [
          'Zdejmij panel i folię. Rozwierć łeb nita klamki wiertłem 5 mm, przesuń zespół do przodu i odepnij cięgna klamki i blokady (s. 8-1090).',
          'Montaż: podepnij cięgna, włóż zespół w szczelinę, przesuń do tyłu i zanituj nitownicą J 34940 lub odpowiednikiem.',
          'Tylna klamka wewnętrzna: ta sama zasada, dwa nity (s. 8-1091–8-1092).',
        ],
      },
    ],
    partIds: ['klipsy-ciegien'],
    toolNames: ['Nitownica (odpowiednik J 34940) + wiertło 5 mm', 'Narzędzie do paneli (odpowiednik J 38778)'],
    links: [L.wnetrze],
    answers: [],
    sources: [`${GM4}, s. 8-1090–8-1093`, LMC],
  },
  R10: {
    id: 'R10', kind: 'solution', level: 'każdy',
    title: 'Rozwiązanie: wkładka zamka — smarowanie i wymiana',
    short: 'GM 12345120, bez WD-40; zamarznięta wkładka wg manuala.',
    graphic: 'klamka',
    sections: [
      {
        heading: 'Smarowanie wg manuala',
        bullets: [
          'Kolejność smarów do wkładki: 1) GM 12345120, 2) olej silnikowy 5W-30, 3) spray silikonowy GM 1052276 (tom 4, s. 8-1096).',
          'Nie używaj penetrantów typu WD-40 ani GM 1052949 do wkładek: wypłukują oryginalny smar i odparowują, zostawiając wkładkę suchą (s. 8-1096).',
          'Zamarznięta wkładka: ogrzej ostrożnie opalarką bez uszkodzenia lakieru, przytrzymaj klapkę spinaczem, przedmuchaj sprężonym powietrzem, wstrzyknij małą ilość zalecanego smaru i pracuj kluczykiem, wycierając nadmiar (s. 8-1096).',
        ],
      },
      {
        heading: 'Wymiana wkładki',
        steps: [
          'Podnieś szybę do końca, zdejmij panel i folię, wyjmij klamkę zewnętrzną (s. 8-1095).',
          'Zdejmij klips dźwigni wkładki, wciśnij zatrzask wkładki i wyjmij ją z obudowy klamki.',
          'Nową wkładkę wciśnij do zaskoczenia zatrzasku, załóż klips dźwigni, klamkę, folię i panel. Kodowanie nowej wkładki pod kluczyk: procedura GM w sekcji General Information manuala.',
        ],
      },
    ],
    partIds: ['smar-gm', 'klamka-zewn-lmc'],
    links: [L.wnetrze],
    answers: [],
    sources: [`${GM4}, s. 8-1095–8-1096`],
  },
  R11: {
    id: 'R11', kind: 'solution', level: 'z narzędziami',
    title: 'Rozwiązanie: regulacja drzwi na zawiasach przykręcanych',
    short: 'Procedura manuala: striker zdjęty, szczeliny, 35 N·m, striker na końcu.',
    graphic: 'szczeliny',
    sections: [
      {
        heading: 'Procedura',
        steps: [
          'Stosuj tylko przy zawiasach przykręcanych serwisowych. Zdejmij striker Torxem T47 (J 29843-9), żeby zamek nie ustawiał drzwi za Ciebie (tom 4, s. 8-1072).',
          'Poluzuj śruby zawiasów od strony słupka. Ustaw drzwi: góra/dół, przód/tył, do środka/na zewnątrz, na podparciu, z pomocnikiem (s. 8-1072–8-1073).',
          'Szczeliny: próg 4,0–8,0 mm, dach 3,0–9,0 mm, słupek tylny 3,0–5,0 mm, błotnik 4,0–6,0 mm, lico do 1,0 mm (s. 8-1073).',
          'Dokręć śruby zawiasów 35 N·m (s. 8-1073).',
          'Załóż striker w zaznaczone miejsce i dokręć 63 N·m z przodu (s. 8-1073, 8-1099). Drzwi mają zamykać się lekkim pchnięciem na drugi stopień zamka.',
        ],
      },
      {
        heading: 'Czego nie robić',
        bullets: [
          'Nie reguluj drzwi strikerem: jego pozycja nie jest regulowana (s. 8-1098).',
          'Nie podginaj zawiasów lewarkiem pod drzwiami — forum i manual mówią to samo: to maskowanie zużycia, nie naprawa.',
        ],
      },
    ],
    partIds: ['zawiasy-lmc', 'striker-lmc'],
    toolNames: ['Torx T47 (J 29843-9)', 'Klucz dynamometryczny 4–63 N·m', 'Podnośnik drzwi / żuraw z pasem'],
    links: [L.momenty],
    answers: [],
    sources: [`${GM4}, s. 8-1072–8-1073, 8-1098–8-1099`, FORUM_HINGE],
  },
  R12: {
    id: 'R12', kind: 'solution', level: 'każdy',
    title: 'Rozwiązanie: konserwacja drzwi i plan przeglądów',
    short: 'Olej 30 na sworznie i rolki, smary GM, odpływy, test luzu.',
    graphic: 'szczeliny',
    sections: [
      {
        heading: 'Plan konserwacji',
        bullets: [
          'Sworznie zawiasów i rolki smaruj olejem silnikowym 30 w normalnych interwałach serwisowych; nie smaruj styku rolki z ramieniem ogranicznika (tom 4, s. 8-1100).',
          'Mechanizmy drzwi: Lubriplate Spray-Lube A GM 1052349 albo Auto-Lube A GM 1052196 lub odpowiednik (s. 8-1100). Wkładki: GM 12345120, bez WD-40 (s. 8-1096).',
          'Raz w roku: test luzu za tylną krawędź, oględziny strikera, docisk uszczelki papierem, czyszczenie odpływów w dole drzwi i smarowanie.',
          'Po zimie: sprawdź zawiasy pod kątem korozji i pękniętych tulei — sól i woda przyspieszają zużycie, a wczesna wymiana tulei ratuje otwory zawiasów.',
          'Drzwi kierowcy zużywają się najszybciej: jeśli robisz jedną stronę, oceń drugą tym samym testem i zaplanuj zestaw z wyprzedzeniem.',
        ],
      },
      {
        heading: 'Kiedy do warsztatu',
        bullets: [
          'Owalne otwory, pęknięte ucho zawiasu, korozja słupka albo drzwi po naprawie powypadkowej ze złą geometrią: blacharz, nie zestaw sworzni.',
          'Spawanie przy zawiasach: odłącz akumulator, chroń wnętrze i lakier, goły metal zabezpiecz antykorozyjnie.',
        ],
      },
    ],
    partIds: ['smar-gm', 'uszczelka-lmc'],
    links: [L.wnetrze, L.usterki, L.diagnoza],
    answers: [],
    sources: [`${GM4}, s. 8-1096, 8-1100`, FORUM_RATTLE],
  },
};
