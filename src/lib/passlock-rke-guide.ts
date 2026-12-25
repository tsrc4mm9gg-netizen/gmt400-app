import type { GuideGraphic, GuideNode, GuidePart, GuideTool, GuideValue } from './guide-tree';

/**
 * Przewodnik Passlock + RKE/BCM GMT400 — drzewko decyzyjne: kontrolka
 * SECURITY, start-and-stall, relearn 3x10, kody P1626 i B29xx/B30xx,
 * cylinder stacyjki i czujnik w kolumnie, moduł EVO/Passlock (w GMT400
 * to NIE jest klasyczny BCM z GMT800), odbiornik RKE i programowanie
 * pilotów AU0.
 *
 * Świadomie BEZ obchodzenia zabezpieczenia: bez bypassu, bez wyłączania
 * immobilizera w kalibracji i bez instrukcji zastępowania czujnika.
 * Tylko legalny relearn, diagnostyka obwodu i wymiana sprawnych części.
 *
 * Treść własnymi słowami. Fakty: instrukcje GM przywołane ze stroną w
 * Poradach właściciela, kody z manuala GM 1999 przywołane w bazie kodów
 * tej strony, strona DIY kodowania pilota na tej stronie oraz wątki
 * forum gmt400.com otwarte w sesji budowy (opinie właścicieli oznaczone
 * jako opinie, niepewności wprost jako NIEPEWNOŚĆ). Bez wymyślonych
 * ASIN i cen: linki afiliacyjne do wyszukiwania Amazon po numerze lub
 * nazwie części (tag gmt400pl-20).
 */

export const PASSLOCK_GRAPHICS: Record<string, GuideGraphic> = {
  kolumna: {
    id: 'kolumna',
    src: '/passlock-rke-illustrations/kolumna-stacyjka.svg',
    alt: 'Ilustracja techniczna kolumny kierownicy GMT400: cylinder stacyjki z kluczykiem, obudowa czujnika Passlock, osłony kolumny i wiązka schodząca w dół kolumny',
    plate: 'KOLUMNA · STACYJKA',
    view: 'Cylinder i czujnik',
    caption: 'Klucz GMT400 z Passlock nie ma chipa: system obserwuje obrót cylindra stacyjki czujnikiem w kolumnie. Cylinder mechaniczny, obudowa z czujnikiem i elektryczna część stacyjki to trzy różne rzeczy — mylenie ich kosztuje niepotrzebne zakupy.',
    legend: ['Cylinder stacyjki z kluczykiem (bez chipa)', 'Obudowa z czujnikiem Passlock', 'Osłony kolumny kierownicy', 'Wiązka kolumny — sprawdź przetarcia'],
  },
  relearn: {
    id: 'relearn',
    src: '/passlock-rke-illustrations/relearn-3x10.svg',
    alt: 'Ilustracja techniczna procedury relearn: zegar z trzema cyklami po dziesięć minut, kluczyk w pozycji RUN i kontrolka SECURITY na zestawie wskaźników',
    plate: 'RELEARN 3 × 10',
    view: 'Trzy cykle nauki',
    caption: 'Relearn to trzy cykle po 10 minut z zapłonem w RUN i krótką przerwą OFF między cyklami. Akumulator ma wytrzymać ponad pół godziny bez ładowania alternatora — prostownik podłączony na czas procedury to rozsądek, nie wstyd.',
    legend: ['Cykl nauki: 10 minut w RUN', 'Przerwa OFF między cyklami', 'Kluczyk: próba START, potem RUN', 'Kontrolka SECURITY obserwowana co cykl'],
  },
  pilot: {
    id: 'pilot',
    src: '/passlock-rke-illustrations/pilot-rke.svg',
    alt: 'Ilustracja techniczna pilota centralnego zamka GMT400 z przyciskami LOCK i UNLOCK, baterii CR2032 oraz gniazda diagnostycznego DLC pod deską',
    plate: 'PILOT RKE · AU0',
    view: 'Programowanie pilotów',
    caption: 'Fabryczny pilot wymaga kodu RPO AU0 i zgodnego FCC ID. Programowanie odbywa się w trybie serwisowym przez gniazdo DLC, a wszystkie piloty programuje się w jednej sesji — inaczej poprzednie wypadają z pamięci.',
    legend: ['Pilot LOCK / UNLOCK (FCC ID na obudowie)', 'Bateria CR2032 i czyste styki', 'Gniazdo DLC pod deską', 'Zamki „przeskakują” = tryb programowania'],
  },
  moduly: {
    id: 'moduly',
    src: '/passlock-rke-illustrations/moduly-class2.svg',
    alt: 'Ilustracja techniczna modułów GMT400: moduł EVO/Passlock, sterownik VCM/PCM, odbiornik RKE i zestaw wskaźników połączone magistralą Class 2',
    plate: 'MODUŁY · CLASS 2',
    view: 'EVO/Passlock, VCM, RKE',
    caption: 'W GMT400 1998–2000 logikę Passlock trzyma moduł EVO/Passlock i rozmawia ze sterownikiem silnika VCM/PCM magistralą Class 2. Odbiornik pilota RKE to osobny element. Klasyczny BCM jak w GMT800 to inny układ — nie przenoś procedur między platformami.',
    legend: ['Moduł EVO/Passlock (logika zabezpieczenia)', 'Sterownik silnika VCM/PCM (odcina paliwo)', 'Odbiornik RKE (pilot AU0)', 'Zestaw wskaźników z kontrolką SECURITY'],
  },
};

export const PASSLOCK_PARTS: GuidePart[] = [
  {
    id: 'pilot-16245100', name: 'Pilot centralnego zamka RKE', number: 'GM 16245100-29',
    fitment: 'FCC ID AB01502T (spotykane też zapisy ABO1502T); katalogi otwartych w sesji wiążą ten pilot m.in. z Tahoe 1996–2000 i Suburban 1996–2000 — przed zakupem porównaj FCC ID, liczbę przycisków i kod RPO AU0 swojego auta',
    note: 'Tanie zamienniki o zgodnym FCC ID bywają kapryśne (opinie właścicieli na stronie DIY tej witryny) — kupuj z możliwością zwrotu.',
    search: '16245100-29 AB01502T keyless remote Tahoe Suburban',
  },
  {
    id: 'bateria-cr2032', name: 'Bateria pilota', number: 'CR2032',
    fitment: 'pilot RKE GMT400; po wymianie baterii wykonaj synchronizację LOCK+UNLOCK (węzeł T13), a nie pełne programowanie',
    note: 'Słaba bateria udaje awarię odbiornika: pilot działa tylko z bliska albo wcale.',
    search: 'CR2032 battery',
  },
  {
    id: 'cylinder-stacyjki', name: 'Cylinder stacyjki (mechaniczny, z kluczykami)', number: 'cylinder stacyjki GMT400',
    fitment: 'dobieraj pod rocznik, model i kolumnę (tilt / bez tilt); NIEPEWNOŚĆ: źródła sesji różnią się, czy sama wymiana cylindra wymaga relearn — decyduje to, czy wymieniasz też obudowę z czujnikiem (węzeł T7)',
    note: 'Bez konkretnego numeru: dopasowanie zależy od rocznika i kolumny, potwierdź u producenta części po VIN.',
    search: 'GMT400 ignition lock cylinder 1998 1999 Tahoe Suburban',
  },
  {
    id: 'obudowa-czujnik', name: 'Obudowa stacyjki z czujnikiem Passlock', number: 'obudowa + czujnik Passlock GMT400',
    fitment: 'auta z Passlock (kody B29xx/B30xx w bazie tej strony dotyczą 1998–2000); po wymianie czujnika wykonaj relearn 3 × 10 (węzeł T3)',
    note: 'Część coraz trudniej dostępna nowa — używana tylko z gwarancją rozruchu i możliwością zwrotu (opinie właścicieli forum).',
    search: 'GMT400 Passlock sensor ignition housing 1998 1999',
  },
  {
    id: 'modul-evo', name: 'Moduł EVO/Passlock (używany)', number: 'moduł EVO/Passlock GMT400',
    fitment: 'numer na obudowie musi zgadzać się z Twoim modułem i rocznikiem; forum: moduł z 1997 różni się od 1998 i nie ma funkcji Passlock — nie mieszaj roczników',
    note: 'Po wymianie modułu relearn 3 × 10. Używany moduł to loteria wieku — kupuj tylko z możliwością zwrotu.',
    search: 'GMT400 EVO Passlock module 1998 1999',
  },
  {
    id: 'odbiornik-rke', name: 'Odbiornik RKE (moduł keyless entry)', number: 'odbiornik RKE GMT400 AU0',
    fitment: 'tylko auta z RPO AU0; porównaj numer i FCC ID z modułem w aucie przed zakupem',
    note: 'Najpierw wyklucz baterię, FCC ID i procedurę programowania — odbiornik wymieniaj na końcu (węzeł T14).',
    search: 'GMT400 keyless entry receiver module AU0',
  },
  {
    id: 'bezpieczniki-zestaw', name: 'Zestaw bezpieczników samochodowych', number: 'bezpieczniki mini/standard zestaw',
    fitment: 'wartość zawsze taka sama jak wyjętego bezpiecznika; obwody SECURITY/RKE sprawdź w tabelach bezpieczników dla swojego rocznika',
    note: 'Mocniejszy bezpiecznik zamiast szukania zwarcia to droga do pożaru wiązki.',
    search: 'automotive fuse assortment mini standard',
  },
  {
    id: 'zarowka-deski', name: 'Żarówka kontrolki zestawu wskaźników', number: 'żarówka deski GMT400',
    fitment: 'dobieraj pod zestaw wskaźników swojego rocznika; brak żarówki SECURITY po przekładce LED to forumowa klasyka — bez kontrolki nie zobaczysz trybu relearn',
    note: 'Sprawdź, czy SECURITY w ogóle zapala się przy włączeniu zapłonu, zanim zaczniesz relearn.',
    search: 'GMT400 instrument cluster bulb',
  },
];

