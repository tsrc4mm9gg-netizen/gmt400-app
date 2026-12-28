import type { GuideGraphic, GuideNode, GuidePart, GuideTool, GuideValue } from './guide-tree';

/**
 * Przewodnik: konwersje grille i deski rozdzielczej GMT400 — praktyczna
 * zamienność i montaż. Granica: historia, oś czasu i rozpoznanie wersji są
 * w /poradniki/historia-wersje-konwersje — tu tylko „co pasuje, co trzeba
 * dokupić, co wymaga cięcia/wiercenia i jak nie zrobić sobie krzywdy”.
 * Fakty: manuale GM otwarte w sesji 25.12.2026 (1999 C/K SM tom 4: SIR
 * cautions w przedmowie, grille 5 śrub górnych s. 8-982; wartości SIR/IP
 * zweryfikowane wcześniej w przewodniku wnętrza z tego samego tomu),
 * forum gmt400.com streszczone własnymi słowami (grille Chevy↔GMC, różnice
 * lamp narożnych, front clip Escalade/Denali, wymiana deski 95+),
 * źródła PL o tabliczce znamionowej/VIN otwarte w sesji (informacje
 * ogólne, nie porada prawna). Części: wyłącznie wyszukiwanie Amazon
 * przez centralny helper affiliate (tag tylko dla rynku, dla którego go ustawiono), bez ASIN i bez cen. Niepewności oznaczone wprost.
 */

export const KONWERSJE_GRAPHICS: Record<string, GuideGraphic> = {
  'grille-generacje': {
    id: 'grille-generacje', src: '/konwersje-grille-deska-illustrations/grille-generacje.svg',
    alt: 'Schemat blueprint pięciu przodów GMT400: quad sealed beam, pojedyncze sealed beam, composite z kierunkami w zderzaku oraz warianty mieszane',
    plate: 'Plansza 1', view: 'Grille: sealed beam, quad i composite',
    caption: 'Schemat poglądowy (ilustracja techniczna, nie zdjęcie, bez logo producenta). O zamienności decyduje typ reflektorów i miejsce kierunkowskazów, nie sama skorupa grille.',
    legend: ['Quad sealed beam 1988–1989: cztery małe reflektory, kierunki w grille', 'Pojedyncze sealed beam: wersje bazowe W/T i Cheyenne przez całą produkcję', 'Composite 1990+: żarówki 9005/9006; od 1994 kierunki schodzą do zderzaka', 'Grille 1994–1998 jest wysunięty; bez fillera pod nim zostaje szczelina'],
  },
  'core-support-filler': {
    id: 'core-support-filler', src: '/konwersje-grille-deska-illustrations/core-support-filler.svg',
    alt: 'Schemat blueprint pasa przedniego GMT400 z otworami mocowań, oddzielonej skorupy grille, panelu wypełniającego i wsporników zderzaka',
    plate: 'Plansza 2', view: 'Core support, filler i wsporniki',
    caption: 'Schemat poglądowy (ilustracja techniczna, nie zdjęcie). Pas przedni (core support) zwykle zostaje; konwersję robią filler, wsporniki wewnętrzne zderzaka, lampy narożne i wiązka.',
    legend: ['Core support: porównaj otwory pod reflektory i grille przed zakupem', 'Filler środkowy + narożne: dobierane pod generację grille, nie pod rocznik auta', 'Wsporniki wewnętrzne zderzaka różnią się między generacjami grille', 'Lampy narożne: inne Chevy/GMC i inne 1988–1993 / 1994–1998'],
  },
  'deska-generacje': {
    id: 'deska-generacje', src: '/konwersje-grille-deska-illustrations/deska-generacje.svg',
    alt: 'Schemat blueprint dwóch desek rozdzielczych GMT400: kanciastej 1988-1994 i zaokrąglonej 1995-1998 z zegarami, konsolą środkową, schowkiem i kierownicą',
    plate: 'Plansza 3', view: 'Deska 1988–1994 kontra 1995–1998',
    caption: 'Schemat poglądowy (ilustracja techniczna, nie zdjęcie). Deska 1995+ jest zaokrąglona, radio i HVAC są w konsoli środkowej, a od 1997 prawa strona kryje poduszkę pasażera. Fizycznie deska wejdzie, elektryka jest problemem.',
    legend: ['1988–1994: kanciasta, radio z boku, zegary i przełączniki starego typu', '1995–1996: zaokrąglona, poduszka tylko kierowcy', '1997–1999/2000: poduszka także pasażera, inna prawa strona deski', 'Przez granicę 1994/95: wiązka kabiny, zegary, HVAC i kolumna jako komplet dawcy'],
  },
  'escalade-clip': {
    id: 'escalade-clip', src: '/konwersje-grille-deska-illustrations/escalade-clip.svg',
    alt: 'Schemat blueprint front clipu Escalade i Denali GMT400: zaokrąglona fascia z lampami, maska, błotnik i zderzak oddzielone od nadwozia',
    plate: 'Plansza 4', view: 'Front clip Escalade/Denali 1999–2000',
    caption: 'Schemat poglądowy (ilustracja techniczna, nie zdjęcie, bez logo producenta). To nie wymiana grille, tylko całego przodu: fascia, lampy, maska, błotniki, zderzak ze wzmocnieniem i wspornikami.',
    legend: ['Komplet: grille/fascia, reflektory, kierunki, maska, błotniki, zderzak', 'Core support zwykle zostaje; potrzebny adapter zamka maski do grille', 'Błotniki dawcy mają otwory pod cladding/listwy — zostają albo szpachlujesz', 'Różnica Escalade vs Denali to głównie grille i emblematy, nie konstrukcja'],
  },
};

export const KONWERSJE_PARTS: GuidePart[] = [
  { id: 'grille-94-chevy', name: 'Skorupa grille 1994–1998 Chevrolet (composite)', number: 'grille shell 1994-1998 Chevy GMT400', fitment: 'pod reflektory composite; z fillerem i lampami narożnymi Chevy', search: '1994 1995 1996 1997 1998 Chevy Silverado grille shell composite', note: 'Zamienniki bywają gorzej spasowane niż oryginał — forum radzi oryginał, gdy zależy na szczelinach.' },
  { id: 'grille-94-gmc', name: 'Skorupa grille 1994–1998 GMC (composite)', number: 'grille shell 1994-1998 GMC GMT400', fitment: 'pod reflektory composite; lampy narożne GMC, inne niż Chevy', search: '1994 1995 1996 1997 1998 GMC Sierra grille shell composite', note: 'Reflektory i kierunki w zderzaku te same co Chevy; różnią się lampy narożne.' },
  { id: 'grille-88-quad', name: 'Skorupa grille 1988–1989 quad sealed beam', number: 'grille 1988 1989 quad headlight GMT400', fitment: 'cztery małe sealed beam; kierunki w grille', search: '1988 1989 Chevy GMC truck grille quad headlight', note: 'Powrót do quad z composite wymaga też fillera, wsporników i wiązki — patrz R2.' },
  { id: 'filler-94', name: 'Panel wypełniający pod grille 1994–1998 (center filler)', number: 'bumper filler panel 1994-1998 GMT400', fitment: 'środkowy + narożne, pod generację grille 1994+', search: '1994-1998 GMT400 front bumper filler panel center corner', note: 'Bez fillera pod wysuniętym grille 1994+ zostaje widoczna szczelina nad zderzakiem.' },
  { id: 'reflektor-composite', name: 'Reflektor composite 1990–1998 (9005/9006)', number: 'composite headlight assembly GMT400', fitment: 'ten sam reflektor 1990–1998; otoczenie grille inne 1988–1993 i 1994–1998', search: '1990-1998 GMT400 composite headlight assembly 9005 9006', note: 'Wersja USA bez asymetrii EU — w Polsce potwierdź wymagania z diagnostą (C3).' },
  { id: 'lampy-narozne', name: 'Lampy narożne (corner/side marker) pod markę i generację', number: 'corner light GMT400 Chevy GMC', fitment: 'inne Chevy/GMC i inne 1988–1993 / 1994–1998; GMC 1988–1993 ma jedną wysoką', search: 'GMT400 corner marker light Chevy GMC 1994 1998', note: 'Najczęstszy błąd zakupu: narożniki z drugiej marki nie pasują do skorupy.' },
  { id: 'kierunki-zderzak', name: 'Kierunkowskazy/postojowe w zderzaku 1994–1998', number: 'bumper parking turn signal 1994-1998 GMT400', fitment: 'w zderzaku; mocowanie zmieniło się ok. 1994/95 — porównaj uchwyty', search: '1994-1998 Chevy GMC bumper parking turn signal light', note: 'NIEPEWNOŚĆ: forum wspomina drobną zmianę uchwytów 1994→1995; zweryfikuj na dawcy.' },
  { id: 'wiazka-swiatel', name: 'Wtyczki/pigtail reflektorów i kierunków (adaptery)', number: 'headlight pigtail connector 9005 9006 sealed beam', fitment: 'sealed beam ↔ composite: inne złącza; adapter zamiast cięcia wiązki', search: '9005 9006 headlight connector pigtail adapter sealed beam', note: 'Cięcie wiązki to ostateczność; adapter cofniesz przy powrocie do oryginału.' },
  { id: 'deska-nakladka', name: 'Nakładka naprawcza deski (dash cap) pod generację', number: 'dash cap cover GMT400 1988-1994 1995-1998', fitment: 'dokładnie pod generację: 1988–1994, 1995–1996 albo 1997+ z poduszką pasażera', search: 'GMT400 dash cap cover 1995 1996 1997 1998', note: 'Nie zakrywaj modułu poduszki pasażera nakładką bez wycięcia. Szczegóły: przewodnik wnętrza.' },
  { id: 'zegary-dawca', name: 'Zestaw zegarów dawcy pod generację deski', number: 'instrument cluster GMT400 1995 1998', fitment: 'zegary, wiązka i czujniki jako komplet z dawcą; przebieg dawcy to nie przebieg auta', search: '1995 1996 1997 1998 GMT400 instrument cluster gauges', note: 'NIEPEWNOŚĆ: zgodność sygnałów (VSS, paliwo, kontrolki) potwierdź na schematach obu roczników.' },
  { id: 'hvac-panel', name: 'Panel sterowania HVAC pod generację deski', number: 'HVAC control panel GMT400 1995-1998', fitment: '1995+ konsola środkowa; złącza i siłowniki klap muszą się zgadzać z wiązką', search: '1995 1996 1997 1998 GMT400 HVAC climate control panel', note: 'Kruchy plastik zatrzasków — forum ostrzega przed łamaniem zaczepów przy demontażu.' },
  { id: 'escalade-fascia', name: 'Fascia/grille Escalade lub Denali 1999–2000', number: 'Escalade Denali grille fascia 1999 2000 GMT400', fitment: 'tylko z całym front clipem: maska, błotniki, lampy, zderzak', search: '1999 2000 Cadillac Escalade GMC Denali grille fascia GMT400', note: 'Sam grille nie pasuje do zwykłego Tahoe/Yukona — patrz C10.' },
];

