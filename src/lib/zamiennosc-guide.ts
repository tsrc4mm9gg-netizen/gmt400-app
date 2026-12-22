import type { GuideGraphic, GuideNode, GuidePart, GuideTool, GuideValue } from './guide-tree';

/**
 * Przewodnik Zamienność części GMT400 między rocznikami i modelami.
 * Treść własnymi słowami. Źródła faktycznie otwarte w sesji 2026-12-19:
 * katalogi części GM 1988–1991 (52C, II 1991) i 1992–1993 (53C, IV 1993)
 * z folderu manuali, manuale GM 1996/1997/1999 (zasada: ten sam numer
 * części albo równoważny), baza reguł /narzedzia/czy-ta-czesc-pasuje
 * (paczka 5 encyklopedii) oraz publiczne wątki gmt400.com o swapach.
 * Werdykty: PASUJE / PASUJE Z PRZERÓBKĄ / NIE PASUJE / ZWERYFIKUJ NUMER.
 * Zakresy lat bez potwierdzenia w źródle oznaczone „do zweryfikowania".
 * Bez wymyślonych ASIN i cen; afiliacja tylko przy narzędziach/katalogach.
 */

export const ZAMIENNOSC_GRAPHICS: Record<string, GuideGraphic> = {
  osczasu: {
    id: 'osczasu',
    src: '/zamiennosc-illustrations/os-czasu-rocznikow.svg',
    alt: 'Ilustracja techniczna osi czasu roczników GMT400 1988–2000: trzy odcinki 1988–1994 TBI i wczesne wnętrze, przejściowy 1995 z nową deską oraz 1996–2000 Vortec i OBD-II, z zaznaczoną granicą platformy GMT800 dla pickupów 1999',
    plate: 'ROCZNIKI 88–00',
    view: 'Oś czasu',
    caption: 'Trzy epoki zamienności: 1988–1994 (TBI, wczesna deska), przejściowy 1995 (nowa deska, jeszcze TBI) i 1996–2000 (Vortec, OBD-II). Pickup 1999+ to zwykle GMT800, SUV 1999–2000 to nadal GMT400 — rozstrzyga VIN, nie rok w ogłoszeniu.',
    legend: ['1988–1994: TBI, wczesne wnętrze', '1995: nowa deska, jeszcze TBI', '1996–2000: Vortec, OBD-II', 'Granica GMT400 / GMT800'],
  },
  tbiVortec: {
    id: 'tbiVortec',
    src: '/zamiennosc-illustrations/tbi-vs-vortec.svg',
    alt: 'Ilustracja techniczna porównania komór silnika: po lewej TBI z dwoma wtryskiwaczami nad przepustnicą i rozdzielaczem, po prawej Vortec CSFI z kolektorem plastikowym, wtryskiem centralnym i czujnikami wału korbowego oraz wałka rozrządu',
    plate: 'TBI · VORTEC',
    view: 'Komora silnika',
    caption: 'TBI (1988–1995) i Vortec CSFI (1996–2000) to różne głowice, kolektory, wtrysk, zapłon i sterowanie. Sam blok small-blocka bywa wspólny, ale osprzęt i elektronika nie są zamienne bez kompletu dawcy.',
    legend: ['TBI: wtryskiwacze nad przepustnicą', 'Vortec: kolektor i wtrysk centralny', 'Czujniki CKP/CMP tylko Vortec', 'PCM i wiązka dobrane do epoki'],
  },
  skrzynie: {
    id: 'skrzynie',
    src: '/zamiennosc-illustrations/skrzynie-porownanie.svg',
    alt: 'Ilustracja techniczna porównania skrzyń: automat 4L60-E z miską i złączem elektrycznym, manualna NV3500/NV4500 z wieżyczką zmiany biegów oraz skrzynia rozdzielcza z wyjściami wałów przedniego i tylnego',
    plate: 'SKRZYNIE · REDUKTOR',
    view: 'Porównanie',
    caption: 'Automat, manual i reduktor rozstrzygają o zamienności liczbą wypustów wałka (27 vs 32), złączem, sterowaniem i długością zespołu. 1995 to rok samodzielny dla 4L60-E (PWM) i NV4500.',
    legend: ['4L60-E: złącze i strategia PWM', 'NV3500/NV4500: wieżyczka i wysprzęglik', 'Reduktor: wypusty wejścia 27/32', '2WD: ogon, 4WD: adapter reduktora'],
  },
  identyfikacja: {
    id: 'identyfikacja',
    src: '/zamiennosc-illustrations/vin-spid.svg',
    alt: 'Ilustracja techniczna identyfikacji pojazdu: tabliczka VIN z wyróżnioną dziesiątą pozycją rocznika oraz naklejka SPID z siatką kodów RPO w schowku',
    plate: 'VIN · SPID/RPO',
    view: 'Identyfikacja',
    caption: 'Dziesiąty znak VIN daje rocznik modelowy, a naklejka SPID w schowku kody RPO silnika, skrzyni, mostu i hamulców. Te same dane zbierz dla dawcy i biorcy, zanim porównasz część.',
    legend: ['VIN poz. 10: rocznik modelowy', 'VIN poz. 5–8: napęd, seria, nadwozie, silnik', 'SPID: kody RPO wyposażenia', 'Numer OE części do porównania'],
  },
};

export const ZAMIENNOSC_PARTS: GuidePart[] = [
  {
    id: 'maska-15646490', name: 'Maska standardowa (przykład numeru OE)', number: 'GM 15646490',
    fitment: 'sprzedawca podaje 1988–2000 C/K i SUV bez Escalade/Denali — do zweryfikowania po VIN przed zakupem',
    note: 'Przykład zasady: jeden numer OE na całą generację, ale przód Escalade/Denali 1999–2000 jest inny. Numer z oferty sprzedawcy, nie z katalogu GM w tej sesji.',
    search: '15646490 hood GMT400',
  },
  {
    id: 'plyn-autotrak', name: 'Płyn Automatic Transfer Case Fluid (AutoTrak II)', number: 'GM 12378396', gmNumber: '12378396',
    fitment: 'tylko reduktor NVG 246 NP8; do 241/243 inny płyn (Dexron III)',
    note: 'Zamienność reduktora to też płyn: NP8 nie pracuje na Dexronie. Manual GM 1999 tom 1, s. 4-270.',
    search: 'ACDelco Auto Trak II transfer case fluid 12378396',
  },
  {
    id: 'pin-3701679', name: 'Kołek ustalający koła zamachowego (przykład z katalogu)', number: 'GM 3701679',
    fitment: 'katalog 1992–1993: m.in. 4.3 LB4, 5.0 L03, 5.7 L05, 7.4 L19 (CK1,2,3)',
    note: 'Wpis katalogu 53C (PDF s. 59 i 78): zakres lat + seria + kod silnika/RPO + numer. Tak czyta się każdy wiersz katalogu.',
    search: 'GM 3701679 flywheel dowel pin',
  },
  {
    id: 'podkladka-14060682', name: 'Podkładka śruby koła pasowego wału (przykład z katalogu)', number: 'GM 14060682',
    fitment: 'katalog 1992–1993: 92-93 CK1,2 4.3Z (LB4)',
    note: 'Wpis katalogu 53C (PDF s. 59). Ten sam numer może występować w kilku grupach — katalog pokazuje grupę główną w nawiasie.',
    search: 'GM 14060682 crankshaft pulley washer',
  },
];

export const ZAMIENNOSC_TOOLS: GuideTool[] = [
  { name: 'Suwmiarka cyfrowa', search: 'digital caliper 150mm', note: 'Średnice piast, tarcz, wałków i otworów — pomiar rozstrzyga, gdy ogłoszenie milczy.' },
  { name: 'Miarka do rozstawu śrub kół', search: 'wheel bolt pattern gauge 5 6 8 lug', note: '5×127, 6×139,7 i 8×165,1 nie są zamienne; policz szpilki i zmierz rozstaw.' },
  { name: 'Multimetr cyfrowy', search: 'digital multimeter automotive', note: 'Rezystancja solenoidów 4L60-E (np. 3-2: 10–15 Ω vs 20–31 Ω) i ciągłość wiązek.' },
  { name: 'Skaner diagnostyczny OBD-II / OBD-I', search: 'OBD2 scanner GM bidirectional', note: 'Po swapie PCM/skrzyni: kody, VIN w module, dane TCC i prędkości wałów.' },
  { name: 'Latarka inspekcyjna / endoskop', search: 'inspection light endoscope automotive', note: 'Tabliczki znamionowe reduktora i mostu, odlewy obudów, numery na częściach.' },
  { name: 'Katalog części GM / książka interchange', search: 'GM truck parts catalog interchange manual', note: 'Numer OE i supersesje sprawdza się w katalogu, nie w tytule ogłoszenia.' },
];