export const PASSLOCK_TOOLS: GuideTool[] = [
  { name: 'Skaner OBD-II z kodami nadwozia (BCM/VTD)', search: 'OBD2 scanner GM body codes BCM', note: 'Tani czytnik silnika nie zobaczy kodów B29xx/B30xx ani modułu EVO/Passlock — potrzebny skaner z obsługą modułów nadwozia GM.' },
  { name: 'Multimetr cyfrowy', search: 'digital multimeter automotive', note: 'Napięcie akumulatora, zasilania modułów i spadki napięcia na masach pod obciążeniem.' },
  { name: 'Prostownik / ładowarka akumulatora', search: 'car battery charger maintainer', note: 'Relearn trwa ponad 30 minut na samym akumulatorze — podtrzymanie napięcia chroni procedurę.' },
  { name: 'Próbnik napięcia 12 V', search: '12V test light automotive', note: 'Bezpieczniki i zasilania bez rozbierania wiązki.' },
  { name: 'Zworka z bezpiecznikiem do DLC', search: 'fused jumper wire automotive', note: 'Do trybu programowania pilotów przez gniazdo DLC — bezpiecznik w zworce chroni obwód przy pomyłce pinu.' },
  { name: 'Zestaw Torx i nasadek do osłon kolumny', search: 'torx socket set automotive', note: 'Osłony kolumny i deski; śruby trzymaj w kolejności, plastik GMT400 jest kruchy.' },
];

export const PASSLOCK_VALUES: GuideValue[] = [
  { label: 'Relearn Passlock (auto learn)', value: '3 cykle po 10 min: próba START, kluczyk wraca do RUN, po 10 min SECURITY gaśnie, OFF na 10 s; kod uczony przy kolejnej próbie rozruchu po trzecim cyklu', source: 'procedura przywołana na forum gmt400.com (wątek „Start then stall”) i w Tips & tricks na tej stronie, węzeł T7' },
  { label: 'Kod trybu nauki', value: 'B3031 — Security System Controller in Learn Mode; w relearn oczekiwany, po udanej nauce kasuj skanerem', source: 'baza kodów tej strony: GM 1999 C/K Truck Service Manual tom 4, s. 8-786' },
  { label: 'P1626', value: 'Loss of Serial Communication with VTD — sterownik silnika nie dostał hasła/komunikacji od modułu VTD (Passlock) i odcina paliwo', source: 'baza kodów tej strony: GM 1999 C/K Truck Service Manual tom 2, s. 6-1337 (L30/L31), tom 3 dla 7.4 i diesla 6.5' },
  { label: 'Zakres kodów Passlock', value: 'kody B0688, B2947, B2948, B2957, B2958, B2960, B3031, B3033 dotyczą w bazie tej strony lat 1998–2000', source: 'baza kodów tej strony, manual GM 1999 tom 4, s. 8-768–8-793' },
  { label: 'Klucz bez chipa', value: 'Passlock obserwuje obrót cylindra stacyjki czujnikiem w kolumnie; kluczyk jest mechaniczny, bez transpondera', source: 'opis układu VTD GMC C Pickup 1998 otwarty w sesji; forum gmt400.com: „te auta nigdy nie miały klucza z chipem” (opinia zgodna z opisem)' },
  { label: 'Czujnik w kolumnie', value: 'czujnik Passlock ma dwa czujniki Halla (tamper i security) i obserwuje magnes cylindra; jest osobny od klucza i cylindra', source: 'opis układu VTD GMC C Pickup 1998 otwarty w sesji — kopia serwisowa osób trzecich, nie potwierdzenie producenta' },
  { label: 'SECURITY w jeździe', value: 'SECURITY świeci stale w czasie jazdy: silnik da się ponownie uruchomić, ale system wymaga serwisu i auto nie jest chronione; sprawdź też bezpiecznik', source: 'Owner’s Manual C/K 1998 s. 2-10 i 2-73 (Porady właściciela na tej stronie)' },
  { label: 'RPO AU0', value: 'AU0 = fabryczny remote keyless entry; AU3 = elektryczne zamki bez pilota. Bez AU0 nie ma fabrycznego odbiornika do zaprogramowania', source: 'strona DIY kodowania pilota na tej witrynie; listy RPO otwarte w sesji: AU0 lock control, remote entry' },
  { label: 'Pilot: FCC i numer', value: 'FCC ID AB01502T, numer GM 16245100-29, bateria CR2032, 315 MHz wg katalogów otwartych w sesji — porównaj z pilotem i modułem w aucie', source: 'katalogi pilotów otwarte w sesji (Tahoe 1996–2000, Suburban 1996–2000) i strona DIY tej witryny' },
  { label: 'Pilot: ile sztuk i synchronizacja', value: 'maks. 4 piloty; synchronizacja po baterii: blisko auta LOCK+UNLOCK co najmniej 5 s, aż zamki „przeskoczą”; zasięg ok. 1–9 m', source: 'Owner’s Manual 1997 s. 2-9, 1998 s. 2-7 i 2-9, 1999 s. 2-8 (Porady właściciela)' },
  { label: 'Programowanie pilotów', value: 'tryb programowania przez DLC (piny 4 i 8 na stronie DIY tej witryny), zamki cyklują na wejście w tryb; każdy pilot LOCK+UNLOCK do ponownego cyklu zamków; wszystkie piloty w jednej sesji', source: 'strona DIY kodowania pilota na tej witrynie — zweryfikuj piny dla swojego rocznika przed zwarciem czegokolwiek' },
];

const OM = 'Instrukcje GM (Owner’s Manual) przywołane ze stroną w Poradach właściciela na tej stronie';
const DTC = 'Baza kodów tej strony (manual GM 1999 C/K Truck, tomy 2–4, strony przy kodach)';
const DIY_PILOT = 'Strona DIY kodowania pilota na tej witrynie (/diy/kodowanie-pilota)';
const FORUM_START = 'Forum gmt400.com, wątek „Start then stall” — procedura auto learn przywołana przez właścicieli: https://www.gmt400.com/threads/start-then-stall.51891/';
const FORUM_EVO = 'Forum gmt400.com, wątek „EVO/Passlock issue?” (opinie właścicieli): https://www.gmt400.com/threads/evo-passlock-issue.78652/';
const FORUM_98 = 'Forum gmt400.com, wątek „98 Passlock Issue, please help” (opinie właścicieli): https://www.gmt400.com/threads/98-passlock-issue-please-help.74719/';

const L = {
  porady: { href: '/porady-wlasciciela', label: 'Porady właściciela z instrukcji GM' },
  diyPilot: { href: '/diy/kodowanie-pilota', label: 'DIY: kodowanie pilota krok po kroku' },
  diagnoza: { href: '/diagnoza', label: 'Diagnoza objawów' },
  kody: { href: '/kody-obd', label: 'Kody błędów OBD (P1626, B3031)' },
  tips: { href: '/poradniki/tips-tricks', label: 'Przewodnik: Tips & tricks' },
  rozruch: { href: '/poradniki/rozruch-ladowanie', label: 'Przewodnik: rozruch i ładowanie' },
  paliwo: { href: '/poradniki/paliwo-csfi', label: 'Przewodnik: paliwo CSFI' },
  zaplon: { href: '/poradniki/zaplon', label: 'Przewodnik: zapłon' },
  pcm: { href: '/poradniki/pcm-0411', label: 'Przewodnik: swap PCM 0411' },
  drzwi: { href: '/poradniki/drzwi', label: 'Przewodnik: drzwi' },
  kierownica: { href: '/poradniki/kierownica-zawieszenie', label: 'Przewodnik: kierownica i zawieszenie' },
  gdzie: { href: '/poradniki/gdzie-kupic', label: 'Przewodnik: gdzie kupić części' },
  zamiennosc: { href: '/poradniki/zamiennosc', label: 'Przewodnik: zamienność części' },
  bezpieczniki: { href: '/schematy/bezpieczniki', label: 'Bezpieczniki — pełne tabele' },
  rpo: { href: '/narzedzia/rpo', label: 'Dekoder RPO (AU0, AU3)' },
  vin: { href: '/vin', label: 'Dekoder VIN' },
};

export const PASSLOCK_START = 'E0';

