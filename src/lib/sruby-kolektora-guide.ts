import type { GuideGraphic, GuideNode, GuidePart, GuideTool, GuideValue } from './guide-tree';

/**
 * Przewodnik: urwane śruby kolektora wydechowego GMT400 — drzewko decyzyjne.
 * Zakres: Vortec 5.0/5.7 (1996–2000), TBI 4.3/5.0/5.7 (1988–1995),
 * big block 7.4 TBI i Vortec L29. Objawy, demontaż bez urywania,
 * ekstrakcja kikuta (szczypce, spawanie nakrętki, lewe wiertła, wykrętaki),
 * naprawa gwintu, płaskość kolektora, uszczelki, momenty, zapobieganie.
 * Granica: EVAP, katalizator i sondy opisuje /poradniki/evap-wydech
 * (tam tylko skrót o tykaniu) — tu pełna procedura śrub. Uszczelki
 * kolektora dolotowego: /poradniki/uszczelki-kolektora.
 * Fakty: manuale GM otwarte w sesji 25.12.2026 (1999 C/K SM tom 2:
 * momenty 5.0/5.7 s. 6-20, montaż s. 6-215/6-216, płaskość s. 6-22,
 * naprawa gwintu s. 6-181, 7.4 s. 6-438; tom 3: flansza rury s. 6-2571),
 * forum gmt400.com streszczone własnymi słowami, wtórne zestawienie
 * momentów TBI oznaczone jako wtórne. Części: wyłącznie wyszukiwanie
 * Amazon przez centralny helper affiliate (tag tylko dla rynku, dla którego go ustawiono), bez ASIN i bez cen.
 */

export const SRUBY_GRAPHICS: Record<string, GuideGraphic> = {
  'kolektor-urwana': {
    id: 'kolektor-urwana', src: '/sruby-kolektora-illustrations/kolektor-urwana.svg',
    alt: 'Schemat blueprint kolektora wydechowego V8 z boku: cztery kanały, śruby wzdłuż kołnierza, skrajna tylna śruba urwana przy głowicy, strzałki rozszerzalności wzdłużnej i ulatujące spaliny',
    plate: 'Plansza 1', view: 'Kolektor i urwana śruba skrajna',
    caption: 'Schemat poglądowy (ilustracja techniczna, nie zdjęcie). Kolektor rośnie wzdłuż głowicy przy każdym nagrzaniu; skrajne śruby biorą największe naprężenia i to one pękają, najczęściej tylna po stronie kierowcy.',
    legend: ['Śruby kołnierza kolektora do głowicy (small block: 3/8-16)', 'Urwana śruba skrajna: szczelina tyka na zimno, domyka się na ciepło', 'Sadza przy kołnierzu = ślad wycieku spalin', 'Flansza do rury Y: osobne szpilki i nakrętki'],
  },
  'spawanie-nakretki': {
    id: 'spawanie-nakretki', src: '/sruby-kolektora-illustrations/spawanie-nakretki.svg',
    alt: 'Schemat blueprint przekroju głowicy z urwaną śrubą na równo z powierzchnią: nakrętka ustawiona nad kikutem, spaw MIG wypełniający wnętrze nakrętki, osłona przewodów i masa spawarki na bloku',
    plate: 'Plansza 2', view: 'Spawanie nakrętki na kikut (MIG)',
    caption: 'Schemat poglądowy (ilustracja techniczna, nie zdjęcie). Nakrętkę większą od kikuta spawasz przez jej środek do kikuta; ciepło spawu dodatkowo zrywa korozyjne połączenie gwintu.',
    legend: ['Kikut na równo lub poniżej powierzchni: najpierw nadbuduj spaw punktami', 'Nakrętka spawana przez środek, pełne przetopienie do kikuta', 'Masa spawarki jak najbliżej, odłącz akumulator, osłoń przewody i paliwo', 'Odkręcaj po lekkim ostygnięciu, kołysząc, nie szarpiąc'],
  },
  'wiercenie-lewe': {
    id: 'wiercenie-lewe', src: '/sruby-kolektora-illustrations/wiercenie-lewe.svg',
    alt: 'Schemat blueprint przekroju głowicy z kikutem śruby: punktak w środku kikuta, małe wiertło pilotujące, lewe wiertło kobaltowe i ogranicznik głębokości, kanał wodny poniżej otworu',
    plate: 'Plansza 3', view: 'Wiercenie kikuta lewym wiertłem',
    caption: 'Schemat poglądowy (ilustracja techniczna, nie zdjęcie). Wiercisz dokładnie w osi, od małego pilota; lewe wiertło często samo wykręca kikut, zanim dojdziesz do wykrętaka.',
    legend: ['Punktak dokładnie w środku kikuta — mimośrodowy otwór niszczy gwint głowicy', 'Pilot mały, potem stopniowo większe lewe wiertła kobaltowe', 'Ogranicznik głębokości: nie przewierć się do kanału wodnego ani dolotu', 'Wykrętak (easy-out) to ostatnia deska: urwany w środku jest twardszy od wierteł'],
  },
  'montaz-momenty': {
    id: 'montaz-momenty', src: '/sruby-kolektora-illustrations/montaz-momenty.svg',
    alt: 'Schemat blueprint kołnierza kolektora z numeracją kolejności dokręcania od środka na zewnątrz, nową uszczelką, liniałem sprawdzającym płaskość i kluczem dynamometrycznym',
    plate: 'Plansza 4', view: 'Montaż: płaskość, uszczelka, kolejność i moment',
    caption: 'Schemat poglądowy (ilustracja techniczna, nie zdjęcie). Nowa uszczelka, sprawdzona płaskość i dokręcanie etapami od środka na zewnątrz momentem z manuala dla Twojego silnika.',
    legend: ['Płaskość kołnierza: liniał i szczelinomierz (5.0/5.7: maks. 0,25 mm flange-to-flange)', 'Nowa uszczelka zawsze; powierzchnie czyste, bez starego materiału', 'Kolejność od środka na zewnątrz, etapami, na zimno', 'Moment wg silnika: Vortec 5.7 to 15 → 30 N·m, nie „na czucie”'],
  },
};

