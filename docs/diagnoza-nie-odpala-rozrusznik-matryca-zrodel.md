# Matryca źródeł: „Nie odpala: rozrusznik kręci wolno, tylko klika albo nie kręci” (1999, 5.7 L31)

Ścieżka `src/lib/flows/nie-odpala-rozrusznik-5-7-1999.ts` (`nie-odpala-rozrusznik-5-7-1999`) obejmuje pojazdy rocznika **1999** z silnikiem benzynowym **5.7 Vortec L31 (8. znak VIN: R)**.

> **Uwaga prawno-techniczna:** Operation CHARM (`charm.li`) oraz LEMON Manuals (`lemon-manuals.la`) to kopie podręczników serwisowych utrzymywane przez osoby trzecie, nie oficjalne potwierdzenie ze strony General Motors.

## 1. Zakres modeli i napędów (1999, 5.7L VIN R / L31)

W profilach pojazdu (`src/lib/vehicle-profile.ts`) wariantami 1999 dla 5.7 L31 są:
- `Suburban 1500` (`2WD`, `4WD`)
- `Suburban 2500` (`2WD`, `4WD`)
- `Tahoe 2-door`, `Tahoe 4-door` (`2WD`, `4WD` — w indeksie źródeł `C Tahoe 2WD` oraz `K Tahoe 4WD` mają po jednej pozycji na napęd)
- `Yukon 2-door`, `Yukon 4-door` (`2WD`, `4WD` — w indeksie źródeł `C Yukon 2WD` oraz `K Yukon/Denali 4WD` mają po jednej pozycji na napęd)

Wszystkie 12 wariantów `1999 V8-5.7L VIN R` w Operation CHARM (`Chevrolet`: `C 1500 Suburban 2WD`, `K 1500 Suburban 4WD`, `C 2500 Suburban 2WD`, `K 2500 Suburban 4WD`, `C Tahoe 2WD`, `K Tahoe 4WD`; `GMC`: `C 1500 Suburban 2WD`, `K 1500 Suburban 4WD`, `C 2500 Suburban 2WD`, `K 2500 Suburban 4WD`, `C Yukon 2WD`, `K Yukon/Denali 4WD`) oraz lustro LEMON Manuals dla `1999 Chevrolet C 1500 Suburban 2WD V8-5.7L VIN R` zostały zweryfikowane dla głównych procedur rozdziału *Starting and Charging* oraz *Park/Neutral, Starter Switch Check* (`13/13 HTTP 200`).

### Wyłączenia zakresu wersji
- **1988–1998 oraz 2000 (inne silniki/roczniki):** nieobjęte tą ścieżką — różnice architektury zapłonu/sterowania (w tym OBDI/OBDII przed 1999 oraz inne układy okablowania) wymagają osobnej weryfikacji źródeł przed dodaniem kolejnych roczników.
- **5.7 diesel / inne silniki (np. 6.5 TD, 7.4 L29, 5.0 L30, 4.3 L35):** wyłączone ze ścieżki `nie-odpala-rozrusznik-5-7-1999`.

## 2. Wykorzystane procedury i tabele źródłowe

| Procedura / tabela | Rola w ścieżce | Odczytane treści i obrazy | Status w wariantach 1999 |
| --- | --- | --- | --- |
| `System Check - Starting` | Węzły `s1`, `s2`, wyniki `r_*` | Obraz tabeli kroki 1–3 (`sys_check_start-img-1.png`) | `13/13` zweryfikowane |
| `Battery Check` | Ostrzeżenia i ciemne oczko (`s1`, `r_ciemne_oczko`) | Obraz tabeli kroki 1–5 + *Caution* (`bat_check-img-1.png`) | `13/13` zweryfikowane |
| `Battery Terminal Check` | Kontrola i czyszczenie klem (`s1`, `r_klemy`) | Tekst procedury kroki 1–4 (`bat_term.txt`) | `13/13` zweryfikowane |
| `Battery Hydrometer Displays Yellow Dot` | Żółte/przezroczyste oczko (`s1`, `r_akumulator_hydrometr`) | Obraz tabeli kroki 1–11 (`bat_yellow_dot-img-1.png`) | `13/13` zweryfikowane |
| `Engine Cranks/Cranks Slowly, But Does Not Start` | Wyłącznie gałąź `wolno` (`s3`, `s3_load`, `s4`, wyniki `r_*`) | Obraz tabeli kroki 1–8 (`cc_slow-img-1.png`), progi **9,5 V** (po 15 s) i **0,5 V** | `13/13` zweryfikowane |
| `Battery Load Test` | Po wyniku `<= 9,5 V` (`s3_load`, `r_akumulator_wymiana`) | Tekst procedury (`bat_load.txt`) | `13/13` zweryfikowane |
| `Battery Cable Testing` | Zasady pomiaru i wymiany przewodów (`s4`, `r_kabel_*`) | Tekst procedury (`bat_cable.txt`), próg **0,5 V** | `13/13` zweryfikowane |
| `Starter Solenoid Clicks, Engine Does Not Crank` | Wyłącznie gałąź `klika` (`s3k`, wyniki `r_klika_*`) | Obraz tabeli kroki 1–11 (`sol_clicks-img-1.png`), brak progów liczbowych | `13/13` zweryfikowane |
| `Park/Neutral, Starter Switch Check` | Węzeł `s5` (A/T vs M/T, wymaganie `skrzynia`) + `r_pn_switch` | Tekst + ostrzeżenie *WARNING* (`pn_annual.txt`) | `13/13` zweryfikowane |
| `Starter Solenoid Does Not Click` | Gałąź `cisza` (`s6`, `s7`, wyniki `r_solenoid_zacisk_s`, `r_przekaznik_obwod`, `r_obwod_pn_cpp`, `r_stacyjka`) | 3 obrazy tabeli kroki 1–24 (`sol_no_click-img-1..3.png`) + schemat `Electrical Schematics` (`start_diag-img-1.png`) | `13/13` zweryfikowane |
| `Starter Motor Noise Diagnosis` | Wynik `r_halas` (odsyłacz z kroku 3 `System Check`) | Obraz tabeli kroki 1–10 (`starter_noise-img-1.png`) | `13/13` zweryfikowane |

