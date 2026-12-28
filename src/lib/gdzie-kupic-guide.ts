import type { GuideGraphic, GuideNode, GuidePart, GuideTool, GuideValue } from './guide-tree';

/**
 * Przewodnik Gdzie kupić części GMT400 (PL/EU/USA) — drzewko decyzyjne.
 * Sklepy i status RockAuto zweryfikowane 19.12.2026 (strony otwarte w sesji).
 * Bez Allegro/OLX/grup FB (decyzja Pawła 2026-12-09 — na później).
 * Ceny świadomie nie są pokazywane. Sklepy podajemy z nazwy i miasta, bez
 * linków (decyzja Pawła 22.12.2026) — klikalne są linki afiliacyjne Amazon
 * przez centralny helper affiliate (tag tylko dla rynku, dla którego go ustawiono) przy numerach części, bez niezweryfikowanych ASIN.
 */

export const GDZIE_CHECKED = '19.12.2026';

export type Shop = { name: string; region: 'PL' | 'EU' | 'USA'; note: string };

export const GDZIE_SHOPS: Shop[] = [
  { name: 'PartUSA (Wałbrzych)', region: 'PL', note: 'Części do aut amerykańskich każdej marki; kontakt telefoniczny i mailowy na stronie głównej.' },
  { name: 'USAuta.pl (Łódź)', region: 'PL', note: 'Większość części w magazynie wg sklepu; zapytanie o część spoza katalogu i sprowadzenie przez hurtownie w USA.' },
  { name: 'Amerpol (Warszawa-Wesoła)', region: 'PL', note: 'Od 1997 r.; oryginały Ford/Chrysler/GM/Jeep i zamienniki m.in. Moog, ACDelco; ściąganie części z USA na zamówienie; kurier DPD.' },
  { name: 'Części-usa.com.pl (Jelenia Góra)', region: 'PL', note: 'Od 2009 r.; zamienniki i oryginały, sprzedaż stacjonarna i wysyłkowa.' },
  { name: 'US-Partscenter (UE)', region: 'EU', note: 'Magazyn w Europie (Hendrik-Ido-Ambacht, NL); sklep deklaruje 30 dni na zwrot i pomoc po VIN; na stronie informacja o wstrzymaniu wysyłek RockAuto do UE od sierpnia 2026.' },
  { name: 'American Parts (UE)', region: 'EU', note: 'Wysyłka do pozostałej UE 3–4 dni robocze i 30 dni na zwrot wg strony; wyszukiwanie po numerze OEM.' },
  { name: 'AUTODOC.pl (katalog ogólny)', region: 'EU', note: 'Katalog ogólny części zamiennych; do GMT400 dobieraj po numerze OE, nie tylko po modelu — katalog bywa niepełny dla aut z USA.' },
  { name: 'Summit Racing — wysyłka do Europy (USA)', region: 'USA', note: 'Opcje DHL/FedEx/UPS i GDN z kosztem landed (cło i podatek w cenie) przy kasie; dokładny koszt przed płatnością.' },
  { name: 'LMC Truck — katalog 1988–98 (USA)', region: 'USA', note: 'Katalog części do Chevy/GMC 1988–98 (blacharka, wnętrze, uszczelki); przykładowa strona katalogu — wysyłkę do PL potwierdź przy kasie.' },
  { name: 'GM Parts Direct — katalog OE (USA)', region: 'USA', note: 'Oryginalne części GM/ACDelco, wyszukiwanie po VIN i numerze części; przykładowa strona produktu — wysyłkę do PL potwierdź przy kasie.' },
];

export const GDZIE_GRAPHICS: Record<string, GuideGraphic> = {
  sciezka: {
    id: 'sciezka', src: '/gdzie-kupic-illustrations/sciezka-zakupu.svg',
    alt: 'Ilustracja techniczna ścieżki zakupu części GMT400: auto i sklep w Polsce, Europa, paczka z USA',
    plate: 'PL · EU · USA', view: 'Ścieżka zakupu',
    caption: 'Kolejność poszukiwań: najpierw sklepy w Polsce, potem Europa bez cła, na końcu USA z wysyłką i odprawą. Im dalej, tym ważniejszy numer OE i koszt całkowity.',
    legend: ['Polska: magazyn i zwrot po polsku', 'Europa: bez cła, wysyłka kilka dni', 'USA: najszerszy wybór, cło/VAT i czas'],
  },
  weryfikacja: {
    id: 'weryfikacja', src: '/gdzie-kupic-illustrations/weryfikacja-oe.svg',
    alt: 'Ilustracja techniczna weryfikacji numeru OE: część, lupa i lista kontrolna dopasowania',
    plate: 'NUMER OE', view: 'Weryfikacja',
    caption: 'Numer OE z katalogu GM, porównanie ze starą częścią (zdjęcia, pomiary, złącza) i lista kontrolna przed płatnością chronią przed złą częścią.',
    legend: ['Stara część i jej numer', 'Katalog: VIN, RPO, rysunek zespołu', 'Checklista przed zapłatą'],
  },
  paczka: {
    id: 'paczka', src: '/gdzie-kupic-illustrations/paczka-clo.svg',
    alt: 'Ilustracja techniczna etapów paczki z USA: sklep, transport, odprawa celna, doręczenie',
    plate: 'PACZKA Z USA', view: 'Etapy',
    caption: 'Etapy zakupu z USA: zamówienie, transport międzynarodowy, odprawa (cło i VAT, o ile nie są w cenie landed), doręczenie. Koszt całkowity licz przed zapłatą.',
    legend: ['Sklep w USA i wysyłka', 'Transport do Europy', 'Odprawa: cło i VAT', 'Doręczenie w Polsce'],
  },
  flagi: {
    id: 'flagi', src: '/gdzie-kupic-illustrations/czerwone-flagi.svg',
    alt: 'Ilustracja techniczna czerwonych flag sprzedawcy części: profil sprzedawcy i cztery flagi ostrzegawcze',
    plate: 'CZERWONE FLAGI', view: 'Bezpieczeństwo',
    caption: 'Sygnały ostrzegawcze: brak danych firmy, płatność tylko przelewem na prywatne konto, cena wyraźnie poniżej rynku, brak zdjęć konkretnej części.',
    legend: ['Brak danych firmy i regulaminu', 'Płatność bez ochrony kupującego', 'Cena zbyt dobra, presja czasu', 'Zdjęcia katalogowe zamiast części'],
  },
};