export const SRUBY_PARTS: GuidePart[] = [
  { id: 'uszczelka-vortec', name: 'Uszczelki kolektora wydechowego 5.0/5.7 Vortec (komplet)', number: 'Fel-Pro MS 94054', gmNumber: '12550033', fitment: '5.0/5.7 Vortec 1996–1999/2000; odpowiednik MAHLE MS16093', search: 'Fel-Pro MS94054 exhaust manifold gasket 5.7 Vortec', note: 'Numer i zamienniki z katalogów otwartych w sesji 25.12.2026; potwierdź po roczniku i VIN.' },
  { id: 'uszczelka-sruby-zestaw', name: 'Uszczelki + śruby kolektora (zestaw)', number: 'Fel-Pro MSB 94054', fitment: 'jak MS 94054, w zestawie 12 śrub 3/8-16 × 2-11/32 cala wg katalogu', search: 'Fel-Pro MSB94054 exhaust manifold gasket bolts', note: 'Długość śrub z katalogu sesji; porównaj ze swoimi — pozycje ze wspornikami bywają dłuższe.' },
  { id: 'uszczelka-74', name: 'Uszczelki kolektora 7.4 (MLS)', number: 'MAHLE MS16091', fitment: '7.4 Vortec L29 wg doświadczeń forum gmt400.com; potwierdź rocznik', search: 'Mahle MS16091 exhaust manifold gasket 7.4 454', note: 'Forum chwali MLS zamiast miękkich uszczelek; to opinia użytkowników, nie specyfikacja GM.' },
  { id: 'uszczelka-43', name: 'Uszczelki kolektora 4.3 V6', number: 'Fel-Pro MS 95842', fitment: '4.3 m.in. C1500 1996–1998 wg katalogu; potwierdź po VIN', search: 'Fel-Pro MS95842 exhaust manifold gasket 4.3', note: 'Katalog sesji 25.12.2026; TBI 4.3 sprawdź osobno.' },
  { id: 'sruby-kolektora', name: 'Śruby kolektora 3/8-16 (komplet small block)', number: 'exhaust manifold bolts 3/8-16 SBC', fitment: '4.3/5.0/5.7; długość wg pozycji i wsporników, nie jedna dla wszystkich', search: 'small block Chevy exhaust manifold bolts 3/8-16 kit', note: 'Nowe śruby zamiast skorodowanych; klasa i długość jak oryginał.' },
  { id: 'szpilki-flanszy', name: 'Szpilki flanszy kolektor–rura + nakrętki mosiężne', number: 'exhaust flange stud kit brass nuts', fitment: 'rozmiar gwintu zmierz na swoim kolektorze — bywają różne', search: 'exhaust manifold flange stud kit brass nuts GM truck', note: 'Mosiężne nakrętki na flanszy rury to klasyczna rada forum: nie korodują do szpilek. Nie na kołnierz głowicy.' },
  { id: 'uszczelka-flanszy', name: 'Uszczelka/doniczka flanszy rury wydechowej', number: 'exhaust flange gasket donut GM truck', fitment: 'wg średnicy rury i rocznika/GVW', search: 'GM truck exhaust manifold pipe flange gasket donut', note: 'Zużyta doniczka tyka podobnie do urwanej śruby — sprawdź, zanim rozbierzesz kolektor.' },
  { id: 'threadlock-gm', name: 'Środek do gwintów GM (wg manuala 1999)', number: 'GM 12345493', fitment: 'manual 1999 każe go na śruby kolektora 5.0/5.7', search: 'GM 12345493 threadlock', note: 'To zalecenie producenta dla Vortec; dyskusja anti-seize w węźle C9.' },
  { id: 'anti-seize', name: 'Pasta anti-seize wysokotemperaturowa (miedziowa/niklowa)', number: 'high temperature anti-seize', fitment: 'szpilki flanszy i — świadomie, wbrew manualowi — część właścicieli na śruby kolektora', search: 'copper anti-seize high temperature exhaust', note: 'Smar zmienia tarcie gwintu: ten sam moment = większy docisk. Czytaj C9 przed użyciem.' },
  { id: 'helicoil-38', name: 'Zestaw naprawy gwintu 3/8-16 (wkładka spiralna)', number: 'Heli-Coil 3/8-16 thread repair kit', fitment: 'gwint śrub kolektora small block; wiertło i gwintownik z zestawu', search: 'Heli-Coil 3/8-16 thread repair kit', note: 'Manual GM opisuje wkładki gwintowe ogólnie (s. 6-181); rozmiar wiertła zawsze z instrukcji zestawu.' },
  { id: 'kolektor-zamienny', name: 'Kolektor wydechowy zamienny (gdy pęknięty/skrzywiony)', number: 'exhaust manifold 5.7 Vortec GMT400', fitment: 'strona L/R, przyłącze EGR i sondy wg rocznika — potwierdź po VIN', search: 'exhaust manifold 1997 Silverado 5.7 Vortec left right', note: 'Pęknięty albo mocno skrzywiony kolektor wymień, nie spawaj żeliwa „na chwilę”.' },
  { id: 'oslony-swiec', name: 'Osłony termiczne przewodów świec', number: 'spark plug wire heat shields SBC', fitment: 'przy kolektorze; manual przewiduje osłony blaszane przy świecach', search: 'small block Chevy spark plug wire heat shield manifold', note: 'Brak osłon = stopione przewody i misfire po naprawie kolektora.' },
];

export const SRUBY_TOOLS: GuideTool[] = [
  { name: 'Penetrant do zapieczonych śrub', search: 'penetrating oil seized bolts Kroil PB Blaster', note: 'Na flanszę i łby; do gwintu w głowicy zwykle nie dociera, dopóki śruba nie ruszy (forum).' },
  { name: 'Nasadka 6-kątna przegubowa + długa grzechotka', search: '6 point swivel socket set 3/8 exhaust manifold', note: '6 kątów i podparcie głowy grzechotki ograniczają siłę boczną, która urywa śruby.' },
  { name: 'Palnik MAP / tlenowo-paliwowy', search: 'MAP gas torch kit automotive', note: 'Ciepło na nakrętki flanszy i kikut; sam propan zwykle za słaby (forum). Gaśnica pod ręką.' },
  { name: 'Spawarka MIG', search: 'MIG welder 230V gas', note: 'Spawanie nakrętki na kikut — najskuteczniejsza metoda na równo z głowicą.' },
  { name: 'Lewe wiertła kobaltowe (zestaw)', search: 'left hand cobalt drill bit set', note: 'Wiercą w lewo: często wykręcają kikut samym wierceniem.' },
  { name: 'Wykrętaki śrub (easy-out) — ostrożnie', search: 'screw extractor set easy out', note: 'Twarde i kruche; urwany w kikucie blokuje dalsze wiercenie.' },
  { name: 'Gwintownik 3/8-16 + pokrętło', search: '3/8-16 tap thread chaser', note: 'Czyszczenie gwintu głowicy przed montażem; do naprawy zestaw wkładek.' },
  { name: 'Klucz dynamometryczny 10–60 N·m', search: 'torque wrench 10-60 Nm 3/8', note: 'Momenty kolektora są małe (15–54 N·m wg silnika) — duży klucz do kół tu nie pasuje.' },
  { name: 'Liniał precyzyjny + szczelinomierz', search: 'precision straight edge feeler gauge', note: 'Płaskość kołnierza kolektora wg limitów z manuala.' },
  { name: 'Szczypce zaciskowe (morsy)', search: 'locking pliers vice grip', note: 'Na wystający kikut po podgrzaniu; chwytaj nisko, przy głowicy.' },
];

export const SRUBY_VALUES: GuideValue[] = [
  { label: 'Śruby kolektora 5.0/5.7 Vortec 1999', value: 'etap 1: 15 N·m (11 lb ft), etap 2: 30 N·m (22 lb ft), środek do gwintów GM 12345493', source: 'GM 1999 C/K Service Manual tom 2, s. 6-20 i 6-215/6-216 (otwarte w sesji 25.12.2026)' },
  { label: 'Śruby kolektora 4.3/5.0/5.7 TBI 1988–1995', value: 'środkowe 26 lb ft (35 N·m), skrajne 20 lb ft (27 N·m) — NIEPEWNOŚĆ: zestawienie wtórne', source: 'FullSizeChevy Torque Spec Finder (otwarte w sesji); potwierdź w manualu swojego rocznika' },
  { label: 'Kolektor 7.4 Vortec L29 1999', value: 'nakrętka na szpilce 30 N·m (22 lb ft), szpilka 30 N·m, śruba środkowa 54 N·m (40 lb ft)', source: 'GM 1999 C/K SM tom 2, s. 6-438 (otwarte w sesji)' },
  { label: 'Kolektor 7.4 TBI 1988–1995', value: 'nakrętki/śruby 40 lb ft (54 N·m) — NIEPEWNOŚĆ: zestawienie wtórne', source: 'FullSizeChevy Torque Spec Finder (otwarte w sesji); potwierdź w manualu rocznika' },
  { label: 'Nakrętki szpilek flanszy rury (benzyna 1999)', value: '64 N·m (47 lb ft)', source: 'GM 1999 C/K SM tom 3, Engine Exhaust s. 6-2571 (otwarte w sesji)' },
  { label: 'Nakrętka rurki EGR przy kolektorze 5.7', value: '30 N·m (22 lb ft)', source: 'GM 1999 C/K SM tom 2, procedura kolektora lewego (otwarte w sesji)' },
  { label: 'Gwint śrub kolektora small block', value: '3/8-16; w zestawie Fel-Pro MSB 94054 śruby 3/8-16 × 2-11/32 cala (długość wg pozycji)', source: 'katalog Fel-Pro i materiały o SBC otwarte w sesji 25.12.2026' },
  { label: 'Płaskość kolektora 5.0/5.7', value: 'kołnierz do kołnierza maks. 0,25 mm (0,010 cala), pojedynczy kołnierz 0,05 mm (0,002 cala)', source: 'GM 1999 C/K SM tom 2, s. 6-22 (otwarte w sesji)' },
  { label: 'Uszczelka 7.4 przy montażu', value: 'nowa, wytłoczenie „7.4” od strony kolektora (nie do głowicy); bez szczeliwa na uszczelki kompozytowe', source: 'GM 1999 C/K SM tom 2, procedura 7.4 s. 6-487 i okolice (otwarte w sesji)' },
  { label: 'Naprawa gwintu wkładką', value: 'wkładka równo z powierzchnią lub do 1 obrotu poniżej; wiertło/gwintownik wg producenta zestawu', source: 'GM 1999 C/K SM tom 2, Thread Repair s. 6-181 (otwarte w sesji)' },
];