export const PASSLOCK_NODES: Record<string, GuideNode> = {
  E0: {
    id: 'E0', kind: 'start',
    title: 'Passlock + RKE/BCM GMT400 — SECURITY, pilot czy moduł?',
    short: 'Start-and-stall, relearn 3 × 10, P1626, cylinder stacyjki i piloty AU0. Bez obchodzenia zabezpieczenia.',
    graphic: 'moduly',
    sections: [
      {
        heading: 'Dwa układy, które właściciele mieszają',
        body: [
          'Passlock (1998–2000 wg kodów w bazie tej strony) pilnuje rozruchu: czujnik w kolumnie obserwuje obrót cylindra stacyjki, moduł EVO/Passlock ocenia sygnał i wysyła hasło magistralą Class 2 do sterownika silnika VCM/PCM. Bez hasła sterownik odcina paliwo — silnik zapala i gaśnie albo kręci bez zapalenia, a SECURITY miga lub świeci.',
          'RKE to pilot centralnego zamka (RPO AU0): osobny odbiornik, osobna procedura programowania, nic wspólnego z odcinaniem paliwa. A „BCM” w GMT400 to nie klasyczny moduł nadwozia z GMT800 — logikę Passlock trzyma moduł EVO/Passlock. Procedury z nowszych trucków tu nie pasują.',
        ],
        bullets: [
          'Ten przewodnik celowo nie opisuje obchodzenia zabezpieczenia ani wyłączania go w kalibracji.',
          'Relearn ma sens po wymianie elementów układu; gdy nic nie wymieniałeś, najpierw diagnostyka.',
          'Klucz GMT400 z Passlock nie ma chipa — nowy kluczyk sam w sobie niczego nie „programuje”.',
        ],
      },
    ],
    links: [L.porady, L.kody, L.diyPilot],
    answers: [
      { label: 'Zapala i gaśnie / miga SECURITY', next: 'A1' },
      { label: 'Wymieniłem część układu — relearn', next: 'A2' },
      { label: 'Cylinder stacyjki / czujnik w kolumnie', next: 'A3' },
      { label: 'Mam kod P1626 albo B29xx/B30xx', next: 'A4' },
      { label: 'Pilot AU0 nie działa / nowy pilot', next: 'A5' },
      { label: 'Moduł EVO, BCM, odbiornik — co jest co?', next: 'A6' },
      { label: 'Czego nie robić — STOP lista', next: 'I1' },
    ],
    sources: [OM, DTC, FORUM_START],
  },
  A1: {
    id: 'A1', kind: 'question',
    title: 'Zapala i gaśnie, SECURITY miga — czy to na pewno Passlock?',
    short: 'Najpierw czytaj kontrolkę, potem zasilanie. Pompa paliwa i zapłon udają ten sam objaw.',
    graphic: 'kolumna',
    sections: [
      {
        heading: 'Objaw Passlock a objaw paliwa/zapłonu',
        bullets: [
          'Passlock: silnik zapala na chwilę i gaśnie powtarzalnie, SECURITY miga albo świeci; czasem kręci bez zapalenia po odcięciu paliwa.',
          'Nie Passlock: SECURITY gaśnie normalnie po włączeniu zapłonu, a silnik nie zapala — idź w paliwo, zapłon i rozruch (przewodniki tematyczne).',
          'Brak żarówki SECURITY (np. po przekładce LED, forumowa historia) usuwa najważniejszy objaw — sprawdź, czy kontrolka w ogóle się zapala.',
        ],
      },
      {
        heading: 'Kolejność, która nie kosztuje części',
        steps: [
          'Obserwuj SECURITY: przy zapłonie, przy kręceniu, po zgaśnięciu silnika (T1).',
          'Akumulator, klemy, masy, bezpieczniki (T2).',
          'Kody ze wszystkich modułów skanerem z obsługą nadwozia GM (T5, T6).',
          'Dopiero potem relearn albo wymiana elementów (T3, T7, T10).',
        ],
      },
    ],
    links: [L.diagnoza, L.paliwo, L.zaplon, L.kody],
    answers: [
      { label: 'Jak czytać kontrolkę SECURITY', next: 'T1' },
      { label: 'Zasilanie i bezpieczniki najpierw', next: 'T2' },
      { label: 'Plan na dziś: start-and-stall krok po kroku', next: 'R1' },
    ],
    sources: [`${OM}: PassLock 1998 s. 2-10 i 2-73, 1999 s. 2-11`, FORUM_EVO],
  },
  A2: {
    id: 'A2', kind: 'question',
    title: 'Relearn po wymianie — kiedy 3 × 10 ma sens, a kiedy nie',
    short: 'Po czujniku, module EVO/Passlock albo sterowniku VCM/PCM. Na uszkodzonym obwodzie relearn nie pomoże.',
    graphic: 'relearn',
    sections: [
      {
        heading: 'Kiedy relearn jest właściwym krokiem',
        bullets: [
          'Wymieniłeś czujnik/obudowę stacyjki, moduł EVO/Passlock albo sterownik silnika (używany) — układ musi nauczyć się nowego kodu.',
          'Nowy, nigdy niepodłączany sterownik może nie wymagać procedury (Tips & tricks na tej stronie) — NIEPEWNOŚĆ: potwierdź zachowaniem SECURITY i kodami.',
          'Nic nie wymieniałeś, a SECURITY zaczęło migać samo: relearn co najwyżej maskuje usterkę na chwilę. Szukaj przyczyny (T2, T4, T9).',
        ],
      },
      {
        heading: 'Warunki procedury',
        body: ['Naładowany akumulator albo podłączony prostownik, sprawne zasilania i masy, zapisane kody przed kasowaniem. Procedura trwa ponad pół godziny z zapłonem w RUN — zaplanuj czas i nie przerywaj cykli.'],
      },
    ],
    links: [L.tips, L.pcm, L.kody],
    answers: [
      { label: 'Procedura relearn 3 × 10 krok po kroku', next: 'T3' },
      { label: 'Relearn nie działa — diagnostyka', next: 'T4' },
      { label: 'Plan relearn po wymianie części', next: 'R2' },
    ],
    sources: [FORUM_START, DTC],
  },
  A3: {
    id: 'A3', kind: 'question',
    title: 'Cylinder stacyjki i czujnik — trzy części, trzy różne awarie',
    short: 'Cylinder mechaniczny, obudowa z czujnikiem Halla i elektryczna część stacyjki. Nie kupuj wszystkiego naraz.',
    graphic: 'kolumna',
    sections: [
      {
        heading: 'Co jest w kolumnie',
        bullets: [
          'Cylinder: mechanika kluczyka i magnes, który obserwuje czujnik. Zużycie objawia się ciężkim obrotem, luzem, kluczykiem wypadającym w RUN.',
          'Czujnik Passlock: dwa czujniki Halla (tamper i security) w obudowie przy cylindrze, osobny od klucza i cylindra wg opisu układu z 1998.',
          'Elektryczna część stacyjki: styki zasilania obwodów auta — jej awaria daje zaniki zasilania, nie sam objaw SECURITY.',
        ],
      },
      {
        heading: 'Bezpieczeństwo przy kolumnie',
        body: ['Przy kolumnie jest poduszka powietrzna (SIR). Prace przy osłonach i cylindrze planuj z odłączonym akumulatorem i procedurą rozbrojenia SIR z manuala swojego rocznika; gdy nie masz manuala, zleć to elektrykowi lub ślusarzowi samochodowemu.'],
      },
    ],
    links: [L.kierownica, L.porady],
    answers: [
      { label: 'Cylinder vs czujnik — jak rozróżnić awarię', next: 'T7' },
      { label: 'Wymiana cylindra: przebieg i pułapki', next: 'T8' },
      { label: 'Wiązka kolumny i ślady cudzych napraw', next: 'T9' },
    ],
    sources: ['Opis układu VTD GMC C Pickup 1998 otwarty w sesji (kopia serwisowa osób trzecich)', FORUM_98],
  },
  A4: {
    id: 'A4', kind: 'question',
    title: 'Kody P1626 i B29xx/B30xx — co naprawdę mówią',
    short: 'P1626 to brak komunikacji/hasła VTD do sterownika silnika. Kody B wskazują obwód czujnika, modułu albo trybu nauki.',
    sections: [
      {
        heading: 'Czytaj kody razem, nie pojedynczo',
        body: [
          'Sam P1626 mówi tylko tyle, że sterownik silnika nie dostał ważnego hasła od modułu VTD/Passlock i odciął paliwo. Przyczyna może siedzieć w czujniku, wiązce kolumny, zasilaniu modułu albo komunikacji Class 2.',
          'Kody B z modułu Passlock zawężają obwód: zasilanie czujnika, dane czujnika, manipulacja (tamper), tryb nauki. Tani czytnik OBD-II ich nie zobaczy — potrzebny skaner z modułami nadwozia GM.',
        ],
        bullets: [
          'Zapisz wszystkie kody ze wszystkich modułów przed kasowaniem.',
          'B3031 w trakcie relearn jest oczekiwany; B3031 bez relearn to informacja, nie wyrok.',
          'Kilka kodów komunikacji naraz: najpierw zasilanie, masy i magistrala, potem moduły.',
        ],
      },
    ],
    links: [L.kody, L.diagnoza],
    answers: [
      { label: 'P1626 krok po kroku', next: 'T5' },
      { label: 'Kody B0688–B3033: tabela znaczeń', next: 'T6' },
      { label: 'Moduł nie odpowiada skanerowi', next: 'T10' },
    ],
    sources: [DTC],
  },
  A5: {
    id: 'A5', kind: 'question',
    title: 'Pilot RKE AU0 — bateria, synchronizacja, programowanie, odbiornik',
    short: 'Najpierw RPO AU0 i FCC ID. Synchronizacja po baterii to nie programowanie nowego pilota.',
    graphic: 'pilot',
    sections: [
      {
        heading: 'Trzy różne operacje na pilocie',
        bullets: [
          'Synchronizacja: istniejący pilot po wymianie baterii, LOCK+UNLOCK co najmniej 5 s przy aucie.',
          'Programowanie: przypisanie pilotów do odbiornika w trybie serwisowym przez DLC; wszystkie piloty w jednej sesji, maks. 4.',
          'Kasowanie zgubionego pilota: programowanie pozostałych od nowa w jednej sesji — zgubiony wypada z pamięci (instrukcja: zabierz wszystkie pozostałe piloty do serwisu).',
        ],
      },
      {
        heading: 'Bez AU0 nie ma fabrycznego RKE',
        body: ['AU3 to elektryczne zamki bez pilota. Auto bez AU0 nie wejdzie w tryb programowania fabrycznego odbiornika, bo go nie ma — zostaje dokładany zestaw aftermarket albo doposażenie z odbiornikiem, co jest osobnym projektem elektrycznym.'],
      },
    ],
    links: [L.diyPilot, L.rpo, L.drzwi],
    answers: [
      { label: 'Identyfikacja: AU0, FCC ID, numer pilota', next: 'T11' },
      { label: 'Programowanie pilotów przez DLC', next: 'T12' },
      { label: 'Synchronizacja po wymianie baterii', next: 'T13' },
      { label: 'Pilot działa źle / tylko drzwi kierowcy', next: 'T14' },
    ],
    sources: [DIY_PILOT, `${OM}: pilot 1997 s. 2-9, 1998 s. 2-7 i 2-9, 1999 s. 2-8`],
  },
  A6: {
    id: 'A6', kind: 'question',
    title: 'EVO/Passlock, BCM, odbiornik RKE — mapa modułów GMT400',
    short: 'Logika Passlock: moduł EVO/Passlock. Paliwo odcina VCM/PCM. Pilot obsługuje odbiornik RKE. GMT800 to inny świat.',
    graphic: 'moduly',
    sections: [
      {
        heading: 'Kto za co odpowiada',
        bullets: [
          'Czujnik w kolumnie: raportuje obrót cylindra i ewentualną manipulację.',
          'Moduł EVO/Passlock: ocenia sygnał czujnika, trzyma logikę zabezpieczenia, wysyła hasło Class 2; EVO to przy okazji wspomaganie o zmiennym wysiłku.',
          'VCM/PCM: porównuje hasło i dopiero wtedy pozwala na paliwo; brak hasła = P1626 i odcięcie.',
          'Odbiornik RKE: słucha pilota AU0 i steruje zamkami; z Passlock nie ma wspólnej logiki rozruchu.',
          'Zestaw wskaźników: pokazuje SECURITY; bez żarówki nie ma diagnostyki kontrolki.',
        ],
      },
      {
        heading: 'Dlaczego internet miesza',
        body: ['W GMT800 i wielu autach GM logikę Passlock trzyma BCM, więc porady „wymień BCM i zrób relearn” krążą bez rocznika. W GMT400 1998–2000 szukaj modułu EVO/Passlock i kodów B z tego modułu, a nie BCM z nowszego trucka.'],
      },
    ],
    links: [L.kody, L.pcm, L.zamiennosc],
    answers: [
      { label: 'Moduł EVO/Passlock: komunikacja i wymiana', next: 'T10' },
      { label: 'Jak weryfikować porady i numery modułów', next: 'I2' },
      { label: 'Plan wymiany modułu w warsztacie', next: 'R5' },
    ],
    sources: [DTC, FORUM_EVO, FORUM_98],
  },
};