## 3. Wykryte i celowo zachowane rozbieżności w źródłach

1. **`Battery Temperature Vs Voltage Drop` (`HTTP 404` dla obu wariantów 1999 GMC Yukon):**
   - Na obu wariantach GMC (`C Yukon 2WD` i `K Yukon/Denali 4WD`) tabela *Battery Temperature Vs Voltage Drop* (do której odsyła *Battery Load Test*) zwraca `HTTP 404` (`11/13` dostępnych).
   - Z tego powodu tabela *Battery Temperature Vs Voltage Drop* **nie jest używana jako źródło potwierdzające dla Yukona** (pominięta w `sources` węzłów).
2. **`Starter Solenoid Clicks, Engine Does Not Crank` (brak wartości liczbowych i zanieczyszczenia z diesla):**
   - Kolumna `Value(s)` w całej tabeli zawiera wyłącznie `—` (puste wartości).
   - Kroki 2, 4 i 8 mówią o `"RH Battery"` (cecha układu dwuakumulatorowego diesla).
   - Krok 4 odwraca nierówność (`"Is the voltage reading less than the value?"` -> `Yes: Replace Negative Battery cable`).
   - Krok 7 zawiera literówkę `"Replace the Stater Motor"`, a krok 10 odsyła do procedury `28-MT`.
   - Z tego powodu w gałęzi `klika` (`s3k` i wyniki `r_klika_*`) **nie przeniesiono wartości `9,5 V` ani `0,5 V`** z tabeli `Engine Cranks/Cranks Slowly, But Does Not Start`.
3. **`Starter Solenoid Does Not Click` (kroki 1–24 vs `Electrical Schematics` i `Circuit Description`):**
   - **Krok 14 vs schemat i krok 24 (`CKT 244` vs `CKT 242`):** tekst kroku 14 podaje `"CKT 244 (RED) between fuse 6 and the starter relay"`, podczas gdy schemat elektryczny (`start_diag-img-1.png`), `Circuit Description` oraz krok 24 podają **`CKT 242 (3 RED)`** (z bezpiecznika `IGN A Fuse 6 40 A` zarówno do styku `30` przekaźnika, jak i do stacyjki `C266 D5`).
   - **Krok 21 vs krok 10 i schemat (`CKT 5` vs `CKT 1035`):** krok 21 (dla A/T, między wyłącznikiem `TR` a przekaźnikiem) podaje `"CKT 5 (YEL) between the transmission range switch and the starter relay"`, natomiast krok 10 tej samej tabeli, schemat elektryczny oraz `Circuit Description` wskazują **`CKT 1035 (0.5 PPL/WHT)`** między `TR Switch C1 G` a stykiem `86` przekaźnika (`CKT 5 YEL` biegnie od stacyjki `C266 D1` do `CRANK Fuse 8 10 A`).
   - **Krok 19 (`M/T`):** skraca oznaczenie koloru `CKT 1035` do `PPL` zamiast `PPL/WHT`.
   - **Krok 13 (`Starter Motor Inspection 28-MT`):** odsyła do inspekcji rozrusznika `28-MT`. Ponieważ `Starter Motor -> Electrical Specifications` (wskazujące dla silnika benzynowego typ `PG260` i `47–70 A @ 10 V`, z błędem jednostki `"Ampere (A)"` przy RPM) odczytano tylko w pojedynczym wariancie `K 1500 Suburban 4WD` i nie dołączono go jako źródła węzłów w pliku `.ts`, w drzewie diagnostycznym usunięto wartość liczbową i zastosowano neutralne wskazanie, aby typ rozrusznika potwierdzić w `Electrical Specifications` dla danej wersji silnika.
4. **`Starter No Load Test (PG260)` — wykluczenie wartości prądu jałowego:**
   - Choć tytuł strony brzmi `Starter No Load Test (PG260)`, treść procedury zawiera instrukcje dla silnika diesla (`"Verify that both batteries are in good condition"`, `"removing the fuel solenoid fuse"`), dlatego **nie przeniesiono** z niej poboru prądu biegu jałowego (`330–360 A`) do treści drzewa.
5. **Drobne niespójności redakcyjne wewnątrz innych procedur:**
   - W `Engine Cranks/Cranks Slowly, But Does Not Start` kroki 4, 6 i 7 pytają `"Does the starter solenoid continue to click and the engine to crank slowly or not at all?"`, mimo że nazwa tabeli opisuje silnik kręcący powoli / normalnie bez odpalenia.
   - W `Battery Terminal Check` kroki 4.1 i 4.2 podają moment dokręcania zacisków `15 Nm (11 lb ft)` — wartość ta została zweryfikowana w `bat_term.txt`, ale celowo pominięta w zwięzłej treści kroków drzewa (pozostawiając weryfikację momentów w `Fastener Tightening Specifications`).
   - W `Starter Motor Noise Diagnosis` kroki 8 i 10 również odsyłają do `28-MT` (w drzewie zastosowano neutralne odesłanie do potwierdzenia typu w `Electrical Specifications`).