export const GDZIE_PARTS: GuidePart[] = [
  { id: 'swieca-41-932', name: 'Świeca zapłonowa OE (przykład numeru OE)', number: 'AC 41-932', fitment: 'Vortec 4.3/5.0/5.7/7.4, 1996–2000 — przykład części eksploatacyjnej', note: 'Numer z przewodnika Zapłon (manual GM). Szukaj po numerze, nie po opisie.', search: 'ACDelco 41-932 spark plug' },
  { id: 'filtr-gf652', name: 'Filtr paliwa (przykład zamiennika numeru)', number: 'ACDelco GF652', gmNumber: '25171792', fitment: 'filtr w linii; fabrycznie AC GF626, GF652 to późniejszy zamiennik', note: 'Przykład supersesji numeru — szczegóły w przewodniku Paliwo CSFI.', search: 'ACDelco GF652 fuel filter' },
  { id: 'termostat-131-113', name: 'Termostat (przykład eksploatacyjny)', number: 'ACDelco 131-113', fitment: '195 °F (91 °C), Vortec — potwierdź po silniku i roczniku', note: 'Numer z przewodnika Chłodzenie.', search: 'ACDelco 131-113 thermostat 195' },
  { id: 'plyn-12378396', name: 'Płyn skrzynki NVG 246 (przykład OE tylko)', number: 'GM 12378396', gmNumber: '12378396', fitment: 'tylko NVG 246 NP8 (AutoTrak II), ok. 2,3 l', note: 'Przykład części, gdzie zamiennik „podobny” to błąd — patrz przewodnik Napęd 4x4.', search: 'ACDelco Auto Trak II transfer case fluid 12378396' },
  { id: 'kopulka-d329a', name: 'Kopułka rozdzielacza', number: 'ACDelco D329A', gmNumber: '10452459', fitment: 'Vortec 1996–2002 (dopasuj po rozdzielaczu)', note: 'Wymieniaj razem z palcem D465 — przewodnik Zapłon.', asin: 'B000BYD3RC', search: 'ACDelco D329A distributor cap' },
  { id: 'palec-d465', name: 'Palec rozdzielacza (rotor)', number: 'ACDelco D465', gmNumber: '10452457', fitment: 'Vortec 1996–2000', note: 'Para do kopułki D329A — przewodnik Zapłon.', asin: 'B000BYGD2O', search: 'ACDelco D465 distributor rotor' },
  { id: 'przewody-9718q', name: 'Komplet przewodów zapłonowych V8 (8 + przewód cewki)', number: 'ACDelco 9718Q', gmNumber: '88862381', fitment: 'V8 1996–2003, m.in. Suburban 1999 5.7', note: 'Uwaga: zestaw 9746MM jest do V6 4.3 — nie do V8.', asin: 'B000S2SRXC', search: 'ACDelco 9718Q spark plug wire set' },
  { id: 'pompa-252-711', name: 'Pompa wody ACDelco (GM 88926225)', number: 'ACDelco 252-711', fitment: '4.3/5.0/5.7 Vortec 1996–1999 — zweryfikuj po VIN', note: 'Numer z przewodnika Chłodzenie; pompa Vortec nie jest zamienna ze starszymi pompami TBI.', search: 'ACDelco 252-711 water pump Vortec' },
  { id: 'filtr-tf289', name: 'Zestaw filtra ATF ACDelco (płytka miska)', number: 'ACDelco TF289', fitment: '4L60-E 1993–1999, płytka miska — zweryfikuj głębokość miski i VIN', note: 'Numer z przewodnika Skrzynia 4L60-E.', search: 'ACDelco TF289 4L60E transmission filter kit' },
];

export const GDZIE_TOOLS: GuideTool[] = [
  { name: 'Suwmiarka do pomiaru starej części', search: 'digital caliper 150mm', note: 'Średnice, rozstawy otworów i gwinty porównasz przed zamówieniem.' },
  { name: 'Zestaw do pomiaru gwintów', search: 'thread pitch gauge metric imperial', note: 'GMT400 miesza gwinty metryczne i calowe — sprawdź przed zakupem śrub i złączek.' },
];

export const GDZIE_VALUES: GuideValue[] = [
  { label: 'RockAuto → UE/PL', value: 'sprzedaż wstrzymana od 12.08.2026 (PPWR — rozporządzenie o opakowaniach); brak potwierdzenia wznowienia na 19.12.2026', source: 'komunikat RockAuto cytowany publicznie + US-Partscenter, sprawdzono 19.12.2026' },
  { label: 'Sklepy PL zweryfikowane', value: 'PartUSA, USAuta.pl, Amerpol, Części-usa.com.pl — strony otwarte w sesji', source: 'sprawdzono 19.12.2026' },
  { label: 'Sklepy EU zweryfikowane', value: 'US-Partscenter, American Parts, AUTODOC.pl (katalog) — strony otwarte w sesji', source: 'sprawdzono 19.12.2026' },
  { label: 'Sklepy USA zweryfikowane', value: 'Summit Racing (wysyłka do Europy), LMC Truck 1988–98, GM Parts Direct (OE) — strony otwarte w sesji', source: 'sprawdzono 19.12.2026' },
  { label: 'Ceny', value: 'nie pokazujemy cen — zmieniają się szybciej niż przewodnik; porównuj koszt całkowity z wysyłką i odprawą', source: 'zasada przewodnika' },
];

const L = {
  zaplon: { href: '/poradniki/zaplon', label: 'Przewodnik: zapłon' },
  paliwo: { href: '/poradniki/paliwo-csfi', label: 'Przewodnik: paliwo CSFI' },
  chlodzenie: { href: '/poradniki/chlodzenie', label: 'Przewodnik: chłodzenie' },
  hamulce: { href: '/poradniki/hamulce-abs', label: 'Przewodnik: hamulce i ABS' },
  naped: { href: '/poradniki/naped-4x4', label: 'Przewodnik: napęd 4x4' },
  skrzynia: { href: '/poradniki/skrzynia-4l60e', label: 'Przewodnik: skrzynia 4L60-E' },
  diagnoza: { href: '/diagnoza', label: 'Diagnoza objawów' },
  kody: { href: '/kody-obd', label: 'Kody OBD' },
  rpo: { href: '/narzedzia/rpo', label: 'Dekoder RPO' },
  vin: { href: '/vin', label: 'Dekoder VIN' },
  silniki: { href: '/silniki', label: 'Karty silników' },
  skrzynie: { href: '/skrzynie', label: 'Karty skrzyń' },
  czesci: { href: '/narzedzia/czesci', label: 'Narzędzie: części' },
  czyPasuje: { href: '/narzedzia/czy-ta-czesc-pasuje', label: 'Czy ta część pasuje?' },
};
const S = (t: string) => `${t} (sprawdzono ${GDZIE_CHECKED})`;

export const GDZIE_START = 'E0';

