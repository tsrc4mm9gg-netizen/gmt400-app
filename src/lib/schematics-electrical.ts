// Dane elektryczne i podciśnieniowe z manuali GM (etap 14): SM 1996 C/K Book 2, SM 1999 C/K Vol. 2–4.
// Roczniki 1996 i 1999 są rozdzielone — nie łącz ich w jedną tabelę (warunek właściciela).
// Wartości przepisane 1:1 ze źródeł; niepewności manuala oznaczone wprost, bez zgadywania.

export type GroundRecord = { year: 1996 | 1999; code: string; engine: string; location: string; circuits: string; source: string };
export type PinRecord = { connector: string; pin: number; color: string; circuit: string; funcPl: string; funcEn: string };
export type PinSet = { id: string; year: 1996 | 1999; engine: string; controller: string; source: string; pins: PinRecord[] };
export type VacuumSet = { id: string; year: 1996 | 1999; engine: string; source: string; rows: { from: string; to: string; note: string }[] };
export type CircuitRow = { element: string; detail: string };

export const WIRE_COLORS: { code: string; en: string; pl: string; swatch: string }[] = [
  { code: 'BLK', en: 'Black', pl: 'czarny', swatch: '#111111' },
  { code: 'WHT', en: 'White', pl: 'biały', swatch: '#f5f5f5' },
  { code: 'PPL', en: 'Purple', pl: 'fioletowy', swatch: '#7b2d8b' },
  { code: 'PNK', en: 'Pink', pl: 'różowy', swatch: '#f2a7c3' },
  { code: 'DK BLU', en: 'Dark Blue', pl: 'ciemnoniebieski', swatch: '#1d3f8f' },
  { code: 'LT BLU', en: 'Light Blue', pl: 'jasnoniebieski', swatch: '#7db3e8' },
  { code: 'BLU', en: 'Blue', pl: 'niebieski', swatch: '#2456c8' },
  { code: 'DK GRN', en: 'Dark Green', pl: 'ciemnozielony', swatch: '#14532d' },
  { code: 'LT GRN', en: 'Light Green', pl: 'jasnozielony', swatch: '#8fd18b' },
  { code: 'GRN', en: 'Green', pl: 'zielony', swatch: '#1e8c45' },
  { code: 'TAN', en: 'Tan', pl: 'beżowy / jasnobrązowy', swatch: '#c8a165' },
  { code: 'GRY', en: 'Gray', pl: 'szary', swatch: '#8a8f98' },
  { code: 'BRN', en: 'Brown', pl: 'brązowy', swatch: '#6b4226' },
  { code: 'ORN', en: 'Orange', pl: 'pomarańczowy', swatch: '#e07b24' },
  { code: 'YEL', en: 'Yellow', pl: 'żółty', swatch: '#f2c618' },
  { code: 'RED', en: 'Red', pl: 'czerwony', swatch: '#c0272d' },
];
export const WIRE_COLOR_NOTE = 'Format GM: KOLOR albo KOLOR/PASEK — pierwszy człon to kolor izolacji, drugi to pasek (np. DK GRN/WHT = ciemnozielony z białym paskiem, BLK/WHT = czarny z białym paskiem). DK = ciemny, LT = jasny. Skróty potwierdzone wystąpieniami w SM 1996 i SM 1999.';

const G = (year: 1996 | 1999, code: string, engine: string, location: string, circuits: string, source: string): GroundRecord => ({ year, code, engine, location, circuits, source });

export const GROUNDS: GroundRecord[] = [
  G(1996, 'G101', 'wszystkie', 'Blacha prawego przedniego nadkola', 'Minus lewego akumulatora, przewód 8 BLK 50', 'SM96 8A-14-2, 8A-14-25'),
  G(1996, 'G102', 'benzyna', 'Prawy przód bloku silnika, przy kole pasowym tłumika drgań', 'Masa silnika z minusa lewego akumulatora, 32 BLK 50', 'SM96 8A-14-2, 8A-14-25'),
  G(1996, 'G102', 'diesel', 'Lewy przód kolektora dolotowego', 'Masa silnika z minusa lewego akumulatora, 32 BLK 50', 'SM96 8A-14-2, 8A-14-25'),
  G(1996, 'G103', 'benzyna', 'Prawy przód silnika, przy obudowie termostatu', 'Wspólny węzeł S103 z G104: VCM, zestaw wskaźników, tempomat, DLC, przekaźnik pompy paliwa, MAF, zawór EVAP purge, pompa paliwa z czujnikiem poziomu, driver cewki zapłonowej', 'SM96 8A-14-10, 8A-14-25'),
  G(1996, 'G104', 'benzyna', 'Góra prawej głowicy, przy środku', 'Wspólny węzeł S103 z G103 — komponenty jak G103', 'SM96 8A-14-10, 8A-14-25'),
  G(1996, 'G104', 'diesel', 'Góra prawej głowicy', 'PCM, bufor czujnika prędkości, zestaw wskaźników, DLC, przekaźnik pompy paliwa, czujniki poziomu paliwa i moduł balansowania', 'SM96 8A-14-11, 8A-14-25'),
  G(1996, 'G105', 'benzyna', 'Prawy przód bloku silnika', 'Sondy lambda z grzałką, ekran VSS, lampy pod maską, siłownik przedniej osi, przełącznik Park/Neutral, BPMV/ABS, przekaźniki stopu/rozrusznika/sprzęgła A/C, dmuchawa i klapy HVAC; 7.4: pompa AIR', 'SM96 8A-14-4..7, 8A-14-26'),
  G(1996, 'G105', 'diesel', 'Góra prawej głowicy', 'Czujnik wody w paliwie, grzałka paliwa, przekaźnik świec żarowych, czujnik niskiego poziomu płynu chłodzącego, lampy pod maską, dmuchawa i klapy HVAC, BPMV, siłownik przedniej osi, sprzęgło A/C, przełącznik Park/Neutral', 'SM96 8A-14-8, 8A-14-9, 8A-14-26'),
  G(1996, 'G110', 'wszystkie', 'Prawy tył komory silnika, pod przewodami nagrzewnicy', 'Masa nadwozia; nieizolowana taśma masowa do G111', 'SM96 8A-14-2, 8A-14-26'),
  G(1996, 'G111', 'wszystkie', 'Prawy tył silnika', 'Masa silnika; nieizolowana taśma masowa do G110', 'SM96 8A-14-2, 8A-14-26'),
  G(1996, 'G112', 'wszystkie', 'Prawy przód komory silnika, pod lampą zwijaną pod maską', 'Prawe lampy przednie, klaksony, silnik dodatkowego wentylatora chłodzenia', 'SM96 8A-14-1, 8A-14-26'),
  G(1996, 'G113', 'wszystkie', 'Na pasie przednim chłodnicy, przy lewym reflektorze', 'Lewe lampy przednie, klakson lewy (K3 H/D), pompki spryskiwaczy szyby przedniej i tylnej', 'SM96 8A-14-0, 8A-14-26'),
  G(1996, 'G150', 'VIN M, R, J', 'Prawy przód silnika, przy obudowie termostatu', 'Czujniki discriminating SIR lewy/prawy i moduł DERM, pin A1', 'SM96 8A-14-18, 8A-14-26'),
  G(1996, 'G200', 'wszystkie', 'Za lewą stroną deski rozdzielczej, pod skrzynką bezpieczników', 'Główna masa deski: zestaw wskaźników, gniazda zasilania, HVAC, zapalniczka, przełączniki drzwiowe, ściemniacz, moduł wycieraczek, przerywacz kierunkowskazów/awaryjnych, TCCM, DLC, BTSI, stacyjka, kolumna, radio, moduł DRL, alarm, lampy dachowe i lusterka, wzmacniacz audio, fotel elektryczny, szyby/zamki/lusterka elektryczne, odbiornik zdalnego zamka, moduł oświetlenia wnętrza', 'SM96 8A-14-2,3,15,16,17,19; 8A-14-26'),
  G(1996, 'G201', 'wszystkie', 'Za lewą stroną deski rozdzielczej, pod skrzynką bezpieczników', 'Moduł DERM SIR, pin A2', 'SM96 8A-14-18, 8A-14-26'),
  G(1996, 'G400', 'Suburban/Utility', 'Prawy słupek B', 'Tylna masa nadwozia: dodatkowa dmuchawa i klapy tylnego HVAC, przełącznik tylnych drzwi, maty grzewcze drzwi cargo i klapy, tylna wycieraczka, trzecie światło stop', 'SM96 8A-14-14, 8A-14-26'),
  G(1996, 'G401', 'wszystkie', 'Tył lewej podłużnicy ramy, za zderzakiem', 'Tylne lampy pozycyjne/stop/kierunkowskaz/cofania, podświetlenie tablicy, masa przyczepy; pickup DRW także lampy obrysowe i markery klapy', 'SM96 8A-14-12, 8A-14-13, 8A-14-26'),
  G(1996, 'G404', 'diesel, podwójne zbiorniki', 'Wewnątrz lewej podłużnicy ramy, przy tylnej poprzeczce', 'Pompa podająca paliwa i pompa balansująca', 'SM96 8A-14-18, 8A-14-26'),
  G(1996, 'G900', 'pickup DRW', 'Przy klapie tylnej (endgate)', 'Masa lamp markerów klapy tylnej, dalej przez S411 do G401', 'SM96 8A-14-13, 8A-14-26'),
  G(1999, 'G101', 'wszystkie', 'Na blasze prawego przedniego nadkola', 'Minus lewego akumulatora, 8 BLK 50', 'SM99 8-383, 8-418'),
  G(1999, 'G102', 'diesel', 'Lewa przednia strona kolektora dolotowego', 'Minus lewego akumulatora, 32 BLK 50 (oznaczenie Diesel na schemacie)', 'SM99 8-383, 8-418'),
  G(1999, 'G103', 'benzyna', 'Prawa przednia strona silnika, przy obudowie termostatu', 'Wspólny węzeł S103 z G104: VCM, przekaźnik pompy paliwa, moduł skrzyni rozdzielczej, zestaw wskaźników, tempomat, moduł EVO/Passlock, DLC, wyłączniki ciśnieniowe A/C, MAF, moduł sterowania zapłonem', 'SM99 8-379, 8-418'),
  G(1999, 'G104', '5.0/5.7', 'Tył prawej głowicy', 'Wspólny węzeł S103 z G103 — komponenty jak G103', 'SM99 8-379, 8-418'),
  G(1999, 'G104', '6.5 diesel', 'Górny tył prawej głowicy', 'PCM, przekaźnik pompy paliwa, moduł skrzyni rozdzielczej, EVO/Passlock, bufor VSS, zestaw wskaźników, DLC, czujniki poziomu paliwa (podwójne zbiorniki), MAF', 'SM99 8-380, 8-418'),
  G(1999, 'G104', '7.4', 'Tył bloku silnika, pod prawą głowicą', 'Wspólny węzeł S103 z G103 — komponenty jak G103', 'SM99 8-379, 8-418'),
  G(1999, 'G105', 'benzyna', 'Prawa przednia strona bloku silnika', 'EBCM/ABS, przełącznik ostrzegawczy ciśnienia hamulców, sondy lambda z grzałką, ekran VSS, siłownik przedniej osi, przełącznik Park/Neutral; 7.4: pompa A.I.R.', 'SM99 8-381, 8-382, 8-418'),
  G(1999, 'G105', 'diesel', 'Prawy tył głowicy, śruba dolotowa cylindra nr 7', 'EBCM/ABS, czujnik wody w filtrze paliwa, czujnik niskiego poziomu płynu chłodzącego, przełącznik Park/Neutral, sondy lambda', 'SM99 8-381, 8-382, 8-418'),
  G(1999, 'G108', 'wszystkie', 'Górny środek przegrody grodziowej (bulkhead)', 'Lampa pod maską przez taśmę masową', 'SM99 8-383, 8-418'),
  G(1999, 'G110', 'wszystkie', 'Prawy tył komory silnika, pod przewodami nagrzewnicy', 'Nieizolowana taśma masowa do G111', 'SM99 8-383, 8-418'),
  G(1999, 'G111', 'wszystkie', 'Prawa tylna strona silnika', 'Nieizolowana taśma masowa do G110', 'SM99 8-383, 8-418'),
  G(1999, 'G112', 'wszystkie', 'Rozbieżność w manualu: komora silnika za prawym akumulatorem (8-88) / prawy przód komory przy nadkolu (8-745)', 'Prawe lampy przednie, klaksony, silnik dodatkowego wentylatora chłodzenia', 'SM99 8-377, 8-88, 8-745'),
  G(1999, 'G113', 'wszystkie', 'Na pasie przednim chłodnicy, przy lewym reflektorze', 'Lewe lampy przednie, lampa przeciwmgłowa lewa, pompka spryskiwacza szyby', 'SM99 8-378, 8-418'),
  G(1999, 'G115', 'NC1', 'Przy masie pompy AIR, na podłużnicy ramy', 'Pompa A.I.R. (powietrza wtórnego)', 'SM99 8-383, 8-418'),
  G(1999, 'G200', 'wszystkie', 'Za lewą stroną deski rozdzielczej, pod skrzynką bezpieczników, na belce poprzecznej', 'Ściemniacz świateł/deski, moduł wycieraczek, przerywacz kierunkowskazów, convenience center, TCCM, DLC, gniazda zasilania, HVAC, zapalniczka, przełączniki drzwiowe i funkcyjne, lampy dachowe, lusterka podświetlane i elektrochromatyczne, radio i wzmacniacz, alarm, moduł DRL, moduł niskiego poziomu płynu chłodzącego', 'SM99 8-384..387, 8-418'),
  G(1999, 'G201', 'wszystkie', 'Za lewą stroną deski rozdzielczej, pod skrzynką bezpieczników, na belce poprzecznej', 'Moduł diagnostyczny SIR i przedni czujnik discriminating SIR', 'SM99 8-388, 8-418'),
  G(1999, 'G202', 'wszystkie', 'Prawa strona deski rozdzielczej, na wsporniku komory HVAC (plenum)', 'Dmuchawa i przekaźnik wysokiego biegu, klapy HVAC, zamki/szyby/lusterka elektryczne, fotele elektryczne i podgrzewane, przełączniki pasów, odbiornik zdalnego zamka, moduł oświetlenia wnętrza, moduł nadwozia, wzmacniacz audio, dioda LED zabezpieczenia, tylne gniazdo zasilania konsoli', 'SM99 8-389..392, 8-418'),
  G(1999, 'G300', 'Extended/Crew Cab', 'W połowie wysokości prawej strony słupka C', 'Mata grzewcza tylnej szyby', 'SM99 8-388, 8-418'),
  G(1999, 'G400', 'Utility/Suburban', 'Prawa strona słupka B, przy ryglu drzwi', 'Dodatkowy HVAC tyłu, przełączniki drzwi/klapy, tylne gniazdo zasilania, lampy sufitowe, tylna wycieraczka, moduł zamka drzwi cargo, przekaźniki klapy i zamka cargo, lampka konsoli dachowej', 'SM99 8-393, 8-418'),
  G(1999, 'G401', 'wszystkie', 'Tył lewej podłużnicy ramy, za zderzakiem', 'Tylne lampy pozycyjne/stop/kierunkowskaz/cofania, podświetlenie tablicy, masa przyczepy; pickup DRW także lampy obrysowe i markery klapy', 'SM99 8-394, 8-395, 8-418'),
  G(1999, 'G403', 'wszystkie', 'Lewa tylna podłużnica ramy za zderzakiem', 'Kod w tytułach schematów 8-394/8-395, ale terminal na rysunkach oznaczono G401 — prawdopodobny błąd manuala, obwodów nie przypisujemy', 'SM99 8-394, 8-395, 8-89'),
  G(1999, 'G404', 'wszystkie', 'Wewnątrz lewej podłużnicy ramy, przy tylnej poprzeczce', 'Pompa paliwa z czujnikiem poziomu; przy podwójnych zbiornikach pompa główna i dodatkowa', 'SM99 8-388, 8-418'),
];

