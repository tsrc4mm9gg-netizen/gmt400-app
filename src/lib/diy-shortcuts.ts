// DIY jako skróty wykonawcze do drzewek decyzyjnych (audyt, punkt 4).
// Każda z 26 podstron /diy/<slug> zakłada, że przyczyna jest już znana —
// to skrót do wykonania konkretnej wymiany. Jeśli przyczyna nie jest pewna,
// najpierw prowadzi do przewodnika decyzyjnego (/poradniki/<slug>), który
// od objawu i pomiaru dochodzi do przyczyny. Slug przewodnika musi istnieć
// w DECISION_GUIDES (src/lib/guide-index.ts) — pilnuje tego test jednostkowy.

export interface DiyShortcut {
  /** Slug podstrony /diy/<slug>. */
  slug: string;
  /** Krótki tytuł skrótu (jak na liście /diy). */
  title: string;
  /** Przewodniki decyzyjne do przejścia PRZED wymianą (1–2, najważniejszy pierwszy). */
  guides: string[];
  /** Dlaczego drzewko najpierw — jedno zdanie, konkretny objaw/pomiar. */
  why: string;
  /** Kotwica kategorii w katalogu części (/katalog-czesci#<anchor>), jeśli pasuje. */
  catalogAnchor?: string;
}

