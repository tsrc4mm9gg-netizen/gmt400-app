import type { GuideGraphic, GuideNode, GuidePart, GuideTool, GuideValue } from './guide-tree';
import { canonicalGuidePart } from './parts-canonical';

/**
 * Przewodnik Hamulce i ABS — drzewko decyzyjne dla GMT400
 * (układ hydrauliczny JB/JD, ABS 4WAL trzyczujnikowy, bębny i postojowy).
 * Treść własnymi słowami; przy wartościach dokument i strona manuala
 * GM 1999 tom 1, rozdział Brakes (s. 5-1–5-272).
 * Ceny świadomie nie są pokazywane. Jeden zweryfikowany ASIN z rejestru kanonicznego (pompa 18M1492, tylko vacuum JB5/JB6); pozostałe linki
 * afiliacyjne prowadzą do wyszukiwania Amazon po nazwie/numerze;
 * części dobieraj po kodzie układu JB/JD, RPO i VIN.
 * Treść ogólna dla modelu — nie diagnozuje konkretnego egzemplarza.
 */

export const HAMULCE_GRAPHICS: Record<string, GuideGraphic> = {
  uklad: {
    id: 'uklad',
    src: '/hamulce-illustrations/uklad-hamulcowy.svg',
    alt: 'Ilustracja techniczna układu hamulcowego GMT400: pedał, serwo vacuum lub hydroboost, pompa hamulcowa ze zbiorniczkiem DOT 3, zawór kombinowany, moduł EHCU ABS oraz przewody do hamulców przednich i tylnych',
    plate: 'UKŁAD HAMULCOWY',
    view: 'Widok ogólny',
    caption: 'Pedał przez serwo naciska pompę hamulcową; zawór kombinowany ogranicza ciśnienie przodu (metering) i tyłu (proportioning) oraz zapala kontrolkę BRAKE przy różnicy ciśnień, a EHCU moduluje ciśnienie w ABS. Płyn to DOT 3 GM 12377967 (tom 1, s. 5-64, 5-82).',
    legend: ['Serwo vacuum / hydroboost', 'Pompa hamulcowa i zbiorniczek DOT 3', 'EHCU: EBCM + modulator BPMV', 'Tarcze przód, bębny lub tarcze tył'],
  },
  modulator: {
    id: 'modulator',
    src: '/hamulce-illustrations/modulator-abs.svg',
    alt: 'Ilustracja techniczna modulatora ABS BPMV: moduł EBCM na górze, trzy kanały hydrauliczne lewy przód, prawy przód i wspólny tył, każdy z zaworem izolującym ISO i upustowym DUMP oraz pompa z silnikem',
    plate: 'MODULATOR ABS · BPMV',
    view: 'Przekrój schematyczny',
    caption: 'BPMV ma trzy kanały: lewy przód, prawy przód i wspólny tył. Każdy ma zawór izolujący i upustowy; pompa z silnikem zwraca płyn i odbudowuje ciśnienie. EBCM steruje solenoidami i silnikiem pompy (tom 1, s. 5-267–5-269).',
    legend: ['EBCM — elektronika i diagnostyka', 'Zawór izolujący ISO', 'Zawór upustowy DUMP', 'Pompa, silnik i akumulatory niskiego ciśnienia'],
  },
  odpowietrzanie: {
    id: 'odpowietrzanie',
    src: '/hamulce-illustrations/odpowietrzanie.svg',
    alt: 'Ilustracja techniczna kolejności odpowietrzania hamulców GMT400 widzianej z góry: prawy tył, lewy tył, prawy przód, lewy przód, z momentem odpowietrzników 13 N·m i ciśnieniem odpowietrzania ciśnieniowego 140–170 kPa',
    plate: 'ODPOWIETRZANIE',
    view: 'Kolejność kół',
    caption: 'Kolejność manuala: prawy tył, lewy tył, prawy przód, lewy przód. Odpowietrzniki 13 N·m, między ruchami pedału 15 s przerwy; ciśnieniowo 140–170 kPa. Gdy powietrze jest w modulatorze, najpierw ABS bleed (tom 1, s. 5-64–5-66, 5-251).',
    legend: ['1 — prawy tył, 2 — lewy tył', '3 — prawy przód, 4 — lewy przód'],
  },
  czujnik: {
    id: 'czujnik',
    src: '/hamulce-illustrations/czujnik-kola.svg',
    alt: 'Ilustracja techniczna czujnika prędkości koła ABS: pierścień zębaty tone wheel, czujnik cewkowy WSS ze szczeliną powietrzną i sygnał AC proporcjonalny do prędkości koła, z rezystancją S4WD 855–1230 omów',
    plate: 'CZUJNIK PRĘDKOŚCI KOŁA',
    view: 'Diagnostyka',
    caption: 'Cewka czujnika i zębaty pierścień wytwarzają napięcie AC o częstotliwości i amplitudzie rosnących z prędkością koła; amplituda zależy też od szczeliny. Rezystancja S4WD przy 5–43 °C to ok. 855–1230 Ω (tom 1, s. 5-184–5-185, 5-268).',
    legend: ['Pierścień zębaty (tone wheel)', 'Czujnik WSS i szczelina', 'Sygnał AC do EBCM'],
  },
  beben: {
    id: 'beben',
    src: '/hamulce-illustrations/beben-postojowy.svg',
    alt: 'Ilustracja techniczna hamulca bębnowego i postojowego GMT400: szczęki, cylinderek hamulcowy, regulator, linka, wyrównywacz z nakrętką regulacyjną i pedał postojowy regulowany przy 18 stopniach z bolcem 3 mm',
    plate: 'BĘBEN I POSTOJOWY',
    view: 'Przekrój',
    caption: 'Szczęki rozpycha cylinderek hydrauliczny i dźwignia linki postojowego; regulator ustawia luz. Postojowy reguluj dopiero po ustawieniu hamulca zasadniczego: pedał 18°, bolec 3 mm, nakrętka wyrównywacza do umiarkowanego oporu kół (tom 1, s. 5-141, 5-160–5-161).',
    legend: ['Szczęki hamulcowe', 'Regulator luzu', 'Wyrównywacz linek', 'Pedał postojowy 18° + bolec 3 mm'],
  },
};

export const HAMULCE_PARTS: GuidePart[] = [
  {
    id: 'plyn-dot3', name: 'Płyn hamulcowy DOT 3', number: 'GM 12377967 · DOT 3', gmNumber: '12377967',
    fitment: 'wszystkie GMT400 — Delco Supreme 11 lub równoważny DOT 3; tylko z zamkniętego, nowego opakowania',
    note: 'Manual: DOT 3 GM P/N 12377967; nie używaj płynu z otwartego pojemnika — chłonie wilgoć (tom 1, s. 5-64, 5-82).',
    search: 'DOT 3 brake fluid 1 litre',
  },
  {
    id: 'pompa-hamulcowa', name: 'Pompa hamulcowa (master cylinder)', number: 'pompa hamulcowa GMT400',
    fitment: 'dobieraj po kodzie układu JB5/JB6/JB7/JB8 lub JD6/JD7, serwie vacuum/hydroboost i VIN — do zweryfikowania przed zakupem',
    note: 'Wersje z serwem vacuum mają quick take-up dla zacisków low-drag (tom 1, s. 5-82); przed montażem bench bleeding (s. 5-57).',
    search: '1999 Chevrolet Suburban brake master cylinder',
  },
  canonicalGuidePart('pompa-hamulcowa-18m1492', { id: 'pompa-18m1492' }),
  {
    id: 'waz-przod', name: 'Wąż hamulcowy elastyczny przód', number: 'wąż hamulcowy przód 4WD',
    fitment: 'osobne wersje 2WD i 4WD oraz strony — zweryfikuj po VIN; wymieniaj parami, gdy gumy są spękane',
    note: 'Złączka węża do zacisku 44 N·m, złączki przewodów 24 N·m (tom 1, s. 5-5).',
    search: '1999 Chevy Tahoe front brake hose 4WD',
  },
  {
    id: 'przewod-stalowy', name: 'Przewód hamulcowy stalowy dwuścienny + złączki', number: 'przewód stalowy dwuścienny',
    fitment: 'średnicę i gwint złączek zweryfikuj na aucie; manual wymaga rury stalowej dwuściennej',
    note: 'Utrzymaj 6 mm odstępu między równoległymi przewodami i oryginalne mocowania (tom 1, s. 5-61).',
    search: 'double wall steel brake line tubing fittings kit',
  },
  {
    id: 'klocki-tarcze', name: 'Klocki i tarcze hamulcowe przód', number: 'klocki + tarcze przód',
    fitment: 'średnica tarczy zależy od układu: 295 mm (JB5/JB6/JD6) albo 319 mm (JB7/JD7/JB8) — zweryfikuj RPO i pomiar',
    note: 'Tabela układów JB/JD: tom 1, s. 5-5. Zużyte lub zanieczyszczone okładziny to pierwsza kontrola przy dużym skoku pedału (s. 5-18).',
    search: '1999 Chevrolet Suburban front brake pads rotors',
  },
  {
    id: 'szczeski-cylinderek', name: 'Szczęki, zestaw sprężyn i cylinderki tył', number: 'szczęki + cylinderki tył',
    fitment: 'leading/trailing 254×57 mm albo duo-servo 284×70 mm / 331,5×64 mm zależnie od GVW — zweryfikuj układ JB/JD',
    note: 'Rozmiary bębnów wg tabeli układów (tom 1, s. 5-5); po wymianie okładzin ręczna regulacja bębnów (s. 5-141).',
    search: '1999 Chevrolet Suburban rear drum brake shoes wheel cylinder kit',
  },
  {
    id: 'czujnik-abs', name: 'Czujnik prędkości koła ABS przód', number: 'czujnik ABS przód WSS',
    fitment: 'osobne wersje RWD i S4WD (4x4) oraz strony — zweryfikuj po VIN; moment S4WD 18 N·m, RWD 26 N·m',
    note: 'Rezystancja S4WD ok. 855–1230 Ω przy 5–43 °C; korozja złącza = wymiana czujnika wg manuala (tom 1, s. 5-164, 5-185).',
    search: '1999 Chevy Tahoe front ABS wheel speed sensor 4WD',
  },
  {
    id: 'ebcm', name: 'Moduł EBCM (elektronika ABS)', number: 'EBCM ABS 4WAL',
    fitment: 'dobieraj po VIN i numerze modułu; po wymianie kalibracja rozmiaru opon skanerem',
    note: 'Nowe śruby T-25, 5 N·m na krzyż, bez RTV na uszczelce; kalibracja opon po montażu (tom 1, s. 5-252, 5-268).',
    search: '1999 Chevrolet Suburban EBCM ABS module',
  },
  {
    id: 'bpmv', name: 'Modulator BPMV / zespół EHCU', number: 'BPMV · EHCU ABS',
    fitment: 'dobieraj po VIN; rurki transferowe zawsze nowe, zawór kombinowany dokręcany 8, potem 16 N·m',
    note: 'Po wymianie obowiązkowy ABS bleed dwuosobowy + Automated Bleed skanerem (tom 1, s. 5-251, 5-253–5-254).',
    search: '1999 Chevrolet Suburban ABS modulator BPMV EHCU',
  },
  {
    id: 'serwo', name: 'Serwo hamulcowe vacuum / hydroboost', number: 'serwo vacuum / hydroboost',
    fitment: 'sprawdź, co masz: vacuum (JB) czy hydrauliczne z pompy wspomagania (JD); zweryfikuj po RPO i VIN',
    note: 'Hydroboost pracuje na płynie wspomagania, pompa hamulcowa na DOT 3 — płynów nie wolno mieszać (tom 1, s. 5-83–5-84).',
    search: '1999 Chevrolet Suburban brake booster hydroboost',
  },
  {
    id: 'linka-postojowego', name: 'Linki hamulca postojowego', number: 'linka postojowego GMT400',
    fitment: 'przód i tył osobno, zależnie od rozstawu osi i bębnów — zweryfikuj po VIN',
    note: 'Regulacja na wyrównywaczu dopiero po ustawieniu bębnów; pedał 18°, bolec 3 mm (tom 1, s. 5-160–5-161).',
    search: '1999 Chevrolet Suburban parking brake cable',
  },
  {
    id: 'zawor-kombinowany', name: 'Zawór kombinowany (metering/proportioning)', number: 'zawór kombinowany ABS',
    fitment: 'dobieraj po VIN i układzie JB/JD; śruby zaworu do BPMV 16 N·m',
    note: 'Trzy sekcje: metering przodu, czujnik różnicy ciśnień kontrolki BRAKE i proportioning tyłu (tom 1, s. 5-82, 5-164).',
    search: '1999 Chevrolet Suburban combination valve brake',
  },
];