export const KONWERSJE_TOOLS: GuideTool[] = [
  { name: 'Zestaw narzędzi do tapicerki (trim removal)', search: 'trim removal tool set plastic pry', note: 'Zatrzaski deski i grille łamią się od śrubokręta; plastikowe łyżki oszczędzają zaczepy.' },
  { name: 'Nasadki 7/10/13/15 mm + grzechotka', search: 'socket set 7mm 10mm 13mm 15mm ratchet', note: 'Forum deski 95+: osłony 7 mm, płyty kolumny 10 mm, mocowania boczne 13 mm, kolumna 15 mm.' },
  { name: 'Multimetr + próbnik 12 V', search: 'multimeter automotive 12V test light', note: 'Weryfikacja wiązki świateł i kabiny przed podłączeniem; obwodów SIR nie mierz zwykłym miernikiem.' },
  { name: 'Etykiety i marker do wiązki', search: 'wire label tags masking tape marker', note: 'Oznaczaj każde złącze dawcy i auta przed rozpięciem — przy desce to dziesiątki wtyczek.' },
  { name: 'Wiertarka + wiertła do metalu (tylko gdy trzeba)', search: 'cordless drill metal drill bits set', note: 'Wiercenie w core support to wyjątek, nie norma; najpierw porównaj otwory dawcy (C4).' },
  { name: 'Dremel / pilnik do plastiku', search: 'rotary tool plastic trimming', note: 'Drobne podcięcie skorupy zamiennika pod lampy narożne; tnij skorupę, nie nadwozie.' },
  { name: 'Klucz dynamometryczny mały i średni', search: 'torque wrench 2-60 Nm', note: 'Śruby deski i wspornika poduszki pasażera momentem z manuala (20 N·m PSIR wg tom 4).' },
  { name: 'Latarka czołowa + lusterko inspekcyjne', search: 'headlamp inspection mirror automotive', note: 'Zatrzaski grille i złącza za deską widać tylko z lusterkiem.' },
];

export const KONWERSJE_VALUES: GuideValue[] = [
  { label: 'Generacje grille', value: '1988–1989 quad sealed beam (wyższe wersje); bazowe pojedyncze sealed beam przez całą produkcję; composite od 1990; grille wysunięty 1994–1998, kierunki w zderzaku', source: 'Historia wersji w tym serwisie + forum gmt400.com otwarte w sesji 25.12.2026 (własnymi słowami)' },
  { label: 'Reflektor composite', value: 'ten sam reflektor 1990–1998 (9005 drogowe / 9006 mijania); zmienia się otoczenie: grille, kierunki, narożniki', source: 'Forum gmt400.com i przewodnik świateł 4-Hi (HB3/HB4 = 9005/9006)' },
  { label: 'Chevy kontra GMC (1994–1998)', value: 'reflektory i kierunki w zderzaku te same; inne lampy narożne; wymiana skorupy w obrębie generacji to swap bezpośredni', source: 'Forum gmt400.com, wątki o grille Chevy↔GMC i lampach, otwarte w sesji 25.12.2026' },
  { label: 'GMC 1988–1993', value: 'jedna wysoka lampa narożna; Chevy ma dwie mniejsze jedna nad drugą; 1994–1998 obie marki mają rozdzielone, ale nadal inne', source: 'Forum gmt400.com otwarte w sesji 25.12.2026' },
  { label: 'Grille 1994+ na 1988–1993', value: 'skorupa pasuje; dokup filler środkowy i narożne, wsporniki wewnętrzne zderzaka, lampy narożne i kierunki 1994+; quad sealed beam może zostać (Chevy 1994+ bywa do podcięcia pod quad)', source: 'Forum gmt400.com i wątki o swapie grille otwarte w sesji 25.12.2026 — doświadczenia właścicieli, nie specyfikacja GM' },
  { label: 'Core support', value: 'zwykle ten sam i zostaje; sporne są otwory w rocznikach 1988–1989 pod composite — NIEPEWNOŚĆ: porównaj otwory przed zakupem, nie zakładaj', source: 'Forum gmt400.com otwarte w sesji: opinie podzielone co do otworów 88–89' },
  { label: 'Śruby górne grille (1999)', value: '5 śrub górnych grille; po ich odkręceniu grille przesuwa się do przodu', source: 'GM 1999 C/K SM tom 4, s. 8-982 (otwarte w sesji 25.12.2026)' },
  { label: 'Generacje deski', value: '1988–1994 kanciasta; 1995–1996 zaokrąglona, poduszka kierowcy; 1997–1999/2000 poduszka także pasażera, inna prawa strona', source: 'Przewodnik wnętrza (manual tom 4) + forum deski 95+/97+ otwarte w sesji' },
  { label: 'SIR: energia rezerwowa', value: 'do 10 minut po odłączeniu zasilania; wyłącz SIR procedurą z manuala, nie samym odpięciem akumulatora; nie rozbrajaj modułu', source: 'GM 1999 C/K SM tom 4, s. 9-120 oraz SIR Cautions w przedmowie (otwarte w sesji)' },
  { label: 'Wspornik poduszki pasażera', value: 'śruby wspornika PSIR 20 N·m (15 lb·ft); kontrolka AIR BAG miga 7 razy i gaśnie', source: 'GM 1999 C/K SM tom 4, s. 8-685/8-691, 9-121 (przez przewodnik wnętrza)' },
  { label: 'Front clip Escalade/Denali', value: 'komplet: grille/fascia, reflektory, kierunki, maska, błotniki, zderzak ze wzmocnieniem i wspornikami, adapter zamka maski; core support zwykle bez zmian; otwory po claddingu w błotnikach', source: 'Forum gmt400.com, wątki front clip otwarte w sesji 25.12.2026 (własnymi słowami)' },
  { label: 'VIN / tabliczka znamionowa (PL ogólnie)', value: 'diagnosta porównuje VIN na pojeździe i tabliczce z dowodem; niezgodność = wynik negatywny; przerabianie znaków identyfikacyjnych to przestępstwo (art. 306 KK wg źródeł); zastępcza tabliczka tylko decyzją starosty', source: 'Źródła PL otwarte w sesji 25.12.2026 — informacje ogólne, nie porada prawna' },
];