const SRC_MANUAL57 = 'GM 1999 C/K Service Manual tom 2: momenty 5.0/5.7 s. 6-20, montaż kolektora s. 6-215/6-216, płaskość s. 6-22 (otwarte w sesji 25.12.2026)';
const SRC_MANUAL74 = 'GM 1999 C/K Service Manual tom 2: 7.4 momenty s. 6-438, procedura s. 6-486/6-487 (otwarte w sesji 25.12.2026)';
const SRC_MANUAL_EXH = 'GM 1999 C/K Service Manual tom 3: Engine Exhaust, flansza rury s. 6-2571 (otwarte w sesji 25.12.2026)';
const SRC_THREAD = 'GM 1999 C/K Service Manual tom 2: Thread Repair s. 6-181 (otwarte w sesji 25.12.2026)';
const SRC_FORUM = 'Forum gmt400.com, wątki o urwanej tylnej śrubie kolektora i flanszach — streszczone własnymi słowami (otwarte w sesji 25.12.2026)';
const SRC_TBI = 'FullSizeChevy Torque Spec Finder: momenty TBI 1988–1995 — źródło wtórne, potwierdź w manualu rocznika (otwarte w sesji 25.12.2026)';
const SRC_PARTS = 'Katalogi Fel-Pro/MAHLE otwarte w sesji 25.12.2026 (MS 94054, MSB 94054, MS16093/MS16091, MS 95842)';

export const SRUBY_START = 'S';

