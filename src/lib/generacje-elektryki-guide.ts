import type { GuideGraphic, GuideNode, GuidePart, GuideTool, GuideValue } from './guide-tree';

/**
 * Przewodnik: różnice generacyjne elektryki GMT400
 * 1988–1994 vs 1995 vs 1996–2000. Fakty z przewodników serwisu
 * (skaner, TBI, historia, konwersje, zamienność, schematy) oraz
 * manuali GM 1996/1997/1999. Manuala 1988–1995 nie ma w zbiorze —
 * fakty o tym okresie pochodzą z materiałów serwisu i są tak oznaczone.
 */

const R = 'przewodniki i schematy serwisu (materiały sesji, OM, forum)';
const M96 = 'manual GM 1996 C/K';
const M99 = 'manual GM 1999 tom 1–4';

export const GENERACJE_GRAPHICS: Record<string, GuideGraphic> = {
  porownanie: {
    id: 'porownanie',
    src: '/naped-illustrations/porownanie-241-243-246.svg',
    alt: 'Ilustracja techniczna porównania skrzynek rozdzielczych NVG 241 z dźwignią, NVG 243 z przyciskami i NVG 246 z trybem AUTO jako przykład zmian generacyjnych sterowania 4WD',
    plate: '241 · 243 · 246',
    view: 'Sterowanie 4WD',
    caption: 'Sterowanie 4WD pokazuje granice generacji: dźwignia NP241, przyciski NP243 od 1996 i AUTO NVG 246 od 1998 (schematy serwisu; manual 1999 tom 1, s. 4-270).',
    legend: ['NP241 — dźwignia podłogowa', 'NP243 — przyciski bez AUTO', 'NVG 246 — przyciski z AUTO'],
  },
};

export const GENERACJE_PARTS: GuidePart[] = [
  { id: 'skaner-obd2', name: 'Skaner OBD-II J1850 VPW', number: 'skaner OBD-II GM', fitment: '1996–2000; do 1995 potrzebny ALDL 8192 baud', search: 'OBD2 scanner GM J1850 VPW enhanced' },
  { id: 'kabel-aldl', name: 'Kabel ALDL 12-pin', number: 'kabel ALDL', fitment: '1988–1994 (12-pin); 1995 ma gniazdo 16-pin z danymi ALDL na pinie 9', search: 'ALDL 12 pin cable GM OBD1' },
];

export const GENERACJE_TOOLS: GuideTool[] = [
  { name: 'Multimetr', search: 'multimeter automotive', note: 'Pomiary mas, zasilania i ciągłości wiązek między generacjami.' },
];

export const GENERACJE_VALUES: GuideValue[] = [
  { label: '1988–1994 diagnostyka', value: 'ALDL 12-pin, kody błyskowe A–B', source: R },
  { label: '1995 diagnostyka', value: 'gniazdo 16-pin, dane ALDL 8192 baud na pinie 9', source: R },
  { label: '1996–2000 diagnostyka', value: 'OBD-II SAE J1850 VPW, pin 2, 10,4 kbit/s', source: R + '; ' + M96 },
  { label: 'Granica deski', value: 'nowa deska i HVAC 3 pokrętła od 1995', source: R },
  { label: 'Granica silnika', value: 'TBI do 1995, Vortec CSFI/SFI od 1996', source: R + '; ' + M96 },
  { label: 'Poduszka kierowcy / pasażera', value: 'od 1995 / od 1997 (SDM)', source: R + '; manuale 1996/1997' },
  { label: 'Passlock', value: '1998–2000, klucz bez chipa', source: R + '; ' + M99 },
  { label: 'AUTO 4WD (NP8)', value: 'od 1998, płyn GM 12378396', source: R + '; ' + M99 + ' s. 4-270' },
];

type N = Partial<GuideNode> & Pick<GuideNode, 'id' | 'kind' | 'title' | 'short' | 'sections' | 'answers' | 'sources'>;
const node = (n: N): GuideNode => n as GuideNode;