Object.assign(PASSLOCK_NODES, {
  T1: {
    id: 'T1', kind: 'check', level: 'każdy',
    title: 'Czytaj kontrolkę SECURITY — miganie, świecenie, brak żarówki',
    short: 'Zachowanie SECURITY rozdziela Passlock od paliwa i zapłonu szybciej niż wymiana części.',
    sections: [
      {
        heading: 'Normalnie i nienormalnie',
        bullets: [
          'Normalnie: SECURITY zapala się na chwilę przy włączeniu zapłonu/kręceniu i gaśnie po uruchomieniu silnika.',
          'Miga po zgaśnięciu silnika: tryb wykrycia manipulacji — zaczekaj, aż przestanie migać, dopiero wtedy próbuj ponownie; puść kluczyk ze START od razu po zapaleniu silnika (instrukcja 1998).',
          'Świeci stale w czasie jazdy: system wymaga serwisu, auto nie jest chronione, ale silnik da się ponownie uruchomić; sprawdź bezpiecznik (instrukcja 1998).',
          'Nie zapala się wcale: żarówka, zestaw wskaźników albo zasilanie — forumowa historia z brakującą żarówką po przekładce LED pokazuje, że bez kontrolki relearn jest zgadywaniem.',
          'W relearn SECURITY ma migać lub świecić przez cykl i gasnąć pod koniec 10 minut; brak reakcji przez cały cykl oznacza, że nauka się nie odbywa.',
        ],
      },
      {
        heading: 'Zapisz obserwację',
        body: ['Zanotuj: zachowanie przy zapłonie, przy kręceniu, po zgaśnięciu, czy silnik zapala na chwilę, czy tylko kręci. Ta notatka plus kody to komplet, który elektryk potrzebuje zamiast opowieści „nie odpala”.'],
      },
    ],
    partIds: ['zarowka-deski', 'bezpieczniki-zestaw'],
    links: [L.porady, L.diagnoza],
    answers: [
      { label: 'SECURITY zachowuje się źle — zasilanie najpierw', next: 'T2' },
      { label: 'SECURITY normalnie, silnik nie zapala', next: 'R1' },
    ],
    sources: [`${OM}: PassLock 1998 s. 2-10 i 2-73, 1999 s. 2-11`, FORUM_EVO],
  },
  T2: {
    id: 'T2', kind: 'check', level: 'każdy',
    title: 'Zasilanie, masy i bezpieczniki — przed relearn i przed częściami',
    short: 'Słabe napięcie udaje awarię Passlock i przerywa relearn. Kwadrans z multimetrem oszczędza moduł.',
    sections: [
      {
        heading: 'Kolejność sprawdzeń',
        steps: [
          'Napięcie akumulatora w spoczynku i przy kręceniu; klemy czyste i dociśnięte, masy silnik–nadwozie–rama całe (Tips & tricks, węzeł mas).',
          'Bezpieczniki obwodów SECURITY, RKE i sterownika wg tabel dla rocznika — próbnikiem na obu stykach, wymiana tylko na tę samą wartość.',
          'Ślady zalania i korozji przy złączach modułów pod deską oraz przy kolumnie.',
          'Dopiero przy pewnym zasilaniu: kody, relearn albo wymiana elementów.',
        ],
      },
      {
        heading: 'Dlaczego to działa',
        body: ['Moduł EVO/Passlock i VCM muszą się komunikować magistralą Class 2 przez cały relearn. Spadek napięcia w trakcie 30-minutowej procedury potrafi ją unieważnić, a właściciel wnioskuje, że „relearn nie działa” i kupuje kolejny moduł.'],
      },
    ],
    partIds: ['bezpieczniki-zestaw'],
    toolNames: ['Multimetr cyfrowy', 'Próbnik napięcia 12 V', 'Prostownik / ładowarka akumulatora'],
    links: [L.bezpieczniki, L.rozruch, L.tips],
    answers: [
      { label: 'Zasilanie pewne — procedura relearn', next: 'T3' },
      { label: 'Dalej źle — kody P1626 i B', next: 'T5' },
    ],
    sources: [OM, FORUM_START],
  },
  T3: {
    id: 'T3', kind: 'check', level: 'każdy',
    title: 'Relearn 3 × 10 krok po kroku — legalna procedura auto learn',
    short: 'Trzy cykle po 10 minut w RUN, 10 sekund OFF między cyklami, rozruch dopiero po trzecim.',
    graphic: 'relearn',
    sections: [
      {
        heading: 'Przygotowanie',
        bullets: [
          'Naładowany akumulator i najlepiej podłączony prostownik: procedura trwa ponad 30 minut bez alternatora.',
          'Zapisz kody ze wszystkich modułów, potem je skasuj, jeśli masz skaner z modułami nadwozia; B3031 w trakcie nauki jest oczekiwany.',
          'Upewnij się, że SECURITY w ogóle się zapala (T1) i że wymieniony element jest właściwy dla rocznika (T10, I2).',
        ],
      },
      {
        heading: 'Procedura (własnymi słowami)',
        steps: [
          'Kluczyk ON, na chwilę przekręć do START/CRANK i puść z powrotem do RUN. Nie wyłączaj zapłonu w trakcie cyklu.',
          'Czekaj 10 minut obserwując SECURITY: zależnie od wymienionego elementu miga przez cykl albo miga chwilę i świeci stale; pod koniec cyklu gaśnie.',
          'Wyłącz zapłon (OFF) i odczekaj 10 sekund.',
          'Powtórz cykl jeszcze dwa razy — łącznie trzy cykle po 10 minut.',
          'Po trzecim cyklu OFF, odczekaj i dopiero wtedy uruchom silnik: kod jest uczony przy tej próbie rozruchu. Silnik ma zapalić i pracować, SECURITY zgasnąć.',
          'Skanerem skasuj kody historyczne i sprawdź, czy P1626/B3031 nie wracają po kilku uruchomieniach.',
        ],
      },
      {
        heading: 'Czego tu nie ma',
        body: ['Świadomie bez obchodzenia zabezpieczenia. Jeśli relearn nie pomaga, przyczyna siedzi w obwodzie, czujniku, module albo zasilaniu — diagnostyka w T4, naprawa u elektryka samochodowego.'],
      },
    ],
    toolNames: ['Prostownik / ładowarka akumulatora', 'Skaner OBD-II z kodami nadwozia (BCM/VTD)'],
    links: [L.tips, L.kody, L.porady],
    answers: [
      { label: 'Relearn nie działa — diagnostyka przyczyny', next: 'T4' },
      { label: 'Działa — plan odbioru i kontroli kodów', next: 'R2' },
    ],
    sources: [FORUM_START, DTC],
  },
  T4: {
    id: 'T4', kind: 'check', level: 'z narzędziami',
    title: 'Relearn nie działa — diagnostyka zamiast kolejnych prób',
    short: 'SECURITY nigdy nie reaguje, nie gaśnie po 10 minutach albo wraca od razu: obwód, moduł, komunikacja.',
    sections: [
      {
        heading: 'Czytaj porażkę procedury',
        bullets: [
          'SECURITY nie zapala się w żadnym cyklu: żarówka/deska, zasilanie modułu albo brak komunikacji — nauka się nie odbywa (T1, T2, T10).',
          'SECURITY nie gaśnie po 10 minutach: forumowy przypadek 1998 — relearn bez końca, skaner nie widział modułu, identyczny używany moduł dał ten sam objaw. Wniosek: nie wymieniaj modułów w ciemno, najpierw zasilanie, masy, wiązka i komunikacja.',
          'Relearn pomaga na chwilę i objaw wraca: czujnik/obudowa albo wiązka kolumny na granicy działania; relearn był objawem, nie naprawą.',
          'Silnik zapala i gaśnie mimo zgaszonej SECURITY: wróć do paliwa i zapłonu, Passlock może być niewinny.',
        ],
      },
      {
        heading: 'Kolejność warsztatowa',
        steps: [
          'Kody ze wszystkich modułów zapisane, nie kasowane w ciemno (T5, T6).',
          'Zasilania i masy modułu EVO/Passlock oraz VCM pod obciążeniem (T2).',
          'Złącza i wiązka kolumny, ślady dokładanych alarmów/remote start (T9).',
          'Dopiero potem czujnik/obudowa, moduł, sterownik — każdy z relearn po wymianie.',
        ],
      },
    ],
    toolNames: ['Skaner OBD-II z kodami nadwozia (BCM/VTD)', 'Multimetr cyfrowy'],
    links: [L.diagnoza, L.kody],
    answers: [
      { label: 'Wiązka kolumny i cudze naprawy', next: 'T9' },
      { label: 'Moduł nie odpowiada skanerowi', next: 'T10' },
      { label: 'STOP — kiedy warsztat i laweta', next: 'R6' },
    ],
    sources: [FORUM_98, FORUM_EVO, DTC],
  },
  T5: {
    id: 'T5', kind: 'check', level: 'z narzędziami',
    title: 'P1626 — brak hasła VTD do sterownika silnika',
    short: 'Sterownik odciął paliwo, bo nie dostał ważnej komunikacji od modułu Passlock. Szukaj przyczyny, nie pompy.',
    sections: [
      {
        heading: 'Co kod znaczy, a czego nie',
        body: [
          'W bazie tej strony P1626 to „Loss of Serial Communication with VTD” dla Vorteców 5.0/5.7 i 7.4 oraz diesla 6.5 z manuala GM 1999. Sterownik silnika nie otrzymał hasła/komunikacji od modułu VTD (Passlock), więc nie pozwala na paliwo.',
          'P1626 nie mówi „wymień moduł”. Mówi: łańcuch czujnik → moduł EVO/Passlock → magistrala Class 2 → VCM/PCM nie dostarczył hasła. Ogniwa sprawdza się po kolei.',
        ],
        bullets: [
          'Nie wymieniaj pompy paliwa za P1626: objaw start-and-stall udaje brak paliwa, bo paliwo jest celowo odcięte.',
          'P1626 plus kody B czujnika: zacznij od obwodu czujnika (T6, T7, T9).',
          'P1626 bez kodów B i bez komunikacji z modułem: zasilanie, masy, magistrala, moduł (T2, T10).',
          'Po naprawie: relearn, jeśli wymieniany był element układu, potem kasowanie kodów i kilka prób rozruchu.',
        ],
      },
    ],
    codes: ['P1626', 'B3031'],
    toolNames: ['Skaner OBD-II z kodami nadwozia (BCM/VTD)'],
    links: [L.kody, L.paliwo, L.diagnoza],
    answers: [
      { label: 'Kody B — zawężenie obwodu', next: 'T6' },
      { label: 'Relearn po naprawie przyczyny', next: 'T3' },
    ],
    sources: [DTC],
  },
  T6: {
    id: 'T6', kind: 'info', level: 'z narzędziami',
    title: 'Kody B0688–B3033 — tabela znaczeń z manuala GM 1999',
    short: 'Kontrolka, zasilanie czujnika, dane czujnika, tamper i tryb nauki. Strony manuala w bazie kodów.',
    sections: [
      {
        heading: 'Znaczenia (baza kodów tej strony, 1998–2000)',
        bullets: [
          'B0688 — obwód kontrolki SECURITY wysoki (tom 4, s. 8-768).',
          'B2947 / B2948 — zasilanie czujnika Passlock: obwód niski / wysoki (s. 8-770, 8-773).',
          'B2957 / B2958 — dane czujnika Passlock: obwód niski / wysoki (s. 8-776, 8-779).',
          'B2960 — dane czujnika nieprawidłowe, ale prawidłowe formalnie: sygnał jest, lecz nie taki, jakiego moduł oczekuje (s. 8-783).',
          'B3031 — moduł w trybie nauki (s. 8-786); w relearn oczekiwany.',
          'B3033 — system wskazuje manipulację / tamper (s. 8-789).',
          'C0559 — błąd sumy kontrolnej EEPROM, w bazie także dla Passlock 1998–2000 (s. 8-793): trop w stronę modułu, po wykluczeniu zasilania.',
        ],
      },
      {
        heading: 'Jak używać tabeli',
        body: ['Kod B wskazuje obwód do sprawdzenia w manualu rocznika, a nie część do kupienia. Procedury pomiarowe z manuala wykonuje elektryk z schematem; ten przewodnik celowo nie podaje wartości ani pinów obwodu czujnika, żeby nie zamieniać diagnostyki w instrukcję obchodzenia zabezpieczenia.'],
      },
    ],
    codes: ['B0688', 'B2947', 'B2948', 'B2957', 'B2958', 'B2960', 'B3031', 'B3033'],
    toolNames: ['Skaner OBD-II z kodami nadwozia (BCM/VTD)'],
    links: [L.kody],
    answers: [
      { label: 'Obwód czujnika — cylinder i obudowa', next: 'T7' },
      { label: 'Brak komunikacji z modułem', next: 'T10' },
    ],
    sources: [DTC],
  },
  T7: {
    id: 'T7', kind: 'check', level: 'z narzędziami',
    title: 'Cylinder, czujnik, stacyjka elektryczna — rozróżnij awarię',
    short: 'Ciężki obrót kluczyka to mechanika. SECURITY i kody B to czujnik/obwód. Zaniki zasilania to styki stacyjki.',
    graphic: 'kolumna',
    sections: [
      {
        heading: 'Objawy rozdzielające części',
        bullets: [
          'Mechanika cylindra: kluczyk ciężko chodzi, trzeba nim poruszać, wypada w pozycji RUN, blokada kierownicy działa dziwnie. SECURITY może przy tym zachowywać się normalnie.',
          'Czujnik/obudowa: start-and-stall z SECURITY, kody B2947–B2960/B3033, relearn pomaga tylko chwilowo albo wcale.',
          'Elektryczna część stacyjki: zaniki zasilania obwodów przy poruszeniu kluczykiem, martwe akcesoria, problemy z rozrusznikiem bez objawu SECURITY.',
          'Wiązka kolumny: objaw zmienia się przy regulacji tilt i skręcie kierownicy — przetarcia i złącza (T9).',
        ],
      },
      {
        heading: 'NIEPEWNOŚĆ: czy sama wymiana cylindra wymaga relearn',
        body: ['Źródła otwarte w sesji różnią się: opis układu z 1998 mówi, że czujnik jest osobny od klucza i cylindra, a instrukcje części zamiennych każą wykonać relearn po wymianie cylindra. Rozsądna praktyka: po wymianie samego cylindra obserwuj SECURITY i kody; po wymianie obudowy z czujnikiem relearn 3 × 10 jest obowiązkowy. Nie zakładaj z góry, że „nowy kluczyk się sam zaprogramuje” — klucz nie ma chipa.'],
      },
    ],
    partIds: ['cylinder-stacyjki', 'obudowa-czujnik'],
    links: [L.kierownica, L.kody],
    answers: [
      { label: 'Wymiana cylindra krok po kroku', next: 'T8' },
      { label: 'Objaw zależy od tilt / skrętu', next: 'T9' },
    ],
    sources: ['Opis układu VTD GMC C Pickup 1998 otwarty w sesji (kopia serwisowa osób trzecich)', DTC],
  },
  T8: {
    id: 'T8', kind: 'check', level: 'warsztat',
    title: 'Wymiana cylindra stacyjki — przebieg, SIR i relearn po robocie',
    short: 'Gdy kluczyk się obraca, wymiana jest prosta. Gdy cylinder stoi na sztywno, to robota dla ślusarza.',
    graphic: 'kolumna',
    sections: [
      {
        heading: 'Przebieg w zarysie (manual rocznika rządzi)',
        steps: [
          'Odłącz akumulator i rozbrój układ SIR wg manuala swojego rocznika przed pracą przy kolumnie; bez manuala zleć robotę.',
          'Zdejmij osłony kolumny, uważając na kruchy plastik i śruby różnej długości.',
          'Kluczyk w pozycji RUN: zwolnij zatrzask cylindra przez otwór w obudowie i wysuń cylinder. Nie siłuj: zablokowany cylinder wymaga procedury ślusarskiej, nie młotka.',
          'Nowy cylinder wsuń w pozycji RUN do pełnego osadzenia, sprawdź obrót przez wszystkie pozycje i blokadę kierownicy.',
          'Podłącz akumulator, obserwuj SECURITY, odczytaj kody. Relearn 3 × 10, jeśli wymieniana była obudowa z czujnikiem albo system wszedł w tryb nauki/manipulacji.',
          'Zachowaj stary kluczyk do drzwi, jeśli nowy cylinder ma inne klucze — albo zleć ślusarzowi dopasowanie wkładek.',
        ],
      },
      {
        heading: 'Pułapki',
        bullets: [
          'Cylinder dobrany pod złą kolumnę (tilt/bez tilt, rocznik) nie wejdzie albo będzie miał luz.',
          'Uszkodzona obudowa z czujnikiem przy wymianie cylindra zamienia tanią robotę w relearn i szukanie rzadkiej części.',
          'Po robocie przy kolumnie sprawdź klakson, kierunkowskazy i kontrolkę poduszki — taśma spiralna nie lubi obracania kierownicy bez blokady.',
        ],
      },
    ],
    partIds: ['cylinder-stacyjki', 'obudowa-czujnik'],
    toolNames: ['Zestaw Torx i nasadek do osłon kolumny'],
    links: [L.kierownica, L.porady],
    answers: [
      { label: 'Po wymianie: relearn 3 × 10', next: 'T3' },
      { label: 'Plan wymiany u ślusarza/elektryka', next: 'R3' },
    ],
    sources: ['Instrukcje części zamiennych cylindra otwarte w sesji (zarys własnymi słowami)', FORUM_98],
  },
  T9: {
    id: 'T9', kind: 'check', level: 'z narzędziami',
    title: 'Wiązka kolumny i cudze naprawy — alarmy, remote start, taśma izolacyjna',
    short: 'Dokładane alarmy i zdalny rozruch zostawiają ślady pod deską. Najpierw inwentaryzacja, potem diagnoza.',
    sections: [
      {
        heading: 'Co oglądać (bez ingerencji w obwód czujnika)',
        bullets: [
          'Złącza przy kolumnie: luźne, nadpalone, z korozją; wiązka przetarta o krawędzie i mechanizm tilt.',
          'Dokładane moduły alarmu/remote start, skrętki, taśma izolacyjna, niefabryczne przełączniki pod deską — forumowy przypadek: zapomniany przełącznik po dawnym remote start unieruchamiał auto, a właściciel szukał awarii modułu.',
          'Ślady zalania deski i korozji złączy modułów.',
          'Objaw zależny od pozycji tilt albo skrętu kierownicy wskazuje wiązkę/złącze, nie kalibrację.',
        ],
      },
      {
        heading: 'Zasada',
        body: ['Nie poprawiaj cudzych przeróbek „na czuja” i nie odłączaj modułów w ciemno. Udokumentuj zdjęcia, przywróć fabryczne połączenia wg schematu rocznika albo zleć to elektrykowi. Ten przewodnik nie opisuje omijania obwodu czujnika — naprawa ma przywrócić fabryczny układ.'],
      },
    ],
    toolNames: ['Multimetr cyfrowy', 'Zestaw Torx i nasadek do osłon kolumny'],
    links: [L.diagnoza, L.bezpieczniki],
    answers: [
      { label: 'Wiązka czysta — moduł i komunikacja', next: 'T10' },
      { label: 'Plan naprawy u elektryka', next: 'R5' },
    ],
    sources: [FORUM_EVO, FORUM_98],
  },
  T10: {
    id: 'T10', kind: 'check', level: 'warsztat',
    title: 'Moduł EVO/Passlock — brak komunikacji, wymiana, rocznik ma znaczenie',
    short: 'Skaner nie widzi modułu? Najpierw zasilanie, masy i magistrala. Moduł z 1997 to nie moduł Passlock z 1998.',
    graphic: 'moduly',
    sections: [
      {
        heading: 'Diagnostyka przed wymianą',
        steps: [
          'Skaner z obsługą modułów nadwozia GM: czy moduł EVO/Passlock odpowiada, jakie ma kody, czy VCM widzi komunikację VTD.',
          'Zasilania i masy modułu pod obciążeniem, bezpieczniki, złącza (T2, T9).',
          'Numer modułu i rocznik: forumowy przypadek — moduł z 1997 komunikował się ze skanerem, ale nie miał funkcji Passlock; identyczny używany moduł z 1998 dał ten sam objaw co oryginalny, co wskazuje obwód/zasilanie, a nie dwa martwe moduły.',
          'Dopiero przy pewnym zasilaniu i komunikacji magistrali: wymiana modułu na zgodny numer, potem relearn 3 × 10.',
        ],
      },
      {
        heading: 'Realia części',
        body: ['Właściciele na forum piszą, że nowe/reman moduły są praktycznie niedostępne, a używane mają ten sam wiek co oryginalny (opinie właścicieli). Kupuj tylko zgodny numer, z możliwością zwrotu i planem relearn; rozważ naprawę elektroniki u specjalisty zamiast kolejnej loterii.'],
      },
    ],
    partIds: ['modul-evo'],
    toolNames: ['Skaner OBD-II z kodami nadwozia (BCM/VTD)', 'Multimetr cyfrowy'],
    links: [L.kody, L.zamiennosc, L.gdzie],
    answers: [
      { label: 'Po wymianie modułu: relearn', next: 'T3' },
      { label: 'Plan wymiany modułu w warsztacie', next: 'R5' },
    ],
    sources: [FORUM_98, FORUM_EVO, DTC],
  },
  T11: {
    id: 'T11', kind: 'check', level: 'każdy',
    title: 'Identyfikacja RKE: RPO AU0, FCC ID i numer pilota',
    short: 'AU0 w schowku, AB01502T na pilocie, CR2032 w środku. Bez tego programowanie nie ma sensu.',
    graphic: 'pilot',
    sections: [
      {
        heading: 'Sprawdź przed zakupem i programowaniem',
        steps: [
          'Naklejka RPO (schowek): AU0 = fabryczny keyless entry. AU3 = tylko elektryczne zamki. Dekoder RPO na tej stronie pomoże odczytać resztę kodów.',
          'Pilot: FCC ID AB01502T (spotykane zapisy ABO1502T), numer GM 16245100-29, liczba przycisków zgodna z autem (LOCK, UNLOCK, REAR/panic zależnie od nadwozia).',
          'Bateria CR2032 świeża, styki przycisków czyste — brudne styki to częsta przyczyna „martwego” pilota (strona DIY).',
          'Porównaj FCC ID z odbiornikiem w aucie, jeśli masz do niego dostęp; katalogi wiążą ten pilot m.in. z Tahoe 1996–2000 i Suburban 1996–2000, ale rocznik i nadwozie zawsze potwierdź.',
        ],
      },
      {
        heading: 'NIEPEWNOŚĆ katalogów',
        body: ['Listy zgodności tanich pilotów w sklepach internetowych bywają kopiowane między modelami. Decyduje FCC ID, numer części i AU0 Twojego auta, a nie zdjęcie w ogłoszeniu. Kupuj z możliwością zwrotu.'],
      },
    ],
    partIds: ['pilot-16245100', 'bateria-cr2032'],
    links: [L.rpo, L.diyPilot, L.vin],
    answers: [
      { label: 'AU0 i pilot zgodne — programowanie', next: 'T12' },
      { label: 'Pilot był, przestał działać — synchronizacja', next: 'T13' },
    ],
    sources: [DIY_PILOT, 'Katalogi pilotów otwarte w sesji (FCC AB01502T, 16245100-29, CR2032, 315 MHz)'],
  },
  T12: {
    id: 'T12', kind: 'check', level: 'każdy',
    title: 'Programowanie pilotów AU0 przez DLC — wszystkie w jednej sesji',
    short: 'Tryb programowania przez gniazdo DLC, zamki cyklują, każdy pilot LOCK+UNLOCK. Maks. 4 piloty.',
    graphic: 'pilot',
    sections: [
      {
        heading: 'Procedura (własnymi słowami, szczegóły na stronie DIY)',
        steps: [
          'Warunki: RPO AU0, piloty o zgodnym FCC ID ze świeżymi bateriami, wszystkie piloty pod ręką — programujesz komplet w jednej sesji.',
          'Zamknij drzwi, kluczyk w stacyjce w pozycji OFF.',
          'Wprowadź odbiornik w tryb programowania przez gniazdo DLC wg strony DIY kodowania pilota (piny 4 i 8): zamki mają zablokować i odblokować się na potwierdzenie. Użyj zworki z bezpiecznikiem i najpierw zweryfikuj numerację pinów dla swojego rocznika.',
          'Na pierwszym pilocie przytrzymaj jednocześnie LOCK i UNLOCK, aż zamki ponownie zacyklują (zwykle kilkanaście sekund).',
          'Bez wychodzenia z trybu powtórz dla każdego kolejnego pilota. Maksymalnie 4 piloty.',
          'Usuń zworkę, przetestuj każdy pilot z zewnątrz: LOCK, UNLOCK, drugie UNLOCK, REAR/panic jeśli występuje.',
        ],
      },
      {
        heading: 'Pułapki',
        bullets: [
          'Zamki nie cyklują po wejściu w tryb: sprawdź AU0, bezpieczniki, pewność połączenia zworki i czy auto nie ma dokładanego alarmu. Nie próbuj losowych pinów DLC.',
          'Programowanie każdego pilota osobną sesją kasuje poprzednie — komplet zawsze razem.',
          'Pilot „programuje się”, ale potem nie działa: strona DIY wskazuje zwykle niezgodny/tani pilot mimo deklarowanego FCC ID — wymień pilot, nie odbiornik.',
          'Zgubiony pilot kasujesz przez zaprogramowanie pozostałych kompletu od nowa.',
        ],
      },
    ],
    partIds: ['pilot-16245100', 'bateria-cr2032'],
    toolNames: ['Zworka z bezpiecznikiem do DLC'],
    links: [L.diyPilot, L.rpo, L.bezpieczniki],
    answers: [
      { label: 'Nie wchodzi w tryb / pilot nie działa po programowaniu', next: 'T14' },
      { label: 'Plan: nowy pilot od zakupu do testu', next: 'R4' },
    ],
    sources: [DIY_PILOT, `${OM}: pilot 1998 s. 2-7 i 2-9, 1999 s. 2-8 (maks. 4 piloty, dopasowanie kompletu)`],
  },
  T13: {
    id: 'T13', kind: 'info', level: 'każdy',
    title: 'Synchronizacja pilota po baterii — LOCK+UNLOCK 5 sekund',
    short: 'To nie programowanie. Blisko auta, oba przyciski, zamki „przeskakują” i pilot wraca do pracy.',
    sections: [
      {
        heading: 'Synchronizacja krok po kroku',
        steps: [
          'Wymień baterię CR2032, oczyść styki przycisków.',
          'Stań blisko auta i przytrzymaj jednocześnie LOCK i UNLOCK co najmniej 5 sekund, aż zamki „przeskoczą”.',
          'Przetestuj LOCK, UNLOCK i drugie UNLOCK w ciągu 5 sekund (pozostałe drzwi); oświetlenie wnętrza zapala się na 40 s po pierwszym UNLOCK.',
        ],
      },
      {
        heading: 'Zasięg i praktyka',
        bullets: [
          'Zasięg ok. 1–9 m; w deszczu i śniegu podejdź bliżej albo unieś pilota wyżej (instrukcje 1997–1999).',
          'Działa tylko z bardzo bliska mimo nowej baterii: styki, zużyty pilot albo odbiornik (T14).',
          'Synchronizacja nie dopisze nowego pilota ani nie skasuje zgubionego — do tego programowanie kompletu (T12).',
        ],
      },
    ],
    partIds: ['bateria-cr2032'],
    links: [L.porady, L.diyPilot],
    answers: [
      { label: 'Synchronizacja nie pomaga', next: 'T14' },
      { label: 'Nowy pilot — programowanie kompletu', next: 'T12' },
    ],
    sources: [`${OM}: pilot 1997 s. 2-9, 1998 s. 2-7 i 2-9, 1999 s. 2-8`, DIY_PILOT],
  },
  T14: {
    id: 'T14', kind: 'check', level: 'z narzędziami',
    title: 'RKE działa źle — odbiornik, zamki, przekaźniki, dokładany alarm',
    short: 'Tylko drzwi kierowcy, słaby zasięg, brak trybu programowania: kolejność od baterii do odbiornika.',
    sections: [
      {
        heading: 'Objaw → kierunek',
        bullets: [
          'Brak reakcji na pilota, zamki z przycisku działają: bateria, styki, synchronizacja, FCC ID, potem odbiornik i jego zasilanie/bezpieczniki.',
          'Pilot otwiera tylko drzwi kierowcy także po drugim UNLOCK: obwód pozostałych zamków, przekaźniki/moduł, wiązka drzwi (przewodnik Drzwi); strona DIY wskazuje osobne połączenie drzwi kierowcy.',
          'Nie wchodzi w tryb programowania: brak AU0, bezpiecznik, zworka/piny, dokładany alarm aftermarket zakłócający fabryczny odbiornik.',
          'Zamki z pilota działają, z przycisku nie: przełącznik drzwi i jego wiązka, nie odbiornik.',
          'Wszystko martwe także z przycisku: zasilanie zamków, bezpiecznik/wyłącznik termiczny obwodu, masy drzwi.',
        ],
      },
      {
        heading: 'Zanim kupisz odbiornik',
        body: ['Odbiornik RKE wymieniaj na końcu, po wykluczeniu pilota o zgodnym FCC ID, baterii, procedury i zasilania. Porównaj numer modułu i FCC ID z tym w aucie; używany odbiornik programujesz z kompletem pilotów w jednej sesji (T12).'],
      },
    ],
    partIds: ['odbiornik-rke', 'pilot-16245100', 'bezpieczniki-zestaw'],
    toolNames: ['Próbnik napięcia 12 V', 'Multimetr cyfrowy'],
    links: [L.drzwi, L.diyPilot, L.bezpieczniki],
    answers: [
      { label: 'Identyfikacja pilota i AU0 od nowa', next: 'T11' },
      { label: 'Plan nowego pilota kompletnego', next: 'R4' },
    ],
    sources: [DIY_PILOT, OM],
  },
});

