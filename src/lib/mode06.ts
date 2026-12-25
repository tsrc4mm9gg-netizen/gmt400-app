// Mode $06 / kryteria monitorów OBD-II z dokumentów GM „Engine Diagnostic
// Parameters” (na Dysku Pawła: folder „03 Diagnostyka OBD i Mode 6”, pliki
// „Mode 6 <rok> - <silnik> …pdf” dla roczników 1996–1999 i silników
// 4.3 / 5.0 / 5.7 / 7.4 oraz diesla 6.5 L56/L65).
//
// Tabela poniżej jest streszczeniem własnymi słowami dokumentu dla
// 1999 5.7L L31 C/K, G-van, Light-Duty GVW <8500 (plik
// „Mode 6 1999 - 5 7L L31 C K G-Van LD.pdf”, sygn. 99t57R_LD_tE.doc):
// próg, przy którym monitor uznaje test za niezaliczony, oraz typ DTC
// (A = MIL od razu po pierwszym niezaliczonym tripie, B = MIL po dwóch
// kolejnych tripach z błędem). Wartości dla innych roczników/silników mogą
// się różnić — zawsze sprawdzaj dokument dla swojego auta. Nie kopiujemy
// tabel GM, tylko podajemy próg i odsyłamy do źródła.

export interface Mode06Monitor {
  code: string;
  monitor: string;
  threshold: string;
  milType: 'A' | 'B' | 'A/B';
}

export const MODE06_SOURCE =
  'GM „Engine Diagnostic Parameters” 1999 5.7L (L31) C/K-truck, G-van, Light-Duty (GVW <8500), sygn. 99t57R_LD_tE.doc — plik „Mode 6 1999 - 5 7L L31 C K G-Van LD.pdf” z Dysku (folder „03 Diagnostyka OBD i Mode 6”). Analogiczne dokumenty GM są tam dla roczników 1996–1999 i silników 4.3, 5.0, 5.7, 7.4 oraz 6.5 diesel L56/L65.';