export const HAMULCE_TOOLS: GuideTool[] = [
  { name: 'Zestaw do odpowietrzania ciśnieniowego', search: 'pressure brake bleeder kit', note: 'Manual: odpowietrzacz membranowy 140–170 kPa (20–25 psi) z adapterem J 29567 (tom 1, s. 5-66).' },
  { name: 'Klucz do odpowietrzników + wężyk i pojemnik', search: 'brake bleeder wrench hose bottle kit', note: 'Manualowy J 28434; wężyk zanurzony w czystym DOT 3, odpowietrznik 13 N·m (tom 1, s. 5-64–5-65).' },
  { name: 'Skaner diagnostyczny z obsługą ABS GM', search: 'OBD2 scanner ABS GM bidirectional', note: 'Kody C0xxx odczytasz i skasujesz tylko skanerem; nie ma flash codes, a Automated Bleed wymaga funkcji ABS (tom 1, s. 5-176, 5-251).' },
  { name: 'Multimetr cyfrowy', search: 'digital multimeter automotive', note: 'Rezystancja czujników WSS, zasilania EBCM 10–15 V i masy 0–2 Ω w teście systemowym ABS (tom 1, s. 5-181, 5-185).' },
  { name: 'Tester płynu hamulcowego', search: 'brake fluid tester moisture', note: 'Wilgoć obniża temperaturę wrzenia; manual każe płukać układ przy zanieczyszczeniu lub nieznanym płynie (tom 1, s. 5-82–5-83).' },
  { name: 'Klucz dynamometryczny ok. 5–50 N·m', search: 'torque wrench 5-50 Nm', note: 'Odpowietrzniki 13 N·m, złączki 24 N·m, wąż do zacisku 44 N·m, EBCM 5 N·m (tom 1, s. 5-5, 5-164).' },
  { name: 'Podnośnik i podstawki warsztatowe', search: 'axle stands jack stands 3 ton', note: 'ABS bleed i regulacja postojowego wymagają uniesionego, podpartego auta (tom 1, s. 5-160, 5-251).' },
  { name: 'Zestaw do zarabiania przewodów hamulcowych', search: 'brake line flaring tool kit double flare', note: 'Do przewodów stalowych dwuściennych; prowadź i mocuj jak oryginał, 6 mm odstępu (tom 1, s. 5-61).' },
];

export const HAMULCE_VALUES: GuideValue[] = [
  { label: 'Skok pedału (test 455 N, hamulce zimne)', value: 'serwo vacuum maks. 80 mm, hydroboost maks. 110 mm, cztery tarcze maks. 102 mm; przed pomiarem 5× pedał bez silnika (vacuum)', source: 'GM 1999 tom 1, s. 5-17' },
  { label: 'Płyn hamulcowy', value: 'DOT 3, GM 12377967 (Delco Supreme 11) lub równoważny; tylko nowy, z zamkniętego opakowania', source: 'GM 1999 tom 1, s. 5-64, 5-82' },
  { label: 'Kolejność odpowietrzania', value: 'prawy tył → lewy tył → prawy przód → lewy przód; 15 s przerwy między ruchami pedału; poziom płynu utrzymywany cały czas', source: 'GM 1999 tom 1, s. 5-65–5-66' },
  { label: 'Odpowietrzanie ciśnieniowe', value: 'odpowietrzacz membranowy 140–170 kPa (20–25 psi), zbiornik min. 2/3 płynu; odpowietrznik otwarty min. 3/4 obrotu', source: 'GM 1999 tom 1, s. 5-66' },
  { label: 'ABS bleed (modulator)', value: 'dwuosobowo od prawego tyłu, potem Automated Bleed skanerem 1× (poniżej 15 000 lb GVW) i ponownie wszystkie koła; może zejść ponad 0,5 l na koło', source: 'GM 1999 tom 1, s. 5-251' },
  { label: 'Momenty hydrauliki', value: 'odpowietrzniki 13 N·m, złączki przewodów 24 N·m, wąż przód do zacisku 44 N·m, pompa hamulcowa 27 N·m (vacuum 30 N·m), zawór kombinowany 16 N·m', source: 'GM 1999 tom 1, s. 5-5' },
  { label: 'Zawór kombinowany', value: 'metering bez ograniczenia poniżej 200 kPa; kontrolka BRAKE gaśnie po naprawie przy ok. 3100 kPa (450 psi) ciśnienia', source: 'GM 1999 tom 1, s. 5-82' },
  { label: 'ABS 4WAL — budowa', value: 'trzy czujniki: dwa przednie WSS + VSS na tył; BPMV 3 kanały (lewy przód, prawy przód, tył); optymalny poślizg koła 10–20%', source: 'GM 1999 tom 1, s. 5-267–5-269' },
  { label: 'Kontrolka ABS przy starcie', value: 'zapłon RUN: kontrolka ABS świeci ok. 2 s i gaśnie = test systemowy OK; kody tylko skanerem, bez flash codes', source: 'GM 1999 tom 1, s. 5-176, 5-181' },
  { label: 'Czujnik WSS S4WD — rezystancja', value: 'ok. 702–1060 Ω (−40…4 °C), 855–1230 Ω (5–43 °C), 1000–1440 Ω (44–93 °C); moment czujnika S4WD 18 N·m, RWD 26 N·m', source: 'GM 1999 tom 1, s. 5-164, 5-185' },
  { label: 'EBCM / BPMV — montaż', value: 'EBCM śruby T-25 nowe, 5 N·m na krzyż, bez RTV; zawór kombinowany 8, potem 16 N·m; adaptery rurek 31 N·m w tabeli, 30 N·m w procedurze — rozbieżność manuala', source: 'GM 1999 tom 1, s. 5-164, 5-252–5-254' },
  { label: 'Bębny — regulacja ręczna', value: 'leading/trailing: dokręć regulator do lekkiego oporu, cofnij 20 zębów; opór równy na obu kołach, po cofnięciu ok. 10 zębów bez tarcia', source: 'GM 1999 tom 1, s. 5-141' },
  { label: 'Postojowy — regulacja', value: 'najpierw hamulec zasadniczy; pedał postojowy 18° (bolec 3 mm), nakrętka wyrównywacza do umiarkowanego oporu; po zwolnieniu brak oporu', source: 'GM 1999 tom 1, s. 5-160–5-161' },
  { label: 'Układy JB/JD (przykłady)', value: 'JB6/JD6: tarcze 295 mm + bębny duo-servo 284×70 mm; JB7/JD7/JB8: tarcze 319 mm + bębny 331,5×64 mm; JB = vacuum, JD = hydroboost', source: 'GM 1999 tom 1, s. 5-5' },
];

const GM99_1 = 'Manual serwisowy GM 1999 C/K Truck, tom 1 (GMT/99-CK-1)';
const L = {
  diagnoza: { href: '/diagnoza', label: 'Diagnoza objawów' },
  usterki: { href: '/usterki', label: 'Baza usterek' },
  kody: { href: '/kody-obd', label: 'Kody OBD i C0xxx' },
  diyOdpowietrzanie: { href: '/diy/odpowietrzanie-hamulcow', label: 'DIY: odpowietrzanie hamulców' },
  diyKlocki: { href: '/diy/wymiana-klockow-hamulcowych', label: 'DIY: wymiana klocków' },
  diyCzujnikAbs: { href: '/diy/wymiana-czujnika-abs', label: 'DIY: wymiana czujnika ABS' },
  diyStop: { href: '/diy/wymiana-wlacznika-stop', label: 'DIY: włącznik stop' },
  momenty: { href: '/momenty-dokrecania', label: 'Momenty dokręcania' },
  pojemnosci: { href: '/pojemnosci', label: 'Pojemności i płyny' },
  schematy: { href: '/schematy', label: 'Schematy i bezpieczniki' },
  naped: { href: '/poradniki/naped-4x4', label: 'Przewodnik: napęd 4x4 NVG 246' },
  skrzynia: { href: '/poradniki/skrzynia-4l60e', label: 'Przewodnik: skrzynia 4L60-E' },
  rozruch: { href: '/poradniki/rozruch-ladowanie', label: 'Przewodnik: rozruch i ładowanie' },
  zaplon: { href: '/poradniki/zaplon', label: 'Przewodnik: zapłon' },
  paliwo: { href: '/poradniki/paliwo-csfi', label: 'Przewodnik: paliwo CSFI' },
  rpo: { href: '/narzedzia/rpo', label: 'Dekoder RPO (układ JB/JD)' },
};

export const HAMULCE_START = 'E0';