const V = (id: string, year: 1996 | 1999, engine: string, source: string, rows: [string, string, string][]): VacuumSet => ({ id, year, engine, source, rows: rows.map(([from, to, note]) => ({ from, to, note })) });

export const VACUUM_SETS: VacuumSet[] = [
  V('vac-1996-43', 1996, '4.3 Vortec (VIN W)', 'SM 1996 Book 2, Emission Hose Routing 6E-34', [
    ['Zbiornik paliwa (przewód oparów)', 'EVAP canister', 'wchodzi w canister'],
    ['EVAP canister', 'EVAP Purge Vacuum Switch', 'purge hose, długa, nad silnikiem'],
    ['EVAP Purge Vacuum Switch', 'EVAP Purge Solenoid', 'krótki wężyk, szeregowo'],
    ['EVAP Purge Solenoid', 'kolektor dolotowy', 'port podciśnienia przy solenoidzie; rysunek nie numeruje portu kolektora'],
    ['Zawór PCV (pokrywa zaworów)', 'port kolektora dolotowego', 'ukośny wężyk'],
    ['EVAP canister', 'odpowietrzenie (canister vent)', 'otwarty vent, bez elektrozaworu vent w 1996'],
    ['Czujnik MAP', 'kolektor dolotowy', 'montaż bezpośredni, brak wężyka'],
  ]),
  V('vac-1996-5057', 1996, '5.0 / 5.7 Vortec', 'SM 1996 Book 2, Emission Hose Routing 6E-485', [
    ['Zbiornik paliwa (przewód oparów)', 'EVAP canister', ''],
    ['EVAP canister', 'EVAP Purge Vacuum Switch', 'purge hose'],
    ['EVAP Purge Vacuum Switch', 'EVAP Purge Solenoid', 'szeregowo, krótki wężyk'],
    ['EVAP Purge Solenoid', 'kolektor dolotowy', 'port podciśnienia przy solenoidzie'],
    ['Zawór PCV', 'port kolektora dolotowego', ''],
    ['EVAP canister', 'odpowietrzenie (canister vent)', 'otwarty vent, bez elektrozaworu'],
    ['Czujnik MAP', 'kolektor dolotowy', 'bezpośrednio, brak wężyka'],
  ]),
  V('vac-1999-5057', 1999, '5.0 / 5.7 Vortec', 'SM 1999 Vol. 2, Emission Hose Routing 6-863', [
    ['Zbiornik paliwa (przewód oparów)', 'EVAP canister', ''],
    ['EVAP canister', 'EVAP Purge Valve', 'purge hose z portem testowym EVAP Service Port między canisterem a zaworem; brak vacuum switch (inaczej niż 1996)'],
    ['EVAP Purge Valve', 'kolektor dolotowy', 'krótki wężyk do portu po lewej stronie kolektora'],
    ['Zawór PCV (pokrywa zaworów)', 'port kolektora dolotowego', 'ukośny wężyk'],
    ['EVAP canister', 'EVAP Vent Valve', 'elektrozawór vent na canisterze (nowość vs 1996)'],
    ['EVAP Vent Valve', 'odpowietrzenie', 'krótki vent hose'],
    ['Czujnik MAP', 'kolektor dolotowy', 'bezpośrednio, brak wężyka'],
  ]),
  V('vac-1996-74', 1996, '7.4 Vortec L29', 'SM 1996 Book 2, Emission Hose Routing 6E-485', [
    ['Zbiornik paliwa (przewód oparów)', 'EVAP canister', ''],
    ['EVAP canister', 'EVAP Purge Solenoid', 'purge hose; brak vacuum switch już w 1996 dla 7.4, brak service port na rysunku'],
    ['EVAP Purge Solenoid', 'kolektor dolotowy', 'przy porcie PCV/kolektora'],
    ['Zawór PCV', 'port kolektora dolotowego', 'krótki, poziomy wężyk'],
    ['Odpowietrzenie skrzyni korbowej (pokrywa zaworów)', 'przepustnica / dolot', 'strona czysta dolotu, ukośny wężyk'],
    ['Regulator ciśnienia paliwa', 'kolektor dolotowy', 'krótki wężyk podciśnienia regulatora — tylko 7.4 ma go na rysunku'],
    ['Czujnik MAP', 'kolektor dolotowy', 'bezpośrednio; canister ma otwarty vent'],
  ]),
  V('vac-1999-74', 1999, '7.4 Vortec L29', 'SM 1999 Vol. 3, Emission Hose Routing 6-1967', [
    ['Zbiornik paliwa (przewód oparów)', 'EVAP canister', ''],
    ['EVAP canister', 'EVAP Purge Solenoid', 'purge hose'],
    ['EVAP Purge Solenoid', 'kolektor dolotowy', ''],
    ['Zawór PCV', 'port kolektora dolotowego', 'krótki poziomy wężyk'],
    ['Odpowietrzenie skrzyni korbowej', 'przepustnica / dolot', ''],
    ['Regulator ciśnienia paliwa', 'kolektor dolotowy', 'krótki wężyk'],
    ['Czujnik MAP', 'kolektor dolotowy', 'bezpośrednio; vent jako króciec na canisterze — legenda 7.4 nie wymienia osobnego vent valve ani service port (inaczej niż 5.0/5.7 1999)'],
  ]),
];

export const FUEL_PUMP_1999: CircuitRow[] = [
  { element: 'Zasilanie stałe → bezpiecznik ECM B 20 A', detail: 'Underhood Fuse Block (F11/G12), dalej CKT 440, 1.0 ORN, splice S101' },
  { element: 'CKT 440 → przekaźnik pompy, styk 87', detail: 'gniazdo B1 w skrzynce pod maską' },
  { element: 'Przekaźnik styk 30 → pompa paliwa', detail: 'CKT 120, 1.0 GRY, do pompy w zbiorniku (pin B, przez C103 pin B)' },
  { element: 'Masa pompy', detail: 'pin A → CKT 150 BLK (5.7) / BLK/WHT (7.4) → masa G404' },
  { element: 'Sterowanie cewki przekaźnika', detail: 'VCM C4 pin 1 → CKT 465 DK GRN/WHT → styk 85 (Fuel Pump Relay Control)' },
  { element: 'Masa cewki przekaźnika', detail: 'styk 86 → CKT 451 BLK/WHT → S103 → masy G103 i G104' },
  { element: 'Złącze testowe (prime connector)', detail: 'CKT 490 RED → styk 87A; podanie +12 V zasila pompę przez styk spoczynkowy 87A–30, z pominięciem VCM' },
  { element: 'Logika VCM', detail: 'zapłon ON: przekaźnik na 2 s (prime); brak impulsów odniesienia zapłonu w 2 s — wyłączenie; kręcenie/praca — włączony' },
  { element: 'Czujnik ciśnienia oleju', detail: 'w 1999 NIE ma funkcji backup pompy — na schemacie występuje tylko czujnik wskaźnika (inaczej niż 1996)' },
];
export const FUEL_PUMP_1996: CircuitRow[] = [
  { element: 'Bezpiecznik ECM B 20 A', detail: 'G12–F11, CKT 440, obciążenie: pompa paliwa i PCM/VCM — ten sam co 1999' },
  { element: 'Przekaźnik pompy', detail: 'w skrzynce bezpieczników i przekaźników pod maską (Underhood Fuse and Relay Center)' },
  { element: 'Sterowanie cewki', detail: 'VCM C4 pin 1, DK GRN/WHT, CKT 465 (Fuel Pump Relay Control)' },
  { element: 'Logika VCM', detail: 'zapłon ON: przekaźnik na 2 s; brak impulsów odniesienia — wyłączenie; kręcenie/praca — włączony' },
  { element: 'Złącze testowe', detail: 'fuel pump test terminal po stronie kierowcy komory silnika; +12 V przez bezpiecznik włącza pompę przy zgaszonym silniku' },
  { element: 'Czujnik ciśnienia oleju — backup (tylko 1996)', detail: 'styk zamykany przy ok. 28 kPa (4 psi) zasila pompę równolegle do przekaźnika; awaria przekaźnika = długie kręcenie, pompa rusza po wzroście ciśnienia oleju. Montaż w bloku przy aparacie zapłonowym (opis 4.3)' },
  { element: 'Kolory/CKT zasilania i mas', detail: 'brak schematu 8A w posiadanym Book 2 — nie przenosimy wartości 1999 (CKT 120/150/451, styki 85/86/87/87A/30) na 1996' },
];

export const PASSLOCK_1999: CircuitRow[] = [
  { element: 'Zasilanie zapłonowe modułu', detail: 'GAUGES 10 A (RUN/START) → CKT 39 PNK → EVO/Passlock B3' },
  { element: 'Zasilanie stałe modułu', detail: 'SECURITY 10 A → CKT 1740 ORN → EVO/Passlock B8' },
  { element: 'Masa modułu', detail: 'B1 → CKT 451 BLK/WHT → S103 → G103 (benzyna) / G104 (diesel)' },
  { element: 'Zasilanie czujnika Passlock', detail: 'A5 (12 V ref) → CKT 812 RED/WHT → czujnik pin 3' },
  { element: 'Sygnał czujnika', detail: 'czujnik pin 1 → CKT 1836 YEL → B7; typowo 0,86–4,28 V, 10 wariantów rezystora do 13 kΩ' },
  { element: 'Masa czujnika', detail: 'czujnik pin 2 → CKT 1057 ORN/BLK → B5' },
  { element: 'Czujnik', detail: '2 czujniki hall-effect (tamper i security) + rezystor tamper, magnes wkładki zamka; brak pelletu w kluczyku' },
  { element: 'Moduł → VCM', detail: 'B4 → CKT 1807 PPL, Class 2 → VCM C4 pin 11 (benzyna) / PCM C3 pin 8 (diesel); hasło VTD' },
  { element: 'Lampka SECURITY', detail: 'B2 → CKT 749 YEL → zestaw wskaźników pin 26' },
  { element: 'Działanie blokady', detail: 'poprawne dane: VCM zezwala na wtryskiwacze; błędne/brak: wtryskiwacze OFF, start i gaśnięcie, SECURITY świeci/miga ok. 10 min (tamper). Passlock NIE odcina rozrusznika — blokada jest paliwowa' },
  { element: 'Fail-enabled', detail: 'utrata Class 2 po otrzymaniu hasła w danym cyklu: silnik pracuje dalej, SECURITY świeci stale; utrata przed cyklem: brak startu' },
];