export const ZAMIENNOSC_VALUES: GuideValue[] = [
  { label: 'VIN poz. 10 — rocznik', value: 'J=1988, K=1989, L=1990, M=1991, N=1992, P=1993, R=1994, S=1995, T=1996, V=1997, W=1998, X=1999, Y=2000', source: 'Katalog GM 52C/53C, tabela VIN poz. 10 (do P=1993); dalsze kody: dekoder VIN gmt400.pl' },
  { label: 'VIN poz. 5–8', value: 'poz. 5: C=2WD / K=4WD; poz. 6: 1=1500, 2=2500, 3=3500; poz. 7: nadwozie; poz. 8: silnik (np. H=L03 5.0 TBI, K=L05 5.7 TBI, N=L19 7.4 TBI, Z=LB4 4.3 TBI)', source: 'Katalog GM 1988–1991 (52C) i 1992–1993 (53C), tabele VIN' },
  { label: 'Zasada manuala GM', value: 'część wymieniaj na ten sam numer części albo równoważny; nie używaj części gorszej jakości', source: 'Manual GM 1999 tom 1, wstęp CAUTION; manual 1996 ks. 1, CAUTION' },
  { label: '4L60-E — epoki', value: '1993–94 bez PWM (11 pinów), 1995 samodzielny PWM (12 pinów), 1996–97 3-2 on/off, 1997+ dzielony dzwon i masa (13 pinów); 1999+ Gen III inny wał wejściowy', source: 'Wątek gmt400.com o różnicach 700R4/4L60/4L60-E + baza czy-pasuje (paczka 5)' },
  { label: 'Solenoid 3-2 4L60-E', value: '1995: 10–15 Ω; 1996+: 20–31 Ω — sama wymiana solenoidu bez korpusu zaworów i płyty separacyjnej psuje redukcję 3-2', source: 'Wątek gmt400.com o różnicach 4L60-E wg lat (opinia forum, zgodna z paczką 5)' },
  { label: 'Reduktor — wypusty', value: 'za 4L60-E wejście 27 wypustów; za 4L80-E/manualem 32 wypusty — nie pasuje bez przebudowy wejścia', source: 'Baza czy-pasuje, wpisy NP241/NP243/NP246 (paczka 5, opinia forum)' },
  { label: 'Rozstaw śrub kół', value: 'lekki C1500 2WD 5×127; K1500 i lekki 2500 6×139,7; ciężki 2500/3500 8×165,1; gwint 5/6-śrub M14×1,5, 8-śrub 9/16-18', source: 'Przewodnik felg OBS (sprzedawca) — do zweryfikowania pomiarem na aucie' },
  { label: 'Hamulce wg RPO', value: 'JB5/JB6: ta sama pompa step-bore quick-take-up; JB7: inna pompa; JD7: hydroboost 8400 lb — dobieraj po kodzie ze SPID', source: 'Wątek gmt400.com o hamulcach K1500 1998 (opinia forum) + przewodnik hamulców' },
  { label: 'Wnętrze — granica 1995', value: 'deska, zegary, boczki i listwy: 1988–94 vs 1995+ nie zamienne wprost; 1995 ma też własne wiązki i HVAC (do zweryfikowania)', source: 'Zestawienia OBS 1988–94/1995+ i wątek gmt400.com o wymianie deski 95+' },
  { label: 'Platforma 1999–2000', value: 'pickup Silverado/Sierra 1999+ = GMT800 (nie pasuje); SUV Tahoe/Yukon/Suburban 1999–2000 = GMT400; C/K „Classic” 1999–2000 zweryfikuj po VIN/SPID', source: 'Baza czy-pasuje, wpisy platformy (paczka 5)' },
];

const CAT88 = 'Katalog części GM 1988–1991 CK Light Truck (52C, II 1991)';
const CAT92 = 'Katalog części GM 1992–1993 CK Light Truck (53C, IV 1993)';
const GM99 = 'Manual serwisowy GM 1999 C/K Truck, tom 1 (GMT/99-CK-1)';
const PACZKA5 = 'Baza reguł zamienności gmt400.pl /narzedzia/czy-ta-czesc-pasuje (paczka 5 encyklopedii, wpisy 01–05)';
const F_4L60 = 'Forum gmt400.com: różnice 700R4/4L60/4L60-E wg lat — http://www.gmt400.com/threads/the-real-differences-in-700r4-4l60-4l60e-transmissions-by-year.26587/';
const F_4L60B = 'Forum gmt400.com: zamienność 4L60-E wg lat — https://www.gmt400.com/threads/4l60e-interchangability-in-years.9741/page-2';
const F_MANUAL = 'Forum gmt400.com: manual 1995 C1500, NV3500/NV4500 — https://www.gmt400.com/threads/1995-c1500-4l60e-to-manual-swap.32090/page-2';
const F_SILNIK = 'Forum gmt400.com: Vortec long-block do TBI 1995 — https://www.gmt400.com/threads/advice-on-new-engine.49282/';
const F_DESKA = 'Forum gmt400.com: wymiana deski 1995+ — https://www.gmt400.com/threads/dash-replacement.17137/';
const F_HAMULCE = 'Forum gmt400.com: hamulce K1500 1998, JB/JD — https://www.gmt400.com/threads/98-k1500-brake-issues.72695/';

const L = {
  vin: { href: '/vin', label: 'Dekoder VIN' },
  rpo: { href: '/narzedzia/rpo', label: 'Dekoder RPO / SPID' },
  czyPasuje: { href: '/narzedzia/czy-ta-czesc-pasuje', label: 'Narzędzie: czy ta część pasuje?' },
  modele: { href: '/modele', label: 'Modele GMT400' },
  silniki: { href: '/silniki', label: 'Karty silników' },
  l05: { href: '/silniki/5-7-v8-tbi-l05', label: 'Silnik 5.7 TBI L05' },
  l31: { href: '/silniki/5-7-vortec-l31', label: 'Silnik 5.7 Vortec L31' },
  skrzynie: { href: '/skrzynie', label: 'Karty skrzyń' },
  k4l60: { href: '/skrzynie/4l60-e', label: 'Karta 4L60-E' },
  k4l80: { href: '/skrzynie/4l80-e', label: 'Karta 4L80-E' },
  nv3500: { href: '/skrzynie/nv3500', label: 'Karta NV3500' },
  nv4500: { href: '/skrzynie/nv4500', label: 'Karta NV4500' },
  gSkrzynia: { href: '/poradniki/skrzynia-4l60e', label: 'Przewodnik: skrzynia 4L60-E' },
  gNaped: { href: '/poradniki/naped-4x4', label: 'Przewodnik: napęd 4x4 NVG 246' },
  gHamulce: { href: '/poradniki/hamulce-abs', label: 'Przewodnik: hamulce i ABS' },
  gZaplon: { href: '/poradniki/zaplon', label: 'Przewodnik: zapłon Vortec' },
  gPaliwo: { href: '/poradniki/paliwo-csfi', label: 'Przewodnik: paliwo CSFI' },
  gRozruch: { href: '/poradniki/rozruch-ladowanie', label: 'Przewodnik: rozruch i ładowanie' },
  kody: { href: '/kody-obd', label: 'Kody OBD' },
  diagnoza: { href: '/diagnoza', label: 'Diagnoza objawów' },
  schematy: { href: '/schematy', label: 'Schematy i bezpieczniki' },
  momenty: { href: '/momenty-dokrecania', label: 'Momenty dokręcania' },
  pojemnosci: { href: '/pojemnosci', label: 'Pojemności i płyny' },
};

export const ZAMIENNOSC_START = 'E0';