export const GDZIE_NODES: Record<string, GuideNode> = {
  E0: {
    id: 'E0', kind: 'start', title: 'Gdzie kupić część do GMT400?',
    short: 'Zacznij od numeru OE, potem PL → EU → USA. Wybierz swoją sytuację.',
    graphic: 'sciezka',
    sections: [{ heading: 'Zasada przewodnika', body: [
      'Najdroższy błąd przy GMT400 to kupno „prawie takiej” części: inny rocznik, inny napęd, inne złącze. Dlatego kolejność jest stała: najpierw numer OE i weryfikacja dopasowania (VIN/RPO/katalog), potem decyzja OE/zamiennik/używana, dopiero potem sklep.',
      'Ścieżka sklepów: Polska (magazyn, zwrot po polsku), Europa (bez cła), USA (najszerszy wybór, ale wysyłka, cło/VAT i czas). RockAuto od 12.08.2026 nie sprzedaje do UE — szczegóły w osobnym węźle.',
    ], bullets: ['Bez Allegro/OLX i grup FB na razie — świadoma decyzja redakcyjna, wrócimy do nich osobno.', 'Cen tu nie ma: porównuj koszt całkowity w dniu zakupu.'] }],
    links: [L.czyPasuje, L.rpo, L.vin, L.diagnoza],
    answers: [
      { label: 'Nie znam numeru części', next: 'A1' },
      { label: 'Mam numer OE — gdzie kupić?', next: 'A2' },
      { label: 'Część eksploatacyjna, potrzebna szybko', next: 'A3' },
      { label: 'Część niedostępna / blacharka / wnętrze', next: 'A4' },
      { label: 'Boję się złej części albo oszustwa', next: 'A5' },
      { label: 'Co z RockAuto?', next: 'T8' },
    ],
    sources: [S('Strony sklepów PL/EU/USA otwarte w sesji'), 'Plan poradników, sekcja 6 (sklepy PL/EU/USA, decyzja bez Allegro/OLX/grup FB)'],
  },
  A1: {
    id: 'A1', kind: 'question', title: 'Nie znasz numeru części — ustal go przed zakupem',
    short: 'Opis „pompa do Suburbana 99” nie wystarczy. Potrzebny numer OE albo dokładna identyfikacja zespołu.',
    graphic: 'weryfikacja',
    sections: [{ heading: 'Trzy źródła numeru', bullets: [
      'Katalog części GM po VIN: rysunek zespołu i numer OE dla Twojej konfiguracji.',
      'Stara część: numer odlewu/naklejki, zdjęcia złączy i pomiary — często szybsze niż katalog.',
      'Przewodniki gmt400.pl: przy częściach podajemy numery (np. świeca AC 41-932, filtr GF652) z linkiem do wyszukiwania.',
    ], body: ['Jeśli numeru nie da się ustalić, wyślij sklepowi w PL VIN, RPO i zdjęcia starej części — dobór po VIN deklarują m.in. sklepy specjalistyczne w PL i EU (sprawdzono 19.12.2026).'] }],
    links: [L.vin, L.rpo, L.czesci, L.silniki],
    answers: [
      { label: 'Jak znaleźć numer OE krok po kroku', next: 'T1' },
      { label: 'Mam starą część w ręku', next: 'T2' },
      { label: 'OE, zamiennik czy używana?', next: 'T3' },
    ],
    sources: [S('Chevrolet: wyszukiwanie części po VIN/numerze'), S('Strony sklepów PL/EU')],
  },
  A2: {
    id: 'A2', kind: 'question', title: 'Masz numer OE — wybierz ścieżkę zakupu',
    short: 'Ten sam numer sprawdź w PL, EU i USA. Porównuj koszt całkowity i warunki zwrotu.',
    graphic: 'sciezka',
    sections: [{ heading: 'Jak porównywać oferty', bullets: [
      'PL: cena z VAT + kurier, zwrot w Polsce, często część na magazynie.',
      'EU: cena + wysyłka międzynarodowa, bez cła wewnątrz UE; sprawdź koszt wysyłki do PL przy kasie.',
      'USA: cena + wysyłka + cło/VAT (chyba że landed/DDP) + ryzyko zwrotu za ocean.',
      'Amazon: szybkie wyszukiwanie po numerze; sprzedawca i kraj wysyłki decydują o zwrocie.',
    ] }],
    links: [L.czyPasuje, L.diagnoza],
    answers: [
      { label: 'Sklepy w Polsce', next: 'T4' },
      { label: 'Sklepy w Europie', next: 'T6' },
      { label: 'Sklepy w USA i wysyłka', next: 'T7' },
      { label: 'Amazon po numerze części', next: 'T10' },
    ],
    sources: [S('Strony sklepów PL/EU/USA')],
  },
  A3: {
    id: 'A3', kind: 'question', title: 'Część eksploatacyjna potrzebna szybko',
    short: 'Filtry, świece, termostat, klocki: najpierw magazyn w PL, potem EU. USA tylko przy planowym serwisie.',
    sections: [{ heading: 'Zasada szybkości', body: [
      'Przy eksploatacji czas zwykle kosztuje więcej niż różnica ceny. Sklepy PL deklarują magazyn i sprowadzanie braków (USAuta, Amerpol — sprawdzono 19.12.2026), a EU to zwykle kilka dni wysyłki. Zakup z USA planuj z wyprzedzeniem i łącz kilka części w jedną paczkę.',
    ] }],
    partIds: ['swieca-41-932', 'kopulka-d329a', 'palec-d465', 'przewody-9718q', 'filtr-gf652', 'termostat-131-113'],
    links: [L.zaplon, L.paliwo, L.chlodzenie, L.hamulce],
    answers: [
      { label: 'Lista typowych części i gdzie je brać', next: 'R8' },
      { label: 'Sklepy w Polsce', next: 'T4' },
      { label: 'Katalogi ogólne (AUTODOC i podobne)', next: 'T5' },
    ],
    sources: [S('USAuta.pl i Amerpolczesci.pl — magazyn i sprowadzanie')],
  },
  A4: {
    id: 'A4', kind: 'question', title: 'Część niedostępna, blacharka albo wnętrze',
    short: 'Tu wygrywają katalogi specjalistyczne USA (LMC), NOS, regeneracja i dobra używana.',
    sections: [{ heading: 'Gdzie szukać trudnych części', bullets: [
      'Blacharka, uszczelki, wnętrze 1988–98: katalog LMC Truck (USA) — przykładowe strony otwarte 19.12.2026.',
      'Numer OE wycofany (discontinued): sprawdź supersesję numeru, zapasy dealerów (NOS) i zamienniki marek znanych.',
      'Podzespoły (rozrusznik, alternator, pompa wspomagania, zaciski): często regeneracja w PL jest szybsza niż import.',
      'Forum gmt400.com: wątki o źródłach części streszczamy własnymi słowami w węźle I2.',
    ] }],
    links: [L.diagnoza, L.silniki, L.skrzynie],
    answers: [
      { label: 'Regeneracja starej części', next: 'R5' },
      { label: 'Używana część bezpiecznie', next: 'R6' },
      { label: 'NOS i katalog GM', next: 'R7' },
      { label: 'Sklepy USA (LMC, Summit, GM OE)', next: 'T7' },
      { label: 'Doświadczenia z forum gmt400.com', next: 'I2' },
    ],
    sources: [S('LMC Truck katalog 1988–98'), S('Forum gmt400.com — wątki zakupowe')],
  },
  A5: {
    id: 'A5', kind: 'question', title: 'Boisz się złej części albo oszustwa — dobrze',
    short: 'Większość strat to zła część bez zwrotu albo sprzedawca-widmo. Sprawdź obie rzeczy przed płatnością.',
    graphic: 'flagi',
    sections: [{ heading: 'Dwa ryzyka, dwie kontrole', bullets: [
      'Zła część: numer OE + zdjęcia/pomiary starej części + potwierdzenie dopasowania na piśmie.',
      'Oszustwo: dane firmy, regulamin, płatność z ochroną, realne zdjęcia części.',
      'Zwrot: kto płaci za odesłanie i w jakim terminie — ustal przed zakupem, nie po.',
    ] }],
    links: [L.czyPasuje, L.rpo],
    answers: [
      { label: 'Weryfikacja dopasowania', next: 'T2' },
      { label: 'Czerwone flagi sprzedawcy', next: 'T12' },
      { label: 'Zwroty i reklamacja', next: 'T11' },
      { label: 'Checklista przed płatnością', next: 'R9' },
    ],
    sources: ['Zasady przewodnika; warunki zwrotów sklepów EU sprawdzono 19.12.2026 (US-Partscenter, American Parts: 30 dni wg stron)'],
  },
  T1: {
    id: 'T1', kind: 'check', level: 'każdy', title: 'Numer OE krok po kroku: VIN, RPO, katalog',
    short: 'VIN identyfikuje auto, RPO wyposażenie, katalog GM daje numer części dla zespołu.',
    graphic: 'weryfikacja',
    sections: [
      { heading: 'Procedura', steps: [
        'Spisz VIN (17 znaków) i kody RPO z naklejki wyposażenia — dekodery masz na gmt400.pl.',
        'W katalogu OE (np. GM Parts Direct) wybierz zespół na rysunku i odczytaj numer części; wyszukiwanie po VIN/numerze deklaruje też Chevrolet.',
        'Sprawdź supersesję: stary numer mógł zostać zastąpiony nowym (przykład: filtr GF626 → GF652).',
        'Zapisz numer OE, numer zamiennika i źródło — tym numerem pytaj każdy sklep.',
      ] },
      { heading: 'Pułapki GMT400', bullets: [
        'Ten sam model, inny napęd/hamulce/skrzynia = inna część. RPO rozstrzyga (np. NP8 vs NP1/NP2).',
        'Rocznik modelowy ≠ rok produkcji; przełomy 1994/95 i 1997/98 zmieniają wnętrze i osprzęt.',
        'Numer odlewu na obudowie to nie zawsze numer katalogowy części.',
      ] },
    ],
    partIds: ['filtr-gf652', 'plyn-12378396'],
    links: [L.vin, L.rpo, L.naped, L.skrzynia],
    answers: [
      { label: 'Mam numer — sklepy PL', next: 'T4' },
      { label: 'NOS i supersesja numerów', next: 'R7' },
      { label: 'Porównanie ze starą częścią', next: 'T2' },
    ],
    sources: [S('Chevrolet support: VIN/numer części'), S('GM Parts Direct: katalog OE po VIN/numerze'), 'Przewodniki gmt400.pl: Paliwo CSFI (GF626/GF652), Napęd 4x4 (NP8)'],
  },
  T2: {
    id: 'T2', kind: 'check', level: 'każdy', title: 'Weryfikacja dopasowania: zdjęcia, pomiary, złącza',
    short: 'Zanim zapłacisz: porównaj nową część ze starą na zdjęciach i wymiarach.',
    graphic: 'weryfikacja',
    sections: [{ heading: 'Co porównać', bullets: [
      'Złącza elektryczne: kształt, liczba pinów, kolory przewodów, zatrzaski.',
      'Wymiary: średnice, rozstawy otworów, długość, gwinty (metryczne i calowe).',
      'Strona L/P, napęd 2WD/4WD, wersja hamulców i skrzyni — najczęstsze pomyłki.',
      'Poproś sprzedawcę o zdjęcie konkretnej części i numeru na opakowaniu, nie zdjęcie katalogowe.',
      'Potwierdzenie dopasowania do VIN/RPO miej na piśmie (mail) — ułatwia zwrot.',
    ] }],
    toolNames: ['Suwmiarka do pomiaru starej części', 'Zestaw do pomiaru gwintów'],
    links: [L.czyPasuje, L.rpo, L.vin],
    answers: [
      { label: 'Checklista przed płatnością', next: 'R9' },
      { label: 'OE, zamiennik czy używana?', next: 'T3' },
      { label: 'Przyszła zła część — co teraz', next: 'R10' },
    ],
    sources: ['Zasady przewodnika (weryfikacja przed zakupem)'],
  },
  T3: {
    id: 'T3', kind: 'check', level: 'każdy', title: 'Nowa OE, zamiennik czy używana — decyzja',
    short: 'OE tam, gdzie precyzja i płyn/elektronika; dobry zamiennik w eksploatacji; używana w blacharce i wnętrzu.',
    sections: [
      { heading: 'Kiedy OE / ACDelco', bullets: ['Elektronika, czujniki, płyny specjalne (np. AutoTrak II 12378396 tylko do NVG 246), uszczelki krytyczne.', 'Gdy zamienniki mają złą opinię na forum dla tego zespołu.'] },
      { heading: 'Kiedy zamiennik', bullets: ['Eksploatacja: filtry, klocki, świece, termostat — marki znane (Moog, ACDelco i podobne oferują sklepy PL).', 'Sprawdź numer zamiennika krzyżowo z OE, nie po samym opisie auta.'] },
      { heading: 'Kiedy używana / regenerowana', bullets: ['Blacharka, wnętrze, elementy niedostępne jako nowe.', 'Podzespoły po regeneracji z gwarancją w PL zamiast importu bez gwarancji.'] },
    ],
    partIds: ['plyn-12378396', 'swieca-41-932'],
    links: [L.naped, L.zaplon, L.hamulce],
    answers: [
      { label: 'Kupuję nową w PL/EU', next: 'R1' },
      { label: 'Regeneracja', next: 'R5' },
      { label: 'Używana bezpiecznie', next: 'R6' },
    ],
    sources: [S('Amerpol: oryginały i zamienniki Moog/ACDelco'), 'Przewodnik Napęd 4x4 (płyn 12378396)'],
  },
  T4: {
    id: 'T4', kind: 'check', level: 'każdy', title: 'Sklepy w Polsce: PartUSA, USAuta, Amerpol, Części-usa',
    short: 'Pierwszy telefon/mail z numerem OE i VIN. Magazyn w PL = najszybszy zwrot.',
    sections: [{ heading: 'Zweryfikowane 19.12.2026', bullets: [
      'PartUSA (Wałbrzych) — części do aut amerykańskich każdej marki, kontakt na stronie.',
      'USAuta.pl (Łódź) — większość części w magazynie wg sklepu, sprowadzanie braków przez hurtownie USA.',
      'Amerpol (Warszawa-Wesoła, od 1997) — oryginały GM/Ford/Chrysler/Jeep, zamienniki Moog/ACDelco, ściąganie z USA na zamówienie, DPD.',
      'Części-usa.com.pl (Jelenia Góra, od 2009) — zamienniki i oryginały, stacjonarnie i wysyłkowo.',
    ], body: ['Nazwy sklepów znajdziesz w katalogu pod drzewkiem — celowo bez linków: najpierw numer OE i nasze linki przy częściach, sklep dobierzesz sam. Pytaj o: dostępność na magazynie vs sprowadzenie, termin, koszt wysyłki i zwrotu oraz potwierdzenie numeru OE do Twojego VIN.'] }],
    links: [L.czyPasuje, L.diagnoza],
    answers: [
      { label: 'Kupuję w Polsce', next: 'R1' },
      { label: 'Brak w PL — Europa', next: 'T6' },
      { label: 'Sklep sprowadzi z USA', next: 'R4' },
    ],
    sources: [S('partusa.pl, usauta.pl, amerpolczesci.pl, czesci-usa.com.pl')],
  },
  T5: {
    id: 'T5', kind: 'check', level: 'każdy', title: 'Katalogi ogólne: AUTODOC i podobne',
    short: 'Dobre do eksploatacji po numerze OE. Słabe w częściach typowo amerykańskich.',
    sections: [{ heading: 'Jak używać katalogu ogólnego', bullets: [
      'Szukaj po numerze OE/zamiennika, a model auta traktuj jako podpowiedź, nie dowód.',
      'GMT400 bywa w katalogach EU niepełne albo pod nazwami europejskimi — weryfikuj wymiary.',
      'Porównaj markę i numer producenta, nie tylko najniższą cenę.',
      'Sprawdź koszt i czas wysyłki do PL oraz warunki zwrotu przy kasie.',
    ] }],
    links: [L.czyPasuje, L.hamulce, L.chlodzenie],
    answers: [
      { label: 'Eksploatacyjne: lista i źródła', next: 'R8' },
      { label: 'Sklepy specjalistyczne EU', next: 'T6' },
      { label: 'Weryfikacja dopasowania', next: 'T2' },
    ],
    sources: [S('AUTODOC.pl — katalog części (strona kategorii otwarta w sesji)')],
  },
  T6: {
    id: 'T6', kind: 'check', level: 'każdy', title: 'Sklepy w Europie: US-Partscenter, American Parts',
    short: 'Magazyn w UE = bez cła. Sprawdź wysyłkę do PL i zwrot (30 dni wg stron).',
    sections: [{ heading: 'Zweryfikowane 19.12.2026', bullets: [
      'US-Partscenter (NL/DE): magazyn w Europie, deklarowane 30 dni na zwrot, pomoc po VIN; sklep wprost pisze o wstrzymaniu RockAuto do UE od sierpnia 2026.',
      'American Parts (EU): wysyłka do pozostałej UE 3–4 dni robocze, 30 dni na zwrot, wyszukiwanie po numerze OEM wg strony.',
      'W obu przypadkach koszt wysyłki do Polski potwierdź przy kasie — darmowa wysyłka bywa tylko krajowa (np. Niemcy).',
    ] }],
    links: [L.czyPasuje, L.diagnoza],
    answers: [
      { label: 'Kupuję w Europie', next: 'R2' },
      { label: 'Brak w EU — USA', next: 'T7' },
      { label: 'Zwroty w EU', next: 'T11' },
    ],
    sources: [S('us-partscenter.de, american-parts.eu/de')],
  },
  T7: {
    id: 'T7', kind: 'check', level: 'z narzędziami', title: 'Sklepy w USA: Summit, LMC, GM Parts Direct',
    short: 'Najszerszy wybór. Kluczowe: wysyłka do PL, koszt landed i zwrot.',
    graphic: 'paczka',
    sections: [{ heading: 'Zweryfikowane 19.12.2026', bullets: [
      'Summit Racing: wysyłka do Europy DHL/FedEx/UPS oraz GDN/UPS DDP z cłem i podatkiem w cenie landed; dokładny koszt przy kasie przed płatnością.',
      'LMC Truck: katalog Chevy/GMC 1988–98 — blacharka, wnętrze, uszczelki; wysyłkę do PL potwierdź przy kasie.',
      'GM Parts Direct: oryginały GM/ACDelco po VIN i numerze; wysyłkę do PL potwierdź przy kasie.',
      'Łącz kilka części w jedną paczkę, ale pamiętaj o wadze/gabarycie i limicie usług DDP (Summit: UPS Worldwide Economy DDP do 12 lb wg strony pomocy).',
    ] }],
    links: [L.czyPasuje, L.silniki, L.skrzynie],
    answers: [
      { label: 'Wysyłka, cło i VAT krok po kroku', next: 'T9' },
      { label: 'Kupuję bezpośrednio z USA', next: 'R3' },
      { label: 'Przez sklep w PL / pośrednika', next: 'R4' },
    ],
    sources: [S('Summit Racing Help HE-05128'), S('LMC Truck katalog 1988–98'), S('GM Parts Direct katalog OE')],
  },
  T8: {
    id: 'T8', kind: 'check', level: 'każdy', title: 'RockAuto: sprzedaż do UE wstrzymana od 12.08.2026',
    short: 'Powód: PPWR (opakowania). Na 19.12.2026 brak potwierdzenia wznowienia — nie planuj zakupu tam.',
    sections: [{ heading: 'Stan na 19.12.2026', body: [
      'RockAuto komunikował tymczasowe wstrzymanie sprzedaży do Unii Europejskiej i Irlandii Północnej od 12 sierpnia 2026 z powodu rozporządzenia PPWR o opakowaniach i odpadach opakowaniowych: do czasu deklaracji zgodności producentów i agentów do prezentowania ich organom. Zamówienia wcześniejsze, zwroty i gwarancje miały być honorowane.',
      'W tej sesji nie znaleziono potwierdzenia wznowienia sprzedaży do UE/PL; europejski sklep US-Partscenter nadal informuje, że od sierpnia 2026 RockAuto nie dostarcza do UE (sprawdzono 19.12.2026). Status oznaczamy jako niezweryfikowany co do wznowienia — przed zakupem sprawdź kasę RockAuto dla adresu w PL.',
    ], bullets: ['Katalog RockAuto nadal pomaga w identyfikacji numerów zamienników — kupuj je potem w PL/EU/USA innymi kanałami.', 'Adres w USA + forwarding to osobna usługa z własnym kosztem i ryzykiem zwrotu — licz koszt całkowity.'] }],
    links: [L.czyPasuje, L.diagnoza],
    answers: [
      { label: 'Alternatywa: sklepy EU', next: 'T6' },
      { label: 'Alternatywa: USA z wysyłką do PL', next: 'T7' },
      { label: 'Sklep w PL sprowadzi część', next: 'R4' },
    ],
    sources: ['Komunikat RockAuto cytowany publicznie (wstrzymanie od 12.08.2026, PPWR)', S('US-Partscenter: informacja o RockAuto i UE')],
  },
  T9: {
    id: 'T9', kind: 'check', level: 'z narzędziami', title: 'Wysyłka z USA do PL: etapy, cło i VAT ogólnie',
    short: 'Licz koszt landed: część + wysyłka + cło/VAT + obsługa. To informacja ogólna, nie porada podatkowa.',
    graphic: 'paczka',
    sections: [
      { heading: 'Etapy', steps: [
        'Kasa sklepu: wybierz usługę z kosztem landed/DDP (cło i podatek w cenie), jeśli dostępna — Summit deklaruje takie opcje dla Europy.',
        'Bez DDP: paczka trafia do odprawy w UE; przewoźnik/agencja celna nalicza należności i opłatę obsługi.',
        'Przygotuj fakturę z numerem części i wartością; nie zaniżaj wartości — to ryzyko prawne i ubezpieczeniowe.',
        'Odbiór: sprawdź paczkę i część od razu, zdjęcia uszkodzeń zgłoś przewoźnikowi i sklepowi.',
      ] },
      { heading: 'Zasady ogólne (nie porada podatkowa)', bullets: [
        'Import spoza UE co do zasady podlega cłu i VAT; stawki zależą od rodzaju części i aktualnych przepisów.',
        'Wewnątrz UE (sklep EU → PL) cła nie ma; VAT rozlicza sprzedawca wg zasad sprzedaży na odległość.',
        'Aktualne stawki i progi sprawdź w oficjalnych źródłach celno-podatkowych albo u agencji celnej przed dużym zamówieniem.',
      ] },
    ],
    links: [L.diagnoza],
    answers: [
      { label: 'Kupuję z USA bezpośrednio', next: 'R3' },
      { label: 'Wolę pośrednika / sklep PL', next: 'R4' },
      { label: 'Checklista przed płatnością', next: 'R9' },
    ],
    sources: [S('Summit Racing Help: opcje wysyłki do Europy, landed/DDP, kontrola celna i należności')],
  },
  T10: {
    id: 'T10', kind: 'check', level: 'każdy', title: 'Amazon.de po numerze części (Szukaj na Amazon.de)',
    short: 'Szybkie wyszukiwanie po numerze OE. Sprawdzaj sprzedawcę, kraj wysyłki i zwrot.',
    sections: [{ heading: 'Jak kupować na Amazonie bez wpadki', bullets: [
      'W przewodnikach gmt400.pl numery części są klikalne do wyszukiwania Amazon.de przez centralny helper affiliate (tag tylko dla rynku, dla którego go ustawiono) — gdy tag jest aktywny, nie płacisz więcej.',
      'Wynik wyszukiwania to nie gwarancja dopasowania: porównaj numer producenta, zdjęcia i złącza.',
      'Sprzedawca spoza UE = te same zasady importu co sklep USA; sprzedawca EU = prostszy zwrot.',
      'Forum gmt400.com: użytkownicy ostrzegają przed częściami bez znanego producenta i radzą oceniać jakość po marce i opiniach (streszczenie własne, link w I2).',
    ] }],
    partIds: ['swieca-41-932', 'kopulka-d329a', 'palec-d465', 'przewody-9718q', 'filtr-gf652', 'termostat-131-113', 'pompa-252-711', 'filtr-tf289', 'plyn-12378396'],
    links: [L.zaplon, L.paliwo, L.chlodzenie],
    answers: [
      { label: 'Weryfikacja dopasowania', next: 'T2' },
      { label: 'Czerwone flagi sprzedawcy', next: 'T12' },
      { label: 'Eksploatacyjne gdzie brać', next: 'R8' },
    ],
    sources: ['Zasada afiliacji gmt400.pl (centralny helper affiliate)', S('Forum gmt400.com — wątek o źródłach lamp/grilla')],
  },
  T11: {
    id: 'T11', kind: 'check', level: 'każdy', title: 'Zwroty i reklamacja: ustal przed zakupem',
    short: 'Termin, koszt odesłania i stan części (nie montowana) decydują, czy zwrot ma sens.',
    sections: [{ heading: 'Pytania do sprzedawcy', bullets: [
      'Ile dni na zwrot i od kiedy? (Sklepy EU sprawdzone 19.12.2026 deklarują 30 dni.)',
      'Kto płaci za odesłanie — w PL, EU i USA różnica jest zasadnicza.',
      'Czy część po przymiarce/montażu podlega zwrotowi? Zwykle nie — przymierzaj bez śladów.',
      'Reklamacja gwarancyjna: gdzie wysyłasz część i kto płaci transport?',
      'Potwierdzenie dopasowania do VIN na piśmie pomaga przy zwrocie z winy doboru.',
    ] }],
    links: [L.czyPasuje],
    answers: [
      { label: 'Przyszła zła część', next: 'R10' },
      { label: 'Checklista przed płatnością', next: 'R9' },
      { label: 'Kupuję w PL (najprostszy zwrot)', next: 'R1' },
    ],
    sources: [S('US-Partscenter i American Parts: 30 dni na zwrot wg stron')],
  },
  T12: {
    id: 'T12', kind: 'check', level: 'każdy', title: 'Czerwone flagi sprzedawcy i oszustwa',
    short: 'Brak firmy, płatność bez ochrony, cena-wabik i zdjęcia katalogowe = stop.',
    graphic: 'flagi',
    sections: [{ heading: 'Stop, jeśli widzisz', bullets: [
      'Brak danych firmy, adresu i regulaminu; kontakt tylko przez komunikator.',
      'Płatność wyłącznie przelewem na prywatne konto / kryptowalutą, odmowa płatności z ochroną kupującego.',
      'Cena wyraźnie poniżej rynku + presja „tylko dziś, inny kupiec czeka”.',
      'Zdjęcia katalogowe zamiast konkretnej części, brak numeru OE, wymijające odpowiedzi o dopasowanie.',
      'Prośba o dopłatę za „cło/ubezpieczenie” po zapłacie, z innego adresu niż sklep.',
    ], body: ['Bezpieczna alternatywa: sklep z danymi firmy w PL/EU, płatność z ochroną, potwierdzenie numeru OE i warunków zwrotu na piśmie.'] }],
    links: [L.czyPasuje, L.diagnoza],
    answers: [
      { label: 'Checklista przed płatnością', next: 'R9' },
      { label: 'Kupuję w sprawdzonym sklepie PL', next: 'R1' },
      { label: 'Używana bezpiecznie', next: 'R6' },
    ],
    sources: ['Zasady bezpieczeństwa przewodnika'],
  },
  R1: {
    id: 'R1', kind: 'solution', level: 'każdy', title: 'Kup w Polsce: najprostsza ścieżka',
    short: 'Numer OE + VIN do sklepu PL, potwierdzenie magazynu i zwrotu, potem płatność.',
    sections: [{ heading: 'Kolejność', steps: [
      'Wyślij numer OE, VIN/RPO i zdjęcie starej części do 2–3 sklepów PL z katalogu pod drzewkiem.',
      'Potwierdź: producent części, termin (magazyn/sprowadzenie), koszt wysyłki i zwrotu.',
      'Zapłać metodą z ochroną; zachowaj potwierdzenie doboru na piśmie.',
    ] }],
    links: [L.czyPasuje, L.diagnoza, L.zaplon],
    answers: [{ label: 'Checklista przed płatnością', next: 'R9' }, { label: 'Zwroty', next: 'T11' }],
    sources: [S('Sklepy PL: PartUSA, USAuta, Amerpol, Części-usa')],
  },
  R2: {
    id: 'R2', kind: 'solution', level: 'każdy', title: 'Kup w Europie: bez cła, kilka dni wysyłki',
    short: 'US-Partscenter / American Parts / katalog ogólny — koszt wysyłki do PL przy kasie.',
    sections: [{ heading: 'Kolejność', steps: [
      'Szukaj po numerze OE; przy braku zapytaj o sprowadzenie po VIN.',
      'Sprawdź koszt wysyłki do Polski i termin; darmowa wysyłka bywa tylko krajowa.',
      'Potwierdź 30-dniowy zwrot i koszt odesłania przed płatnością.',
    ] }],
    links: [L.czyPasuje, L.hamulce],
    answers: [{ label: 'Checklista przed płatnością', next: 'R9' }, { label: 'Zwroty w EU', next: 'T11' }],
    sources: [S('us-partscenter.de, american-parts.eu/de')],
  },
  R3: {
    id: 'R3', kind: 'solution', level: 'z narzędziami', title: 'Kup bezpośrednio z USA: licz koszt landed',
    short: 'Summit/LMC/GM OE. Usługa DDP/landed upraszcza odprawę; zwrot za ocean licz w ryzyku.',
    graphic: 'paczka',
    sections: [{ heading: 'Kolejność', steps: [
      'Złóż koszyk z kilku części, wybierz wysyłkę do PL i porównaj koszt landed przy kasie.',
      'Bez DDP dolicz cło/VAT i obsługę odprawy — ogólnie, bez zgadywania stawek.',
      'Płać kartą/płatnością z ochroną; zachowaj fakturę z numerami części.',
      'Po odbiorze sprawdź część przed montażem; uszkodzenia zgłoś od razu.',
    ] }],
    links: [L.czyPasuje, L.silniki, L.skrzynie],
    answers: [{ label: 'Etapy paczki i odprawy', next: 'T9' }, { label: 'Checklista przed płatnością', next: 'R9' }],
    sources: [S('Summit Racing Help HE-05128'), S('LMC Truck, GM Parts Direct')],
  },
  R4: {
    id: 'R4', kind: 'solution', level: 'każdy', title: 'Przez sklep w PL albo pośrednika',
    short: 'Sklep sprowadza część z USA: płacisz marżę za odprawę, gwarancję i zwrot w PL.',
    sections: [{ heading: 'Kiedy warto', bullets: [
      'Amerpol deklaruje ściąganie części z USA na zamówienie, USAuta sprowadzanie przez hurtownie USA (sprawdzono 19.12.2026).',
      'Ustal cenę końcową, termin i co, jeśli część będzie zła/uszkodzona — na piśmie.',
      'Forwarding z adresem w USA (np. dla RockAuto) to osobna usługa: dolicz opłaty, konsolidację paczek i ryzyko zwrotu.',
    ] }],
    links: [L.czyPasuje, L.diagnoza],
    answers: [{ label: 'Sklepy w Polsce', next: 'T4' }, { label: 'Status RockAuto', next: 'T8' }],
    sources: [S('amerpolczesci.pl, usauta.pl')],
  },
  R5: {
    id: 'R5', kind: 'solution', level: 'z narzędziami', title: 'Regeneracja: napraw starą część w PL',
    short: 'Rozrusznik, alternator, zaciski, pompa wspomagania, chłodnica — często szybciej niż import.',
    sections: [{ heading: 'Zasady regeneracji', bullets: [
      'Oddajesz własny rdzeń — dopasowanie masz z definicji; ustal zakres i gwarancję na piśmie.',
      'Zapytaj o części zamienne użyte w regeneracji (łożyska, szczotki, uszczelnienia) i test po naprawie.',
      'Porównaj koszt i termin z nową częścią z PL/EU/USA; przy elektronice regeneracja bywa jedyną opcją.',
      'Forum: przy wycofanym hydroboosterze użytkownicy wskazywali zestawy naprawcze i nowe zamienniki zamiast używanych ze złomowiska (streszczenie własne, I2).',
    ] }],
    links: [L.diagnoza, L.hamulce, L.skrzynia],
    answers: [{ label: 'Używana zamiast regeneracji?', next: 'R6' }, { label: 'Część niedostępna — inne ścieżki', next: 'A4' }],
    sources: [S('Forum gmt400.com — wątek o hydroboosterze')],
  },
  R6: {
    id: 'R6', kind: 'solution', level: 'z narzędziami', title: 'Używana część bezpiecznie',
    short: 'Blacharka i wnętrze tak; hamulce i bezpieczeństwo tylko po weryfikacji stanu.',
    sections: [{ heading: 'Zasady zakupu używanej', bullets: [
      'Zdjęcia konkretnego egzemplarza z każdej strony, numer OE i auto-dawca (rocznik, napęd).',
      'Pomiary i porównanie złączy przed płatnością; ustal zwrot przy niezgodności.',
      'Elementy bezpieczeństwa (hamulce, poduszki, pasy) — preferuj nowe/regenerowane z gwarancją.',
      'Bez Allegro/OLX/grup FB w tym przewodniku na razie — kanały używanych części opiszemy osobno po decyzji Pawła.',
    ] }],
    links: [L.czyPasuje, L.hamulce],
    answers: [{ label: 'Czerwone flagi', next: 'T12' }, { label: 'Weryfikacja dopasowania', next: 'T2' }],
    sources: ['Decyzja Pawła 2026-12-09 (bez Allegro/OLX/grup FB na razie)'],
  },
  R7: {
    id: 'R7', kind: 'solution', level: 'z narzędziami', title: 'NOS, dealer i katalog GM: część wycofana',
    short: 'Numer OE + supersesja + zapasy sieci dealerskiej. Forum: dealer sprawdzi stany w kraju (USA).',
    sections: [{ heading: 'Ścieżka NOS', steps: [
      'Ustal numer OE i jego supersesje w katalogu GM.',
      'Zapytaj sklepy PL/EU o sprowadzenie po numerze; w USA sprawdź GM Parts Direct i katalog LMC.',
      'NOS (new old stock): sprawdź stan gum/uszczelnień i datę produkcji — stara guma starzeje się na półce.',
      'Forum gmt400.com: przy grillu 15981106 użytkownicy radzili sprawdzenie stanów dealerskich po numerze (streszczenie własne, I2).',
    ] }],
    links: [L.vin, L.rpo, L.czyPasuje],
    answers: [{ label: 'Numer OE krok po kroku', next: 'T1' }, { label: 'Sklepy USA', next: 'T7' }],
    sources: [S('GM Parts Direct katalog OE'), S('Forum gmt400.com — wątek o lampach/grillu 97')],
  },
  R8: {
    id: 'R8', kind: 'solution', level: 'każdy', title: 'Typowe części eksploatacyjne: gdzie je brać',
    short: 'PL najpierw, EU potem, Amazon po numerze. Przykłady numerów z przewodników.',
    sections: [{ heading: 'Mapa eksploatacji', bullets: [
      'Świece/przewody/kopułka: sklepy PL/EU i Amazon po numerze (np. AC 41-932) — przewodnik Zapłon.',
      'Filtry oleju/powietrza/paliwa: PL/EU/katalog ogólny po numerze (filtr paliwa GF652) — przewodnik Paliwo.',
      'Termostat, pompa wody, węże: PL/EU (termostat 131-113) — przewodnik Chłodzenie.',
      'Klocki, tarcze, szczęki, przewody hamulcowe: PL/EU po wymiarach i wersji hamulców — przewodnik Hamulce.',
      'Płyny specjalne (AutoTrak II 12378396): OE/ACDelco, nie „podobny” zamiennik — przewodnik Napęd.',
      'Paski, rolki, napinacze: PL/EU po numerze i długości; porównaj trasę paska ze schematem.',
    ] }],
    partIds: ['swieca-41-932', 'kopulka-d329a', 'palec-d465', 'przewody-9718q', 'filtr-gf652', 'termostat-131-113', 'pompa-252-711', 'filtr-tf289', 'plyn-12378396'],
    links: [L.zaplon, L.paliwo, L.chlodzenie, L.hamulce, L.naped],
    answers: [{ label: 'Sklepy w Polsce', next: 'T4' }, { label: 'Amazon po numerze', next: 'T10' }],
    sources: ['Przewodniki gmt400.pl: Zapłon, Paliwo CSFI, Chłodzenie, Hamulce, Napęd 4x4'],
  },
  R9: {
    id: 'R9', kind: 'solution', level: 'każdy', title: 'Checklista przed płatnością',
    short: 'Numer, dopasowanie, koszt całkowity, zwrot, sprzedawca. Dopiero potem płać.',
    graphic: 'weryfikacja',
    sections: [{ heading: 'Pięć pytań', steps: [
      'Numer OE/zamiennika zgodny z katalogiem dla mojego VIN/RPO?',
      'Zdjęcia/pomiary/złącza porównane ze starą częścią?',
      'Koszt całkowity: część + wysyłka + cło/VAT (USA) znany przed płatnością?',
      'Zwrot: termin, koszt odesłania, warunek niemontowania — na piśmie?',
      'Sprzedawca: dane firmy, płatność z ochroną, brak czerwonych flag?',
    ] }],
    links: [L.czyPasuje, L.rpo, L.vin],
    answers: [{ label: 'Czerwone flagi', next: 'T12' }, { label: 'Zwroty', next: 'T11' }],
    sources: ['Zasady przewodnika'],
  },
  R10: {
    id: 'R10', kind: 'solution', level: 'każdy', title: 'Przyszła zła albo uszkodzona część',
    short: 'Nie montuj. Zdjęcia, zgłoszenie od razu, zwrot wg ustaleń sprzed zakupu.',
    sections: [{ heading: 'Kolejność', steps: [
      'Porównaj numer na opakowaniu i części z zamówieniem; zrób zdjęcia.',
      'Nie montuj i nie niszcz opakowania — montaż zwykle zamyka zwrot.',
      'Zgłoś sprzedawcy na piśmie w terminie zwrotu; uszkodzenie transportowe zgłoś też przewoźnikowi.',
      'Jeśli dobór potwierdził sklep po VIN, dołącz to potwierdzenie do zgłoszenia.',
      'Z USA/EU policz koszt odesłania — czasem sklep proponuje rabat/zatrzymanie części; ustal na piśmie.',
    ] }],
    links: [L.czyPasuje, L.diagnoza],
    answers: [{ label: 'Zwroty i reklamacja', next: 'T11' }, { label: 'Weryfikacja przed kolejnym zakupem', next: 'T2' }],
    sources: ['Zasady przewodnika; zwroty EU 30 dni wg sklepów sprawdzonych 19.12.2026'],
  },
  I2: {
    id: 'I2', kind: 'info', title: 'Doświadczenia z forum gmt400.com (streszczenie)',
    short: 'Własnymi słowami: marka producenta ważniejsza niż sklep, numer OE otwiera drzwi.',
    sections: [{ heading: 'Co wynika z wątków zakupowych', bullets: [
      'Lampy/grill do 97: użytkownicy polecali znane marki zamienników (TYC/Depo), LMC i RockAuto jako źródła oraz numer GM grilla 15981106 do sprawdzenia stanów dealerskich; ostrzegali przed częściami bez znanego producenta.',
      'Hydrobooster wycofany: wskazywano nowe zamienniki i zestawy naprawcze zamiast używanych ze złomowiska, z obawą o wycieki używanych.',
      'Zawieszenie/kierownica: listy części z numerami Moog i zakupami w RockAuto/Summit — dziś, po wstrzymaniu RockAuto do UE, te numery kupisz kanałami PL/EU/USA z tego przewodnika.',
    ], body: ['Linki do wątków: gmt400.com/threads/parts-list-for-my-front-end-rebuild.33945/ oraz wątek o lampach/grillu 97 (need-help-sourcing-quality-aftermarket-park-sidemarker-lights-and-maybe-grille-97). To opinie użytkowników, nie gwarancja jakości.'] }],
    links: [L.diagnoza, L.hamulce],
    answers: [{ label: 'Status RockAuto dziś', next: 'T8' }, { label: 'OE, zamiennik czy używana?', next: 'T3' }],
    sources: [S('Forum gmt400.com — wątki zakupowe (streszczenie własne)')],
  },
};