export const PIN_SETS: PinSet[] = [
 {
  "id": "pin-1999-5057",
  "year": 1999,
  "engine": "5.0 / 5.7 Vortec",
  "controller": "VCM (Black Box), złącza C1 BLU / C2 RED / C3 CLR 32-pin, C4 BLK 24-pin",
  "source": "SM 1999 Vol. 2, VCM Connector End Views 6-916..6-919",
  "pins": [
   {
    "connector": "C1",
    "pin": 1,
    "color": "-",
    "circuit": "-",
    "funcEn": "Not Used",
    "funcPl": "nieużywany"
   },
   {
    "connector": "C1",
    "pin": 2,
    "color": "-",
    "circuit": "-",
    "funcEn": "Not Used",
    "funcPl": "nieużywany"
   },
   {
    "connector": "C1",
    "pin": 3,
    "color": "BRN/WHT",
    "circuit": "633",
    "funcEn": "1X CMP Sensor Signal",
    "funcPl": "sygnał czujnika położenia wałka (CMP) 1X"
   },
   {
    "connector": "C1",
    "pin": 4,
    "color": "-",
    "circuit": "-",
    "funcEn": "Not Used",
    "funcPl": "nieużywany"
   },
   {
    "connector": "C1",
    "pin": 5,
    "color": "-",
    "circuit": "-",
    "funcEn": "Not Used",
    "funcPl": "nieużywany"
   },
   {
    "connector": "C1",
    "pin": 6,
    "color": "-",
    "circuit": "-",
    "funcEn": "Not Used",
    "funcPl": "nieużywany"
   },
   {
    "connector": "C1",
    "pin": 7,
    "color": "TAN",
    "circuit": "1667",
    "funcEn": "HO2S Bank 2 Sensor 1 Low",
    "funcPl": "sonda lambda rząd 2 czujnik 1 – masa/niskie"
   },
   {
    "connector": "C1",
    "pin": 8,
    "color": "PNK/BLK",
    "circuit": "632",
    "funcEn": "CMP Sensor Ground",
    "funcPl": "masa czujnika CMP"
   },
   {
    "connector": "C1",
    "pin": 9,
    "color": "PPL",
    "circuit": "30",
    "funcEn": "Fuel Level Output",
    "funcPl": "wyjście poziomu paliwa"
   },
   {
    "connector": "C1",
    "pin": 10,
    "color": "TAN/BLK",
    "circuit": "422",
    "funcEn": "TCC Solenoid Control",
    "funcPl": "sterowanie elektrozaworem TCC"
   },
   {
    "connector": "C1",
    "pin": 11,
    "color": "-",
    "circuit": "-",
    "funcEn": "Not Used",
    "funcPl": "nieużywany"
   },
   {
    "connector": "C1",
    "pin": 12,
    "color": "-",
    "circuit": "-",
    "funcEn": "Not Used",
    "funcPl": "nieużywany"
   },
   {
    "connector": "C1",
    "pin": 13,
    "color": "WHT",
    "circuit": "687",
    "funcEn": "3-2 SS Valve Assembly Control",
    "funcPl": "sterowanie elektrozaworem 3-2 (skrzynia)"
   },
   {
    "connector": "C1",
    "pin": 14,
    "color": "BRN",
    "circuit": "436",
    "funcEn": "AIR Pump Relay Control",
    "funcPl": "sterowanie przekaźnikiem pompy AIR"
   },
   {
    "connector": "C1",
    "pin": 15,
    "color": "YEL/BLK",
    "circuit": "1827",
    "funcEn": "Vehicle Speed Output",
    "funcPl": "wyjście prędkości pojazdu"
   },
   {
    "connector": "C1",
    "pin": 16,
    "color": "-",
    "circuit": "-",
    "funcEn": "Not Used",
    "funcPl": "nieużywany"
   },
   {
    "connector": "C1",
    "pin": 17,
    "color": "-",
    "circuit": "-",
    "funcEn": "Not Used",
    "funcPl": "nieużywany"
   },
   {
    "connector": "C1",
    "pin": 18,
    "color": "-",
    "circuit": "-",
    "funcEn": "Not Used",
    "funcPl": "nieużywany"
   },
   {
    "connector": "C1",
    "pin": 19,
    "color": "PPL/WHT",
    "circuit": "1665",
    "funcEn": "HO2S Bank 1 Sensor 1 High",
    "funcPl": "sonda lambda rząd 1 czujnik 1 – sygnał"
   },
   {
    "connector": "C1",
    "pin": 20,
    "color": "PPL",
    "circuit": "1670",
    "funcEn": "HO2S Bank 2 Sensor 2 High without C6P (under 8600 GVW) / HO2S Bank 1 Sensor 2 High with C6P (over 8600 GVW)",
    "funcPl": "sonda lambda czujnik 2 – sygnał (zależnie od C6P/GVW)"
   },
   {
    "connector": "C1",
    "pin": 21,
    "color": "PPL",
    "circuit": "1666",
    "funcEn": "HO2S Bank 2 Sensor 1 High",
    "funcPl": "sonda lambda rząd 2 czujnik 1 – sygnał"
   },
   {
    "connector": "C1",
    "pin": 22,
    "color": "PPL/WHT",
    "circuit": "1668",
    "funcEn": "HO2S Bank 2 Sensor 2 High with C6P (over 8600 GVW) / HO2S Bank 1 Sensor 2 High without C6P (under 8600 GVW)",
    "funcPl": "sonda lambda czujnik 2 – sygnał (zależnie od C6P/GVW)"
   },
   {
    "connector": "C1",
    "pin": 23,
    "color": "-",
    "circuit": "-",
    "funcEn": "Not Used",
    "funcPl": "nieużywany"
   },
   {
    "connector": "C1",
    "pin": 24,
    "color": "TAN",
    "circuit": "1671",
    "funcEn": "HO2S Bank 2 Sensor 2 Low without C6P (under 8600 GVW) / HO2S Bank 1 Sensor 2 Low with C6P (over 8600 GVW)",
    "funcPl": "sonda lambda czujnik 2 – masa/niskie (zależnie od C6P/GVW)"
   },
   {
    "connector": "C1",
    "pin": 25,
    "color": "TAN/WHT",
    "circuit": "1653",
    "funcEn": "HO2S Bank 1 Sensor 1 Low",
    "funcPl": "sonda lambda rząd 1 czujnik 1 – masa/niskie"
   },
   {
    "connector": "C1",
    "pin": 26,
    "color": "TAN/WHT",
    "circuit": "1669",
    "funcEn": "HO2S Bank 2 Sensor 2 Low with C6P (over 8600 GVW) / HO2S Bank 1 Sensor 2 Low without C6P (under 8600 GVW)",
    "funcPl": "sonda lambda czujnik 2 – masa/niskie (zależnie od C6P/GVW)"
   },
   {
    "connector": "C1",
    "pin": 27,
    "color": "-",
    "circuit": "-",
    "funcEn": "Not Used",
    "funcPl": "nieużywany"
   },
   {
    "connector": "C1",
    "pin": 28,
    "color": "PPL",
    "circuit": "574",
    "funcEn": "CKP Sensor Ground",
    "funcPl": "masa czujnika położenia wału (CKP)"
   },
   {
    "connector": "C1",
    "pin": 29,
    "color": "LT/GRN/BLK",
    "circuit": "822",
    "funcEn": "VSS Low",
    "funcPl": "czujnik prędkości (VSS) – niskie/masa"
   },
   {
    "connector": "C1",
    "pin": 30,
    "color": "PPL/WHT",
    "circuit": "821",
    "funcEn": "VSS High",
    "funcPl": "VSS – sygnał"
   },
   {
    "connector": "C1",
    "pin": 31,
    "color": "YEL",
    "circuit": "573",
    "funcEn": "4X CKP Sensor Signal",
    "funcPl": "sygnał CKP 4X"
   },
   {
    "connector": "C1",
    "pin": 32,
    "color": "-",
    "circuit": "-",
    "funcEn": "Not Used",
    "funcPl": "nieużywany"
   },
   {
    "connector": "C2",
    "pin": 1,
    "color": "-",
    "circuit": "-",
    "funcEn": "Not Used",
    "funcPl": "nieużywany"
   },
   {
    "connector": "C2",
    "pin": 2,
    "color": "WHT",
    "circuit": "1310",
    "funcEn": "EVAP Canister Vent Valve Control",
    "funcPl": "sterowanie zaworem wentylacji EVAP"
   },
   {
    "connector": "C2",
    "pin": 3,
    "color": "-",
    "circuit": "-",
    "funcEn": "Not Used",
    "funcPl": "nieużywany"
   },
   {
    "connector": "C2",
    "pin": 4,
    "color": "YEL/BLK",
    "circuit": "1223",
    "funcEn": "2-3 SS Valve Control",
    "funcPl": "elektrozawór zmiany 2-3"
   },
   {
    "connector": "C2",
    "pin": 5,
    "color": "-",
    "circuit": "-",
    "funcEn": "Not Used",
    "funcPl": "nieużywany"
   },
   {
    "connector": "C2",
    "pin": 6,
    "color": "LT/GRN",
    "circuit": "1222",
    "funcEn": "1-2 SS Valve Control",
    "funcPl": "elektrozawór zmiany 1-2"
   },
   {
    "connector": "C2",
    "pin": 7,
    "color": "BRN",
    "circuit": "418",
    "funcEn": "TCC PWM SOL Valve Control",
    "funcPl": "elektrozawór PWM TCC"
   },
   {
    "connector": "C2",
    "pin": 8,
    "color": "BLK",
    "circuit": "1744",
    "funcEn": "Fuel Injector #1 Driver",
    "funcPl": "sterowanie wtryskiwaczem 1"
   },
   {
    "connector": "C2",
    "pin": 9,
    "color": "DK/BLU/WHT",
    "circuit": "878",
    "funcEn": "Fuel Injector #8 Driver",
    "funcPl": "sterowanie wtryskiwaczem 8"
   },
   {
    "connector": "C2",
    "pin": 10,
    "color": "BRN",
    "circuit": "1456",
    "funcEn": "EGR Pintle Position Signal",
    "funcPl": "sygnał położenia trzpienia EGR"
   },
   {
    "connector": "C2",
    "pin": 11,
    "color": "LT/GRN/BLK",
    "circuit": "1745",
    "funcEn": "Fuel Injector #2 Driver",
    "funcPl": "sterowanie wtryskiwaczem 2"
   },
   {
    "connector": "C2",
    "pin": 12,
    "color": "RED/BLK",
    "circuit": "877",
    "funcEn": "Fuel Injector #7 Driver",
    "funcPl": "sterowanie wtryskiwaczem 7"
   },
   {
    "connector": "C2",
    "pin": 13,
    "color": "LT/GRN/WHT",
    "circuit": "1749",
    "funcEn": "IAC Coil B High",
    "funcPl": "silnik krokowy biegu jałowego (IAC) cewka B wysokie"
   },
   {
    "connector": "C2",
    "pin": 14,
    "color": "LT/BLU/WHT",
    "circuit": "1747",
    "funcEn": "IAC Coil A High",
    "funcPl": "IAC cewka A wysokie"
   },
   {
    "connector": "C2",
    "pin": 15,
    "color": "BLK/WHT",
    "circuit": "845",
    "funcEn": "Fuel Injector #5 Driver",
    "funcPl": "sterowanie wtryskiwaczem 5"
   },
   {
    "connector": "C2",
    "pin": 16,
    "color": "YEL/BLK",
    "circuit": "846",
    "funcEn": "Fuel Injector #6 Driver",
    "funcPl": "sterowanie wtryskiwaczem 6"
   },
   {
    "connector": "C2",
    "pin": 17,
    "color": "-",
    "circuit": "-",
    "funcEn": "Not Used",
    "funcPl": "nieużywany"
   },
   {
    "connector": "C2",
    "pin": 18,
    "color": "-",
    "circuit": "-",
    "funcEn": "Not Used",
    "funcPl": "nieużywany"
   },
   {
    "connector": "C2",
    "pin": 19,
    "color": "DK/BLU",
    "circuit": "496",
    "funcEn": "KS Input",
    "funcPl": "wejście czujnika spalania stukowego (KS)"
   },
   {
    "connector": "C2",
    "pin": 20,
    "color": "-",
    "circuit": "-",
    "funcEn": "Not Used",
    "funcPl": "nieużywany"
   },
   {
    "connector": "C2",
    "pin": 21,
    "color": "LT/GRN",
    "circuit": "432",
    "funcEn": "MAP Sensor Signal",
    "funcPl": "sygnał MAP"
   },
   {
    "connector": "C2",
    "pin": 22,
    "color": "TAN",
    "circuit": "472",
    "funcEn": "IAT Sensor Signal",
    "funcPl": "sygnał temperatury powietrza (IAT)"
   },
   {
    "connector": "C2",
    "pin": 23,
    "color": "YEL",
    "circuit": "410",
    "funcEn": "ECT Sensor Signal",
    "funcPl": "sygnał temperatury płynu (ECT)"
   },
   {
    "connector": "C2",
    "pin": 24,
    "color": "DK/BLU",
    "circuit": "417",
    "funcEn": "TP Sensor Signal",
    "funcPl": "sygnał położenia przepustnicy (TP)"
   },
   {
    "connector": "C2",
    "pin": 25,
    "color": "DK/GRN",
    "circuit": "890",
    "funcEn": "Fuel Tank Pressure Sensor Signal",
    "funcPl": "sygnał ciśnienia w zbiorniku paliwa"
   },
   {
    "connector": "C2",
    "pin": 26,
    "color": "-",
    "circuit": "-",
    "funcEn": "Not Used",
    "funcPl": "nieużywany"
   },
   {
    "connector": "C2",
    "pin": 27,
    "color": "YEL/BLK",
    "circuit": "1227",
    "funcEn": "TFT Sensor Signal (Automatic Transmission only)",
    "funcPl": "sygnał temperatury oleju skrzyni (TFT, tylko automat)"
   },
   {
    "connector": "C2",
    "pin": 28,
    "color": "YEL",
    "circuit": "492",
    "funcEn": "MAF Sensor Signal",
    "funcPl": "sygnał przepływomierza (MAF)"
   },
   {
    "connector": "C2",
    "pin": 29,
    "color": "LT/GRN/BLK",
    "circuit": "444",
    "funcEn": "IAC Coil B Low",
    "funcPl": "IAC cewka B niskie"
   },
   {
    "connector": "C2",
    "pin": 30,
    "color": "LT/BLU/BLK",
    "circuit": "1748",
    "funcEn": "IAC Coil A Low",
    "funcPl": "IAC cewka A niskie"
   },
   {
    "connector": "C2",
    "pin": 31,
    "color": "LT/BLU/BLK",
    "circuit": "844",
    "funcEn": "Fuel Injector #4 Driver",
    "funcPl": "sterowanie wtryskiwaczem 4"
   },
   {
    "connector": "C2",
    "pin": 32,
    "color": "PNK/BLK",
    "circuit": "1746",
    "funcEn": "Fuel Injector #3 Driver",
    "funcPl": "sterowanie wtryskiwaczem 3"
   },
   {
    "connector": "C3",
    "pin": 1,
    "color": "DK/GRN/WHT",
    "circuit": "459",
    "funcEn": "A/C Compressor Clutch Relay Control",
    "funcPl": "sterowanie przekaźnikiem sprzęgła klimatyzacji"
   },
   {
    "connector": "C3",
    "pin": 2,
    "color": "DK/GRN/WHT",
    "circuit": "428",
    "funcEn": "EVAP Canister Purge Valve Control",
    "funcPl": "sterowanie zaworem przepłukiwania EVAP"
   },
   {
    "connector": "C3",
    "pin": 3,
    "color": "-",
    "circuit": "-",
    "funcEn": "Not Used",
    "funcPl": "nieużywany"
   },
   {
    "connector": "C3",
    "pin": 4,
    "color": "BLK",
    "circuit": "452",
    "funcEn": "Sensor Ground",
    "funcPl": "masa czujników"
   },
   {
    "connector": "C3",
    "pin": 5,
    "color": "-",
    "circuit": "-",
    "funcEn": "Not Used",
    "funcPl": "nieużywany"
   },
   {
    "connector": "C3",
    "pin": 6,
    "color": "RED/BLK",
    "circuit": "1228",
    "funcEn": "PC SOL Valve High",
    "funcPl": "elektrozawór ciśnienia (PC) wysokie"
   },
   {
    "connector": "C3",
    "pin": 7,
    "color": "DK/BLU/WHT",
    "circuit": "1231",
    "funcEn": "Transmission Input Speed Sensor Low (4L80E)",
    "funcPl": "czujnik prędkości wejściowej skrzyni – niskie (4L80E)"
   },
   {
    "connector": "C3",
    "pin": 8,
    "color": "RED/BLK",
    "circuit": "1230",
    "funcEn": "Transmission Input Speed Sensor High (4L80E)",
    "funcPl": "czujnik prędkości wejściowej skrzyni – sygnał (4L80E)"
   },
   {
    "connector": "C3",
    "pin": 9,
    "color": "WHT",
    "circuit": "423",
    "funcEn": "IC Control",
    "funcPl": "sterowanie zapłonem (IC)"
   },
   {
    "connector": "C3",
    "pin": 10,
    "color": "-",
    "circuit": "-",
    "funcEn": "Not Used",
    "funcPl": "nieużywany"
   },
   {
    "connector": "C3",
    "pin": 11,
    "color": "RED",
    "circuit": "1226",
    "funcEn": "Transmission Range C Input",
    "funcPl": "wejście zakresu skrzyni C"
   },
   {
    "connector": "C3",
    "pin": 12,
    "color": "GRY",
    "circuit": "416",
    "funcEn": "5 Volt Reference",
    "funcPl": "zasilanie referencyjne 5 V"
   },
   {
    "connector": "C3",
    "pin": 13,
    "color": "PPL/WHT",
    "circuit": "1589",
    "funcEn": "Fuel Level Sensor Signal",
    "funcPl": "sygnał poziomu paliwa"
   },
   {
    "connector": "C3",
    "pin": 14,
    "color": "DK/BLU",
    "circuit": "604",
    "funcEn": "A/C Recirculation Signal",
    "funcPl": "sygnał recyrkulacji klimatyzacji"
   },
   {
    "connector": "C3",
    "pin": 15,
    "color": "-",
    "circuit": "-",
    "funcEn": "Not Used",
    "funcPl": "nieużywany"
   },
   {
    "connector": "C3",
    "pin": 16,
    "color": "LT/BLU/WHT",
    "circuit": "1229",
    "funcEn": "PC SOL Valve Low (Automatic Transmission Only)",
    "funcPl": "elektrozawór ciśnienia (PC) niskie (tylko automat)"
   },
   {
    "connector": "C3",
    "pin": 17,
    "color": "BLK/WHT",
    "circuit": "451",
    "funcEn": "VCM Ground",
    "funcPl": "masa VCM"
   },
   {
    "connector": "C3",
    "pin": 18,
    "color": "BLK/WHT",
    "circuit": "451",
    "funcEn": "VCM Ground",
    "funcPl": "masa VCM"
   },
   {
    "connector": "C3",
    "pin": 19,
    "color": "BLK",
    "circuit": "470",
    "funcEn": "Sensor Ground",
    "funcPl": "masa czujników"
   },
   {
    "connector": "C3",
    "pin": 20,
    "color": "-",
    "circuit": "-",
    "funcEn": "Not Used",
    "funcPl": "nieużywany"
   },
   {
    "connector": "C3",
    "pin": 21,
    "color": "ORN",
    "circuit": "440",
    "funcEn": "Battery Positive Voltage (B+)",
    "funcPl": "zasilanie z akumulatora (B+)"
   },
   {
    "connector": "C3",
    "pin": 22,
    "color": "DK/BLU",
    "circuit": "1225",
    "funcEn": "Transmission Range B Input",
    "funcPl": "wejście zakresu skrzyni B"
   },
   {
    "connector": "C3",
    "pin": 23,
    "color": "PNK",
    "circuit": "1224",
    "funcEn": "Transmission Range A Input",
    "funcPl": "wejście zakresu skrzyni A"
   },
   {
    "connector": "C3",
    "pin": 24,
    "color": "-",
    "circuit": "-",
    "funcEn": "Not Used",
    "funcPl": "nieużywany"
   },
   {
    "connector": "C3",
    "pin": 25,
    "color": "DK/GRN/WHT",
    "circuit": "762",
    "funcEn": "A/C Request Signal",
    "funcPl": "sygnał żądania klimatyzacji"
   },
   {
    "connector": "C3",
    "pin": 26,
    "color": "-",
    "circuit": "-",
    "funcEn": "Not Used",
    "funcPl": "nieużywany"
   },
   {
    "connector": "C3",
    "pin": 27,
    "color": "GRY",
    "circuit": "474",
    "funcEn": "5 Volt Reference",
    "funcPl": "zasilanie referencyjne 5 V"
   },
   {
    "connector": "C3",
    "pin": 28,
    "color": "-",
    "circuit": "-",
    "funcEn": "Not Used",
    "funcPl": "nieużywany"
   },
   {
    "connector": "C3",
    "pin": 29,
    "color": "-",
    "circuit": "-",
    "funcEn": "Not Used",
    "funcPl": "nieużywany"
   },
   {
    "connector": "C3",
    "pin": 30,
    "color": "DK/GRN",
    "circuit": "603",
    "funcEn": "A/C Cycling Switch Signal",
    "funcPl": "sygnał wyłącznika ciśnieniowego klimatyzacji"
   },
   {
    "connector": "C3",
    "pin": 31,
    "color": "-",
    "circuit": "-",
    "funcEn": "Not Used",
    "funcPl": "nieużywany"
   },
   {
    "connector": "C3",
    "pin": 32,
    "color": "-",
    "circuit": "-",
    "funcEn": "Not Used",
    "funcPl": "nieużywany"
   },
   {
    "connector": "C4",
    "pin": 1,
    "color": "DK/GRN/WHT",
    "circuit": "465",
    "funcEn": "Fuel Pump Relay Control",
    "funcPl": "sterowanie przekaźnikiem pompy paliwa"
   },
   {
    "connector": "C4",
    "pin": 2,
    "color": "-",
    "circuit": "-",
    "funcEn": "Not Used",
    "funcPl": "nieużywany"
   },
   {
    "connector": "C4",
    "pin": 3,
    "color": "DK/GRN/WHT",
    "circuit": "817",
    "funcEn": "Vehicle Speed Output",
    "funcPl": "wyjście prędkości pojazdu"
   },
   {
    "connector": "C4",
    "pin": 4,
    "color": "DK/GRN",
    "circuit": "389",
    "funcEn": "Vehicle Speed Output",
    "funcPl": "wyjście prędkości pojazdu"
   },
   {
    "connector": "C4",
    "pin": 5,
    "color": "BRN/WHT",
    "circuit": "419",
    "funcEn": "MIL Control",
    "funcPl": "sterowanie lampką MIL (check engine)"
   },
   {
    "connector": "C4",
    "pin": 6,
    "color": "-",
    "circuit": "-",
    "funcEn": "Not Used",
    "funcPl": "nieużywany"
   },
   {
    "connector": "C4",
    "pin": 7,
    "color": "DK/GRN",
    "circuit": "1614",
    "funcEn": "Recirculation Door Motor Control",
    "funcPl": "sterowanie silnikiem klapy recyrkulacji"
   },
   {
    "connector": "C4",
    "pin": 8,
    "color": "-",
    "circuit": "-",
    "funcEn": "Not Used",
    "funcPl": "nieużywany"
   },
   {
    "connector": "C4",
    "pin": 9,
    "color": "DK/BLU",
    "circuit": "473",
    "funcEn": "Auxiliary Fan",
    "funcPl": "wentylator pomocniczy"
   },
   {
    "connector": "C4",
    "pin": 10,
    "color": "PPL",
    "circuit": "420",
    "funcEn": "Brake Switch Input",
    "funcPl": "wejście wyłącznika hamulca"
   },
   {
    "connector": "C4",
    "pin": 11,
    "color": "PPL",
    "circuit": "1807",
    "funcEn": "Serial Data (Class 2)",
    "funcPl": "dane szeregowe Class 2"
   },
   {
    "connector": "C4",
    "pin": 12,
    "color": "BLK",
    "circuit": "900",
    "funcEn": "Dual Fuel Module Return",
    "funcPl": "powrót modułu podwójnego zbiornika paliwa"
   },
   {
    "connector": "C4",
    "pin": 13,
    "color": "BRN",
    "circuit": "441",
    "funcEn": "Ignition Positive Voltage",
    "funcPl": "zasilanie po zapłonie"
   },
   {
    "connector": "C4",
    "pin": 14,
    "color": "-",
    "circuit": "-",
    "funcEn": "Not Used",
    "funcPl": "nieużywany"
   },
   {
    "connector": "C4",
    "pin": 15,
    "color": "TAN/BLK",
    "circuit": "456",
    "funcEn": "Shift Light (Manual Transmission)",
    "funcPl": "lampka zmiany biegu (manual)"
   },
   {
    "connector": "C4",
    "pin": 16,
    "color": "RED",
    "circuit": "1676",
    "funcEn": "EGR Valve Control",
    "funcPl": "sterowanie zaworem EGR"
   },
   {
    "connector": "C4",
    "pin": 17,
    "color": "-",
    "circuit": "-",
    "funcEn": "Not Used",
    "funcPl": "nieużywany"
   },
   {
    "connector": "C4",
    "pin": 18,
    "color": "PNK",
    "circuit": "439",
    "funcEn": "Ignition Positive Voltage",
    "funcPl": "zasilanie po zapłonie"
   },
   {
    "connector": "C4",
    "pin": 19,
    "color": "BLK/WHT",
    "circuit": "1695",
    "funcEn": "4WD Wheel Lock Input",
    "funcPl": "wejście blokady kół 4WD"
   },
   {
    "connector": "C4",
    "pin": 20,
    "color": "WHT",
    "circuit": "257",
    "funcEn": "EGR Valve Ground",
    "funcPl": "masa zaworu EGR"
   },
   {
    "connector": "C4",
    "pin": 21,
    "color": "-",
    "circuit": "-",
    "funcEn": "Not Used",
    "funcPl": "nieużywany"
   },
   {
    "connector": "C4",
    "pin": 22,
    "color": "BRN/WHT",
    "circuit": "379",
    "funcEn": "CPP Switch Signal (Manual Transmission)",
    "funcPl": "sygnał wyłącznika sprzęgła (manual)"
   },
   {
    "connector": "C4",
    "pin": 23,
    "color": "GRY/BLK",
    "circuit": "1694",
    "funcEn": "4WD Indicator Signal Input",
    "funcPl": "wejście sygnału wskaźnika 4WD"
   },
   {
    "connector": "C4",
    "pin": 24,
    "color": "LT/BLU/BLK",
    "circuit": "396",
    "funcEn": "Cruise Engaged Input",
    "funcPl": "wejście włączenia tempomatu"
   }
  ]
 },
 {
  "id": "pin-1999-74",
  "year": 1999,
  "engine": "7.4 Vortec L29",
  "controller": "VCM, złącza C1–C4 (C4 24-pin; nagłówek manuala błędnie drukuje 32)",
  "source": "SM 1999 Vol. 3, VCM Connector End Views 6-2005..6-2008",
  "pins": [
   {
    "connector": "C1",
    "pin": 1,
    "color": "-",
    "circuit": "-",
    "funcEn": "Not Used",
    "funcPl": "nieużywany"
   },
   {
    "connector": "C1",
    "pin": 2,
    "color": "-",
    "circuit": "-",
    "funcEn": "Not Used",
    "funcPl": "nieużywany"
   },
   {
    "connector": "C1",
    "pin": 3,
    "color": "BRN/WHT",
    "circuit": "633",
    "funcEn": "1X CMP Signal",
    "funcPl": "sygnał CMP 1X"
   },
   {
    "connector": "C1",
    "pin": 4,
    "color": "-",
    "circuit": "-",
    "funcEn": "Not Used",
    "funcPl": "nieużywany"
   },
   {
    "connector": "C1",
    "pin": 5,
    "color": "-",
    "circuit": "-",
    "funcEn": "Not Used",
    "funcPl": "nieużywany"
   },
   {
    "connector": "C1",
    "pin": 6,
    "color": "-",
    "circuit": "-",
    "funcEn": "Not Used",
    "funcPl": "nieużywany"
   },
   {
    "connector": "C1",
    "pin": 7,
    "color": "TAN",
    "circuit": "1667",
    "funcEn": "HO2S Low Bank 2 Sensor 1",
    "funcPl": "sonda lambda rząd 2 czujnik 1 – masa/niskie"
   },
   {
    "connector": "C1",
    "pin": 8,
    "color": "PNK/BLK",
    "circuit": "632",
    "funcEn": "CMP Low",
    "funcPl": "CMP – niskie/masa"
   },
   {
    "connector": "C1",
    "pin": 9,
    "color": "PPL",
    "circuit": "30",
    "funcEn": "Fuel Gage",
    "funcPl": "wskaźnik poziomu paliwa"
   },
   {
    "connector": "C1",
    "pin": 10,
    "color": "-",
    "circuit": "-",
    "funcEn": "Not Used",
    "funcPl": "nieużywany"
   },
   {
    "connector": "C1",
    "pin": 11,
    "color": "-",
    "circuit": "-",
    "funcEn": "Not Used",
    "funcPl": "nieużywany"
   },
   {
    "connector": "C1",
    "pin": 12,
    "color": "-",
    "circuit": "-",
    "funcEn": "Not Used",
    "funcPl": "nieużywany"
   },
   {
    "connector": "C1",
    "pin": 13,
    "color": "-",
    "circuit": "-",
    "funcEn": "Not Used",
    "funcPl": "nieużywany"
   },
   {
    "connector": "C1",
    "pin": 14,
    "color": "BRN",
    "circuit": "436",
    "funcEn": "AIR Relay Control (California Only)",
    "funcPl": "sterowanie przekaźnikiem AIR (tylko Kalifornia)"
   },
   {
    "connector": "C1",
    "pin": 15,
    "color": "YEL/BLK",
    "circuit": "1827",
    "funcEn": "VSS",
    "funcPl": "prędkość pojazdu (VSS)"
   },
   {
    "connector": "C1",
    "pin": 16,
    "color": "-",
    "circuit": "-",
    "funcEn": "Not Used",
    "funcPl": "nieużywany"
   },
   {
    "connector": "C1",
    "pin": 17,
    "color": "-",
    "circuit": "-",
    "funcEn": "Not Used",
    "funcPl": "nieużywany"
   },
   {
    "connector": "C1",
    "pin": 18,
    "color": "PPL/WHT",
    "circuit": "1589",
    "funcEn": "Dual Tank Fuel Module",
    "funcPl": "moduł podwójnego zbiornika paliwa"
   },
   {
    "connector": "C1",
    "pin": 19,
    "color": "PPL/WHT",
    "circuit": "1665",
    "funcEn": "HO2S High Bank 1 Sensor 1",
    "funcPl": "sonda lambda rząd 1 czujnik 1 – sygnał"
   },
   {
    "connector": "C1",
    "pin": 20,
    "color": "PPL",
    "circuit": "1670",
    "funcEn": "HO2S High Bank 1 Sensor 2",
    "funcPl": "sonda lambda rząd 1 czujnik 2 – sygnał"
   },
   {
    "connector": "C1",
    "pin": 21,
    "color": "PPL",
    "circuit": "1666",
    "funcEn": "HO2S High Bank 2 Sensor 1",
    "funcPl": "sonda lambda rząd 2 czujnik 1 – sygnał"
   },
   {
    "connector": "C1",
    "pin": 22,
    "color": "PPL/WHT",
    "circuit": "1668",
    "funcEn": "HO2S High Bank 2 Sensor 2",
    "funcPl": "sonda lambda rząd 2 czujnik 2 – sygnał"
   },
   {
    "connector": "C1",
    "pin": 23,
    "color": "-",
    "circuit": "-",
    "funcEn": "Not Used",
    "funcPl": "nieużywany"
   },
   {
    "connector": "C1",
    "pin": 24,
    "color": "TAN",
    "circuit": "1671",
    "funcEn": "HO2S Low Bank 1 Sensor 2",
    "funcPl": "sonda lambda rząd 1 czujnik 2 – masa/niskie"
   },
   {
    "connector": "C1",
    "pin": 25,
    "color": "TAN/WHT",
    "circuit": "1653",
    "funcEn": "HO2S Low Bank 1 Sensor 1",
    "funcPl": "sonda lambda rząd 1 czujnik 1 – masa/niskie"
   },
   {
    "connector": "C1",
    "pin": 26,
    "color": "TAN/WHT",
    "circuit": "1669",
    "funcEn": "HO2S Low Bank 2 Sensor 2",
    "funcPl": "sonda lambda rząd 2 czujnik 2 – masa/niskie"
   },
   {
    "connector": "C1",
    "pin": 27,
    "color": "-",
    "circuit": "-",
    "funcEn": "Not Used",
    "funcPl": "nieużywany"
   },
   {
    "connector": "C1",
    "pin": 28,
    "color": "PPL",
    "circuit": "574",
    "funcEn": "CKP Low",
    "funcPl": "CKP – niskie/masa"
   },
   {
    "connector": "C1",
    "pin": 29,
    "color": "LT GRN/BLK",
    "circuit": "822",
    "funcEn": "VSS Low",
    "funcPl": "VSS – niskie/masa"
   },
   {
    "connector": "C1",
    "pin": 30,
    "color": "PPL/WHT",
    "circuit": "821",
    "funcEn": "VSS Signal",
    "funcPl": "sygnał VSS"
   },
   {
    "connector": "C1",
    "pin": 31,
    "color": "YEL",
    "circuit": "573",
    "funcEn": "4X CKP Signal",
    "funcPl": "sygnał CKP 4X"
   },
   {
    "connector": "C1",
    "pin": 32,
    "color": "-",
    "circuit": "-",
    "funcEn": "Not Used",
    "funcPl": "nieużywany"
   },
   {
    "connector": "C2",
    "pin": 1,
    "color": "-",
    "circuit": "-",
    "funcEn": "Not Used",
    "funcPl": "nieużywany"
   },
   {
    "connector": "C2",
    "pin": 2,
    "color": "WHT",
    "circuit": "1310",
    "funcEn": "Canister Vent Solenoid",
    "funcPl": "elektrozawór wentylacji pochłaniacza EVAP"
   },
   {
    "connector": "C2",
    "pin": 3,
    "color": "-",
    "circuit": "-",
    "funcEn": "Not Used",
    "funcPl": "nieużywany"
   },
   {
    "connector": "C2",
    "pin": 4,
    "color": "YEL/BLK",
    "circuit": "1223",
    "funcEn": "2-3 Shift Solenoid",
    "funcPl": "elektrozawór zmiany 2-3"
   },
   {
    "connector": "C2",
    "pin": 5,
    "color": "-",
    "circuit": "-",
    "funcEn": "Not Used",
    "funcPl": "nieużywany"
   },
   {
    "connector": "C2",
    "pin": 6,
    "color": "LT/GRN",
    "circuit": "1222",
    "funcEn": "1-2 Shift Solenoid",
    "funcPl": "elektrozawór zmiany 1-2"
   },
   {
    "connector": "C2",
    "pin": 7,
    "color": "BRN",
    "circuit": "418",
    "funcEn": "PWM TCC Solenoid",
    "funcPl": "elektrozawór PWM TCC"
   },
   {
    "connector": "C2",
    "pin": 8,
    "color": "BLK",
    "circuit": "1744",
    "funcEn": "Injector # 1 Control",
    "funcPl": "sterowanie wtryskiwaczem 1"
   },
   {
    "connector": "C2",
    "pin": 9,
    "color": "DK BLU/WHT",
    "circuit": "878",
    "funcEn": "Injector # 8 Control",
    "funcPl": "sterowanie wtryskiwaczem 8"
   },
   {
    "connector": "C2",
    "pin": 10,
    "color": "BRN",
    "circuit": "1456",
    "funcEn": "EGR Pintle Position",
    "funcPl": "położenie trzpienia EGR"
   },
   {
    "connector": "C2",
    "pin": 11,
    "color": "LT GRN/BLK",
    "circuit": "1745",
    "funcEn": "Injector # 2 Control",
    "funcPl": "sterowanie wtryskiwaczem 2"
   },
   {
    "connector": "C2",
    "pin": 12,
    "color": "RED/BLK",
    "circuit": "877",
    "funcEn": "Injector # 7 Control",
    "funcPl": "sterowanie wtryskiwaczem 7"
   },
   {
    "connector": "C2",
    "pin": 13,
    "color": "LT GRN/WHT",
    "circuit": "1749",
    "funcEn": "IAC B High",
    "funcPl": "IAC B wysokie"
   },
   {
    "connector": "C2",
    "pin": 14,
    "color": "LT BLU/WHT",
    "circuit": "1747",
    "funcEn": "IAC A High",
    "funcPl": "IAC A wysokie"
   },
   {
    "connector": "C2",
    "pin": 15,
    "color": "BLK/WHT",
    "circuit": "845",
    "funcEn": "Injector # 5 Control",
    "funcPl": "sterowanie wtryskiwaczem 5"
   },
   {
    "connector": "C2",
    "pin": 16,
    "color": "YEL/BLK",
    "circuit": "846",
    "funcEn": "Injector # 6 Control",
    "funcPl": "sterowanie wtryskiwaczem 6"
   },
   {
    "connector": "C2",
    "pin": 17,
    "color": "-",
    "circuit": "-",
    "funcEn": "Not Used",
    "funcPl": "nieużywany"
   },
   {
    "connector": "C2",
    "pin": 18,
    "color": "-",
    "circuit": "-",
    "funcEn": "Not Used",
    "funcPl": "nieużywany"
   },
   {
    "connector": "C2",
    "pin": 19,
    "color": "DK BLU",
    "circuit": "496",
    "funcEn": "KS Signal",
    "funcPl": "sygnał czujnika spalania stukowego"
   },
   {
    "connector": "C2",
    "pin": 20,
    "color": "-",
    "circuit": "-",
    "funcEn": "Not Used",
    "funcPl": "nieużywany"
   },
   {
    "connector": "C2",
    "pin": 21,
    "color": "LT GRN",
    "circuit": "432",
    "funcEn": "MAP Signal",
    "funcPl": "sygnał MAP"
   },
   {
    "connector": "C2",
    "pin": 22,
    "color": "TAN",
    "circuit": "472",
    "funcEn": "IAT Signal",
    "funcPl": "sygnał IAT"
   },
   {
    "connector": "C2",
    "pin": 23,
    "color": "YEL",
    "circuit": "410",
    "funcEn": "ECT Signal",
    "funcPl": "sygnał ECT"
   },
   {
    "connector": "C2",
    "pin": 24,
    "color": "DK BLU",
    "circuit": "417",
    "funcEn": "TP Signal",
    "funcPl": "sygnał TP"
   },
   {
    "connector": "C2",
    "pin": 25,
    "color": "DK GRN",
    "circuit": "890",
    "funcEn": "Fuel Tank Vacuum Sensor",
    "funcPl": "czujnik podciśnienia zbiornika paliwa"
   },
   {
    "connector": "C2",
    "pin": 26,
    "color": "-",
    "circuit": "-",
    "funcEn": "Not Used",
    "funcPl": "nieużywany"
   },
   {
    "connector": "C2",
    "pin": 27,
    "color": "YEL/BLK",
    "circuit": "1227",
    "funcEn": "TFT Signal (Automatic Transmission only)",
    "funcPl": "sygnał TFT (tylko automat)"
   },
   {
    "connector": "C2",
    "pin": 28,
    "color": "YEL",
    "circuit": "492",
    "funcEn": "MAF Signal",
    "funcPl": "sygnał MAF"
   },
   {
    "connector": "C2",
    "pin": 29,
    "color": "LT GRN/BLK",
    "circuit": "444",
    "funcEn": "IAC High",
    "funcPl": "IAC wysokie (tak w manualu, bez A/B)"
   },
   {
    "connector": "C2",
    "pin": 30,
    "color": "LT BLU/BLK",
    "circuit": "1748",
    "funcEn": "IAC Low",
    "funcPl": "IAC niskie (tak w manualu, bez A/B)"
   },
   {
    "connector": "C2",
    "pin": 31,
    "color": "LT BLU/BLK",
    "circuit": "844",
    "funcEn": "Injector #4 control",
    "funcPl": "sterowanie wtryskiwaczem 4"
   },
   {
    "connector": "C2",
    "pin": 32,
    "color": "PNK/BLK",
    "circuit": "1746",
    "funcEn": "Injector #3 control",
    "funcPl": "sterowanie wtryskiwaczem 3"
   },
   {
    "connector": "C3",
    "pin": 1,
    "color": "DK GRN/WHT",
    "circuit": "459",
    "funcEn": "A/C Relay",
    "funcPl": "przekaźnik klimatyzacji"
   },
   {
    "connector": "C3",
    "pin": 2,
    "color": "DK GRN/WHT",
    "circuit": "428",
    "funcEn": "Purge Canister Solenoid",
    "funcPl": "elektrozawór przepłukiwania EVAP"
   },
   {
    "connector": "C3",
    "pin": 3,
    "color": "-",
    "circuit": "-",
    "funcEn": "Not Used",
    "funcPl": "nieużywany"
   },
   {
    "connector": "C3",
    "pin": 4,
    "color": "BLK",
    "circuit": "452",
    "funcEn": "ECT/TP Sensor Ground",
    "funcPl": "masa czujników ECT/TP"
   },
   {
    "connector": "C3",
    "pin": 5,
    "color": "-",
    "circuit": "-",
    "funcEn": "Not Used",
    "funcPl": "nieużywany"
   },
   {
    "connector": "C3",
    "pin": 6,
    "color": "RED/BLK",
    "circuit": "1228",
    "funcEn": "PCS High",
    "funcPl": "elektrozawór ciśnienia PCS wysokie"
   },
   {
    "connector": "C3",
    "pin": 7,
    "color": "DK BLU/WHT",
    "circuit": "1231",
    "funcEn": "Input Speed Sensor Low",
    "funcPl": "czujnik prędkości wejściowej – niskie"
   },
   {
    "connector": "C3",
    "pin": 8,
    "color": "RED/BLK",
    "circuit": "1230",
    "funcEn": "Input Speed Sensor High",
    "funcPl": "czujnik prędkości wejściowej – sygnał"
   },
   {
    "connector": "C3",
    "pin": 9,
    "color": "WHT",
    "circuit": "423",
    "funcEn": "IC Control",
    "funcPl": "sterowanie zapłonem (IC)"
   },
   {
    "connector": "C3",
    "pin": 10,
    "color": "-",
    "circuit": "-",
    "funcEn": "Not Used",
    "funcPl": "nieużywany"
   },
   {
    "connector": "C3",
    "pin": 11,
    "color": "RED",
    "circuit": "1226",
    "funcEn": "Range Signal C",
    "funcPl": "sygnał zakresu skrzyni C"
   },
   {
    "connector": "C3",
    "pin": 12,
    "color": "GRY",
    "circuit": "416",
    "funcEn": "TP Sensor 5V Reference",
    "funcPl": "zasilanie 5 V czujnika TP"
   },
   {
    "connector": "C3",
    "pin": 13,
    "color": "PPL/WHT",
    "circuit": "1589",
    "funcEn": "Fuel Level signal",
    "funcPl": "sygnał poziomu paliwa"
   },
   {
    "connector": "C3",
    "pin": 14,
    "color": "DK/BLU",
    "circuit": "604",
    "funcEn": "A/C Recirculation",
    "funcPl": "recyrkulacja klimatyzacji"
   },
   {
    "connector": "C3",
    "pin": 15,
    "color": "-",
    "circuit": "-",
    "funcEn": "Not Used",
    "funcPl": "nieużywany"
   },
   {
    "connector": "C3",
    "pin": 16,
    "color": "LT BLU/WHT",
    "circuit": "1229",
    "funcEn": "PCS Low (Automatic Transmission Only)",
    "funcPl": "PCS niskie (tylko automat)"
   },
   {
    "connector": "C3",
    "pin": 17,
    "color": "BLK/WHT",
    "circuit": "451",
    "funcEn": "System Ground",
    "funcPl": "masa układu"
   },
   {
    "connector": "C3",
    "pin": 18,
    "color": "BLK/WHT",
    "circuit": "451",
    "funcEn": "System Ground",
    "funcPl": "masa układu"
   },
   {
    "connector": "C3",
    "pin": 19,
    "color": "BLK",
    "circuit": "470",
    "funcEn": "IAT/MAP/EGR Sensor Ground",
    "funcPl": "masa czujników IAT/MAP/EGR"
   },
   {
    "connector": "C3",
    "pin": 20,
    "color": "-",
    "circuit": "-",
    "funcEn": "Not Used",
    "funcPl": "nieużywany"
   },
   {
    "connector": "C3",
    "pin": 21,
    "color": "ORN",
    "circuit": "440",
    "funcEn": "Battery feed",
    "funcPl": "zasilanie z akumulatora"
   },
   {
    "connector": "C3",
    "pin": 22,
    "color": "DK BLU",
    "circuit": "1225",
    "funcEn": "Range Signal B",
    "funcPl": "sygnał zakresu skrzyni B"
   },
   {
    "connector": "C3",
    "pin": 23,
    "color": "PNK",
    "circuit": "1224",
    "funcEn": "Range Signal A",
    "funcPl": "sygnał zakresu skrzyni A"
   },
   {
    "connector": "C3",
    "pin": 24,
    "color": "-",
    "circuit": "-",
    "funcEn": "Not Used",
    "funcPl": "nieużywany"
   },
   {
    "connector": "C3",
    "pin": 25,
    "color": "DK GRN/WHT",
    "circuit": "762",
    "funcEn": "A/C Request Signal",
    "funcPl": "sygnał żądania klimatyzacji"
   },
   {
    "connector": "C3",
    "pin": 26,
    "color": "-",
    "circuit": "-",
    "funcEn": "Not Used",
    "funcPl": "nieużywany"
   },
   {
    "connector": "C3",
    "pin": 27,
    "color": "GRY",
    "circuit": "474",
    "funcEn": "EGR/MAP 5V Reference",
    "funcPl": "zasilanie 5 V EGR/MAP"
   },
   {
    "connector": "C3",
    "pin": 28,
    "color": "-",
    "circuit": "-",
    "funcEn": "Not Used",
    "funcPl": "nieużywany"
   },
   {
    "connector": "C3",
    "pin": 29,
    "color": "-",
    "circuit": "-",
    "funcEn": "Not Used",
    "funcPl": "nieużywany"
   },
   {
    "connector": "C3",
    "pin": 30,
    "color": "DK GRN",
    "circuit": "603",
    "funcEn": "A/C Compressor Cycling Switch",
    "funcPl": "wyłącznik ciśnieniowy klimatyzacji"
   },
   {
    "connector": "C3",
    "pin": 31,
    "color": "-",
    "circuit": "-",
    "funcEn": "Not Used",
    "funcPl": "nieużywany"
   },
   {
    "connector": "C3",
    "pin": 32,
    "color": "-",
    "circuit": "-",
    "funcEn": "Not Used",
    "funcPl": "nieużywany"
   },
   {
    "connector": "C4",
    "pin": 1,
    "color": "DK GRN/WHT",
    "circuit": "465",
    "funcEn": "Fuel Pump Relay Control",
    "funcPl": "sterowanie przekaźnikiem pompy paliwa"
   },
   {
    "connector": "C4",
    "pin": 2,
    "color": "-",
    "circuit": "-",
    "funcEn": "Not Used",
    "funcPl": "nieużywany"
   },
   {
    "connector": "C4",
    "pin": 3,
    "color": "DK GRN/WHT",
    "circuit": "817",
    "funcEn": "VSS Output Signal (TCCM, Radio, Cruise)",
    "funcPl": "wyjście VSS (TCCM, radio, tempomat)"
   },
   {
    "connector": "C4",
    "pin": 4,
    "color": "DK GRN",
    "circuit": "389",
    "funcEn": "VSS Output Signal (speedo)",
    "funcPl": "wyjście VSS (prędkościomierz)"
   },
   {
    "connector": "C4",
    "pin": 5,
    "color": "BRN/WHT",
    "circuit": "419",
    "funcEn": "MIL Control",
    "funcPl": "sterowanie lampką MIL"
   },
   {
    "connector": "C4",
    "pin": 6,
    "color": "-",
    "circuit": "-",
    "funcEn": "Not Used",
    "funcPl": "nieużywany"
   },
   {
    "connector": "C4",
    "pin": 7,
    "color": "-",
    "circuit": "-",
    "funcEn": "Not Used",
    "funcPl": "nieużywany"
   },
   {
    "connector": "C4",
    "pin": 8,
    "color": "-",
    "circuit": "-",
    "funcEn": "Not Used",
    "funcPl": "nieużywany"
   },
   {
    "connector": "C4",
    "pin": 9,
    "color": "-",
    "circuit": "-",
    "funcEn": "Not Used",
    "funcPl": "nieużywany"
   },
   {
    "connector": "C4",
    "pin": 10,
    "color": "PPL",
    "circuit": "420",
    "funcEn": "Brake Signal",
    "funcPl": "sygnał hamulca"
   },
   {
    "connector": "C4",
    "pin": 11,
    "color": "PPL",
    "circuit": "1807",
    "funcEn": "Class 2 Serial Data",
    "funcPl": "dane szeregowe Class 2"
   },
   {
    "connector": "C4",
    "pin": 12,
    "color": "BLK",
    "circuit": "900",
    "funcEn": "Dual Fuel Module Return",
    "funcPl": "powrót modułu podwójnego zbiornika"
   },
   {
    "connector": "C4",
    "pin": 13,
    "color": "BRN",
    "circuit": "441",
    "funcEn": "Ignition Feed",
    "funcPl": "zasilanie po zapłonie"
   },
   {
    "connector": "C4",
    "pin": 14,
    "color": "-",
    "circuit": "-",
    "funcEn": "Not Used",
    "funcPl": "nieużywany"
   },
   {
    "connector": "C4",
    "pin": 15,
    "color": "-",
    "circuit": "-",
    "funcEn": "Not Used",
    "funcPl": "nieużywany"
   },
   {
    "connector": "C4",
    "pin": 16,
    "color": "RED",
    "circuit": "1676",
    "funcEn": "EGR Valve Feed",
    "funcPl": "zasilanie zaworu EGR"
   },
   {
    "connector": "C4",
    "pin": 17,
    "color": "-",
    "circuit": "-",
    "funcEn": "Not Used",
    "funcPl": "nieużywany"
   },
   {
    "connector": "C4",
    "pin": 18,
    "color": "PNK",
    "circuit": "439",
    "funcEn": "Ignition Feed",
    "funcPl": "zasilanie po zapłonie"
   },
   {
    "connector": "C4",
    "pin": 19,
    "color": "BLK/WHT",
    "circuit": "1695",
    "funcEn": "4WD Front Axle Engaged Signal",
    "funcPl": "sygnał załączenia przedniego mostu 4WD"
   },
   {
    "connector": "C4",
    "pin": 20,
    "color": "WHT",
    "circuit": "257",
    "funcEn": "EGR Valve Control",
    "funcPl": "sterowanie zaworem EGR"
   },
   {
    "connector": "C4",
    "pin": 21,
    "color": "-",
    "circuit": "-",
    "funcEn": "Not Used",
    "funcPl": "nieużywany"
   },
   {
    "connector": "C4",
    "pin": 22,
    "color": "-",
    "circuit": "-",
    "funcEn": "Not Used",
    "funcPl": "nieużywany"
   },
   {
    "connector": "C4",
    "pin": 23,
    "color": "GRY/BLK",
    "circuit": "1694",
    "funcEn": "4WD Low Range Signal (automatic transmission)",
    "funcPl": "sygnał reduktora 4WD Low (automat)"
   },
   {
    "connector": "C4",
    "pin": 24,
    "color": "LT BLU/BLK",
    "circuit": "396",
    "funcEn": "Cruise Engaged Signal",
    "funcPl": "sygnał włączenia tempomatu"
   }
  ]
 },
 {
  "id": "pin-1996",
  "year": 1996,
  "engine": "benzyna 5.0 / 5.7 / 7.4 (przypisy obejmują też 4.3)",
  "controller": "VCM, złącza C1 Blue / C2 Red / C3 Grey 32-pin, C4 Black 24-pin",
  "source": "SM 1996 Book 2, Engine Controls Connector End Views 6E-487..6E-493",
  "pins": [
   {
    "connector": "C1",
    "pin": 1,
    "color": "-",
    "circuit": "-",
    "funcEn": "Not Used",
    "funcPl": "nieużywany"
   },
   {
    "connector": "C1",
    "pin": 2,
    "color": "-",
    "circuit": "-",
    "funcEn": "Not Used",
    "funcPl": "nieużywany"
   },
   {
    "connector": "C1",
    "pin": 3,
    "color": "BRN/WHT",
    "circuit": "633",
    "funcEn": "1X CMP Signal",
    "funcPl": "sygnał CMP 1X"
   },
   {
    "connector": "C1",
    "pin": 4,
    "color": "PNK",
    "circuit": "539",
    "funcEn": "Ignition Feed",
    "funcPl": "zasilanie po zapłonie"
   },
   {
    "connector": "C1",
    "pin": 5,
    "color": "YEL/BLK (1) / DK BLU/WHT (2)",
    "circuit": "846 (1) / 878 (2)",
    "funcEn": "Injector # 6 Control (1) / Injector #8 Control (2)",
    "funcPl": "wtryskiwacz 6 (4.3) / wtryskiwacz 8 (pozostałe)"
   },
   {
    "connector": "C1",
    "pin": 6,
    "color": "-",
    "circuit": "-",
    "funcEn": "Not Used",
    "funcPl": "nieużywany"
   },
   {
    "connector": "C1",
    "pin": 7,
    "color": "TAN",
    "circuit": "1667",
    "funcEn": "HO2S Low Bank 2 Sensor 1",
    "funcPl": "sonda lambda rząd 2 czujnik 1 – masa/niskie"
   },
   {
    "connector": "C1",
    "pin": 8,
    "color": "PNK/BLK",
    "circuit": "632",
    "funcEn": "CMP Low",
    "funcPl": "CMP – niskie/masa"
   },
   {
    "connector": "C1",
    "pin": 9,
    "color": "-",
    "circuit": "-",
    "funcEn": "Not Used",
    "funcPl": "nieużywany"
   },
   {
    "connector": "C1",
    "pin": 10,
    "color": "TAN/BLK",
    "circuit": "422",
    "funcEn": "TCC Solenoid Control (7)",
    "funcPl": "sterowanie elektrozaworem TCC (4L60E)"
   },
   {
    "connector": "C1",
    "pin": 11,
    "color": "-",
    "circuit": "-",
    "funcEn": "Not Used",
    "funcPl": "nieużywany"
   },
   {
    "connector": "C1",
    "pin": 12,
    "color": "DK GRN/WHT",
    "circuit": "428",
    "funcEn": "EVAP Purge Solenoid Control",
    "funcPl": "sterowanie elektrozaworem przepłukiwania EVAP"
   },
   {
    "connector": "C1",
    "pin": 13,
    "color": "WHT",
    "circuit": "687",
    "funcEn": "3-2 Control Solenoid (5)",
    "funcPl": "elektrozawór 3-2 (automat)"
   },
   {
    "connector": "C1",
    "pin": 14,
    "color": "BRN",
    "circuit": "436",
    "funcEn": "AIR Relay Control (3)",
    "funcPl": "sterowanie przekaźnikiem AIR (7.4 Kalifornia)"
   },
   {
    "connector": "C1",
    "pin": 15,
    "color": "WHT",
    "circuit": "696",
    "funcEn": "VSS Output Signal (Antilock)",
    "funcPl": "wyjście VSS (ABS)"
   },
   {
    "connector": "C1",
    "pin": 16,
    "color": "-",
    "circuit": "-",
    "funcEn": "Not Used",
    "funcPl": "nieużywany"
   },
   {
    "connector": "C1",
    "pin": 17,
    "color": "-",
    "circuit": "-",
    "funcEn": "Not Used",
    "funcPl": "nieużywany"
   },
   {
    "connector": "C1",
    "pin": 18,
    "color": "GRY",
    "circuit": "435",
    "funcEn": "EGR Control",
    "funcPl": "sterowanie EGR"
   },
   {
    "connector": "C1",
    "pin": 19,
    "color": "PPL/WHT",
    "circuit": "1665",
    "funcEn": "HO2S High Bank 1 Sensor 1",
    "funcPl": "sonda lambda rząd 1 czujnik 1 – sygnał"
   },
   {
    "connector": "C1",
    "pin": 20,
    "color": "PPL",
    "circuit": "1670",
    "funcEn": "HO2S High Bank 1 Sensor 2",
    "funcPl": "sonda lambda rząd 1 czujnik 2 – sygnał"
   },
   {
    "connector": "C1",
    "pin": 21,
    "color": "PPL",
    "circuit": "1666",
    "funcEn": "HO2S High Bank 2 Sensor 1",
    "funcPl": "sonda lambda rząd 2 czujnik 1 – sygnał"
   },
   {
    "connector": "C1",
    "pin": 22,
    "color": "PPL/WHT",
    "circuit": "1668",
    "funcEn": "HO2S Bank 1 Sensor 3 (4) / HO2S High Bank 2 Sensor 2 (9)",
    "funcPl": "sonda lambda rząd 1 czujnik 3 (4.3/5.0) / rząd 2 czujnik 2 sygnał (5.7/7.4)"
   },
   {
    "connector": "C1",
    "pin": 23,
    "color": "-",
    "circuit": "-",
    "funcEn": "Not Used",
    "funcPl": "nieużywany"
   },
   {
    "connector": "C1",
    "pin": 24,
    "color": "TAN",
    "circuit": "1671",
    "funcEn": "HO2S Low Bank 1 Sensor 2",
    "funcPl": "sonda lambda rząd 1 czujnik 2 – masa/niskie"
   },
   {
    "connector": "C1",
    "pin": 25,
    "color": "TAN/WHT",
    "circuit": "1653",
    "funcEn": "HO2S Low Bank 2 Sensor 2 (9) / HO2S Low Bank 1 Sensor 1",
    "funcPl": "sonda lambda rząd 2 czujnik 2 masa (5.7/7.4) / rząd 1 czujnik 1 masa"
   },
   {
    "connector": "C1",
    "pin": 26,
    "color": "TAN/WHT",
    "circuit": "1669",
    "funcEn": "HO2S Low Bank 1 Sensor 3 (4) / HO2S Low Bank 2 Sensor 2 (9)",
    "funcPl": "sonda lambda rząd 1 czujnik 3 masa (4.3/5.0) / rząd 2 czujnik 2 masa (5.7/7.4)"
   },
   {
    "connector": "C1",
    "pin": 27,
    "color": "-",
    "circuit": "-",
    "funcEn": "Not Used",
    "funcPl": "nieużywany"
   },
   {
    "connector": "C1",
    "pin": 28,
    "color": "PPL",
    "circuit": "574",
    "funcEn": "CKP Low",
    "funcPl": "CKP – niskie/masa"
   },
   {
    "connector": "C1",
    "pin": 29,
    "color": "LT.GRN/BLK",
    "circuit": "822",
    "funcEn": "VSS Low",
    "funcPl": "VSS – niskie/masa"
   },
   {
    "connector": "C1",
    "pin": 30,
    "color": "PPL/WHT",
    "circuit": "821",
    "funcEn": "VSS Signal",
    "funcPl": "sygnał VSS"
   },
   {
    "connector": "C1",
    "pin": 31,
    "color": "YEL",
    "circuit": "573",
    "funcEn": "3X CKP Signal (1) / 4X CKP Signal (2)",
    "funcPl": "sygnał CKP 3X (4.3) / 4X (pozostałe)"
   },
   {
    "connector": "C1",
    "pin": 32,
    "color": "-",
    "circuit": "-",
    "funcEn": "Not Used",
    "funcPl": "nieużywany"
   },
   {
    "connector": "C2",
    "pin": 1,
    "color": "-",
    "circuit": "-",
    "funcEn": "Not Used",
    "funcPl": "nieużywany"
   },
   {
    "connector": "C2",
    "pin": 2,
    "color": "-",
    "circuit": "-",
    "funcEn": "Not Used",
    "funcPl": "nieużywany"
   },
   {
    "connector": "C2",
    "pin": 3,
    "color": "BLK",
    "circuit": "1744",
    "funcEn": "Injector # 1 Control",
    "funcPl": "sterowanie wtryskiwaczem 1"
   },
   {
    "connector": "C2",
    "pin": 4,
    "color": "YEL/BLK",
    "circuit": "1223",
    "funcEn": "2-3 Shift Solenoid Control (5)",
    "funcPl": "elektrozawór zmiany 2-3 (automat)"
   },
   {
    "connector": "C2",
    "pin": 5,
    "color": "-",
    "circuit": "-",
    "funcEn": "Not Used",
    "funcPl": "nieużywany"
   },
   {
    "connector": "C2",
    "pin": 6,
    "color": "LT/GRN",
    "circuit": "1222",
    "funcEn": "1-2 Shift Solenoid Control (5)",
    "funcPl": "elektrozawór zmiany 1-2 (automat)"
   },
   {
    "connector": "C2",
    "pin": 7,
    "color": "BRN",
    "circuit": "418",
    "funcEn": "PWM TCC Solenoid Control (6)",
    "funcPl": "elektrozawór PWM TCC (przypis 6 = manual, tak w manualu)"
   },
   {
    "connector": "C2",
    "pin": 8,
    "color": "-",
    "circuit": "-",
    "funcEn": "Not Used",
    "funcPl": "nieużywany"
   },
   {
    "connector": "C2",
    "pin": 9,
    "color": "DK GRN/WHT",
    "circuit": "459",
    "funcEn": "A/C Relay Enable Relay Control",
    "funcPl": "sterowanie przekaźnikiem klimatyzacji"
   },
   {
    "connector": "C2",
    "pin": 10,
    "color": "BRN",
    "circuit": "1456",
    "funcEn": "EGR Pintle Position",
    "funcPl": "położenie trzpienia EGR"
   },
   {
    "connector": "C2",
    "pin": 11,
    "color": "LT GRN/BLK",
    "circuit": "1745",
    "funcEn": "Injector #2 Control (2)",
    "funcPl": "sterowanie wtryskiwaczem 2 (poza 4.3)"
   },
   {
    "connector": "C2",
    "pin": 12,
    "color": "RED/BLK",
    "circuit": "877",
    "funcEn": "Injector #7 Control",
    "funcPl": "sterowanie wtryskiwaczem 7"
   },
   {
    "connector": "C2",
    "pin": 13,
    "color": "LT GRN/WHT",
    "circuit": "1749",
    "funcEn": "IAC B High",
    "funcPl": "IAC B wysokie"
   },
   {
    "connector": "C2",
    "pin": 14,
    "color": "LT BLU/WHT",
    "circuit": "1747",
    "funcEn": "IAC A High",
    "funcPl": "IAC A wysokie"
   },
   {
    "connector": "C2",
    "pin": 15,
    "color": "LT GRN/BLK (1) / BLK/WHT (2)",
    "circuit": "1745 (1) / 845 (2)",
    "funcEn": "Injector #2 Control (1) / Injector # 5 Control (2)",
    "funcPl": "wtryskiwacz 2 (4.3) / wtryskiwacz 5 (pozostałe)"
   },
   {
    "connector": "C2",
    "pin": 16,
    "color": "PNK/BLK (1) / YEL/BLK (2)",
    "circuit": "1746 (1) / 846 (2)",
    "funcEn": "Injector #3 Control (1) / Injector #6 Control (2)",
    "funcPl": "wtryskiwacz 3 (4.3) / wtryskiwacz 6 (pozostałe)"
   },
   {
    "connector": "C2",
    "pin": 17,
    "color": "-",
    "circuit": "-",
    "funcEn": "Not Used",
    "funcPl": "nieużywany"
   },
   {
    "connector": "C2",
    "pin": 18,
    "color": "-",
    "circuit": "-",
    "funcEn": "Not Used",
    "funcPl": "nieużywany"
   },
   {
    "connector": "C2",
    "pin": 19,
    "color": "DK/BLU",
    "circuit": "496",
    "funcEn": "KS Signal",
    "funcPl": "sygnał czujnika spalania stukowego"
   },
   {
    "connector": "C2",
    "pin": 20,
    "color": "-",
    "circuit": "-",
    "funcEn": "Not Used",
    "funcPl": "nieużywany"
   },
   {
    "connector": "C2",
    "pin": 21,
    "color": "LT/GRN",
    "circuit": "432",
    "funcEn": "MAP Signal",
    "funcPl": "sygnał MAP"
   },
   {
    "connector": "C2",
    "pin": 22,
    "color": "TAN",
    "circuit": "472",
    "funcEn": "IAT Signal",
    "funcPl": "sygnał IAT"
   },
   {
    "connector": "C2",
    "pin": 23,
    "color": "YEL",
    "circuit": "410",
    "funcEn": "ECT Signal",
    "funcPl": "sygnał ECT"
   },
   {
    "connector": "C2",
    "pin": 24,
    "color": "DK/BLU",
    "circuit": "417",
    "funcEn": "TP Signal",
    "funcPl": "sygnał TP"
   },
   {
    "connector": "C2",
    "pin": 25,
    "color": "-",
    "circuit": "-",
    "funcEn": "Not Used",
    "funcPl": "nieużywany"
   },
   {
    "connector": "C2",
    "pin": 26,
    "color": "-",
    "circuit": "-",
    "funcEn": "Not Used",
    "funcPl": "nieużywany"
   },
   {
    "connector": "C2",
    "pin": 27,
    "color": "YEL/BLK",
    "circuit": "1227",
    "funcEn": "TFT Signal (5)",
    "funcPl": "sygnał TFT (automat)"
   },
   {
    "connector": "C2",
    "pin": 28,
    "color": "YEL",
    "circuit": "492",
    "funcEn": "MAF Signal",
    "funcPl": "sygnał MAF"
   },
   {
    "connector": "C2",
    "pin": 29,
    "color": "BRAK W MANUALU",
    "circuit": "BRAK W MANUALU",
    "funcEn": "BRAK WIERSZA W MANUALU (tabela przechodzi 28 -> 30)",
    "funcPl": "brak wiersza w manualu – nie zgadywać"
   },
   {
    "connector": "C2",
    "pin": 30,
    "color": "LT BLU/BLK",
    "circuit": "1748",
    "funcEn": "IAC A Low",
    "funcPl": "IAC A niskie"
   },
   {
    "connector": "C2",
    "pin": 31,
    "color": "BLK/WHT / LT BLU/BLK (2)",
    "circuit": "845 / 844 (2)",
    "funcEn": "Injector #5 Control / Injector #4 Control (2)",
    "funcPl": "wtryskiwacz 5 / wtryskiwacz 4 (poza 4.3)"
   },
   {
    "connector": "C2",
    "pin": 32,
    "color": "LT BLU/BLK (1) / PNK/BLK (2)",
    "circuit": "844 (1) / 1846 (2)",
    "funcEn": "Injector #5 Control (1) / Injector #3 Control (2)",
    "funcPl": "wtryskiwacz 5 (4.3) / wtryskiwacz 3 (pozostałe)"
   },
   {
    "connector": "C3",
    "pin": 1,
    "color": "-",
    "circuit": "-",
    "funcEn": "Not Used",
    "funcPl": "nieużywany"
   },
   {
    "connector": "C3",
    "pin": 2,
    "color": "-",
    "circuit": "-",
    "funcEn": "Not Used",
    "funcPl": "nieużywany"
   },
   {
    "connector": "C3",
    "pin": 3,
    "color": "-",
    "circuit": "-",
    "funcEn": "Not Used",
    "funcPl": "nieużywany"
   },
   {
    "connector": "C3",
    "pin": 4,
    "color": "BLK",
    "circuit": "452",
    "funcEn": "ECT/TP Sensor Ground",
    "funcPl": "masa czujników ECT/TP"
   },
   {
    "connector": "C3",
    "pin": 5,
    "color": "-",
    "circuit": "-",
    "funcEn": "Not Used",
    "funcPl": "nieużywany"
   },
   {
    "connector": "C3",
    "pin": 6,
    "color": "RED/BLK",
    "circuit": "1228",
    "funcEn": "PCS High",
    "funcPl": "PCS wysokie"
   },
   {
    "connector": "C3",
    "pin": 7,
    "color": "DK BLU/WHT",
    "circuit": "1231",
    "funcEn": "Input Speed Sensor Low (8)",
    "funcPl": "czujnik prędkości wejściowej – niskie (4L80E)"
   },
   {
    "connector": "C3",
    "pin": 8,
    "color": "RED/BLK",
    "circuit": "1230",
    "funcEn": "Input Speed Sensor High",
    "funcPl": "czujnik prędkości wejściowej – sygnał"
   },
   {
    "connector": "C3",
    "pin": 9,
    "color": "WHT",
    "circuit": "423",
    "funcEn": "IC Control",
    "funcPl": "sterowanie zapłonem (IC)"
   },
   {
    "connector": "C3",
    "pin": 10,
    "color": "-",
    "circuit": "-",
    "funcEn": "Not Used",
    "funcPl": "nieużywany"
   },
   {
    "connector": "C3",
    "pin": 11,
    "color": "RED",
    "circuit": "1226",
    "funcEn": "Range Signal C (5)",
    "funcPl": "sygnał zakresu C (automat)"
   },
   {
    "connector": "C3",
    "pin": 12,
    "color": "GRY",
    "circuit": "416",
    "funcEn": "TP Sensor 5V Reference",
    "funcPl": "zasilanie 5 V czujnika TP"
   },
   {
    "connector": "C3",
    "pin": 13,
    "color": "BRN/WHT",
    "circuit": "379",
    "funcEn": "Clutch Signal (6)",
    "funcPl": "sygnał sprzęgła (manual)"
   },
   {
    "connector": "C3",
    "pin": 14,
    "color": "-",
    "circuit": "-",
    "funcEn": "Not Used",
    "funcPl": "nieużywany"
   },
   {
    "connector": "C3",
    "pin": 15,
    "color": "BRN",
    "circuit": "1982",
    "funcEn": "EVAP Canister Purge Diagnostic Vacuum Switch Signal",
    "funcPl": "sygnał diagnostycznego wyłącznika podciśnienia EVAP"
   },
   {
    "connector": "C3",
    "pin": 16,
    "color": "LT BLU/WHT",
    "circuit": "1229",
    "funcEn": "PCS Low (5)",
    "funcPl": "PCS niskie (automat)"
   },
   {
    "connector": "C3",
    "pin": 17,
    "color": "BLK/WHT",
    "circuit": "451",
    "funcEn": "System Ground",
    "funcPl": "masa układu"
   },
   {
    "connector": "C3",
    "pin": 18,
    "color": "BLK/WHT",
    "circuit": "BLK/WHT (tak w kolumnie obwodu)",
    "funcEn": "Ground",
    "funcPl": "masa"
   },
   {
    "connector": "C3",
    "pin": 19,
    "color": "BLK",
    "circuit": "470",
    "funcEn": "IAT/MAP/EGR Sensor Ground",
    "funcPl": "masa czujników IAT/MAP/EGR"
   },
   {
    "connector": "C3",
    "pin": 20,
    "color": "-",
    "circuit": "-",
    "funcEn": "Not Used",
    "funcPl": "nieużywany"
   },
   {
    "connector": "C3",
    "pin": 21,
    "color": "ORN",
    "circuit": "440",
    "funcEn": "Battery Feed",
    "funcPl": "zasilanie z akumulatora"
   },
   {
    "connector": "C3",
    "pin": 22,
    "color": "DK/BLU",
    "circuit": "1225",
    "funcEn": "Range Signal B",
    "funcPl": "sygnał zakresu B"
   },
   {
    "connector": "C3",
    "pin": 23,
    "color": "PNK",
    "circuit": "1224",
    "funcEn": "Range Signal A",
    "funcPl": "sygnał zakresu A"
   },
   {
    "connector": "C3",
    "pin": 24,
    "color": "-",
    "circuit": "-",
    "funcEn": "Not Used",
    "funcPl": "nieużywany"
   },
   {
    "connector": "C3",
    "pin": 25,
    "color": "DK GRN/WHT",
    "circuit": "762",
    "funcEn": "A/C Request Signal",
    "funcPl": "sygnał żądania klimatyzacji"
   },
   {
    "connector": "C3",
    "pin": 26,
    "color": "-",
    "circuit": "-",
    "funcEn": "Not Used",
    "funcPl": "nieużywany"
   },
   {
    "connector": "C3",
    "pin": 27,
    "color": "GRY",
    "circuit": "474",
    "funcEn": "EGR/MAP 5V Reference",
    "funcPl": "zasilanie 5 V EGR/MAP"
   },
   {
    "connector": "C3",
    "pin": 28,
    "color": "-",
    "circuit": "-",
    "funcEn": "- (puste w manualu)",
    "funcPl": "nieużywany/puste w manualu"
   },
   {
    "connector": "C3",
    "pin": 29,
    "color": "-",
    "circuit": "-",
    "funcEn": "- (puste w manualu)",
    "funcPl": "nieużywany/puste w manualu"
   },
   {
    "connector": "C3",
    "pin": 30,
    "color": "-",
    "circuit": "-",
    "funcEn": "- (puste w manualu)",
    "funcPl": "nieużywany/puste w manualu"
   },
   {
    "connector": "C3",
    "pin": 31,
    "color": "-",
    "circuit": "-",
    "funcEn": "- (puste w manualu)",
    "funcPl": "nieużywany/puste w manualu"
   },
   {
    "connector": "C3",
    "pin": 32,
    "color": "-",
    "circuit": "-",
    "funcEn": "- (puste w manualu)",
    "funcPl": "nieużywany/puste w manualu"
   },
   {
    "connector": "C4",
    "pin": 1,
    "color": "DK GRN/WHT",
    "circuit": "465",
    "funcEn": "Fuel Pump Relay Control",
    "funcPl": "sterowanie przekaźnikiem pompy paliwa"
   },
   {
    "connector": "C4",
    "pin": 2,
    "color": "-",
    "circuit": "-",
    "funcEn": "Not Used",
    "funcPl": "nieużywany"
   },
   {
    "connector": "C4",
    "pin": 3,
    "color": "DK GRN/WHT",
    "circuit": "817",
    "funcEn": "VSS Output Signal (TCCM, Radio, Cruise)",
    "funcPl": "wyjście VSS (TCCM, radio, tempomat)"
   },
   {
    "connector": "C4",
    "pin": 4,
    "color": "DK GRN",
    "circuit": "389",
    "funcEn": "VSS Output Signal (speedo)",
    "funcPl": "wyjście VSS (prędkościomierz)"
   },
   {
    "connector": "C4",
    "pin": 5,
    "color": "BRN/WHT",
    "circuit": "419",
    "funcEn": "MIL Control",
    "funcPl": "sterowanie lampką MIL"
   },
   {
    "connector": "C4",
    "pin": 6,
    "color": "-",
    "circuit": "-",
    "funcEn": "Not Used",
    "funcPl": "nieużywany"
   },
   {
    "connector": "C4",
    "pin": 7,
    "color": "-",
    "circuit": "-",
    "funcEn": "Not Used",
    "funcPl": "nieużywany"
   },
   {
    "connector": "C4",
    "pin": 8,
    "color": "-",
    "circuit": "-",
    "funcEn": "Not Used",
    "funcPl": "nieużywany"
   },
   {
    "connector": "C4",
    "pin": 9,
    "color": "-",
    "circuit": "-",
    "funcEn": "Not Used",
    "funcPl": "nieużywany"
   },
   {
    "connector": "C4",
    "pin": 10,
    "color": "PPL",
    "circuit": "420",
    "funcEn": "Brake Signal",
    "funcPl": "sygnał hamulca"
   },
   {
    "connector": "C4",
    "pin": 11,
    "color": "PPL",
    "circuit": "1807",
    "funcEn": "Serial Data",
    "funcPl": "dane szeregowe"
   },
   {
    "connector": "C4",
    "pin": 12,
    "color": "-",
    "circuit": "-",
    "funcEn": "Not Used",
    "funcPl": "nieużywany"
   },
   {
    "connector": "C4",
    "pin": 13,
    "color": "BRN",
    "circuit": "441",
    "funcEn": "Ignition Feed",
    "funcPl": "zasilanie po zapłonie"
   },
   {
    "connector": "C4",
    "pin": 14,
    "color": "-",
    "circuit": "-",
    "funcEn": "Not Used",
    "funcPl": "nieużywany"
   },
   {
    "connector": "C4",
    "pin": 15,
    "color": "TAN/BLK",
    "circuit": "456",
    "funcEn": "Shift Control Lamp",
    "funcPl": "lampka zmiany biegu"
   },
   {
    "connector": "C4",
    "pin": 16,
    "color": "-",
    "circuit": "-",
    "funcEn": "Not Used",
    "funcPl": "nieużywany"
   },
   {
    "connector": "C4",
    "pin": 17,
    "color": "-",
    "circuit": "-",
    "funcEn": "Not Used",
    "funcPl": "nieużywany"
   },
   {
    "connector": "C4",
    "pin": 18,
    "color": "PNK",
    "circuit": "439",
    "funcEn": "Ignition Feed",
    "funcPl": "zasilanie po zapłonie"
   },
   {
    "connector": "C4",
    "pin": 19,
    "color": "BLK/WHT",
    "circuit": "1695",
    "funcEn": "4WD Engaged Signal (5)",
    "funcPl": "sygnał załączenia 4WD (automat)"
   },
   {
    "connector": "C4",
    "pin": 20,
    "color": "-",
    "circuit": "-",
    "funcEn": "Not Used",
    "funcPl": "nieużywany"
   },
   {
    "connector": "C4",
    "pin": 21,
    "color": "-",
    "circuit": "-",
    "funcEn": "Not Used",
    "funcPl": "nieużywany"
   },
   {
    "connector": "C4",
    "pin": 22,
    "color": "-",
    "circuit": "-",
    "funcEn": "Not Used",
    "funcPl": "nieużywany"
   },
   {
    "connector": "C4",
    "pin": 23,
    "color": "GR/BLK",
    "circuit": "1694",
    "funcEn": "Transfer Case Hi Low Switch",
    "funcPl": "przełącznik reduktora Hi/Lo"
   },
   {
    "connector": "C4",
    "pin": 24,
    "color": "LT BLU/BLK",
    "circuit": "396",
    "funcEn": "Cruise Engaged Signal",
    "funcPl": "sygnał włączenia tempomatu"
   }
  ]
 }
];