export const ZAMIENNOSC_NODES: Record<string, GuideNode> = {
  E0: {
    id: 'E0', kind: 'start',
    title: 'Czy ta część pasuje do mojego GMT400?',
    short: 'Wybierz, co chcesz przełożyć. Werdykt zawsze: pasuje / z przeróbką / nie pasuje / zweryfikuj numer.',
    graphic: 'osczasu',
    sections: [
      {
        heading: 'Zasada: dawca i biorca, nie samo ogłoszenie',
        body: [
          'Zamienności nie rozstrzyga tytuł „pasuje 88–98”. Rozstrzygają: rocznik i model dawcy, rocznik i model biorcy, kody RPO obu aut oraz numer OE części. Manual GM mówi wprost: wymieniaj na ten sam numer części albo równoważny. Katalogi GM 1988–1991 i 1992–1993 listują każdą część jako zakres lat + seria + kod silnika/opcji + numer — dokładnie tak trzeba porównywać.',
          'GMT400 ma trzy epoki: 1988–1994 (TBI, wczesna deska), przejściowy 1995 (nowa deska, jeszcze TBI, samodzielna skrzynia) i 1996–2000 (Vortec, OBD-II). Blacha z zewnątrz często przechodzi przez epoki, wnętrze i elektronika zwykle nie.',
        ],
        bullets: [
          'PASUJE — ten sam numer OE / ta sama epoka i opcje, montaż bez przeróbek.',
          'PASUJE Z PRZERÓBKĄ — mechanicznie tak, ale trzeba kompletu dawcy: wiązki, modułu, mocowań albo adaptacji.',
          'NIE PASUJE — inna platforma, rozstaw, wypusty, sterowanie albo geometria.',
          'ZWERYFIKUJ NUMER — brak danych dawcy; bez numeru OE i RPO nie kupuj.',
        ],
      },
    ],
    links: [L.czyPasuje, L.vin, L.rpo, L.modele],
    answers: [
      { label: 'Nie wiem, z czego jest dawca', next: 'A1' },
      { label: 'Jak czytać numery OE i supersesje?', next: 'A2' },
      { label: 'Granice roczników: 94 / 95 / 96', next: 'A3' },
      { label: 'Silnik lub osprzęt TBI ↔ Vortec', next: 'T1' },
      { label: 'Skrzynia automatyczna', next: 'T2' },
      { label: 'Skrzynia manualna', next: 'T3' },
      { label: 'Skrzynia rozdzielcza', next: 'T4' },
      { label: 'Mosty i osie', next: 'T5' },
      { label: 'Hamulce i piasty', next: 'T6' },
      { label: 'Zawieszenie', next: 'T7' },
      { label: 'Blachy, drzwi, przód', next: 'T8' },
      { label: 'Deska i wnętrze', next: 'T9' },
      { label: 'Elektryka, wiązki, PCM', next: 'T10' },
      { label: 'Koła z innego modelu', next: 'T11' },
      { label: '2WD↔4WD, 1500↔3500, SUV↔pickup', next: 'T12' },
      { label: 'Już przełożyłem — weryfikacja', next: 'C6' },
      { label: 'Oś czasu roczników 88–00', next: 'I1' },
    ],
    sources: [`${GM99}, wstęp CAUTION (ten sam numer albo równoważny)`, `${CAT88}, Introduction i tabele VIN`, PACZKA5],
  },
  A1: {
    id: 'A1', kind: 'question',
    title: 'Ustal dawcę i biorcę: VIN, SPID, RPO',
    short: 'Bez rocznika, napędu, serii i silnika obu aut każdy werdykt to zgadywanie.',
    graphic: 'identyfikacja',
    sections: [
      {
        heading: 'Cztery dane z każdego auta',
        body: [
          'Z VIN odczytasz: poz. 5 napęd (C=2WD, K=4WD), poz. 6 serię (1=1500, 2=2500, 3=3500), poz. 7 nadwozie, poz. 8 silnik i poz. 10 rocznik modelowy. Katalog GM 1988–1991 pokazuje to na tabelach VIN; np. silnik H to 5.0 TBI L03, K to 5.7 TBI L05, N to 7.4 TBI L19, Z to 4.3 TBI LB4 (lata przy każdym kodzie).',
          'Naklejka SPID w schowku (czasem na słupku drzwi) niesie kody RPO: silnik, skrzynię (np. M30 4L60-E, MT1 4L80-E), reduktor (NP2/NP1/NP8), przełożenie mostu, hamulce (JB/JD) i kolor wnętrza. Katalogi GM powołują RPO wprost w wierszach części — „RPO will also be called out in code w/description where needed”.',
        ],
        bullets: [
          'Zdjęcie SPID dawcy i biorcy to najtańsza weryfikacja przed zakupem.',
          'Rok produkcji na tabliczce ≠ rocznik modelowy z VIN; liczy się VIN poz. 10.',
          'Brak SPID u dawcy = werdykt ZWERYFIKUJ NUMER, nie PASUJE.',
        ],
      },
    ],
    links: [L.vin, L.rpo, L.modele, L.czyPasuje],
    answers: [
      { label: 'Odczytaj VIN krok po kroku', next: 'C1' },
      { label: 'Odczytaj SPID / RPO', next: 'C2' },
      { label: 'Sprzedawca nie ma danych dawcy', next: 'C5' },
    ],
    sources: [`${CAT88}, Vehicle Identification Numbering (VIN) System`, `${CAT92}, VIN poz. 8 i 10`, 'Dekoder VIN i RPO gmt400.pl'],
  },
  A2: {
    id: 'A2', kind: 'question',
    title: 'Numer OE, supersesje i katalogi GM',
    short: 'Ten sam numer OE = pasuje. Inny numer może być supersesją — albo inną częścią.',
    sections: [
      {
        heading: 'Jak katalog rozstrzyga zamienność',
        body: [
          'W katalogach 52C (1988–1991) i 53C (1992–1993) wiersz części to: zakres lat, seria (CK1/2/3), kod silnika lub opcji, numer części, ilość i opis. Przykład z katalogu 1992–1993: kołek 3701679 występuje m.in. dla 4.3 LB4 oraz 5.0 L03 / 5.7 L05 / 7.4 L19, a podkładka 14060682 dla 92-93 CK1,2 4.3Z (LB4). Jeśli Twój biorca mieści się w zakresie wiersza — część jest katalogowo właściwa.',
          'Supersesja to nowszy numer zastępujący stary w obsłudze serwisowej. Sam fakt, że numery się różnią, nie znaczy „nie pasuje”, ale też nie znaczy „pasuje”: supersesję potwierdza katalog lub producent części, nie sprzedawca. Część może występować w kilku grupach katalogu; grupa główna (prime group) jest wtedy w nawiasie w opisie.',
        ],
        bullets: [
          'Numer z odlewu obudowy ≠ numer zespołu; odlew bywa wspólny dla kilku zespołów.',
          'Zamiennik aftermarket dobieraj po numerze OE, nie po roczniku z tytułu aukcji.',
          'Brak numeru na części używanej = pomiar i porównanie fizyczne (węzeł C4).',
        ],
      },
    ],
    partIds: ['pin-3701679', 'podkladka-14060682'],
    toolNames: ['Katalog części GM / książka interchange'],
    links: [L.czyPasuje, L.rpo, L.vin],
    answers: [
      { label: 'Porównaj numery w katalogu', next: 'C3' },
      { label: 'Część bez numeru — pomiar', next: 'C4' },
      { label: 'Werdykt: zweryfikuj numer', next: 'R4' },
    ],
    sources: [`${CAT92}, Introduction (grupy, prime group) i wpisy PDF s. 59, 78`, `${CAT88}, General Information`, `${GM99}, wstęp CAUTION`],
  },
  A3: {
    id: 'A3', kind: 'question',
    title: 'Granice epok: 1988–94 / 1995 / 1996–00',
    short: '1995 to nowa deska przy starym TBI; 1996 to Vortec i OBD-II. Mieszanie epok boli w elektronice.',
    graphic: 'osczasu',
    sections: [
      {
        heading: 'Co zmienia się na każdej granicy',
        body: [
          '1988–1994: silniki TBI (LB4/L03/L05/L19), wczesna, kanciasta deska, OBD-I. 1995: nowa, zaokrąglona deska z poduszką kierowcy, ale nadal TBI; do tego samodzielny rok skrzyni 4L60-E (pierwsze PWM) i NV4500 (nowa wieżyczka, inne przełożenia) oraz — wg forum — własne wiązki kabiny i HVAC, więc części 1995 zweryfikuj szczególnie dokładnie. 1996–2000: Vortec CSFI (L35/L30/L31/L29), OBD-II, inny PCM i wiązki; od 1997 poduszka pasażera zmienia deskę (do zweryfikowania po VIN).',
          'Pułapka końca produkcji: pickup Silverado/Sierra 1999+ to platforma GMT800 i jego blachy/podwozie nie pasują do GMT400, natomiast SUV Tahoe/Yukon/Suburban 1999–2000 to nadal GMT400. Lekkie C/K „Classic” 1999–2000 istniały równolegle — baza reguł oznacza je jako warunkowe i każe weryfikować VIN poz. 10 oraz SPID.',
        ],
        bullets: [
          'Blacha zewnętrzna: często przez epoki; atrapa i lampy: okresy 1988–93 vs 1994+.',
          'Wnętrze: granica 1994/1995 jest twarda dla deski, zegarów i boczków.',
          'Silnik/elektronika: granica 1995/1996 jest twarda dla wtrysku, PCM i wiązek.',
        ],
      },
    ],
    links: [L.modele, L.silniki, L.vin, L.czyPasuje],
    answers: [
      { label: 'Silnik przez granicę 95/96', next: 'T1' },
      { label: 'Wnętrze przez granicę 94/95', next: 'T9' },
      { label: 'SUV vs pickup, Classic, Escalade', next: 'I2' },
      { label: 'Macierz werdyktów w pigułce', next: 'I3' },
    ],
    sources: [PACZKA5, F_MANUAL, 'Zestawienia OBS: wnętrze 1988–94 vs 1995+, Vortec/OBD-II od 1996'],
  },
  T1: {
    id: 'T1', kind: 'check',
    title: 'Silniki i osprzęt: TBI ↔ Vortec, V6 ↔ V8',
    short: 'Blok bywa wspólny, głowice/kolektor/wtrysk/PCM nie. Komplet dawcy albo ten sam RPO.',
    graphic: 'tbiVortec',
    sections: [
      {
        heading: 'Werdykty dla silników',
        body: [
          'PASUJE: ten sam RPO silnika i ta sama epoka (np. L05 do L05, L31 do L31) z osprzętem biorcy. PASUJE Z PRZERÓBKĄ: long-block Vortec 1996–2000 pod TBI 1988–1995 — forum opisuje to jako projekt z kolektorem TBI na głowice Vortec, zewnętrznym EGR i strojeniem; głowice Vortec mają inny rozstaw śrub kolektora i kanały, więc kolektor TBI wprost nie siada. Odwrotnie, silnik TBI w aucie Vortec wymaga całego sterowania TBI. NIE PASUJE (jako „plug and play”): sam silnik Vortec z wiązką/PCM TBI albo odwrotnie; V6 4.3 w miejsce V8 bez ECM/wiązki pod V8, skrzynię i przełożenie.',
          'Osprzęt: alternator, rozrusznik, pompa wody, sprężarka klimy i wsporniki dobieraj po RPO i roczniku — katalogi listują je per kod silnika. Czujniki Vortec (CKP/CMP, MAF) nie występują w TBI; rozdzielacz i zapłon też są inne. Diesel 6.2/6.5 to osobny świat: mocowania, chłodzenie, paliwo i skrzynie ciężkie.',
        ],
        bullets: [
          'Kryterium: RPO silnika z SPID dawcy = RPO biorcy, albo komplet: silnik + wiązka + PCM + paliwo.',
          'Ciśnienie paliwa: TBI niskie, CSFI wysokie — pompa i regulator muszą iść za silnikiem.',
          'Swap LS/Gen III to osobny projekt, nie zamienność GMT400.',
        ],
      },
    ],
    links: [L.silniki, L.l05, L.l31, L.gPaliwo, L.gZaplon],
    answers: [
      { label: 'Ten sam RPO — checklista zakupu', next: 'R1' },
      { label: 'Inna epoka — komplet dawcy', next: 'R2' },
      { label: 'Nie znam RPO dawcy', next: 'C2' },
    ],
    sources: [F_SILNIK, `${CAT92}, tabela silników VIN poz. 8 (LB4/L03/L05/L19/L35)`, PACZKA5],
  },
  T2: {
    id: 'T2', kind: 'check',
    title: 'Skrzynie automatyczne: 700R4 / 4L60-E / 4L80-E',
    short: '1993–94, 1995 i 1996+ to trzy różne 4L60-E. 4L80-E nie zastępuje 4L60-E wprost.',
    graphic: 'skrzynie',
    sections: [
      {
        heading: 'Epoki 4L60-E wg forum i paczki 5',
        body: [
          '1988–1992 to hydrauliczna 700R4/4L60 (linka TV, bez sterowania elektronicznego). 4L60-E: 1993–94 bez PWM, złącze 11 pinów, zamienne między sobą; 1995 samodzielny — pierwsze PWM TCC i 3-2, dodatkowy solenoid i przewód, złącze 12 pinów, czujnik pozycji na skrzyni; 1996–97 3-2 wraca do on/off (solenoid 20–31 Ω zamiast 10–15 Ω), TCC nadal PWM; 1997 dzielony dzwon dodaje przewód masy (13 pinów) i hartowaną muszlę słoneczną; 1998 jak 1997 2-częściowa. Skrzynia 1999+ spod Gen III ma inny wał wejściowy i konwerter (298 vs 300 mm) — do GMT400 nie pasuje wprost.',
          'Mieszanie epok bez przeróbki kończy się trybem awaryjnym albo spaleniem sprzęgieł TCC/3-4: PCM 1994 nie zna PWM, a skrzynia 1996 w aucie 1995 pali pakiet 3-2. Konwersja 1995↔1996 wymaga razem: korpusu zaworów, płyty separacyjnej i solenoidu 3-2 właściwego rocznika. 4L80-E (MT1, ciężkie 2500/3500 i diesel) jest większa, ma inny sterownik, wał, mocowanie i wyjście 32 wypusty — swap to projekt, nie zamienność. 2WD vs 4WD: ta sama skrzynia różni się ogonem/adapterem i wałem wyjściowym, więc „ta sama 4L60-E” z napędu przeciwnego nie pasuje jako zespół.',
        ],
        bullets: [
          'Kryterium: rocznik skrzyni z tabliczki/odlewu + liczba pinów złącza + dzwon 1/2-częściowy.',
          'Konwerter dobieraj do epoki i silnika; nie mieszaj 298/300 mm.',
          'Po swapie: kody P07xx/P1870 i dane TCC skanerem (węzeł C6).',
        ],
      },
    ],
    links: [L.gSkrzynia, L.k4l60, L.k4l80, L.skrzynie, L.kody],
    answers: [
      { label: 'Ta sama epoka — kupuj', next: 'R1' },
      { label: '1995 ↔ 1996 z przeróbką', next: 'R2' },
      { label: 'Gen III / 4L80-E zamiast 4L60-E', next: 'R3' },
    ],
    sources: [F_4L60, F_4L60B, PACZKA5],
  },
  T3: {
    id: 'T3', kind: 'check',
    title: 'Skrzynie manualne: HM290 / NV3500 / NV4500 / SM465',
    short: 'Lekka piątka i ciężka piątka to różne skrzynie; 1995 i wysprzęglik dzielą roczniki.',
    graphic: 'skrzynie',
    sections: [
      {
        heading: 'Werdykty dla manuali',
        body: [
          'Lekkie 1500/2500 LD: HM290 (1988–90), 5LM60 (1991–92, RPO MG5) i NV3500 (od 1993) wyglądają podobnie, ale forum ostrzega, że iteracje różnią się ogonem, wiązką i mocowaniem — swap między nimi bywa możliwy z wałem dawcy, pigtailami i sprzęgłem, lecz nie zawsze „wprost”. Wysprzęglik: do 1995 zewnętrzny, od 1996 wewnętrzny (trzeba zdjąć skrzynię), więc komplet hydrauliki musi iść za rocznikiem.',
          'Ciężkie: SM465 4-biegowa (do 1991) i NV4500 5-biegowa (od 1992, RPO MT8). NV4500 1992–94 ma niższe przełożenia, wieżyczkę „bottleneck” i wysprzęglik zewnętrzny; 1995 to rok samodzielny (nowa wieżyczka/pokrywa, inne przełożenia i rozstaw śrub dzwonu); od 1996 wysprzęglik wewnętrzny. Wieżyczki 1992–94 i 1995+ nie są zamienne. NV3500 za mocnym V8 forum ocenia jako słabą (ok. 300–320 lb-ft) wobec NV4500 (ok. 450 lb-ft) — to opinia, nie norma GM. Wyjście manuali to 32 wypusty, więc wał/jarzemko po automacie 4L60-E (27) nie pasuje.',
        ],
        bullets: [
          'Kryterium: model skrzyni + rocznik + wysprzęglik zewn./wewn. + 2WD/4WD.',
          'Automat → manual: pedały, hydraulika, wiązka, PCM/kalibracja i wał — komplet dawcy.',
          'RPO MG5/MT8 ze SPID rozstrzyga, co auto miało fabrycznie.',
        ],
      },
    ],
    links: [L.nv3500, L.nv4500, L.skrzynie, L.rpo],
    answers: [
      { label: 'Ten sam model i rocznik', next: 'R1' },
      { label: 'Swap z kompletem dawcy', next: 'R2' },
      { label: 'Nie znam modelu skrzyni', next: 'C4' },
    ],
    sources: [F_MANUAL, 'Forum gmt400.com: 1991 1500 5-biegowa, zamienność — https://www.gmt400.com/threads/1991-chevy-1500-350-5-speed.45101/', PACZKA5],
  },
  T4: {
    id: 'T4', kind: 'check',
    title: 'Skrzynie rozdzielcze: NP241 / NP243 / NVG 246',
    short: 'Wypusty wejścia 27 vs 32 i sterowanie: dźwignia, przyciski albo AUTO NP8.',
    graphic: 'skrzynie',
    sections: [
      {
        heading: 'Werdykty dla reduktorów',
        body: [
          'NP241 (NP2, dźwignia ręczna), NP243 (NP1, przyciski bez AUTO) i NVG 246 (NP8, AUTO 4WD, od końca produkcji — baza podaje 1998+). PASUJE: ten sam model, ta sama liczba wypustów wejścia i to samo sterowanie. Za 4L60-E wejście ma 27 wypustów; reduktor spod 4L80-E/manuala ma 32 i do 4L60-E NIE PASUJE bez przebudowy wejścia.',
          'PASUJE Z PRZERÓBKĄ: zamiana NP246 na NP241/243 albo odwrotnie — trzeba przełącznika/dźwigni, wiązki, modułu TCCM i zapinania przedniego mostu jako kompletu. Płyn też jest częścią zamienności: 246 tylko Automatic Transfer Case Fluid 12378396, 241/243 Dexron III (manual 1999 tom 1). Dokładne zakresy lat NP241/NP243 baza oznacza jako lukę — tabliczka znamionowa reduktora rozstrzyga, nie rok auta w ogłoszeniu.',
        ],
        bullets: [
          'Kryterium: model z tabliczki + wypusty + RPO NP2/NP1/NP8 ze SPID.',
          'Wał przedni/tylny i jarzemka dobieraj do reduktora i rozstawu osi.',
          'Siłownik przedniego mostu i jego wiązka muszą zgadzać się z epoką.',
        ],
      },
    ],
    partIds: ['plyn-autotrak'],
    links: [L.gNaped, L.rpo, L.pojemnosci],
    answers: [
      { label: 'Ten sam model i wypusty', next: 'R1' },
      { label: 'Inne sterowanie — komplet', next: 'R2' },
      { label: '32 wypusty do 4L60-E', next: 'R3' },
    ],
    sources: [PACZKA5, `${GM99}, s. 4-213, 4-234, 4-270 (płyny 241/243/246)`],
  },
  T5: {
    id: 'T5', kind: 'check',
    title: 'Mosty i osie: 10-bolt / 14-bolt, IFS przód',
    short: 'Przełożenie, szerokość, hamulce i wypusty półosi muszą zgadzać się razem.',
    sections: [
      {
        heading: 'Werdykty dla osi tylnej i przedniej',
        body: [
          'Tylna 8.5" 10-bolt (typowa C/K1500) jest warunkowo zamienna w obrębie 1500, ale mosty różnią się przełożeniem, szerokością (2WD vs 4WD), hamulcami i wypustami półosi — nie myl z samochodową 8.5". Oś 9.5" 14-bolt semi-float (1500 HD / 2500 LD) wchodzi do C/K1500 2WD jako wymiana mechaniczna z przejściówką przegubu wału (conversion U-joint), lecz zmienia rozstaw śrub i hamulce. Oś 10.5" 14-bolt full-float (2500 HD/3500, Suburban 2500) to inna nośność, piasta i łożyskowanie — 9.5" jej nie zastępuje.',
          'Przód 4WD to IFS 8.25" (1500) / 9.25" (ciężkie) — baza oznacza tabelę rocznikową osi przednich jako lukę, więc werdykt bez numeru obudowy i przełożenia to ZWERYFIKUJ NUMER. Przełożenie przodu i tyłu w 4WD musi być identyczne; kod przełożenia czytaj ze SPID (np. GU6/G80 to przykłady do potwierdzenia w dekoderze RPO), a nie z opisu sprzedawcy.',
        ],
        bullets: [
          'Kryterium: typ osi + przełożenie + szerokość + rozstaw śrub + hamulce.',
          'Blokada G80 i przełożenie to opcje, nie cecha modelu.',
          'Wał napędowy: długość zależy od skrzyni, reduktora i rozstawu osi.',
        ],
      },
    ],
    links: [L.rpo, L.gNaped, L.modele],
    answers: [
      { label: 'Ta sama oś i przełożenie', next: 'R1' },
      { label: '14-bolt do 1500 z przeróbką', next: 'R2' },
      { label: 'Brak danych osi przedniej', next: 'R4' },
    ],
    sources: [PACZKA5],
  },
  T6: {
    id: 'T6', kind: 'check',
    title: 'Hamulce i piasty: kody JB/JD, 2WD vs 4WD',
    short: 'Pompa, zaciski i tarcze dobiera kod hamulców ze SPID, nie pojemność silnika.',
    sections: [
      {
        heading: 'Werdykty dla hamulców',
        body: [
          'Forum (K1500 1998) porządkuje: JB5 i JB6 mają tę samą pompę step-bore quick-take-up, JB7 inną pompę, a JD7 to hydroboost 8400 lb. Upgrade na zaciski/pompę 2500 i hydroboost wymaga też pedału albo jego przeróbki pod inny skok. To opinia forum — przed zakupem potwierdź kod JB/JD ze SPID obu aut i numer pompy.',
          'Piasty: przód 2WD to tarcza z łożyskami na czopie, przód 4WD to zespół piasty/łożyska z półosią i czujnikiem ABS — nie są zamienne. Rozstaw śrub (5/6/8) idzie za piastą i osią, więc tarcza/bęben z innego rozstawu nie pasuje mimo tej samej średnicy. ABS: wczesne RWAL tylko tył vs późniejszy 4WAL — moduł, czujniki i wiązka muszą być z tej samej epoki (szczegóły w przewodniku hamulców).',
        ],
        bullets: [
          'Kryterium: kod JB/JD + napęd + rozstaw śrub + ABS RWAL/4WAL.',
          'Przewody i węże: długość zależy od napędu, lifta i rocznika.',
          'Po swapie hamulców: odpowietrzanie z procedurą ABS, nie „na pedał”.',
        ],
      },
    ],
    links: [L.gHamulce, L.rpo, L.momenty],
    answers: [
      { label: 'Ten sam kod JB/JD', next: 'R1' },
      { label: 'Upgrade 2500/hydroboost', next: 'R2' },
      { label: 'Inny rozstaw / piasta 2WD↔4WD', next: 'R3' },
    ],
    sources: [F_HAMULCE, PACZKA5, 'Przewodnik hamulców i ABS gmt400.pl (ABS 4WAL, układy JB/JD)'],
  },
  T7: {
    id: 'T7', kind: 'check',
    title: 'Zawieszenie: sprężyny 2WD vs drążki 4WD',
    short: 'Przód C i K to dwie konstrukcje. Wahacze, zwrotnice i sprężyny nie przechodzą.',
    sections: [
      {
        heading: 'Werdykty dla zawieszenia',
        body: [
          'C (2WD) ma z przodu sprężyny śrubowe na dolnym wahaczu, K (4WD) drążki skrętne podpięte do dolnego wahacza i IFS z przednim mostem. Wahacze dolne 2WD (tłoczone, gniazdo sprężyny) i 4WD (często kute, mocowanie drążka) są całkowicie różne i NIE PASUJĄ zamiennie; lewy/prawy to lustra. Zwrotnice, sworznie i drążki kierownicze dobieraj per napęd i serię (1500 vs 2500/3500), bo średnice sworzni rosną z nośnością.',
          'Tył to resory piórowe we wszystkich, ale pakiet resora, długość i mocowania zależą od serii, nadwozia (pickup vs SUV) i opcji obciążenia — resor z 3500 w 1500 podniesie auto i zmieni geometrię wału. Amortyzatory: długość i mocowania per napęd/lift. Drążki skrętne dobiera się do masy przodu (silnik diesel/big-block vs small-block) — kod drążka zweryfikuj po RPO, zakresy lat do zweryfikowania.',
        ],
        bullets: [
          'Kryterium: C/K + seria + strona L/R + opcja obciążenia ze SPID.',
          'Lift/drop zmienia wahacze, zwrotnice i wały — to projekt, nie zamienność.',
          'Po wymianie wahaczy/sworzni: geometria kół obowiązkowa.',
        ],
      },
    ],
    links: [L.modele, L.rpo, L.momenty],
    answers: [
      { label: 'Ten sam napęd i seria', next: 'R1' },
      { label: 'Resor cięższej serii — świadomie', next: 'R2' },
      { label: 'Wahacz 2WD do 4WD', next: 'R3' },
    ],
    sources: ['Forum gmt400.com: historia GMT400 (2WD sprężyny, 4WD IFS/drążki) — https://www.gmt400.com/threads/gmt400-history.766/', PACZKA5],
  },
  T8: {
    id: 'T8', kind: 'check',
    title: 'Nadwozie i blachy: przód, drzwi, skrzynia ładunkowa',
    short: 'Zewnątrz najłatwiej: maska/drzwi/błotniki przez epoki, atrapa i tył SUV już nie.',
    sections: [
      {
        heading: 'Werdykty dla blacharki',
        body: [
          'Baza reguł (opinia forum): maska, błotniki i drzwi przednie są zamienne w obrębie standardowego GMT400 przy zgodnym okresie przodu; cały przedni klips (maska, błotniki, pas, atrapa, lampy) przechodzi między rocznikami. Atrapa dzieli się twardo: 1988–93 vs 1994–98 nie pasują zamiennie. Maska Escalade/Denali 1999–2000 jest unikalna i do standardowego przodu NIE PASUJE; tak samo ich błotniki/atrapa. Sprzedawca podaje maskę standardową GM 15646490 na 1988–2000 — do zweryfikowania po VIN.',
          'Drzwi przednie z innej epoki siadają jako blacha, ale boczki, podnośniki i przełączniki trzeba przełożyć z biorcy, a wczesne drzwi nie mają wytłoczenia pod panel 1995+ (przeróbka). Tył: drzwi tylne Tahoe/Yukon nie pasują do Suburbana i odwrotnie; barn doors vs klapa tailgate to inna karoseria. Skrzynia ładunkowa: długość, fleetside/stepside i dually nie są zamienne. Kabina extended z trzecimi drzwiami (od 1996 jako opcja — do zweryfikowania) różni się konstrukcyjnie od 2-drzwiowej.',
        ],
        bullets: [
          'Kryterium: okres przodu + model nadwozia + wyposażenie drzwi.',
          'Szyby i uszczelki: kształt kabiny/SUV rozstrzyga, zweryfikuj numer.',
          'Zderzaki baza oznacza jako lukę — mierz mocowania, nie kupuj „na oko”.',
        ],
      },
    ],
    partIds: ['maska-15646490'],
    links: [L.modele, L.czyPasuje],
    answers: [
      { label: 'Ten sam okres i nadwozie', next: 'R1' },
      { label: 'Drzwi z innej epoki + osprzęt', next: 'R2' },
      { label: 'Escalade/Denali lub GMT800', next: 'R3' },
    ],
    sources: [PACZKA5],
  },
  T9: {
    id: 'T9', kind: 'check',
    title: 'Wnętrze i deska: granica 1994/1995',
    short: 'Deska, zegary i boczki 88–94 vs 95+ nie zamienne wprost. Kolor czytaj z RPO.',
    graphic: 'identyfikacja',
    sections: [
      {
        heading: 'Werdykty dla wnętrza',
        body: [
          '1988–94: kanciasta deska, osobne radio/HVAC, cieńsze boczki. 1995+: zaokrąglona deska, poduszka kierowcy, inne zegary, boczki i listwy; od 1997 poduszka pasażera (do zweryfikowania) zmienia deskę i wiązkę SRS. Wątek o wymianie deski 1995+ pokazuje, że nawet w obrębie 95+ roczniki z poduszką pasażera różnią się detalami. Deska/boczki przez granicę 94/95 to projekt z wiązką kabiny, kolumną i HVAC, nie wymiana.',
          'Fotele: w obrębie epoki zwykle siadają na fabrycznych punktach; konwersja ławka ↔ kubełki/70-30 może wymagać otworów/wsporników (opinia forum). Kolor i materiał wnętrza koduje RPO na SPID — „beżowy” z ogłoszenia to za mało, bo odcienie zmieniały się z rocznikami (zakresy do zweryfikowania). Panele SUV vs pickup: tył kabiny, podsufitka i boczki tylne są inne.',
        ],
        bullets: [
          'Kryterium: epoka wnętrza + poduszki + kod koloru RPO + nadwozie.',
          'Zegary: diesel/benzyna, obrotomierz i wiązka muszą zgadzać się z silnikiem.',
          'SRS: nie mieszaj poduszek/modułów między epokami bez schematu.',
        ],
      },
    ],
    links: [L.rpo, L.schematy, L.modele],
    answers: [
      { label: 'Ta sama epoka wnętrza', next: 'R1' },
      { label: 'Całe wnętrze dawcy z wiązką', next: 'R2' },
      { label: 'Deska 95+ do 88–94 „wprost”', next: 'R3' },
    ],
    sources: [F_DESKA, PACZKA5, 'Zestawienia OBS: wnętrze 1988–94 vs 1995–99'],
  },
  T10: {
    id: 'T10', kind: 'check',
    title: 'Elektryka, wiązki i PCM/ECM',
    short: 'PCM 96–97 i 98–00 to różne pinouty; wiązka idzie za silnikiem, skrzynią i deską.',
    sections: [
      {
        heading: 'Werdykty dla elektroniki',
        body: [
          'TBI (OBD-I, ECM z PROM) i Vortec (OBD-II, PCM) nie dzielą wiązki ani sterownika. W obrębie Vortec opinie użytkowników dzielą PCM na 1996–97 i 1998–2000: w obrębie grupy swap bywa plug-and-play (z relearn Passlock od 1998), między grupami pinouty, EGR/EVAP i wskaźnik paliwa różnią się na tyle, że bez repinowania nie działa. Traktuj to jako opinię forum do zweryfikowania numerem PCM i schematem rocznika.',
          'Wiązka silnika zależy od: silnika, skrzyni (automat/manual, epoka 4L60-E), napędu, klimy i rocznika deski. Wiązka kabiny 1995 bywa jednoroczna (forum przy swapie manuala radzi brać wiązkę deski z rocznika biorcy). Moduły TCCM, ABS i SRS dobieraj po RPO/VIN; TCCM NP8 używa VIN do kalibracji przełożenia i opon.',
        ],
        bullets: [
          'Kryterium: numer PCM + rocznik + silnik/skrzynia + Passlock.',
          'Złącza licz pinami i kolorami, nie kształtem wtyczki „na oko”.',
          'Po swapie PCM: relearn, kody, VIN w module i jazda próbna (C6).',
        ],
      },
    ],
    links: [L.schematy, L.kody, L.gZaplon, L.diagnoza],
    answers: [
      { label: 'Ta sama grupa PCM', next: 'R1' },
      { label: 'Repin / komplet wiązki dawcy', next: 'R2' },
      { label: 'PCM Vortec do TBI', next: 'R3' },
    ],
    sources: ['Opinie użytkowników GMT400: PCM 96–97 vs 98–00, Passlock (forum/grupy, do zweryfikowania schematem)', PACZKA5],
  },
  T11: {
    id: 'T11', kind: 'check',
    title: 'Koła: rozstaw 5 / 6 / 8 śrub',
    short: 'Policz szpilki: 5×127, 6×139,7 i 8×165,1 nie przechodzą między sobą.',
    sections: [
      {
        heading: 'Werdykty dla kół',
        body: [
          'GMT400 ma trzy rozstawy: lekki C1500 2WD 5×127 (5×5"), K1500 4WD i lekki 2500 6×139,7 (6×5.5"), ciężki 2500 (C6P) i 3500 8×165,1 (8×6.5"). Gwint: 5/6-śrub M14×1,5, 8-śrub 9/16-18; otwór centrujący ok. 78,1 mm dla 5/6 i ok. 116,7 mm dla 8 (dane sprzedawcy felg — zmierz na aucie). Dwa C1500 z tego samego roku mogą mieć 5 albo 6 szpilek zależnie od GVWR, więc rozstrzyga liczenie szpilek na piaście, nie emblemat.',
          'W obrębie rozstawu sprawdź jeszcze: szerokość/ET, średnicę (15" vs 16" fabrycznie), nośność opony do GVWR i obwód koła — w 4WD wszystkie cztery obwody muszą być równe, inaczej reduktor NP8 zgłosi poślizg (C0376 przy różnicy sygnałów wałów ponad 20%). Adaptery zmieniające rozstaw to przeróbka z konsekwencjami dla łożysk i geometrii, nie zamienność.',
        ],
        bullets: [
          'Kryterium: rozstaw + otwór centrujący + gwint + ET/nośność.',
          'Koło zapasowe musi mieć ten sam rozstaw co piasty.',
          'Moment kół i nakrętki dobieraj do gwintu, nie do felgi z ogłoszenia.',
        ],
      },
    ],
    toolNames: ['Miarka do rozstawu śrub kół', 'Suwmiarka cyfrowa'],
    links: [L.modele, L.gNaped, L.momenty],
    answers: [
      { label: 'Ten sam rozstaw i ET', next: 'R1' },
      { label: 'Inny rozstaw — adapter świadomie', next: 'R2' },
      { label: '5 śrub do 6/8 „na siłę”', next: 'R3' },
    ],
    sources: ['Przewodnik felg OBS 1988–98 (sprzedawca, do zweryfikowania pomiarem)', `${GM99}, s. 4-326–4-327 (C0376)`],
  },
  T12: {
    id: 'T12', kind: 'check',
    title: 'Macierz: 2WD↔4WD, 1500↔2500/3500, SUV↔pickup',
    short: 'Napęd i seria zmieniają podwozie; SUV dzieli przód z pickupem, tył już nie.',
    sections: [
      {
        heading: 'Trzy osie niezgodności',
        body: [
          '2WD ↔ 4WD: inne zawieszenie przodu, piasty, hamulce, skrzynia (ogon/adapter), wały, rama (dodatkowa poprzeczka) i rozstaw kół w 1500. Blacha i wnętrze przechodzą, podwozie nie. 1500 ↔ 2500/3500: nośność zmienia osie, hamulce JB/JD, resory, skrzynie (4L60-E vs 4L80-E, NV3500 vs NV4500) i koła; lekki 2500 (6 śrub) jest bliżej 1500, ciężki 2500/3500 (8 śrub) to osobna liga.',
          'SUV ↔ pickup: przód (maska, błotniki, drzwi przednie, deska) wspólny w tej samej epoce; tył karoserii, drzwi tylne, podsufitka, zbiornik paliwa i wały inne. Suburban 2500 dzieli oś 10.5" z pickupem 2500/3500, Tahoe/Yukon są bliżej K1500. Chevrolet ↔ GMC: mechanika ta sama, różnice to atrapa, emblematy i listwy.',
        ],
        bullets: [
          'Kryterium: najpierw napęd i seria, potem rocznik.',
          '„Z Tahoe do Silverado” bez rocznika/napędu to nie informacja.',
          'Część wspólna dla Chevy/GMC nadal wymaga zgodnej epoki i RPO.',
        ],
      },
    ],
    links: [L.modele, L.czyPasuje, L.rpo],
    answers: [
      { label: 'Ten sam napęd i seria', next: 'R1' },
      { label: 'Przód SUV→pickup tej epoki', next: 'R2' },
      { label: 'Podwozie 2WD→4WD / 1500→3500', next: 'R3' },
    ],
    sources: [PACZKA5, 'Forum gmt400.com: historia GMT400 — https://www.gmt400.com/threads/gmt400-history.766/'],
  },
  C1: {
    id: 'C1', kind: 'check',
    title: 'Odczyt VIN krok po kroku',
    short: 'Poz. 10 rocznik, 5 napęd, 6 seria, 7 nadwozie, 8 silnik. Dla dawcy i biorcy.',
    graphic: 'identyfikacja',
    sections: [
      {
        heading: 'Procedura',
        body: ['Spisz VIN z tabliczki pod szybą i porównaj z dokumentami; VIN z ogłoszenia dawcy poproś wprost. Katalogi GM 52C/53C podają tabele pozycji: 5 = linia/napęd (C 2WD, K 4WD), 6 = seria (1/2/3), 7 = nadwozie (m.in. 3 crew cab, 4 kabina 2-drzwiowa, 6 Suburban, 8 utility, 9 extended cab), 8 = silnik z latami przy kodzie, 10 = rocznik (J=1988 … P=1993 w katalogach, dalej R=1994, S=1995, T=1996, V=1997, W=1998, X=1999, Y=2000 wg dekodera VIN).'],
        steps: [
          'Poz. 10: ustal epokę (88–94 / 95 / 96–00) dawcy i biorcy.',
          'Poz. 5–6: napęd i seria — niezgodność tu kończy większość swapów podwozia.',
          'Poz. 8: silnik; porównaj RPO silnika, nie samą pojemność.',
          'Wynik zapisz parami: dawca (rok/napęd/seria/silnik) → biorca.',
        ],
      },
    ],
    links: [L.vin, L.modele],
    answers: [
      { label: 'Dane zgodne — dalej do części', next: 'C3' },
      { label: 'Brak VIN dawcy', next: 'C5' },
    ],
    sources: [`${CAT88}, tabele VIN poz. 5–10`, `${CAT92}, tabele VIN poz. 8, 10`, 'Dekoder VIN gmt400.pl (kody lat 1994–2000)'],
  },
  C2: {
    id: 'C2', kind: 'check',
    title: 'Odczyt SPID i kodów RPO',
    short: 'Silnik, skrzynia, reduktor, most, hamulce i kolor — wszystko na jednej naklejce.',
    graphic: 'identyfikacja',
    sections: [
      {
        heading: 'Procedura',
        body: ['Naklejka SPID (Service Parts Identification) w schowku zawiera VIN auta i siatkę kodów RPO. Sprawdź, czy VIN na SPID zgadza się z tabliczką — schowek mógł przyjechać z innego auta. Katalogi GM powołują RPO w wierszach części, więc kod z SPID to klucz do katalogu: np. skrzynia M30/MT1, reduktor NP2/NP1/NP8, hamulce JB/JD, silnik L05/L31.'],
        steps: [
          'Zdjęcie SPID dawcy i biorcy, czytelne, całe.',
          'Wypisz kody układu, którego dotyczy część (nie wszystkie).',
          'Zgodny kod = mocny argument PASUJE; inny kod = szukaj numeru OE.',
          'Brak naklejki: dekoduj VIN i mierz część fizycznie (C4).',
        ],
      },
    ],
    links: [L.rpo, L.vin, L.czyPasuje],
    answers: [
      { label: 'Kody zgodne', next: 'C3' },
      { label: 'Kody inne / brak SPID', next: 'R4' },
    ],
    sources: [`${CAT88}, General Information (RPO w opisach części)`, 'Dekoder RPO gmt400.pl'],
  },
  C3: {
    id: 'C3', kind: 'check',
    title: 'Porównanie numerów OE i supersesji',
    short: 'Wiersz katalogu: lata + seria + kod + numer. Biorca w zakresie = pasuje.',
    sections: [
      {
        heading: 'Procedura',
        body: ['Znajdź grupę części w katalogu (silnik 0., elektryka 2., paliwo 3., skrzynia/hamulce 4., oś tylna 5., oś przednia 6., rama/resory 7., blacha przodu 8., kabina 16.) i sprawdź, czy wiersz z numerem dawcy obejmuje rocznik, serię i kod biorcy. Przykład: w katalogu 1992–1993 kołek 3701679 i podkładka 14060682 mają jawne zakresy lat i kody silników. Jeśli numer biorcy jest inny, szukaj supersesji u producenta części — łańcuch supersesji musi być udokumentowany, nie „podobno”.'],
        steps: [
          'Numer OE dawcy i numer OE właściwy dla biorcy (katalog/dekoder części).',
          'Identyczne → PASUJE. Supersesja udokumentowana → PASUJE.',
          'Różne bez supersesji → pomiar fizyczny (C4) albo NIE PASUJE.',
          'Zamiennik aftermarket: zgodność po numerze OE, nie po tytule.',
        ],
      },
    ],
    partIds: ['pin-3701679', 'podkladka-14060682'],
    toolNames: ['Katalog części GM / książka interchange'],
    links: [L.czyPasuje, L.rpo],
    answers: [
      { label: 'Numer zgodny / supersesja', next: 'R1' },
      { label: 'Numer inny — pomiar', next: 'C4' },
    ],
    sources: [`${CAT92}, Introduction i wpisy PDF s. 59, 78`, `${CAT88}, Contents (grupy 0.–17.)`],
  },
  C4: {
    id: 'C4', kind: 'check',
    title: 'Pomiar i porównanie fizyczne części',
    short: 'Wypusty, piny, rozstaw, średnice i złącza. Zdjęcia z miarką zamiast zapewnień.',
    sections: [
      {
        heading: 'Co mierzyć, zanim zapłacisz',
        body: ['Gdy nie ma numeru albo ogłoszenie jest skąpe, rozstrzygają pomiary: liczba wypustów wałka (27/32), liczba pinów złącza skrzyni (11/12/13), rozstaw śrub koła i otwór centrujący, średnica i grubość tarczy, długość wału, rozstaw otworów mocowania, kształt złączy elektrycznych i rezystancja solenoidów (3-2: 10–15 Ω vs 20–31 Ω). Poproś sprzedawcę o zdjęcia z suwmiarką przy kluczowych wymiarach i zdjęcie tabliczki znamionowej zespołu.'],
        bullets: [
          'Porównuj z częścią biorcy zdjętą z auta, nie z pamięcią.',
          'Odlew obudowy wspólny ≠ zespół zamienny (skrzynie, reduktory).',
          'Jeden wymiar niezgodny = NIE PASUJE, chyba że świadomie przerabiasz.',
        ],
      },
    ],
    toolNames: ['Suwmiarka cyfrowa', 'Multimetr cyfrowy', 'Latarka inspekcyjna / endoskop'],
    links: [L.czyPasuje, L.momenty],
    answers: [
      { label: 'Wymiary zgodne', next: 'R1' },
      { label: 'Wymiar niezgodny', next: 'R3' },
      { label: 'Sprzedawca nie mierzy', next: 'C5' },
    ],
    sources: [F_4L60, PACZKA5],
  },
  C5: {
    id: 'C5', kind: 'check',
    title: 'Pytania do sprzedawcy i czerwone flagi',
    short: 'Rocznik, model, napęd, silnik, VIN/SPID, numer części, zdjęcia złączy.',
    sections: [
      {
        heading: 'Lista pytań przed zakupem',
        body: ['Ogłoszenie „część GMT400 88–98” bez dawcy to werdykt ZWERYFIKUJ NUMER. Zapytaj o: rocznik modelowy i model dawcy, napęd C/K, serię 1500/2500/3500, silnik RPO, zdjęcie SPID lub VIN, numer OE z części, zdjęcia złączy/mocowań z miarką oraz czy część pochodzi z auta jeżdżącego. Dla skrzyń i reduktorów: zdjęcie tabliczki i złącza; dla elektroniki: numer modułu.'],
        bullets: [
          'Czerwona flaga: „pasuje do wszystkich OBS”, brak zdjęć złączy, rok tylko z tytułu.',
          'Czerwona flaga: pickup 1999–2000 sprzedawany jako GMT400 bez VIN.',
          'Ustal zwrot przed wysyłką — koszt transportu skrzyni/mostu zjada okazję.',
        ],
      },
    ],
    links: [L.czyPasuje, L.vin, L.rpo],
    answers: [
      { label: 'Sprzedawca dał dane', next: 'C3' },
      { label: 'Brak danych — nie kupuj', next: 'R4' },
    ],
    sources: [PACZKA5, `${GM99}, wstęp CAUTION`],
  },
  C6: {
    id: 'C6', kind: 'check',
    title: 'Weryfikacja po montażu i adaptacje',
    short: 'Kody, dane skanera, relearn i jazda próbna. Swap kończy się testem, nie śrubami.',
    sections: [
      {
        heading: 'Po swapie sprawdź',
        body: ['Po wymianie skrzyni/PCM/reduktora: odczytaj kody bieżące i historyczne, dane TCC i prędkości wałów, temperaturę skrzyni; po PCM 1998+ wykonaj relearn Passlock, jeśli auto nie odpala. Po hamulcach: procedura odpowietrzania ABS i test pedału. Po zawieszeniu/mostach: geometria, przełożenie przód=tył w 4WD, obwody opon. Manual 1999 każe po naprawie ATC weryfikować jazdą z próbą AWD i kasować kody skanerem.'],
        bullets: [
          'Check Engine po swapie to informacja o niezgodności epok, nie „samo zgaśnie”.',
          'Tryb awaryjny skrzyni po swapie = najpierw epoka/pinout, potem mechanika.',
          'Zapisz, co przełożyłeś (numery, rocznik dawcy) — następny właściciel podziękuje.',
        ],
      },
    ],
    toolNames: ['Skaner diagnostyczny OBD-II / OBD-I'],
    links: [L.kody, L.diagnoza, L.gSkrzynia, L.gNaped],
    answers: [
      { label: 'Test czysty — gotowe', next: 'R1' },
      { label: 'Kody / tryb awaryjny', next: 'R2' },
    ],
    sources: [`${GM99}, s. 4-291–4-293 (test systemowy, kody, weryfikacja)`],
  },
  I1: {
    id: 'I1', kind: 'info',
    title: 'Oś czasu GMT400 1988–2000',
    short: 'Pickup od 1988, SUV na GMT400 od 1992, deska 1995, Vortec 1996, koniec SUV 2000.',
    graphic: 'osczasu',
    sections: [
      {
        heading: 'Kamienie milowe zamienności',
        body: ['1988: pickup C/K na GMT400 (TBI, 700R4, wczesna deska); Suburban/Blazer zostają na starej platformie do 1991. 1992: SUV przechodzi na GMT400, NV4500 zastępuje SM465, 6.5 diesel. 1993: 4L60-E i NV3500. 1994: nowy przód (atrapa/lampy). 1995: nowa deska, samodzielne skrzynie, Tahoe 4-drzwiowe (do zweryfikowania). 1996: Vortec i OBD-II. 1997: dzielony dzwon 4L60-E, poduszka pasażera (do zweryfikowania). 1998–2000: reduktor NP8 AUTO; pickup przechodzi na GMT800 (1999), SUV i ciężkie C/K kończą GMT400 w 2000.'],
        bullets: [
          'Część „z 1991 Suburbana” to nie GMT400, mimo tej samej nazwy modelu.',
          'Rocznik dawcy zawsze z VIN poz. 10, nie z daty produkcji części.',
        ],
      },
    ],
    links: [L.modele, L.silniki, L.skrzynie],
    answers: [
      { label: 'Granice epok w praktyce', next: 'A3' },
      { label: 'SUV vs pickup / Classic', next: 'I2' },
    ],
    sources: ['Forum gmt400.com: historia GMT400 — https://www.gmt400.com/threads/gmt400-history.766/', PACZKA5],
  },
  I2: {
    id: 'I2', kind: 'info',
    title: 'SUV, pickup, Classic, Escalade/Denali',
    short: 'Ta sama platforma, inne tyły nadwozia. Escalade/Denali ma własny przód.',
    sections: [
      {
        heading: 'Werdykty modelowe',
        body: ['Tahoe/Yukon/Suburban dzielą z pickupem przód, drzwi przednie, deskę i mechanikę tej samej epoki/serii. Nie dzielą: drzwi tylnych, klapy/barn doors, podsufitki, zbiornika i wałów. Escalade i Yukon Denali 1999–2000 mają unikalną maskę, atrapę i błotniki — do standardowego GMT400 nie pasują, choć mechanika jest wspólna. C/K „Classic” 1999–2000 baza oznacza jako warunkowe: zweryfikuj VIN i SPID, bo obok nich stał już GMT800.'],
        bullets: [
          'Blazer full-size/Tahoe 2-drzwiowe: tył i drzwi inne niż 4-drzwiowe SUV.',
          'Crew cab dzieli drzwi tylne z Suburbanem warunkowo (baza: opinia forum).',
        ],
      },
    ],
    links: [L.modele, L.vin, L.czyPasuje],
    answers: [
      { label: 'Macierz 2WD/seria/SUV', next: 'T12' },
      { label: 'Blachy i przód', next: 'T8' },
    ],
    sources: [PACZKA5],
  },
  I3: {
    id: 'I3', kind: 'info',
    title: 'Macierz werdyktów w pigułce',
    short: 'Blacha tak, wnętrze/elektronika tylko w epoce, podwozie tylko w napędzie i serii.',
    sections: [
      {
        heading: 'Podsumowanie',
        body: ['Najbezpieczniejsze przełożenia: blacha zewnętrzna w okresie przodu, mechanika tego samego RPO i epoki, koła tego samego rozstawu. Warunkowe: most 14-bolt do 1500, reduktor innego sterowania z kompletem, long-block Vortec pod TBI, drzwi innej epoki z osprzętem biorcy. Nie pasują: atrapa przez okres 93/94, deska przez 94/95, PCM/wiązka przez 95/96 i 97/98, skrzynia 1995 do innych lat wprost, reduktor 32 wypusty do 4L60-E, wahacze 2WD↔4WD, koła innego rozstawu, blachy GMT800 i Escalade/Denali do standardu.'],
        bullets: [
          'Wątpliwość zawsze rozstrzyga numer OE + RPO, nie podobieństwo zdjęcia.',
          'Zakresy oznaczone w przewodniku „do zweryfikowania” potwierdź katalogiem/VIN.',
        ],
      },
    ],
    links: [L.czyPasuje, L.vin, L.rpo],
    answers: [
      { label: 'Mam zgodny numer — kupuj', next: 'R1' },
      { label: 'Brak numeru — weryfikacja', next: 'R4' },
    ],
    sources: [PACZKA5, F_4L60],
  },
  R1: {
    id: 'R1', kind: 'solution',
    title: 'PASUJE — kupuj po numerze, sprawdź stan',
    short: 'Zgodny numer OE/RPO i epoka. Zostaje stan części, uszczelnienia i montaż.',
    sections: [
      {
        heading: 'Checklista przed zapłatą i montażem',
        body: ['Werdykt PASUJE znaczy: ten sam numer OE albo udokumentowana supersesja, zgodne RPO układu i ta sama epoka. Przed zapłatą sprawdź stan (luzy, wycieki, korozja mocowań), kompletność (wsporniki, złącza, śruby) i koszt transportu. Przy montażu wymień uszczelki/uszczelniacze i płyny właściwe dla zespołu — np. reduktor NP8 tylko płyn 12378396. Po montażu wykonaj weryfikację z węzła C6.'],
        bullets: [
          'Zdjęcie numeru części od sprzedawcy zachowaj do reklamacji.',
          'Momenty dokręcania z manuala rocznika biorcy, nie dawcy.',
        ],
      },
    ],
    partIds: ['plyn-autotrak'],
    links: [L.czyPasuje, L.momenty, L.pojemnosci],
    answers: [],
    sources: [`${GM99}, wstęp CAUTION`, PACZKA5],
  },
  R2: {
    id: 'R2', kind: 'solution',
    title: 'PASUJE Z PRZERÓBKĄ — bierz komplet dawcy',
    short: 'Mechanicznie tak, ale bez wiązki/modułu/mocowań dawcy projekt stanie w połowie.',
    sections: [
      {
        heading: 'Zasada kompletu',
        body: ['Przeróbka ma sens, gdy bierzesz z dawcy cały układ: silnik z wiązką i PCM, skrzynię z korpusem zaworów i płytą właściwej epoki, reduktor ze sterowaniem i TCCM, wnętrze z wiązką kabiny, hamulce z pompą i pedałem. Policz koszt kompletu, adaptacji (relearn, kalibracja, geometria) i czasu — czasem właściwy dawca tej samej epoki jest tańszy niż „okazja” z przeróbką. Zakres przeróbki zapisz przed zakupem, nie po.'],
        bullets: [
          'Brak jednego elementu kompletu (np. wiązki 1995) potrafi zablokować całość.',
          'Przeróbki hamulców i SRS wymagają schematu i procedury manuala.',
        ],
      },
    ],
    links: [L.diagnoza, L.schematy, L.kody],
    answers: [],
    sources: [F_MANUAL, F_4L60, PACZKA5],
  },
  R3: {
    id: 'R3', kind: 'solution',
    title: 'NIE PASUJE — szukaj innego dawcy',
    short: 'Inna platforma, rozstaw, wypusty, epoka sterowania albo geometria. Nie siłuj.',
    sections: [
      {
        heading: 'Dlaczego stop',
        body: ['Werdykt NIE PASUJE chroni przed najdroższym błędem: częścią, która „prawie siada”. Typowe twarde nie: blachy GMT800/Escalade do standardu, atrapa innego okresu, deska innej epoki wprost, PCM/wiązka innej epoki, skrzynia 1995/Gen III wprost, reduktor 32 wypusty do 4L60-E, wahacze 2WD↔4WD, koła innego rozstawu, drzwi tylne Tahoe↔Suburban. Szukaj dawcy tej samej epoki, napędu i serii — w GMT400 podaż jest duża, właściwy dawca istnieje.'],
        bullets: [
          'Adaptery i cięcie blachy to świadomy projekt, nie zamienność.',
          'Sprzedawca twierdzący inaczej niech pokaże numer OE i VIN dawcy.',
        ],
      },
    ],
    links: [L.czyPasuje, L.modele, L.vin],
    answers: [],
    sources: [PACZKA5, F_4L60],
  },
  R4: {
    id: 'R4', kind: 'solution',
    title: 'ZWERYFIKUJ NUMER — bez danych nie kupuj',
    short: 'Brak VIN/SPID/numeru OE dawcy albo luka w źródłach. Najpierw dane, potem pieniądze.',
    sections: [
      {
        heading: 'Co zebrać, żeby ruszyć dalej',
        body: ['Werdykt ZWERYFIKUJ NUMER dotyczy m.in.: zderzaków, kloszy lamp, zakresów lat NP241/NP243 i osi przednich IFS, wnętrza bez kodu koloru oraz każdej części bez danych dawcy — baza reguł oznacza te miejsca jako luki, a przewodnik ich nie zgaduje. Zbierz: VIN/SPID dawcy, numer OE z części, zdjęcia złączy i mocowań z miarką, a potem wróć do porównania katalogowego (C3) albo pomiaru (C4).'],
        bullets: [
          '„Do zweryfikowania” w treści znaczy: źródło w sesji tego nie potwierdziło.',
          'Katalog GM dla rocznika biorcy rozstrzyga więcej niż forum.',
        ],
      },
    ],
    toolNames: ['Katalog części GM / książka interchange', 'Suwmiarka cyfrowa'],
    links: [L.czyPasuje, L.vin, L.rpo],
    answers: [],
    sources: [PACZKA5, `${CAT92}, Introduction`],
  },
};
