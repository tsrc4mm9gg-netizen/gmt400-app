import type { GuideGraphic, GuideNode, GuidePart, GuideTool, GuideValue } from './guide-tree';

/**
 * Przewodnik P1345 / CMP retard / rozdzielacz — drzewko decyzyjne dla
 * Vortec 5.0/5.7 (L30/L31) 1996–2000, z uwagami o 4.3 V6 i 7.4.
 *
 * Treść własnymi słowami. Fakty i wartości z manuala serwisowego GM 1999
 * C/K Truck tom 2 otwartego w sesji budowy (DTC P1345 s. 6-1303–6-1305,
 * regulacja Camshaft Retard Offset s. 6-1427–6-1428, wymiana i montaż
 * rozdzielacza s. 6-787–6-798) oraz wątku forum gmt400.com otwartego
 * w sesji. Numery części zgodne z przewodnikiem Zapłon na tej stronie
 * (katalogi części, nie manual). Rozbieżności źródeł i rzeczy
 * niezweryfikowane oznaczamy wprost jako NIEPEWNOŚĆ.
 * Bez wymyślonych ASIN i cen: linki afiliacyjne do wyszukiwania Amazon
 * po numerze części (centralny helper affiliate).
 */

export const P1345_GRAPHICS: Record<string, GuideGraphic> = {
  korelacja: {
    id: 'korelacja',
    src: '/p1345-illustrations/korelacja-ckp-cmp.svg',
    alt: 'Ilustracja techniczna korelacji czujników CKP i CMP: koło sygnałowe wału korbowego, rozdzielacz z czujnikiem wałka oraz dwa przebiegi sygnałów przesunięte względem siebie',
    plate: 'P1345 · KORELACJA CKP/CMP',
    view: 'Dwa sygnały, jedno okno',
    caption: 'PCM porównuje impuls czujnika wału CKP z impulsem czujnika wałka CMP w rozdzielaczu. Gdy impuls CMP nie wpada w oczekiwane okno względem CKP, zapisuje się P1345 — to kod korelacji, nie wyrok na konkretny czujnik.',
    legend: ['Koło sygnałowe i czujnik CKP', 'Rozdzielacz z czujnikiem CMP', 'Przebieg CKP (baza)', 'Przebieg CMP (przesunięty = błąd)'],
  },
  rozdzielacz: {
    id: 'rozdzielacz',
    src: '/p1345-illustrations/rozdzielacz-przekroj.svg',
    alt: 'Ilustracja techniczna przekroju rozdzielacza Vortec: płaska kopułka, palec, czujnik CMP w podstawie, wałek i koło zębate napędzane z wałka rozrządu',
    plate: 'ROZDZIELACZ VORTEC',
    view: 'Przekrój poglądowy',
    caption: 'W Vortec 1996–2000 czujnik CMP siedzi w podstawie rozdzielacza, a palec i koło zębate muszą być ustawione zgodnie ze znakami. Koło założone o 180° odwrotnie albo palec w złych otworach potrafią uniemożliwić rozruch.',
    legend: ['Płaska kopułka i wieżyczki przewodów', 'Palec (rotor)', 'Czujnik CMP w podstawie', 'Wałek i koło zębate (13 zębów)'],
  },
  regulacja: {
    id: 'regulacja',
    src: '/p1345-illustrations/regulacja-retard.svg',
    alt: 'Ilustracja techniczna regulacji CMP retard: rozdzielacz z łukiem obrotu w obie strony, skaner diagnostyczny i wskazanie zera stopni',
    plate: 'REGULACJA CMP RETARD',
    view: 'Skaner + 1000 obr/min',
    caption: 'Regulacja to obracanie korpusu rozdzielacza przy pracującym silniku i obserwacja Camshaft Retard Offset na skanerze: cel 0°, dopuszczalnie −2° do +2° przy 1000 obr/min. Lampa stroboskopowa tu nie pomoże.',
    legend: ['Korpus rozdzielacza (obrót lewo/prawo)', 'Skaner z parametrem Cam Retard', 'Cel: 0° przy 1000 obr/min', 'Klamra i śruba mocująca'],
  },
  tdc: {
    id: 'tdc',
    src: '/p1345-illustrations/tdc-znaki.svg',
    alt: 'Ilustracja techniczna ustawiania cylindra 1 w górnym martwym punkcie: koło pasowe wału ze znakami, wskaźniki na pokrywie rozrządu i palec rozdzielacza przy odlewanym wskaźniku podstawy',
    plate: 'TDC CYLINDRA 1',
    view: 'Procedura montażu 2',
    caption: 'Gdy wał był obracany albo rozdzielacz wkładany od zera, manual każe ustawić cylinder 1 w GMP suwu sprężania znakami na kole pasowym, a po osadzeniu rozdzielacza palec ma trafić przy odlewanym wskaźniku podstawy (ósemka dla V8).',
    legend: ['Koło pasowe wału i znaki', 'Wskaźniki na pokrywie rozrządu', 'Palec przy wskaźniku podstawy', 'Wieżyczki kopułki prostopadle do osi silnika'],
  },
};

export const P1345_PARTS: GuidePart[] = [
  {
    id: 'cmp-10485432', name: 'Czujnik położenia wałka CMP (w rozdzielaczu)', number: 'GM 10485432',
    fitment: 'K1500 1996–1999 5.0/5.7 wg przewodnika Zapłon (ACDelco 213-920); potwierdź rocznik i silnik przed zakupem',
    note: 'Najpierw sprawdź, czy stary czujnik nie jest po prostu luźny — manual wymienia luźny CMP jako przyczynę P1345.',
    search: 'GM 10485432 camshaft position sensor',
  },
  {
    id: 'ckp-12596851', name: 'Czujnik położenia wału CKP', number: 'GM 12596851',
    fitment: 'K1500 1996–1999 5.7 wg przewodnika Zapłon (zastępuje starsze numery); potwierdź po VIN',
    note: 'Od 1998 po wymianie może być potrzebna procedura uczenia wariacji CKP skanerem (P1336).',
    search: 'GM 12596851 crankshaft position sensor',
  },
  {
    id: 'rozdzielacz-komplet', name: 'Rozdzielacz kompletny Vortec V8', number: 'rozdzielacz Vortec 5.7',
    fitment: 'dobieraj pod rocznik i silnik (5.0/5.7 osobno niż 4.3 V6 i 7.4); NIEPEWNOŚĆ: konkretnego numeru OE nie zweryfikowaliśmy w tej sesji',
    note: 'Sprawdź, czy w zestawie jest przestawna klamra V8 — nieprzestawna klamra z V6 uniemożliwia regulację retard.',
    search: 'Vortec 5.7 distributor 1996 1997 1998 1999 2000',
  },
  {
    id: 'kolo-zebate', name: 'Koło zębate rozdzielacza', number: 'koło zębate rozdzielacza Vortec',
    fitment: '13 zębów wg przewodnika Zapłon; dobieraj pod silnik i wałek (materiał koła musi pasować do wałka rozrządu)',
    note: 'Zużyte zęby to jedna z przyczyn, dla których retard „pływa” albo nie da się ustawić zera.',
    search: 'Vortec distributor drive gear 13 tooth',
  },
  {
    id: 'uszczelka-rozdzielacza', name: 'Uszczelka podstawy rozdzielacza', number: 'uszczelka rozdzielacza Vortec',
    fitment: 'pod kołnierz podstawy rozdzielacza; manual każe założyć nową przy składaniu rozdzielacza',
    search: 'Vortec distributor base gasket seal',
  },
  {
    id: 'kopulka-d329a', name: 'Kopułka rozdzielacza', number: 'ACDelco D329A', gmNumber: '10452459',
    fitment: 'Vortec 1996–2002 wg przewodnika Zapłon (dopasuj po rozdzielaczu)',
    note: 'Wymieniaj razem z palcem, na nowych śrubach. D328A i D329A występują równolegle — porównaj ze starą.',
    search: 'ACDelco D329A distributor cap',
  },
  {
    id: 'palec-d465', name: 'Palec rozdzielacza (rotor)', number: 'ACDelco D465', gmNumber: '10452457',
    fitment: 'Vortec 1996–2000 wg przewodnika Zapłon',
    note: 'Luźny palec na wałku to wprost wymieniona w manualu przyczyna P1345.',
    search: 'ACDelco D465 distributor rotor',
  },
  {
    id: 'przewody-9718q', name: 'Komplet przewodów zapłonowych V8', number: 'ACDelco 9718Q', gmNumber: '88862381',
    fitment: 'V8 1996–2003, m.in. Suburban 1999 5.7 wg przewodnika Zapłon',
    note: 'Zestaw 9746MM jest do V6 4.3 — nie do V8. Kolejność zapłonu 1-8-4-3-6-5-7-2.',
    search: 'ACDelco 9718Q spark plug wire set',
  },
  {
    id: 'klamra-rozdzielacza', name: 'Klamra mocująca rozdzielacz (przestawna, V8)', number: 'klamra rozdzielacza V8',
    fitment: 'V8 Vortec; NIEPEWNOŚĆ: numeru części nie zweryfikowaliśmy — porównaj kształt ze starą klamrą',
    note: 'Jeśli nowy rozdzielacz przyszedł z nieprzestawną klamrą, przełóż starą przestawną z V8.',
    search: 'GM Vortec distributor hold down clamp V8',
  },
];