export const GENERACJE_START = 'E0';
export const GENERACJE_NODES: Record<string, GuideNode> = {
  E0: node({
    id: 'E0', kind: 'start', title: 'Trzy epoki elektryki GMT400',
    short: '1988–1994, przejściowy 1995 i 1996–2000: dwie twarde granice.',
    sections: [{ heading: 'Dwie granice, nie jedna', body: ['GMT400 ma dwie twarde granice elektryczne: 1994/1995 zmienia deskę, wnętrze i skrzynkę bezpieczników kabiny, a 1995/1996 zmienia silnik, sterownik i diagnostykę. Rocznik 1995 łączy nową deskę ze starym TBI i przejściowym złączem diagnostycznym — dlatego części „z 1995” wymagają najdokładniejszej weryfikacji. Pełna tabela porównawcza jest pod drzewkiem.'] }],
    answers: [
      { label: 'Diagnostyka i sterowniki: ALDL, 1995, OBD-II', next: 'A1' },
      { label: 'Deska, HVAC, bezpieczniki, poduszki', next: 'A2' },
      { label: 'Silnik i paliwo: TBI kontra Vortec', next: 'A3' },
      { label: 'Pułapki kupowania części z innego rocznika', next: 'A4' },
    ],
    sources: [R, M96, M99],
  }),
  A1: node({
    id: 'A1', kind: 'info', title: 'Diagnostyka: ALDL 12-pin, hybryda 1995, OBD-II VPW',
    short: 'Kody błyskowe, pin 9 w 1995, J1850 VPW pin 2 od 1996.',
    sections: [
      { heading: '1988–1994', body: ['Złącze ALDL 12-pin pod deską; kody błyskowe po zwarciu pinów A–B, kod 12 jest znacznikiem listy. Sterownik ECM z pamięcią PROM. Numerów ECM (np. 7747/7427) nie publikujemy — nie ma ich w zweryfikowanych źródłach serwisu ani w manualach zbioru.'] },
      { heading: '1995 — rok przejściowy', body: ['Gniazdo 16-pin jak OBD-II, ale dane ALDL 8192 baud na pinie 9; zwykły skaner OBD-II może nie nawiązać komunikacji. Silnik nadal TBI ze sterownikiem ECM/PROM mimo nowej deski.'] },
      { heading: '1996–2000', body: ['OBD-II w standardzie SAE J1850 VPW (GM Class 2), pin 2, 10,4 kbit/s — nie CAN. Sterownik to VCM („Black Box”) z czterema złączami C1–C4; nowy VCM wymaga programowania, procedury Passlock (od 1998) i CKP learn. W obrębie Black Box pinout różni się między 1996–1997 a 1998–2000 — weryfikuj numerem sterownika.'] },
    ],
    partIds: ['skaner-obd2', 'kabel-aldl'],
    links: [{ href: '/poradniki/skaner-diagnostyczny', label: 'Przewodnik skanera' }, { href: '/schematy', label: 'Schematy złączy' }],
    answers: [{ label: 'Deska i bezpieczniki', next: 'A2' }, { label: 'Pułapki zamienności', next: 'A4' }],
    sources: [R, M96, M99],
  }),
  A2: node({
    id: 'A2', kind: 'info', title: 'Deska, HVAC, bezpieczniki i poduszki',
    short: 'Kanciasta deska do 1994, zaokrąglona od 1995, pasażer od 1997.',
    sections: [
      { heading: 'Deska i HVAC', bullets: ['1988–1994: kanciasta deska, głośniki 4×6 cali w desce, brak poduszki powietrznej.', 'Od 1995: zaokrąglona deska, radio centralnie, panel HVAC z trzema pokrętłami, głośniki 6,5 cala w drzwiach, poduszka kierowcy.', 'Od 1997: inna prawa strona deski z poduszką pasażera i wyłącznikiem; moduł SDM zamiast DERM. Deska 1995–1996 nie zastąpi wersji 1997+.'] },
      { heading: 'Bezpieczniki', bullets: ['Kabina 1988–1994: skrzynka w desce, pięć rzędów, wyłączniki termiczne 30 A; 1994 bez numerów gniazd w instrukcji.', 'Od 1995: gniazda 1–24 plus wyłączniki A i B; ten sam numer bezpiecznika nie znaczy ten sam obwód co przed 1995.', 'Skrzynka pod maską (Underhood Fuse/Relay Center) jest opisana w źródłach dopiero od 1996 — dla 1994/1995 instrukcje jej nie opisują, co nie dowodzi jej braku.'] },
      { heading: 'Passlock i piloty', body: ['Passlock występuje w latach 1998–2000: czujnik w kolumnie, moduł EVO/Passlock, hasło do VCM magistralą Class 2, klucz bez chipa. Moduł EVO z 1997 różni się i nie ma Passlock.'] },
    ],
    links: [{ href: '/poradniki/konwersje-grille-deska', label: 'Konwersje grille i deski' }, { href: '/poradniki/passlock-rke-bcm', label: 'Passlock + RKE/BCM' }, { href: '/schematy', label: 'Rozpiski bezpieczników' }],
    answers: [{ label: 'Silnik TBI kontra Vortec', next: 'A3' }, { label: 'Pułapki zamienności', next: 'A4' }],
    sources: [R, M99],
  }),
  A3: node({
    id: 'A3', kind: 'info', title: 'Silnik i paliwo: granica 1995/1996',
    short: 'TBI 9–13 psi do 1995; CSFI 60–66 psi i SFI 7.4 od 1996.',
    graphic: 'porownanie',
    sections: [
      { heading: 'Zasilanie', bullets: ['1988–1995: wtrysk jednopunktowy TBI (4.3 LB4, 5.0 L03, 5.7 L05, 7.4 L19), ciśnienie paliwa 9–13 psi dla 4.3/5.0/5.7 wg materiałów serwisu.', '1996–2000: Vortec CSFI 4.3/5.0/5.7 (L35/L30/L31) z ciśnieniem 60–66 psi oraz 7.4 L29 w układzie SFI 56–62 psi. Pompa Vortec w układzie TBI to zalanie silnika — układy nie dzielą pompy, wiązki ani sterownika.'] },
      { heading: 'Zapłon', bullets: ['TBI: HEI-EST z modułem w rozdzielaczu i kątem bazowym ustawianym przy rozłączonym przewodzie Set Timing.', 'Vortec: Enhanced Ignition z czujnikami CKP/CMP i osobnym ICM; kąt nieregulowany, cam retard 0° ± 2° przy co najmniej 1000 obr./min.'] },
      { heading: 'Napęd 4WD', body: ['Dźwignia podłogowa NP241, przyciski NP243 od 1996 i AUTO NVG 246 (NP8) od 1998 z płynem GM 12378396 zamiast Dexron. Reduktory wymienia się tylko z kompletem sterowania i właściwym płynem.'] },
    ],
    links: [{ href: '/poradniki/tbi', label: 'Przewodnik TBI' }, { href: '/poradniki/paliwo-csfi', label: 'Paliwo CSFI' }, { href: '/poradniki/naped-4x4', label: 'Napęd 4x4 NVG 246' }],
    answers: [{ label: 'Pułapki zamienności', next: 'A4' }, { label: 'Diagnostyka', next: 'A1' }],
    sources: [R, M96, M99],
  }),
  A4: node({
    id: 'A4', kind: 'solution', title: 'Pułapki: co NIE pasuje między 1994, 1995 a 1996+',
    short: 'Deska, wiązki, skrzynia 1995, SIR, bezpieczniki, grille 1994.',
    sections: [
      { heading: 'Najdroższe pomyłki', bullets: [
        'Deska i wnętrze przez granicę 1994/1995: zegary, HVAC, kolumna i wiązka kabiny tylko z kompletem dawcy.',
        'Silnik przez granicę 1995/1996: TBI i Vortec nie dzielą wiązki, sterownika, pompy paliwa ani rozdzielacza; filtr paliwa GF481 (1995) kontra GF626 (1996–1999) wg materiałów serwisu.',
        'Skrzynia 4L60-E z 1995 jest rokiem samodzielnym (pierwsze PWM TCC, złącze 12-pin); skrzynia 1996 w aucie 1995 bez korpusu zaworów i płyty właściwego rocznika pali pakiet 3-2.',
        'Elementy SIR 1995–1996 kontra 1997+: inna deska, wiązka i moduł DERM/SDM — nie mieszać.',
        'Bezpieczniki: układ kabiny zmienia się w 1995; amperaż czytaj z bezpiecznika i pokrywy, nie z innego rocznika.',
        'Grille ma granicę 1993/1994, nie 1995: filler, wsporniki i lampy narożne muszą iść w komplecie.',
        'Licznik pokazuje przebieg dawcy — przebieg jest w liczniku, nie w sterowniku.',
        'Punkty masowe G101/G111 różnią się rocznikiem i silnikiem — nie kopiuj lokalizacji z innego auta.',
      ] },
      { heading: 'Zasada zakupu', body: ['Kupuj po VIN, kodach RPO ze SPID i numerze OE, a przy roczniku 1995 dodatkowo porównaj złącza fizycznie. Przewodnik zamienności prowadzi przez werdykt: pasuje, z przeróbką, nie pasuje, zweryfikuj numer.'] },
    ],
    links: [{ href: '/poradniki/zamiennosc', label: 'Zamienność części' }, { href: '/vin', label: 'Dekoder VIN' }, { href: '/narzedzia/rpo', label: 'Kody RPO' }],
    answers: [{ label: 'Wróć na start', next: 'E0' }],
    sources: [R],
  }),
};