export const MODE06_MONITORS: Mode06Monitor[] = [
  { code: 'P0101', monitor: 'MAF — zgodność z obliczeniem speed-density', threshold: 'Różnica odczytu MAF i obliczenia z MAP/obrotów powyżej tabeli; 50 nieudanych testów na 100 (próbka ok. 10 s)', milType: 'B' },
  { code: 'P0102', monitor: 'MAF — niska częstotliwość', threshold: 'MAF ≤ 10 Hz; 4 nieudane testy na 16', milType: 'B' },
  { code: 'P0103', monitor: 'MAF — wysoka częstotliwość', threshold: 'MAF ≥ 11 000 Hz; 6 nieudanych testów na 16', milType: 'B' },
  { code: 'P0106', monitor: 'MAP — zakres względem TPS i obrotów', threshold: 'MAP poza oknem z tabeli (min–max dla TPS/obrotów); 24 nieudane testy na 100', milType: 'B' },
  { code: 'P0107', monitor: 'MAP — niskie napięcie', threshold: 'Surowy sygnał MAP < 0,04 V; 40 nieudanych testów na 100', milType: 'B' },
  { code: 'P0108', monitor: 'MAP — wysokie napięcie', threshold: 'Surowy sygnał MAP > 4,4 V; 40 nieudanych testów na 100', milType: 'B' },
  { code: 'P0112', monitor: 'IAT — niskie napięcie', threshold: 'Surowy sygnał IAT < 0,82 V (lub < 0,07 V, zależnie od pull-up); 40/100', milType: 'B' },
  { code: 'P0113', monitor: 'IAT — wysokie napięcie', threshold: 'Surowy sygnał IAT > 4,9 V; 40 nieudanych testów na 100', milType: 'B' },
  { code: 'P0117', monitor: 'ECT — niskie napięcie', threshold: 'Surowy sygnał ECT < 0,25 V; 40/100 (próbka ok. 50 s)', milType: 'B' },
  { code: 'P0118', monitor: 'ECT — wysokie napięcie', threshold: 'Surowy sygnał ECT > 4,9 V; 40/100 (próbka ok. 50 s)', milType: 'B' },
  { code: 'P0121', monitor: 'TPS — zgodność z przewidywaną pozycją', threshold: 'TPS powyżej/poniżej wartości przewidywanej z obrotów (test stuck high/low); 50/100', milType: 'B' },
  { code: 'P0122', monitor: 'TPS — niskie napięcie', threshold: 'TPS < 0,25 V; 5 kolejnych nieudanych testów na 10', milType: 'B' },
  { code: 'P0131', monitor: 'HO2S B1S1 — niskie napięcie', threshold: 'Sonda < 86 mV (500/600) albo < 598 mV przy power enrichment (300/500)', milType: 'B' },
  { code: 'P0132', monitor: 'HO2S B1S1 — wysokie napięcie', threshold: 'Sonda > 976 mV; 400 nieudanych testów na 500', milType: 'B' },
  { code: 'P0133', monitor: 'HO2S B1S1 — czas reakcji', threshold: 'Średnie przejście uboga↔bogata > 125 ms w obie strony; raz na cykl zapłonu', milType: 'B' },
  { code: 'P0134', monitor: 'HO2S B1S1 — brak aktywności', threshold: 'Sonda trzyma 300–600 mV (brak przełączeń); 800 nieudanych testów na 1000', milType: 'B' },
  { code: 'P0135', monitor: 'Grzałka HO2S B1S1', threshold: 'Za długi czas do ±0,150 V od napięcia bias sondy (tabela wg przepływu powietrza, maks. 130 s od zimnego startu)', milType: 'B' },
  { code: 'P0171', monitor: 'Korekta paliwowa — uboga, bank 1', threshold: 'Średnia STFT ≥ 1,0 i średni mnożnik adaptacyjny ≥ 1,20; licznik ≥ 6 (co 200 ms)', milType: 'B' },
  { code: 'P0172', monitor: 'Korekta paliwowa — bogata, bank 1', threshold: 'Średnia STFT ≤ 1,0 przy adaptacji wskazującej bogatą mieszankę; licznik ≥ 6 (co 200 ms)', milType: 'B' },
  { code: 'P0300', monitor: 'Wypadanie zapłonów', threshold: 'Poziom emisji: 10 nieudanych bloków 200 obrotów na 16 (próg I/M 1,85%); poziom niszczący katalizator: 4/16 i MIL od razu (typ A)', milType: 'A/B' },
  { code: 'P0327', monitor: 'Czujnik spalania stukowego — kanał szumu', threshold: 'Szum ≤ 50 albo > 200 zliczeń A/D, lub delta szumu < 3 zliczeń', milType: 'B' },
  { code: 'P0336', monitor: 'CKP — utrata sygnału przy kręceniu', threshold: 'Brak sygnału CKP ≥ 0,5 s podczas kręcenia rozrusznikiem (przy ≥ 4 impulsach CMP)', milType: 'B' },
  { code: 'P0340', monitor: 'CMP — brak impulsu odniesienia', threshold: 'Impuls CMP nie widziany raz na 6 cylindrów; brak sygnału przez 1,75 s = test niezaliczony', milType: 'B' },
  { code: 'P0341', monitor: 'CMP — synchronizacja', threshold: 'Impuls CMP w nieprawidłowym interwale; 40 nieudanych testów na 100', milType: 'B' },
  { code: 'P0401', monitor: 'EGR — przepływ (ΔMAP)', threshold: 'Szczytowy przyrost MAP po otwarciu EGR poniżej progu z tabeli obrotów/baro (filtr EWMA); raz na trip, maks. 9 testów', milType: 'A' },
  { code: 'P0420', monitor: 'Katalizator bank 1 — pojemność tlenowa (OSC)', threshold: 'Różnica czasów OSC powyżej progu zależnego od aplikacji (w dokumencie 0,0488–0,116 s dla wariantów); 1 test na okres biegu jałowego, maks. 6 na trip', milType: 'A' },
  { code: 'P0440', monitor: 'EVAP — słabe podciśnienie (duża nieszczelność/ograniczenie)', threshold: 'Podciśnienie zbiornika < 9 lub 13 in. H₂O (zależnie od aplikacji) w teście zimnym; typ A zachowujący się jak B', milType: 'A' },
  { code: 'P0442', monitor: 'EVAP — mała nieszczelność', threshold: 'Podciśnienie < 7, 9 lub 11 in. H₂O albo za szybki zanik podciśnienia (zależnie od aplikacji/poziomu paliwa); typ A zachowujący się jak B', milType: 'A' },
  { code: 'P0446', monitor: 'EVAP — ograniczenie vent', threshold: 'Przy otwartym vent podciśnienie zbiornika ≥ 7 in. H₂O przez 2 s (etap I) albo ≥ 12,9 in. H₂O przez ≥ 4 s (etap II)', milType: 'A' },
  { code: 'P0452', monitor: 'Czujnik ciśnienia zbiornika — niskie napięcie', threshold: 'Surowe napięcie < 0,1 V przez 5 s', milType: 'B' },
  { code: 'P0453', monitor: 'Czujnik ciśnienia zbiornika — wysokie napięcie', threshold: 'Surowe napięcie > 4,98 V przez 5 s', milType: 'B' },
  { code: 'P0500', monitor: 'VSS — brak sygnału prędkości', threshold: 'Prędkość ≤ 1 mph przy MAP < 20 kPa, ECT ≥ 60 °C i 1400–4400 obr/min przez > 5 s', milType: 'B' },
  { code: 'P0506', monitor: 'Bieg jałowy za niski (IAC)', threshold: '75 obr/min poniżej zadanych; test 10 s', milType: 'B' },
  { code: 'P0507', monitor: 'Bieg jałowy za wysoki (IAC)', threshold: '100 obr/min powyżej zadanych; test 10 s', milType: 'B' },
  { code: 'P0601', monitor: 'Pamięć VCM — suma kontrolna flash', threshold: 'Suma kontrolna flash EEPROM niezgodna z zaprogramowaną; raz na trip przy inicjalizacji', milType: 'A' },
  { code: 'P1134', monitor: 'HO2S B1S1 — stosunek czasów przejścia', threshold: 'Stosunek średnich czasów reakcji > 5,0 albo < 0,375; raz na cykl zapłonu', milType: 'B' },
  { code: 'P1336', monitor: 'CKP — brak uczenia wariacji (CASE)', threshold: 'Wariacja układu CKP nie nauczona przy pracującym silniku', milType: 'A' },
  { code: 'P1345', monitor: 'Korelacja CKP–CMP (cam retard)', threshold: 'Zbocze sygnału CMP poza fazą ±26° względem zbocza CKP; 30 nieudanych testów na 50', milType: 'A' },
  { code: 'P1351', monitor: 'EST — wyjście za wysokie', threshold: 'Napięcie EST > 4,9 V przy < 250 obr/min; 20 nieudanych testów przy kręceniu', milType: 'A' },
  { code: 'P1361', monitor: 'EST — brak przełączania', threshold: 'Napięcie EST < 0,04 V przy < 250 obr/min; 20 nieudanych testów przy kręceniu', milType: 'A' },
  { code: 'P1441', monitor: 'EVAP — przepływ przy zamkniętym purge', threshold: 'Podciśnienie zbiornika ≥ 12 in. H₂O przez 2 s w ciągu ≤ 37,5 s po 30 s opóźnienia (nieszczelny zawór purge)', milType: 'B' },
];