export const P1345_TOOLS: GuideTool[] = [
  { name: 'Skaner OBD-II z parametrem Cam Retard (GM)', search: 'OBD2 scanner GM cam retard live data', note: 'Bez odczytu Camshaft Retard Offset regulacja jest zgadywaniem. Tani czytnik samych kodów nie wystarczy.' },
  { name: 'Adapter Bluetooth OBD + aplikacja z PID GM', search: 'Bluetooth OBD2 adapter GM PIDs', note: 'Tańsza droga do cam retard, jeśli aplikacja pokazuje parametry GM, a nie tylko generyczne OBD-II.' },
  { name: 'Klucz do śruby klamry rozdzielacza', search: 'GM distributor hold down wrench', note: 'Dostęp do śruby klamry jest ciasny; wygięty klucz pod rozdzielacz oszczędza nerwów.' },
  { name: 'Klucz dynamometryczny (małe momenty)', search: 'torque wrench 1/4 inch Nm', note: 'Śruby kopułki, palca i CMP to tylko ok. 2 N·m — plastikowa podstawa pęka od nadmiaru siły.' },
  { name: 'Znacznik / kredka do znaków montażowych', search: 'paint marker automotive', note: 'Znaki na korpusie i kolektorze przed wyjęciem rozdzielacza (procedura 1 manuala).' },
  { name: 'Latarka warsztatowa', search: 'LED work light rechargeable', note: 'Znaki na kole pasowym i wskaźnik podstawy rozdzielacza ogląda się w ciemnym zakamarku za kolektorem.' },
];

const GM99_DTC = 'Manual serwisowy GM 1999 C/K Truck tom 2, DTC P1345 s. 6-1303–6-1305 (otwarty w sesji, opis własnymi słowami)';
const GM99_REG = 'Manual serwisowy GM 1999 C/K Truck tom 2, regulacja Camshaft Retard Offset s. 6-1427–6-1428 (otwarty w sesji)';
const GM99_DIST = 'Manual serwisowy GM 1999 C/K Truck tom 2, rozdzielacz: składanie i montaż s. 6-787–6-798 (otwarty w sesji)';
const FORUM = 'Forum gmt400.com, wątek o 5.7 Vortec po pracach przy głowicach (otwarty w sesji; opinie właścicieli, streszczone własnymi słowami)';
const ZAPLON = 'Przewodnik Zapłon na gmt400.pl (numery części z katalogów, pułapki montażu z manuali GM i forum)';

export const P1345_VALUES: GuideValue[] = [
  { label: 'Cel regulacji CMP retard', value: '0°', source: 'GM 1999 tom 2, s. 6-1427' },
  { label: 'Dopuszczalny zakres odczytu', value: '−2° do +2° przy 1000 obr/min, silnik rozgrzany', source: 'GM 1999 tom 2, tabela DTC P1345 s. 6-1304' },
  { label: 'Wiarygodność odczytu', value: 'poniżej 1000 obr/min odczyt niedokładny', source: 'GM 1999 tom 2, s. 6-1427 i 6-1304' },
  { label: 'Kierunek korekty', value: 'odczyt ujemny → obrót rozdzielacza w lewo (CCW); dodatni → w prawo (CW)', source: 'GM 1999 tom 2, s. 6-1427 i 6-1305' },
  { label: 'Stabilność przy 2000 obr/min', value: 'odczyt nie powinien zmieniać się o więcej niż 2°', source: 'GM 1999 tom 2, s. 6-1304–6-1305' },
  { label: 'Śruba klamry rozdzielacza', value: '25 N·m (18 lb-ft) w procedurach montażu; NIEPEWNOŚĆ: strona regulacji 6-1428 drukuje sprzeczne „3 N·m (25 lb ft)” — patrz węzeł T12', source: 'GM 1999 tom 2, s. 6-795, 6-797 i 6-1428' },
  { label: 'Śruby kopułki (nowe)', value: '2,4 N·m (21 lb-in)', source: 'GM 1999 tom 2, s. 6-791' },
  { label: 'Śruby palca', value: '1,9 N·m (17 lb-in)', source: 'GM 1999 tom 2, s. 6-789' },
  { label: 'Śruby czujnika CMP (nowe)', value: '2,2 N·m (20 lb-in)', source: 'GM 1999 tom 2, s. 6-789' },
  { label: 'Ruch palca przy wyjmowaniu/wkładaniu', value: 'ok. 42° (nieco ponad jedna pozycja zegara)', source: 'GM 1999 tom 2, s. 6-793–6-794' },
  { label: 'Kolejność zapłonu V8', value: '1-8-4-3-6-5-7-2', source: 'przewodnik Zapłon (manual GM 1999)' },
  { label: 'Kasowanie kontrolki MIL', value: 'po 3 kolejnych jazdach z testem zaliczonym; kod historyczny po 40 cyklach rozgrzewania', source: 'GM 1999 tom 2, s. 6-1304' },
  { label: 'Próg zapisu kodu', value: 'NIEPEWNOŚĆ: źródła wtórne przywołujące dokumenty OBD GM mówią o ok. 26° dla 1998–2000 — w manualu 1999 progu liczbowo nie znaleźliśmy; wniosek praktyczny: kilka stopni odchyłki może nie zapalić kontrolki, a już szkodzić', source: 'opracowanie wtórne otwarte w sesji, nie manual — traktuj orientacyjnie' },
];

export const P1345_START = 'E0';