export const SRUBY_NODES: Record<string, GuideNode> = {
  S: {
    id: 'S', kind: 'start', title: 'Urwana śruba kolektora wydechowego — od czego zacząć?', short: 'Tykanie na zimno, sadza przy kolektorze albo śruba urwana przy odkręcaniu: wybierz sytuację.',
    graphic: 'kolektor-urwana',
    sections: [
      { heading: 'Zasada tego przewodnika', body: [
        'Urwana skrajna śruba kolektora to klasyk GMT400, zwłaszcza 5.7 Vortec i tylna śruba po stronie kierowcy. Naprawa jest mechaniczna, nie elektroniczna: potwierdź wyciek, zdejmij kolektor tak, żeby nie urwać kolejnych śrub, wyciągnij kikut metodą dobraną do tego, ile wystaje, i zamontuj na nowej uszczelce momentem z manuala.',
        'Granica zakresu: kody P0420/P0171, katalizator i sondy opisuje przewodnik EVAP i wydechu — tu jest pełna procedura śrub, której tam celowo nie ma. Uszczelki kolektora dolotowego to osobny przewodnik.',
      ] },
      { heading: 'Bezpieczeństwo w skrócie', bullets: [
        'Pracuj na zimnym silniku; kolektor i rura Y długo trzymają ciepło. Spaliny w zamkniętym garażu zabijają bez zapachu ostrzegawczego — wentylacja albo praca na zewnątrz.',
        'Spawanie i palnik: odłącz akumulator, osłoń przewody paliwowe, wiązki i przewody świec, gaśnica w zasięgu ręki. Szczegóły w O4.',
        'Auto na podstawkach, nigdy tylko na podnośniku, gdy pracujesz od spodu przy flanszy.',
      ] },
    ],
    links: [
      { href: '/poradniki/evap-wydech', label: 'Przewodnik: EVAP i wydech (P0420, sondy)' },
      { href: '/poradniki/uszczelki-kolektora', label: 'Przewodnik: uszczelki kolektora dolotowego' },
      { href: '/poradniki/egr', label: 'Przewodnik: EGR' },
      { href: '/diagnoza', label: 'Diagnoza objawów' },
    ],
    answers: [
      { label: 'Tyka na zimno, cichnie po rozgrzaniu', next: 'A1' },
      { label: 'Sadza, zapach spalin, kod P0420/P0171', next: 'A2' },
      { label: 'Chcę zdjąć kolektor i boję się urwać śruby', next: 'A3' },
      { label: 'Kolektor zdjęty, kikut wystaje z głowicy', next: 'A4' },
      { label: 'Kikut na równo albo poniżej powierzchni', next: 'A5' },
      { label: 'Problem na flanszy do rury Y (szpilki)', next: 'A6' },
      { label: 'Jaki moment dla mojego silnika?', next: 'A7' },
      { label: 'Czy mogę tak jeździć?', next: 'A8' },
      { label: 'Dlaczego te śruby pękają?', next: 'O1' },
    ],
    sources: [SRC_MANUAL57, SRC_FORUM],
  },
  A1: {
    id: 'A1', kind: 'question', title: 'Tykanie na zimno, cichnie po rozgrzaniu', short: 'Podpis nieszczelności kolektor–głowica; popychacze zachowują się odwrotnie.',
    graphic: 'kolektor-urwana',
    sections: [{ heading: 'Czytaj objaw', bullets: [
      'Tykanie jak maszyna do szycia przez pierwsze minuty, potem cisza: szczelina przy kołnierzu domyka się, gdy metal się rozszerzy. Najczęściej urwana śruba skrajna.',
      'Tykanie rosnące na ciepło, pod obciążeniem albo z ciśnieniem oleju w tle: kieruj na popychacze/zawory, nie na kolektor.',
      'Tykanie tylko pod obciążeniem i sadza przy flanszy rury: najpierw flansza (A6), nie głowica.',
    ] }],
    links: [{ href: '/poradniki/evap-wydech', label: 'Przewodnik: EVAP i wydech' }],
    answers: [
      { label: 'Potwierdź wyciek: oględziny i test papieru', next: 'C1' },
      { label: 'Czy mogę tak jeździć?', next: 'A8' },
      { label: 'Plan naprawy Vortec 5.0/5.7', next: 'R1' },
    ],
    sources: [SRC_FORUM],
  },
  A2: {
    id: 'A2', kind: 'question', title: 'Sadza, zapach spalin, P0420 albo uboga mieszanka', short: 'Wyciek przed sondą fałszuje odczyt tlenu — najpierw szczelność, potem katalizator.',
    sections: [{ heading: 'Dlaczego to ważne', body: ['Nieszczelność kolektora przed przednią sondą zasysa powietrze impulsami spalin. PCM widzi ubogą mieszankę, dokłada paliwa, a monitor katalizatora może zgłosić P0420 mimo sprawnego katalizatora. Wymiana katalizatora przy tykającym kolektorze to wyrzucanie pieniędzy — kolejność opisuje przewodnik EVAP i wydechu.'] }],
    links: [
      { href: '/poradniki/evap-wydech', label: 'Przewodnik: EVAP i wydech (P0420)' },
      { href: '/kody-obd/p0420', label: 'Karta kodu P0420' },
      { href: '/kody-obd', label: 'Kody OBD' },
    ],
    answers: [
      { label: 'Znajdź miejsce wycieku', next: 'C1' },
      { label: 'Flansza rury Y też cieknie', next: 'A6' },
      { label: 'Plan naprawy wg silnika', next: 'A7' },
    ],
    sources: [SRC_FORUM],
  },
  A3: {
    id: 'A3', kind: 'question', title: 'Zdejmuję kolektor — jak nie urwać kolejnych śrub?', short: 'Ciepło, 6-kątna nasadka, długie ramię i cierpliwość; penetrant ma granice.',
    sections: [{ heading: 'Realistyczne oczekiwania', body: ['Forum gmt400.com jest zgodne co do jednego: penetrant rzadko dociera do gwintu w głowicy, dopóki łeb śruby nie ruszy i nie powstanie szczelina. Śruby kolektora były grzane tysiące razy; część urwie się mimo starań. Planuj pracę tak, jakby jedna miała pęknąć: spawarka albo lewe wiertła pod ręką, nowe śruby i uszczelka kupione przed demontażem.'] }],
    answers: [
      { label: 'Procedura demontażu krok po kroku', next: 'C2' },
      { label: 'Bezpieczeństwo: palnik, spawarka, podstawki', next: 'O4' },
      { label: 'Zestaw narzędzi na tę robotę', next: 'O5' },
    ],
    sources: [SRC_FORUM, SRC_MANUAL57],
  },
  A4: {
    id: 'A4', kind: 'question', title: 'Kikut wystaje z głowicy', short: 'Najlepszy scenariusz: ciepło + szczypce albo dwie nakrętki, bez wiercenia.',
    graphic: 'spawanie-nakretki',
    sections: [{ heading: 'Ocena kikuta', bullets: [
      'Wystaje tyle, że złapiesz szczypcami nisko przy głowicy: C3.',
      'Wystaje gwint na dwie nakrętki: kontruj i wykręcaj za dolną (C3).',
      'Kikut krótki, poszarpany albo szczypce się ślizgają: spawaj nakrętkę (C4) — nie piłuj go na równo.',
    ] }],
    answers: [
      { label: 'Szczypce i dwie nakrętki', next: 'C3' },
      { label: 'Spawanie nakrętki na kikut', next: 'C4' },
      { label: 'Gwint w głowicy uszkodzony', next: 'C7' },
    ],
    sources: [SRC_FORUM],
  },
  A5: {
    id: 'A5', kind: 'question', title: 'Kikut na równo albo poniżej powierzchni głowicy', short: 'Spawanie nakrętki z nadbudową albo wiercenie w osi lewymi wiertłami.',
    graphic: 'wiercenie-lewe',
    sections: [{ heading: 'Wybór metody', bullets: [
      'Masz MIG i dostęp: spawanie nakrętki jest zwykle pewniejsze niż wiercenie, bo ciepło zrywa korozję gwintu (C4).',
      'Brak spawarki albo kikut głęboko: wiercenie pilot + lewe wiertła (C5), wykrętak tylko na końcu (C6).',
      'Kikut przy samej grodzi, bez dostępu wiertarką prostopadle: plan awaryjny R4 (kątowa wiertarka, warsztat, zdjęcie głowicy).',
    ] }],
    answers: [
      { label: 'Spawanie nakrętki (MIG)', next: 'C4' },
      { label: 'Wiercenie lewymi wiertłami', next: 'C5' },
      { label: 'Wykrętak easy-out — kiedy i jak nie urwać', next: 'C6' },
      { label: 'Nie idzie: plan awaryjny', next: 'R4' },
    ],
    sources: [SRC_FORUM],
  },
  A6: {
    id: 'A6', kind: 'question', title: 'Flansza kolektor–rura Y: szpilki i nakrętki', short: 'Osobny problem niż kołnierz głowicy: ciepło, penetrant, mosiężne nakrętki na powrót.',
    sections: [{ heading: 'Czytaj objaw', bullets: [
      'Sadza i tykanie przy połączeniu z rurą, zwłaszcza pod obciążeniem: doniczka/uszczelka flanszy albo luźne nakrętki.',
      'Nakrętki skorodowane na szpilkach: licz się z urwaniem szpilki; wtedy kolektor na stół i ekstrakcja z żeliwa, albo nowa szpilka.',
      'Moment nakrętek flanszy (benzyna 1999) to 64 N·m wg manuala — znacznie więcej niż śruby kołnierza głowicy, nie myl tych wartości.',
    ] }],
    answers: [
      { label: 'Procedura flanszy krok po kroku', next: 'C10' },
      { label: 'Kolektor i tak zdejmuję', next: 'C2' },
      { label: 'Zapobieganie: mosiądz i anti-seize', next: 'O2' },
    ],
    sources: [SRC_MANUAL_EXH, SRC_FORUM],
  },
  A7: {
    id: 'A7', kind: 'question', title: 'Który silnik, jaki moment?', short: 'Vortec, TBI i big block mają różne wartości — ustal silnik przed montażem.',
    graphic: 'montaz-momenty',
    sections: [{ heading: 'Rozpoznaj silnik', bullets: [
      '5.0/5.7 Vortec 1996–2000: śruby 3/8-16, moment 15 → 30 N·m etapami, środek do gwintów GM 12345493 (manual 1999).',
      '4.3/5.0/5.7 TBI 1988–1995: wtórne zestawienie podaje środkowe 35 N·m i skrajne 27 N·m — NIEPEWNOŚĆ, potwierdź w manualu rocznika.',
      '7.4 Vortec L29: szpilki z nakrętkami 30 N·m, śruba środkowa 54 N·m. 7.4 TBI: wtórnie 54 N·m, potwierdź.',
      'Niepewny rocznika/silnika? VIN i RPO rozstrzygają szybciej niż zgadywanie po wyglądzie.',
    ] }],
    links: [
      { href: '/narzedzia/rpo', label: 'Dekoder RPO' },
      { href: '/momenty-dokrecania', label: 'Momenty dokręcania' },
      { href: '/silniki', label: 'Karty silników' },
    ],
    answers: [
      { label: 'Montaż i momenty w praktyce', next: 'C9' },
      { label: 'Plan: Vortec 5.0/5.7', next: 'R1' },
      { label: 'Plan: TBI / 4.3', next: 'R2' },
      { label: 'Plan: big block 7.4', next: 'R3' },
    ],
    sources: [SRC_MANUAL57, SRC_MANUAL74, SRC_TBI],
  },
  A8: {
    id: 'A8', kind: 'question', title: 'Czy mogę jeździć z urwaną śrubą?', short: 'Krótko zwykle tak, docelowo nie: spaliny, sonda, sąsiednie śruby i przegląd.',
    sections: [{ heading: 'Uczciwa ocena', bullets: [
      'Jedna urwana śruba skrajna i lekkie tykanie na zimno: auto zwykle jeździ, ale szczelina rośnie, sąsiednie śruby biorą większe obciążenie i kolejne pękają.',
      'Zapach spalin w kabinie, głośny wydech, P0420/P0171, sadza na przewodach świec: naprawiaj teraz, nie „po sezonie”. Spaliny w kabinie to zagrożenie zdrowia.',
      'W Polsce nieszczelny wydech i świecący MIL to problem na badaniu technicznym; hałas też ma granice.',
      'Nie dokręcaj pozostałych śrub „mocniej, żeby docisnęło” — skrzywisz kołnierz i urwiesz następną.',
    ] }],
    answers: [
      { label: 'Potwierdź, że to kolektor', next: 'C1' },
      { label: 'Plan naprawy Vortec', next: 'R1' },
      { label: 'Mity i realia w Polsce', next: 'O3' },
    ],
    sources: [SRC_FORUM],
  },
  C1: {
    id: 'C1', kind: 'check', title: 'Potwierdzenie wycieku: oględziny, sadza, papier', short: 'Zimny silnik, latarka i pasek papieru przy kołnierzu — bez rozbierania.',
    graphic: 'kolektor-urwana',
    sections: [
      { heading: 'Oględziny na zimno', steps: [
        'Latarka i lusterko: policz łby śrub po obu stronach, zwłaszcza skrajne przy grodzi. Brak łba albo śruba krótsza od sąsiadek = urwana.',
        'Sadza czarna smuga przy kołnierzu, na osłonach świec albo na głowicy wskazuje miejsce wycieku.',
        'Sprawdź też flanszę rury i rurkę EGR (lewa strona 5.7) — ciekną podobnie.',
      ] },
      { heading: 'Test papieru', steps: [
        'Zimny rozruch, pasek papieru trzymany szczypcami przy kołnierzu: trzepotanie w rytmie cylindra = wyciek. Trzymaj z dala od paska i wentylatora.',
        'Po kilku minutach powtórz: wyciek kolektora zwykle cichnie na ciepło, popychacze nie.',
      ] },
    ],
    links: [{ href: '/poradniki/evap-wydech', label: 'Przewodnik: EVAP i wydech' }],
    answers: [
      { label: 'Urwana śruba skrajna — demontaż', next: 'C2' },
      { label: 'Cieknie flansza rury', next: 'C10' },
      { label: 'To chyba nie kolektor (popychacze)', next: 'A1' },
    ],
    sources: [SRC_FORUM],
  },
  C2: {
    id: 'C2', kind: 'check', title: 'Demontaż kolektora bez urywania kolejnych śrub', short: 'Dostęp, ciepło, 6 kątów, powolny moment i plan na urwaną śrubę.',
    sections: [
      { heading: 'Przygotowanie', steps: [
        'Kup przed robotą: uszczelkę, komplet nowych śrub, nakrętki flanszy i penetrant. Stare śruby nie wracają.',
        'Odłącz akumulator. Zdejmij przewody świec z osłonami, oznacz kolejność; lewa strona 5.7: rurka EGR i złącze sondy, prawa: miarka oleju wg procedury manuala.',
        'Flanszę rury odkręcaj na ciepło/palnikiem i penetrantem (C10) — to ona najczęściej trzyma kolektor.',
      ] },
      { heading: 'Odkręcanie śrub kołnierza', steps: [
        'Nasadka 6-kątna, najlepiej przegubowa, długie ramię dla kontroli, druga ręka podpiera głowę grzechotki — siła boczna urywa śruby (rada forum).',
        'Moment przykładaj powoli i rosnąco. Śruba, która ruszyła, czasem warto cofnąć i ruszyć ponownie, dokładając penetrantu w powstałą szczelinę.',
        'Skrajne śruby przy grodzi mają najgorszy dostęp: nadkole/wkładka błotnika zdjęta od strony koła często daje prostą linię na nasadkę.',
        'Urwana śruba nie kończy roboty: zdejmij kolektor na pozostałych, kikut wyciągniesz na odsłoniętej głowicy (A4/A5).',
      ] },
    ],
    partIds: ['uszczelka-vortec', 'sruby-kolektora'],
    toolNames: ['Penetrant do zapieczonych śrub', 'Nasadka 6-kątna przegubowa + długa grzechotka'],
    answers: [
      { label: 'Kikut wystaje', next: 'A4' },
      { label: 'Kikut na równo / poniżej', next: 'A5' },
      { label: 'Kolektor zdjęty: płaskość i uszczelka', next: 'C8' },
    ],
    sources: [SRC_MANUAL57, SRC_FORUM],
  },
  C3: {
    id: 'C3', kind: 'check', title: 'Wystający kikut: szczypce albo dwie nakrętki', short: 'Ciepło wokół, chwyt nisko przy głowicy, kołysanie zamiast szarpania.',
    sections: [{ heading: 'Procedura', steps: [
      'Oczyść kikut szczotką drucianą, penetrant na gwint przy głowicy, odczekaj.',
      'Podgrzej głowicę wokół kikuta palnikiem (nie sam kikut do czerwoności) — żeliwo głowicy rozszerza się i puszcza korozję. Osłoń przewody, gaśnica obok.',
      'Szczypce zaciskowe chwytaj jak najniżej, przy samej głowicy, i kołysz kikut małymi ruchami w obie strony, dokładając penetrantu.',
      'Wystający gwint: nakręć dwie nakrętki, skontruj je i wykręcaj kluczem za dolną.',
      'Kikut się ukręca albo szczypce niszczą go do poziomu głowicy: stop, przejdź do spawania nakrętki (C4), póki jest do czego spawać.',
    ] }],
    toolNames: ['Szczypce zaciskowe (morsy)', 'Palnik MAP / tlenowo-paliwowy', 'Penetrant do zapieczonych śrub'],
    answers: [
      { label: 'Nie idzie: spawanie nakrętki', next: 'C4' },
      { label: 'Wyszedł: gwint i montaż', next: 'C7' },
    ],
    sources: [SRC_FORUM],
  },
  C4: {
    id: 'C4', kind: 'check', title: 'Spawanie nakrętki na kikut (MIG)', short: 'Najpewniejsza metoda na równo z głowicą; ciepło spawu zrywa korozję gwintu.',
    graphic: 'spawanie-nakretki',
    level: 'z narzędziami',
    sections: [
      { heading: 'Przygotowanie', steps: [
        'Odłącz akumulator, masę spawarki zapnij na blok/głowicę jak najbliżej kikuta. Osłoń wiązki, przewody paliwowe i świec blachą/kocem spawalniczym.',
        'Kikut oczyść do gołego metalu. Nakrętka o rozmiar większa od kikuta (np. pod klucz 14–17 mm dla śruby 3/8 cala), najlepiej nieocynkowana albo oczyszczona z cynku.',
      ] },
      { heading: 'Spawanie', steps: [
        'Kikut poniżej powierzchni: nadbuduj go krótkimi punktami spawu, z przerwami na ostygnięcie poniżej czerwoności, aż wystanie.',
        'Ustaw nakrętkę nad kikutem i spawaj przez jej środek, wysokim prądem, do pełnego przetopienia z kikutem. Słaby, „zimny” spaw ukręci się przy pierwszej próbie.',
        'Odczekaj, aż kolor zniknie, ale metal jest jeszcze ciepły; penetrant na gwint przy głowicy (uwaga na płomień i dym).',
        'Odkręcaj kluczem, kołysząc w obie strony. Nakrętka odpadła: oczyść i powtórz — to normalne, czasem za drugim/trzecim razem.',
      ] },
    ],
    toolNames: ['Spawarka MIG'],
    answers: [
      { label: 'Wyszedł: gwint i montaż', next: 'C7' },
      { label: 'Brak dostępu/spawarki: wiercenie', next: 'C5' },
      { label: 'Bezpieczeństwo spawania', next: 'O4' },
    ],
    sources: [SRC_FORUM],
  },
  C5: {
    id: 'C5', kind: 'check', title: 'Wiercenie kikuta: pilot i lewe wiertła', short: 'Oś, głębokość i cierpliwość decydują, czy gwint głowicy przeżyje.',
    graphic: 'wiercenie-lewe',
    level: 'z narzędziami',
    sections: [{ heading: 'Procedura', steps: [
      'Spiłuj/wyrównaj czoło kikuta, punktak dokładnie w środku. Mimośrodowy start to najczęstszy sposób zniszczenia gwintu głowicy.',
      'Pilot małym wiertłem kobaltowym, prostopadle do głowicy; przy grodzi użyj wiertarki kątowej, nie wierć pod kątem „bo inaczej się nie da”.',
      'Przechodź na większe lewe wiertła stopniowo, z olejem do cięcia i wycofywaniem wiórów. Lewe wiertło często wykręca kikut samo.',
      'Kontroluj głębokość ogranicznikiem: otwór śruby nie jest nieskończony, za nim bywa kanał wodny albo dolot. Porównaj długość wyjętej śruby sąsiedniej.',
      'Została cienka ścianka kikuta: podejdź punktakiem/dłutkiem i wyłuskaj resztę gwintu, potem oczyść gwintownikiem (C7).',
    ] }],
    toolNames: ['Lewe wiertła kobaltowe (zestaw)'],
    answers: [
      { label: 'Resztka wyszła: gwint', next: 'C7' },
      { label: 'Wykrętak jako ostatni krok', next: 'C6' },
      { label: 'Wiertło uciekło z osi / gwint zniszczony', next: 'C7' },
    ],
    sources: [SRC_FORUM, SRC_THREAD],
  },
  C6: {
    id: 'C6', kind: 'check', title: 'Wykrętak easy-out: użyteczny i zdradliwy', short: 'Twardy i kruchy: urwany w kikucie zamienia naprawę w zdjęcie głowicy.',
    sections: [{ heading: 'Zasady', bullets: [
      'Wykrętak stożkowy rozpiera kikut w gwincie głowicy — im mocniej kręcisz, tym mocniej kikut siedzi. Na zapieczone śruby kolektora to często zły wybór.',
      'Forum zna przypadki urwanego bita Torx/wykrętaka w kikucie: potem nie wierci zwykłe wiertło, zostaje spawanie albo głowica na stół.',
      'Jeśli używasz: otwór pilotowy jak największy bez niszczenia gwintu, wykrętak prosty (nie spiralny) dobrej jakości, moment ręcznie i bez przedłużek, ciepło wcześniej.',
      'Czujesz, że wykrętak się skręca zamiast ruszać kikut: wycofaj się i wróć do spawania nakrętki albo wiercenia na ściankę.',
    ] }],
    toolNames: ['Wykrętaki śrub (easy-out) — ostrożnie'],
    answers: [
      { label: 'Lepiej: spawanie nakrętki', next: 'C4' },
      { label: 'Lepiej: wiercenie lewymi wiertłami', next: 'C5' },
      { label: 'Wykrętak urwany w środku', next: 'R4' },
    ],
    sources: [SRC_FORUM],
  },
  C7: {
    id: 'C7', kind: 'check', title: 'Gwint w głowicy: czyszczenie albo wkładka', short: 'Nowa śruba ma wchodzić ręką na pełną głębokość, zanim weźmiesz klucz.',
    sections: [
      { heading: 'Czyszczenie', steps: [
        'Gwintownik/przecinak gwintu 3/8-16 (small block) z olejem, cofaj co kilka obrotów i wydmuchuj wióry — manual GM podkreśla usuwanie wiórów przy naprawie gwintu.',
        'Test: nowa śruba wkręca się palcami lekko na pełną głębokość. Opór = resztka kikuta albo uszkodzony gwint, nie „dociągnie się kluczem”.',
      ] },
      { heading: 'Wkładka gwintowa', steps: [
        'Gwint wyrwany albo przewiercony: zestaw wkładek 3/8-16, wiertło i gwintownik wyłącznie wg instrukcji zestawu (manual GM s. 6-181).',
        'Wkładka ma być równo z powierzchnią lub do jednego obrotu poniżej; czop wkładki odłam i wyjmij, nie zostawiaj w otworze.',
        'Po wkładce moment montażowy jak dla oryginału, nie większy.',
      ] },
    ],
    partIds: ['helicoil-38'],
    toolNames: ['Gwintownik 3/8-16 + pokrętło'],
    answers: [
      { label: 'Gwint dobry: kolektor i uszczelka', next: 'C8' },
      { label: 'Montaż i momenty', next: 'C9' },
    ],
    sources: [SRC_THREAD],
  },
  C8: {
    id: 'C8', kind: 'check', title: 'Kolektor: płaskość, pęknięcia, uszczelka', short: 'Krzywy kołnierz urwie nowe śruby; sprawdź liniałem, zanim złożysz.',
    graphic: 'montaz-momenty',
    sections: [
      { heading: 'Kontrola kolektora', bullets: [
        'Liniał na kołnierzu i szczelinomierz: dla 5.0/5.7 manual dopuszcza maks. 0,25 mm kołnierz-do-kołnierza i 0,05 mm na pojedynczym kołnierzu.',
        'Pęknięcia między kanałami, nadżerki i wykruszenia przy otworach: kolektor do wymiany albo planowania w warsztacie, nie do „dociskania” śrubami.',
        'Powierzchnie głowicy i kolektora czyste, bez resztek starej uszczelki; nie rysuj żeliwa ostrym narzędziem.',
      ] },
      { heading: 'Uszczelka', bullets: [
        'Zawsze nowa. Vortec 5.0/5.7: Fel-Pro MS 94054 (GM 12550033, MAHLE MS16093); zestaw ze śrubami MSB 94054.',
        '7.4: manual każe wytłoczenie „7.4” od strony kolektora i zakazuje szczeliwa na uszczelki kompozytowe.',
        'Silikon RTV na kołnierz wydechowy nie zastępuje uszczelki i wypala się — nie stosuj jako naprawy.',
      ] },
    ],
    partIds: ['uszczelka-vortec', 'uszczelka-74', 'kolektor-zamienny'],
    toolNames: ['Liniał precyzyjny + szczelinomierz'],
    answers: [
      { label: 'Montaż i momenty', next: 'C9' },
      { label: 'Flansza rury przy okazji', next: 'C10' },
    ],
    sources: [SRC_MANUAL57, SRC_MANUAL74, SRC_PARTS],
  },
  C9: {
    id: 'C9', kind: 'check', title: 'Montaż: kolejność, moment, threadlock czy anti-seize', short: 'Etapami od środka, na zimno, momentem z manuala — nie na czucie.',
    graphic: 'montaz-momenty',
    sections: [
      { heading: 'Montaż', steps: [
        'Wszystkie śruby najpierw wkręć palcami do oporu, kolektor ma leżeć płasko bez napinania.',
        'Dokręcaj od środka na zewnątrz etapami: Vortec 5.0/5.7 najpierw 15 N·m, potem 30 N·m. TBI i 7.4 wg A7.',
        'Osłony przewodów świec i wsporniki wróć na swoje miejsca; rurkę EGR (5.7 lewa) dokręć 30 N·m.',
        'Po pierwszym pełnym nagrzaniu i ostygnięciu sprawdź moment jeszcze raz na zimno.',
      ] },
      { heading: 'Threadlock kontra anti-seize — uczciwie', body: [
        'Manual GM 1999 dla 5.0/5.7 każe środek do gwintów GM 12345493. Wielu właścicieli stosuje anti-seize, żeby następny demontaż był łatwiejszy. To świadome odejście od manuala: smar zmniejsza tarcie, więc przy tym samym momencie docisk rośnie. Jeśli wybierasz anti-seize, nie przekraczaj momentu z manuala i licz się z tym, że śruba może się luzować od cykli cieplnych — kontroluj po nagrzaniu. Na szpilki flanszy rury anti-seize i mosiężne nakrętki są standardową praktyką forum.',
      ] },
    ],
    partIds: ['threadlock-gm', 'anti-seize', 'sruby-kolektora'],
    toolNames: ['Klucz dynamometryczny 10–60 N·m'],
    answers: [
      { label: 'Sonda, EGR i przewody świec przy kolektorze', next: 'C11' },
      { label: 'Plan Vortec 5.0/5.7', next: 'R1' },
      { label: 'Zapobieganie na przyszłość', next: 'O2' },
    ],
    sources: [SRC_MANUAL57, SRC_MANUAL74, SRC_TBI, SRC_FORUM],
  },
  C10: {
    id: 'C10', kind: 'check', title: 'Flansza rury Y: szpilki, doniczka, mosiężne nakrętki', short: 'Ciepło i penetrant działają tu lepiej niż przy głowicy; moment 64 N·m (1999).',
    sections: [{ heading: 'Procedura', steps: [
      'Penetrant na nakrętki, czas i ciepło palnika tlenowo-paliwowego; sam propan zwykle nie wystarcza (forum).',
      'Nakrętka urwała szpilkę: kolektor na stół, resztkę wyciągnij ciepłem/spawaniem albo przewierć i załóż nową szpilkę o zmierzonym gwincie.',
      'Nowa doniczka/uszczelka flanszy, szpilki z anti-seize, nakrętki mosiężne — nie korodują do szpilek jak stalowe.',
      'Dokręcaj równomiernie na krzyż; benzyna 1999: 64 N·m wg manuala. Mosiądz jest miększy od stali: nie przekraczaj momentu.',
    ] }],
    partIds: ['szpilki-flanszy', 'uszczelka-flanszy'],
    toolNames: ['Palnik MAP / tlenowo-paliwowy', 'Penetrant do zapieczonych śrub'],
    answers: [
      { label: 'Kolektor też do zdjęcia', next: 'C2' },
      { label: 'Zapobieganie', next: 'O2' },
    ],
    sources: [SRC_MANUAL_EXH, SRC_FORUM],
  },
  C11: {
    id: 'C11', kind: 'check', title: 'Przy kolektorze: sonda, EGR, przewody świec', short: 'Rurka EGR i sonda potrafią udawać albo komplikować naprawę kolektora.',
    sections: [{ heading: 'Sprawdź przy okazji', bullets: [
      'Rurka EGR do lewego kolektora 5.7: nakrętka 30 N·m; zapieczona rurka pęka przy demontażu — ciepło i cierpliwość, szczegóły w przewodniku EGR.',
      'Sonda przed katalizatorem: gwint w kolektorze/rurze smaruj wyłącznie pastą do sond (nie zwykłym anti-seize na końcówkę pomiarową), moment wg karty sondy.',
      'Przewody świec bez osłon termicznych po naprawie kolektora szybko się topią i dają misfire — wróć osłony blaszane.',
      'Po naprawie skasuj kody i zrób cykl jazdy: P0420/P0171 od wycieku powinny nie wracać (przewodnik EVAP i wydechu).',
    ] }],
    links: [
      { href: '/poradniki/egr', label: 'Przewodnik: EGR' },
      { href: '/poradniki/evap-wydech', label: 'Przewodnik: EVAP i wydech' },
      { href: '/poradniki/zaplon', label: 'Przewodnik: zapłon' },
    ],
    partIds: ['oslony-swiec'],
    answers: [
      { label: 'Montaż kolektora', next: 'C9' },
      { label: 'Plan Vortec', next: 'R1' },
    ],
    sources: [SRC_MANUAL57, SRC_FORUM],
  },
  R1: {
    id: 'R1', kind: 'solution', title: 'Plan: Vortec 5.0/5.7 (1996–2000)', short: 'Uszczelka MS 94054, nowe śruby 3/8-16, moment 15 → 30 N·m, threadlock GM.',
    sections: [{ heading: 'Plan w punktach', steps: [
      'Potwierdź wyciek i urwaną śrubę (C1), kup uszczelkę i śruby przed demontażem.',
      'Zdejmij kolektor wg C2; kikut wyciągnij szczypcami (C3), spawaniem nakrętki (C4) albo lewymi wiertłami (C5).',
      'Gwint oczyść lub napraw wkładką (C7), płaskość kolektora sprawdź liniałem (C8).',
      'Nowa uszczelka, środek do gwintów GM 12345493, dokręcanie od środka: 15 N·m, potem 30 N·m. Flansza rury 64 N·m (1999), rurka EGR 30 N·m.',
      'Kontrola po cyklu cieplnym, kasowanie kodów i cykl jazdy (C11).',
    ] }],
    partIds: ['uszczelka-vortec', 'uszczelka-sruby-zestaw', 'threadlock-gm'],
    links: [{ href: '/poradniki/evap-wydech', label: 'Przewodnik: EVAP i wydech' }],
    answers: [
      { label: 'Zapobieganie', next: 'O2' },
      { label: 'Nie idzie: plan awaryjny', next: 'R4' },
    ],
    sources: [SRC_MANUAL57, SRC_PARTS],
  },
  R2: {
    id: 'R2', kind: 'solution', title: 'Plan: TBI 4.3/5.0/5.7 (1988–1995)', short: 'Ta sama ekstrakcja; momenty wtórne 35/27 N·m potwierdź w manualu rocznika.',
    sections: [{ heading: 'Plan w punktach', steps: [
      'Ekstrakcja jak w Vortec: C2–C7. Small block i 4.3 mają gwint 3/8-16.',
      'Momenty z wtórnego zestawienia: śruby środkowe 26 lb ft (35 N·m), skrajne 20 lb ft (27 N·m) — NIEPEWNOŚĆ: potwierdź w manualu swojego rocznika przed montażem.',
      'Uszczelka wg silnika: 4.3 m.in. Fel-Pro MS 95842 (katalog sesji), V8 dobierz po roczniku/VIN, nie z pamięci.',
      'Starsze auta mają więcej korozji flanszy i wsporników osprzętu na śrubach kolektora — fotografuj kolejność podkładek i wsporników.',
    ] }],
    partIds: ['uszczelka-43', 'sruby-kolektora'],
    links: [{ href: '/poradniki/tbi', label: 'Przewodnik: TBI 1988–1995' }],
    answers: [
      { label: 'Zapobieganie', next: 'O2' },
      { label: 'Nie idzie: plan awaryjny', next: 'R4' },
    ],
    sources: [SRC_TBI, SRC_PARTS, SRC_FORUM],
  },
  R3: {
    id: 'R3', kind: 'solution', title: 'Plan: big block 7.4 (TBI i Vortec L29)', short: 'Szpilki z nakrętkami zamiast śrub; L29: 30 N·m, śruba środkowa 54 N·m.',
    sections: [{ heading: 'Plan w punktach', steps: [
      '7.4 Vortec trzyma kolektor szpilkami z nakrętkami i osłonami świec na tych samych szpilkach — urwana nakrętka to inny problem niż urwana śruba small blocka.',
      'Momenty L29 (manual 1999): nakrętka 30 N·m, szpilka 30 N·m, śruba środkowa 54 N·m. TBI 7.4 wtórnie 54 N·m — potwierdź w manualu.',
      'Uszczelka nowa, wytłoczenie „7.4” od kolektora, bez szczeliwa na kompozyt; forum chwali MLS MAHLE MS16091 (opinia użytkowników).',
      'Mosiężne nakrętki tylko na flanszę rury; na kołnierz głowicy 7.4 forum odradza mosiądz i ostrzega przed słabą nierdzewką przy tym momencie.',
      'Dostęp jest ciasny: świece i osłony zdejmij przed kolektorem, rurka EGR potrafi trzymać całość.',
    ] }],
    partIds: ['uszczelka-74', 'szpilki-flanszy'],
    links: [{ href: '/silniki', label: 'Karty silników' }],
    answers: [
      { label: 'Zapobieganie', next: 'O2' },
      { label: 'Nie idzie: plan awaryjny', next: 'R4' },
    ],
    sources: [SRC_MANUAL74, SRC_TBI, SRC_FORUM],
  },
  R4: {
    id: 'R4', kind: 'solution', title: 'Plan awaryjny: kikut nie wychodzi', short: 'Urwany wykrętak, brak dostępu albo zniszczony gwint: warsztat i głowica.',
    level: 'warsztat',
    sections: [{ heading: 'Opcje w kolejności kosztów', steps: [
      'Spawacz z MIG/TIG i doświadczeniem w kikutach: często wyciąga to, czego nie ruszyły wiertła, bez zdjęcia głowicy. Umów zakres i odpowiedzialność za gwint przed pracą.',
      'Wiertarka kątowa i prowadnica wiercenia pod kolektor: gdy problemem jest tylko dostęp przy grodzi.',
      'Zdjęcie głowicy: frezarka/EDM w zakładzie obróbki, przy okazji planowanie i uszczelka głowicy. Drogo, ale pewnie — zwłaszcza przy urwanym wykrętaku w środku.',
      'Adaptery „broken bolt” znane z LS nie mają odpowiednika plug-and-play dla small blocka GMT400 wg forum; dodatkowy otwór w głowicy nie zastąpi naprawy gwintu.',
      'Nie jeździj z kolektorem trzymanym na dwóch śrubach i silikonie — to nie jest plan, tylko odkładanie większej awarii.',
    ] }],
    links: [
      { href: '/poradniki/gdzie-kupic', label: 'Gdzie kupić części' },
      { href: '/poradniki/zamiennosc', label: 'Przewodnik: zamienność części' },
    ],
    answers: [
      { label: 'Wróć do spawania nakrętki', next: 'C4' },
      { label: 'Mity i realia w Polsce', next: 'O3' },
    ],
    sources: [SRC_FORUM],
  },
  O1: {
    id: 'O1', kind: 'info', title: 'Dlaczego śruby kolektora pękają', short: 'Rozszerzalność wzdłużna żeliwa, korozja gwintu i cykle cieplne.',
    graphic: 'kolektor-urwana',
    sections: [{ heading: 'Mechanizm', body: [
      'Żeliwny kolektor nagrzewa się szybciej i mocniej niż głowica i rośnie wzdłuż niej. Śruby skrajne, najdalej od środka, dostają największe przemieszczenie i pracują na ścinanie/zginanie przy każdym cyklu. Do tego korozja gwintu w głowicy i wcześniejsze dokręcanie „na czucie” albo na sucho skorodowanych śrub. Dlatego pęka zwykle skrajna, często tylna po stronie kierowcy, gdzie przy grodzi jest najgoręcej i najgorszy dostęp.',
      'Wniosek praktyczny: nowe śruby, czysty gwint, moment z manuala i płaski kołnierz znaczą więcej niż „mocniejsze” śruby dokręcone mocniej.',
    ] }],
    answers: [
      { label: 'Zapobieganie', next: 'O2' },
      { label: 'Potwierdź wyciek u siebie', next: 'C1' },
    ],
    sources: [SRC_FORUM, SRC_MANUAL57],
  },
  O2: {
    id: 'O2', kind: 'info', title: 'Zapobieganie: żeby nie wracać za rok', short: 'Nowe śruby, czysty gwint, moment, kontrola po cyklu i mosiądz na flanszy.',
    sections: [{ heading: 'Zasady', bullets: [
      'Nowe śruby kompletami, gwint głowicy oczyszczony, moment etapami od środka i kontrola na zimno po pierwszym nagrzaniu.',
      'Płaski kolektor: skrzywiony kołnierz planuj albo wymień, zamiast dociskać śrubami.',
      'Flansza rury: anti-seize na szpilki i mosiężne nakrętki; kołnierz głowicy wg manuala (threadlock) albo świadomie anti-seize z kontrolą luzowania (C9).',
      'Szpilki/stud kit zamiast śrub ułatwia montaż uszczelki i następny demontaż, ale zmienia docisk — stosuj moment producenta zestawu, nie zgaduj.',
      'Headers z cienkim kołnierzem nie są lekarstwem na urwane śruby: krótsze śruby i inne momenty, a problem kikuta w głowicy zostaje ten sam.',
      'Raz w roku, na zimno: latarka na skrajne śruby i sadzę przy kołnierzu. Wczesne tykanie to tania naprawa, późne to ekstrakcja.',
    ] }],
    partIds: ['sruby-kolektora', 'szpilki-flanszy', 'anti-seize'],
    answers: [
      { label: 'Montaż krok po kroku', next: 'C9' },
      { label: 'Mity i Polska', next: 'O3' },
    ],
    sources: [SRC_MANUAL57, SRC_FORUM],
  },
  O3: {
    id: 'O3', kind: 'info', title: 'Mity i realia w Polsce', short: 'Części po numerze, spawacz zamiast wykrętaka, badanie techniczne.',
    sections: [{ heading: 'Mity', bullets: [
      '„WD-40 przez tydzień i samo wyjdzie”: penetrant pomaga flanszy, do gwintu w głowicy zwykle nie dociera przed ruszeniem śruby.',
      '„Easy-out załatwi sprawę”: na zapieczonej śrubie kolektora częściej urywa się w środku i blokuje wiercenie.',
      '„Dokręć mocniej, to przestanie tykać”: skrzywisz kołnierz i urwiesz kolejną śrubę.',
      '„Silikon wysokotemperaturowy zamiast uszczelki”: wypala się i wraca jako większy wyciek.',
    ] }, { heading: 'Polska', bullets: [
      'Uszczelki i śruby kupuj po numerze (MS 94054 i zamienniki) w sklepach z częściami USA albo przez Amazon z linków w przewodniku; dobór potwierdź po VIN.',
      'Dobry spawacz MIG z doświadczeniem w kikutach jest w Polsce zwykle tańszy niż zestaw wykrętaków i zdjęcie głowicy po ich urwaniu — umów się przed rozebraniem auta.',
      'Nieszczelny wydech, hałas i MIL to ryzyko na badaniu technicznym; spaliny w kabinie to powód do naprawy od razu.',
    ] }],
    links: [
      { href: '/poradniki/gdzie-kupic', label: 'Gdzie kupić części' },
      { href: '/poradniki/zakup-w-polsce', label: 'Przewodnik: zakup GMT400 w Polsce' },
    ],
    answers: [
      { label: 'Plan awaryjny / warsztat', next: 'R4' },
      { label: 'Zapobieganie', next: 'O2' },
    ],
    sources: [SRC_FORUM, SRC_PARTS],
  },
  O4: {
    id: 'O4', kind: 'info', title: 'Bezpieczeństwo pracy przy kolektorze', short: 'Ciepło, spaliny, spawarka, podstawki i przewody paliwowe.',
    sections: [{ heading: 'Zasady', bullets: [
      'Zimny silnik do demontażu; rozgrzany kolektor parzy długo po zgaszeniu. Rękawice i okulary przy wierceniu, szczotce drucianej i spawaniu.',
      'Spaliny: nie pracuj przy pracującym silniku w zamkniętym garażu. Test papieru rób krótko i przy wentylacji.',
      'Palnik i MIG: odłącz akumulator, masa spawarki blisko kikuta, osłoń przewody paliwowe, wiązki, przewody świec i plastikowe nadkole; gaśnica w zasięgu, nie w bagażniku.',
      'Penetrant i odtłuszczacze są łatwopalne: nie psikaj na rozgrzany kolektor ani tuż przed spawaniem.',
      'Praca od spodu tylko na podstawkach na twardym podłożu, koła zabezpieczone; rura Y jest ciężka i ostra na krawędziach.',
      'Cynk z ocynkowanych nakrętek przy spawaniu daje szkodliwe opary: wybieraj nakrętki nieocynkowane albo oczyść cynk i wentyluj.',
    ] }],
    answers: [
      { label: 'Demontaż krok po kroku', next: 'C2' },
      { label: 'Spawanie nakrętki', next: 'C4' },
    ],
    sources: [SRC_FORUM, SRC_MANUAL57],
  },
  O5: {
    id: 'O5', kind: 'info', title: 'Zestaw narzędzi na tę robotę', short: 'Minimum do demontażu i ekstrakcji bez improwizacji w połowie pracy.',
    sections: [{ heading: 'Zestaw', bullets: [
      'Nasadki 6-kątne (w tym przegubowe), długie ramię, klucz dynamometryczny 10–60 N·m.',
      'Penetrant, szczotka druciana, palnik MAP albo tlenowo-paliwowy, gaśnica.',
      'Ekstrakcja: szczypce zaciskowe, MIG albo lewe wiertła kobaltowe z wiertarką kątową; wykrętaki tylko świadomie.',
      'Gwint: gwintownik 3/8-16, ewentualnie zestaw wkładek; liniał i szczelinomierz do płaskości.',
      'Części przed robotą: uszczelka, nowe śruby, nakrętki flanszy, doniczka, środek do gwintów.',
    ] }],
    toolNames: ['Nasadka 6-kątna przegubowa + długa grzechotka', 'Lewe wiertła kobaltowe (zestaw)', 'Klucz dynamometryczny 10–60 N·m'],
    answers: [
      { label: 'Demontaż', next: 'C2' },
      { label: 'Który silnik i moment', next: 'A7' },
    ],
    sources: [SRC_FORUM, SRC_MANUAL57],
  },
};