const SRC_HISTORIA = 'Przewodnik historia-wersje-konwersje w tym serwisie: oś czasu, generacje grille i deski (tu tylko praktyka montażu)';
const SRC_MANUAL4 = 'GM 1999 C/K Service Manual tom 4: SIR Cautions (przedmowa), grille 5 śrub s. 8-982, SIR s. 9-120/9-121 (otwarte w sesji 25.12.2026)';
const SRC_FORUM_GRILLE = 'Forum gmt400.com (własnymi słowami): https://www.gmt400.com/threads/is-it-possible-to-go-from-a-chevy-grille-to-a-gmc-one.305/ oraz https://www.gmt400.com/threads/difference-between-gmc-and-chevy-headlights.41629/ (otwarte w sesji 25.12.2026)';
const SRC_FORUM_CLIP = 'Forum gmt400.com (własnymi słowami): https://www.gmt400.com/threads/front-grill-swap.74714/ oraz https://www.gmt400.com/threads/c1500-to-2000-escalade-yukon-denali-front-end-swap.61860/ (otwarte w sesji 25.12.2026)';
const SRC_FORUM_DASH = 'Forum gmt400.com (własnymi słowami): https://www.gmt400.com/threads/dash-replacement.17137/ — wymiana deski 95+, różnica 97+ z poduszką (otwarte w sesji 25.12.2026)';
const SRC_PL = 'Źródła PL otwarte w sesji 25.12.2026 o tabliczce znamionowej, VIN i zastępczej tabliczce (decyzja starosty) — informacje ogólne, nie porada prawna';

export const KONWERSJE_START = 'S';