export const P1345_NODES: Record<string, GuideNode> = {
  E0: {
    id: 'E0', kind: 'start', level: 'każdy',
    title: 'P1345 / CMP retard — od czego zacząć',
    short: 'Kod korelacji CKP/CMP w Vortec z rozdzielaczem. Wybierz swoją sytuację.',
    graphic: 'korelacja',
    sections: [
      {
        heading: 'Co ten przewodnik robi',
        body: [
          'P1345 oznacza, że impuls czujnika wałka CMP (w rozdzielaczu) nie trafia w oczekiwane okno względem impulsu czujnika wału CKP. Najczęściej winne jest ustawienie rozdzielacza, ale manual wymienia też luźny czujnik CMP, luźny palec, luzy łańcucha rozrządu i luźną śrubę klamry.',
          'Idź od objawu: kod po pracach przy silniku to inna ścieżka niż kod „sam z siebie” z wypadaniem zapłonów.',
        ],
      },
      {
        heading: 'Zanim zaczniesz',
        bullets: [
          'Zapisz kody i dane ramki zamrożonej (freeze frame) przed kasowaniem — kasowanie usuwa te dane bezpowrotnie.',
          'Do regulacji potrzebujesz skanera pokazującego parametr Camshaft Retard Offset (dane GM), nie tylko czytnika kodów.',
          'Zakres: głównie Vortec 5.0/5.7 1996–2000; uwagi o 4.3 V6 i 7.4 oznaczamy osobno.',
        ],
      },
    ],
    codes: ['P1345'],
    links: [
      { href: '/kody-obd/p1345', label: 'Karta kodu P1345' },
      { href: '/poradniki/zaplon', label: 'Przewodnik: zapłon' },
      { href: '/diagnoza', label: 'Diagnoza objawów' },
    ],
    answers: [
      { label: 'Co w ogóle oznacza P1345 i czy dotyczy mojego silnika?', next: 'A1' },
      { label: 'Kod wyskoczył po wymianie rozdzielacza / głowic / kolektora', next: 'A2' },
      { label: 'Kod sam z siebie, silnik wypada / szarpie', next: 'A3' },
      { label: 'Silnik nie odpala albo odpala i gaśnie', next: 'A4' },
      { label: 'Chcę ustawić CMP retard krok po kroku', next: 'A5' },
      { label: 'Kupuję / wymieniam rozdzielacz', next: 'A6' },
    ],
    sources: [GM99_DTC, GM99_REG],
  },
  A1: {
    id: 'A1', kind: 'question', level: 'każdy',
    title: 'Czy P1345 dotyczy Twojego silnika?',
    short: 'Vortec 1996–2000 z rozdzielaczem: tak. TBI 1988–1995: inna bajka.',
    sections: [
      {
        heading: 'Rozpoznanie',
        bullets: [
          'Vortec 5.0/5.7 (L30/L31) 1996–2000 — ten przewodnik jest dla Ciebie, procedura z manuala 1999.',
          'Vortec 7.4 (L29) — ten sam kod i podobna procedura (manual 1999 tom 3); różnice oznaczamy jako NIEPEWNOŚĆ tam, gdzie nie otworzyliśmy strony.',
          'Vortec 4.3 V6 — czujnik CMP też w rozdzielaczu, ale klamra jest nieprzestawna; regulacja jak w V8 może nie być możliwa. NIEPEWNOŚĆ: procedury V6 w tej sesji nie weryfikowaliśmy w manualu.',
          'TBI 1988–1995 (OBD-I) — kodu P1345 nie ma; tam ustawia się bazowy kąt zapłonu lampą po odpięciu przewodu EST. Idź do przewodnika Zapłon.',
          'LS swap / PCM 0411 — korelacja wał–wałek wygląda inaczej; zobacz przewodniki LS swap i PCM 0411.',
        ],
      },
    ],
    codes: ['P1345'],
    links: [
      { href: '/silniki/5-7-vortec-l31', label: 'Karta silnika L31 5.7 Vortec' },
      { href: '/silniki/5-0-vortec-l30', label: 'Karta silnika L30 5.0 Vortec' },
      { href: '/poradniki/zaplon', label: 'Przewodnik: zapłon (też TBI)' },
      { href: '/poradniki/pcm-0411', label: 'Przewodnik: PCM 0411' },
    ],
    answers: [
      { label: 'Mam Vortec V8 — jak to działa?', next: 'T2' },
      { label: 'Nie jestem pewien zakresu / rocznika', next: 'T1' },
      { label: 'Od razu do pomiaru skanerem', next: 'T3' },
    ],
    sources: [GM99_DTC, ZAPLON],
  },
  A2: {
    id: 'A2', kind: 'question', level: 'z narzędziami',
    title: 'P1345 po pracach przy silniku',
    short: 'Klasyk: rozdzielacz włożony o ząb źle albo bez regulacji retard.',
    graphic: 'rozdzielacz',
    sections: [
      {
        heading: 'Najbardziej prawdopodobne',
        bullets: [
          'Rozdzielacz był wyjmowany (głowice, kolektor, uszczelki) i nie ustawiono CMP retard skanerem po montażu.',
          'Rozdzielacz zazębił się o jeden ząb za wcześnie albo za późno — silnik pracuje, ale zera retard nie da się uzyskać.',
          'Wał obracano przy zdjętym rozdzielaczu, a montaż zrobiono „na znaki z pamięci” zamiast procedury TDC.',
          'Na forum gmt400.com po pracach przy głowicach 5.7 Vortec pierwszym pytaniem jest właśnie: czy wykonano procedurę Camshaft Retard Offset i czy wyskakuje P1345 — bo kąt zapłonu ustawia CKP, a nie obracanie rozdzielacza.',
        ],
      },
      {
        heading: 'Kolejność',
        steps: [
          'Najpierw pomiar retard skanerem (T3) — liczba mówi, czy wystarczy regulacja, czy trzeba wyjąć rozdzielacz.',
          'Jeśli odczyt jest daleko od zera i regulacja nie pomaga — montaż od nowa procedurą 1 albo 2 (T6/T7).',
        ],
      },
    ],
    codes: ['P1345'],
    links: [{ href: '/poradniki/uszczelki-kolektora', label: 'Przewodnik: uszczelki kolektora' }],
    answers: [
      { label: 'Zmierz retard skanerem', next: 'T3' },
      { label: 'Wał NIE był obracany — procedura znaków', next: 'T6' },
      { label: 'Wał był obracany / głowice zdjęte — procedura TDC', next: 'T7' },
    ],
    sources: [GM99_DIST, FORUM],
  },
  A3: {
    id: 'A3', kind: 'question', level: 'z narzędziami',
    title: 'P1345 bez ruszania rozdzielacza + misfire',
    short: 'Zużycie: koło zębate, łańcuch, luźny palec/CMP, kopułka i przewody.',
    sections: [
      {
        heading: 'Co podejrzewać, gdy nikt nic nie ruszał',
        bullets: [
          'Zużyte koło zębate rozdzielacza albo luzy łańcucha rozrządu — retard pływa i rośnie z obrotami.',
          'Luźny czujnik CMP, luźny palec na wałku albo poluzowana śruba klamry — wszystko wprost z listy przyczyn manuala.',
          'Kopułka, palec i przewody w złym stanie potrafią dać wypadanie zapłonów równolegle do P1345; zły retard dokłada przeskoki iskry między wieżyczkami (crossfire).',
          'Towarzyszące kody P0300–P0308 (wypadanie) i P0340 (obwód CMP) zmieniają kolejność diagnozy — zapisz wszystkie.',
        ],
      },
    ],
    codes: ['P1345', 'P0300', 'P0340'],
    links: [
      { href: '/kody-obd/p0300', label: 'Kod P0300 — wypadanie zapłonów' },
      { href: '/poradniki/zaplon', label: 'Przewodnik: zapłon' },
    ],
    answers: [
      { label: 'Zmierz retard i jego stabilność', next: 'T3' },
      { label: 'Retard pływa przy 2000 obr/min', next: 'T11' },
      { label: 'Sprawdź kopułkę, palec i przewody', next: 'T13' },
    ],
    sources: [GM99_DTC, ZAPLON],
  },
  A4: {
    id: 'A4', kind: 'question', level: 'z narzędziami',
    title: 'Nie odpala / odpala i gaśnie',
    short: 'P1345 sam zwykle nie unieruchamia; szukaj montażu o 180° i CKP.',
    sections: [
      {
        heading: 'Uczciwie o przyczynach',
        body: [
          'Sam P1345 przy lekko przestawionym rozdzielaczu zwykle pozwala silnikowi pracować (gorzej, z kontrolką). Brak rozruchu po pracach przy rozdzielaczu to częściej: koło zębate założone o 180° odwrotnie, palec w złych otworach, rozdzielacz o ząb lub więcej źle, albo brak iskry/paliwa z innego powodu.',
          'Manual ostrzega wprost: koło założone o 180° albo palec w niewłaściwych otworach = brak rozruchu i ryzyko uszkodzeń przy dalszych próbach.',
        ],
      },
      {
        heading: 'Szybkie rozgałęzienie',
        bullets: [
          'Obroty na skanerze skaczą do dwukrotności zadanych — manual każe wtedy wymieniać czujnik CKP (T10).',
          'Iskra jest, paliwo jest, a silnik „strzela” w dolot/wydech — podejrzany montaż rozdzielacza (T5/T8).',
          'Brak iskry w ogóle — to nie P1345; idź do przewodnika Zapłon (ICM, cewka, CKP).',
        ],
      },
    ],
    codes: ['P1345', 'P0336'],
    links: [
      { href: '/poradniki/zaplon', label: 'Przewodnik: zapłon' },
      { href: '/poradniki/rozruch-ladowanie', label: 'Przewodnik: rozruch i ładowanie' },
      { href: '/kody-obd/p0336', label: 'Kod P0336 — czujnik CKP' },
    ],
    answers: [
      { label: 'Rozdzielacz o ząb źle?', next: 'T5' },
      { label: 'Koło zębate / palec o 180°?', next: 'T8' },
      { label: 'Obroty skaczą — czujnik CKP', next: 'T10' },
    ],
    sources: [GM99_DTC, GM99_DIST],
  },
  A5: {
    id: 'A5', kind: 'question', level: 'z narzędziami',
    title: 'Ustawianie CMP retard — plan w skrócie',
    short: 'Rozgrzany silnik, 1000 obr/min, cel 0°, korekta obrotem korpusu.',
    graphic: 'regulacja',
    sections: [
      {
        heading: 'Plan',
        steps: [
          'Podłącz skaner przy wyłączonym zapłonie, uruchom silnik i rozgrzej do temperatury pracy.',
          'Trzymaj 1000 obr/min i odczytaj Camshaft Retard Offset — poniżej 1000 obr/min odczyt jest niedokładny.',
          'W zakresie −2°…+2° jest dobrze, cel to 0°. Poza zakresem reguluj obrotem korpusu (T4).',
          'Po dokręceniu klamry sprawdź ponownie przy 1000 obr/min i zweryfikuj kasowaniem kodu (T14).',
        ],
      },
      {
        heading: 'Czego nie robić',
        bullets: [
          'Nie ustawiaj „na słuch” ani lampą stroboskopową — kąta zapłonu w Vortec nie reguluje się rozdzielaczem.',
          'Nie kasuj kodu jako „naprawy” bez pomiaru — wróci, a stracisz freeze frame.',
        ],
      },
    ],
    codes: ['P1345'],
    toolNames: ['Skaner OBD-II z parametrem Cam Retard (GM)'],
    answers: [
      { label: 'Pomiar krok po kroku', next: 'T3' },
      { label: 'Regulacja krok po kroku', next: 'T4' },
    ],
    sources: [GM99_REG, GM99_DTC],
  },
  A6: {
    id: 'A6', kind: 'question', level: 'z narzędziami',
    title: 'Wymiana rozdzielacza — co sprawdzić przy zakupie',
    short: 'Właściwy silnik, przestawna klamra V8, znaki przed wyjęciem starego.',
    graphic: 'rozdzielacz',
    sections: [
      {
        heading: 'Przed zakupem',
        bullets: [
          'Rozdzielacz dobieraj pod silnik: 5.0/5.7 V8 to nie to samo co 4.3 V6 ani 7.4. NIEPEWNOŚĆ: numeru OE kompletnego rozdzielacza nie zweryfikowaliśmy w tej sesji — porównuj kształt, złącze CMP i długość wałka ze starym.',
          'Sprawdź klamrę: do regulacji retard potrzebna jest przestawna klamra V8. Nieprzestawna (jak w V6) w zestawie to pułapka znana z przewodnika Zapłon — przełóż starą.',
          'Nowa uszczelka podstawy i nowe śruby kopułki — manual każe wymieniać śruby kopułki, palca i CMP na nowe przy składaniu.',
          'Tanie zamienniki kopułek przepalają się szybciej (przewodnik Zapłon); przy rozdzielaczu komplet oszczędność bywa pozorna, gdy koło zębate jest z niewłaściwego materiału pod wałek. NIEPEWNOŚĆ: dobór materiału koła potwierdź u producenta części.',
        ],
      },
      {
        heading: 'Przed wyjęciem starego',
        steps: [
          'Oznacz przewody i kolejność zapłonu 1-8-4-3-6-5-7-2.',
          'Jeśli wału nie będziesz obracać — znaki na korpusie i kolektorze (procedura 1, T6).',
          'Po montażu zawsze pomiar retard skanerem; P1345 po montażu oznacza wg manuala źle włożony rozdzielacz.',
        ],
      },
    ],
    partIds: ['rozdzielacz-komplet', 'klamra-rozdzielacza', 'uszczelka-rozdzielacza'],
    links: [
      { href: '/poradniki/gdzie-kupic', label: 'Gdzie kupić części' },
      { href: '/poradniki/zamiennosc', label: 'Przewodnik: zamienność części' },
    ],
    answers: [
      { label: 'Montaż na znaki (wał nieobracany)', next: 'T6' },
      { label: 'Montaż od zera (TDC cylindra 1)', next: 'T7' },
      { label: 'Klamra i moment dokręcenia', next: 'T12' },
    ],
    sources: [GM99_DIST, ZAPLON],
  },
  T1: {
    id: 'T1', kind: 'info', level: 'każdy',
    title: 'Zakres lat i silników — co wiemy, czego nie',
    short: 'Procedura z manuala 1999 dla 5.0/5.7; 7.4 podobna, V6 i TBI osobno.',
    sections: [
      {
        heading: 'Pewne (manual otwarty w sesji)',
        bullets: [
          'GM 1999 C/K Truck tom 2 opisuje DTC P1345 i regulację retard dla 5.0/5.7 (s. 6-1303–6-1305, 6-1427–6-1428) oraz montaż rozdzielacza 5.0/5.7 (s. 6-792–6-798).',
          'Karta kodu P1345 na tej stronie wiąże kod z L30/L31 1996–2000 i L29 7.4 1996–2000 (procedura 7.4 w tomie 3, s. 6-2331 wg karty kodu).',
        ],
      },
      {
        heading: 'NIEPEWNOŚĆ',
        bullets: [
          'NIEPEWNOŚĆ: procedury dla 4.3 V6 nie otworzyliśmy w manualu w tej sesji. Wiadomo z przewodnika Zapłon, że klamra V6 jest nieprzestawna — nie zakładaj, że regulacja V8 zadziała w V6.',
          'NIEPEWNOŚĆ: dla 7.4 nie otworzyliśmy stron tomu 3; wartości (momenty, zakres) potwierdź w manualu dla swojego rocznika, zanim zastosujesz liczby z 5.7.',
          'NIEPEWNOŚĆ: roczniki 1996–1998 i 2000 mogą różnić się szczegółami (np. uczenie CKP od 1998); procedura retard jest w manualach tych lat zasadniczo ta sama wg przewodnika Zapłon, ale stronę dla swojego rocznika warto potwierdzić.',
        ],
      },
    ],
    codes: ['P1345'],
    links: [
      { href: '/kody-obd/p1345', label: 'Karta kodu P1345' },
      { href: '/narzedzia/rpo', label: 'Dekoder RPO (jaki masz silnik)' },
    ],
    answers: [{ label: 'Rozumiem zakres — jak działa korelacja?', next: 'T2' }],
    sources: [GM99_DTC, GM99_REG, ZAPLON],
  },
  T2: {
    id: 'T2', kind: 'info', level: 'każdy',
    title: 'Jak działa korelacja CKP/CMP i dlaczego rozdzielacz nie ustawia zapłonu',
    short: 'CKP daje kąt zapłonu; rozdzielacz ustawia fazę palca i sygnał CMP.',
    graphic: 'korelacja',
    sections: [
      {
        heading: 'Zasada',
        body: [
          'Kąt zapłonu liczy PCM na podstawie czujnika wału CKP — manual mówi wprost, że kąta zapłonu nie da się regulować. Obracanie rozdzielacza nie przyspiesza ani nie opóźnia iskry.',
          'Rozdzielacz robi dwie inne rzeczy: rozdziela iskrę palcem na właściwe wieżyczki kopułki oraz niesie czujnik CMP, który mówi PCM, który cylinder jest w suwie sprężania. Obracanie korpusu zmienia fazę palca względem wieżyczek i przesuwa impuls CMP względem CKP — to właśnie mierzy Camshaft Retard Offset.',
          'Zła faza palca grozi przeskokiem iskry na sąsiednią wieżyczkę (crossfire) — dlatego manual wiąże regulację retard z zapobieganiem crossfire, a nie z „ustawianiem zapłonu”.',
        ],
      },
      {
        heading: 'Kiedy PCM zapisuje P1345',
        bullets: [
          'Silnik pracuje, a impuls CMP nie pojawia się we właściwym miejscu względem impulsu CKP.',
          'Kontrolka MIL zapala się przy pierwszym nieudanym teście; PCM zapisuje freeze frame.',
          'NIEPEWNOŚĆ: liczbowy próg zapisu (źródła wtórne: ok. 26° dla 1998–2000) nie pochodzi z otwartego manuala — nie używaj go jako „bezpiecznej odchyłki”. Cel regulacji to 0° ± 2°.',
        ],
      },
    ],
    codes: ['P1345'],
    links: [{ href: '/poradniki/zaplon', label: 'Przewodnik: zapłon' }],
    answers: [
      { label: 'Zmierz retard skanerem', next: 'T3' },
      { label: 'Mity: lampa, „na słuch”, kasowanie kodu', next: 'I1' },
    ],
    sources: [GM99_DTC, GM99_REG, FORUM],
  },
  T3: {
    id: 'T3', kind: 'check', level: 'z narzędziami',
    title: 'Pomiar CMP retard skanerem',
    short: 'Rozgrzany silnik, 1000 obr/min, odczyt −2°…+2° jest w normie.',
    graphic: 'regulacja',
    sections: [
      {
        heading: 'Procedura pomiaru (manual 1999, własnymi słowami)',
        steps: [
          'Zapisz kody i freeze frame. Podłącz skaner przy wyłączonym zapłonie.',
          'Uruchom silnik i rozgrzej do normalnej temperatury pracy.',
          'Podnieś obroty do 1000 obr/min i trzymaj je stabilnie — poniżej 1000 obr/min odczyt retard jest niedokładny.',
          'Odczytaj Camshaft Retard Offset (nazwa parametru zależy od skanera: Cam Retard, CMP Retard, Camshaft Retard Offset).',
          'Wynik −2°…+2°: ustawienie w normie, cel 0°. Poza zakresem: regulacja (T4) albo diagnoza montażu (T5).',
          'Dodatkowo podnieś obroty do 2000 obr/min: odczyt nie powinien zmienić się o więcej niż 2° (T11).',
        ],
      },
      {
        heading: 'Pułapki pomiaru',
        bullets: [
          'Czytnik tylko kodów generycznych nie pokaże retard — potrzebne dane GM na żywo.',
          'Odczyt na zimnym silniku albo na wolnych obrotach potrafi kłamać o kilka stopni.',
          'Jeśli obroty na skanerze skaczą do dwukrotności zadanych, manual każe najpierw zająć się czujnikiem CKP (T10), a nie regulacją.',
        ],
      },
    ],
    values: [
      { label: 'Zakres prawidłowy', value: '−2° do +2° przy 1000 obr/min', source: 'GM 1999 tom 2, s. 6-1304' },
      { label: 'Cel', value: '0°', source: 'GM 1999 tom 2, s. 6-1427' },
    ],
    codes: ['P1345'],
    toolNames: ['Skaner OBD-II z parametrem Cam Retard (GM)', 'Adapter Bluetooth OBD + aplikacja z PID GM'],
    answers: [
      { label: 'Poza zakresem — reguluj', next: 'T4' },
      { label: 'Daleko od zera / nie da się ustawić', next: 'T5' },
      { label: 'Odczyt pływa przy 2000 obr/min', next: 'T11' },
    ],
    sources: [GM99_REG, GM99_DTC],
  },
  T4: {
    id: 'T4', kind: 'check', level: 'z narzędziami',
    title: 'Regulacja retard obrotem rozdzielacza',
    short: 'Ujemny odczyt → w lewo, dodatni → w prawo. Małe ruchy, cel 0°.',
    graphic: 'regulacja',
    sections: [
      {
        heading: 'Procedura (manual 1999, własnymi słowami)',
        steps: [
          'Silnik wyłączony: lekko poluzuj śrubę klamry rozdzielacza — tylko tyle, by korpus dał się obracać z oporem.',
          'Uruchom rozgrzany silnik, trzymaj 1000 obr/min i obserwuj retard na skanerze.',
          'Odczyt ujemny koryguj obrotem korpusu w lewo (przeciwnie do ruchu wskazówek zegara), dodatni — w prawo (zgodnie z ruchem wskazówek).',
          'Ruszaj małymi krokami i czekaj na ustabilizowanie odczytu; cel to 0°, dopuszczalnie −2°…+2°.',
          'Wyłącz silnik, dokręć śrubę klamry (moment i niepewność: T12), uruchom ponownie i sprawdź odczyt przy 1000 obr/min.',
          'Skasuj kod i zweryfikuj jazdą/testem (T14).',
        ],
      },
      {
        heading: 'Bezpieczeństwo i dostęp',
        bullets: [
          'Pracujesz przy gorącym silniku, pasku osprzętu i przewodach wysokiego napięcia — ręce i przewody skanera z dala od ruchomych i gorących elementów.',
          'Śruba klamry jest schowana za kolektorem; wygięty klucz pod rozdzielacz realnie pomaga.',
          'Jeśli korpus nie chce się ruszyć mimo poluzowanej klamry, nie szarp na siłę — korozja podstawy potrafi trzymać mocniej niż klamra. NIEPEWNOŚĆ: sposób uwolnienia zapieczonego rozdzielacza zależy od stanu; warsztat ma tu przewagę.',
        ],
      },
    ],
    values: [
      { label: 'Kierunek korekty', value: 'ujemny → CCW (w lewo), dodatni → CW (w prawo)', source: 'GM 1999 tom 2, s. 6-1427' },
    ],
    codes: ['P1345'],
    toolNames: ['Skaner OBD-II z parametrem Cam Retard (GM)', 'Klucz do śruby klamry rozdzielacza'],
    answers: [
      { label: 'Ustawione w zakresie — plan i weryfikacja', next: 'R1' },
      { label: 'Nie da się dojść do zera', next: 'T5' },
      { label: 'Jak dokręcić klamrę?', next: 'T12' },
      { label: 'Weryfikacja po naprawie', next: 'T14' },
    ],
    sources: [GM99_REG, GM99_DTC],
  },
  T5: {
    id: 'T5', kind: 'check', level: 'warsztat',
    title: 'Nie da się uzyskać 0° — rozdzielacz o ząb źle',
    short: 'Silnik pracuje, ale regulacja kończy się przed zerem: wyjmij i włóż o ząb dalej.',
    sections: [
      {
        heading: 'Rozpoznanie',
        body: [
          'Manual mówi wprost: rozdzielacz włożony o jeden ząb za wcześnie albo za późno pozwala silnikowi pracować, ale 0° retard nie da się uzyskać. To najczęstszy finał montażu „prawie dobrze”.',
          'Objaw praktyczny: obracasz korpus do oporu zakresu klamry, a odczyt wciąż jest kilka–kilkanaście stopni od zera, albo zero wypada przy skrajnym położeniu korpusu z wieżyczkami kopułki wyraźnie skręconymi względem osi silnika.',
        ],
      },
      {
        heading: 'Co dalej',
        steps: [
          'Nie piłuj otworu klamry, żeby „dociągnąć” regulację — to maskowanie błędu o ząb, a faza palca dalej będzie zła. (Rozwiązanie spotykane w źródłach wtórnych; świadomie nie zalecamy.)',
          'Wyjmij rozdzielacz i włóż o jeden ząb we właściwą stronę, najlepiej procedurą TDC (T7), z ustawieniem napędu pompy oleju długim śrubokrętem.',
          'Po włożeniu palec ma trafić przy odlewanym wskaźniku podstawy (ósemka dla V8), a wieżyczki kopułki mają być prostopadle do osi silnika.',
          'Zmierz retard ponownie (T3) i dopiero wtedy reguluj (T4).',
        ],
      },
    ],
    codes: ['P1345'],
    links: [{ href: '/poradniki/zaplon', label: 'Przewodnik: zapłon (pułapki montażu)' }],
    answers: [
      { label: 'Montaż procedurą TDC', next: 'T7' },
      { label: 'Plan: przełóż rozdzielacz o ząb', next: 'R2' },
    ],
    sources: [GM99_DTC, GM99_DIST, ZAPLON],
  },
  T6: {
    id: 'T6', kind: 'check', level: 'warsztat',
    title: 'Montaż procedura 1 — wał nie był obracany (znaki)',
    short: 'Znaki na korpusie i kolektorze, palec wraca o ok. 42° do znaku 1.',
    graphic: 'rozdzielacz',
    sections: [
      {
        heading: 'Kiedy wolno jej użyć',
        body: [
          'Tylko gdy wał korbowy nie został obrócony od położenia, w którym wyjęto rozdzielacz. Jeśli zdejmowano kolektor, głowice, wałek, łańcuch albo cały silnik — manual każe użyć procedury 2 (T7). P1345 po montażu procedurą 1 oznacza źle włożony rozdzielacz i przejście do procedury 2.',
        ],
      },
      {
        heading: 'Znaki i wkładanie (manual 1999, własnymi słowami)',
        steps: [
          'Przed wyjęciem: oznacz położenie palca względem korpusu (znak 1) oraz korpus względem kolektora dolotowego kredką/znacznikiem.',
          'Przy wyjmowaniu palec obróci się w lewo o ok. 42° (nieco ponad jedna pozycja zegara) — oznacz to drugie położenie na podstawie (znak 2).',
          'Nowy rozdzielacz: przenieś oba znaki w te same miejsca co na starym.',
          'Ustaw palec na znak 2 i wsuwaj rozdzielacz; palec obróci się w prawo o ok. 42° i po pełnym osadzeniu ma wskazywać znak 1.',
          'Palec nie trafia w znak 1 = zazębienie o ząb lub więcej źle: wyjmij i włóż ponownie, nie dociągaj klamrą.',
          'Dokręć klamrę 25 N·m (T12), załóż kopułkę na nowych śrubach 2,4 N·m, podepnij złącze i przewody, zmierz retard (T3).',
        ],
      },
    ],
    values: [
      { label: 'Ruch palca przy montażu', value: 'ok. 42°', source: 'GM 1999 tom 2, s. 6-793–6-794' },
      { label: 'Śruba klamry', value: '25 N·m (18 lb-ft)', source: 'GM 1999 tom 2, s. 6-795' },
    ],
    codes: ['P1345'],
    toolNames: ['Znacznik / kredka do znaków montażowych', 'Latarka warsztatowa'],
    answers: [
      { label: 'Osadzony — zmierz i wyreguluj retard', next: 'T4' },
      { label: 'Znaki się nie zgadzają — procedura TDC', next: 'T7' },
    ],
    sources: [GM99_DIST],
  },
  T7: {
    id: 'T7', kind: 'check', level: 'warsztat',
    title: 'Montaż procedura 2 — TDC cylindra 1, suw sprężania',
    short: 'Znaki koła pasowego, palec przy wskaźniku „8”, napęd pompy oleju śrubokrętem.',
    graphic: 'tdc',
    sections: [
      {
        heading: 'Ustawienie wału',
        steps: [
          'Obróć wał w prawo (zgodnie z ruchem wskazówek, patrząc od przodu) do GMP cylindra 1 w suwie sprężania: znaki na kole pasowym mają pokryć się ze wskaźnikami na pokrywie rozrządu (manual: dwa znaki koła co 90° i dwa wskaźniki pokrywy).',
          'Upewnij się, że to suw sprężania, a nie wydechu — pomyłka o 180° wału to klasyczny powód braku rozruchu po montażu.',
        ],
      },
      {
        heading: 'Wkładanie rozdzielacza',
        steps: [
          'Sprawdź koło zębate: biały znak na trzonie rozdzielacza ma zgadzać się z wgłębieniem na spodzie koła, a palec ma być ustawiony jak dla V8 (T8).',
          'Długim śrubokrętem ustaw napęd pompy oleju tak, by trafił w zabierak rozdzielacza — bez tego rozdzielacz nie osiądzie do końca.',
          'Wsuwaj rozdzielacz tak, by wieżyczki kopułki były prostopadle do osi silnika.',
          'Po pełnym osadzeniu palec ma być przy odlewanym wskaźniku podstawy (ósemka = V8, szóstka = V6). Odchyłka o kilka stopni jest dopuszczalna; wyraźny brak trafienia = o ząb źle, powtórz wkładanie.',
          'Dokręć klamrę 25 N·m (T12), kopułka na nowych śrubach 2,4 N·m, przewody 1-8-4-3-6-5-7-2, pomiar retard (T3) i regulacja (T4).',
        ],
      },
    ],
    values: [
      { label: 'Śruba klamry', value: '25 N·m (18 lb-ft)', source: 'GM 1999 tom 2, s. 6-797' },
      { label: 'Śruby kopułki (nowe)', value: '2,4 N·m (21 lb-in)', source: 'GM 1999 tom 2, s. 6-798' },
    ],
    codes: ['P1345'],
    toolNames: ['Latarka warsztatowa', 'Znacznik / kredka do znaków montażowych'],
    answers: [
      { label: 'Osadzony — regulacja retard', next: 'T4' },
      { label: 'Plan montażu krok po kroku', next: 'R2' },
    ],
    sources: [GM99_DIST],
  },
  T8: {
    id: 'T8', kind: 'check', level: 'warsztat',
    title: 'Koło zębate o 180°, palec w złych otworach, luźny palec',
    short: 'Wgłębienie koła naprzeciw palca = źle. Luźny palec manual każe wymienić rozdzielacz.',
    graphic: 'rozdzielacz',
    sections: [
      {
        heading: 'Znaki koła i palca (manual 1999, własnymi słowami)',
        bullets: [
          'Koło zębate i palec da się założyć w kilku położeniach — przed rozebraniem oznacz koło, wałek i położenie palca.',
          'Prawidłowo: biały znak na spodzie trzonu zgadza się z wgłębieniem (dimple) na spodzie koła, a palec jest ustawiony segmentem jak dla V8.',
          'Koło założone odwrotnie poznasz po wgłębieniu ok. 180° naprzeciw segmentu palca — taki montaż daje brak rozruchu.',
          'Palec ma dwa zestawy otworów: śrubowe i na kołki ustalające; złe otwory = palec przestawiony względem wałka.',
        ],
      },
      {
        heading: 'Test luźnego palca',
        steps: [
          'Silnik rozgrzany i wyłączony, zdejmij kopułkę.',
          'Chwyć palec i delikatnie spróbuj go obrócić na wałku — bez nadmiernej siły, bo można uszkodzić wałek.',
          'Palec obraca się na wałku: manual w tabeli DTC każe wymienić rozdzielacz (R5).',
          'Palec trzyma: wróć do montażu/regulacji (T5/T7).',
        ],
      },
      {
        heading: 'Momenty przy składaniu',
        bullets: [
          'Śruby palca 1,9 N·m, śruby CMP 2,2 N·m, śruby kopułki 2,4 N·m — wszystkie nowe, dokręcane z wyczuciem, podstawa jest plastikowa.',
          'Nowa uszczelka pod kołnierzem podstawy przy składaniu rozdzielacza.',
        ],
      },
    ],
    values: [
      { label: 'Śruby palca / CMP / kopułki', value: '1,9 / 2,2 / 2,4 N·m', source: 'GM 1999 tom 2, s. 6-789–6-791' },
    ],
    codes: ['P1345'],
    partIds: ['kolo-zebate', 'palec-d465', 'uszczelka-rozdzielacza'],
    answers: [
      { label: 'Palec luźny / koło zużyte — wymiana rozdzielacza', next: 'R5' },
      { label: 'Sprawdź czujnik CMP', next: 'T9' },
    ],
    sources: [GM99_DIST, GM99_DTC],
  },
  T9: {
    id: 'T9', kind: 'check', level: 'z narzędziami',
    title: 'Czujnik CMP — luźny, uszkodzony, złącze',
    short: 'Manual: luźny CMP zmienia sygnał i zapisuje P1345. Najpierw dokręć i obejrzyj.',
    sections: [
      {
        heading: 'Kontrole',
        bullets: [
          'Czujnik CMP siedzi w podstawie rozdzielacza; jego luźne mocowanie manual wymienia jako przyczynę wahań sygnału i P1345.',
          'Sprawdź złącze przy podstawie rozdzielacza: wilgoć, cofnięte piny, przetarta wiązka. Przerywane połączenie, przetarta izolacja i przerwany przewód w izolacji to manualowa lista przyczyn usterek przerywanych.',
          'Kod P0340 obok P1345 kieruje najpierw na obwód CMP (zasilanie, masa, sygnał), a nie na regulację.',
          'Przy wymianie czujnika ustaw kwadratowy otwór koła przesłony naprzeciw czujnika, załóż nowe śruby i dokręć 2,2 N·m.',
        ],
      },
      {
        heading: 'NIEPEWNOŚĆ',
        body: [
          'NIEPEWNOŚĆ: wartości elektryczne obwodu CMP (napięcia, rezystancje) dla konkretnego rocznika nie otworzyliśmy w tej sesji — nie zgaduj ich z internetu; tabela DTC P0340 w manualu Twojego rocznika jest właściwym źródłem.',
        ],
      },
    ],
    values: [
      { label: 'Śruby czujnika CMP (nowe)', value: '2,2 N·m (20 lb-in)', source: 'GM 1999 tom 2, s. 6-789' },
    ],
    codes: ['P1345', 'P0340'],
    partIds: ['cmp-10485432'],
    links: [{ href: '/kody-obd', label: 'Kody błędów OBD' }],
    answers: [{ label: 'Plan: dokręć / wymień CMP', next: 'R3' }],
    sources: [GM99_DTC, GM99_DIST],
  },
  T10: {
    id: 'T10', kind: 'check', level: 'z narzędziami',
    title: 'Czujnik CKP — obroty skaczą, kody P0336–P0339 / P1336',
    short: 'Manual: obroty do 2× zadanych = wymień CKP, potem dopiero retard.',
    sections: [
      {
        heading: 'Rozgałęzienie z tabeli DTC P1345',
        body: [
          'Pierwszy test manuala po podłączeniu skanera: czy wskazywane obroty silnika wahają się aż do dwukrotności zadanych? Jeśli tak — wymień czujnik CKP i dopiero potem wracaj do korelacji. Regulowanie retard przy fałszywym sygnale CKP nie ma sensu.',
        ],
      },
      {
        heading: 'Uwagi praktyczne',
        bullets: [
          'Kody P0336–P0339 dotyczą obwodu/wydajności CKP; P1336 to brak uczenia wariacji CKP (od 1998 wg przewodnika Zapłon) — po wymianie czujnika lub PCM może być potrzebna procedura uczenia skanerem dwukierunkowym.',
          'Obejrzyj wiązkę CKP przy kole pasowym: ciepło kolektora i przetarcia to znane słabości (przewodnik Zapłon).',
          'NIEPEWNOŚĆ: szczeliny i momentów CKP dla Twojego rocznika nie otworzyliśmy w tej sesji — potwierdź w manualu przed montażem.',
        ],
      },
    ],
    codes: ['P1345', 'P0336', 'P1336'],
    partIds: ['ckp-12596851'],
    links: [
      { href: '/kody-obd/p0336', label: 'Kod P0336 — czujnik CKP' },
      { href: '/poradniki/zaplon', label: 'Przewodnik: zapłon' },
    ],
    answers: [{ label: 'Plan: wymień CKP i naucz wariacji', next: 'R4' }],
    sources: [GM99_DTC, ZAPLON],
  },
  T11: {
    id: 'T11', kind: 'check', level: 'warsztat',
    title: 'Retard pływa przy 2000 obr/min — luzy mechaniczne',
    short: 'Zmiana >2° między 1000 a 2000 obr/min: łańcuch, koło zębate, wałek.',
    sections: [
      {
        heading: 'Test stabilności (manual 1999)',
        steps: [
          'Zanotuj odczyt retard przy 1000 obr/min (T3).',
          'Podnieś obroty do 2000 obr/min i porównaj: zmiana większa niż 2° kieruje manual do wskazówek diagnostycznych, a nie do dalszej regulacji.',
        ],
      },
      {
        heading: 'Podejrzani',
        bullets: [
          'Nadmierny luz łańcucha rozrządu i kół — wprost na liście przyczyn manuala.',
          'Zużyte koło zębate rozdzielacza albo luz wałka rozdzielacza w korpusie.',
          'Luźny palec, luźny czujnik CMP, luźna śruba klamry — sprawdź zanim rozbierzesz przód silnika (T8/T9/T12).',
          'Regulacja „na zero” przy pływającym odczycie tylko maskuje zużycie; kod i misfire wrócą pod obciążeniem.',
        ],
      },
    ],
    values: [
      { label: 'Dopuszczalna zmiana odczytu', value: '≤ 2° między 1000 a 2000 obr/min', source: 'GM 1999 tom 2, s. 6-1304–6-1305' },
    ],
    codes: ['P1345', 'P0300'],
    answers: [
      { label: 'Plan: luzy łańcucha / mechanika', next: 'R6' },
      { label: 'Najpierw koło zębate i palec', next: 'T8' },
    ],
    sources: [GM99_DTC],
  },
  T12: {
    id: 'T12', kind: 'check', level: 'z narzędziami',
    title: 'Klamra rozdzielacza — przestawna V8 i moment 25 N·m',
    short: 'Luźna śruba = retard ucieka. Uwaga na sprzeczny druk w manualu.',
    sections: [
      {
        heading: 'Klamra',
        bullets: [
          'Luźna albo brakująca śruba mocująca rozdzielacz jest na liście przyczyn P1345 w manualu — sprawdź ją, zanim zaczniesz regulować.',
          'Do regulacji potrzebna jest przestawna klamra V8. Nieprzestawna klamra z V6 4.3 w zestawie z nowym rozdzielaczem uniemożliwia ustawienie retard — przełóż starą (przewodnik Zapłon).',
          'Po regulacji korpus nie może dać się obrócić ręką; jeśli retard „sam” zmienia się między jazdami, klamra/śruba nie trzyma.',
        ],
      },
      {
        heading: 'Moment dokręcenia i NIEPEWNOŚĆ',
        body: [
          'Procedury montażu rozdzielacza w manualu 1999 tom 2 podają 25 N·m (18 lb-ft) dla śruby klamry — i tę wartość stosuj.',
          'NIEPEWNOŚĆ: strona regulacji retard (6-1428) drukuje sprzeczne „3 N·m (25 lb ft)” — te dwie liczby nie zgadzają się ze sobą (25 lb-ft to ok. 34 N·m, a 3 N·m to ok. 25 lb-in). Traktujemy to jako błąd druku na tej stronie, bo trzy procedury montażu zgodnie podają 25 N·m (18 lb-ft). Nie dokręcaj „na oko” ani na siłę: podstawa i kolektor nie lubią nadmiaru momentu.',
        ],
      },
    ],
    values: [
      { label: 'Śruba klamry rozdzielacza', value: '25 N·m (18 lb-ft); strona 6-1428 sprzeczna — patrz NIEPEWNOŚĆ', source: 'GM 1999 tom 2, s. 6-795, 6-797, 6-1428' },
    ],
    codes: ['P1345'],
    partIds: ['klamra-rozdzielacza'],
    toolNames: ['Klucz dynamometryczny (małe momenty)', 'Klucz do śruby klamry rozdzielacza'],
    links: [{ href: '/momenty-dokrecania', label: 'Momenty dokręcania GMT400' }],
    answers: [
      { label: 'Klamra trzyma — regulacja i plan', next: 'R1' },
      { label: 'Rozdzielacz do wymiany', next: 'R5' },
    ],
    sources: [GM99_DIST, GM99_REG, GM99_DTC, ZAPLON],
  },
  T13: {
    id: 'T13', kind: 'check', level: 'każdy',
    title: 'Kopułka, palec i przewody — crossfire i misfire obok P1345',
    short: 'Zła faza palca + zużyta kopułka = przeskoki iskry. Kolejność 1-8-4-3-6-5-7-2.',
    graphic: 'rozdzielacz',
    sections: [
      {
        heading: 'Kontrole',
        bullets: [
          'Obejrzyj kopułkę od środka: ścieżki węglowe, wilgoć, pęknięcia, wypalone styki wieżyczek. Palec: nadpalony styk i luzy na wałku (T8).',
          'Przewody w kolejności zapłonu 1-8-4-3-6-5-7-2, palec obraca się zgodnie z ruchem wskazówek zegara; przewód cewki nie może dotykać bagnetu ani innych elementów (manual: tarcie = zwarcie z czasem).',
          'Kopułkę i palec wymieniaj w parze, na nowych śrubach: kopułka 2,4 N·m, palec 1,9 N·m. D328A/D329A porównaj ze starą kopułką.',
          'Wymiana kopułki nie naprawi P1345, jeśli retard jest poza zakresem — i odwrotnie: samo ustawienie retard nie naprawi przepalonej kopułki. Rób obie kontrole.',
        ],
      },
    ],
    values: [
      { label: 'Kolejność zapłonu', value: '1-8-4-3-6-5-7-2', source: 'przewodnik Zapłon (manual GM 1999)' },
      { label: 'Śruby kopułki / palca', value: '2,4 / 1,9 N·m, nowe', source: 'GM 1999 tom 2, s. 6-789–6-791' },
    ],
    codes: ['P1345', 'P0300'],
    partIds: ['kopulka-d329a', 'palec-d465', 'przewody-9718q'],
    links: [{ href: '/poradniki/zaplon', label: 'Przewodnik: zapłon' }],
    answers: [{ label: 'Potem pomiar i regulacja retard', next: 'T4' }],
    sources: [GM99_DIST, ZAPLON],
  },
  T14: {
    id: 'T14', kind: 'check', level: 'każdy',
    title: 'Weryfikacja po naprawie — kasowanie to nie koniec',
    short: 'Skasuj, rozgrzej, wykonaj test DTC i jazdę. MIL gaśnie po 3 zaliczonych jazdach.',
    sections: [
      {
        heading: 'Procedura weryfikacji (manual 1999, własnymi słowami)',
        steps: [
          'Po naprawie skasuj kody skanerem (freeze frame masz już zapisany z początku diagnozy).',
          'Uruchom silnik, rozgrzej do temperatury pracy i sprawdź retard przy 1000 obr/min — ma być −2°…+2°, cel 0°.',
          'Wykonaj jazdę w warunkach zapisu kodu; jeśli skaner ma funkcję testu konkretnego DTC, użyj jej i poczekaj na wynik „zaliczony”.',
          'Sprawdź, czy nie ma innych, niezdiagnozowanych kodów — dopiero wtedy „system OK”.',
        ],
      },
      {
        heading: 'Jak gaśnie kontrolka',
        bullets: [
          'PCM gasi MIL po 3 kolejnych jazdach, w których test P1345 przeszedł.',
          'Kod historyczny kasuje się sam po 40 cyklach rozgrzewania bez usterki (wzrost temperatury płynu o 22°C i przekroczenie 70°C w tym samym cyklu zapłonu).',
          'Kod wraca od razu po montażu rozdzielacza = wg manuala rozdzielacz włożony źle; wróć do procedury 2 (T7), nie kasuj w kółko.',
        ],
      },
    ],
    values: [
      { label: 'MIL gaśnie', value: 'po 3 zaliczonych jazdach testowych', source: 'GM 1999 tom 2, s. 6-1304' },
      { label: 'Kod historyczny', value: 'kasuje się po 40 cyklach rozgrzewania', source: 'GM 1999 tom 2, s. 6-1304' },
    ],
    codes: ['P1345'],
    toolNames: ['Skaner OBD-II z parametrem Cam Retard (GM)'],
    links: [{ href: '/kody-obd/p1345', label: 'Karta kodu P1345' }],
    answers: [{ label: 'Bezpieczeństwo i kiedy do warsztatu', next: 'I2' }],
    sources: [GM99_DTC, GM99_DIST],
  },
  I1: {
    id: 'I1', kind: 'info', level: 'każdy',
    title: 'Mity o P1345',
    short: 'Lampa stroboskopowa, „ustaw zapłon rozdzielaczem”, kasowanie kodu, piłowanie klamry.',
    sections: [
      {
        heading: 'Mit 1: ustawię zapłon lampą jak w starym V8',
        body: ['W Vortec 1996–2000 kąta zapłonu nie reguluje się — liczy go PCM z czujnika CKP (manual 1999). Lampa pokaże co najwyżej, że iskra jest; fazy CMP nie zmierzy. Potrzebny skaner z parametrem Cam Retard.'],
      },
      {
        heading: 'Mit 2: obrócę rozdzielacz, aż silnik „ładnie chodzi”',
        body: ['Na słuch ustawisz co najwyżej brak wyraźnego misfire. Kilka stopni odchyłki retard potrafi nie zapalać kontrolki (próg zapisu kodu jest znacznie dalej niż zakres regulacji — NIEPEWNOŚĆ co do dokładnej liczby, patrz T2), a faza palca dalej grozi crossfire pod obciążeniem.'],
      },
      {
        heading: 'Mit 3: skasuję kod i po sprawie',
        body: ['Kasowanie usuwa freeze frame i nie zmienia ustawienia rozdzielacza. Manualowa weryfikacja to test DTC po naprawie (T14), a MIL i tak gaśnie dopiero po 3 zaliczonych jazdach.'],
      },
      {
        heading: 'Mit 4: spiłuję otwór klamry, żeby dociągnąć zero',
        body: ['Spotykane w źródłach wtórnych jako sposób na brak zakresu regulacji. Jeśli zera nie da się uzyskać w normalnym zakresie, rozdzielacz jest najpewniej o ząb źle (T5) — piłowanie maskuje błąd i zostawia złą fazę palca. Świadomie nie zalecamy.'],
      },
    ],
    codes: ['P1345'],
    links: [{ href: '/poradniki/zaplon', label: 'Przewodnik: zapłon' }],
    answers: [{ label: 'Bezpieczeństwo i granice DIY', next: 'I2' }],
    sources: [GM99_REG, GM99_DTC, FORUM],
  },
  I2: {
    id: 'I2', kind: 'info', level: 'każdy',
    title: 'Bezpieczeństwo i kiedy oddać do warsztatu',
    short: 'Gorący silnik, WN, pasek. Łańcuch i zapieczony rozdzielacz to warsztat.',
    sections: [
      {
        heading: 'Bezpieczeństwo',
        bullets: [
          'Regulacja odbywa się na pracującym, rozgrzanym silniku: uważaj na pasek osprzętu, wentylator, gorący kolektor wydechowy i przewody wysokiego napięcia. Luźne ubranie i przewody skanera trzymaj z dala od ruchomych części.',
          'Nie kręć rozrusznikiem w nieskończoność przy podejrzeniu montażu o 180° — manual ostrzega przed uszkodzeniem silnika/rozdzielacza przy źle włożonym rozdzielaczu.',
          'Jazda z wyraźnym wypadaniem zapłonów szkodzi katalizatorowi i potrafi zostawić Cię na drodze; P1345 z misfire traktuj jako usterkę do usunięcia, nie „kontrolkę do zignorowania”.',
        ],
      },
      {
        heading: 'Warsztat ma sens, gdy',
        bullets: [
          'Retard pływa >2° przy 2000 obr/min i podejrzewasz łańcuch rozrządu (R6).',
          'Rozdzielacz jest zapieczony w kolektorze albo śruba klamry jest urwana/zaokrąglona.',
          'Nie masz skanera z parametrem Cam Retard — warsztat z danymi GM zrobi pomiar i regulację szybciej niż zgadywanie.',
          'Po wymianie CKP/PCM potrzebna jest procedura uczenia wariacji CKP skanerem dwukierunkowym, którego nie masz.',
        ],
      },
    ],
    codes: ['P1345'],
    links: [
      { href: '/diagnoza', label: 'Diagnoza objawów' },
      { href: '/poradniki/gdzie-kupic', label: 'Gdzie kupić części' },
    ],
    answers: [],
    sources: [GM99_DTC, GM99_DIST],
  },
  R1: {
    id: 'R1', kind: 'solution', level: 'z narzędziami',
    title: 'Plan: wyreguluj CMP retard do 0° ± 2°',
    short: 'Pomiar 1000 obr/min → korekta obrotem → dokręcenie 25 N·m → weryfikacja.',
    graphic: 'regulacja',
    sections: [
      {
        heading: 'Plan w punktach',
        steps: [
          'Zapisz kody i freeze frame; podłącz skaner z parametrem Cam Retard.',
          'Rozgrzej silnik, trzymaj 1000 obr/min, odczytaj retard (T3).',
          'Poluzuj lekko śrubę klamry na wyłączonym silniku, uruchom, koryguj: ujemny odczyt w lewo, dodatni w prawo, cel 0° (T4).',
          'Wyłącz, dokręć klamrę 25 N·m (T12), uruchom i sprawdź ponownie przy 1000 obr/min oraz stabilność przy 2000 obr/min (≤2° zmiany).',
          'Skasuj kod i zweryfikuj testem/jazdą (T14). Kod wraca od razu = montaż o ząb źle (R2).',
        ],
      },
    ],
    values: [
      { label: 'Cel / zakres', value: '0° / −2°…+2° przy 1000 obr/min', source: 'GM 1999 tom 2, s. 6-1304, 6-1427' },
      { label: 'Śruba klamry', value: '25 N·m (18 lb-ft)', source: 'GM 1999 tom 2, s. 6-795' },
    ],
    codes: ['P1345'],
    partIds: ['klamra-rozdzielacza'],
    toolNames: ['Skaner OBD-II z parametrem Cam Retard (GM)', 'Klucz do śruby klamry rozdzielacza'],
    links: [{ href: '/kody-obd/p1345', label: 'Karta kodu P1345' }],
    answers: [],
    sources: [GM99_REG, GM99_DTC],
  },
  R2: {
    id: 'R2', kind: 'solution', level: 'warsztat',
    title: 'Plan: wyjmij rozdzielacz i włóż poprawnie (o ząb / procedura TDC)',
    short: 'TDC cyl. 1 sprężanie, palec przy „8”, potem regulacja retard skanerem.',
    graphic: 'tdc',
    sections: [
      {
        heading: 'Plan w punktach',
        steps: [
          'Oznacz przewody (1-8-4-3-6-5-7-2), zdejmij kopułkę, odłącz złącze CMP, odkręć klamrę i wyjmij rozdzielacz, obserwując ruch palca ok. 42°.',
          'Ustaw cylinder 1 w GMP suwu sprężania znakami koła pasowego i pokrywy rozrządu (T7).',
          'Sprawdź koło zębate i palec (T8): wgłębienie koła zgodne z białym znakiem trzonu, palec jak dla V8.',
          'Śrubokrętem ustaw napęd pompy oleju, wsuwaj rozdzielacz wieżyczkami prostopadle do osi silnika; palec ma trafić przy odlewanym wskaźniku „8”.',
          'Dokręć klamrę 25 N·m, kopułkę na nowych śrubach 2,4 N·m, podepnij złącze i przewody.',
          'Zmierz retard przy 1000 obr/min i wyreguluj do 0° ± 2° (R1), zweryfikuj (T14).',
        ],
      },
    ],
    codes: ['P1345'],
    partIds: ['uszczelka-rozdzielacza', 'kopulka-d329a', 'palec-d465'],
    toolNames: ['Skaner OBD-II z parametrem Cam Retard (GM)', 'Latarka warsztatowa', 'Znacznik / kredka do znaków montażowych'],
    links: [{ href: '/poradniki/zaplon', label: 'Przewodnik: zapłon' }],
    answers: [],
    sources: [GM99_DIST, GM99_REG],
  },
  R3: {
    id: 'R3', kind: 'solution', level: 'z narzędziami',
    title: 'Plan: dokręć albo wymień czujnik CMP',
    short: 'Luźny CMP najpierw dokręć; wymiana na nowych śrubach 2,2 N·m.',
    sections: [
      {
        heading: 'Plan w punktach',
        steps: [
          'Sprawdź mocowanie czujnika CMP w podstawie rozdzielacza i złącze/wiązkę (T9). Luźny czujnik dokręć i powtórz pomiar retard.',
          'Jeśli czujnik jest uszkodzony albo P0340 wraca: ustaw kwadratowy otwór przesłony naprzeciw czujnika, wymień czujnik, załóż nowe śruby 2,2 N·m.',
          'Załóż palec (1,9 N·m) i kopułkę (2,4 N·m) na nowych śrubach, przewody w kolejności 1-8-4-3-6-5-7-2.',
          'Zmierz retard przy 1000 obr/min — sama wymiana CMP nie zmienia ustawienia korpusu, ale potwierdź odczyt; zweryfikuj kasowaniem i jazdą (T14).',
        ],
      },
    ],
    values: [
      { label: 'Śruby CMP (nowe)', value: '2,2 N·m (20 lb-in)', source: 'GM 1999 tom 2, s. 6-789' },
    ],
    codes: ['P1345', 'P0340'],
    partIds: ['cmp-10485432'],
    toolNames: ['Klucz dynamometryczny (małe momenty)', 'Skaner OBD-II z parametrem Cam Retard (GM)'],
    links: [{ href: '/kody-obd', label: 'Kody błędów OBD' }],
    answers: [],
    sources: [GM99_DTC, GM99_DIST],
  },
  R4: {
    id: 'R4', kind: 'solution', level: 'z narzędziami',
    title: 'Plan: wymień czujnik CKP i wykonaj uczenie wariacji',
    short: 'Gdy obroty skaczą do 2× albo są kody CKP. Potem dopiero retard.',
    sections: [
      {
        heading: 'Plan w punktach',
        steps: [
          'Potwierdź objaw: obroty na skanerze wahają się do dwukrotności zadanych albo występują kody P0336–P0339 (T10).',
          'Obejrzyj wiązkę i złącze CKP; wymień czujnik, jeśli obwód jest sprawny, a sygnał fałszywy. NIEPEWNOŚĆ: momenty i szczelinę potwierdź w manualu swojego rocznika.',
          'Od 1998 wykonaj procedurę uczenia wariacji CKP skanerem dwukierunkowym, jeśli PCM jej wymaga (P1336).',
          'Dopiero na stabilnym sygnale CKP zmierz i ewentualnie wyreguluj retard (R1) oraz zweryfikuj (T14).',
        ],
      },
    ],
    codes: ['P1345', 'P0336', 'P1336'],
    partIds: ['ckp-12596851'],
    toolNames: ['Skaner OBD-II z parametrem Cam Retard (GM)'],
    links: [
      { href: '/kody-obd/p0336', label: 'Kod P0336 — czujnik CKP' },
      { href: '/poradniki/zaplon', label: 'Przewodnik: zapłon' },
    ],
    answers: [],
    sources: [GM99_DTC, ZAPLON],
  },
  R5: {
    id: 'R5', kind: 'solution', level: 'warsztat',
    title: 'Plan: wymień rozdzielacz (luźny palec, zużyte koło, luz wałka)',
    short: 'Manual przy luźnym palcu każe wymienić rozdzielacz. Montaż procedurą TDC.',
    graphic: 'rozdzielacz',
    sections: [
      {
        heading: 'Plan w punktach',
        steps: [
          'Potwierdź powód wymiany: palec obraca się na wałku (T8), koło zębate ma zużyte zęby, wałek ma luz w korpusie albo korpus jest pęknięty.',
          'Kup rozdzielacz pod właściwy silnik; sprawdź przestawną klamrę V8, nową uszczelkę podstawy i śruby (A6). NIEPEWNOŚĆ: numeru OE kompletu nie zweryfikowaliśmy — porównuj ze starym.',
          'Wymień procedurą 1 (znaki, T6), jeśli wał nie będzie obracany, albo procedurą 2 TDC (T7) — przy wątpliwościach procedura 2.',
          'Kopułka i palec w parze na nowych śrubach (2,4 / 1,9 N·m), przewody 1-8-4-3-6-5-7-2.',
          'Pomiar i regulacja retard do 0° ± 2° przy 1000 obr/min (R1), weryfikacja (T14).',
        ],
      },
    ],
    codes: ['P1345'],
    partIds: ['rozdzielacz-komplet', 'kolo-zebate', 'uszczelka-rozdzielacza', 'kopulka-d329a', 'palec-d465'],
    toolNames: ['Skaner OBD-II z parametrem Cam Retard (GM)', 'Klucz dynamometryczny (małe momenty)'],
    links: [
      { href: '/poradniki/gdzie-kupic', label: 'Gdzie kupić części' },
      { href: '/poradniki/zamiennosc', label: 'Przewodnik: zamienność części' },
    ],
    answers: [],
    sources: [GM99_DTC, GM99_DIST, ZAPLON],
  },
  R6: {
    id: 'R6', kind: 'solution', level: 'warsztat',
    title: 'Plan: luzy łańcucha rozrządu / mechanika przodu silnika',
    short: 'Pływający retard >2° po wykluczeniu rozdzielacza: łańcuch i koła do kontroli.',
    sections: [
      {
        heading: 'Plan w punktach',
        steps: [
          'Wyklucz tańsze przyczyny: luźny palec/CMP/klamrę (T8/T9/T12), zużyte koło zębate rozdzielacza, montaż o ząb (T5).',
          'Potwierdź pływanie: odczyt retard zmienia się o >2° między 1000 a 2000 obr/min (T11).',
          'Kontrola luzu łańcucha rozrządu i kół to praca przy przodzie silnika — manual wymienia nadmierny luz łańcucha i kół jako przyczynę P1345; zakres naprawy (łańcuch, koła, uszczelniacze, pompa wody „przy okazji”) ustal po otwarciu.',
          'Po naprawie mechaniki montaż rozdzielacza procedurą TDC (T7) i regulacja retard (R1) są obowiązkowe.',
          'NIEPEWNOŚĆ: dopuszczalnego luzu łańcucha w milimetrach/stopniach dla Twojego silnika nie otworzyliśmy w tej sesji — nie zgaduj, zmierz wg manualu rocznika.',
        ],
      },
    ],
    codes: ['P1345', 'P0300'],
    partIds: ['kolo-zebate', 'uszczelka-rozdzielacza'],
    links: [
      { href: '/poradniki/zaplon', label: 'Przewodnik: zapłon' },
      { href: '/diagnoza', label: 'Diagnoza objawów' },
    ],
    answers: [],
    sources: [GM99_DTC, GM99_DIST],
  },
};
