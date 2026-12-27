export type SchematicRow = { label: string; value: string };
export type Schematic = {
 id: string;
 title: string;
 scope: string;
 description: string;
 rows: SchematicRow[];
 source: string;
 sourceTitle: string;
 note: string;
 /** Schemat SVG (ciemna wersja w public/schematy/). models = model + lata, którego dotyczy rysunek. */
 diagram?: SchematicDiagram;
 /** Dodatkowe rysunki pod głównym (np. układy skrzynek bezpieczników wg rocznika). */
 extraDiagrams?: SchematicDiagram[];
 /** Pokaż wyszukiwalną tabelę bezpieczników (src/lib/fuses.mjs). */
 fuseTable?: boolean;
 /** Filtrowalna tabela elektryczna/podciśnieniowa z manuali GM (etap 14). */
 electrical?: 'grounds' | 'pinouts' | 'vacuum' | 'fuel-pump' | 'passlock' | 'fuses-relays' | 'ignition-order' | 'belt';
 related?: string[];
 /** Prawdziwe zdjęcia na wolnej licencji (Wikimedia Commons). Brak pola = brak licencjonowanego zdjęcia. */
 photos?: SchematicPhoto[];
};
export type SchematicDiagram = { src: string; alt: string; models: string; width: number; height: number };
export type SchematicPhoto = { src: string; alt: string; width: number; height: number; author: string; license: string; licenseUrl: string; sourceUrl: string; models: string; note?: string };

