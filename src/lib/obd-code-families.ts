// Rodziny diagnostyczne kart kodów: grafika systemu, objawy, przyczyny i kolejność
// testów własnymi słowami. Konkretne progi i procedury dla kodu są w manualu GM
// wskazanym w źródłach karty (dtc-entries.ts) — tu nie zgadujemy wartości.
import type { DtcEntry } from './dtc-entries';

export interface CodeFamily {
  id: string;
  label: string;
  graphic: string;
  graphicAlt: string;
  legend: string[];
  symptoms: string[];
  causes: string[];
  steps: string[];
  links: { href: string; label: string }[];
}

const F = (f: CodeFamily) => f;

export const CODE_FAMILIES: Record<string, CodeFamily> = {
  zaplon: F({
    id: 'zaplon', label: 'Zapłon i wypadanie zapłonów', graphic: '/obd-illustrations/zaplon.svg',
    graphicAlt: 'Ilustracja techniczna układu zapłonowego V8: rozdzielacz, przewody, świece, cewka i czujnik CKP',
    legend: ['Rozdzielacz z kopułką i palcem', 'Przewody zapłonowe do świec', 'Cewka i moduł zapłonowy ICM', 'Czujnik wału CKP i koło sygnałowe'],
    symptoms: ['Szarpanie i nierówna praca silnika', 'Spadek mocy, zwłaszcza pod obciążeniem', 'Migająca kontrolka Check Engine przy silnym wypadaniu zapłonów', 'Trudny rozruch lub gaśnięcie'],
    causes: ['Zużyte świece, przewody, kopułka lub palec rozdzielacza', 'Słaba cewka albo moduł ICM (przegrzewanie, brak pasty termicznej)', 'Nieszczelność podciśnienia lub niskie ciśnienie paliwa', 'Czujniki CKP/CMP, ich złącza i wiązka', 'Niska kompresja cylindra'],
    steps: ['Odczytaj wszystkie kody i liczniki wypadania zapłonów per cylinder', 'Sprawdź świece, przewody, kopułkę i palec — szukaj śladów przebicia i korozji', 'Sprawdź ciśnienie paliwa i szczelność dolotu', 'Sprawdź sygnały CKP/CMP na skanerze podczas kręcenia rozrusznikiem', 'Wykonaj test kompresji, jeśli usterka trzyma się jednego cylindra'],
    links: [{ href: '/poradniki/zaplon', label: 'Przewodnik: zapłon Vortec krok po kroku' }, { href: '/poradniki/paliwo-csfi', label: 'Przewodnik: paliwo CSFI krok po kroku' }, { href: '/poradniki/uszczelki-kolektora', label: 'Przewodnik: uszczelki kolektora krok po kroku' }, { href: '/silniki/5-7-vortec-l31', label: 'Karta silnika L31 5.7 Vortec' }, { href: '/diagnoza', label: 'Diagnoza objawów' }, { href: '/swiece', label: 'Świece zapłonowe' }],
  }),
  paliwo: F({
    id: 'paliwo', label: 'Paliwo i powietrze', graphic: '/obd-illustrations/paliwo-powietrze.svg',
    graphicAlt: 'Ilustracja techniczna dolotu i zasilania paliwem: filtr, przepustnica, kolektor CSFI i pompa paliwa',
    legend: ['Filtr i kanał dolotowy z MAF', 'Przepustnica z TPS i IAC', 'Kolektor CSFI z wtryskiwaczami', 'Pompa paliwa z sitkiem i pływakiem'],
    symptoms: ['Nierówny bieg jałowy, gaśnięcie', 'Spadek mocy i wahanie przy przyspieszaniu', 'Zwiększone zużycie paliwa', 'Trudny rozruch na ciepło lub zimno'],
    causes: ['Nieszczelność dolotu lub przewodów podciśnienia', 'Zabrudzony MAF albo zapchany filtr powietrza', 'Niskie ciśnienie paliwa: pompa, filtr paliwa, regulator', 'Uszkodzony czujnik (MAP, TPS, ECT, IAT) lub jego wiązka', 'Wtryskiwacze CSFI — zapchane lub nieszczelne'],
    steps: ['Odczytaj kody towarzyszące i korekty paliwowe (fuel trim) na biegu jałowym i pod obciążeniem', 'Sprawdź szczelność dolotu i przewodów podciśnienia', 'Zmierz ciśnienie paliwa i porównaj z manualem dla swojego silnika', 'Porównaj odczyty MAF/MAP/TPS/ECT z wartościami oczekiwanymi', 'Sprawdź złącza i wiązkę czujnika wskazanego kodem'],
    links: [{ href: '/poradniki/paliwo-csfi', label: 'Przewodnik: paliwo CSFI krok po kroku' }, { href: '/diagnoza', label: 'Diagnoza objawów' }, { href: '/pojemnosci', label: 'Płyny i pojemności' }, { href: '/silniki', label: 'Karty silników' }],
  }),
  emisja: F({
    id: 'emisja', label: 'Emisja spalin i EVAP', graphic: '/obd-illustrations/emisja-evap.svg',
    graphicAlt: 'Ilustracja techniczna układu emisji: kolektor wydechowy, katalizator, sondy O2, EGR i kanister EVAP',
    legend: ['Sondy O2 przed i za katalizatorem', 'Katalizator', 'Zawór EGR z rurką', 'Kanister EVAP z zaworami purge i vent'],
    symptoms: ['Kontrolka Check Engine bez wyraźnych objawów jazdy', 'Zapach paliwa (EVAP)', 'Nierówna praca przy zapchanym EGR', 'Spadek mocy przy zapchanym katalizatorze'],
    causes: ['Zużyta sonda O2 lub jej grzałka, nieszczelność wydechu przed sondą', 'Zapchany zawór lub kanały EGR', 'Nieszczelność EVAP: korek wlewu, przewody, zawory purge/vent', 'Zużyty katalizator — zwykle skutek wypadania zapłonów lub bogatej mieszanki', 'Uszkodzone okablowanie sond/zaworów'],
    steps: ['Najpierw usuń kody wypadania zapłonów i korekt paliwowych — one niszczą katalizator', 'Odczytaj przebiegi sond O2 przed i za katalizatorem', 'Sprawdź szczelność wydechu i dolotu', 'Przy EVAP: korek wlewu, przewody, zawory purge/vent, test dymem', 'Sprawdź ruch zaworu EGR i drożność kanałów'],
    links: [{ href: '/poradniki/egr', label: 'Przewodnik: EGR krok po kroku' }, { href: '/diagnoza', label: 'Diagnoza objawów' }, { href: '/usterki', label: 'Usterki GMT400' }],
  }),
  skrzynia: F({
    id: 'skrzynia', label: 'Skrzynia automatyczna', graphic: '/obd-illustrations/skrzynia.svg',
    graphicAlt: 'Ilustracja techniczna skrzyni automatycznej z płytą zaworową, solenoidami i złączem',
    legend: ['Dzwon i przemiennik momentu', 'Płyta zaworowa z solenoidami', 'Okrągłe złącze elektryczne skrzyni', 'Czujniki prędkości i dźwignia zakresów'],
    symptoms: ['Twarde lub opóźnione zmiany biegów', 'Brak nadbiegu lub blokady przemiennika TCC', 'Tryb awaryjny — skrzynia trzyma jeden bieg', 'Poślizg, wzrost obrotów bez przyspieszenia'],
    causes: ['Niski, zużyty lub przegrzany olej ATF', 'Uszkodzony solenoid lub jego obwód (wiązka, złącze)', 'Czujniki prędkości wejściowej/wyjściowej, przełącznik zakresów TR', 'Niskie ciśnienie w układzie, zużycie elementów ciernych', 'Brak zasilania/masy skrzyni, bezpiecznik'],
    steps: ['Odczytaj wszystkie kody skrzyni, nie tylko P0700', 'Sprawdź poziom, kolor i zapach ATF na ciepłej skrzyni', 'Odczytaj dane live: biegi zadane/rzeczywiste, poślizg TCC, temperaturę ATF', 'Sprawdź złącze skrzyni, wiązkę i zasilania solenoidów', 'Zmierz rezystancję solenoidu wskazanego kodem i porównaj z manualem'],
    links: [{ href: '/skrzynie/4l60-e', label: 'Karta skrzyni 4L60-E' }, { href: '/skrzynie/4l80-e', label: 'Karta skrzyni 4L80-E' }, { href: '/pojemnosci', label: 'Płyny i pojemności' }],
  }),
  abs: F({
    id: 'abs', label: 'ABS i hamulce', graphic: '/obd-illustrations/abs.svg',
    graphicAlt: 'Ilustracja techniczna modulatora ABS, piasty z pierścieniem zębatym i czujnika prędkości koła',
    legend: ['Modulator ABS z pompą i zaworami', 'Przewody hamulcowe', 'Piasta z pierścieniem zębatym', 'Czujnik prędkości koła'],
    symptoms: ['Świeci kontrolka ABS (i czasem BRAKE)', 'ABS nie działa — koła blokują się przy hamowaniu', 'Wibracje pedału przy niskiej prędkości', 'Wydłużona droga hamowania na śliskiej nawierzchni'],
    causes: ['Uszkodzony czujnik prędkości koła lub jego wiązka (przetarcia przy zwrotnicy)', 'Zanieczyszczony lub uszkodzony pierścień zębaty, za duża szczelina czujnika', 'Uszkodzony modulator/pompa ABS lub przekaźnik', 'Niskie napięcie instalacji, słaba masa modułu EBCM', 'Różne rozmiary opon na osiach'],
    steps: ['Odczytaj kody ABS skanerem obsługującym moduł EBCM', 'Porównaj prędkości wszystkich kół na danych live podczas wolnej jazdy', 'Obejrzyj czujnik i wiązkę koła wskazanego kodem', 'Sprawdź pierścień zębaty i szczelinę czujnika', 'Sprawdź zasilanie, masę i bezpieczniki modułu EBCM'],
    links: [{ href: '/usterki', label: 'Usterki GMT400' }, { href: '/diagnoza', label: 'Diagnoza objawów' }],
  }),
  srs: F({
    id: 'srs', label: 'Poduszki powietrzne SIR', graphic: '/obd-illustrations/srs.svg',
    graphicAlt: 'Ilustracja techniczna układu poduszek: kierownica, deska rozdzielcza, moduł SDM i czujnik zderzenia',
    legend: ['Poduszka kierowcy w kierownicy', 'Poduszka pasażera w desce', 'Moduł SDM', 'Czujnik zderzenia i żółte złącza SRS'],
    symptoms: ['Świeci kontrolka poduszek (AIR BAG)', 'Układ poduszek może nie zadziałać przy wypadku'],
    causes: ['Uszkodzona taśma spiralna (clock spring) w kolumnie kierownicy', 'Przerwa lub zwarcie w obwodzie odpalania poduszki', 'Uszkodzony moduł SDM lub czujnik dyskryminujący', 'Ślady wcześniejszego wypadku, zalania lub niefachowej naprawy', 'Niskie napięcie instalacji'],
    steps: ['Odczytaj kody SIR skanerem obsługującym moduł SDM', 'UWAGA: przed pracą przy poduszkach odłącz akumulator i odczekaj czas podany w manualu', 'Sprawdź złącza żółte SRS — czy są dopięte i zabezpieczone', 'Nie mierz rezystancji obwodu odpalania zwykłym miernikiem', 'Przy podejrzeniu uszkodzenia modułu SDM lub taśmy — warsztat specjalistyczny'],
    links: [{ href: '/usterki', label: 'Usterki GMT400' }],
  }),
  czujniki: F({
    id: 'czujniki', label: 'Czujniki i sterowanie silnikiem', graphic: '/obd-illustrations/czujniki-silnika.svg',
    graphicAlt: 'Ilustracja techniczna bloku V8 z podświetlonymi czujnikami silnika',
    legend: ['Czujnik temperatury płynu ECT', 'Czujnik temperatury powietrza IAT', 'TPS i MAP przy przepustnicy', 'Czujnik spalania stukowego i ciśnienia oleju'],
    symptoms: ['Kontrolka Check Engine', 'Nierówna praca, gaśnięcie, trudny rozruch', 'Spadek mocy, zwiększone zużycie paliwa', 'Wskazania zegarów niezgodne z danymi skanera'],
    causes: ['Uszkodzony czujnik wskazany kodem', 'Przerwa, zwarcie do masy lub zasilania w wiązce', 'Skorodowane lub luźne złącze', 'Brak napięcia odniesienia 5 V lub masy czujnika', 'Uszkodzony sterownik VCM/PCM (rzadko — sprawdź na końcu)'],
    steps: ['Odczytaj dane live czujnika i porównaj z rzeczywistością (np. ECT vs temperatura silnika)', 'Sprawdź zasilanie 5 V, masę i sygnał na złączu czujnika', 'Obejrzyj wiązkę pod kątem przetarć i korozji', 'Zmierz rezystancję czujnika i porównaj z tabelą w manualu', 'Dopiero po pomiarach wymieniaj czujnik'],
    links: [{ href: '/diagnoza', label: 'Diagnoza objawów' }, { href: '/silniki', label: 'Karty silników' }, { href: '/narzedzia/diagnostyka', label: 'Narzędzia diagnostyczne' }],
  }),
  diesel: F({
    id: 'diesel', label: 'Diesel 6.5 — pompa wtryskowa i sterowanie', graphic: '/obd-illustrations/czujniki-silnika.svg',
    graphicAlt: 'Ilustracja techniczna silnika z czujnikami sterowania',
    legend: ['Czujniki temperatury ECT/IAT', 'Czujniki pedału przyspieszenia APP', 'Sterowanie pompą wtryskową DS4', 'Czujnik ciśnienia doładowania i wastegate'],
    symptoms: ['Spadek mocy, tryb awaryjny', 'Nierówna praca, dymienie', 'Trudny rozruch, gaśnięcie na ciepło (PMD)', 'Kontrolka Service Engine Soon / Service Throttle Soon'],
    causes: ['Moduł PMD pompy wtryskowej (przegrzewanie)', 'Czujniki APP, ECT, IAT, ciśnienia doładowania i ich wiązka', 'Elektrozawór wastegate, nieszczelność dolotu/turbo', 'Powietrze w układzie paliwowym, słaba pompa zasilająca (lift pump)', 'Świece żarowe i ich przekaźnik'],
    steps: ['Odczytaj wszystkie kody i dane live (APP, doładowanie, temperatury)', 'Sprawdź zasilanie paliwem: lift pump, filtr, powietrze w przewodach', 'Sprawdź złącza i wiązkę czujnika wskazanego kodem', 'Przy gaśnięciu na ciepło sprawdź PMD i jego chłodzenie', 'Porównaj wartości z manualem 6.5L dla swojego rocznika'],
    links: [{ href: '/silniki/6-5-turbodiesel-l56-l65', label: 'Karta silnika 6.5 TD' }, { href: '/diagnoza', label: 'Diagnoza objawów' }],
  }),
  naped: F({
    id: 'naped', label: 'Napęd 4x4 i skrzynia rozdzielcza', graphic: '/obd-illustrations/skrzynia.svg',
    graphicAlt: 'Ilustracja techniczna skrzyni z elementami sterowania elektrycznego',
    legend: ['Skrzynia rozdzielcza NVG 246', 'Silnik zmiany zakresu (encoder motor)', 'Czujniki prędkości wałów', 'Moduł sterowania ATC'],
    symptoms: ['Nie przełącza napędu 4WD/Auto', 'Migają kontrolki przycisków napędu', 'Komunikat Service 4WD', 'Szarpanie przy skręcie na suchej nawierzchni'],
    causes: ['Uszkodzony silnik/enkoder zmiany zakresu', 'Czujniki prędkości wału przedniego/tylnego', 'Moduł ATC, jego zasilanie i masa', 'Zanieczyszczony olej skrzyni rozdzielczej (AutoTrac II)', 'Przełącznik wyboru napędu na desce'],
    steps: ['Odczytaj kody modułu ATC skanerem', 'Sprawdź bezpieczniki i zasilanie modułu oraz silnika enkodera', 'Sprawdź poziom i stan oleju w skrzyni rozdzielczej', 'Obejrzyj złącza przy skrzyni rozdzielczej — korozja i woda', 'Porównaj sygnały czujników prędkości wałów na danych live'],
    links: [{ href: '/usterki', label: 'Usterki GMT400' }, { href: '/pojemnosci', label: 'Płyny i pojemności' }],
  }),
  elektryka: F({
    id: 'elektryka', label: 'Elektryka, moduły i komunikacja', graphic: '/obd-illustrations/czujniki-silnika.svg',
    graphicAlt: 'Ilustracja techniczna silnika z elementami elektrycznymi i czujnikami',
    legend: ['Sterownik VCM/PCM', 'Zasilania i masy modułów', 'Magistrala Class 2', 'Czujniki i złącza wiązki'],
    symptoms: ['Kontrolki ostrzegawcze, brak komunikacji ze skanerem', 'Auto nie odpala (Passlock — miga SECURITY)', 'Przerywane działanie elektryki', 'Kilka kodów z różnych modułów naraz'],
    causes: ['Słaby akumulator, skorodowane klemy i masy', 'Uszkodzony stacyjkowy czujnik Passlock lub wiązka kolumny', 'Przerwa/zwarcie magistrali Class 2', 'Uszkodzony moduł (BCM, VCM, EBCM) — sprawdź na końcu', 'Bezpiecznik lub przekaźnik zasilania modułu'],
    steps: ['Zmierz napięcie akumulatora i spadki napięcia na masach pod obciążeniem', 'Odczytaj kody ze wszystkich modułów, nie tylko silnika', 'Sprawdź bezpieczniki i zasilania modułu wskazanego kodem', 'Przy Passlock: sprawdź kontrolkę SECURITY i procedurę uczenia z manuala', 'Obejrzyj złącza modułów pod kątem korozji i zalania'],
    links: [{ href: '/narzedzia/diagnostyka', label: 'Narzędzia diagnostyczne' }, { href: '/usterki', label: 'Usterki GMT400' }],
  }),
};