Object.assign(PASSLOCK_NODES, {
  I1: {
    id: 'I1', kind: 'info',
    title: 'Czego nie robić — STOP lista Passlock i RKE',
    short: 'Bez obchodzenia zabezpieczenia, bez losowych pinów DLC, bez modułów z innego rocznika.',
    sections: [
      {
        heading: 'STOP',
        bullets: [
          'Obchodzenie Passlock i wyłączanie go w kalibracji: nie opisujemy i nie polecamy. Legalna droga to relearn, naprawa obwodu i wymiana sprawnych części.',
          'Losowe zwieranie pinów DLC „aż zamki zacyklują”: najpierw numeracja pinów dla rocznika i zworka z bezpiecznikiem.',
          'Moduł z innego rocznika „bo wtyczka pasuje”: 1997 a 1998 to inne funkcje, forumowy przypadek w T10.',
          'Mocniejszy bezpiecznik zamiast szukania zwarcia w obwodzie SECURITY/RKE.',
          'Kasowanie kodów przed zapisaniem: tracisz jedyną mapę usterki.',
          'Relearn w kółko bez diagnostyki: trzecia nieudana próba to sygnał do pomiarów, nie do czwartej.',
          'Praca przy kolumnie z poduszką bez rozbrojenia SIR wg manuala.',
        ],
      },
      {
        heading: 'Dlaczego tak ostro',
        body: ['Passlock odcina paliwo celowo. Każda „sztuczka” zamiast naprawy zamienia przewidywalny układ w niewiadomą przy kolejnym rozruchu, a przy sprzedaży auta zostawia następnemu właścicielowi minę bez dokumentacji.'],
      },
    ],
    links: [L.porady, L.kody],
    answers: [
      { label: 'Jak weryfikować porady z internetu', next: 'I2' },
      { label: 'STOP — zakupy i kiedy warsztat', next: 'R6' },
    ],
    sources: [FORUM_98, FORUM_EVO, DTC],
  },
  I2: {
    id: 'I2', kind: 'info',
    title: 'Jak weryfikować porady, moduły i piloty — rocznik rządzi',
    short: 'GMT400 1998–2000, GMT800 i auta osobowe GM mają różne układy. Porada bez rocznika to anegdota.',
    sections: [
      {
        heading: 'Checklista weryfikacji',
        steps: [
          'Czy porada podaje rocznik, model i nadwozie? Passlock w GMT400 to 1998–2000 wg kodów; pilot AU0 i FCC ID zależą od rocznika i nadwozia.',
          'Czy mówi o module EVO/Passlock, czy o BCM z GMT800? Procedury BCM nie przenoś na GMT400.',
          'Czy numer modułu/pilota zgadza się z numerem na części w Twoim aucie, a nie tylko z opisem sprzedawcy?',
          'Czy źródłem jest instrukcja GM ze stroną, baza kodów z manuala, czy kopia serwisowa osób trzecich? Kopie nie są potwierdzeniem producenta.',
          'Czy forumowa opinia dotyczy tego samego objawu i tego samego rocznika? Opinie oznaczaj jako opinie.',
        ],
      },
      {
        heading: 'NIEPEWNOŚĆ, którą warto znać',
        body: ['Źródła sesji różnią się w sprawie relearn po samej wymianie cylindra (T7) i list zgodności tanich pilotów (T11). W obu wypadkach decyduje zachowanie Twojego auta: SECURITY, kody i test kompletu pilotów, a nie pewność siebie sprzedawcy.'],
      },
    ],
    links: [L.zamiennosc, L.rpo, L.vin, L.gdzie],
    answers: [
      { label: 'Identyfikacja pilota AU0', next: 'T11' },
      { label: 'Moduł EVO: rocznik i numer', next: 'T10' },
    ],
    sources: [DTC, DIY_PILOT, FORUM_98],
  },
  R1: {
    id: 'R1', kind: 'solution',
    title: 'Plan na dziś: start-and-stall bez kupowania części',
    short: 'SECURITY, zasilanie, kody, decyzja: relearn, obwód czujnika, moduł albo paliwo/zapłon.',
    sections: [
      {
        heading: 'Kolejność na jeden wieczór',
        steps: [
          'Zapisz zachowanie SECURITY i objaw silnika (T1); sprawdź, czy żarówka w ogóle działa.',
          'Akumulator, klemy, masy, bezpieczniki (T2). Podłącz prostownik.',
          'Kody ze wszystkich modułów: P1626 i kody B zapisane, nie kasowane (T5, T6).',
          'SECURITY źle + kody B czujnika: wiązka kolumny i czujnik/obudowa (T9, T7).',
          'SECURITY źle, brak komunikacji z modułem: zasilanie/masy/magistrala, potem moduł (T10).',
          'SECURITY normalnie: paliwo i zapłon przewodnikami tematycznymi, Passlock zostaw w spokoju.',
          'Relearn tylko, gdy wymieniany był element układu albo po naprawie przyczyny (T3).',
        ],
      },
    ],
    toolNames: ['Skaner OBD-II z kodami nadwozia (BCM/VTD)', 'Multimetr cyfrowy', 'Prostownik / ładowarka akumulatora'],
    links: [L.diagnoza, L.kody, L.paliwo, L.zaplon],
    answers: [
      { label: 'Wróć do objawu SECURITY', next: 'A1' },
      { label: 'STOP — warsztat i laweta', next: 'R6' },
    ],
    sources: [OM, DTC, FORUM_EVO],
  },
  R2: {
    id: 'R2', kind: 'solution',
    title: 'Plan relearn po wymianie elementu układu',
    short: 'Przygotowanie, 3 × 10 bez przerywania, rozruch, kasowanie kodów i próby kontrolne.',
    graphic: 'relearn',
    sections: [
      {
        heading: 'Plan odbioru',
        steps: [
          'Potwierdź zgodność wymienionej części z rocznikiem i numerem (I2, T10).',
          'Akumulator naładowany, prostownik podłączony, kody zapisane i skasowane przed procedurą.',
          'Relearn 3 × 10 wg T3, bez przerywania cykli i bez dodatkowych prób rozruchu w środku.',
          'Rozruch po trzecim cyklu, SECURITY gaśnie, silnik pracuje stabilnie.',
          'Kasuj kody historyczne, wykonaj kilka uruchomień na ciepło i zimno, sprawdź powrót P1626/B3031.',
          'Zapisz w dokumentacji auta: co wymieniono, kiedy, jakie kody były przed i po.',
        ],
      },
    ],
    toolNames: ['Prostownik / ładowarka akumulatora', 'Skaner OBD-II z kodami nadwozia (BCM/VTD)'],
    links: [L.kody, L.tips],
    answers: [
      { label: 'Procedura relearn krok po kroku', next: 'T3' },
      { label: 'Nie działa — diagnostyka', next: 'T4' },
    ],
    sources: [FORUM_START, DTC],
  },
  R3: {
    id: 'R3', kind: 'solution',
    title: 'Plan wymiany cylindra / obudowy z czujnikiem',
    short: 'Diagnoza części, SIR, wymiana bez siłowania, relearn po obudowie, klucze do drzwi pod kontrolą.',
    graphic: 'kolumna',
    sections: [
      {
        heading: 'Plan',
        steps: [
          'Rozróżnij cylinder, czujnik i stacyjkę elektryczną po objawach i kodach (T7).',
          'Kup część pod rocznik i kolumnę, z możliwością zwrotu; obudowa z czujnikiem to część rzadka — potwierdź dostępność przed rozbiórką.',
          'Rozbrój SIR wg manuala albo zleć ślusarzowi/elektrykowi; cylinder zablokowany na sztywno to robota ślusarska.',
          'Wymiana wg T8, bez siłowania zatrzasku i bez uszkadzania obudowy czujnika.',
          'Po obudowie z czujnikiem relearn 3 × 10 (T3); po samym cylindrze obserwuj SECURITY i kody (NIEPEWNOŚĆ w T7).',
          'Uporządkuj klucze: stacyjka i drzwi jednym kluczem tylko po dopasowaniu wkładek u ślusarza.',
        ],
      },
    ],
    partIds: ['cylinder-stacyjki', 'obudowa-czujnik'],
    links: [L.kierownica, L.gdzie],
    answers: [
      { label: 'Wymiana cylindra: przebieg', next: 'T8' },
      { label: 'Relearn po wymianie', next: 'T3' },
    ],
    sources: ['Opis układu VTD GMC C Pickup 1998 otwarty w sesji (kopia serwisowa osób trzecich)', FORUM_98],
  },
  R4: {
    id: 'R4', kind: 'solution',
    title: 'Plan: nowy pilot AU0 od zakupu do testu kompletu',
    short: 'AU0, FCC ID, bateria, programowanie kompletu w jednej sesji, test każdego pilota.',
    graphic: 'pilot',
    sections: [
      {
        heading: 'Plan',
        steps: [
          'Potwierdź RPO AU0 i FCC ID AB01502T / numer 16245100-29 dla swojego auta (T11).',
          'Kup pilot z możliwością zwrotu; włóż świeżą CR2032, oczyść styki.',
          'Zbierz wszystkie piloty, które mają działać — maks. 4, komplet w jednej sesji.',
          'Programowanie przez DLC wg T12 i strony DIY; zamki cyklują na wejście w tryb i po każdym pilocie.',
          'Test z zewnątrz: LOCK, UNLOCK, drugie UNLOCK, REAR/panic; zgubiony pilot wypada po zaprogramowaniu kompletu bez niego.',
          'Pilot programuje się, ale nie działa: wymień pilot na zgodny FCC ID, zanim kupisz odbiornik (T14).',
        ],
      },
    ],
    partIds: ['pilot-16245100', 'bateria-cr2032'],
    toolNames: ['Zworka z bezpiecznikiem do DLC'],
    links: [L.diyPilot, L.rpo],
    answers: [
      { label: 'Programowanie krok po kroku', next: 'T12' },
      { label: 'Problemy z RKE', next: 'T14' },
    ],
    sources: [DIY_PILOT, OM],
  },
  R5: {
    id: 'R5', kind: 'solution',
    title: 'Plan wymiany modułu EVO/Passlock w warsztacie',
    short: 'Dowód usterki modułu, zgodny numer, relearn, kody przed i po. Bez zgadywania BCM z GMT800.',
    graphic: 'moduly',
    sections: [
      {
        heading: 'Co ustalić z elektrykiem przed wymianą',
        steps: [
          'Kody ze wszystkich modułów i odpowiedź modułu EVO/Passlock na skanerze zapisane przed robotą.',
          'Zasilania, masy i magistrala Class 2 sprawdzone pod obciążeniem; wiązka kolumny i ślady dokładanych alarmów obejrzane (T9).',
          'Moduł zamienny o zgodnym numerze i roczniku, z możliwością zwrotu; 1997 to nie 1998 (T10).',
          'Po wymianie relearn 3 × 10 (T3), kasowanie kodów, próby rozruchu na zimno i ciepło.',
          'Dokumentacja: stary moduł zachowany do czasu potwierdzenia naprawy, kody przed/po w zleceniu.',
        ],
      },
    ],
    partIds: ['modul-evo'],
    toolNames: ['Skaner OBD-II z kodami nadwozia (BCM/VTD)'],
    links: [L.kody, L.zamiennosc],
    answers: [
      { label: 'Diagnostyka modułu', next: 'T10' },
      { label: 'STOP — kiedy nie wymieniać', next: 'R6' },
    ],
    sources: [FORUM_98, FORUM_EVO, DTC],
  },
  R6: {
    id: 'R6', kind: 'solution',
    title: 'STOP — zakupy, których nie robić, i kiedy warsztat',
    short: 'Nie kupuj modułu, odbiornika ani cylindra bez dowodu. Auto gaśnie w jeździe? Laweta, nie próby.',
    sections: [
      {
        heading: 'STOP zakupy',
        bullets: [
          'Moduł EVO/Passlock bez sprawdzenia zasilania, mas, wiązki i komunikacji — forumowy identyczny moduł dał ten sam objaw.',
          'Odbiornik RKE przed wykluczeniem baterii, FCC ID i procedury programowania.',
          'Cylinder „do GMT400” bez rocznika i typu kolumny; obudowa z czujnikiem bez możliwości zwrotu.',
          'Pilot bez AU0 w aucie albo bez zgodnego FCC ID, choćby był tani.',
          'Skaner tylko do kodów silnika, jeśli chcesz diagnozować Passlock — nie zobaczy modułu ani kodów B.',
        ],
      },
      {
        heading: 'Kiedy warsztat / laweta',
        bullets: [
          'Silnik gaśnie w czasie jazdy albo SECURITY wraca po relearn: nie licz na szczęście w trasie.',
          'Brak komunikacji z modułem przy pewnym zasilaniu, kody tamper wracają, wiązka kolumny uszkodzona.',
          'Praca przy kolumnie z poduszką bez manuala SIR albo cylinder zablokowany na sztywno.',
          'Do elektryka zabierz notatkę SECURITY, listę kodów ze wszystkich modułów i historię wymian — to skraca diagnozę bardziej niż kolejna część.',
        ],
      },
    ],
    links: [L.diagnoza, L.gdzie, L.kody],
    answers: [
      { label: 'Plan na dziś bez części', next: 'R1' },
      { label: 'Czego nie robić — STOP lista', next: 'I1' },
    ],
    sources: [FORUM_98, FORUM_EVO, DTC],
  },
});