export const DIY_SHORTCUTS: DiyShortcut[] = [
  { slug: 'kodowanie-pilota', title: 'Kodowanie pilota centralnego zamka', guides: ['tips-tricks', 'drzwi'], why: 'Pilot nie działa też przez baterię, styki, brak kodu RPO AU0 albo zamek — drzewko rozdziela te przyczyny przed programowaniem.', catalogAnchor: 'diagnostyka' },
  { slug: 'odpowietrzanie-hamulcow', title: 'Odpowietrzanie hamulców', guides: ['hamulce-abs'], why: 'Miękki pedał to nie zawsze powietrze — pompa, przewody, bębny i ABS bleed rozstrzyga pomiar skoku pedału, nie samo odpowietrzanie.', catalogAnchor: 'plyny' },
  { slug: 'procedury', title: 'Konkretne procedury (termostat, pompa wody, CKP)', guides: ['chlodzenie', 'zaplon'], why: 'Termostat i pompa wody mają sens dopiero po teście ciśnieniowym układu, a czujnik CKP po sprawdzeniu kodów i iskry.', catalogAnchor: 'chlodzenie' },
  { slug: 'wymiana-alternatora', title: 'Wymiana alternatora', guides: ['rozruch-ladowanie'], why: 'Kontrolka ładowania i słaby akumulator częściej oznaczają pasek, masy, klemy albo pobór prądu niż martwy alternator — zmierz napięcie ładowania najpierw.', catalogAnchor: 'elektryka' },
  { slug: 'wymiana-amortyzatorow', title: 'Wymiana amortyzatorów', guides: ['kierownica-zawieszenie'], why: 'Pływanie i stukanie robią też sworznie, drążki i tuleje — test dry park pokazuje, czy winne są amortyzatory.', catalogAnchor: 'zawieszenie' },
  { slug: 'wymiana-czujnika-abs', title: 'Wymiana czujnika ABS', guides: ['hamulce-abs'], why: 'Kontrolka ABS i kody C0xxx wskazują konkretne koło i obwód — bez odczytu kodów wymiana czujnika to zgadywanie.', catalogAnchor: 'hamulce' },
  { slug: 'wymiana-czujnika-ect', title: 'Wymiana czujnika temperatury (ECT)', guides: ['chlodzenie'], why: 'Zły odczyt temperatury daje też termostat, powietrze w układzie i wiązka — porównaj ECT z rzeczywistą temperaturą, zanim wymienisz.', catalogAnchor: 'chlodzenie' },
  { slug: 'wymiana-czujnika-map', title: 'Wymiana czujnika MAP', guides: ['paliwo-csfi', 'zaplon'], why: 'Nierówny bieg i kody mieszanki częściej pochodzą z ciśnienia paliwa, podciśnienia i zapłonu niż z samego MAP — pomiary najpierw.', catalogAnchor: 'diagnostyka' },
  { slug: 'wymiana-czujnika-o2', title: 'Wymiana czujnika tlenu (O2)', guides: ['paliwo-csfi'], why: 'Kody P0171/P0174 zwykle oznaczają ubogą mieszankę (pompa, filtr, nieszczelność), a nie martwą sondę — sonda tylko to zgłasza.', catalogAnchor: 'diagnostyka' },
  { slug: 'wymiana-czujnika-vss', title: 'Wymiana czujnika prędkości (VSS)', guides: ['drac-vssb'], why: 'Licznik kłamie też po zmianie opon/mostu i przez DRAC/VSSB — kalkulator i test sygnału VSS rozstrzygają, czy to czujnik.', catalogAnchor: 'diagnostyka' },
  { slug: 'wymiana-filtra-atf', title: 'Wymiana filtra ATF i płynu skrzyni', guides: ['skrzynia-4l60e'], why: 'Ślizganie, P1870 i twarde zmiany diagnozuje się ciśnieniem i kodami — sama wymiana filtra nie naprawi zużytej skrzyni.', catalogAnchor: 'filtry' },
  { slug: 'wymiana-filtra-powietrza', title: 'Wymiana filtra powietrza', guides: ['tips-tricks'], why: 'To obsługa, nie diagnoza: jeśli auto dalej gaśnie lub nie ma mocy, drzewko trików prowadzi od tanich przyczyn (masy, klemy, ICM).', catalogAnchor: 'filtry' },
  { slug: 'wymiana-klockow-hamulcowych', title: 'Wymiana klocków hamulcowych', guides: ['hamulce-abs'], why: 'Ściąganie, miękki pedał i kontrolki to osobne usterki — klocki wymieniaj po sprawdzeniu zacisków, tarcz i płynu.', catalogAnchor: 'hamulce' },
  { slug: 'wymiana-koncowek-drazkow', title: 'Wymiana końcówek drążków kierowniczych', guides: ['kierownica-zawieszenie'], why: 'Luz na kierownicy robią też pitman/idler, rag joint i sworznie — test dry park wskazuje element z luzem przed zakupem.', catalogAnchor: 'zawieszenie' },
  { slug: 'wymiana-oleju-silnikowego', title: 'Wymiana oleju silnikowego', guides: ['tips-tricks', 'przewody-chlodnicy-oleju'], why: 'To obsługa, nie diagnoza: ubytek oleju i plama pod przodem to zwykle przewody chłodnicy oleju — sprawdź je przy okazji.', catalogAnchor: 'plyny' },
  { slug: 'wymiana-paska-klinowego', title: 'Wymiana paska klinowego', guides: ['rozruch-ladowanie', 'chlodzenie'], why: 'Pisk i brak ładowania/grzania robią też rolki, napinacz, alternator i pompa wody — obejrzyj cały napęd osprzętu przed wymianą paska.', catalogAnchor: 'naped-i-osprzet' },
  { slug: 'wymiana-pompy-paliwa', title: 'Wymiana pompy paliwa', guides: ['paliwo-csfi'], why: 'Pompa to droga wymiana w zbiorniku — najpierw ciśnienie 60–66 psi, przekaźnik, filtr i regulator, bo one dają te same objawy.', catalogAnchor: 'paliwo' },
  { slug: 'wymiana-pompy-wody', title: 'Wymiana pompy wody', guides: ['chlodzenie'], why: 'Przegrzewanie i ubytek płynu rozstrzyga test ciśnieniowy — termostat, sprzęgło wentylatora i korek 103 kPa są tańsze od pompy.', catalogAnchor: 'chlodzenie' },
  { slug: 'wymiana-przekaznika-pompy', title: 'Wymiana przekaźnika pompy paliwa', guides: ['paliwo-csfi'], why: 'Brak pracy pompy to też bezpiecznik, masa, wiązka i sama pompa — pomiar napięcia na przekaźniku najpierw.', catalogAnchor: 'paliwo' },
  { slug: 'wymiana-rozrusznika', title: 'Wymiana rozrusznika', guides: ['rozruch-ladowanie'], why: 'Klikanie i wolne kręcenie częściej oznaczają akumulator, klemy i masy niż rozrusznik — spadki napięcia rozstrzygają w 10 minut.', catalogAnchor: 'elektryka' },
  { slug: 'wymiana-silnika-dmuchawy', title: 'Wymiana silnika dmuchawy', guides: ['hvac'], why: 'Dmuchawa tylko na HI to rezystor, a brak nawiewu to też bezpiecznik i przełącznik — pomiary przed wymianą silnika.', catalogAnchor: 'diagnostyka' },
  { slug: 'wymiana-swiec-zaplonowych', title: 'Wymiana świec zapłonowych', guides: ['zaplon'], why: 'Wypadanie zapłonów P0300–P0308 robią też kopułka, palec, przewody, cewka i ICM — drzewko wskazuje cylinder i element.', catalogAnchor: 'zaplon' },
  { slug: 'wymiana-termostatu', title: 'Wymiana termostatu', guides: ['chlodzenie'], why: 'Brak ogrzewania i przegrzewanie mają kilka przyczyn — zakres otwarcia 87–97 °C i test ciśnieniowy potwierdzają termostat.', catalogAnchor: 'chlodzenie' },
  { slug: 'wymiana-uszczelki-kolektora', title: 'Wymiana uszczelki kolektora dolotowego', guides: ['uszczelki-kolektora'], why: 'Ubytek płynu i wyciek w narożnikach potwierdza test ciśnieniowy i block test — bez tego rozbierasz kolektor na zgadywanie.', catalogAnchor: 'uszczelki-i-drobne' },
  { slug: 'wymiana-wlacznika-stop', title: 'Wymiana włącznika świateł stop', guides: ['hamulce-abs', 'swiatla-4hi'], why: 'Brak świateł stop to też żarówki, bezpiecznik i masa, a włącznik wpływa też na TCC i tempomat — sprawdź obwód najpierw.', catalogAnchor: 'oswietlenie' },
  { slug: 'wymiana-zaworu-egr', title: 'Wymiana zaworu EGR', guides: ['egr'], why: 'Kody P0401/P0404/P1404 i gaśnięcie na jałowym rozstrzyga test zaworu skanerem i drożność kanałów, nie sama wymiana.', catalogAnchor: 'diagnostyka' },
];

export const diyShortcutBySlug = (slug: string): DiyShortcut | undefined =>
  DIY_SHORTCUTS.find(shortcut => shortcut.slug === slug);