export function familyForCode(entry: DtcEntry): CodeFamily {
  const { code, titleEn, systems } = entry;
  const t = titleEn.toLowerCase();
  const sys = systems.join(' ');
  if (sys.includes('Poduszki')) return CODE_FAMILIES.srs;
  if (sys.includes('ABS') || sys.includes('Wspomaganie')) return CODE_FAMILIES.abs;
  if (sys.includes('Skrzynia rozdzielcza')) return CODE_FAMILIES.naped;
  if (sys.includes('Skrzynia 4L') || sys.includes('Skrzynia automatyczna')) return CODE_FAMILIES.skrzynia;
  if (sys.includes('Passlock') || sys.includes('Class 2') || sys.includes('BCM')) return CODE_FAMILIES.elektryka;
  if (/misfire|knock|crankshaft|camshaft|ignition/.test(t)) return CODE_FAMILIES.zaplon;
  if (/ho2s|catalyst|egr|evaporative|secondary air|air injection/.test(t)) return CODE_FAMILIES.emisja;
  if (sys.includes('Diesel')) return CODE_FAMILIES.diesel;
  if (/mass air|manifold absolute|fuel|throttle|idle air/.test(t)) return CODE_FAMILIES.paliwo;
  if (/transmission|torque converter|shift solenoid|gear ratio|tcc/.test(t)) return CODE_FAMILIES.skrzynia;
  if (/wheel speed|brake|abs|ebcm/.test(t)) return CODE_FAMILIES.abs;
  if (/security|communication|serial data|module|memory|voltage|generator/.test(t)) return CODE_FAMILIES.elektryka;
  return CODE_FAMILIES.czujniki;
}

export function severityForCode(entry: DtcEntry): 'info' | 'warning' | 'critical' {
  const t = entry.titleEn.toLowerCase();
  if (/misfire|deployment|air bag|overspeed|overtemp/.test(t)) return 'critical';
  if (/evaporative|leak|catalyst|fuel level/.test(t)) return 'info';
  return 'warning';
}