const SIMONOV = { author: 'simonov', license: 'CC BY-SA 2.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0/' };
const ENGINE_1990: SchematicPhoto = { src: '/schematy/foto/komora-1990-ck1500.webp', alt: 'Komora silnika Chevroleta C/K 1500 z 1990 r.: V8 z filtrem powietrza na wtrysku TBI, zbiorniczek płynu chłodniczego, osłona wentylatora, wspomaganie i pompa hamulcowa', width: 1280, height: 853, author: 'Michael Barera', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/', sourceUrl: "https://commons.wikimedia.org/wiki/File:2017_Bois_d%27Arc_Spring_Car_Show_50_(1990_Chevrolet_1500_engine).jpg", models: 'Chevrolet C/K 1500, 1990 (V8 TBI)', note: 'Niefabryczny filtr K&N i przewody zapłonowe.' };

export const SCHEMATICS: Schematic[] = [
 {
 id: 'aldl-12-pin',
 title: 'Złącze ALDL 12-pin (1988–1995)',
 scope: 'GMT400 1988–1995 (OBD-I).',
 description: 'Złącze ALDL służy do odczytu kodów usterek. Zwarcie pinów A i B włącza tryb diagnostyczny; lampka SES miga kody (kod 12 = tryb diagnostyczny).',
 rows: [
 { label: 'A', value: 'Masa' },
 { label: 'B', value: 'Diagnostyka (zwarcie z A włącza tryb)' },
 { label: 'E', value: 'Dane szeregowe 160 baud' },
 { label: 'M', value: 'Dane szeregowe 8192 baud' },
 { label: 'Pozostałe piny', value: 'Funkcje zależne od modelu i rocznika — nie zakładaj jednego pinoutu' }
 ],
 source: 'https://en.wikipedia.org/wiki/ALDL',
 sourceTitle: 'ALDL — Wikipedia',
 diagram: { src: '/schematy/aldl-12pin-obd1.svg', alt: 'Schemat złącza ALDL 12-pin z zaznaczonymi pinami A (masa) i B (wejście diagnostyczne) oraz kroki odczytu kodów migowych', models: 'C/K, Sierra, Blazer/Tahoe, Yukon, Suburban — benzyna 1988–1995 (OBD-I)', width: 900, height: 1671 },
 related: ['obd-ii-16-pin'],
 note: 'Sprawdź w swoim aucie / manualu — GMT400 ma wiele wariantów (rocznik, GVWR, silnik, skrzynia, RPO).'
 },
 {
 id: 'obd-ii-16-pin',
 title: 'Gniazdo OBD-II 16-pin (1996+)',
 scope: 'GMT400 1996+ (OBD-II).',
 description: 'Standardowe gniazdo OBD-II służy do podłączenia skanera. Piny zasilania i masy są stałe; linie danych zależą od protokołu.',
 rows: [
 { label: '4', value: 'Masa nadwozia' },
 { label: '5', value: 'Masa sygnałowa' },
 { label: '16', value: 'Zasilanie +12 V' },
 { label: 'Linie danych', value: 'Zależne od protokołu (J1850 / CAN / ISO)' }
 ],
 source: 'https://en.wikipedia.org/wiki/On-board_diagnostics',
 sourceTitle: 'On-board diagnostics — Wikipedia',
 diagram: { src: '/schematy/obd2-dlc-16pin-gmt400.svg', alt: 'Schemat gniazda OBD-II DLC 16-pin z pinami 2 (J1850 VPW), 4 i 5 (masa) oraz 16 (+12 V)', models: 'C/K, Sierra, Tahoe, Yukon, Suburban 1996–2000 (OBD-II)', width: 900, height: 1423 },
 related: ['aldl-12-pin'],
 note: 'Sprawdź w swoim aucie / manualu — GMT400 ma wiele wariantów (rocznik, GVWR, silnik, skrzynia, RPO).'
 },
 {
 id: 'vortec-cooling',
 title: 'Układ chłodzenia — benzyna (1996–2000)',
 scope: 'C/K, Tahoe/Yukon, Suburban z silnikami benzynowymi 1996–2000 (SM 1996 C/K, OM 1999). Diesel 6.5 ma ciśnieniowy zbiornik wyrównawczy.',
 description: 'Pompa wody → blok i głowice → termostat → chłodnica → pompa. Zimny silnik: termostat zamknięty, płyn krąży tylko w silniku. Zbiorniczek jest połączony wężykiem z szyjką chłodnicy (nadmiar płynu przy nagrzaniu, powrót przy stygnięciu).',
 rows: [
 { label: 'Korek chłodnicy', value: '103 kPa (15 psi) — benzyna; diesel: korek na zbiorniku wyrównawczym' },
 { label: 'Termostat', value: 'woskowy; zamknięty na zimno (szybkie nagrzanie)' },
 { label: 'Poziom płynu', value: 'między ADD i FULL (ok. 1 l różnicy); FULL na ciepłym silniku' },
 { label: 'Płyn', value: 'DEX-COOL 50/50; po dolaniu płynu z krzemianami wymiana po 50 000 km / 24 mies.' },
 { label: 'Pojemność 5.7 L31 / 7.4 L29', value: '16,5 l (19 l z tylną nagrzewnicą) / 23,5 l (26 l) — OM99' }
 ],
 source: 'https://gm.saturn.team/Chevrolet/Chevy_C_Pickup___2WD/1996/2/1/170/37217',
 sourceTitle: 'GM Service Manual 1996 C/K — Engine Cooling (+ OM99)',
 note: 'Sprawdź w swoim aucie / manualu — GMT400 ma wiele wariantów (rocznik, GVWR, silnik, skrzynia, RPO).',
 diagram: { src: '/schematy/chlodzenie-benzyna-1996.svg', alt: 'Schemat obiegu płynu chłodniczego: pompa, silnik, termostat, chłodnica, zbiorniczek, pojemności i płyn', models: 'C/K, Tahoe/Yukon, Suburban benzyna 1996–2000', width: 900, height: 1974 },
  photos: [{ ...ENGINE_1990, note: 'Rocznik 1990 (TBI) — inny niż schemat (1996–2000); zbiorniczek i przewody mogą się różnić. Niefabryczny filtr K&N.' }],
 related: ['fluids-1995-1999']
 },
 {
 id: '4wd-control',
 title: 'Napęd 4×4 — różnice w sterowaniu (1988–2000)',
 scope: 'NP241C (mechaniczna), NP243C (przyciski od 1996), NV246 AutoTrac (od 1998).',
 description: 'Różne typy reduktorów mają inne sterowanie: dźwignia, przyciski lub tryb Auto.',
 rows: [
 { label: 'NP241C', value: 'Dźwignia mechaniczna' },
 { label: 'NP243C', value: 'Przyciski (od 1996)' },
 { label: 'NV246 AutoTrac', value: 'Tryb Auto 4WD (od 1998)' }
 ],
 related: ['front-suspension-c-k'],
 source: 'https://www.chevrolet.com/ownercenter/content/dam/gmownercenter/gmna/dynamic/manuals/1999/chevrolet/suburban/1999_chevrolet_suburban_owners.pdf',
 sourceTitle: 'OM99 — 1999 Chevrolet Suburban Owners Manual',
 note: 'Sprawdź w swoim aucie / manualu — GMT400 ma wiele wariantów (rocznik, GVWR, silnik, skrzynia, RPO).'
 },
 {
 id: '4l60e-atf-filter',
 title: '4L60-E — wymiana ATF i filtra krok po kroku',
 scope: '4L60-E, GMT400 1500 / lekkie 2500, 1993–2000.',
 description: 'Kolejność prac przy wymianie oleju i filtra w skrzyni 4L60-E: od przygotowania i spuszczenia ATF po napełnienie i kontrolę poziomu wg instrukcji.',
 rows: [
 { label: '1. Przygotowanie', value: 'Stabilne podpory, ostudzona skrzynia; nowy filtr, uszczelka miski, ATF DEXRON-III' },
 { label: '2. Miska', value: 'Luzuj śruby, zostaw 2–3 z jednej strony i spuść ATF do wanny' },
 { label: '3. Filtr', value: 'Wyjmij stary filtr; sprawdź, czy uszczelniacz nie został w obudowie' },
 { label: '4. Czyszczenie', value: 'Oczyść miskę i magnes, obejrzyj osad (zrób zdjęcie)' },
 { label: '5. Montaż', value: 'Nowy uszczelniacz, filtr i uszczelka; momenty śrub wg FSM rocznika' },
 { label: '6. Napełnianie', value: 'ATF przez rurkę bagnetu; poziom wg procedury z instrukcji (temperatura, bieg)' },
 { label: 'Interwał (OM99)', value: 'co 160 000 km (100 000 mil); w ciężkich warunkach co 80 000 km (50 000 mil)' }
 ],
 source: 'https://www.chevrolet.com/ownercenter/content/dam/gmownercenter/gmna/dynamic/manuals/1999/chevrolet/suburban/1999_chevrolet_suburban_owners.pdf',
 sourceTitle: 'OM99 — 1999 Chevrolet Suburban Owners Manual',
 note: 'Sprawdź w swoim aucie / manualu — GMT400 ma wiele wariantów (rocznik, GVWR, silnik, skrzynia, RPO).',
 diagram: { src: '/schematy/4l60e-atf-filtr-kroki.svg', alt: 'Sześć kroków wymiany ATF i filtra w skrzyni 4L60-E', models: 'C/K 1500, lekkie 2500, Tahoe/Yukon, Suburban 1500 z 4L60-E, 1993–2000', width: 900, height: 1432 }
 },
 {
 id: 'fuse-locations',
 title: 'Bezpieczniki: skrzynki, numery i obwody',
 scope: 'Kabina: C/K 1988–1993 (podręczniki EDD GM), C/K Pickup 1994–1998 i Suburban 1999; pod maską: C/K Pickup 1996–1998 i Suburban 1999 (wg instrukcji obsługi GM). Żarówki C/K 1990–1993 (EDD).',
 description: 'Skrzynka w kabinie jest na bocznej krawędzi deski po stronie kierowcy (zdejmij pokrywę, w niej szczypce). Skrzynka bezpieczników i przekaźników pod maską jest z tyłu komory silnika, przy zbiorniczku płynu hamulcowego. Poniżej: gdzie są skrzynki, układ gniazd z numerami wg rocznika i tabela z opisem każdego obwodu.',
 rows: [
 { label: 'Kabina 1994', value: 'Gniazda bez numerów w OM — oznaczamy je rząd·kolumna wg rysunku; amperaż podany w OM94' },
 { label: 'Kabina 1995–1999', value: 'Gniazda 1–24 + wyłączniki termiczne A i B; obsada części gniazd różni się wg rocznika' },
 { label: 'Pod maską 1996–1999', value: 'Gniazda opisane nazwą (np. ECM-1, IGN-A, ABS); przekaźniki rozrusznika, A/C, pompy paliwa, świateł stop, A.I.R., klaksonu' },
 { label: 'Amperaż 1996 i 1999', value: 'Uzupełniony z manuali serwisowych GM (SM 1996 Cell 11, SM 1999 Vol. 4) w tabeli poniżej, roczniki osobno. Dla 1995 i 1997–1998 amperażu nie podajemy — brak manuala w zbiorze; odczytaj z bezpiecznika lub pokrywy' },
 { label: 'Przekaźniki 1996 i 1999', value: 'Tabela przekaźników z lokalizacją i powiązanym bezpiecznikiem poniżej; gniazda 1996 pod maską manual nie opisuje nazwami — oznaczone NIEPEWNE' },
 { label: 'Kabina 1988–1993', value: 'Ten sam typ skrzynki (5 rzędów, wyłączniki termiczne 30 A); 1988 bez 4WD/DRL/TRANS, od 1991 gniazdo TRANS, od 1992 RR HVAC, 1993 RR WIPER i T/GREL — wg EDD GM' },
 { label: 'Żarówki 1990–1993', value: 'Numery handlowe z tabel Lamp Bulb Data EDD — w tabeli poniżej (rozwiń „Żarówki”)' },
 { label: 'Tahoe/Yukon i inne nadwozia', value: 'Brak osobnych tabel — sprawdź opis na pokrywie i w instrukcji swojego auta' }
 ],
 source: 'https://assets.gm.com/manuals/chevrolet/1997_chevrolet_1500_owners.pdf',
 sourceTitle: 'GM Owner\'s Manual 1997 Chevrolet C/K (pełna lista źródeł 1994–1999 przy tabeli)',
 note: 'Sprawdź w swoim aucie / manualu — GMT400 ma wiele wariantów (rocznik, GVWR, silnik, skrzynia, RPO).',
 diagram: { src: '/schematy/bezpieczniki-lokalizacja.svg', alt: 'Widok auta z góry z zaznaczoną skrzynką bezpieczników w kabinie i skrzynką pod maską', models: 'Tahoe / Suburban 1999; C/K 1500 1995 (kabina)', width: 900, height: 1498 },
 extraDiagrams: [
 { src: '/schematy/bezpieczniki-kabina-1995-1999.svg', alt: 'Układ skrzynki bezpieczników w desce 1995–1999: gniazda 1–24 w 4 rzędach, wyłączniki A i B, nazwy gniazd i opis obwodów wg rocznika', models: 'C/K Pickup 1995–1998, Suburban 1999 — kabina', width: 900, height: 4295 },
 { src: '/schematy/bezpieczniki-kabina-1994.svg', alt: 'Układ skrzynki bezpieczników w desce 1994: 5 rzędów gniazd z amperażem, legenda kolorów i opis obwodów', models: 'C/K Pickup 1994 — kabina', width: 900, height: 3323 },
 { src: '/schematy/bezpieczniki-pod-maska-1996-1999.svg', alt: 'Układ skrzynki bezpieczników i przekaźników pod maską 1996–1999 z opisem obwodów wg rocznika', models: 'C/K Pickup 1996–1998, Suburban 1999 — pod maską', width: 900, height: 2745 }
 ],
 fuseTable: true,
 electrical: 'fuses-relays',
 related: ['masy-1996-1999', 'passlock-1999']
 },
 {
 id: 'front-suspension-c-k',
 title: 'Przednie zawieszenie: C (4×2) vs K (4×4)',
 scope: 'C/K, Tahoe/Yukon, Suburban 1988–2000 (K = 4×4).',
 description: 'Wersje C mają niezależne zawieszenie na wahaczach nierównej długości ze sprężyną śrubową. Wersje K mają wahacze z drążkiem skrętnym, półosie z przegubami i przedni most.',
 rows: [
 { label: 'C (4×2)', value: 'Wahacze nierównej długości + sprężyna śrubowa' },
 { label: 'K (4×4)', value: 'Wahacze nierównej długości + drążek skrętny, półosie, przedni most' },
 { label: 'Skrzynie rozdzielcze K', value: 'NP241 (dźwignia), NP243 (przyciski, Tahoe/Yukon 1996+), NV246 AutoTrac (od 1998)' },
 { label: 'NP231', value: 'Nie występuje w GMT400 (Jeep / S-10)' }
 ],
 source: 'https://en.wikipedia.org/wiki/Chevrolet_C/K_(fourth_generation)',
 sourceTitle: 'Wikipedia: Chevrolet C/K (4. generacja)',
 note: 'Sprawdź w swoim aucie / manualu — GMT400 ma wiele wariantów (rocznik, GVWR, silnik, skrzynia, RPO).',
 diagram: { src: '/schematy/zawieszenie-przod-c-k.svg', alt: 'Porównanie przedniego zawieszenia C (sprężyna śrubowa) i K (drążek skrętny, półoś, przedni most)', models: 'C/K, Sierra, Tahoe/Yukon, Suburban 1988–2000', width: 900, height: 1550 },
  photos: [
   { src: '/schematy/foto/zawieszenie-1998-suburban-k2500-polos.webp', alt: 'Przednie zawieszenie K (4×4) od spodu: półoś z osłonami przegubów, zwrotnica, wahacze — strona kierowcy', width: 1280, height: 960, ...SIMONOV, sourceUrl: "https://commons.wikimedia.org/wiki/File:New_front_axles_assembly-_driver%27s_side.jpg", models: 'Chevrolet Suburban K2500, 1998', note: 'Nowe półosie założone przez autora.' },
   { src: '/schematy/foto/zawieszenie-1998-suburban-k2500-linki.webp', alt: 'Przód K (4×4) od spodu: drążek kierowniczy, stabilizator, osłona półosi, tarcza hamulcowa', width: 1280, height: 960, ...SIMONOV, sourceUrl: 'https://commons.wikimedia.org/wiki/File:Front_end_linkages.jpg', models: 'Chevrolet Suburban K2500, 1998', note: 'Auto z niefabrycznym liftem Pro Comp (wg innych zdjęć autora).' },
  ],
 related: ['4wd-control']
 },
 {
 id: 'brakes-abs',
 title: 'Hamulce i ABS — układ (1999)',
 scope: 'Tahoe/Yukon/Suburban 1999 (SM 1999 Tahoe 4WD); C/K 1995 — ABS na 4 koła (OM95). RWAL 1988–1994 — sprawdź w manualu.',
 description: 'Pompa hamulcowa ze wspomaganiem (podciśnieniowe albo Hydro-Boost) → EHCU (EBCM + modulator BPMV) → 3 kanały ABS → tarcze przód / bębny tył (JF9: tarcze z tyłu). Zawór zespolony steruje dozowaniem i proporcją ciśnienia oraz zapala lampkę BRAKE.',
 rows: [
 { label: 'EHCU', value: 'lewa strona komory silnika, przy pompie hamulcowej' },
 { label: 'Kanały ABS', value: '3: lewy przód, prawy przód, tył; lampka ABS bursztynowa' },
 { label: 'Zawór zespolony', value: 'BRAKE zostaje zapalona po awarii — napraw, potem ok. 3100 kPa (450 psi)' },
 { label: 'Płyn hamulcowy', value: 'DOT-3 (Delco Supreme 11 GM 12377967)' },
 { label: 'Hydro-Boost', value: 'płyn wspomagania kierownicy — nie mieszaj z hamulcowym' },
 { label: 'Tarcze przód', value: '295×31,8 mm (JB5/JD5/JB6/JD6) lub 319×32,1 mm (JB7/JD7/JB8/Z56); JF9: 353,4×36,6 mm i tarcze z tyłu' },
 { label: 'Wspomaganie wg RPO', value: 'podciśnieniowe: JB5/JB6/JB7/Z56; Hydro-Boost: JD5/JD6/JD7/JB8/JF9' }
 ],
 source: 'https://gm.saturn.team/Chevrolet/Tahoe___4WD/1999/7/4/795/50063',
 sourceTitle: 'GM Service Manual 1999 Tahoe 4WD — Brakes / ABS',
 note: 'Sprawdź w swoim aucie / manualu — GMT400 ma wiele wariantów (rocznik, GVWR, silnik, skrzynia, RPO).',
 diagram: { src: '/schematy/hamulce-abs-uklad.svg', alt: 'Schemat hamulców: pompa, wspomaganie, EHCU, 3 kanały ABS, zawór zespolony, płyny', models: 'Tahoe/Yukon/Suburban 1999; C/K 1995', width: 900, height: 1910 },
  photos: [{ src: '/schematy/foto/hamulce-1998-suburban-k2500.webp', alt: 'Przednia tarcza i zacisk hamulca Suburbana K2500 po wymianie, piasta zdjęta z auta na podnośniku', width: 1280, height: 960, ...SIMONOV, sourceUrl: 'https://commons.wikimedia.org/wiki/File:New_front_brakes_-_49020391443.jpg', models: 'Chevrolet Suburban K2500, 1998', note: 'Tarcze i zaciski wymienione przez autora — nie fabryczne.' }],
 related: ['fluids-1995-1999']
 },
 {
 id: 'fuel-system',
 title: 'Układ paliwowy — TBI / CSFI / SFI',
 scope: '1988–1995: TBI (OM95). 1996–2000: CSFI w 4.3/5.0/5.7, SFI w 7.4 (SM 1996 C/K, SM 1999 Tahoe).',
 description: 'Pompa w zbiorniku (z pulsatorem i zaworem zwrotnym) → filtr liniowy → regulator → wtrysk → nadmiar wraca osobnym przewodem do zbiornika.',
 rows: [
 { label: 'CSFI — zapłon ON', value: '415–455 kPa (60–66 psi)' },
 { label: 'SFI 7.4 — zapłon ON', value: '385–430 kPa (56–62 psi)' },
 { label: 'CSFI — trzymanie', value: '379–413 kPa (55–60 psi) po wyłączeniu pompy (SM 1999)' },
 { label: 'Minimum na jałowym', value: 'poniżej 300 kPa (44 psi) auto praktycznie nie jedzie' },
 { label: 'Maksimum testu', value: 'nie przekraczaj 517 kPa (75 psi)' },
 { label: 'Pompa', value: 'VCM włącza na 2 s przy zapłonie; rezerwa: czujnik ciśnienia oleju ok. 28 kPa' },
 { label: 'Filtr', value: 'strzałka przepływu; nakrętki 27 N·m; GF626 co 48 000 km (30 000 mil) (OM99)' }
 ],
 source: 'https://gm.saturn.team/Chevrolet/Chevy_C_Pickup___2WD/1996/2/1/183/31643',
 sourceTitle: 'GM Service Manual 1996 C/K i 1999 Tahoe — Fuel System Diagnosis',
 note: 'Sprawdź w swoim aucie / manualu — GMT400 ma wiele wariantów (rocznik, GVWR, silnik, skrzynia, RPO).',
 diagram: { src: '/schematy/paliwo-uklad-cisnienie.svg', alt: 'Schemat układu paliwowego: pompa, filtr, regulator, wtrysk, powrót, ciśnienia', models: 'C/K, Tahoe/Yukon, Suburban 1996–2000 (CSFI/SFI)', width: 900, height: 1992 },
  photos: [ENGINE_1990],
 related: []
 },
 {
 id: 'vortec-intake-gaskets',
 title: 'Uszczelki kolektora Vortec 5.0/5.7 — montaż',
 scope: 'Vortec 5.0 L30 / 5.7 L31 w C/K, Tahoe/Yukon, Suburban 1996–2000 (procedura SM 1996 C/K).',
 description: 'Kolejność montażu uszczelek kolektora dolnego wg instrukcji serwisowej GM: klej na końcach uszczelek, kołki ustalające, ścieg uszczelniacza na bloku, montaż na mokro i dokręcanie w 3 etapach.',
 rows: [
 { label: 'Klej na uszczelkę', value: '4 mm GM 12346141 na końcach' },
 { label: 'Uszczelniacz na bloku', value: 'ścieg 5 mm przód i tył, 13 mm na uszczelki' },
 { label: 'Śruby', value: 'klej do gwintów GM 12345382' },
 { label: 'Dokręcanie', value: 'kolejność 1–8: 3 → 12 → 15 N·m' }
 ],
 source: 'https://gm.saturn.team/Chevrolet/Chevy_C_Pickup___2WD/1996/2/1/157/44190',
 sourceTitle: 'GM Service Manual 1996 C/K — Intake Manifold Replacement 5.0L/5.7L',
 note: 'Sprawdź w swoim aucie / manualu — GMT400 ma wiele wariantów (rocznik, GVWR, silnik, skrzynia, RPO).',
 diagram: { src: '/schematy/vortec-uszczelki-kolektora.svg', alt: 'Przekrój: kolektor dolny, uszczelki na głowicach, ścieg na bloku i kolejność montażu', models: 'Vortec 5.0/5.7, 1996–2000', width: 900, height: 1396 },
 related: []
 },
 {
 id: 'ground-points',
 title: 'Punkty masy — silnik i nadwozie (1996)',
 scope: 'C/K 1996 (SM 1996 C Pickup 2WD). Inne lata i nadwozia mogą mieć inne numery i miejsca.',
 description: 'Lista punktów masy z tabel komponentów instrukcji serwisowej 1996 C/K oraz zasada GM: bez podkładek zębatych pod masy nadwozia i ramy.',
 rows: [
 { label: 'G101', value: 'blacha przy prawym przednim nadkolu' },
 { label: 'G102 / G105 (benzyna)', value: 'prawy przód bloku' },
 { label: 'G102 / G105 (diesel)', value: 'lewy przód kolektora / prawa góra głowicy' },
 { label: 'G106 (diesel)', value: 'masa lewego akumulatora do silnika' },
 { label: 'G112', value: 'prawy przód komory, pod lampką' },
 { label: 'Linki masowe', value: 'rama/nadwozie ↔ silnik i skrzynia' }
 ],
 source: 'https://gm.saturn.team/Chevrolet/Chevy_C_Pickup___2WD/1996/2/1/171/37566',
 sourceTitle: 'GM Service Manual 1996 C/K — Starting and Charging Components',
 note: 'Sprawdź w swoim aucie / manualu — GMT400 ma wiele wariantów (rocznik, GVWR, silnik, skrzynia, RPO).',
 diagram: { src: '/schematy/masy-punkty-1996.svg', alt: 'Widok z góry komory silnika z punktami masy G101, G102, G105, G112', models: 'C/K 1996', width: 900, height: 1518 },
 related: []
 },
 {
 id: 'fluids-1995-1999',
 title: 'Tabela płynów — 1995 vs 1999',
 scope: 'C/K 1995 (OM95) i Suburban/Tahoe 1999 (OM99).',
 description: 'Zestawienie płynów i pojemności z instrukcji obsługi GM dla dwóch roczników — pokazuje różnice (np. płyn chłodniczy 6038-M vs DEX-COOL).',
 rows: [
 { label: 'Olej z filtrem 5.7', value: '4,8 l (1995 i 1999)' },
 { label: 'Płyn chłodniczy', value: '1995: etylenowy GM 6038-M • 1999: DEX-COOL' },
 { label: 'Hamulce', value: 'DOT-3 (1995: GM 1052535 • 1999: GM 12377967)' },
 { label: 'Skrzynia auto', value: 'DEXRON-III' },
 { label: 'Mosty', value: 'SAE 80W-90 GM 1052271' },
 { label: 'Reduktor automatyczny (1999)', value: 'GM 12378396' }
 ],
 source: 'https://www.chevrolet.com/ownercenter/content/dam/gmownercenter/gmna/dynamic/manuals/1999/chevrolet/suburban/1999_chevrolet_suburban_owners.pdf',
 sourceTitle: 'OM95 (1995 C/K 1500) i OM99 (1999 Suburban) — Recommended Fluids',
 note: 'Sprawdź w swoim aucie / manualu — GMT400 ma wiele wariantów (rocznik, GVWR, silnik, skrzynia, RPO).',
 diagram: { src: '/schematy/plyny-tabela-1995-1999.svg', alt: 'Tabela płynów i pojemności 1995 vs 1999', models: 'C/K 1995; Suburban/Tahoe 1999', width: 900, height: 1582 },
 related: ['vortec-cooling', 'brakes-abs']
 },
 {
 id: 'ignition-hei-vortec',
 title: 'Zapłon — HEI-EST (1988–1995) vs Enhanced Ignition (1996+)',
 scope: 'C/K 1500 5.7 TBI 1995 (opis modułu zapłonu) i C/K 1996 benzyna 5.0/5.7/7.4 (SM 1996). Inne silniki i lata — sprawdź w manualu.',
 description: 'Do 1995 (TBI) moduł w aparacie zapłonowym ma 4-pinowe złącze A–D, a ECM steruje wyprzedzeniem przez linie bypass i EST; kąt bazowy ustawia się przy rozłączonym złączu „Set Timing”. Od 1996 (Vortec) VCM steruje osobnym modułem cewki (ICM) na podstawie czujnika CKP; aparat ma stałe położenie i kąta nie da się regulować.',
 rows: [
 { label: '1988–1995: złącze modułu', value: 'A = masa odniesienia, B = bypass (5 V z ECM przy ok. 400 obr/min), C = REF HI (obroty), D = EST' },
 { label: '1988–1995: kąt bazowy', value: '0° (TDC); 454: 4° przed GMP — przy rozłączonym złączu „Set Timing” (TAN/BLK)' },
 { label: '1988–1995: kod 42', value: 'przerwa lub zwarcie do masy na linii bypass (B)' },
 { label: '1996+: czujniki', value: 'CKP w przedniej pokrywie (V8: 4x), CMP w aparacie (1x, tylko do kodów wypadania zapłonów)' },
 { label: '1996+: test iskry', value: 'tester min. 25 000 V (J 26792); zasilanie cewki i ICM powyżej 10 V przy zapłonie ON' },
 { label: '1996+: kąt zapłonu', value: 'nieregulowany (aparat w stałym położeniu)' }
 ],
 source: 'https://gm.saturn.team/Chevrolet/Chevy_C_Pickup___2WD/1996/2/1/183/31639',
 sourceTitle: 'GM Service Manual 1996 C/K — Enhanced Ignition System; opis IC 1995 C 1500 5.7 TBI; instrukcja GM „Set Timing” 1987–1995',
 note: 'Sprawdź w swoim aucie / manualu — GMT400 ma wiele wariantów (rocznik, GVWR, silnik, skrzynia, RPO).',
 diagram: { src: '/schematy/zaplon-hei-vortec.svg', alt: 'Dwa schematy zapłonu: 1988–1995 ECM i moduł w aparacie ze złączem A–D oraz złączem Set Timing; 1996+ czujniki CKP i CMP, VCM, moduł cewki, cewka i aparat; tabela różnic', models: 'C/K 1500 5.7 TBI 1995; C/K 1996 benzyna 5.0/5.7/7.4', width: 900, height: 3334 },
 related: ['aldl-12-pin', 'obd-ii-16-pin', 'charging-cs130-cs144']
 },
 {
 id: 'charging-cs130-cs144',
 title: 'Ładowanie — alternator CS-130 / CS-144 i lampka BAT (1996)',
 scope: 'C/K 1996 benzyna i diesel (SM 1996 C Pickup 2WD). Dla 1988–1995 i innych nadwozi — sprawdź w swoim manualu.',
 description: 'Alternatory CS-130 i CS-144 mają wbudowany regulator (bez diod pomocniczych). Lampka ładowania zasilana jest z bezpiecznika GAUGES nr 4 (20 A) i przez obwód 25 idzie do zacisku L. Świeci przy zapłonie ON i gaśnie po uruchomieniu; świecąca przy pracy oznacza za niskie lub za wysokie napięcie albo stojący alternator.',
 rows: [
 { label: 'Zaciski', value: 'L — przez lampkę lub rezystor; I — do + (wprost lub przez rezystor); P — stojan (obrotomierz w dieslu); S — opcjonalny pomiar napięcia' },
 { label: 'Obwód lampki', value: 'GAUGES 4 (20 A) → PNK (39) → zestaw wskaźników pin 22 → lampka → pin 19 → obwód 25 → L' },
 { label: 'Kolor obwodu 25', value: 'SM 1996 podaje raz BRN, raz BLK — sprawdź w swoim aucie' },
 { label: 'Najpierw sprawdź', value: 'bezpiecznik GAUGES 4, złącze i zacisk BAT, klemy, pasek, bezpiecznik topikowy, masy G101 / G102 / G105' },
 { label: 'Napięcie', value: 'powyżej 16 V przy 2500 obr/min (odbiorniki OFF) = wymień alternator' },
 { label: 'Wydajność', value: 'przy 2500 obr/min i min. 13 V — w granicach 15 A od wartości znamionowej' }
 ],
 source: 'https://gm.saturn.team/Chevrolet/Chevy_C_Pickup___2WD/1996/2/1/171/37502',
 sourceTitle: 'GM Service Manual 1996 C/K — Generator Description and Operation, Starting and Charging Circuit, Charging System Diagnosis',
 note: 'Sprawdź w swoim aucie / manualu — GMT400 ma wiele wariantów (rocznik, GVWR, silnik, skrzynia, RPO).',
 diagram: { src: '/schematy/ladowanie-cs130-cs144.svg', alt: 'Schemat ładowania: akumulator, bezpiecznik topikowy, alternator z zaciskami BAT, L, P, I/S, stacyjka, bezpiecznik GAUGES 4, zestaw wskaźników z lampką; diagnostyka', models: 'C/K 1996 benzyna i diesel', width: 900, height: 2965 },
 photos: [{ src: '/schematy/foto/alternator-1993-silverado-1500.webp', alt: 'Alternator w komorze silnika Chevroleta Silverado 1500 z 1993 r.', width: 1280, height: 853, author: 'Angelsharum', license: 'CC BY-SA 3.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/', sourceUrl: 'https://commons.wikimedia.org/wiki/File:Alternator.jpg', models: 'Chevrolet Silverado 1500, 1993', note: 'Rocznik 1993 — inny niż schemat (1996); typ alternatora na zdjęciu niepotwierdzony.' }],
 related: ['ground-points', 'fuse-locations', 'ignition-hei-vortec']
 }
 ,{
 id: 'masy-1996-1999',
 title: 'Mapa punktów masowych G100–G404 (1996 i 1999 osobno)',
 scope: 'C/K 1996 (SM 1996 Book 2, Ground Distribution 8A-14) oraz C/K 1999 (SM 1999 Vol. 4, Cell 14, 8-377..8-395). Roczniki rozdzielone filtrem — nie łącz ich.',
 description: 'Lokalizacja każdego punktu masy i główne obwody, które na nim wiszą. Utrata masy daje objawy pozornie niezwiązane (wskaźniki, ABS, pompa paliwa, HVAC) — zacznij od masy właściwej dla rocznika i silnika.',
 rows: [
 { label: '1996', value: '19 rekordów, 16 kodów (G101–G900)' },
 { label: '1999', value: '22 rekordy, 19 kodów (G101–G404); doszły m.in. G108, G115, G202, G300' },
 { label: 'Uwaga', value: 'G112 i G403 w 1999 mają rozbieżności w manualu — oznaczone w tabeli' }
 ],
 source: 'https://gm.saturn.team/Chevrolet/Chevy_C_Pickup___2WD/1996/2/1/171/37566',
 sourceTitle: 'GM Service Manual 1996 C/K Book 2 (8A-14) i 1999 C/K Vol. 4 (Cell 14)',
 note: 'Sprawdź w swoim aucie / manualu — GMT400 ma wiele wariantów (rocznik, GVWR, silnik, skrzynia, RPO).',
 electrical: 'grounds',
 related: ['ground-points', 'pinouty-vcm']
 },
 {
 id: 'pinouty-vcm',
 title: 'Pinouty VCM C1–C4 (1996 i 1999, wg silnika)',
 scope: '1999 5.0/5.7 (SM 1999 Vol. 2, 6-916..6-919), 1999 7.4 L29 (Vol. 3, 6-2005..6-2008), 1996 benzyna (SM 1996 Book 2, 6E-487..6E-493). Każdy zestaw osobno — Passlock i NP246 doszły w 1998–1999.',
 description: 'Wszystkie 120 pinów sterownika VCM (Black Box): złącze, kolor przewodu, numer obwodu i funkcja. Filtruj po złączu albo szukaj po kolorze, obwodzie i funkcji; legenda kolorów GM jest nad tabelą.',
 rows: [
 { label: 'Złącza', value: 'C1 / C2 / C3 po 32 piny, C4 24 piny = 120 pinów na zestaw' },
 { label: 'Zestawy', value: '1999 5.0/5.7, 1999 7.4, 1996 benzyna — przełącznik nad tabelą' },
 { label: 'Uwaga', value: '1996 C2 pin 29: brak wiersza w manualu GM — oznaczony wprost, bez zgadywania' }
 ],
 source: 'https://gm.saturn.team/Chevrolet/Chevy_C_Pickup___2WD/1996/2/1/183/31639',
 sourceTitle: 'GM Service Manual 1999 C/K Vol. 2–3 i 1996 C/K Book 2 — VCM Connector End Views',
 note: 'Sprawdź w swoim aucie / manualu — GMT400 ma wiele wariantów (rocznik, GVWR, silnik, skrzynia, RPO).',
 electrical: 'pinouts',
 related: ['masy-1996-1999', 'obd-ii-16-pin']
 },
 {
 id: 'podcisnienia-vortec',
 title: 'Podciśnienia Vortec — połączenia wężyków (4.3 / 5.0 / 5.7 / 7.4)',
 scope: 'Vortec 1996 i 1999, silniki rozdzielone: 4.3, 5.0/5.7 oraz osobno 7.4 L29 (SM 1996 6E-34/6E-485, SM 1999 6-863 i Vol. 3 6-1967). TBI 1988–1995 bez źródła GM w zbiorze — celowo brak.',
 description: 'Tabela połączeń z rysunków Emission Hose Routing GM: EVAP, PCV, MAP i (tylko 7.4) wężyk regulatora ciśnienia paliwa. Bez rysunku SVG — rysunki GM nie są w skali i nie numerują portów kolektora.',
 rows: [
 { label: '1996 4.3 i 5.0/5.7', value: 'purge vacuum switch szeregowo, otwarty vent canistera' },
 { label: '1999 5.0/5.7', value: 'bez vacuum switch, doszły vent valve i service port' },
 { label: '7.4 L29', value: 'osobny wariant: odpowietrzenie skrzyni do dolotu + wężyk regulatora paliwa' }
 ],
 source: 'https://gm.saturn.team/Chevrolet/Chevy_C_Pickup___2WD/1996/2/1/183/31643',
 sourceTitle: 'GM Service Manual 1996 C/K Book 2 i 1999 C/K Vol. 2–3 — Emission Hose Routing',
 note: 'Sprawdź w swoim aucie / manualu — GMT400 ma wiele wariantów (rocznik, GVWR, silnik, skrzynia, RPO).',
 electrical: 'vacuum',
 related: ['fuel-system']
 },
 {
 id: 'obwod-pompy-paliwa',
 title: 'Obwód elektryczny pompy paliwa (1996 vs 1999)',
 scope: 'Benzyna 1996 (SM 1996 Book 2) i 1999 (SM 1999, schemat 6-866 / 6-1970), zweryfikowane osobno i rozdzielone filtrem rocznika.',
 description: 'Bezpiecznik ECM B, przekaźnik, sterowanie z VCM C4-1, złącze testowe prime i masy. Pełna tabela z kolorami i CKT jest ściśle 1999; w 1996 dodatkowo czujnik ciśnienia oleju jako backup pompy.',
 rows: [
 { label: 'Wspólne', value: 'ECM B 20 A / CKT 440, VCM C4-1 DK GRN/WHT / CKT 465, prime 2 s' },
 { label: 'Tylko 1996', value: 'backup z czujnika ciśnienia oleju ok. 28 kPa (4 psi)' },
 { label: 'Tylko 1999 (schemat)', value: 'styki przekaźnika, CKT 120 GRY, masa pompy G404, CKT 490 RED prime' }
 ],
 source: 'https://gm.saturn.team/Chevrolet/Chevy_C_Pickup___2WD/1996/2/1/183/31643',
 sourceTitle: 'GM Service Manual 1999 C/K (6-866, 6-1970) i 1996 C/K Book 2 — Fuel Pump Circuit',
 note: 'Sprawdź w swoim aucie / manualu — GMT400 ma wiele wariantów (rocznik, GVWR, silnik, skrzynia, RPO).',
 electrical: 'fuel-pump',
 related: ['fuel-system', 'masy-1996-1999']
 },
 {
 id: 'passlock-1999',
 title: 'Rozruch i Passlock — obwód (1999)',
 scope: 'Ściśle 1999 (SM 1999 Vol. 4, Theft Deterrent 8-754+, schemat Cell 133 na 8-757).',
 description: 'Zasilania i masa modułu EVO/Passlock, czujnik w stacyjce, sygnał do VCM po Class 2 i lampka SECURITY. Blokada jest paliwowa (wtryskiwacze), nie rozrusznika.',
 rows: [
 { label: 'Zasilania', value: 'GAUGES 10 A / CKT 39 PNK (RUN/START) i SECURITY 10 A / CKT 1740 ORN (stałe)' },
 { label: 'Sygnał czujnika', value: 'CKT 1836 YEL, typowo 0,86–4,28 V' },
 { label: 'Do VCM', value: 'Class 2 CKT 1807 PPL → VCM C4 pin 11' }
 ],
 source: 'https://gm.saturn.team/Chevrolet/Tahoe___4WD/1999/7/4/795/50063',
 sourceTitle: 'GM Service Manual 1999 C/K Vol. 4 — Theft Deterrent (Passlock)',
 note: 'Sprawdź w swoim aucie / manualu — GMT400 ma wiele wariantów (rocznik, GVWR, silnik, skrzynia, RPO).',
 electrical: 'passlock',
 related: ['pinouty-vcm', 'masy-1996-1999']
 }
 ,{
 id: 'kolejnosc-zaplonu',
 title: 'Kolejność zapłonu i numeracja cylindrów (4.3 / 5.0 / 5.7 / 7.4 / 6.5 TD)',
 scope: 'Silniki potwierdzone w SM 1996 Book 1 i SM 1999 Vol. 2; 4.3 tylko SM 1996 (w SM 1999 sekcji 4.3 nie ma).',
 description: 'Jedna karta zbiorcza: kolejność zapłonu, banki cylindrów LH/RH i montaż kopułki crab-cap. Mapy wieżyczek kopułki manuale nie podają — celowo jej nie rysujemy.',
 rows: [
 { label: '4.3 V6 L35', value: '1-6-5-4-3-2; LH 1·3·5, RH 2·4·6' },
 { label: '5.0 L30 / 5.7 L31 / 7.4 L29', value: '1-8-4-3-6-5-7-2; LH 1·3·5·7, RH 2·4·6·8' },
 { label: '6.5 TD (wtrysk)', value: '1-8-7-2-6-5-4-3; bez rozdzielacza i kopułki' },
 { label: 'Kopułka crab-cap', value: 'Wieżyczki poziome, prostopadle do osi silnika; palec przy wskaźniku „6” (V6) / „8” (V8) przy TDC cylindra 1' }
 ],
 source: 'https://gm.saturn.team/Chevrolet/Chevy_C_Pickup___2WD/1996/2/1/183/31639',
 sourceTitle: 'GM Service Manual 1996 C/K Book 1 i 1999 C/K Vol. 2 — tabele specyfikacji i zapłon',
 note: 'Sprawdź w swoim aucie / manualu — GMT400 ma wiele wariantów (rocznik, GVWR, silnik, skrzynia, RPO).',
 electrical: 'ignition-order',
 related: ['ignition-hei-vortec', 'pasek-wielorowkowy']
 },
 {
 id: 'pasek-wielorowkowy',
 title: 'Pasek wielorowkowy (serpentine) — prowadzenie wg silnika',
 scope: '4.3/5.0/5.7 i 7.4 (też K19 tylko 1996) oraz 6.5 TD, z/bez A/C — podpisane rysunki SM 1996 Fig. 40–42, topologia zgodna z SM 1999.',
 description: 'Własny schemat topologiczny SVG zamiast dawnego ASCII: koła, napinacz i strona gładka/rowkowana paska dla każdego wariantu. Bez skali i średnic — manuale ich nie podają.',
 rows: [
 { label: 'Small-block / 7.4', value: 'Wał → napinacz [gł] → alternator → rolka [gł] → A/C lub rolka → wspomaganie → pompa wody [gł] → wał' },
 { label: '6.5 TD', value: 'Dochodzi pompa podciśnienia za wałem; wariant z dwoma alternatorami osobno' },
 { label: 'Procedura 1999', value: 'Napęd 3/8" na napinacz, obrót przeciwnie do wskazówek zegara, pasek na końcu na napinacz' },
 { label: 'Procedura 1996', value: '1/2" breaker na śrubę osi rolki napinacza; nie pozwolić napinaczowi „strzelić”' }
 ],
 source: 'https://gm.saturn.team/Chevrolet/Chevy_C_Pickup___2WD/1996/2/1/183/31639',
 sourceTitle: 'GM Service Manual 1996 C/K Book 1 sekcja 6B (Fig. 40–42) i 1999 C/K Vol. 2 — Drive Belt',
 note: 'Sprawdź w swoim aucie / manualu — GMT400 ma wiele wariantów (rocznik, GVWR, silnik, skrzynia, RPO).',
 electrical: 'belt',
 related: ['kolejnosc-zaplonu', 'charging-cs130-cs144']
 }

];

export function findSchematics(parameters: { id?: string; query?: string }) {
 const id = parameters.id?.toLowerCase().trim() ?? '';
 const query = parameters.query?.toLowerCase().trim() ?? '';
 return SCHEMATICS.filter(item => {
 const idMatch = !id || item.id === id;
 const queryMatch = !query || item.title.toLowerCase().includes(query) || item.scope.toLowerCase().includes(query);
 return idMatch && queryMatch;
 });
}