export const HAMULCE_NODES: Record<string, GuideNode> = {
  E0: {
    id: 'E0', kind: 'start',
    title: 'Co robią hamulce albo kontrolki BRAKE / ABS?',
    short: 'Wybierz objaw. Drzewko prowadzi od pomiaru skoku pedału i oględzin do przyczyny — bez zgadywania.',
    graphic: 'uklad',
    sections: [
      {
        heading: 'Zasada: najpierw hydraulika, potem elektronika',
        body: [
          'Manual zaczyna od kontroli poziomu płynu w zbiorniczku, testu skoku pedału w PARK i próby hamowania, a dopiero potem odsyła do tabel objawów (tom 1, s. 5-13). Miękki pedał to prawie zawsze hydraulika: powietrze, wyciek, zużyte okładziny, rozregulowane bębny albo pompa hamulcowa. ABS dokłada własną warstwę: czujniki kół, modulator BPMV i moduł EBCM z kodami C0xxx.',
          'Zakres: GMT400 z ABS 4WAL (trzy czujniki), tarczami z przodu i bębnami albo tarczami z tyłu, serwem vacuum (układy JB) albo hydroboost (JD). Wartości z manuala GM 1999 tom 1; starsze roczniki mogą mieć inny ABS (RWAL) — zweryfikuj układ po RPO i VIN.',
        ],
        bullets: [
          'Nie jeździj, dopóki pedał nie jest twardy i pewny — manual powtarza to przy ABS bleed (s. 5-251).',
          'Płyn DOT 3 niszczy lakier i złącza elektryczne; pracuj na szmatkach i osłonach błotników (s. 5-64).',
          'Pył hamulcowy: nie przedmuchuj sprężonym powietrzem bez ochrony — manual ma osobną ostrożność Brake Dust Caution.',
          'Przy pracującym ABS trzymaj pedał mocno i nie pompuj; system sam moduluje ciśnienie (s. 5-267).',
        ],
      },
    ],
    links: [L.diagnoza, L.kody, L.diyOdpowietrzanie, L.rpo, L.naped],
    answers: [
      { label: 'Miękki pedał, duży skok, hamuje słabo', next: 'A1' },
      { label: 'Pedał powoli opada pod stałym naciskiem', next: 'A2' },
      { label: 'Świeci BRAKE albo ABS / ANTI LOCK', next: 'A3' },
      { label: 'Twardy pedał, trzeba mocno naciskać', next: 'A4' },
      { label: 'Ściąga przy hamowaniu / koło się grzeje', next: 'A5' },
      { label: 'Postojowy nie trzyma albo kontrolka świeci', next: 'A6' },
      { label: 'Jak działa układ i ABS 4WAL?', next: 'I1' },
      { label: 'Bezpieczeństwo i weryfikacja po naprawie', next: 'R9' },
    ],
    sources: [`${GM99_1}, s. 5-13 (kontrola wstępna), s. 5-267–5-269 (opis ABS)`],
  },
  A1: {
    id: 'A1', kind: 'question',
    title: 'Miękki pedał i duży skok — powietrze, zużycie czy wyciek?',
    short: 'Najczęstsza gałąź. Manual idzie po kolei: okładziny, tarcze, bębny, wycieki, pompa, powietrze, płyn.',
    graphic: 'uklad',
    sections: [
      {
        heading: 'Kolejność manuala przy nadmiernym skoku',
        body: [
          'Tabela „Brake Pedal Excessive Travel” sprawdza najpierw klocki i szczęki (zużycie, zanieczyszczenie, zeszklenie), potem tarcze, regulację bębnów, uszczelniacze mostu, mocowania zacisków, wycieki cylinderków i zacisków, przewody i węże, pompę hamulcową, powietrze w układzie i na końcu zanieczyszczenie płynu (tom 1, s. 5-18–5-19). Ta kolejność chroni przed wymianą pompy, gdy winne są rozregulowane bębny.',
          'Pompowanie pedałem, po którym robi się twardszy, zwykle wskazuje powietrze albo duży luz okładzin — to hipoteza warsztatowa do potwierdzenia testem skoku i odpowietrzeniem, nie diagnoza z objawu.',
        ],
        bullets: [
          'Poziom płynu między ADD a FULL; lekko niski może być normalnym zużyciem klocków, wyraźnie niski to wyciek (s. 5-17).',
          'Pedał ma iść równo ok. 5–7,5 cm (2–3 in) i zatrzymać się twardo przy kontroli wstępnej (s. 5-13).',
          'Nie dokładaj płynu „żeby było” bez znalezienia przyczyny ubytku.',
        ],
      },
    ],
    partIds: ['plyn-dot3', 'klocki-tarcze', 'szczeski-cylinderek'],
    toolNames: ['Tester płynu hamulcowego'],
    links: [L.diyKlocki, L.diagnoza, L.pojemnosci],
    answers: [
      { label: 'Zmierz skok pedału wg manuala', next: 'T1' },
      { label: 'Obejrzyj wycieki: przewody, węże, zaciski', next: 'T3' },
      { label: 'Odpowietrz układ ręcznie', next: 'T4' },
      { label: 'Odpowietrz ciśnieniowo / przepłucz', next: 'T5' },
      { label: 'Powietrze w modulatorze ABS', next: 'T6' },
      { label: 'Bębny tył i ich regulacja', next: 'T11' },
    ],
    sources: [`${GM99_1}, s. 5-13 (kontrola), s. 5-17–5-19 (skok pedału i tabela objawu)`],
  },
  A2: {
    id: 'A2', kind: 'question',
    title: 'Pedał opada pod stałym naciskiem — pompa czy wyciek?',
    short: 'Stały nacisk i powolne opadanie to test szczelności: zewnętrznej albo wewnętrznej pompy.',
    sections: [
      {
        heading: 'Co oznacza opadanie',
        body: [
          'Przy pracującym silniku i stałym nacisku stopą pedał powoli opadający do podłogi oznacza — wg manuala — nieszczelność wewnętrzną lub zewnętrzną albo źle wyregulowane elementy (tom 1, s. 5-17). Jeśli nie ma wycieków na zewnątrz, podejrzana jest pompa hamulcowa: jej wewnętrzny przeciek diagnozuje się testami niskiego i wysokiego ciśnienia, a potwierdza rozbiórką (s. 5-17, 5-46).',
          'Tabela „skok stopniowo rośnie” dokłada inne przyczyny: jazdę z nogą na pedale, przeciążenie, wiązanie pedału, okładziny, tarcze, serwo i zatkane przewody (s. 5-20–5-21).',
        ],
        bullets: [
          'Kropla płynu przy elemencie = element do wymiany; samo zawilgocenie pompy manual uznaje za normalne (s. 5-46).',
          'Napęczniałe uszczelki tłoków pompy wskazują zanieczyszczony płyn (s. 5-46, 5-83).',
        ],
      },
    ],
    partIds: ['pompa-hamulcowa', 'plyn-dot3'],
    links: [L.diagnoza, L.momenty],
    answers: [
      { label: 'Test opadania: niskie i wysokie ciśnienie', next: 'T2' },
      { label: 'Oględziny wycieków krok po kroku', next: 'T3' },
      { label: 'Wymiana pompy i bench bleeding', next: 'R2' },
      { label: 'Płyn zanieczyszczony — płukanie', next: 'R1' },
    ],
    sources: [`${GM99_1}, s. 5-17 (wycieki), s. 5-20–5-21 (skok rośnie), s. 5-46 (diagnostyka pompy)`],
  },
  A3: {
    id: 'A3', kind: 'question',
    title: 'Świeci BRAKE albo ABS — która kontrolka i co znaczy?',
    short: 'Czerwona BRAKE to hydraulika/postojowy/DRP, bursztynowa ABS to elektronika ABS. Rozróżnij je.',
    graphic: 'modulator',
    sections: [
      {
        heading: 'Dwie kontrolki, dwa światy',
        body: [
          'Kontrolka BRAKE zapala się od czujnika różnicy ciśnień w zaworze kombinowanym, wyłącznika postojowego albo modulatora BPMV; ostrzega o utracie ciśnienia, zaciągniętym postojowym lub usterce ABS (tom 1, s. 5-84). Kontrolka ABS/ANTILOCK należy do EBCM: przy zapłonie RUN ma świecić ok. 2 s i zgasnąć; świecąca stale oznacza usterkę i wyłączony ABS, a hamulec zasadniczy zwykle działa dalej (s. 5-181, 5-268).',
          'Uwaga na DRP (dynamiczne ograniczanie tyłu): krytyczna usterka DRP zapala BRAKE, niekrytyczna dopiero w połączeniu z kolejną — dlatego obie kontrolki naraz to poważniejszy sygnał (s. 5-176).',
        ],
        bullets: [
          'Najpierw: postojowy zwolniony? poziom płynu? potem skaner i kody C0xxx.',
          'Kodów ABS nie odczytasz błyskaniem i nie skasujesz odłączeniem akumulatora — tylko skaner (s. 5-176).',
          'Kontrolka BRAKE po naprawie hydrauliki gaśnie dopiero przy ok. 3100 kPa ciśnienia w przewodach (s. 5-82).',
        ],
      },
    ],
    codes: ['C0265', 'C0267', 'C0281', 'C0286', 'C0288'],
    toolNames: ['Skaner diagnostyczny z obsługą ABS GM'],
    links: [L.kody, L.schematy, L.diagnoza],
    answers: [
      { label: 'Odczytaj kody C0xxx i test systemowy', next: 'T7' },
      { label: 'Kody czujników kół', next: 'T8' },
      { label: 'Kody modulatora, pompy i EBCM', next: 'T9' },
      { label: 'Kontrolka od postojowego', next: 'A6' },
    ],
    sources: [`${GM99_1}, s. 5-82 (zawór kombinowany), s. 5-84 (kontrolki), s. 5-176, 5-181 (diagnostyka ABS)`],
  },
  A4: {
    id: 'A4', kind: 'question',
    title: 'Twardy pedał — serwo vacuum, hydroboost czy okładziny?',
    short: 'Nadmierny wysiłek: manual sprawdza pedał, okładziny, tarcze i wspomaganie — w tej kolejności.',
    sections: [
      {
        heading: 'Wspomaganie zależy od układu',
        body: [
          'Układy JB mają serwo podciśnieniowe z kolektora; JD — hydroboost zasilany z pompy wspomagania kierownicy, z akumulatorem ciśnienia na wypadek braku zasilania (tom 1, s. 5-5, 5-83). Tabela nadmiernego wysiłku zaczyna jednak od wiązania pedału, okładzin i tarcz, a dopiero potem od nieszczelności hydroboostu (s. 5-22).',
          'Test funkcjonalny hydroboostu w kontroli wstępnej: pedał ma opaść, a potem wypchnąć stopę; inaczej manual odsyła do akumulatora, który nie trzyma ładunku (s. 5-13). Syczenie lub stukanie hydroboostu przy mocnym nacisku może być normalne (s. 5-13).',
        ],
        bullets: [
          'Vacuum: wężyk i zawór zwrotny serwa, podciśnienie z kolektora.',
          'Hydroboost: poziom płynu wspomagania między ADD a FULL (s. 5-13) — to inny płyn niż DOT 3.',
          'Hamulce samoczynnie zaciągające się przy skręcie kierownicy to objaw hydroboostu (s. 5-45).',
        ],
      },
    ],
    partIds: ['serwo', 'klocki-tarcze'],
    links: [L.diagnoza, L.pojemnosci, L.rozruch],
    answers: [
      { label: 'Sprawdź wspomaganie krok po kroku', next: 'T10' },
      { label: 'Zmierz skok i wysiłek pedału', next: 'T1' },
      { label: 'Wymiana serwa / hydroboostu', next: 'R7' },
    ],
    sources: [`${GM99_1}, s. 5-5 (układy JB/JD), s. 5-13 (kontrola), s. 5-22 (nadmierny wysiłek), s. 5-83 (serwa)`],
  },
  A5: {
    id: 'A5', kind: 'question',
    title: 'Ściąga przy hamowaniu albo koło się grzeje',
    short: 'Nierówne hamowanie i tarcie: opony, łożyska, geometria, zaciski, bębny i przewody.',
    sections: [
      {
        heading: 'Nie tylko hamulce',
        body: [
          'Manual przypomina, że nierówne ciśnienie i bieżnik opon, nierówne obciążenie, luźne łożyska przednie (przechylanie tarczy) i zła geometria (caster/camber) powodują ściąganie tak samo jak hamulce (tom 1, s. 5-17). Próby rób na suchej, czystej, równej drodze; mokra lub pochylona nawierzchnia fałszuje wynik (s. 5-17).',
          'Grzanie koła po jeździe bez hamowania wskazuje tarcie: zacisk, który nie wraca, rozregulowany bęben, zaciągnięty postojowy albo zatkany wąż działający jak zawór zwrotny — ostatnie to hipoteza warsztatowa do sprawdzenia przez poluzowanie odpowietrznika i obserwację cofania tłoczka.',
        ],
        bullets: [
          'Porównaj temperaturę kół po krótkiej jeździe; gorące koło lokalizuje stronę.',
          'Sprawdź, czy po zwolnieniu pedału auto toczy się swobodnie i bez hałasu (kontrola wstępna, s. 5-13).',
        ],
      },
    ],
    partIds: ['klocki-tarcze', 'waz-przod', 'szczeski-cylinderek'],
    links: [L.diyKlocki, L.diagnoza, L.usterki],
    answers: [
      { label: 'Oględziny: zaciski, węże, wycieki', next: 'T3' },
      { label: 'Bębny i regulacja tyłu', next: 'T11' },
      { label: 'Postojowy nie zwalnia do końca', next: 'T12' },
      { label: 'Naprawa zacisków, tarcz i cylinderków', next: 'R4' },
    ],
    sources: [`${GM99_1}, s. 5-13 (kontrola), s. 5-17 (warunki zewnętrzne i próby drogowe)`],
  },
  A6: {
    id: 'A6', kind: 'question',
    title: 'Hamulec postojowy nie trzyma albo kontrolka świeci',
    short: 'Pedał postojowy, linki i szczęki w bębnach; kontrolka także od wyłącznika i DRL.',
    graphic: 'beben',
    sections: [
      {
        heading: 'Jak działa postojowy w GMT400',
        body: [
          'Większość GMT400 ma pedał postojowy z zapadką po lewej stronie kabiny, jedną linkę przednią i dwie tylne do dźwigni w bębnach; C3500HD ma osobny hamulec na wale napędowym (tom 1, s. 5-163). Wyłącznik postojowego zapala BRAKE i gasi światła dzienne DRL przy zapłonie RUN (s. 5-163).',
          'Słabe trzymanie to zwykle rozregulowane bębny, rozciągnięte lub zapieczone linki albo zużyte szczęki. Manual każe regulować linki dopiero po prawidłowym ustawieniu hamulca zasadniczego (s. 5-160).',
        ],
        bullets: [
          'Kontrolka świeci mimo zwolnionego pedału: wyłącznik postojowego, czujnik różnicy ciśnień albo zwarcie obwodu 33 — tabela manuala rozdziela te przyczyny odpinaniem złączy (s. 5-14).',
          'Po regulacji koła mają obracać się bez oporu przy zwolnionym postojowym (s. 5-161).',
        ],
      },
    ],
    partIds: ['linka-postojowego', 'szczeski-cylinderek'],
    links: [L.diagnoza, L.schematy],
    answers: [
      { label: 'Regulacja linek: 18° i bolec 3 mm', next: 'T12' },
      { label: 'Najpierw bębny zasadnicze', next: 'T11' },
      { label: 'Wymiana linek i szczęk', next: 'R8' },
      { label: 'Kontrolka BRAKE — pełna gałąź', next: 'A3' },
    ],
    sources: [`${GM99_1}, s. 5-14 (kontrolka zawsze świeci), s. 5-160–5-163 (regulacja i opis postojowego)`],
  },
  T1: {
    id: 'T1', kind: 'check', level: 'każdy',
    title: 'Test skoku pedału i poziomu płynu',
    short: 'Zimne hamulce, siła ok. 455 N, skok maks. 80 mm vacuum / 110 mm hydroboost / 102 mm cztery tarcze.',
    graphic: 'uklad',
    sections: [
      {
        heading: 'Pomiar wg manuala',
        steps: [
          'Sprawdź poziom płynu: między ADD a FULL; przy hydroboost także płyn wspomagania (s. 5-13).',
          'Silnik wyłączony: przy serwie vacuum naciśnij i zwolnij pedał 5 razy, żeby zużyć podciśnienie (s. 5-17).',
          'Zmierz odległość pedału od spodu kierownicy w spoczynku, potem przy sile ok. 455 N (100 lb, miernik J 28662) i odejmij pomiary.',
          'Porównaj: vacuum maks. 80 mm, hydroboost maks. 110 mm, cztery tarcze maks. 102 mm (s. 5-17).',
        ],
        body: [
          'W kontroli wstępnej, przy pracującym silniku i PARK, pedał ma iść równo ok. 2–3 cale i zatrzymać się twardo; po zwolnieniu wraca do normalnej wysokości (s. 5-13). Skok ponad normę odsyła do tabeli nadmiernego skoku, a nie od razu do wymiany pompy.',
        ],
      },
    ],
    values: [
      { label: 'Skok maks.', value: 'vacuum 80 mm · hydroboost 110 mm · 4 tarcze 102 mm przy 455 N', source: 'GM 1999 tom 1, s. 5-17' },
    ],
    toolNames: ['Tester płynu hamulcowego'],
    links: [L.diagnoza, L.pojemnosci],
    answers: [
      { label: 'Skok za duży — oględziny wycieków', next: 'T3' },
      { label: 'Skok OK, ale miękki — odpowietrzanie', next: 'T4' },
      { label: 'Pedał opada pod naciskiem', next: 'T2' },
      { label: 'Twardy pedał — wspomaganie', next: 'T10' },
    ],
    sources: [`${GM99_1}, s. 5-13 (kontrola wstępna), s. 5-17 (pomiar skoku)`],
  },
  T2: {
    id: 'T2', kind: 'check', level: 'z narzędziami',
    title: 'Test opadania pedału: pompa hamulcowa',
    short: 'Powolny nacisk ok. 3 mm/s przy niskim i wysokim ciśnieniu; opadanie bez wycieku = przeciek wewnętrzny.',
    sections: [
      {
        heading: 'Test niskiego ciśnienia',
        steps: [
          'Zapłon OFF: pompuj pedał 5 razy (vacuum) albo 25 razy (hydroboost), żeby usunąć wspomaganie.',
          'Naciskaj pedał powoli, ok. 3 mm na sekundę, stopniowo zwiększając siłę.',
          'Obserwuj, czy skok stopniowo rośnie, jakby pedał „uciekał” (falling away). Jeśli tak — test wysokiego ciśnienia (s. 5-46).',
        ],
      },
      {
        heading: 'Test wysokiego ciśnienia i oględziny',
        body: [
          'Ten sam powolny nacisk przy pracującym silniku sprawdza wycieki na złączach, wężach, odlewie pompy i grube przecieki wewnętrzne. Szukaj kropli płynu na ziemi, złączach i oponach; nieszczelne złącze dokręć do specyfikacji i powtórz test. Brak wycieku przy opadaniu oznacza przeciek wewnętrzny pompy — manual każe ją rozebrać/zregenerować (s. 5-46).',
          'Sprawdź też wiązanie pedału i długość popychacza oraz napęcznienie uszczelek tłoków — to ślad zanieczyszczonego płynu (s. 5-46).',
        ],
      },
    ],
    partIds: ['pompa-hamulcowa'],
    links: [L.momenty, L.diagnoza],
    answers: [
      { label: 'Opada, brak wycieku — wymiana pompy', next: 'R2' },
      { label: 'Wyciek na złączu lub przewodzie', next: 'R3' },
      { label: 'Uszczelki napęczniałe — płyn i gumy', next: 'R1' },
      { label: 'Nie opada — wróć do powietrza/bębnów', next: 'A1' },
    ],
    sources: [`${GM99_1}, s. 5-46 (diagnostyka pompy: test niski i wysoki)`],
  },
  T3: {
    id: 'T3', kind: 'check', level: 'każdy',
    title: 'Oględziny wycieków: przewody, węże, zaciski, cylinderki',
    short: 'Manual: oglądaj węże i przewody co najmniej 2 razy w roku; czysta powierzchnia pokazuje świeży wyciek.',
    sections: [
      {
        heading: 'Co i jak oglądać',
        bullets: [
          'Węże: uszkodzenia drogowe, pęknięcia, przetarcia; złącza: wycieki i uszkodzenia; mocowania na miejscu (s. 5-18).',
          'Przewody stalowe: korozja, przetarcia o elementy auta, luźne klipsy; wszystkie mocowania mają trzymać przewody z dala od ruchomych części (s. 5-46).',
          'Zaciski i cylinderki: płyn za osłonami gumowymi, mokre okładziny, nierówne zużycie klocków.',
          'Podejrzane miejsce wytrzyj do czysta — świeży płyn będzie widać od razu (s. 5-46).',
          'Uszczelniacze mostu: olej na szczękach daje słabe i nierówne hamowanie tyłu (s. 5-19).',
        ],
        body: [
          'Przy pracującym silniku, skrzyni w N i stałym nacisku na pedał obejrzyj cały układ; potem sprawdź poziom w zbiorniczku. Nawet przy wysokim poziomie mogą istnieć małe wycieki (s. 5-17).',
        ],
      },
    ],
    partIds: ['waz-przod', 'przewod-stalowy', 'szczeski-cylinderek'],
    toolNames: ['Podnośnik i podstawki warsztatowe'],
    links: [L.diyKlocki, L.usterki],
    answers: [
      { label: 'Wyciek przewodu lub węża — naprawa', next: 'R3' },
      { label: 'Cieknący zacisk/cylinderek', next: 'R4' },
      { label: 'Sucho — odpowietrzanie', next: 'T4' },
      { label: 'Sucho, a pedał opada — pompa', next: 'T2' },
    ],
    sources: [`${GM99_1}, s. 5-17–5-19 (wycieki, oględziny), s. 5-46 (diagnostyka przewodów i węży)`],
  },
  T4: {
    id: 'T4', kind: 'check', level: 'z narzędziami',
    title: 'Odpowietrzanie ręczne: kolejność i rytm 15 s',
    short: 'Prawy tył → lewy tył → prawy przód → lewy przód. Poziom płynu pilnuj cały czas.',
    graphic: 'odpowietrzanie',
    sections: [
      {
        heading: 'Kiedy odpowietrzać wszystkie koła',
        body: [
          'Wszystkie cztery, gdy powietrze weszło przez niski poziom płynu albo odpinano przewody przy pompie lub zaworze kombinowanym. Gdy odpięto przewód przy jednym kole — tylko to koło. Pompę po demontażu odpowietrz na stole przed montażem (s. 5-57, 5-64).',
        ],
      },
      {
        heading: 'Procedura ręczna',
        steps: [
          'Serwo vacuum: przy wyłączonym zapłonie naciśnij hamulec kilka razy, żeby zużyć podciśnienie.',
          'Uzupełnij zbiorniczek DOT 3 GM 12377967 i utrzymuj poziom przez całe odpowietrzanie.',
          'Powietrze w pompie: odpinaj kolejno przedni i tylny przewód pompy, powoli naciskaj pedał, dokręcaj złączkę przed zwolnieniem pedału, czekaj 15 s; powtarzaj do czystego płynu (s. 5-65).',
          'Modulator BPMV wymieniony albo podejrzane powietrze w środku: najpierw ABS bleed (węzeł T6).',
          'Na kołach w kolejności prawy tył, lewy tył, prawy przód, lewy przód: wężyk na odpowietrznik, koniec zanurzony w czystym DOT 3, jeden powolny nacisk i trzymaj, poluzuj odpowietrznik, dokręć 13 N·m, powoli zwolnij pedał, czekaj 15 s; powtarzaj do braku powietrza (s. 5-65).',
          'Na końcu sprawdź twardość pedału i kontrolkę BRAKE; miękki pedał lub kontrolka = powtórz odpowietrzanie (s. 5-65).',
        ],
      },
    ],
    values: [
      { label: 'Odpowietrzniki', value: '13 N·m (110 lb in); przerwa 15 s między ruchami pedału', source: 'GM 1999 tom 1, s. 5-65' },
    ],
    partIds: ['plyn-dot3'],
    toolNames: ['Klucz do odpowietrzników + wężyk i pojemnik'],
    links: [L.diyOdpowietrzanie, L.momenty],
    answers: [
      { label: 'Pedał twardy — weryfikacja końcowa', next: 'R9' },
      { label: 'Nadal miękki — ABS bleed modulatora', next: 'T6' },
      { label: 'Nadal miękki — ciśnieniowo/płukanie', next: 'T5' },
      { label: 'Płyn ciemny/zanieczyszczony', next: 'R1' },
    ],
    sources: [`${GM99_1}, s. 5-64–5-65 (odpowietrzanie ręczne), s. 5-57 (bench bleeding pompy)`],
  },
  T5: {
    id: 'T5', kind: 'check', level: 'z narzędziami',
    title: 'Odpowietrzanie ciśnieniowe i płukanie układu',
    short: '140–170 kPa z odpowietrzacza membranowego; płucz do czystego płynu na każdym odpowietrzniku.',
    graphic: 'odpowietrzanie',
    sections: [
      {
        heading: 'Ciśnieniowo wg manuala',
        steps: [
          'Użyj odpowietrzacza membranowego — gumowa membrana między powietrzem a płynem chroni przed wilgocią i olejem.',
          'Zbiornik odpowietrzacza min. 2/3 płynu, ciśnienie 140–170 kPa (20–25 psi); odpowietrz sam zbiornik po każdym dolaniu.',
          'Adapter na zbiorniczek pompy (manualowy J 29567); modulator z powietrzem odpowietrz najpierw procedurą ABS.',
          'Ta sama kolejność kół; odpowietrznik otwarty min. 3/4 obrotu, aż płyn pójdzie bez powietrza; dokręć 13 N·m (s. 5-66).',
        ],
      },
      {
        heading: 'Płukanie',
        body: [
          'Płukanie to przepychanie nowego płynu do chwili, aż na każdym odpowietrzniku wyjdzie czysty; odpowietrznik otwarty 1,5 obrotu, poziom w zbiorniczku sprawdzany po każdym kole (s. 5-67). Manual każe płukać przy nowych częściach hydraulicznych, podejrzeniu zanieczyszczenia, nieznanym płynie i obecności oleju mineralnego (s. 5-83).',
          'Uwaga: podciśnieniowe, ciśnieniowe i grawitacyjne odpowietrzanie manual dopuszcza tylko do hamulca zasadniczego — modulator wymaga procedury ABS (s. 5-251).',
        ],
      },
    ],
    partIds: ['plyn-dot3'],
    toolNames: ['Zestaw do odpowietrzania ciśnieniowego', 'Tester płynu hamulcowego'],
    links: [L.diyOdpowietrzanie, L.pojemnosci],
    answers: [
      { label: 'Pedał twardy — weryfikacja', next: 'R9' },
      { label: 'Powietrze wraca — modulator ABS', next: 'T6' },
      { label: 'Zanieczyszczenie — wymiana gum', next: 'R1' },
    ],
    sources: [`${GM99_1}, s. 5-66 (ciśnieniowe), s. 5-67 (płukanie), s. 5-83 (kiedy płukać), s. 5-251 (ograniczenie metod)`],
  },
  T6: {
    id: 'T6', kind: 'check', level: 'warsztat',
    title: 'ABS bleed: powietrze w modulatorze BPMV',
    short: 'Dwuosobowe odpowietrzanie + Automated Bleed skanerem, potem jeszcze raz wszystkie koła.',
    graphic: 'modulator',
    sections: [
      {
        heading: 'Kiedy zwykłe odpowietrzanie nie wystarczy',
        body: [
          'Procedura ABS obowiązuje przy nowym EHCU/BPMV i gdy powietrze jest uwięzione w korpusie zaworów modulatora. Manual ostrzega: nie jeździj, dopóki pedał nie jest twardy; płynu z odpowietrzania nie używaj ponownie (tom 1, s. 5-251).',
        ],
      },
      {
        heading: 'Procedura',
        steps: [
          'Unieś i podeprzyj auto; zacznij od prawego tylnego koła, wężyk zanurzony w czystym DOT 3.',
          'Odpowietrznik otwarty 1/2–1 obrót; pomocnik powoli wciska pedał do końca, Ty dokręcasz odpowietrznik przy wciśniętym pedale.',
          'Zwolnij pedał i czekaj 10–15 s na powrót tłoków pompy; powtórz na pozostałych kołach do czystego płynu bez powietrza.',
          'Może zejść ponad pół litra na koło — sprawdzaj poziom co 4–6 ruchów pedału, żeby nie zapowietrzyć układu od nowa.',
          'Wciśnij pedał mocno i uruchom skanerem Automated Bleed raz (poniżej 15 000 lb GVW) albo Function Test cztery razy (powyżej), zwalniając pedał między testami.',
          'Odpowietrz wszystkie koła jeszcze raz i oceń pedał przed jazdą; powtarzaj do prawidłowego czucia (s. 5-251).',
        ],
      },
    ],
    partIds: ['plyn-dot3', 'bpmv'],
    toolNames: ['Skaner diagnostyczny z obsługą ABS GM', 'Klucz do odpowietrzników + wężyk i pojemnik'],
    links: [L.diyOdpowietrzanie, L.kody],
    answers: [
      { label: 'Pedał twardy — weryfikacja końcowa', next: 'R9' },
      { label: 'Kody modulatora/pompy po bleedzie', next: 'T9' },
      { label: 'Modulator do wymiany', next: 'R6' },
    ],
    sources: [`${GM99_1}, s. 5-251 (ABS Bleed Procedure)`],
  },
  T7: {
    id: 'T7', kind: 'check', level: 'z narzędziami',
    title: 'Kody C0xxx: test systemowy ABS i kasowanie',
    short: 'Tylko skaner. Kontrolka ABS ok. 2 s przy RUN, zasilanie 10–15 V, masa 0–2 Ω.',
    graphic: 'modulator',
    sections: [
      {
        heading: 'Test systemowy krok po kroku',
        steps: [
          'Złącza EBCM na miejscu, skaner podłączony, zapłon RUN: czy EBCM odpowiada? Brak komunikacji idzie w zasilania i masy.',
          'Odczytaj kody bieżące i historyczne; są kody — idź do listy DTC (s. 5-183).',
          'Brak kodów: zapłon OFF 10 s, potem RUN — kontrolka ABS ma świecić ok. 2 s i zgasnąć (s. 5-181).',
          'Brak komunikacji: napięcie na terminalu A złącza 10-pin EBCM 10–15 V, rezystancja masy terminala J do akumulatora 0–2 Ω; sprawdź bezpiecznik BRAKE 18 i obwody 441/150 (s. 5-181–5-182).',
        ],
      },
      {
        heading: 'Rodzaje usterek i kasowanie',
        body: [
          'EBCM rozróżnia usterki zatrzaskiwane na stałe (moduł do wymiany), do wyłączenia zapłonu, tylko na czas warunku oraz informacyjne bez wyłączania ABS; osobno krytyczne i niekrytyczne dla DRP (s. 5-176). Historia trzyma dane ostatnich 12 zdarzeń: kod, liczbę wystąpień, cykle zapłonu, prędkość i stan 4WD (s. 5-176).',
          'Kasowanie tylko skanerem, po naprawie; odłączenie akumulatora ani EBCM kodów nie kasuje (s. 5-176). Większość usterek przerywanych to złącza i wiązka, nie moduł (s. 5-176).',
        ],
      },
    ],
    codes: ['C0221', 'C0235', 'C0241', 'C0265', 'C0267', 'C0271', 'C0281'],
    toolNames: ['Skaner diagnostyczny z obsługą ABS GM', 'Multimetr cyfrowy'],
    links: [L.kody, L.schematy],
    answers: [
      { label: 'Kody C0221–C0238: czujniki kół', next: 'T8' },
      { label: 'Kody C0241–C0288: modulator i EBCM', next: 'T9' },
      { label: 'Brak kodów, kontrolka świeci', next: 'A3' },
      { label: 'Po naprawie: weryfikacja', next: 'R9' },
    ],
    sources: [`${GM99_1}, s. 5-176 (autodiagnostyka i kasowanie), s. 5-181–5-183 (test systemowy i lista DTC)`],
  },
  T8: {
    id: 'T8', kind: 'check', level: 'z narzędziami',
    title: 'Czujniki prędkości kół: kody C0221–C0238',
    short: 'Przerwa, brak sygnału, sygnał niestabilny. Rezystancja, szczelina, korozja i pierścień zębaty.',
    graphic: 'czujnik',
    sections: [
      {
        heading: 'Mapa kodów czujników',
        bullets: [
          'C0221/C0222/C0223 — prawy przód: przerwa obwodu / brak sygnału / sygnał niestabilny.',
          'C0225/C0226/C0227 — lewy przód: przerwa / brak / niestabilny.',
          'C0229 — zanik sygnałów przednich; C0235/C0236/C0237 — tył (VSS): przerwa / brak / niestabilny, osobne tabele benzyna i diesel.',
          'C0238 — niezgodność prędkości kół (np. różne rozmiary opon); kalibracja rozmiaru opon w EBCM ma znaczenie (s. 5-268).',
        ],
      },
      {
        heading: 'Pomiary i oględziny',
        body: [
          'Czujnik to cewka przy pierścieniu zębatym: sygnał AC rośnie z prędkością, a amplituda zależy od szczeliny między czujnikiem a pierścieniem; uszkodzony ząb fałszuje sygnał (s. 5-184, 5-268). Rezystancja S4WD: ok. 855–1230 Ω przy 5–43 °C czujnika (nie powietrza); C3500HD ma inne wartości (s. 5-185).',
          'Usterki przerywane: słaby styk, przetarta izolacja, przerwany przewód w izolacji, cofnięte terminale. Kontrolka tylko w wilgoci (deszcz, myjnia) wskazuje wodę w obwodzie czujnika — manual testuje to spryskaniem 5% roztworem soli i jazdą ponad 24 km/h przez min. 30 s (s. 5-185). Korozja terminali czujnika oznacza jego wymianę (s. 5-185).',
        ],
      },
    ],
    codes: ['C0221', 'C0222', 'C0223', 'C0225', 'C0226', 'C0227', 'C0229', 'C0235', 'C0236', 'C0237', 'C0238'],
    values: [
      { label: 'Rezystancja WSS S4WD', value: '855–1230 Ω przy 5–43 °C; 702–1060 Ω przy −40…4 °C', source: 'GM 1999 tom 1, s. 5-185' },
    ],
    partIds: ['czujnik-abs'],
    toolNames: ['Multimetr cyfrowy', 'Skaner diagnostyczny z obsługą ABS GM'],
    links: [L.diyCzujnikAbs, L.kody, L.naped],
    answers: [
      { label: 'Czujnik do wymiany', next: 'R5' },
      { label: 'Wiązka/złącze — naprawa i retest', next: 'T7' },
      { label: 'Kod tyłu C0235–C0237: VSS i napęd', next: 'T9' },
    ],
    sources: [`${GM99_1}, s. 5-183 (lista DTC), s. 5-184–5-185 (C0221, rezystancje, wilgoć), s. 5-268 (czujniki i kalibracja opon)`],
  },
  T9: {
    id: 'T9', kind: 'check', level: 'warsztat',
    title: 'Modulator, pompa i EBCM: kody C0241–C0288',
    short: 'Zawory kanałów, przekaźnik, silnik pompy, czas upustu, EBCM, wyłącznik stop i kontrolki.',
    graphic: 'modulator',
    sections: [
      {
        heading: 'Mapa kodów modulatora',
        bullets: [
          'C0241–C0254 — obwody zaworów sterujących EBCM (izolujące i upustowe kanałów).',
          'C0265/C0266 — obwód przekaźnika EBCM; C0267/C0268 — silnik pompy: przerwa/zwarcie.',
          'C0269/C0274 — nadmierny czas upustu/izolacji (dump/isolation): hydraulika nie reaguje jak powinna.',
          'C0271–C0273 — usterka wewnętrzna EBCM; C0281 — obwód wyłącznika hamulca (stop).',
          'C0286/C0288 — obwody kontrolek ABS i BRAKE zwarte do B+.',
        ],
        body: [
          'Zanim wymienisz moduł, manual każe wykluczyć zasilania, masy i złącza: większość usterek przerywanych to połączenia (s. 5-176, 5-181). Przy kodach zaworów i pompy sprawdź też, czy w modulatorze nie ma powietrza i czy płyn nie jest zanieczyszczony — to hipoteza do potwierdzenia ABS bleedem i oględzinami płynu, nie pewnik.',
        ],
      },
    ],
    codes: ['C0241', 'C0265', 'C0266', 'C0267', 'C0268', 'C0269', 'C0271', 'C0274', 'C0281', 'C0286', 'C0288'],
    partIds: ['ebcm', 'bpmv'],
    toolNames: ['Skaner diagnostyczny z obsługą ABS GM', 'Multimetr cyfrowy'],
    links: [L.kody, L.diyStop, L.schematy],
    answers: [
      { label: 'ABS bleed po pracach przy modulatorze', next: 'T6' },
      { label: 'Wymiana EBCM / BPMV', next: 'R6' },
      { label: 'Wyłącznik stop C0281', next: 'R6' },
      { label: 'Zasilania i masy EBCM', next: 'T7' },
    ],
    sources: [`${GM99_1}, s. 5-183 (lista DTC), s. 5-176 (usterki przerywane), s. 5-267–5-269 (budowa EHCU)`],
  },
  T10: {
    id: 'T10', kind: 'check', level: 'z narzędziami',
    title: 'Wspomaganie: serwo vacuum kontra hydroboost',
    short: 'Ustal układ JB/JD, sprawdź podciśnienie albo płyn wspomagania i akumulator hydroboostu.',
    sections: [
      {
        heading: 'Serwo vacuum (JB)',
        body: [
          'Serwo tandemowe: przy zwolnionym pedale podciśnienie po obu stronach membran, przy hamowaniu powietrze atmosferyczne po jednej stronie daje wspomaganie. Zasilanie wężykiem z kolektora przez zawór zwrotny na serwie (tom 1, s. 5-83). Pęknięty wężyk, nieszczelny zawór zwrotny albo brak podciśnienia silnika dają twardy pedał — sprawdź wężyk i zawór przed wymianą serwa.',
        ],
      },
      {
        heading: 'Hydroboost (JD)',
        body: [
          'Hydroboost bierze ciśnienie z pompy wspomagania kierownicy; trzy węże: zasilanie z pompy, do przekładni kierowniczej i powrót (s. 5-83–5-84). Kontrola wstępna: poziom płynu wspomagania ADD–FULL i test funkcjonalny — pedał opada i wypycha stopę; inaczej akumulator nie trzyma ładunku (s. 5-13). Wyciek przy otworze wentylacyjnym od kabiny to uszczelka popychacza, między pompą hamulcową a serwem — uszczelka tłoka mocy; w obu przypadkach manual każe wymienić hydroboost (s. 5-46).',
          'Płyny są niekompatybilne: DOT 3 w hamulcach, płyn wspomagania w hydroboostcie; kontakt niszczy uszczelki. Osobne pojemniki, umyte ręce między pracami (s. 5-84).',
        ],
      },
    ],
    partIds: ['serwo'],
    links: [L.pojemnosci, L.rpo, L.diagnoza],
    answers: [
      { label: 'Serwo/hydroboost do wymiany', next: 'R7' },
      { label: 'Okładziny i tarcze najpierw', next: 'R4' },
      { label: 'Skok pedału poza normą', next: 'T1' },
    ],
    sources: [`${GM99_1}, s. 5-13 (kontrola i test hydroboostu), s. 5-46 (wycieki uszczelek), s. 5-83–5-84 (opis serw i płynów)`],
  },
  T11: {
    id: 'T11', kind: 'check', level: 'z narzędziami',
    title: 'Bębny tył: leading/trailing kontra duo-servo i regulacja',
    short: 'Typ zależy od GVW. Po wymianie szczęk regulacja ręczna: opór, potem cofnij 20 zębów.',
    graphic: 'beben',
    sections: [
      {
        heading: 'Które bębny masz',
        body: [
          'Leading/trailing: auta do 6450 lb GVW (bez pakietu policyjnego), bęben 254×57 mm w układach JB5/JD5; duo-servo: od 6600 lb GVW, 284×70 mm (JB6/JD6) albo 331,5×64 mm (JB7/JD7/JB8) (tom 1, s. 5-5, 5-141). Regulacja jest automatyczna przy hamowaniu, ale po wymianie okładzin manual wymaga regulacji ręcznej (s. 5-141).',
        ],
      },
      {
        heading: 'Regulacja ręczna',
        steps: [
          'Zdejmij zaślepkę otworu regulacyjnego w tarczy kotwicznej.',
          'Kręć regulatorem, aż koło da się obracać ręką z lekkim oporem; opór równy na obu kołach.',
          'Leading/trailing: cofnij regulator o 20 zębów; po ok. 10 zębach tarcie ma zniknąć — ciężki opór dalej wskazuje linki postojowego (s. 5-141).',
          'Załóż zaślepkę i sprawdź regulację postojowego (węzeł T12).',
        ],
        body: [
          'Rozregulowane bębny to klasyczna przyczyna dużego skoku pedału i słabego postojowego — manual stawia je przed pompą w tabeli objawów (s. 5-18).',
        ],
      },
    ],
    partIds: ['szczeski-cylinderek'],
    toolNames: ['Podnośnik i podstawki warsztatowe'],
    links: [L.rpo, L.diagnoza],
    answers: [
      { label: 'Regulacja postojowego po bębnach', next: 'T12' },
      { label: 'Szczęki/cylinderki do wymiany', next: 'R4' },
      { label: 'Skok nadal duży — odpowietrzanie', next: 'T4' },
    ],
    sources: [`${GM99_1}, s. 5-5 (rozmiary układów), s. 5-141 (regulacja i opis bębnów), s. 5-18 (tabela skoku)`],
  },
  T12: {
    id: 'T12', kind: 'check', level: 'z narzędziami',
    title: 'Regulacja postojowego: 18°, bolec 3 mm, wyrównywacz',
    short: 'Najpierw hamulec zasadniczy. Potem pedał na 18°, nakrętka do umiarkowanego oporu kół.',
    graphic: 'beben',
    sections: [
      {
        heading: 'Procedura (poza C3500HD)',
        steps: [
          'Upewnij się, że hamulec zasadniczy i bębny są prawidłowo wyregulowane (węzeł T11).',
          'Unieś i podeprzyj auto; poluzuj nakrętkę regulacyjną na wyrównywaczu linek.',
          'Wciśnij pedał postojowy o 18°: włóż bolec 3 mm (0,125 in) w otwór ustalający pedału i dociskaj, aż bolec oprze się o kołnierz.',
          'Dokręcaj nakrętkę wyrównywacza, aż koła będą obracać się do przodu z umiarkowanym oporem.',
          'Zwolnij postojowy: koła mają obracać się bez oporu; opuść auto (s. 5-160–5-161).',
        ],
        body: [
          'C3500HD z hamulcem na wale ma inną procedurę z wagą sprężynową J 35999 i naciągiem 222 N (50 lb) (s. 5-161–5-162) — nie mieszaj procedur.',
        ],
      },
    ],
    values: [
      { label: 'Regulacja postojowego', value: 'pedał 18°, bolec 3 mm, umiarkowany opór przy zaciągniętym, brak oporu po zwolnieniu', source: 'GM 1999 tom 1, s. 5-160–5-161' },
    ],
    partIds: ['linka-postojowego'],
    toolNames: ['Podnośnik i podstawki warsztatowe'],
    links: [L.diagnoza, L.momenty],
    answers: [
      { label: 'Trzyma i zwalnia — weryfikacja', next: 'R9' },
      { label: 'Linki zapieczone/zerwane — wymiana', next: 'R8' },
      { label: 'Bębny do ustawienia najpierw', next: 'T11' },
    ],
    sources: [`${GM99_1}, s. 5-160–5-162 (regulacja postojowego i C3500HD)`],
  },
  R1: {
    id: 'R1', kind: 'solution', level: 'z narzędziami',
    title: 'Płyn DOT 3: wymiana, płukanie, zanieczyszczenie',
    short: 'Nowy DOT 3 z zamkniętej butelki. Napęczniałe gumy = wymiana wszystkich elementów gumowych.',
    sections: [
      {
        heading: 'Zasady płynu',
        bullets: [
          'DOT 3 GM 12377967 lub równoważny; przechowuj zamknięty, nie używaj płynu z otwartego pojemnika ani z odpowietrzania (s. 5-82, 5-251).',
          'Wilgoć obniża temperaturę wrzenia i powoduje korozję oraz niszczenie gum (s. 5-82).',
          'Nie przepełniaj zbiorniczka — płyn rozszerza się od ciepła hamulców (s. 5-82).',
          'Płyn wspomagania w hamulcach albo DOT 3 we wspomaganiu niszczy uszczelki; ślady to napęczniałe uszczelki pompy, osłony cylinderków i zacisków oraz membrana zbiorniczka (s. 5-83).',
        ],
      },
      {
        heading: 'Gdy płyn jest zanieczyszczony',
        body: [
          'Przy zniszczonych gumach manual każe wymienić wszystkie części gumowe łącznie z wężami oraz okładziny zanieczyszczone płynem. Gdy uszczelki pompy są dobre, sprawdź wycieki i przegrzewanie, a układ przepłucz do czystego płynu na każdym odpowietrzniku (s. 5-83, 5-67).',
        ],
      },
    ],
    partIds: ['plyn-dot3', 'waz-przod'],
    toolNames: ['Tester płynu hamulcowego', 'Zestaw do odpowietrzania ciśnieniowego'],
    links: [L.pojemnosci, L.diyOdpowietrzanie],
    answers: [
      { label: 'Płukanie krok po kroku', next: 'T5' },
      { label: 'Weryfikacja po wymianie płynu', next: 'R9' },
    ],
    sources: [`${GM99_1}, s. 5-64, 5-82–5-84 (płyn i zanieczyszczenie), s. 5-67 (płukanie)`],
  },
  R2: {
    id: 'R2', kind: 'solution', level: 'z narzędziami',
    title: 'Pompa hamulcowa: wymiana i bench bleeding',
    short: 'Odpowietrz pompę na stole przed montażem. Nakrętki 27 N·m, przy vacuum 30 N·m.',
    sections: [
      {
        heading: 'Bench bleeding przed montażem',
        steps: [
          'Zaślep otwory wylotowe, zamocuj pompę w imadle lekko przodem w dół i napełnij zbiorniczek czystym DOT 3.',
          'Wciskaj tłok pierwotny ok. 25 mm kilka razy gładkim narzędziem o zaokrąglonym końcu; skok będzie krótszy, dopóki uchodzi powietrze.',
          'Przechyl pompę lekko przodem w górę i powtórz, aż powietrze przestanie uchodzić (s. 5-57).',
        ],
        body: [
          'Bench bleeding skraca odpowietrzanie całego układu po montażu (s. 5-57, 5-64). Po podłączeniu przewodów odpowietrz wszystkie koła, a przy powietrzu w modulatorze także ABS bleed.',
        ],
      },
      {
        heading: 'Dobór i momenty',
        bullets: [
          'Dobieraj pompę po układzie JB/JD, typie serwa i VIN; wersje vacuum mają quick take-up (s. 5-82).',
          'Nakrętki pompy 27 N·m, przy serwie vacuum 30 N·m; złączki przewodów 24 N·m (s. 5-5).',
          'Identyfikacja pompy Delphi jest wybita na froncie korpusu: kod budowy, rok i dzień produkcji (s. 5-82).',
        ],
      },
    ],
    partIds: ['pompa-hamulcowa', 'pompa-18m1492', 'plyn-dot3'],
    toolNames: ['Klucz dynamometryczny ok. 5–50 N·m'],
    links: [L.momenty, L.diyOdpowietrzanie],
    answers: [
      { label: 'Odpowietrzanie po montażu pompy', next: 'T4' },
      { label: 'ABS bleed, gdy pedał nadal miękki', next: 'T6' },
      { label: 'Weryfikacja końcowa', next: 'R9' },
    ],
    sources: [`${GM99_1}, s. 5-5 (momenty), s. 5-57 (bench bleeding), s. 5-82 (opis pompy)`],
  },
  R3: {
    id: 'R3', kind: 'solution', level: 'z narzędziami',
    title: 'Przewody stalowe i węże elastyczne',
    short: 'Tylko rura stalowa dwuścienna, oryginalne mocowania, 6 mm odstępu, złączki 24 N·m.',
    sections: [
      {
        heading: 'Zasady wymiany przewodów',
        bullets: [
          'Zawsze rura stalowa dwuścienna; inna może spowodować awarię hamulców (s. 5-61).',
          'Prowadź i mocuj jak oryginał, z oryginalnymi elementami w oryginalnych miejscach; 6 mm odstępu między równoległymi przewodami (s. 5-61).',
          'Złączki przewodów 24 N·m, klipsy przewodów 17 N·m, wąż przedni do zacisku 44 N·m (s. 5-5).',
          'Po wymianie przewodu przy kole odpowietrz to koło; przy pompie/zaworze — wszystkie (s. 5-64).',
        ],
        body: [
          'Węże wymieniaj przy pęknięciach, przetarciach i wyciekach; oględziny co najmniej dwa razy w roku (s. 5-18). Spuchnięty wąż potrafi działać jak zawór zwrotny i trzymać zacisk — hipoteza warsztatowa: sprawdź, czy poluzowanie odpowietrznika uwalnia koło.',
        ],
      },
    ],
    partIds: ['przewod-stalowy', 'waz-przod', 'plyn-dot3'],
    toolNames: ['Zestaw do zarabiania przewodów hamulcowych', 'Klucz dynamometryczny ok. 5–50 N·m'],
    links: [L.momenty, L.diyOdpowietrzanie],
    answers: [
      { label: 'Odpowietrzanie po wymianie', next: 'T4' },
      { label: 'Weryfikacja końcowa', next: 'R9' },
    ],
    sources: [`${GM99_1}, s. 5-5 (momenty), s. 5-18 (oględziny), s. 5-61 (wymiana przewodów), s. 5-64 (zakres odpowietrzania)`],
  },
  R4: {
    id: 'R4', kind: 'solution', level: 'z narzędziami',
    title: 'Zaciski, klocki, tarcze, szczęki i cylinderki',
    short: 'Okładziny zużyte, zanieczyszczone lub zeszklenie wymieniaj; tarcze poniżej minimum wymieniaj, nie tocz.',
    sections: [
      {
        heading: 'Decyzje przy okładzinach i tarczach',
        bullets: [
          'Klocki/szczęki: nadmierne lub nierówne zużycie, zanieczyszczenie, zeszklenie, zły materiał — wymiana (s. 5-18).',
          'Tarcze: gorące plamy, rysy, rowki, nadmierne bicie boczne — przetoczenie tylko, jeśli grubość po obróbce nie spadnie poniżej minimum refinishing; inaczej wymiana (s. 5-18–5-19).',
          'Cieknące zaciski i cylinderki wymieniaj; mokre okładziny zawsze do wymiany (s. 5-19, 5-83).',
          'Brakujące lub luźne mocowania zacisków/bębnów napraw przed dalszą diagnostyką skoku (s. 5-19).',
        ],
        body: [
          'Rozmiary zależą od układu: tarcze 295 albo 319 mm, bębny 254×57, 284×70 albo 331,5×64 mm (s. 5-5) — zmierz i sprawdź RPO przed zamówieniem. Po wymianie szczęk regulacja bębnów i postojowego jest obowiązkowa.',
        ],
      },
    ],
    partIds: ['klocki-tarcze', 'szczeski-cylinderek', 'plyn-dot3'],
    toolNames: ['Podnośnik i podstawki warsztatowe', 'Klucz dynamometryczny ok. 5–50 N·m'],
    links: [L.diyKlocki, L.rpo, L.momenty],
    answers: [
      { label: 'Regulacja bębnów po szczękach', next: 'T11' },
      { label: 'Odpowietrzanie po zaciskach/cylinderkach', next: 'T4' },
      { label: 'Weryfikacja końcowa', next: 'R9' },
    ],
    sources: [`${GM99_1}, s. 5-5 (rozmiary), s. 5-18–5-19 (okładziny, tarcze, wycieki w tabeli skoku)`],
  },
  R5: {
    id: 'R5', kind: 'solution', level: 'z narzędziami',
    title: 'Czujnik prędkości koła: wymiana',
    short: 'S4WD 18 N·m, RWD 26 N·m. Korozja złącza = nowy czujnik; sprawdź pierścień i szczelinę.',
    graphic: 'czujnik',
    sections: [
      {
        heading: 'Wymiana i kontrola otoczenia',
        bullets: [
          'Dobieraj czujnik do RWD albo S4WD i strony; moment śrub: S4WD 18 N·m, RWD 26 N·m (s. 5-164).',
          'Obejrzyj pierścień zębaty: brakujący lub uszkodzony ząb fałszuje sygnał (s. 5-268).',
          'Prowadzenie i mocowanie wiązki czujnika ma znaczenie — źle poprowadzona zbiera zakłócenia i daje fałszywe sygnały (s. 5-267).',
          'Po wymianie skasuj kody skanerem i zrób jazdę próbną; kontrolka ABS ma zgasnąć po teście ok. 2 s przy RUN (s. 5-176, 5-181).',
        ],
      },
    ],
    codes: ['C0221', 'C0225'],
    partIds: ['czujnik-abs'],
    toolNames: ['Multimetr cyfrowy', 'Skaner diagnostyczny z obsługą ABS GM'],
    links: [L.diyCzujnikAbs, L.kody, L.momenty],
    answers: [
      { label: 'Pomiary czujnika przed wymianą', next: 'T8' },
      { label: 'Weryfikacja po naprawie ABS', next: 'R9' },
    ],
    sources: [`${GM99_1}, s. 5-164 (momenty), s. 5-185 (korozja), s. 5-267–5-268 (wiązka, pierścień)`],
  },
  R6: {
    id: 'R6', kind: 'solution', level: 'warsztat',
    title: 'EBCM, BPMV i zawór kombinowany: wymiana',
    short: 'Nowe śruby T-25 5 N·m na krzyż, bez RTV, nowe rurki transferowe, kalibracja opon, ABS bleed.',
    graphic: 'modulator',
    sections: [
      {
        heading: 'EBCM osobno',
        steps: [
          'Odłącz ujemną klemę; wykręć cztery śruby T-25 mocujące EBCM do BPMV — nie podważaj modułu narzędziem.',
          'Odsuń EBCM na tyle, by odpiąć cztery złącza; zdejmij moduł.',
          'Montaż na nowych śrubach, 5 N·m na krzyż; bez RTV ani uszczelniacza na uszczelce i powierzchniach.',
          'Podłącz akumulator i ustaw kalibrację rozmiaru opon skanerem; wróć do testu systemowego ABS (s. 5-252).',
        ],
      },
      {
        heading: 'BPMV / cały EHCU',
        bullets: [
          'Rurki transferowe między zaworem kombinowanym a BPMV zawsze nowe; zawór dokręć 8, potem 16 N·m (s. 5-253–5-254).',
          'BPMV do wspornika 9 N·m, EHCU do ramy 12 N·m w procedurze; adaptery rurek: tabela 31 N·m, procedura 30 N·m — rozbieżność manuala, nie przekraczaj niższej wartości bez powodu.',
          'Po wymianie obowiązkowy ABS bleed dwuosobowy + Automated Bleed i ponowne odpowietrzenie kół (s. 5-251).',
          'Wyłącznik stop (C0281) nie ma regulacji — trzyma go jeden zaczep przy popychaczu (s. 5-82).',
        ],
      },
    ],
    codes: ['C0265', 'C0267', 'C0271', 'C0281'],
    partIds: ['ebcm', 'bpmv', 'zawor-kombinowany'],
    toolNames: ['Skaner diagnostyczny z obsługą ABS GM', 'Klucz dynamometryczny ok. 5–50 N·m'],
    links: [L.kody, L.diyStop, L.momenty],
    answers: [
      { label: 'ABS bleed po wymianie modulatora', next: 'T6' },
      { label: 'Test systemowy i kody', next: 'T7' },
      { label: 'Weryfikacja końcowa', next: 'R9' },
    ],
    sources: [`${GM99_1}, s. 5-164 (momenty), s. 5-251 (ABS bleed), s. 5-252–5-254 (EBCM i BPMV), s. 5-82 (wyłącznik stop)`],
  },
  R7: {
    id: 'R7', kind: 'solution', level: 'warsztat',
    title: 'Serwo vacuum / hydroboost: wymiana',
    short: 'Najpierw wężyk i zawór zwrotny albo poziom płynu wspomagania; wymiana serwa na końcu.',
    sections: [
      {
        heading: 'Zanim wymienisz serwo',
        bullets: [
          'Vacuum: wężyk z kolektora, zawór zwrotny w tulei serwa, podciśnienie silnika (s. 5-83).',
          'Hydroboost: poziom płynu wspomagania, wycieki węży zasilania/powrotu, test akumulatora ciśnienia (s. 5-13).',
          'Wyciek przy wentylacji od kabiny albo między pompą hamulcową a hydroboostem = wymiana hydroboostu wg manuala (s. 5-46).',
          'Momenty: nakrętki mocowania serwa 36 N·m, pompa hamulcowa 27/30 N·m (s. 5-5).',
        ],
        body: [
          'Prace przy hydroboostcie trzymaj z dala od prac hamulcowych: inne płyny, inne pojemniki, umyte ręce (s. 5-84). Po wymianie serwa sprawdź skok pedału i odpowietrz układ, jeśli otwierałeś hydraulikę.',
        ],
      },
    ],
    partIds: ['serwo', 'plyn-dot3'],
    toolNames: ['Klucz dynamometryczny ok. 5–50 N·m'],
    links: [L.momenty, L.pojemnosci],
    answers: [
      { label: 'Test wspomagania przed wymianą', next: 'T10' },
      { label: 'Weryfikacja końcowa', next: 'R9' },
    ],
    sources: [`${GM99_1}, s. 5-5 (momenty), s. 5-13 (test), s. 5-46 (wycieki), s. 5-83–5-84 (opis i płyny)`],
  },
  R8: {
    id: 'R8', kind: 'solution', level: 'z narzędziami',
    title: 'Linki i szczęki postojowego: wymiana',
    short: 'Zapieczona linka nie zwolni bębna. Po wymianie regulacja bębnów, potem linek 18°.',
    graphic: 'beben',
    sections: [
      {
        heading: 'Wymiana i kolejność prac',
        bullets: [
          'Linki: przednia od pedału do łącznika oraz dwie tylne od wyrównywacza do dźwigni w bębnach (s. 5-163).',
          'Po wymianie linek regulacja jest obowiązkowa; najpierw hamulec zasadniczy i bębny (s. 5-160).',
          'Szczęki zanieczyszczone płynem lub olejem z uszczelniacza mostu wymień i usuń źródło wycieku (s. 5-19, 5-83).',
          'Kontrolka po naprawie: wyłącznik postojowego i obwód 33 w tabeli kontrolki (s. 5-14).',
        ],
      },
    ],
    partIds: ['linka-postojowego', 'szczeski-cylinderek'],
    toolNames: ['Podnośnik i podstawki warsztatowe'],
    links: [L.diagnoza, L.schematy],
    answers: [
      { label: 'Regulacja linek 18°', next: 'T12' },
      { label: 'Regulacja bębnów', next: 'T11' },
      { label: 'Weryfikacja końcowa', next: 'R9' },
    ],
    sources: [`${GM99_1}, s. 5-14 (kontrolka), s. 5-160–5-163 (regulacja i budowa postojowego)`],
  },
  R9: {
    id: 'R9', kind: 'solution', level: 'każdy',
    title: 'Bezpieczeństwo i weryfikacja po naprawie hamulców',
    short: 'Twardy pedał, brak kontrolek, próba na suchej równej drodze. Inaczej nie wyjeżdżaj.',
    sections: [
      {
        heading: 'Weryfikacja wg manuala',
        steps: [
          'Poziom płynu ADD–FULL, pedał w PARK idzie równo i zatrzymuje się twardo, wraca po zwolnieniu (s. 5-13).',
          'Zapłon RUN: kontrolka BRAKE gaśnie po starcie, ABS świeci ok. 2 s i gaśnie; kody skasowane skanerem i nie wracają (s. 5-176, 5-181).',
          'Próba drogowa na suchej, czystej, równej nawierzchni: lekkie i mocne hamowanie z różnych prędkości, bez blokowania kół; auto zatrzymuje się prosto, bez ściągania, hałasu i tarcia po zwolnieniu (s. 5-13, 5-17).',
          'Postojowy trzyma i po zwolnieniu koła obracają się bez oporu (s. 5-161).',
        ],
      },
      {
        heading: 'Zasady bezpieczeństwa',
        bullets: [
          'Nie jeździj z miękkim pedałem — manual powtarza to przy ABS bleed (s. 5-251).',
          'Przy hamowaniu awaryjnym z ABS trzymaj pedał mocno, nie pompuj; optymalny poślizg to 10–20%, zablokowane koło wydłuża drogę i odbiera kierowanie (s. 5-267).',
          'Przed spawaniem elektrycznym odłącz złącza EBCM; nie używaj szybkiej ładowarki do rozruchu przy podłączonym akumulatorze (s. 5-267).',
          'DOT 3 z oczu wypłucz wodą, ze skóry zmyj mydłem; chroń lakier i złącza (s. 5-82).',
        ],
      },
    ],
    partIds: ['plyn-dot3'],
    links: [L.diagnoza, L.kody, L.diyOdpowietrzanie],
    answers: [
      { label: 'Wszystko OK — wróć do objawów', next: 'E0' },
      { label: 'Pedał nadal miękki', next: 'A1' },
      { label: 'Kontrolka wraca', next: 'A3' },
    ],
    sources: [`${GM99_1}, s. 5-13, 5-17 (kontrola i próby), s. 5-82 (płyn), s. 5-176, 5-181, 5-251, 5-267 (ABS i bezpieczeństwo)`],
  },
  I1: {
    id: 'I1', kind: 'info',
    title: 'Jak działa układ hamulcowy i ABS 4WAL w GMT400',
    short: 'Zawór kombinowany, trzy kanały BPMV, DRP i trzy czujniki prędkości.',
    graphic: 'uklad',
    sections: [
      {
        heading: 'Hydraulika zasadnicza',
        body: [
          'Pompa hamulcowa z quick take-up (serwo vacuum) szybko kasuje luz zacisków low-drag. Zawór kombinowany łączy trzy funkcje: metering ogranicza ciśnienie przednich tarcz, aż szczęki tyłu pokonają sprężyny (bez ograniczenia poniżej 200 kPa), proportioning ogranicza ciśnienie tyłu przy lekkim obciążeniu, a czujnik różnicy ciśnień zapala BRAKE przy awarii przodu lub tyłu i zatrzaskuje się do naprawy oraz ok. 3100 kPa (tom 1, s. 5-82). Przy awarii przodu bypass daje tyłowi pełne ciśnienie.',
        ],
      },
      {
        heading: 'ABS 4WAL i DRP',
        body: [
          'Trzy czujniki: WSS przy każdym przednim kole i VSS dla tyłu. EBCM porównuje prędkości, a BPMV trzema kanałami (lewy przód, prawy przód, wspólny tył) izoluje i upuszcza ciśnienie zaworami ISO/DUMP, pompa odbudowuje ciśnienie. Cykl powtarza się do zatrzymania auta lub zwolnienia pedału (s. 5-267–5-269). DRP elektronicznie ogranicza tył zamiast klasycznego korektora; jego krytyczna usterka zapala BRAKE (s. 5-176).',
          'EBCM potrzebuje kalibracji rozmiaru opon po wymianie modułu lub zmianie opon; kalibracja zostaje w pamięci także po odłączeniu akumulatora (s. 5-268).',
        ],
      },
    ],
    links: [L.kody, L.rpo, L.naped, L.skrzynia, L.diagnoza],
    answers: [
      { label: 'Miękki pedał — diagnostyka', next: 'A1' },
      { label: 'Kody C0xxx — test systemowy', next: 'T7' },
      { label: 'Odpowietrzanie z ABS bleed', next: 'T6' },
    ],
    sources: [`${GM99_1}, s. 5-82 (pompa i zawór), s. 5-176 (DRP), s. 5-267–5-269 (ABS)`],
  },
};