export const KONWERSJE_NODES: Record<string, GuideNode> = {
  S: {
    id: 'S', kind: 'start', title: 'Konwersja grille albo deski — od czego zacząć?', short: 'Grille 1994+, Chevy↔GMC, deska 1995+, Escalade/Denali: najpierw rozpoznaj, co masz.',
    graphic: 'grille-generacje',
    sections: [
      { heading: 'Zasada tego przewodnika', body: [
        'Tu jest praktyka: co pasuje plug-and-play, co wymaga fillera, wsporników, wiązki albo cięcia i gdzie kończy się sensowna konwersja. Historię, oś czasu i rozpoznanie wersji masz w przewodniku historia-wersje-konwersje — nie dublujemy jej, tylko linkujemy.',
        'Dwie granice, których nie przekraczaj: poduszki powietrznej nie rozbrajaj i nie omijaj (C8), a tabliczki VIN nie przenoś między autami ani deskami (C9).',
      ] },
      { heading: 'Werdykt w skrócie', bullets: [
        'Grille w obrębie generacji i Chevy↔GMC 1994–1998: łatwe, głównie lampy narożne.',
        'Grille 1988–1993 → 1994–1998: wykonalne bez wymiany core support, ale z fillerem, wspornikami i lampami.',
        'Deska ta sama generacja: wymiana pracochłonna, ale przewidywalna. Przez granicę 1994/95: projekt elektryczny z kompletnym dawcą, nie „sama deska”.',
        'Escalade/Denali: cały front clip, nie sam grille.',
      ] },
    ],
    links: [
      { href: '/poradniki/historia-wersje-konwersje', label: 'Przewodnik: historia, wersje i konwersje' },
      { href: '/poradniki/wnetrze', label: 'Przewodnik: wnętrze (deska, SIR, kolory)' },
      { href: '/poradniki/zamiennosc', label: 'Przewodnik: zamienność części' },
      { href: '/katalog-czesci', label: 'Katalog części' },
    ],
    answers: [
      { label: 'Jaki mam przód? Sealed beam, quad czy composite?', next: 'A1' },
      { label: 'Grille 1988–1993 → 1994–1998 (albo odwrotnie)', next: 'A2' },
      { label: 'Chevy ↔ GMC: sama skorupa grille', next: 'A3' },
      { label: 'Jaka deska? 1988–1994 czy 1995–1998?', next: 'A4' },
      { label: 'Deska przez granicę 1994/95 — czy warto?', next: 'A5' },
      { label: 'Front clip Escalade / Denali 1999–2000', next: 'A6' },
      { label: 'Bezpieczeństwo, VIN, prawo PL i koszty', next: 'A7' },
      { label: 'Dlaczego sam grille nie wystarcza?', next: 'O1' },
    ],
    sources: [SRC_HISTORIA, SRC_FORUM_GRILLE],
  },
  A1: {
    id: 'A1', kind: 'question', title: 'Rozpoznaj przód: typ reflektorów decyduje o wszystkim', short: 'Quad, pojedyncze sealed beam albo composite — grille dobierasz pod światła.',
    graphic: 'grille-generacje',
    sections: [{ heading: 'Trzy układy fabryczne', bullets: [
      'Quad sealed beam 1988–1989 (wyższe wersje): cztery małe reflektory, kierunki/postojowe w grille.',
      'Pojedyncze duże sealed beam: wersje bazowe W/T i Cheyenne — występowało przez całą produkcję, także po 1994.',
      'Composite od 1990 (wyższe wersje): reflektor z żarówkami 9005/9006; 1988–1993 kierunki w grille, 1994–1998 kierunki w zderzaku i osobna lampa narożna przy reflektorze.',
    ] }, { heading: 'Pułapka ogłoszeń', body: ['Sprzedawcy piszą „grille 88–98”, bo skorupa fizycznie wejdzie na większość aut. To nie znaczy, że lampy, filler i szczeliny się zgodzą. Zawsze pytaj: pod jaki typ reflektorów, z jakimi lampami narożnymi i czy jest filler.'] }],
    links: [
      { href: '/poradniki/historia-wersje-konwersje', label: 'Historia: generacje grille i świateł' },
      { href: '/poradniki/swiatla-4hi', label: 'Przewodnik: światła 4-Hi (9005/9006)' },
    ],
    answers: [
      { label: 'Sealed beam kontra composite w szczegółach', next: 'C1' },
      { label: 'Chcę grille 1994–1998 na starszym aucie', next: 'A2' },
      { label: 'Chcę tylko zmienić markę: Chevy ↔ GMC', next: 'A3' },
      { label: 'Checklista dawcy przodu', next: 'C11' },
    ],
    sources: [SRC_HISTORIA, SRC_FORUM_GRILLE],
  },
  A2: {
    id: 'A2', kind: 'question', title: 'Grille między generacjami: 1988–1993 ↔ 1994–1998', short: 'Skorupa pasuje, reszta przodu musi pójść za nią: filler, wsporniki, lampy.',
    graphic: 'core-support-filler',
    sections: [{ heading: 'Co mówi praktyka właścicieli', bullets: [
      'Grille 1994–1998 na aucie 1988–1993: dokup filler środkowy i narożne, wsporniki wewnętrzne zderzaka, lampy narożne i kierunki 1994+; reflektory composite zostają te same, quad sealed beam też może zostać.',
      'Powrót do grille 1988–1989 quad z composite: odwrotny komplet — reflektory quad, filler, wsporniki, lampy i wiązka; zamienniki grille bywają gorzej spasowane niż oryginał.',
      'Najtrudniejsza część to zwykle wsporniki wewnętrzne zderzaka, nie sama skorupa.',
    ] }],
    links: [
      { href: '/poradniki/swiatla-4hi', label: 'Przewodnik: światła 4-Hi i wiązka' },
      { href: '/poradniki/elektryka-masy', label: 'Przewodnik: elektryka i masy' },
      { href: '/poradniki/gdzie-kupic', label: 'Gdzie kupić części' },
    ],
    answers: [
      { label: 'Core support, filler i wsporniki', next: 'C2' },
      { label: 'Reflektory, kierunki i wiązka świateł', next: 'C3' },
      { label: 'Plug-and-play czy cięcie/wiercenie?', next: 'C4' },
      { label: 'Plan: grille 1994+ krok po kroku', next: 'R1' },
      { label: 'Plan: powrót do quad sealed beam', next: 'R2' },
    ],
    sources: [SRC_FORUM_GRILLE, SRC_MANUAL4],
  },
  A3: {
    id: 'A3', kind: 'question', title: 'Chevy ↔ GMC: najłatwiejsza konwersja przodu', short: 'W obrębie generacji: skorupa + lampy narożne drugiej marki. Reflektory zostają.',
    sections: [{ heading: 'Zasada', bullets: [
      '1994–1998: reflektory composite i kierunki w zderzaku są te same dla Chevy i GMC; różnią się lampy narożne. Wymiana skorupy to swap bezpośredni, bez modyfikacji.',
      '1988–1993: GMC ma jedną wysoką lampę narożną, Chevy dwie mniejsze; wiązka i złącza zwykle przechodzą bez przedłużania.',
      'Przez granicę generacji (np. Chevy 1988–1993 → GMC 1994–1998) dochodzą filler, kierunki i wsporniki jak w A2.',
    ] }],
    links: [{ href: '/poradniki/zamiennosc', label: 'Przewodnik: zamienność części' }],
    answers: [
      { label: 'Lampy narożne: które do której skorupy?', next: 'C3' },
      { label: 'Plan: Chevy ↔ GMC krok po kroku', next: 'R3' },
      { label: 'A front clip Escalade/Denali?', next: 'A6' },
    ],
    sources: [SRC_FORUM_GRILLE],
  },
  A4: {
    id: 'A4', kind: 'question', title: 'Rozpoznaj deskę: granica 1994/95 i poduszka pasażera', short: 'Kanciasta 1988–1994, zaokrąglona 1995–1996, z poduszką pasażera 1997+.',
    graphic: 'deska-generacje',
    sections: [{ heading: 'Trzy generacje deski', bullets: [
      '1988–1994: kanciasta, radio z boku, stare zegary i przełączniki, bez poduszek (wczesne) — części nie pasują do 1995+.',
      '1995–1996: zaokrąglona, radio i HVAC w konsoli środkowej, poduszka tylko kierowcy.',
      '1997–1999/2000: poduszka także pasażera, inna prawa strona deski; deska 1995–1996 nie zastąpi wersji 1997+.',
    ] }, { heading: 'Najpierw naprawa czy konwersja?', body: ['Pęknięta deska tej samej generacji to wymiana albo nakładka (przewodnik wnętrza). Konwersja przez granicę 1994/95 ma sens tylko, gdy chcesz inny wygląd i masz kompletnego dawcę — patrz A5 i O2.'] }],
    links: [
      { href: '/poradniki/wnetrze', label: 'Przewodnik: wnętrze (pęknięta deska, nakładki, SIR)' },
      { href: '/poradniki/hvac', label: 'Przewodnik: HVAC' },
    ],
    answers: [
      { label: 'Deska 1988–1994 kontra 1995–1998 w szczegółach', next: 'C5' },
      { label: 'Wymiana w tej samej generacji', next: 'R4' },
      { label: 'Konwersja przez granicę 1994/95', next: 'A5' },
      { label: 'Checklista dawcy deski', next: 'C12' },
    ],
    sources: [SRC_FORUM_DASH, SRC_HISTORIA],
  },
  A5: {
    id: 'A5', kind: 'question', title: 'Deska przez granicę 1994/95: projekt elektryczny, nie wymiana plastiku', short: 'Deska fizycznie wejdzie; wiązka, zegary, HVAC i kolumna decydują o sukcesie.',
    graphic: 'deska-generacje',
    sections: [{ heading: 'Uczciwa ocena', bullets: [
      'Doświadczenia właścicieli: sama deska siada i przykręca się, ale wiązka kabiny jest „koszmarem” — inne złącza stacyjki, przełącznika świateł, zegarów i HVAC.',
      'Dochodzą: kolumna kierownicy, skrzynka bezpieczników, przejście wiązki przez ścianę grodziową i otwór kolumny — czasem z cięciem blachy.',
      'Bez kompletnego dawcy (deska + wiązka kabiny + zegary + HVAC + kolumna + przełączniki) nie zaczynaj. Z dawcą to nadal dni pracy, nie popołudnie.',
    ] }],
    links: [
      { href: '/poradniki/elektryka-masy', label: 'Przewodnik: elektryka i masy' },
      { href: '/poradniki/wnetrze', label: 'Przewodnik: wnętrze i SIR' },
    ],
    answers: [
      { label: 'Zegary: co musi się zgadzać?', next: 'C6' },
      { label: 'Wiązka kabiny i sterowanie HVAC', next: 'C7' },
      { label: 'Kolumna i poduszka powietrzna — bezpieczeństwo', next: 'C8' },
      { label: 'Dlaczego to takie trudne?', next: 'O2' },
      { label: 'Plan z kompletnym dawcą (albo odpuść)', next: 'R5' },
    ],
    sources: [SRC_FORUM_DASH, SRC_MANUAL4],
  },
  A6: {
    id: 'A6', kind: 'question', title: 'Escalade / Denali 1999–2000: cały front clip', short: 'Fascia, lampy, maska, błotniki i zderzak. Sam grille nie pasuje.',
    graphic: 'escalade-clip',
    sections: [{ heading: 'Zakres konwersji', bullets: [
      'Komplet dawcy: grille/fascia, reflektory, kierunki, maska, błotniki, zderzak ze wzmocnieniem (impact bar) i wspornikami oraz adapter między zamkiem maski a grille.',
      'Core support zwykle zostaje bez zmian; przy kompletnym dawcy to swap bezpośredni.',
      'Błotniki Escalade/Denali mają otwory pod listwy/cladding: zostawiasz listwy, przenosisz cały cladding albo szpachlujesz otwory.',
      'Różnica Escalade vs Denali to głównie grille i emblematy; konstrukcja przodu ta sama.',
    ] }],
    links: [
      { href: '/poradniki/historia-wersje-konwersje', label: 'Historia: Escalade i Denali GMT400' },
      { href: '/poradniki/zamiennosc', label: 'Przewodnik: zamienność części' },
    ],
    answers: [
      { label: 'Lista części front clipu i pułapki', next: 'C10' },
      { label: 'Checklista dawcy przodu', next: 'C11' },
      { label: 'Plan: front clip krok po kroku', next: 'R6' },
    ],
    sources: [SRC_FORUM_CLIP],
  },
  A7: {
    id: 'A7', kind: 'question', title: 'Bezpieczeństwo, VIN, prawo PL i koszty', short: 'Poduszki nie rozbrajaj, VIN nie przenoś, ceny licz z transportem i lakierem.',
    sections: [{ heading: 'Trzy twarde zasady', bullets: [
      'SIR: praca przy desce i kolumnie aut z poduszkami tylko po procedurze wyłączenia z manuala; energia rezerwowa do 10 minut. Modułu nie rozbrajaj, nie omijaj i nie zastępuj rezystorem.',
      'VIN plate: tabliczki z numerem VIN nie przenoś z dawcy na swoje auto ani między deskami. Niezgodność VIN z dowodem to negatywne badanie, a przerabianie znaków identyfikacyjnych to przestępstwo.',
      'Światła: reflektor composite USA nie ma asymetrii EU; po konwersji ustaw światła i potwierdź z diagnostą, czy zestaw przejdzie badanie w Polsce.',
    ] }],
    links: [
      { href: '/poradniki/zakup-w-polsce', label: 'Przewodnik: zakup GMT400 w Polsce' },
      { href: '/poradniki/gdzie-kupic', label: 'Gdzie kupić części (PL/EU/USA)' },
      { href: '/katalog-czesci', label: 'Katalog części' },
    ],
    answers: [
      { label: 'Kolumna i poduszka powietrzna', next: 'C8' },
      { label: 'VIN plate: zakaz przenoszenia i prawo PL', next: 'C9' },
      { label: 'Koszty i źródła części w PL/EU ogólnie', next: 'O3' },
    ],
    sources: [SRC_MANUAL4, SRC_PL],
  },
  C1: {
    id: 'C1', kind: 'check', title: 'Sealed beam kontra composite: co naprawdę wymieniasz', short: 'Sealed beam = cały reflektor; composite = obudowa + żarówki 9005/9006.',
    graphic: 'grille-generacje',
    sections: [
      { heading: 'Sealed beam', bullets: [
        'Quad 1988–1989: cztery małe reflektory (osobno mijania i drogowe), kierunki w grille.',
        'Pojedyncze sealed beam bazowych wersji: jeden duży reflektor na stronę, najprostszy układ, występował do końca produkcji.',
        'Zaleta: tania wymiana całego wkładu i klimat epoki. Wada: słabsze światło i inne złącza niż composite.',
      ] },
      { heading: 'Composite', bullets: [
        'Reflektor 1990–1998 ten sam; żarówki 9006 (mijania) i 9005 (drogowe), osobne lampy narożne i — od 1994 — kierunki w zderzaku.',
        'Konwersja sealed → composite to nie tylko reflektory: grille pod composite, lampy narożne, kierunki i wtyczki/pigtail.',
        'Composite USA świeci symetrycznie, bez europejskiej asymetrii — w Polsce ustawienie i dopuszczenie potwierdź z diagnostą przed zakupem zestawu.',
      ] },
    ],
    partIds: ['reflektor-composite', 'grille-88-quad', 'wiazka-swiatel'],
    links: [{ href: '/poradniki/swiatla-4hi', label: 'Światła 4-Hi: obwody, masy, DRL' }],
    answers: [
      { label: 'Core support i filler przy konwersji', next: 'C2' },
      { label: 'Wiązka świateł przy zmianie typu reflektorów', next: 'C3' },
      { label: 'Plan powrotu do quad', next: 'R2' },
    ],
    sources: [SRC_HISTORIA, SRC_FORUM_GRILLE],
  },
  C2: {
    id: 'C2', kind: 'check', title: 'Core support, filler i wsporniki zderzaka', short: 'Pas przedni zwykle zostaje; filler i wsporniki idą za generacją grille.',
    graphic: 'core-support-filler',
    sections: [
      { heading: 'Core support (pas przedni)', bullets: [
        'Większość konwersji grille robi się bez wymiany core support; chłodnica i skraplacz zostają na miejscu.',
        'NIEPEWNOŚĆ: właściciele spierają się o otwory w pasach 1988–1989 pod reflektory composite. Przed zakupem porównaj otwory swojego pasa ze zdjęciami dawcy; wiercenie to ostateczność (C4).',
        'Pasy pod większą chłodnicę (ciężkie wersje/diesel) różnią się wycięciem — przy wymianie pasa dobieraj pod chłodnicę, nie tylko pod grille.',
      ] },
      { heading: 'Filler i wsporniki', bullets: [
        'Grille 1994–1998 jest wysunięty: bez fillera środkowego i narożnych zostaje szczelina między grille a zderzakiem.',
        'Wsporniki wewnętrzne zderzaka są inne dla generacji grille — to one robią miejsce na filler; bierz je z dawcą.',
        'Filler lakierujesz pod kolor albo zostawiasz czarny; pęknięte zaczepy fillera to typowa wada używek.',
      ] },
    ],
    partIds: ['filler-94', 'grille-94-chevy', 'grille-94-gmc'],
    toolNames: ['Latarka czołowa + lusterko inspekcyjne'],
    answers: [
      { label: 'Plug-and-play czy cięcie/wiercenie?', next: 'C4' },
      { label: 'Checklista dawcy przodu', next: 'C11' },
      { label: 'Plan grille 1994+', next: 'R1' },
    ],
    sources: [SRC_FORUM_GRILLE, SRC_MANUAL4],
  },
  C3: {
    id: 'C3', kind: 'check', title: 'Reflektory, kierunkowskazy, lampy narożne i wiązka świateł', short: 'Narożniki pod markę i generację; kierunki 1994+ w zderzaku; adaptery zamiast cięcia.',
    sections: [
      { heading: 'Lampy narożne — najczęstszy błąd', bullets: [
        'Inne Chevy/GMC i inne 1988–1993 / 1994–1998. GMC 1988–1993: jedna wysoka; Chevy 1988–1993: dwie mniejsze; 1994–1998: rozdzielone, ale nadal markowe.',
        'Kupuj skorupę razem z narożnikami dawcy albo od razu zamawiaj właściwe — „prawie pasujące” narożniki zostawiają szczeliny.',
      ] },
      { heading: 'Kierunki i wiązka', bullets: [
        '1988–1993 kierunki/postojowe w grille; 1994–1998 w zderzaku. Przy konwersji generacji przewody trzeba przenieść w dół — sprawdź długość i złącza przed montażem.',
        'NIEPEWNOŚĆ: uchwyty kierunków w zderzaku zmieniły się drobnie ok. 1994/95; porównaj mocowanie dawcy ze swoim zderzakiem.',
        'Sealed beam ↔ composite: inne wtyczki reflektorów. Użyj adapterów/pigtaili zamiast ciąć wiązkę; masy reflektorów oczyść i dokręć (przewodnik elektryki).',
        'Po konwersji sprawdź: mijania, drogowe, pozycyjne, kierunki, awaryjne, DRL (jeśli jest) i ustawienie świateł na ścianie/regulometrze.',
      ] },
    ],
    partIds: ['lampy-narozne', 'kierunki-zderzak', 'wiazka-swiatel', 'reflektor-composite'],
    toolNames: ['Multimetr + próbnik 12 V'],
    links: [
      { href: '/poradniki/swiatla-4hi', label: 'Światła 4-Hi: obwody 11/12, masy G112/G113' },
      { href: '/poradniki/elektryka-masy', label: 'Elektryka i masy' },
    ],
    answers: [
      { label: 'Plan Chevy ↔ GMC', next: 'R3' },
      { label: 'Plan grille 1994+', next: 'R1' },
      { label: 'Bezpieczeństwo i prawo PL', next: 'A7' },
    ],
    sources: [SRC_FORUM_GRILLE],
  },
  C4: {
    id: 'C4', kind: 'check', title: 'Plug-and-play kontra cięcie i wiercenie: uczciwa mapa', short: 'Większość konwersji grille jest odwracalna; deska przez granicę i cladding już nie.',
    sections: [
      { heading: 'Plug-and-play (odwracalne)', bullets: [
        'Chevy ↔ GMC w tej samej generacji: skorupa + narożniki.',
        'Grille 1994+ na 1990–1993 composite z fillerem, wspornikami i lampami dawcy.',
        'Reflektory composite 1990–1998 między rocznikami; adaptery wtyczek zamiast cięcia wiązki.',
      ] },
      { heading: 'Drobne dopasowanie', bullets: [
        'Podcięcie skorupy zamiennika pod narożniki albo quad w grille Chevy 1994+ — tnij plastik skorupy, nie nadwozie.',
        'Przeniesienie nakrętek/zaczepów mocowania grille między generacjami.',
        'NIEPEWNOŚĆ: otwory core support 1988–1989 pod composite — jeśli ich brakuje, wiercenie pasa to już ingerencja; rozważ dawcę pasa zamiast wiercić.',
      ] },
      { heading: 'Ingerencja poważna', bullets: [
        'Deska przez granicę 1994/95: przejście wiązki i otwór kolumny w ścianie grodziowej czasem wymagają cięcia blachy.',
        'Escalade/Denali bez claddingu: szpachlowanie otworów w błotnikach dawcy.',
        'Zasada: najpierw komplet dawcy i przymiarka na sucho, cięcie na końcu i tylko tam, gdzie nie ma odwrotu.',
      ] },
    ],
    toolNames: ['Dremel / pilnik do plastiku', 'Wiertarka + wiertła do metalu (tylko gdy trzeba)'],
    answers: [
      { label: 'Plan grille 1994+', next: 'R1' },
      { label: 'Plan deski z dawcą', next: 'R5' },
      { label: 'Plan front clipu', next: 'R6' },
    ],
    sources: [SRC_FORUM_GRILLE, SRC_FORUM_DASH, SRC_FORUM_CLIP],
  },
  C5: {
    id: 'C5', kind: 'check', title: 'Deska 1988–1994 kontra 1995–1998: co się różni', short: 'Kształt, konsola, zegary, przełączniki, HVAC, kolumna i poduszki — prawie wszystko.',
    graphic: 'deska-generacje',
    sections: [
      { heading: '1988–1994', bullets: [
        'Kanciasta deska, radio z boku (osobny moduł), zegary starego typu — po 1992 przeprojektowane, ale nadal w starej desce.',
        'Przełączniki świateł i HVAC starego typu; kolumna i stacyjka wczesnego wzoru.',
      ] },
      { heading: '1995–1998 (i 1999–2000 SUV)', bullets: [
        'Zaokrąglona deska, radio i panel HVAC w konsoli środkowej, inne zegary, przełączniki i osłony kolumny.',
        '1995–1996 poduszka kierowcy; 1997+ także pasażera i inna prawa strona deski oraz wspornik PSIR.',
        'Boczki drzwi i lusterka zmieniły się razem z deską w 1995 — sama deska bez boczków wygląda jak przeszczep, bo nim jest.',
      ] },
    ],
    partIds: ['deska-nakladka'],
    links: [
      { href: '/poradniki/wnetrze', label: 'Wnętrze: generacje deski, kolory SPID, nakładki' },
      { href: '/poradniki/historia-wersje-konwersje', label: 'Historia: deska 1995+' },
    ],
    answers: [
      { label: 'Zegary przy konwersji', next: 'C6' },
      { label: 'Wiązka kabiny i HVAC', next: 'C7' },
      { label: 'Wymiana w tej samej generacji', next: 'R4' },
    ],
    sources: [SRC_FORUM_DASH, SRC_HISTORIA],
  },
  C6: {
    id: 'C6', kind: 'check', title: 'Zegary: komplet z dawcą, sygnały do zweryfikowania', short: 'Inne złącza i kontrolki; przebieg dawcy nie staje się przebiegiem auta.',
    sections: [
      { heading: 'Co musi się zgadzać', bullets: [
        'Złącze zegarów i pinout: między generacjami deski nie zakładaj zgodności — porównaj schematy obu roczników przed podłączeniem.',
        'Sygnały: prędkość (VSS/DRAC w starszych, PCM w nowszych), paliwo, temperatura, ciśnienie oleju, ładowanie i kontrolki (ABS, AIR BAG, SECURITY, SES).',
        'NIEPEWNOŚĆ: bez schematów konkretnych roczników nie podajemy pinoutu — to praca na manualach dawcy i auta, nie na zgadywaniu kolorów przewodów.',
      ] },
      { heading: 'Przebieg', body: ['Licznik dawcy pokazuje przebieg dawcy. Nie cofaj i nie „koryguj” przebiegu; udokumentuj wymianę zegarów (data, przebieg auta i dawcy, zdjęcia) i zachowaj stare zegary. Przy sprzedaży auta ujawnij wymianę.'] },
    ],
    partIds: ['zegary-dawca'],
    links: [
      { href: '/poradniki/drac-vssb', label: 'DRAC/VSSB: sygnał prędkości i kalibracja licznika' },
      { href: '/poradniki/elektryka-masy', label: 'Elektryka: szalone wskazówki i masy licznika' },
    ],
    answers: [
      { label: 'Wiązka kabiny i HVAC', next: 'C7' },
      { label: 'Checklista dawcy deski', next: 'C12' },
      { label: 'Plan deski z dawcą', next: 'R5' },
    ],
    sources: [SRC_FORUM_DASH],
  },
  C7: {
    id: 'C7', kind: 'check', title: 'Wiązka kabiny i sterowanie HVAC', short: 'Najdroższa część konwersji deski: złącza, bezpieczniki, siłowniki klap.',
    sections: [
      { heading: 'Wiązka kabiny', bullets: [
        'Bierz wiązkę kabiny dawcy w całości, z skrzynką bezpieczników i złączami grodziowymi; łączenie dwóch wiązek „po kolorach” kończy się zwarciami i martwymi obwodami.',
        'Oznaczaj każde złącze przed rozpięciem, fotografuj przebieg wiązki i masy. Masy kabiny oczyść do gołego metalu.',
        'Przełączniki świateł, wycieraczek/tempomatu i stacyjki różnią się między generacjami — idą z dawcą albo zostaje stara kolumna z adapterami, co trzeba zaplanować przed demontażem.',
      ] },
      { heading: 'HVAC', bullets: [
        'Panel HVAC 1995+ w konsoli środkowej ma inne złącza niż stary; siłowniki klap i rezystor dmuchawy muszą zgadzać się z wiązką i obudową nagrzewnicy.',
        'Sprawdź na dawcy: wszystkie tryby nawiewu, temperaturę, dmuchawę na każdym biegu i klimatyzację, zanim deska trafi do auta.',
        'Kruche zatrzaski panelu HVAC łamią się przy demontażu — łyżki do tapicerki, nie śrubokręt.',
      ] },
    ],
    partIds: ['hvac-panel'],
    toolNames: ['Etykiety i marker do wiązki', 'Zestaw narzędzi do tapicerki (trim removal)', 'Multimetr + próbnik 12 V'],
    links: [
      { href: '/poradniki/hvac', label: 'Przewodnik: HVAC, siłowniki klap, dmuchawa' },
      { href: '/poradniki/elektryka-masy', label: 'Elektryka i masy' },
    ],
    answers: [
      { label: 'Kolumna i poduszka', next: 'C8' },
      { label: 'Dlaczego deska przez granicę jest trudna?', next: 'O2' },
      { label: 'Plan z kompletnym dawcą', next: 'R5' },
    ],
    sources: [SRC_FORUM_DASH],
  },
  C8: {
    id: 'C8', kind: 'check', title: 'Kolumna kierownicy i poduszka powietrzna — bezpieczeństwo', short: 'SIR wyłączasz procedurą z manuala. Modułu nie rozbrajaj, nie omijaj, nie zastępuj.',
    sections: [
      { heading: 'Zasady SIR (twarde)', bullets: [
        'Auta 1995+ mają poduszkę kierowcy, 1997+ także pasażera. Praca przy desce, kolumnie i wiązce SIR tylko po procedurze wyłączenia z manuala rocznika; energia rezerwowa SDM do 10 minut po odłączeniu zasilania.',
        'Nie rozbrajaj modułu poduszki, nie omijaj go rezystorem, nie montuj deski 1995–1996 w aucie 1997+ „bez poduszki pasażera” i nie zakrywaj modułu nakładką bez wycięcia.',
        'Nie mierz obwodów SIR zwykłym multimetrem. Po montażu kontrolka AIR BAG ma migać 7 razy i zgasnąć; inaczej diagnostyka SIR, nie jazda „na razie”.',
        'Śruby wspornika poduszki pasażera dokręć momentem 20 N·m wg manuala; kolumnę i kierownicę momentami z manuala rocznika.',
      ] },
      { heading: 'Kolumna przy konwersji', bullets: [
        'Kolumna, stacyjka, przełączniki i osłony różnią się między generacjami deski; najbezpieczniej przenieść kolumnę dawcy razem z deską i wiązką, zachowując sprawny układ SIR auta.',
        'Jeśli układ SIR dawcy i auta się różnią (np. brak poduszki pasażera), konwersja wymaga decyzji warsztatu znającego SIR — albo rezygnacji. To nie jest miejsce na improwizację.',
      ] },
    ],
    toolNames: ['Klucz dynamometryczny mały i średni', 'Nasadki 7/10/13/15 mm + grzechotka'],
    links: [{ href: '/poradniki/wnetrze', label: 'Wnętrze: SIR, deska, momenty' }],
    answers: [
      { label: 'VIN plate i prawo PL', next: 'C9' },
      { label: 'Wymiana deski w tej samej generacji', next: 'R4' },
      { label: 'Plan z kompletnym dawcą', next: 'R5' },
    ],
    sources: [SRC_MANUAL4, SRC_FORUM_DASH],
  },
  C9: {
    id: 'C9', kind: 'check', title: 'VIN plate: zakaz przenoszenia tabliczki i prawo PL ogólnie', short: 'Tabliczka VIN zostaje z autem. Dawca oddaje plastik, nie tożsamość.',
    sections: [
      { heading: 'Zasada', bullets: [
        'Nie przenoś tabliczki z numerem VIN z dawcy na swoje auto, nie przekładaj jej między deskami i nie „odświeżaj” numeru. Deska dawcy z cudzą tabliczką to problem, nie bonus.',
        'Przy wymianie deski tabliczka VIN auta ma zostać czytelna i zgodna z dowodem rejestracyjnym; fotografuj ją przed i po pracy.',
        'Jeśli tabliczka jest zniszczona albo nieczytelna, drogą jest decyzja starosty o zastępczej tabliczce / nadaniu cech identyfikacyjnych, nie własny wyrób.',
      ] },
      { heading: 'Prawo PL ogólnie (nie porada prawna)', bullets: [
        'Diagnosta na badaniu porównuje VIN na pojeździe i tabliczce znamionowej z dowodem; niezgodność kończy się wynikiem negatywnym.',
        'Przerabianie lub podrabianie znaków identyfikacyjnych pojazdu to przestępstwo (art. 306 Kodeksu karnego wg źródeł otwartych w sesji).',
        'Wymiana deski, grille czy front clipu sama w sobie nie zmienia tożsamości auta, o ile cechy identyfikacyjne zostają oryginalne i czytelne. Wątpliwości wyjaśnij na stacji kontroli lub w wydziale komunikacji przed pracą.',
      ] },
    ],
    links: [{ href: '/poradniki/zakup-w-polsce', label: 'Zakup w Polsce: VIN, dokumenty, formalności' }],
    answers: [
      { label: 'Koszty i źródła części', next: 'O3' },
      { label: 'Checklista dawcy deski', next: 'C12' },
      { label: 'Bezpieczeństwo i prawo — powrót', next: 'A7' },
    ],
    sources: [SRC_PL],
  },
  C10: {
    id: 'C10', kind: 'check', title: 'Front clip Escalade/Denali: lista części i pułapki', short: 'Komplet albo nic: fascia, lampy, maska, błotniki, zderzak, adapter zamka.',
    graphic: 'escalade-clip',
    sections: [
      { heading: 'Komplet dawcy', bullets: [
        'Grille/fascia, reflektory, kierunki/postojowe, maska, oba błotniki, zderzak ze wzmocnieniem i wspornikami, adapter między zamkiem maski a grille, drobne zaczepy i śruby.',
        'Core support zwykle zostaje; chłodnica nie musi schodzić. Złącza lamp bocznych porównaj przed montażem.',
        'Zestawy aftermarket z epoki zawierały stalową maskę i błotniki oraz cały osprzęt — dziś komplet z dawcy jest zwykle lepszy niż składanie z ogłoszeń.',
      ] },
      { heading: 'Pułapki', bullets: [
        'Otwory po claddingu/listwach w błotnikach: zostaw listwy, przenieś cały cladding albo szpachluj i lakieruj.',
        'Lakier: przód dawcy prawie nigdy nie trafia w kolor; licz lakierowanie maski, błotników, fascii i zderzaka.',
        'Dostępność: lampy i fascia Escalade/Denali GMT400 to części dwuletniego modelu; zamienników jest mało, więc komplet kupuj w całości, nie „dobierzesz później”.',
      ] },
    ],
    partIds: ['escalade-fascia'],
    answers: [
      { label: 'Checklista dawcy przodu', next: 'C11' },
      { label: 'Plan front clipu', next: 'R6' },
      { label: 'Koszty i źródła w PL/EU', next: 'O3' },
    ],
    sources: [SRC_FORUM_CLIP],
  },
  C11: {
    id: 'C11', kind: 'check', title: 'Checklista dawcy przodu (grille / front clip)', short: 'Kupuj komplet: skorupa, filler, wsporniki, lampy, wiązka, śruby.',
    sections: [{ heading: 'Przed zapłatą sprawdź', steps: [
      'Typ reflektorów dawcy (quad / sealed / composite) i czy grille jest pod ten typ.',
      'Lampy narożne właściwej marki i generacji, bez pęknięć i z gniazdami żarówek.',
      'Filler środkowy i narożne z całymi zaczepami; wsporniki wewnętrzne zderzaka.',
      'Kierunki w zderzaku 1994+ z uchwytami; wtyczki/pigtail reflektorów i kierunków.',
      'Przy Escalade/Denali dodatkowo: maska, błotniki (otwory po claddingu), zderzak ze wzmocnieniem, adapter zamka maski.',
      'Zdjęcia mocowań i szczelin dawcy przed demontażem; śruby i zaczepy w woreczku, nie „gdzieś w garażu”.',
    ] }],
    partIds: ['grille-94-chevy', 'grille-94-gmc', 'filler-94', 'lampy-narozne'],
    links: [
      { href: '/poradniki/gdzie-kupic', label: 'Gdzie kupić części' },
      { href: '/katalog-czesci', label: 'Katalog części' },
    ],
    answers: [
      { label: 'Plan grille 1994+', next: 'R1' },
      { label: 'Plan Chevy ↔ GMC', next: 'R3' },
      { label: 'Plan front clipu', next: 'R6' },
    ],
    sources: [SRC_FORUM_GRILLE, SRC_FORUM_CLIP],
  },
  C12: {
    id: 'C12', kind: 'check', title: 'Checklista dawcy deski', short: 'Deska + wiązka + zegary + HVAC + kolumna + przełączniki. Bez kompletu nie zaczynaj.',
    sections: [{ heading: 'Komplet dawcy', steps: [
      'Deska tej samej generacji co plan (1995–1996 vs 1997+ z poduszką pasażera), bez pęknięć przy nawiewach i mocowaniach; kolor wg SPID dawcy i auta.',
      'Wiązka kabiny w całości ze skrzynką bezpieczników, złączami grodziowymi i masami; oznaczona przed demontażem.',
      'Zegary, panel HVAC, przełączniki świateł i wycieraczek, radio/konsola, schowek, osłony kolumny i kolan.',
      'Kolumna z przełącznikami, jeśli konwersja przez granicę; układ SIR zgodny z autem — bez rozbrajania modułów.',
      'Test na dawcy przed demontażem: zegary, kontrolki, HVAC, dmuchawa, światła, wycieraczki, radio.',
      'Bez tabliczki VIN dawcy jako „części zamiennej” — tożsamość zostaje przy aucie (C9).',
    ] }],
    partIds: ['zegary-dawca', 'hvac-panel', 'deska-nakladka'],
    toolNames: ['Etykiety i marker do wiązki', 'Zestaw narzędzi do tapicerki (trim removal)'],
    links: [{ href: '/poradniki/wnetrze', label: 'Wnętrze: kolory, nakładki, SIR' }],
    answers: [
      { label: 'Wymiana w tej samej generacji', next: 'R4' },
      { label: 'Plan przez granicę z dawcą', next: 'R5' },
      { label: 'VIN plate — przypomnienie', next: 'C9' },
    ],
    sources: [SRC_FORUM_DASH, SRC_PL],
  },
  O1: {
    id: 'O1', kind: 'info', title: 'Dlaczego sam grille nie wystarcza?', short: 'Bo grille to skorupa; światła, filler i wsporniki robią resztę przodu.',
    sections: [{ heading: 'Wyjaśnienie', body: [
      'Skorupa grille wisi na core support i otacza reflektory, ale kierunki, lampy narożne, filler nad zderzakiem i wsporniki zderzaka należą do generacji przodu. Zmiana samej skorupy zostawia szczeliny, martwe kierunki albo narożniki, które nie wchodzą w otwory.',
      'Dlatego konwersje kupuje się jako komplet dawcy, a nie „grille z ogłoszenia”. Najtańsza skorupa bez fillera i lamp zwykle kończy się drożej niż komplet.',
    ] }],
    answers: [
      { label: 'Checklista dawcy przodu', next: 'C11' },
      { label: 'Plan grille 1994+', next: 'R1' },
    ],
    sources: [SRC_FORUM_GRILLE],
  },
  O2: {
    id: 'O2', kind: 'info', title: 'Dlaczego deska przez granicę 1994/95 jest trudna?', short: 'Plastik pasuje, elektryka nie: wiązka, zegary, HVAC, kolumna, SIR.',
    sections: [{ heading: 'Wyjaśnienie', body: [
      'W 1995 GM zmienił nie tylko kształt deski, ale cały kokpit jako system: zegary, przełączniki, panel HVAC, kolumnę, skrzynkę bezpieczników i wiązkę kabiny. Do tego doszła poduszka kierowcy, a w 1997 pasażera.',
      'Dlatego właściciele mówią: deska siada i przykręca się, ale wiązka jest koszmarem. Sukces wymaga kompletnego dawcy i schematów obu roczników; bez nich projekt kończy się autem bez zegarów, HVAC albo z kontrolką AIR BAG.',
    ] }],
    answers: [
      { label: 'Wiązka kabiny i HVAC', next: 'C7' },
      { label: 'Plan z kompletnym dawcą albo odpuść', next: 'R5' },
    ],
    sources: [SRC_FORUM_DASH],
  },
  O3: {
    id: 'O3', kind: 'info', title: 'Koszty i źródła części w PL/EU — ogólnie, bez wymyślonych cen', short: 'Licz komplet + transport + lakier + drobiazgi. Cen nie zgadujemy.',
    sections: [
      { heading: 'Z czego składa się koszt', bullets: [
        'Komplet dawcy (grille/front clip/deska z wiązką) zamiast pojedynczych części z kilku ogłoszeń.',
        'Transport gabarytów: deska i front clip to paleta, nie paczka; w PL/EU szukaj dawców GMT400 na portalach ogłoszeniowych i w grupach właścicieli, w USA licz wysyłkę, cło i VAT ogólnie (przewodnik gdzie kupić).',
        'Lakierowanie fillera, fascii, maski i błotników oraz naprawa zaczepów; przy desce barwienie pod kolor wnętrza.',
        'Drobiazgi, które zawsze wychodzą: zaczepy, żarówki, gniazda, adaptery wtyczek, uszczelki, śruby.',
      ] },
      { heading: 'Źródła', bullets: [
        'PL/EU: dawcy z rozbiórki, ogłoszenia właścicieli GMT400, sklepy z częściami USA w Europie — dostępność zmienna, sprawdzaj na żywo.',
        'USA: sklepy specjalistyczne GMT400 i marketplace; grille i lampy zamienników bywają gorzej spasowane niż oryginał.',
        'Nie podajemy cen: nie zweryfikowaliśmy ich w tej sesji, a rozrzut między kompletem dawcy a nowymi zamiennikami jest zbyt duży na jedną liczbę.',
      ] },
    ],
    links: [
      { href: '/poradniki/gdzie-kupic', label: 'Gdzie kupić części: PL/EU/USA, cło i VAT ogólnie' },
      { href: '/katalog-czesci', label: 'Katalog części' },
    ],
    answers: [
      { label: 'Checklista dawcy przodu', next: 'C11' },
      { label: 'Checklista dawcy deski', next: 'C12' },
    ],
    sources: [SRC_FORUM_GRILLE, SRC_FORUM_CLIP],
  },
  R1: {
    id: 'R1', kind: 'solution', title: 'Plan: grille 1994–1998 na aucie 1988–1993', short: 'Komplet dawcy, przymiarka na sucho, wiązka adapterami, ustawienie świateł.',
    graphic: 'core-support-filler',
    sections: [{ heading: 'Kroki', steps: [
      'Zbierz komplet: skorupa 1994+ pod Twoją markę, filler środkowy i narożne, wsporniki wewnętrzne zderzaka, lampy narożne, kierunki w zderzaku, wtyczki.',
      'Zdejmij stary grille (śruby górne i zaczepy), sfotografuj wiązkę i mocowania.',
      'Przymierz filler i wsporniki na sucho; dopiero potem skorupę. Szczeliny ustawiaj na wspornikach, nie siłą na plastiku.',
      'Przenieś kierunki do zderzaka, podłącz adapterami; sprawdź wszystkie światła i masy.',
      'Ustaw reflektory, dokręć grille, sprawdź zamek maski i szczeliny po zamknięciu maski.',
    ] }],
    partIds: ['grille-94-chevy', 'grille-94-gmc', 'filler-94', 'lampy-narozne', 'kierunki-zderzak'],
    toolNames: ['Zestaw narzędzi do tapicerki (trim removal)', 'Multimetr + próbnik 12 V'],
    links: [{ href: '/poradniki/swiatla-4hi', label: 'Światła 4-Hi po konwersji' }],
    answers: [],
    sources: [SRC_FORUM_GRILLE, SRC_MANUAL4],
  },
  R2: {
    id: 'R2', kind: 'solution', title: 'Plan: powrót do quad sealed beam 1988–1989', short: 'Oryginalna skorupa, reflektory quad, filler i wiązka dawcy.',
    sections: [{ heading: 'Kroki', steps: [
      'Zbierz komplet quad: skorupa 1988–1989 (oryginał spasowany lepiej niż zamiennik), cztery reflektory z ramkami, kierunki w grille, narożniki, filler i wsporniki generacji.',
      'Sprawdź otwory core support pod mocowania quad; NIEPEWNOŚĆ co do otworów 88–89 rozstrzygnij przymiarką, nie wiertarką.',
      'Podłącz reflektory adapterami do wiązki composite; sprawdź mijania/drogowe i kierunki.',
      'Ustaw światła i szczeliny; zachowaj zdjęty komplet composite — powrót do oryginału auta podnosi wartość.',
    ] }],
    partIds: ['grille-88-quad', 'wiazka-swiatel', 'lampy-narozne'],
    links: [{ href: '/poradniki/historia-wersje-konwersje', label: 'Historia: quad 1988–1989' }],
    answers: [],
    sources: [SRC_FORUM_GRILLE],
  },
  R3: {
    id: 'R3', kind: 'solution', title: 'Plan: Chevy ↔ GMC w tej samej generacji', short: 'Skorupa + lampy narożne drugiej marki. Najprostsza konwersja przodu.',
    sections: [{ heading: 'Kroki', steps: [
      'Kup skorupę drugiej marki z tej samej generacji grille i jej lampy narożne; reflektory i kierunki zostają.',
      'Zdejmij skorupę (śruby górne, zaczepy), przenieś emblemat tylko jeśli chcesz — bez logo w grafice, w aucie decydujesz Ty.',
      'Załóż narożniki właściwej marki, skorupę na zaczepy, dokręć śruby górne.',
      'Sprawdź wszystkie światła i szczeliny; zachowaj starą skorupę z narożnikami jako komplet.',
    ] }],
    partIds: ['grille-94-gmc', 'grille-94-chevy', 'lampy-narozne'],
    links: [{ href: '/poradniki/zamiennosc', label: 'Zamienność części' }],
    answers: [],
    sources: [SRC_FORUM_GRILLE, SRC_MANUAL4],
  },
  R4: {
    id: 'R4', kind: 'solution', title: 'Plan: wymiana deski w tej samej generacji', short: 'SIR procedurą, oznaczone złącza, kolumna w dół, deska jako nośnik.',
    graphic: 'deska-generacje',
    sections: [{ heading: 'Kroki (skrót, szczegóły w przewodniku wnętrza)', steps: [
      'Wyłącz SIR procedurą z manuala rocznika i odczekaj energię rezerwową; odłącz akumulator.',
      'Zdejmij ramkę zegarów, osłony dolne, schowek, radio/HVAC i zegary; oznacz każde złącze.',
      'Opuść kolumnę kierownicy (mocowania 15 mm wg forum 95+), odkręć mocowania deski przy szybie, dole i bokach (7/13 mm).',
      'Wysuń deskę jako kompletny nośnik z pomocnikiem; przenieś wiązkę i osprzęt na dawcę na stole.',
      'Montaż odwrotnie; śruby wspornika poduszki pasażera 20 N·m; po podłączeniu kontrolka AIR BAG miga 7 razy i gaśnie.',
      'Tabliczka VIN auta zostaje czytelna i zgodna z dowodem (C9).',
    ] }],
    partIds: ['deska-nakladka', 'hvac-panel'],
    toolNames: ['Nasadki 7/10/13/15 mm + grzechotka', 'Etykiety i marker do wiązki', 'Zestaw narzędzi do tapicerki (trim removal)'],
    links: [{ href: '/poradniki/wnetrze', label: 'Wnętrze: demontaż deski i SIR krok po kroku' }],
    answers: [],
    sources: [SRC_FORUM_DASH, SRC_MANUAL4],
  },
  R5: {
    id: 'R5', kind: 'solution', title: 'Plan: deska przez granicę 1994/95 — tylko z kompletnym dawcą', short: 'Dawca kompletny + schematy obu roczników + sprawny SIR. Inaczej odpuść.',
    sections: [
      { heading: 'Warunki startu', bullets: [
        'Kompletny dawca wg C12, schematy elektryczne obu roczników i czas liczony w dniach.',
        'Układ SIR zgodny z autem i sprawny; bez rozbrajania i omijania modułów.',
        'Plan na zegary (sygnały, kontrolki, udokumentowany przebieg) i HVAC (panel, siłowniki, dmuchawa).',
      ] },
      { heading: 'Kroki', steps: [
        'Przetestuj dawcę przed demontażem: zegary, HVAC, światła, wycieraczki, radio, kontrolki.',
        'Wyłącz SIR procedurą, oznacz i sfotografuj wiązki auta i dawcy.',
        'Przenieś deskę z wiązką kabiny, zegarami, HVAC, przełącznikami i kolumną jako system; przejścia grodziowe dopasuj bez cięcia, jeśli się da.',
        'Podłączaj obwód po obwodzie z próbnikiem; masy oczyść; dopiero na końcu akumulator i test kontrolek.',
        'Test drogowy: zegary, HVAC, światła, wycieraczki, tempomat, kontrolka AIR BAG. Dokumentuj wymianę zegarów i zachowaj starą deskę z wiązką.',
      ] },
      { heading: 'Kiedy odpuścić', body: ['Brak kompletnego dawcy, brak schematów, niezgodny SIR albo auto potrzebne na co dzień — wtedy lepsza jest sprawna deska własnej generacji albo nakładka. Konwersja przez granicę to projekt hobbystyczny, nie naprawa.'] },
    ],
    partIds: ['zegary-dawca', 'hvac-panel'],
    toolNames: ['Multimetr + próbnik 12 V', 'Etykiety i marker do wiązki'],
    links: [
      { href: '/poradniki/elektryka-masy', label: 'Elektryka i masy' },
      { href: '/poradniki/wnetrze', label: 'Wnętrze i SIR' },
    ],
    answers: [],
    sources: [SRC_FORUM_DASH, SRC_MANUAL4, SRC_PL],
  },
  R6: {
    id: 'R6', kind: 'solution', title: 'Plan: front clip Escalade/Denali krok po kroku', short: 'Komplet dawcy, core support zostaje, lakier i cladding zaplanuj przed montażem.',
    graphic: 'escalade-clip',
    sections: [{ heading: 'Kroki', steps: [
      'Zbierz komplet wg C10/C11 i zdecyduj o claddingu: listwy, cały cladding albo szpachlowanie otworów błotników.',
      'Zdejmij przód auta: grille, lampy, zderzak, błotniki, maskę; sfotografuj wiązkę i mocowania.',
      'Przymierz błotniki i maskę dawcy na sucho, ustaw szczeliny drzwi i maski.',
      'Załóż fascię/grille z adapterem zamka maski, lampy i zderzak ze wzmocnieniem; podłącz światła i sprawdź kierunki/pozycyjne.',
      'Lakieruj komplet w kolor auta albo świadomie zostaw dwukolor; ustaw reflektory i zamek maski.',
    ] }],
    partIds: ['escalade-fascia', 'lampy-narozne'],
    links: [
      { href: '/poradniki/historia-wersje-konwersje', label: 'Historia: Escalade/Denali' },
      { href: '/poradniki/gdzie-kupic', label: 'Gdzie kupić części' },
    ],
    answers: [],
    sources: [SRC_FORUM_CLIP],
  },
};