/** Wszystkie kody z monitorami w dokumencie 1999 5.7 L31 LD (82). */
export const MODE06_CODES_1999_L31: string[] = [
  'P0101', 'P0102', 'P0103', 'P0106', 'P0107', 'P0108', 'P0112', 'P0113', 'P0117', 'P0118',
  'P0121', 'P0122', 'P0123', 'P0125', 'P0131', 'P0132', 'P0133', 'P0134', 'P0135', 'P0137',
  'P0138', 'P0140', 'P0141', 'P0143', 'P0144', 'P0146', 'P0147', 'P0151', 'P0152', 'P0153',
  'P0154', 'P0155', 'P0157', 'P0158', 'P0160', 'P0161', 'P0171', 'P0172', 'P0174', 'P0175',
  'P0300', 'P0325', 'P0327', 'P0336', 'P0337', 'P0339', 'P0340', 'P0341', 'P0401', 'P0404',
  'P0405', 'P0410', 'P0420', 'P0430', 'P0440', 'P0442', 'P0446', 'P0452', 'P0453', 'P0500',
  'P0506', 'P0507', 'P0601', 'P0602', 'P0603', 'P0604', 'P0605', 'P0704', 'P1133', 'P1134',
  'P1153', 'P1154', 'P1336', 'P1345', 'P1351', 'P1361', 'P1404', 'P1415', 'P1416', 'P1441',
  'P1508', 'P1509',
];

export function mode06MonitorFor(code: string): Mode06Monitor | undefined {
  return MODE06_MONITORS.find(m => m.code === code.toUpperCase());
}

export function hasMode06Monitor(code: string): boolean {
  return MODE06_CODES_1999_L31.includes(code.toUpperCase());
}
