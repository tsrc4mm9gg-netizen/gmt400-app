// Uzupełnienia kart silników i skrzyń z manuali GM i katalogów części (2026-12-18).
// Źródła: Service Manual 1999 t. 1–3, Service Manual 1996/1997 (L35, NV3500),
// Hydra-Matic 4L80-E Technician's Guide 1998 oraz katalogi części/ilustracji
// GM Light Trucks 1988–1991 i 1992–1993. Fakty i liczby własnymi słowami,
// bez kopii tekstów, tabel ani skanów GM. Każda wartość ma dokument i stronę;
// dane spoza dokumentów GM są oznaczone jako „źródło wtórne — do weryfikacji”.

export type ManualRow = { label: string; value: string; source: string };
export type ManualBullet = { text: string; source: string };
export type ManualTopic = {
  id: string;
  title: string;
  intro?: string;
  rows?: ManualRow[];
  bullets?: ManualBullet[];
  note?: string;
};

const r = (label: string, value: string, source: string): ManualRow => ({ label, value, source });
const b = (text: string, source: string): ManualBullet => ({ text, source });

const SM99_1 = 'GM Service Manual 1999 C/K, tom 1';
const SM99_2 = 'GM Service Manual 1999 C/K, tom 2';
const SM99_3 = 'GM Service Manual 1999 C/K, tom 3';
const SM96 = 'GM Service Manual 1996 C/K, Book 1';
const SM97 = 'GM Service Manual 1997 Light Duty C/K, tom 1';
const TG98 = 'GM Hydra-Matic 4L80-E Technician’s Guide 1998';
const PC88 = 'Katalog części GM Light Trucks 1988–1991 (Part 1)';
const PC92 = 'Katalog części GM Light Trucks 1992–1993 (Part 1)';
const IC88 = 'Katalog ilustracji GM Light Trucks 1988–1991 (Part 2)';
const IC92 = 'Katalog ilustracji GM Light Trucks 1992–1993 (Part 2)';
const WTORNE = 'Źródło wtórne (przewodniki identyfikacji / literatura warsztatowa) — do weryfikacji, nie dane fabryczne GM';

// ---------------------------------------------------------------------------
// Silniki
// ---------------------------------------------------------------------------

const vortecSmallBlockTopics = (rpo: 'L30' | 'L31'): ManualTopic[] => [
  {
    id: 'mech-1999',
    title: `Dane mechaniczne ${rpo} (manual 1999)`,
    intro: `Manual 1999 podaje, że specyfikacje 5.0/5.7 pozostały takie jak w 1998 (${SM99_2}, s. 6-220).`,
    rows: [
      r('Układ i pojemność', rpo === 'L30' ? 'V8, 5,0 l (305 cid), 8. znak VIN: M' : 'V8, 5,7 l (350 cid), 8. znak VIN: R', `${SM99_1}, s. 0-7; ${SM99_2}, s. 6-21–6-23`),
      r('Średnica × skok', rpo === 'L30' ? '94,89 × 88,39 mm (3,737 × 3,480 in)' : '101,63 × 88,39 mm (4,0012 × 3,480 in)', `${SM99_2}, s. 6-21–6-23`),
      r('Stopień sprężania', '9,4:1', `${SM99_2}, s. 6-21–6-23`),
      r('Kolejność zapłonu', '1-8-4-3-6-5-7-2', `${SM99_2}, s. 6-21–6-23`),
      r('Przerwa świecy', '1,52 mm (0,060 in), świeca 41-932', `${SM99_1}, s. 0-46; ${SM99_2}, s. 6-21–6-23`),
      r('Ciśnienie oleju min. (temp. robocza)', '42 kPa przy 1000 obr/min, 125 kPa przy 2000, 166 kPa przy 4000 (6/18/24 psi)', `${SM99_2}, s. 6-21–6-23`),
      r('Popychacze', 'hydrauliczne rolkowe', `${SM99_2}, s. 6-21–6-23`),
      r('Budowa zasilania', 'dwuczęściowy kolektor dolotowy (górny kompozytowy, dolny aluminiowy), centralny sekwencyjny wtrysk CSFI („spider”) z nylonowymi przewodami do dysz przy portach', `${SM99_2}, s. 6-219–6-220`),
      ...(rpo === 'L31'
        ? [r('Wersje ciężkie 5.7', '4 śruby na czapkę łożyska głównego (czapki 2–4) i wciskane gniazda zaworów wydechowych; lekkie 5.0/5.7 mają 2 śruby — wyróżnik przy remoncie, nie z zewnątrz', `${SM99_2}, s. 6-219–6-220`)]
        : []),
    ],
  },
  {
    id: 'momenty-1999',
    title: 'Momenty dokręcania (manual 1999, 5.0/5.7)',
    rows: [
      r('Głowice (metoda preferowana)', '30 N·m w kolejności, potem kątowo: długie śruby +75°, średnie +65°, krótkie +55°', `${SM99_2}, s. 6-19–6-21`),
      r('Głowice (strategia zastępcza na aucie)', '35 → 60 → 90 N·m w kolejności', `${SM99_2}, s. 6-19–6-21`),
      r('Czapki łożysk głównych', 'preferowana: 20 N·m + 73° (2-śrubowe); 4-śrubowe wewnętrzne 20 N·m + 73°, zewnętrzne 20 N·m + 43°. Zastępczo 105 / 90 N·m', `${SM99_2}, s. 6-19–6-21`),
      r('Korbowody / balancer / koło zamachowe', '27 N·m + 55° / 95 N·m / 100 N·m', `${SM99_2}, s. 6-19–6-21`),
      r('Dolny kolektor dolotowy', '3 → 12 → 15 N·m w kolejności; górny (szpilki) 5 → 10 N·m', `${SM99_2}, s. 6-19–6-21`),
      r('Kolektor wydechowy', '15 → 30 N·m', `${SM99_2}, s. 6-19–6-21`),
      r('Świece', 'nowa głowica 30 N·m; kolejne montaże 15 N·m wg sekcji mechanicznej — sekcja elektryczna tego samego manuala podaje 20 N·m, rozbieżność jest w źródle', `${SM99_2}, s. 6-21 oraz s. 6-732`),
      r('Korek spustowy oleju / miska', '25 N·m / śruby 12 N·m, nakrętki szpilek 25 N·m', `${SM99_2}, s. 6-19–6-21`),
      r('Adapter filtra oleju / króciec filtra', '25 N·m / 35 N·m (momentu samego filtra tabela nie podaje)', `${SM99_2}, s. 6-19–6-21`),
      r('Pompa wody / pokrywy zaworowe / zacisk rozdzielacza', '45 N·m / 12 N·m / 25 N·m', `${SM99_2}, s. 6-19–6-21`),
      r('Czujnik stukowy / czujnik ECT', '20 N·m / 20 N·m', `${SM99_2}, s. 6-19–6-21`),
    ],
  },
  {
    id: 'diagnostyka-1999',
    title: 'Regulacje i diagnostyka (manual 1999)',
    bullets: [
      b('Zapłon nie jest regulowany. Rozdzielacz ustawia się na zerowy Cam Retard Offset: silnik rozgrzany, 1000 obr/min, korekta obrotem rozdzielacza do 0°; odczyt poniżej 1000 obr/min jest niewiarygodny. Przy montażu wirnik ustawia się na znacznik „8” w podstawie.', `${SM99_2}, s. 6-1427–6-1428 oraz s. 6-212`),
      b('Procedura CMP drukuje dokręcenie zacisku jako „3 N·m (25 lb ft)” — to wewnętrzna sprzeczność manuala; tabela momentów podaje 25 N·m (18 lb ft) i tę wartość należy stosować.', `${SM99_2}, s. 6-1428 oraz s. 6-19`),
      b('Ciśnienie paliwa CSFI: 413–455 kPa (60–66 psi) przy pracującej pompie; poniżej 379 kPa (55 psi) na jałowym zaczyna się diagnostyka niedoboru; nie przekraczać 517 kPa (75 psi) ze względu na regulator.', `${SM99_2}, s. 6-942–6-946`),
      b('Test sprężania: wszystkie świece wykręcone, przepustnica otwarta, 4 suwy na cylinder; najniższy cylinder nie mniej niż 70% najwyższego i żaden poniżej 690 kPa (100 psi). Próba olejowa (ok. 15 ml) rozróżnia pierścienie od zaworów.', `${SM99_2}, s. 6-32`),
      b('Wypadanie zapłonu o podłożu mechanicznym: najpierw DTC P0300, potem oględziny, ciśnienie oleju, zużycie oleju/płynu i test sprężania; nieszczelność dolotu (uszczelka dolnego kolektora, MAP, przepustnica) jest wymieniona jako przyczyna misfire.', `${SM99_2}, s. 6-30–6-31`),
      b('Zimne stukanie tłoka znikające po rozgrzaniu manual dopuszcza jako normalne.', `${SM99_2}, s. 6-31`),
      b('Luz zaworowy ustawia się statycznie: cylinder nr 1 w pozycji zapłonu (wydech 1/3/4/8, dolot 1/2/5/7), po obrocie wału o 360° pozostałe; nakrętka do zlikwidowania luzu, potem jeszcze 1 pełny obrót.', `${SM99_2}, s. 6-207–6-208`),
      b('Termostat: normalny zakres pracy 87–97 °C; sprzęgło wentylatora ma się załączać przy 65–90 °C powietrza.', `${SM99_2}, s. 6-679–6-681`),
    ],
  },
  {
    id: 'plyny-czesci-1999',
    title: 'Płyny i części eksploatacyjne (manual 1999)',
    rows: [
      r('Olej silnikowy z filtrem', '4,8 l (5 qt); zalecana SAE 5W-30, 10W-30 dopuszczalna powyżej −18 °C, 20W-50 wprost niezalecana', `${SM99_1}, s. 0-43 oraz s. 0-68`),
      r('Chłodzenie', rpo === 'L30' ? '17,0 l z klimą / 16,6 l bez' : '19,0 l z klimą / 16,6 l bez; C 3500 HD 25,5 / 25,0 l', `${SM99_1}, s. 0-43`),
      r('Płyn chłodniczy', 'mieszanka 50/50 wody pitnej i wyłącznie DEX-COOL', `${SM99_1}, s. 0-44`),
      r('Filtr powietrza / filtr oleju', 'A1300C (HD: A1301C); filtr oleju RWD PF-1218, 4WD (S4WD) PF-52', `${SM99_1}, s. 0-46`),
      r('Filtr paliwa', rpo === 'L30'
        ? 'GF-626'
        : 'GF-626 wg manuali 1996/1997. Tabela 1999 drukuje przy 5.7 „TP-1006” i nie ma wiersza diesla — to błąd druku manuala: TP-1006 to filtr diesla 6.5 (1997), nie benzyny 5.7', rpo === 'L30' ? `${SM99_1}, s. 0-46` : `${SM99_1}, s. 0-46 (błąd druku); ${SM97}, s. 0B-27`),
      r('Interwały (skrót)', 'olej z filtrem co 5 000 km/3 mies. (miasto) albo 12 500 km/12 mies. (trasy); filtr paliwa co 50 000 km; świece i przewody (kontrola) co 166 000 km; płyn chłodniczy co 240 000 km lub 60 mies.', `${SM99_1}, s. 0-47`),
    ],
  },
];

export const ENGINE_MANUAL_TOPICS: Record<string, ManualTopic[]> = {
  '4-3-vortec-l35': [
    {
      id: 'brak-1999',
      title: 'Dlaczego dane L35 są z manuali 1996/1997, nie 1999',
      bullets: [
        b('W manualu 1999 nie ma sekcji silnika L35 ani skrzyni NV3500: spis treści tomu 2 wymienia tylko Engine Mechanical 5.0/5.7, 6.5 i 7.4, a tabela identyfikacji 1999 nie zawiera L35 ani MG5/M50. Jedyny ślad NV3500 w 1999 to wiersz pojemności 2,0 l.', `${SM99_2}, spis treści (PDF 5); ${SM99_1}, s. 0-7–0-9 oraz s. 0-43`),
        b('Tabela punktów zmiany 4L60-E w 1999 nadal zawiera kalibracje 4.3L, bo sekcja skrzyni jest wspólna dla wielu platform — to nie dowód obecności L35 w C/K 1999.', `${SM99_3}, s. 7-33`),
        b('W GMT400 L35 to silnik bazowy pickupów 1500 (regular i extended cab) z NV3500 (MG5/M50) albo 4L60-E (M30).', `${SM97}, sekcja 0A (PDF 28–29)`),
      ],
    },
    {
      id: 'mech-1996-1997',
      title: 'Dane mechaniczne L35 (manuale 1996/1997)',
      rows: [
        r('Układ i pojemność', 'V6 90°, 4,3 l (262 cid), RPO L35, 8. znak VIN: W', `${SM97}, s. 6A-8`),
        r('Średnica × skok', '101,60 × 88,39 mm (4,000 × 3,480 in)', `${SM97}, s. 6A-8`),
        r('Stopień sprężania', '9,2:1', `${SM97}, s. 6A-8`),
        r('Kolejność zapłonu', '1-6-5-4-3-2', `${SM97}, s. 6A-8`),
        r('Przerwa świecy', '1,52 mm (0,060 in) wg tabeli eksploatacyjnej; tabela mechaniczna 1997 drukuje błędnie 1,24 mm przy 0,060 in — błąd druku manuala', `${SM97}, s. 0B-27 oraz s. 6A-8`),
        r('Ciśnienie oleju min. (gorący)', '41,4 kPa przy 1000 obr/min; 124,1 kPa przy 2000; 165,4 kPa przy 4000 (6/18/24 psi)', `${SM97}, s. 6A-8`),
        r('Olej / chłodzenie', '4,3 l z filtrem (3,75 l bez, filtr dokłada ok. 0,40 l) / 12,3 l', `${SM97}, s. 6A-8 oraz s. 0B-28`),
        r('Budowa', 'żeliwny wałek wyrównoważający w skrzyni korbowej nad wałkiem rozrządu, napędzany kołem zębatym; 4 łożyska główne, oporowe na tylnym (nr 4); zasilanie CSFI jak w V8 Vortec', `${SM96}, sekcja 6A3 (PDF 808)`),
      ],
    },
    {
      id: 'momenty-l35',
      title: 'Momenty dokręcania L35 — uwaga na rocznik głowic',
      rows: [
        r('Głowice 1996', 'trzy etapy w kolejności: 34 → 61 → 90 N·m', `${SM96}, sekcja 6A3 (PDF 837)`),
        r('Głowice 1997', '30 N·m w kolejności, potem kątowo: długie śruby +75°, średnie +65°, krótkie +55° (ta sama strategia co 5.0/5.7 w 1999)', `${SM97}, s. 6A-7`),
        r('Dolny / górny kolektor dolotowy', '3 → 12 → 15 N·m w kolejności / 5 → 10 N·m', `${SM96}, sekcja 6A3 (PDF 837); ${SM97}, s. 6A-7`),
        r('Kolektor wydechowy', '15 → 30 N·m', `${SM96}, sekcja 6A3 (PDF 837)`),
        r('Świece', '1996: 30 N·m; 1997: nowa głowica 30 N·m, kolejne montaże 20 N·m', `${SM96}, sekcja 6A3 (PDF 837); ${SM97}, s. 6A-8`),
        r('Korek spustowy / miska / pompa oleju', '25 N·m / nakrętki 23–25 N·m, śruby 25 N·m / 90 N·m', `${SM96}, sekcja 6A3 (PDF 837); ${SM97}, s. 6A-7–6A-8`),
        r('Koło zamachowe / balancer / czapki główne', '100 N·m / 100 N·m / 105 N·m; korbowody 27 N·m + 70°', `${SM96}, sekcja 6A3 (PDF 837); ${SM97}, s. 6A-7–6A-8`),
        r('Pompa wody', '41 N·m (1996) / 45 N·m (1997) — cytować rocznik', `${SM96}, sekcja 6A3 (PDF 837); ${SM97}, s. 6A-7–6A-8`),
      ],
    },
    {
      id: 'czesci-l35',
      title: 'Części eksploatacyjne L35 (manuale 1996/1997)',
      rows: [
        r('Filtr powietrza / oleju / paliwa', 'A1300C / PF-52 / GF-626', `${SM96}, sekcja 0B (PDF 58–59); ${SM97}, s. 0B-27`),
        r('Świece', '41-932, przerwa 1,52 mm (0,060 in)', `${SM97}, s. 0B-27`),
        r('Korek chłodnicy / zawór PCV', 'RC-36 / CV-746C', `${SM97}, s. 0B-27`),
        r('Diagnostyka CSFI', 'ciśnienie paliwa i CMP retard dotyczą też L35, ale wartości ciśnienia paliwa cytować z sekcji Engine Controls 4.3, nie przenosić automatycznie z 5.0/5.7', `${SM97} tom 2, sekcja 6E (PDF 35)`),
      ],
    },
  ],
  '5-0-vortec-l30': vortecSmallBlockTopics('L30'),
  '5-7-vortec-l31': vortecSmallBlockTopics('L31'),
  '7-4-vortec-l29': [
    {
      id: 'mech-1999',
      title: 'Dane mechaniczne L29 (manual 1999)',
      rows: [
        r('Układ i pojemność', 'V8, 7,4 l (454 cid), RPO L29, 8. znak VIN: J', `${SM99_1}, s. 0-7; ${SM99_2}, s. 6-440`),
        r('Średnica × skok', '107,95 × 101,6 mm (4,25 × 4,00 in)', `${SM99_2}, s. 6-440`),
        r('Stopień sprężania', '9,0:1 (1997 tak samo; manual 1996 drukuje 7,91:1 — traktować jako błąd/przeniesienie ze starszego 7.4, nie dane L29)', `${SM99_2}, s. 6-440; ${SM96}, s. 6A5-28`),
        r('Kolejność zapłonu', '1-8-4-3-6-5-7-2', `${SM99_2}, s. 6-440`),
        r('Przerwa świecy', '1,52 mm (0,060 in) wg tabeli eksploatacyjnej; tabela mechaniczna 1999 drukuje 0,8890 mm przy 0,060 in — błąd druku (w 1996 było 0,8890 mm = 0,035 in)', `${SM99_1}, s. 0-46; ${SM99_2}, s. 6-440; ${SM96}, s. 6A5-28`),
        r('Ciśnienie oleju (olej rozgrzany)', '68,65 kPa przy 600 obr/min, 172,37 kPa przy 2000 (10/25 psi)', `${SM99_2}, s. 6-440`),
        r('Olej / chłodzenie', '6,5 l z filtrem, 5,7 l bez; chłodzenie 26,0 l z klimą / 23,5 l bez, C 3500 HD 27,0 / 25,0 l', `${SM99_1}, s. 0-43; ${SM99_2}, s. 6-440`),
        r('Dźwigienki', 'przełożenie 1,70:1, rozrząd bez regulacji (net lash) — manual podaje moment śrub zamiast regulacji luzu', `${SM99_2}, s. 6-440–6-442`),
      ],
    },
    {
      id: 'momenty-l29',
      title: 'Momenty dokręcania L29 (manual 1999)',
      rows: [
        r('Głowice', '50 N·m w kolejności, potem kątowo: większość śrub +150°, śruby nr 4/5/10/11 +90° (numery wg rysunku kolejności w manualu). Nie przenosić momentu 115 N·m z manuala 1996', `${SM99_2}, s. 6-438–6-440; ${SM96} (PDF 936)`),
        r('Czapki główne / korbowody / balancer', '138 N·m / 64 N·m / 149 N·m; koło zamachowe 88 N·m, dzwon 40 N·m', `${SM99_2}, s. 6-438–6-440`),
        r('Dolny / górny kolektor dolotowy', '30 → 40 N·m w kolejności / 8 N·m → 18 N·m', `${SM99_2}, s. 6-438–6-440`),
        r('Kolektor wydechowy', 'śruba środkowa 54 N·m, nakrętki/szpilki 30 N·m', `${SM99_2}, s. 6-438–6-440`),
        r('Świece', 'nowa głowica 30 N·m, kolejne montaże 20 N·m', `${SM99_2}, s. 6-438–6-440`),
        r('Korek spustowy / miska / filtr oleju', '28 N·m / 25 N·m / jeden obrót po kontakcie uszczelki (bez momentu); adapter filtra 25 N·m, króciec 66 N·m', `${SM99_2}, s. 6-438–6-440`),
        r('Pompa wody / pokrywy zaworowe / śruby dźwigienek', '40 N·m / 12 N·m / 54 N·m; zacisk rozdzielacza 33 N·m, rozrusznik 50 N·m, czujnik stukowy 19 N·m', `${SM99_2}, s. 6-438–6-440`),
      ],
    },
    {
      id: 'diagnostyka-l29',
      title: 'Diagnostyka i części L29 (manual 1999)',
      bullets: [
        b('Ciśnienie paliwa SFI 7.4: 379–413 kPa (55–60 psi), przy pracującej pompie ok. 379–427 kPa (55–62 psi); poniżej 344 kPa (50 psi) na jałowym diagnostyka niedoboru, poniżej 300 kPa (44 psi) układ niesprawny. To niższe ciśnienie niż CSFI 5.0/5.7 — nie przenosić wartości między silnikami.', `${SM99_3}, s. 6-2026 oraz s. 6-2031`),
        b('Części eksploatacyjne 1999: filtr powietrza A1300C, filtr oleju PF-1218 niezależnie od napędu (dla 7.4 manual 1999 nie przewiduje PF-52), świece 41-932, filtr paliwa GF-626.', `${SM99_1}, s. 0-46`),
        b('Zawór PCV L29: CV-774C; korek chłodnicy benzyn: RC-36 (tabele 1996/1997).', `${SM97}, s. 0B-27`),
      ],
    },
  ],
  '6-2-diesel-lh6-ll4': [
    {
      id: 'lh6-vs-ll4',
      title: 'LH6 vs LL4 — czym się różnią',
      rows: [
        r('Identyfikacja', 'LH6 = 6.2 diesel V8 „6.2C”, 8. znak VIN: C; LL4 = „6.2J”, 8. znak VIN: J; pojemność katalogowa 6,2 l / 379 CID dla obu', `${PC88}, tabela silników (PDF 9) oraz PDF 65; ${PC92}, definicje RPO`),
        r('Zastosowanie (podział lekki/ciężki)', 'LH6 w CK1 i CK2 (lżejsze), LL4 w CK2 i CK3 (cięższe) — katalogowy odpowiednik podziału light-duty / heavy-duty', `${PC88}, PDF 65 oraz PDF 240`),
        r('EGR / EPR', 'zawór EGR, wspornik, regulator ciśnienia spalin (EPR), przewody podciśnienia i filtr EGR listowane tylko dla LH6 (np. zawór 17084728 dla 1991 CK1,2 LH6); dla LL4 katalog zaworu EGR nie listuje. Wniosek: LH6 ma EGR/EPR, LL4 nie ma', `${PC88}, PDF 288–289 oraz PDF 292; ${PC92}, PDF 214, 230, 247`),
        r('Kolektor ssący', 'różne numery: LH6 23502555, LL4 23502556 (1988–1991); zestawy uszczelek też osobne. Różnica spójna z obecnością EGR w LH6 (interpretacja — katalog podaje tylko numery)', `${PC88}, PDF 240`),
        r('Pompa wtryskowa', 'osobne kalibracje zależne od silnika, skrzyni i emisji (np. 1988–1989 LH6 automat federal 23500931, manual 23500932; LL4 1988 CK3 23500346 / 23503998). Pomp LH6 i LL4 nie dobierać „po numerze” — po RPO, skrzyni i emisji', `${PC88}, PDF 243–244`),
        r('Skrzynie współpracujące wg katalogu', 'LH6 z automatem MD8 (700R4) i manualem M20/MT8 zależnie od rocznika; LL4 z MT1 (4L80-E, od 1991), manualem MT8/M20, wcześniej także M40 (TH400)', `${PC88}, PDF 65 oraz PDF 243–244`),
      ],
    },
    {
      id: 'moc-lh6-ll4',
      title: 'Moc i moment LH6/LL4 — brak w dokumentach GM z zestawu',
      intro: 'Katalogi części i manuale 1996–1999 (era 6.5) nie podają mocy ani momentu LH6/LL4. Poniższe wartości są ze źródeł wtórnych i wymagają potwierdzenia broszurą/specyfikacją rocznika GM.',
      rows: [
        r('LH6 1982–1989 (z EGR, GVWR < 8500 lb)', '130 hp przy 3600 obr/min, 240 lb·ft (325 N·m) przy 2000 — źródło wtórne', WTORNE),
        r('LH6 1990–1993', '143 hp przy 3600 obr/min, 257 lb·ft (348 N·m) przy 2000 — źródło wtórne', WTORNE),
        r('LL4 od 1985 (bez EGR, GVWR > 8500 lb)', '160 hp przy 3600 obr/min, 275 lb·ft (373 N·m) przy 2000 — źródło wtórne', WTORNE),
        r('Stopień sprężania / wtrysk', 'LH6 21,5:1, LL4 21,3:1 (wczesny 20,3:1); średnica × skok 101,1 × 96,5 mm, wtrysk pośredni — źródło wtórne', WTORNE),
        r('Uwaga o zakresie na karcie', 'Nagłówek karty pokazuje 126–150 KM z Wikipedii; wartości wtórne powyżej wychodzą poza ten zakres dla LL4. Rozbieżność do rozstrzygnięcia źródłem GM, nie zgadywać', 'Karta: verified-specs (Wikipedia); porównanie z ekstrakcją źródeł wtórnych 2026-12-18'),
      ],
    },
    {
      id: 'czesci-lh6-ll4',
      title: 'Części i eksploatacja 6.2 (katalogi GM)',
      bullets: [
        b('Świece żarowe 9G: GM 5613738 (8 szt.), 1988–1993 LH6/LL4 (w 1992–1993 wspólne z 6.5 L65). Filtr oleju PF35: GM 6438384. Wkład filtra powietrza A644C: GM 8996118.', `${PC88}, PDF 187, 161, 258; ${PC92}, PDF 146, 132, 148`),
        b('Układ paliwowy ma kilka wariantów filtra/separatora zależnych od rocznika i emisji (m.in. 14075347, 23500828, 10149549 Model 80) oraz czujnik wody w paliwie 15546658 i podgrzewacz 15546656 — pełna lista z aplikacjami w sekcji „Zweryfikowane części”.', `${PC88}, s. PDF 319 (folio 3-96); ${PC92}, s. PDF 266–267`),
        b('Katalog nie listuje kompletnej uszczelki miski oleju 6.2 jako jednej pozycji (jest tylko uszczelnienie tylne 14022683); wkład filtra powietrza na 1991 nie jest wprost listowany w katalogu 1988–1991 (tabela 1992 potwierdza ten sam numer).', `${PC88}, PDF 146 oraz PDF 258; ${PC92}, PDF 148`),
      ],
    },
  ],
  '6-5-turbodiesel-l56-l65': [
    {
      id: 'mech-1999',
      title: 'Dane mechaniczne 6.5 TD (manual 1999, tabela L65)',
      intro: `Manual 1999 ma jedną sekcję 6.5 z tabelą zatytułowaną „(L65)”; osobnej tabeli L56 nie ma (${SM99_2}, s. 6-230).`,
      rows: [
        r('Układ i pojemność', 'V8 diesel, 6,5 l (396 cid); L56: 8. znak VIN S, L65: VIN F', `${SM99_1}, s. 0-7; ${SM99_2}, s. 6-230`),
        r('Średnica × skok', '103 × 97 mm (4,06 × 3,82 in)', `${SM99_2}, s. 6-230`),
        r('Stopień sprężania', '20,2:1 w 1999; 21,3:1 w manualach 1996/1997 — różnica rocznikowa w tabeli GM, cytować rocznik', `${SM99_2}, s. 6-230; ${SM96}, sekcja 6A6 (PDF 1046); ${SM97}, sekcja 6A (PDF 1090)`),
        r('Ciśnienie sprężania', 'min. 2550 kPa (370 psi) na poziomie morza, minus 55 kPa na każde 305 m wysokości; test przez otwór świecy żarowej z adapterem', `${SM99_2}, s. 6-230 oraz s. 6-236`),
        r('Kolejność wtrysku', '1-8-7-2-6-5-4-3', `${SM99_2}, s. 6-230`),
        r('Obroty rozrusznika min.', '100 obr/min zimny, 180 obr/min gorący', `${SM99_2}, s. 6-230`),
        r('Ciśnienie oleju (gorący)', 'min. 41 kPa na jałowym; 207–296 kPa przy 2000 obr/min (1999). Manual 1996 podaje inne kryteria: 69 kPa jałowy, 275–310 kPa przy 2000 — nie mieszać', `${SM99_2}, s. 6-230; ${SM96}, sekcja 6A6 (PDF 1046)`),
        r('Temperatura pracy', '88 °C (190 °F)', `${SM99_2}, s. 6-230`),
        r('Dźwigienki / popychacze', '1,50:1, hydrauliczne rolkowe', `${SM99_2}, s. 6-233`),
      ],
    },
    {
      id: 'l56-vs-l65',
      title: 'L56 vs L65 i różnice rocznikowe',
      rows: [
        r('L56 (light duty)', 'układ emisji lekkiej duty z przepływomierzem MAF i EGR; DTC P0101 dotyczy tylko L56, schematy oznaczają obwody „L56 only”; w 1999 m.in. K105 (16) i C209 (03)', `${SM99_3}, s. 6-1577; ${SM99_1}, s. 0-8–0-9`),
        r('L65 (heavy duty)', 'wersja heavy duty bez MAF; w cięższych wersjach i Suburban/utility. Mechanicznie manual traktuje L56/L65 jedną sekcją — nie ma osobnych momentów ani specyfikacji L56', `${SM99_3}, s. 6-1577; ${SM99_1}, s. 0-8–0-9`),
        r('Olej z filtrem', '1999: 7,6 l (8 qt); 1996/1997: 6,5 l (7 qt) — realna różnica rocznikowa w tabeli GM, rozróżniać roczniki', `${SM99_1}, s. 0-43; ${SM96}, sekcja 0B (PDF 59); ${SM97}, s. 0B-28`),
        r('Chłodzenie', '26,0 l (VIN F i S, z klimą i bez) w 1999', `${SM99_1}, s. 0-43`),
        r('Olej diesel', 'oznaczenie CG-4; zalecana SAE 15W-40 powyżej −18 °C, SAE 30 powyżej 0 °C, SAE 10W-30 poniżej 0 °C; 20W-50 niezalecana', `${SM99_1}, s. 0-44 oraz s. 0-70`),
        r('Filtr powietrza', '1999: A1300C/A1306C (HD: A1301C); 1996/1997: A1236C — zmiana numeru, rozróżniać rocznik', `${SM99_1}, s. 0-46; ${SM97}, s. 0B-27`),
        r('Filtr paliwa', 'diesel: TP-1256 (1996), TP-1006 (1997); w tabeli części 1999 brak wiersza diesla, a TP-1006 błędnie stoi przy 5.7 — błąd druku manuala', `${SM96}, sekcja 0B (PDF 59); ${SM97}, s. 0B-27; ${SM99_1}, s. 0-46`),
      ],
    },
    {
      id: 'momenty-65',
      title: 'Momenty dokręcania 6.5 TD (manual 1999)',
      rows: [
        r('Głowice', '25 → 75 → 75 N·m, potem +90° (wszystkie śruby)', `${SM99_2}, s. 6-229–6-230`),
        r('Czapki główne', 'wewnętrzne 12 mm: 75 → 75 N·m + 90°; zewnętrzne 12 mm: 65 → 65 N·m + 90°; zewnętrzne 10 mm: jednorazowo 40 N·m', `${SM99_2}, s. 6-229–6-230`),
        r('Korbowody / balancer / koło zamachowe', '65 N·m / 270 N·m / 90 N·m; dzwon skrzyni 40 N·m', `${SM99_2}, s. 6-229–6-230`),
        r('Świece żarowe', '22 N·m w 1999 (1996: 18 N·m — cytować rocznik)', `${SM99_2}, s. 6-229; ${SM96}, sekcja 6A6 (PDF 1046)`),
        r('Wtryskiwacze / przewody wtryskowe', '80 N·m / 33 N·m na obu końcach; nakrętki pompy wtryskowej 40 N·m, śruby koła napędowego pompy 25 N·m', `${SM99_2}, s. 6-229–6-230`),
        r('Kolektor dolotowy / górny do dolnego', '42 N·m / 23 N·m; kolektory wydechowe 35 N·m; nakrętki turbiny 58 N·m', `${SM99_2}, s. 6-229–6-230`),
        r('Korek spustowy / miska / adapter filtra oleju', '25 N·m / 10 N·m (dwie tylne śruby 23 N·m) / 63 N·m', `${SM99_2}, s. 6-229–6-230`),
      ],
    },
    {
      id: 'diagnostyka-65',
      title: 'Diagnostyka 6.5 TD: PMD, TDC offset, świece żarowe (manual 1999)',
      bullets: [
        b('Sterownik pompy wtryskowej GM nazywa „fuel solenoid driver” (element znany jako PMD); diagnostyka braku rozruchu sprawdza m.in. jego zasilanie i masę przez 4-przewodową wiązkę pośrednią.', `${SM99_3}, s. 6-1605 oraz s. 6-1630–6-1631`),
        b('Czas zamykania elektrozaworu paliwa typowo 1,70–1,90 ms; P1216/P1217 to za krótki/za długi czas reakcji.', `${SM99_3}, s. 6-1572`),
        b('Ustawienie pompy w trybie Time Set (skaner): średni Actual Injection Time 3,5°; obrót pompy o 1 mm to ok. 2° (w stronę pasażera, gdy odczyt za wysoki; kierowcy, gdy za niski).', `${SM99_3}, s. 6-1913`),
        b('TDC Offset uczy się po wymianie silnika, przedniej pokrywy, czujnika wału albo PCM razem z pompą (nie po samej pompie); docelowo −0,25 do −0,75, uczenie samoczynne po przekroczeniu 77 °C płynu przy obrotach poniżej 1500.', `${SM99_3}, s. 6-1913–6-1914`),
        b('Świece żarowe: PCM steruje grzaniem wg temperatury płynu i napięcia; twardy rozruch z białym dymem bez kodów najczęściej oznacza świece; większość awarii układu pokrywa DTC P0380. Test lampką kontrolną: ciągłość świec do B+, zasilanie do masy przy wymuszonym załączeniu.', `${SM99_3}, s. 6-1857–6-1858`),
        b('Pompa zasilająca (lift pump) jest na ramie; parametr skanera pokazuje napięcie układu i służy też do kontroli przekaźnika oraz czujnika ciśnienia oleju.', `${SM99_3}, s. 6-1613 oraz s. 6-1575`),
      ],
    },
  ],
};

// ---------------------------------------------------------------------------
// Skrzynie biegów
// ---------------------------------------------------------------------------

export const GEARBOX_MANUAL_TOPICS: Record<string, ManualTopic[]> = {
  'th400-3l80': [
    {
      id: 'rozpoznanie-th400',
      title: 'Rozpoznanie TH400 / 3L80 (opisowo)',
      rows: [
        r('Identyfikacja katalogowa', 'RPO M40 = Hydra-Matic 3L80 (THM 400); w katalogach GMT400 występuje tylko 1988–1990, w katalogu 1992–1993 M40 już nie ma', `${IC88}, indeks ilustracji (PDF 299–300); ${PC88}, PDF 330`),
        r('Sterowanie', 'automat 3-biegowy bez nadbiegu, hydrauliczny z modulatorem podciśnienia i elektrycznym kickdownem; bez linki TV i bez linki kickdown — źródło wtórne', WTORNE),
        r('Miska', '13 śrub, nieregularny kształt z wybrzuszeniem („Texas shape”) — źródło wtórne; katalog listuje śrubę miski 8655026 w ilości 13 szt.', `${WTORNE}; ${PC88}, s. PDF 387 (folio 4-60), gr. 4.196`),
        r('Modulator', 'okrągła „puszka” z wężem podciśnienia z przodu obudowy po stronie pasażera (w TH350 jest z tyłu) — źródło wtórne. Dobór modulatora wg silnika/roku/emisji: katalog listuje kilka numerów (8629942, 3035519, 8629944, 8629947), nie jeden na wszystkie', `${WTORNE}; ${PC88}, s. PDF 388, gr. 4.205`),
        r('Diesel', 'osobny zawór regulacji podciśnienia dla 6.2J (LL4): GM 23500822, 1988–1990 CK2,3 (M40)', `${PC88}, s. PDF 388, gr. 4.205`),
      ],
    },
    {
      id: 'czesci-th400',
      title: 'Części TH400 z katalogu GM — na co uważać',
      bullets: [
        b('Filtr z uszczelką miski: 6259423 (1988) i 12337210 (1989–1990); osobna uszczelka miski 8655625 listowana tylko dla CK2,3 — dla CK1 katalog osobnej uszczelki nie listuje, filtr sprzedawany z uszczelką.', `${PC88}, s. PDF 387 (folio 4-60), gr. 4.196–4.197`),
        b('Uszczelniacz tylny zależy od wersji: 8655031 dla C3, 3932255 dla CK1,2 z 4.3/5.0 — nie zamieniać bez sprawdzenia aplikacji.', `${PC88}, s. PDF 404, gr. 4.318`),
        b('Katalog nie listuje korka spustowego miski TH400; czujnik prędkości 8655291 dotyczy 2WD, przy 4WD jest korek stalowy 8623463.', `${PC88}, s. PDF 405, gr. 4.337–4.338`),
      ],
    },
  ],
  '700r4-4l60': [
    {
      id: 'rozpoznanie-700r4',
      title: 'Rozpoznanie 700R4 / 4L60 (opisowo)',
      rows: [
        r('Identyfikacja katalogowa', 'RPO MD8 = automat 4-biegowy THM700R4 (później 4L60)', `${IC88}, PDF 38; ${IC92}, PDF 10`),
        r('Sterowanie', 'mechaniczne: linka TV (throttle valve) i regulator odśrodkowy (governor), sprzęgło blokujące konwertera TCC; bez modulatora podciśnienia i bez elektroniki zmiany biegów poza TCC — źródło wtórne', WTORNE),
        r('Miska vs 4L60-E', '16 śrub, prostokątna o zaokrąglonych narożnikach — taka sama jak 4L60-E, więc sama miska nie odróżnia; odróżnia linka TV (700R4) od dużego okrągłego złącza elektrycznego i braku linki (4L60-E) — źródło wtórne', WTORNE),
        r('Ostrzeżenie eksploatacyjne', 'błędna regulacja linki TV niszczy skrzynię, bo ciśnienie liniowe zależy od linki — źródło wtórne, zgodne z werdyktem karty', WTORNE),
      ],
    },
  ],
  '4l60-e': [
    {
      id: 'dane-4l60e-1999',
      title: 'Dane i sterowanie 4L60-E (manual 1999)',
      rows: [
        r('Identyfikacja', 'RPO M30; obudowa z odlewu aluminiowego, napęd wzdłużny RWD/4WD; tabliczka na obudowie koduje rok, model, dzień roku i zmianę produkcyjną', `${SM99_3}, s. 7-32 oraz s. 7-193`),
        r('Przełożenia', '1: 3,059; 2: 1,625; 3: 1,000; 4: 0,696; wsteczny 2,294', `${SM99_3}, s. 7-32`),
        r('Konwerter i masa', 'turbina 245 mm albo 298 mm; masa sucha 65,4 / 70,5 kg, mokra 72,4 / 80,5 kg', `${SM99_3}, s. 7-32`),
        r('Płyn i pojemność', 'DEXRON-III; miska 4,7 l, po remoncie 10,6 l (konwerter 298 mm), dla 245 mm „na sucho” 7,9 l', `${SM99_1}, s. 0-43–0-44; ${SM99_3}, s. 7-32`),
        r('Kodowanie biegów', 'dwa elektrozawory: 1 = ON/ON, 2 = OFF/ON, 3 = OFF/OFF, 4 = ON/OFF (1-2 SS / 2-3 SS); dodatkowo elektrozawór 3-2, PWM TCC, elektrozawór ciśnienia PC i przełącznik TFP', `${SM99_3}, s. 7-33 oraz s. 7-194–7-197`),
        r('Ciśnienie główne', 'zależy od prądu PC: dla 5.0/5.7 od ok. 198–227 psi przy 0,00 A do 53–68 psi przy 1,10 A (wyższy prąd = niższe ciśnienie); pomiar manometrem, sterowanie PC skanerem tylko w P/N', `${SM99_3}, s. 7-34 oraz s. 7-122`),
      ],
    },
    {
      id: 'diagnostyka-4l60e',
      title: 'Poziom ATF, kolor płynu i momenty 4L60-E (manual 1999)',
      bullets: [
        b('Poziom ATF na gorąco: płyn 82–93 °C, auto poziomo, przełączenie przez wszystkie zakresy po ok. 3 s, koniec w P, 3 min jałowego biegu, odczyt z niższej strony bagnetu w gorącym polu zakreskowanym.', `${SM99_3}, s. 7-122`),
        b('Kolor: czerwony prawidłowy; mlecznoróżowy oznacza płyn chłodniczy w ATF i wymianę chłodnicy; ciemny/jasnobrązowy może być normalnym zużyciem, a duże kawałki metalu w misce oznaczają remont.', `${SM99_3}, s. 7-121`),
        b('Punkty zmiany są kalibrowane per silnik i przełożenie mostu (prędkości wału wyjściowego dla 12/25/50% TPS, załączenie TCC przy 12% TPS) — nie ma jednej tabeli dla wszystkich aut.', `${SM99_3}, s. 7-33`),
        b('Momenty on-vehicle: miska 11 N·m, korek spustowy 18 N·m, korpus zaworowy 11 N·m, elektrozawór TCC 11 N·m, czujnik prędkości 11 N·m; konwerter do koła zamachowego 60 N·m, skrzynia do silnika 47 N·m. Tabela overhaul podaje inne wartości miski/korka (9,5–13,8 / 30–40 N·m) — do serwisu używać on-vehicle.', `${SM99_3}, s. 7-24–7-25`),
        b('Liczba śrub miski (16) nie występuje w tekście manuala 1999 jako dana specyfikacyjna — to dana warsztatowa karty, nie cytat z manuala.', `${SM99_3}, sekcja 7 (brak w tekście)`),
      ],
    },
  ],
  '4l80-e': [
    {
      id: 'identyfikacja-4l80e',
      title: 'Identyfikacja i dane podstawowe 4L80-E',
      rows: [
        r('Nazwa i RPO', 'Hydra-Matic 4L80-E, RPO MT1; produkcja Ypsilanti, Michigan. Rozkodowanie: 4 biegi, L = montaż wzdłużny, 80 = seria/nośność, E = sterowanie elektroniczne', `${TG98}, s. 118–119 (PDF 148–149); ${SM99_3}, s. 7-242`),
        r('Zastosowania', 'C/K Truck i Suburban, G Van Express/Savana, P Truck; manual 1999 dodaje platformy C/K 800 (3500 HD) i P32/42', `${TG98}, s. 118 (PDF 148); ${SM99_3}, s. 7-242`),
        r('Obudowa i masa', 'jednoczęściowa obudowa aluminiowa z osobnym przedłużeniem, wersje RWD i 4×4; masa sucha 107 kg, mokra 118 kg', `${TG98}, s. 118 (PDF 148)`),
        r('Długości (nominalne)', 'do tyłu obudowy 660,7 mm; do tyłu przedłużenia 800,2 mm (base) / 824,2 mm (heavy duty); do tyłu wałka wyjściowego 817,3 / 811,3 / 736,8 (4×4) / 838,8 mm (long HD); występ konwertera 22,7 mm', `${TG98}, s. 118 (PDF 148)`),
        r('Momenty graniczne', 'maks. moment silnika 597 N·m (440 lb·ft), maks. moment skrzyni 1200 N·m (885 lb·ft), maks. prędkość zmiany biegów 6000 obr/min dla 1-2, 2-3 i 3-4', `${TG98}, s. 118 (PDF 148)`),
        r('GVW / holowanie — rozbieżność źródeł', 'TG98: GVW 7484 kg (16 500 lb, niektóre modele); manual 1999: GVW 7258 kg (16 000 lb) i maks. przyczepa 9525 kg (21 000 lb). TG98 drukuje przy GCW parę „9072 kg (21 000 lb)” — błąd przeliczenia w źródle (9072 kg = 20 000 lb)', `${TG98}, s. 118 (PDF 148); ${SM99_3}, s. 7-242`),
        r('Konwerter', 'średnica turbiny 310 mm, rozstaw śrub 292,1 mm, 6 występów; przełożenie momentu przy stall 2,1–2,6', `${TG98}, s. 118 (PDF 148)`),
        r('Przełożenia', '1: 2,482; 2: 1,482; 3: 1,000; 4: 0,750; wsteczny 2,077 (tabele robocze GM zaokrąglają do 2,48 / 1,48 / 1,00 / 0,75 / R 2,08)', `${TG98}, s. 118 (PDF 148) oraz s. 11 (PDF 15); ${SM99_3}, s. 7-242–7-243`),
      ],
    },
    {
      id: 'budowa-4l80e',
      title: 'Budowa 4L80-E: konwerter, zestawy planetarne, elementy wykonawcze',
      bullets: [
        b('Konwerter czteroelementowy: pompa, turbina, płyta dociskowa sprzęgła TCC sprzężona wielowypustem z turbiną oraz stator ze sprzęgłem rolkowym. TCC daje mechaniczne połączenie silnik–skrzynia, ale poślizg nie znika całkowicie.', `${TG98}, s. 9 (PDF 11) oraz s. 12 (PDF 16)`),
        b('Stator przy niskiej prędkości jest trzymany przez sprzęgło rolkowe i mnoży moment; przy prędkości sprzężenia obraca się swobodnie. Rolki ślizgające się w obie strony = słabe przyspieszenie z dołu; zablokowane w obie strony = słabe przyspieszenie przy wysokiej prędkości i przegrzany płyn.', `${TG98}, s. 12–13 (PDF 16–17)`),
        b('Trzy zestawy planetarne (overdrive, reaction, output) dają 4 biegi do przodu i wsteczny. Na 1. jarzmo reaction trzyma niskie sprzęgło rolkowe (2,48:1), na 2. koło słoneczne trzyma sprzęgło intermediate (1,48:1), 3. to 1:1, na 4. sprzęgło 4th trzyma koło słoneczne zestawu overdrive (0,75:1), wsteczny trzyma taśma low & reverse (ok. 2,08:1).', `${TG98}, s. 26 (PDF 30)`),
        b('Elementy wykonawcze: pięć sprzęgieł wielotarczowych (4th, overrun, forward, direct, intermediate), dwie taśmy (manual 2-1 i low & reverse) oraz trzy elementy jednokierunkowe (overdrive roller, intermediate sprag, low roller).', `${TG98}, s. 9 i 11 (PDF 11 i 15); ${SM99_3}, s. 7-242`),
        b('Overrun clutch pracuje tylko w zakresach ręcznych (manual 3/2/1) i daje hamowanie silnikiem; 4th clutch tylko na 4. biegu; forward to podstawowe sprzęgło napędowe biegów do przodu.', `${TG98}, Apply Components (PDF 19–23)`),
      ],
    },
    {
      id: 'hydraulika-4l80e',
      title: 'Hydraulika 4L80-E',
      bullets: [
        b('Pompa olejowa zębata o stałej wydajności, napędzana mechanicznie przez piastę konwertera, utrzymuje ciśnienia robocze serw i tłoków sprzęgieł.', `${TG98}, s. 9 (PDF 11); Hydraulic Control Components (PDF 33)`),
        b('Płyta sterująca zawiera zawory zmiany 1-2, 2-3, 3-4, zawór ręczny połączony mechanicznie z dźwignią, regulator ciśnienia, zawory TCC i akumulatorów. Akumulatory spowalniają narastanie ciśnienia — zablokowany tłok akumulatora daje szarpane zmiany.', `${TG98}, PDF 34–39`),
        b('Zawory kulkowe sterują m.in. obwodami overrun, 3rd, reverse i 4th; przykładowo brak wstecznego może dać zawór kulkowy obwodu reverse, a szarpana zmiana — zablokowany lub brakujący zawór kulkowy.', `${TG98}, PDF 40–41`),
        b('Zablokowany regulator ciśnienia: za wysokie lub za niskie ciśnienie liniowe, ślizgające się sprzęgła/taśmy albo szarpane włączanie, przegrzewanie i słaby przepływ przez chłodnicę.', `${TG98}, PDF 34–35`),
        b('Przewodnik techniczny wyjaśnia zasady działania i sam zastrzega, że nie zastępuje manualu serwisowego konkretnego pojazdu; nie zawiera momentów ani numerów katalogowych części.', `${TG98}, Preface (PDF 2)`),
      ],
    },
    {
      id: 'sterowanie-4l80e',
      title: 'Sterowanie elektroniczne i solenoidy 4L80-E',
      rows: [
        r('Kodowanie biegów (1-2 SS / 2-3 SS)', '1 = ON/OFF, 2 = OFF/OFF, 3 = OFF/ON, 4 = ON/ON, R = ON/OFF — inne niż w 4L60-E, nie przenosić tabeli', `${SM99_3}, s. 7-243; ${TG98}, s. 11 (PDF 15)`),
        r('Solenoid TCC PWM', 'normalnie zamknięty, PWM 32 Hz; przy włączaniu TCC cykl rośnie skokowo do ok. 30%, potem rampą do ok. 70%', `${TG98}, PDF 48`),
        r('Solenoid ciśnienia PC', 'PWM 292,5 Hz; wyższy cykl = większy prąd = niższe ciśnienie liniowe. Ciśnienie: 157–177 psi przy 0,02 A do 35–55 psi przy 0,98 A', `${TG98}, PDF 49; ${SM99_3}, s. 7-243`),
        r('Rezystancje cewek (20 °C)', 'elektrozawory zmiany 20–40 Ω, PC 3,5–8 Ω, TCC 10–15 Ω', `${SM99_3}, s. 7-243`),
        r('Adaptacja zmian', 'PCM porównuje prędkości ISS i OSS podczas zmiany i koryguje ciśnienie przez PC; adaptacje trzeba zresetować po remoncie lub wymianie skrzyni', `${TG98}, PDF 49`),
        r('Tryb awaryjny (failsafe)', 'całkowita utrata sterowania = oba solenoidy zmiany wyłączone, skrzynia jedzie na 2. biegu w zakresach do przodu, PC wyłączony = maksymalne ciśnienie liniowe, TCC nie włącza się', `${TG98}, s. 39 (PDF 43)`),
        r('Nadpisanie hydrauliczne', 'w manual 3 hydraulika nie dopuszcza 4. biegu, w manual 2 nie dopuszcza 3. i 4. — niezależnie od solenoidów; manual 1 jest w pełni elektroniczny', `${TG98}, s. 39 (PDF 43)`),
      ],
    },
    {
      id: 'czujniki-4l80e',
      title: 'Czujniki i przełączniki 4L80-E',
      rows: [
        r('ISS / OSS', 'czujniki reluktancyjne prędkości wejściowej (turbiny) i wyjściowej; rezystancja 893–1127 Ω przy 20 °C wg TG98 (manual 1999 podaje dla czujników ISS/OSS 1042–2088 Ω — rozbieżność źródeł). Dwa czujniki odróżniają 4L80-E od 4L60-E elektrycznie', `${TG98}, s. 41 (PDF 45); ${SM99_3}, s. 7-243–7-244`),
        r('TFP (przełącznik pozycji zaworu ręcznego)', '5 przełączników ciśnieniowych na płycie sterującej; uszkodzenie = DTC P1810, maks. ciśnienie liniowe, wzorzec zmian D4, zamrożone adaptacje', `${TG98}, s. 40 (PDF 44)`),
        r('TFT (temperatura płynu)', 'termistor NTC; PCM blokuje TCC do ok. 20 °C płynu, powyżej ok. 122 °C włącza TCC na 2/3/4, powyżej ok. 150 °C nie pozwala włączyć TCC, powyżej ok. 154 °C ustawia kod i przyjmuje stałe 140 °C. Np. 20 °C = 3164–3867 Ω, 100 °C = 159–195 Ω', `${TG98}, s. 42 (PDF 46); ${SM99_3}, s. 7-229`),
        r('Progi TCC — rozbieżność w TG98', 'sekcja elektryczna: blokada TCC poniżej ok. 54 °C płynu chłodzącego; sekcja konwertera: min. 8 °C płynu skrzyni i 50 °C płynu chłodzącego. Dwie pary progów w tym samym przewodniku — weryfikować w manualu rocznika', `${TG98}, PDF 50 oraz s. 14 (PDF 18)`),
      ],
    },
    {
      id: 'diagnostyka-4l80e',
      title: 'Diagnostyka 4L80-E: objaw → element, kody DTC',
      rows: [
        r('Brak 4. biegu', 'sprzęgło 4th (zatkany kanał, tarcze, sprężyny, uszczelnienia tłoka) — brak/ślizganie na 4.', `${TG98}, s. 74 (PDF 78); PDF 19–20`),
        r('Brak jazdy do przodu', 'forward clutch albo overdrive roller clutch (brak też wstecznego i jazdy w OD) albo low roller (manual 1 działa)', `${TG98}, s. 74 (PDF 78)`),
        r('Brak wstecznego, 3. i 4. biegu', 'direct clutch; sam brak wstecznego może dać też serwo/taśma low & reverse (np. wyrollowana uszczelka tłoka serwa)', `${TG98}, s. 74 (PDF 78); PDF 24 i 29`),
        r('Brak 2. biegu', 'intermediate sprag; brak 2., 3. i 4. = intermediate clutch', `${TG98}, s. 74 (PDF 78); PDF 26–27`),
        r('Brak hamowania silnikiem', 'overrun clutch (wszystkie zakresy ręczne), manual 2-1 band (manual 2) albo low & reverse band (manual 1)', `${TG98}, s. 74 (PDF 78)`),
        r('Kody elektryczne solenoidów', 'P0753 (1-2 SS) i P0758 (2-3 SS): maks. ciśnienie, adaptacje wyłączone, MIL; P0748 (PC): PC wyłączony = maks. ciśnienie; P1860: obwód TCC PWM', `${TG98}, s. 74 (PDF 78) oraz PDF 49; ${SM99_3}, spis DTC s. 7-3`),
        r('Inne typowe kody', 'P0218 przegrzanie płynu, P0716/P0717 czujnik ISS, P0730 błędne przełożenie, P0741/P0742 TCC zablokowane wyłączone/włączone, P0751/P0756 solenoidy zmiany, P1810 TFP, P1870 poślizg podzespołu; dla diesla L65 lista kodów jest osobna', `${SM99_3}, s. 7-238–7-241`),
        r('Kolejność diagnostyki', 'test funkcjonalny: najpierw wykluczyć słabą pracę silnika, potem oględziny (miska, linka, mocowania, chłodnica, wycieki), poziom płynu i jazdę próbną', `${SM99_3}, s. 7-245`),
      ],
    },
    {
      id: 'plyn-momenty-4l80e',
      title: 'Płyn, momenty i rozpoznanie zewnętrzne 4L80-E',
      rows: [
        r('Płyn i pojemność', 'DEXRON-III (specyfikacja z epoki); po zdjęciu miski 7,3 l (7,7 qt), na sucho/po remoncie 12,8 l (13,5 qt)', `${TG98}, s. 118 (PDF 148); ${SM99_3}, s. 7-242; ${SM99_1}, s. 0-43–0-44`),
        r('Momenty on-vehicle (serwis na aucie)', 'miska 11 N·m, korek spustowy 18 N·m, płyta sterująca 11 N·m, solenoid TCC 11 N·m, czujnik prędkości 11 N·m, przełącznik TFP 11 N·m, pokrywa serwa 24 N·m; konwerter–koło zamachowe 60 N·m, skrzynia–silnik 50 N·m, pokrywa konwertera 33 N·m, wspornik 47 N·m, dźwignia i przełącznik P/N po 28 N·m', `${SM99_3}, s. 7-230`),
        r('Momenty overhaul — nie mieszać tabel', 'miska 24 N·m, korek 34 N·m, konwerter 44 N·m, skrzynia–silnik 44 N·m, pompa–obudowa 24 N·m, przedłużenie–obudowa 34 N·m. Rozbieżność z tabelą on-vehicle jest w samym manualu', `${SM99_3}, s. 7-229–7-230`),
        r('Rozpoznanie zewnętrzne', 'aluminiowa obudowa z osobnym przedłużeniem, korek spustowy miski standardowo, tabliczka znamionowa, dwa złącza przewodów chłodnicy, czujniki ISS i OSS w obudowie, wielopinowe złącze elektryczne; brak linki TV i modulatora podciśnienia', `${TG98}, s. 118 (PDF 148); ${SM99_3}, s. 7-242`),
        r('Miska (dane warsztatowe)', 'prawie prostokątna z obciętymi narożnikami, 17 śrub — najszybszy test wobec 700R4/4L60-E (16 śrub) i TH400 (13 śrub) — źródło wtórne, potwierdzić na egzemplarzu', WTORNE),
        r('Numery części', 'TG98 podaje tylko numery pozycji na rysunkach (callouty), ani jednego numeru katalogowego GM; numery na karcie pochodzą z katalogów części 1988–1993 (RPO MT1, lata 1991–1993)', `${TG98}, s. 105–117 (PDF 135–147); ${PC88}; ${PC92}`),
      ],
    },
  ],
  sm465: [
    {
      id: 'rozpoznanie-sm465',
      title: 'Rozpoznanie SM465 (opisowo)',
      rows: [
        r('Identyfikacja katalogowa', 'RPO M20 = 4-biegowa manualna Muncie (kod produkcyjny CH465); nazwy „SM465” w katalogach 1988–1993 nie ma. W katalogu 1992–1993 nie ma już sekcji skrzyni M20', `${IC88}, indeks; ${PC88}, PDF 328; ${PC92}, PDF 60 i 81`),
        r('Budowa', 'manual 4-biegowy „granny” (bardzo krótki 1. bieg), dźwignia w pokrywie górnej (top-loader), obudowa i pokrywa żeliwne (w ostatnich latach pokrywa aluminiowa), pokrywa na 8 śrub, obudowa ok. 12 cali, silnie żebrowana, dwa porty PTO po obu stronach — źródło wtórne', WTORNE),
        r('Przełożenia', '6,55 / 3,58 / 1,57 / 1,00, wsteczny 6,09 — źródło wtórne (wcześniej karta podawała 3. bieg 1,70; poprawiono wg literatury warsztatowej, do weryfikacji w manualu rocznika)', WTORNE),
        r('Odróżnienie od NV4500 i SM420', 'SM465 to 4 biegi, krótsza i niższa obudowa, brak aluminiowej wieżyczki NV4500; od starszej SM420 większa (12" vs 10,7") i ma dwa porty PTO zamiast jednego — źródło wtórne', WTORNE),
        r('Części z katalogu', 'zestawy uszczelek/remontowe, uszczelniacze wału wejściowego i tylne, czujnik prędkości 23046310 (1988–1991 C1,2,3 M20) — pełna lista w sekcji części. Katalog nie podaje osobno korków oleju dla M20', `${PC88}, s. PDF 340–344`),
      ],
    },
  ],
  'hm290-5lm60': [
    {
      id: 'rozpoznanie-hm290',
      title: 'Rozpoznanie HM290 / 5LM60 (opisowo)',
      rows: [
        r('Identyfikacja katalogowa', 'RPO MG5 = 5-biegowa manualna „formerly Getrag”; ilustracje katalogu oznaczone HM290, nazwy „5LM60” w katalogach nie ma. Definicja katalogowa: Getrag 84 mm, 1. bieg 4,00', `${PC88}, PDF 334; ${IC88}, PDF 241, 302, 334, 337`),
        r('Budowa', 'lekki manual 5-biegowy, obudowa aluminiowa z integralną obudową sprzęgła (dzwon odlewany razem z korpusem), charakterystyczne żebrowanie korpusu za dzwonem — źródło wtórne', WTORNE),
        r('Nazewnictwo', 'MG-290 (1987) → HM-290 (1988) → 5LM60 (1989) → NVG 5LM60 (1991) → NV3500 (1993) — źródło wtórne', WTORNE),
        r('HM290 vs NV3500', 'z zewnątrz praktycznie nie do odróżnienia; różnice wewnętrzne (m.in. wodziki zmiany biegów, łożyska wałka wejściowego). Pewna identyfikacja po tabliczce producenta albo po rozebraniu — źródło wtórne. Ten sam kod MG5 oznacza w katalogach 1988–1991 Getraga HM290, a w manualu 1996 NV3500 RWD — zawsze podawać rocznik przy RPO', `${WTORNE}; ${SM96}, sekcja 7B (PDF 1355)`),
        r('Odróżnienie od NV4500', 'HM290/NV3500 jest aluminiowa z integralnym dzwonem; NV4500 ma żeliwny korpus, aluminiową wieżyczkę, osobną obudowę sprzęgła i porty PTO', `${SM99_3}, s. 7-23; ${SM96}, sekcja 7B (PDF 1355)`),
      ],
    },
  ],
  nv3500: [
    {
      id: 'brak-1999-nv3500',
      title: 'NV3500: brak sekcji w manualu 1999, RPO MG5/M50',
      bullets: [
        b('W manualu 1999 nie ma sekcji NV3500 (z manuali jest tylko NV4500) ani kodów MG5/M50 w tabeli identyfikacji; jedyny ślad to wiersz pojemności 2,0 l w tabeli ogólnej. Dane NV3500 cytować z manuali 1996/1997.', `${SM99_3}, spis treści (PDF 5); ${SM99_1}, s. 0-7–0-9 oraz s. 0-43`),
        b('Dwa kody RPO: MG5 dla RWD i M50 dla 4WD. Karta wcześniej rozpoznawała NV3500 tylko po MG5 — brakowało M50.', `${SM96}, s. 7B-1 (PDF 1355); ${SM97}, s. 7B-1 (PDF 1562)`),
        b('Gdy tabliczka na skrzyni jest nieczytelna, skrzynię ustala się z naklejki RPO.', `${SM97}, sekcja 0A (PDF 24)`),
      ],
    },
    {
      id: 'budowa-nv3500',
      title: 'Budowa, parowanie i rozpoznanie NV3500 (1996/1997)',
      rows: [
        r('Budowa', '5-biegowa, wszystkie biegi do przodu synchronizowane, koła w stałym zazębieniu, dwuczęściowa aluminiowa obudowa z dzwonem, dźwignia na wieżyczce. Aluminium odróżnia ją od żeliwnej NV4500', `${SM96}, s. 7B-1 (PDF 1355); ${SM97}, s. 7B-1 (PDF 1562)`),
        r('Parowanie', 'bazowa skrzynia manualna pickupów 1500 z L35, opcyjnie z L30/L31/L56 w wersjach 1500 i lżejszych 2500 wg tabeli 1997; w C/K 1999 już nie występuje', `${SM97}, sekcja 0A (PDF 28–29); ${SM99_1}, s. 0-8–0-9`),
        r('Przełożenia', 'manuale serwisowe przełożeń NV3500 nie podają (remont w osobnym Unit Repair Manual) — wartości na karcie wymagają innego źródła niż manuale serwisowe', `${SM99_1}, przedmowa (PDF 3)`),
      ],
    },
    {
      id: 'plyn-nv3500',
      title: 'Płyn, pojemność i momenty NV3500',
      rows: [
        r('Płyn', 'Synchromesh Transmission Fluid. Numery w kolejnych numeracjach: P/N 9985648 (sekcja skrzyni 1996), GM 12345349 dla RPO MG5 (sekcja płynów 1996/1997), późniejszy 12377916 (karta/forum) — ten sam płyn, uporządkować numerację przy zakupie', `${SM96}, s. 7B-12 (PDF 1366) oraz sekcja 0B (PDF 58); ${SM97}, sekcja 0B (PDF 73)`),
        r('Pojemność', '2,0 l w manualach serwisowych 1996, 1997 i 1999 (2,2 qt w 1996/1997, 2,1 qt w 1999) oraz 1,98 l (2,0 qt) w Unit Repair Manual 1995 — obie wartości z kontekstem; decyduje poziom do dolnej krawędzi korka wlewowego', `${SM96}, sekcja 0B (PDF 60); ${SM97}, s. 0B-28; ${SM99_1}, s. 0-43; GM Unit Repair Manual 1995, s. 7B7-21`),
        r('Momenty', 'korek wlewowy i spustowy po 60 N·m; skrzynia do silnika (szpilki) 47 N·m; czujnik prędkości 22 N·m; wyłącznik świateł cofania 28 N·m; obudowa dźwigni 10 N·m', `${SM96}, s. 7B-12 (PDF 1366)`),
        r('Diagnostyka', 'najpierw sprzęgło i linki, potem poziom/jakość oleju, synchronizatory i widełki. Test wybiegu sprzęgła: jałowy bieg, wysprzęglić, odczekać 9 s, włączyć wsteczny — zgrzyt oznacza problem ze sprzęgłem, nie skrzynią', `${SM96}, s. 7B-2 (PDF 1356)`),
      ],
    },
    {
      id: 'czesci-nv3500-brak',
      title: 'Części NV3500: jawny brak numerów z katalogów 1988–1993',
      bullets: [
        b('Nazwy „NV3500” w katalogach części/ilustracji 1988–1993 nie ma, a kod MG5 obejmuje wcześniej HM290/Getrag. Katalog nie rozróżnia HM290 od późniejszej skrzyni o tym samym RPO MG5 — widać jedynie zmiany numerów konstrukcyjnych na 1993. Dlatego z tych katalogów nie da się jednoznacznie przypisać numerów do NV3500 i karta ich nie zgaduje; pozycje MG5 z lat 1992–1993 są przy karcie HM290 z zaznaczeniem lat.', `${PC88}; ${PC92}; ${IC88}; ${IC92} (ekstrakcja części 2026-12-18)`),
      ],
    },
  ],
  nv4500: [
    {
      id: 'warianty-nv4500',
      title: 'Warianty NV4500 MT8 / MW3 i przełożenia — źródło wtórne',
      intro: `Manuale serwisowe GM 1996–1999 przełożeń NV4500 nie podają (ani wstecznego, ani biegów do przodu) i odsyłają po remont do osobnego Unit Repair Manual (${SM99_1}, przedmowa, PDF 3). Jedyny element potwierdzony dokumentem GM z zestawu to 1. bieg 6,34 dla MT8 (${IC88}, PDF 241 i 337). Pozostałe przełożenia poniżej są ze źródeł wtórnych — do weryfikacji przed traktowaniem jako dane fabryczne.`,
      rows: [
        r('Wczesny MT8 (ok. 1992–1994)', '1: 6,34; 2: 3,44; 3: 1,71; 4: 1,00; 5: 0,73; wsteczny 6,34 — źródło wtórne (1. bieg 6,34 potwierdzony katalogiem ilustracji GM)', `${WTORNE}; ${IC88}, PDF 241`),
        r('Późny MW3 (od ok. 1995)', '1: 5,61; 2: 3,04; 3: 1,67; 4: 1,00; 5: 0,73; wsteczny 5,61, później 5,04 — źródło wtórne', WTORNE),
        r('Rok zmiany wstecznego 5,61 → 5,04', 'źródła wtórne rozjeżdżają się: 1997 albo rocznik 1998; bezpieczna formuła „ok. 1997/1998”', WTORNE),
        r('5. bieg i synchronizacja wstecznego', '5. bieg 0,73 dla GM wg większości źródeł (część tabel 0,74/0,75, zwłaszcza Dodge/diesel); synchronizacja wstecznego podawana sprzecznie (1995 / po 1996 / od 1999) — manuale GM z zestawu tego nie rozstrzygają', WTORNE),
        r('Kody RPO', 'MT8 w katalogach 1988–1993 („5-biegowy manual New Process, 109 mm, 6.34”); w manualach 1996–1999 wyłącznie MW3. Zmiana MT8 → MW3 nastąpiła po 1993 r. — dokładny rocznik graniczny wymaga źródła', `${IC88}, PDF 241 i 337; ${IC92}, PDF 10; ${SM99_1}, s. 0-17`),
      ],
    },
    {
      id: 'budowa-nv4500',
      title: 'Budowa i parowanie NV4500 (manual 1999)',
      rows: [
        r('Identyfikacja', 'New Venture Gear NV4500, 109 mm (rozstaw wałka wejściowego i pośredniego), 5-biegowa, wersje RWD i 4WD, RPO MW3', `${SM99_3}, s. 7-7 oraz s. 7-23`),
        r('Budowa', 'obudowa żeliwna, synchronizowane wszystkie biegi do przodu, koła śrubowe w stałym zazębieniu, blokada przed przypadkowym włączeniem biegu niskiego („L”), dwustożkowe synchronizatory biegu niskiego i drugiego, wielopierścieniowe synchronizatory pozostałych', `${SM99_3}, s. 7-23`),
        r('Parowanie 1999', 'bazowa skrzynia 2500/3500 z L31, L65 i L29, opcyjnie 4L80-E', `${SM99_1}, s. 0-8–0-9`),
        r('Sprzęgło', 'układ hydrauliczny samoregulujący, wysprzęglik koncentryczny wewnątrz dzwonu, szybkozłącze przewodu; płyn GM 12345347 lub DOT-3 (sekcja sprzęgła: Delco Supreme 11 GM 1052535 lub DOT-3). Nie stosować olejów mineralnych/parafinowych', `${SM96}, sekcja 7C (PDF 1368); ${SM99_1}, s. 0-44; ${SM99_3}, s. 7-550`),
      ],
    },
    {
      id: 'plyn-nv4500',
      title: 'Płyn NV4500 — korekta specyfikacji',
      rows: [
        r('Specyfikacja GM 1999', 'GM 12346190 lub odpowiednik SAE 75W-90 GL-4 dla RPO MW3. Wcześniejszy zapis karty „75W-85 GL-4” poprawiono: lepkość odpowiednika wg GM 1999 to 75W-90', `${SM99_1}, s. 0-44`),
        r('Nazwa handlowa i pojemność', 'sekcja skrzyni nazywa płyn wprost Castrol Syntorq LT; pojemność 3,78 l (4 qt), poziom do dolnej krawędzi korka wlewowego, korki na uszczelniacz GM 12346004', `${SM99_3}, s. 7-7 oraz s. 7-9`),
        r('Wymiana płynu wg GM', 'harmonogram 1999 nie przewiduje wymiany płynu skrzyni manualnej — to stanowisko GM z epoki, decyzję o wymianie podejmować świadomie poza manualem', `${SM99_1}, sekcja 0 (PDF 65)`),
      ],
    },
    {
      id: 'momenty-diagnostyka-nv4500',
      title: 'Momenty i diagnostyka NV4500 (manual 1999)',
      rows: [
        r('Korki', 'wlewowy i spustowy po 37 N·m w 1999; w 1996 korek wlewowy 41 N·m, spustowy jako dolna pokrywa PTO 37 N·m — różnica rocznikowa', `${SM99_3}, s. 7-7; ${SM96}, s. 7B-12 (PDF 1366)`),
        r('Mocowania', 'skrzynia do silnika 50 N·m; obudowa przedłużająca do obudowy 54 N·m; wspornik podpory 100 N·m; nakrętka wałka głównego/jarzma 441 N·m', `${SM99_3}, s. 7-7`),
        r('Osprzęt', 'obudowa dźwigni 10 N·m, nakrętka dźwigni 47 N·m, czujnik prędkości 20 N·m (1996: 22 N·m), wyłącznik świateł cofania 28 N·m, pokrywa sprzęgła 14 N·m', `${SM99_3}, s. 7-7; ${SM96}, s. 7B-12 (PDF 1366)`),
        r('Sprzęgło', 'docisk do koła zamachowego 41 N·m; pokrywa obudowy sprzęgła 12 N·m', `${SM99_3}, s. 7-550`),
        r('Diagnostyka', 'jeśli przy wciśniętym sprzęgle nie da się włączyć wszystkich biegów: najpierw układ sprzęgła, potem poziom oleju, uszczelniacz tylny i wycieki, dopiero potem remont/wymiana skrzyni. Test wybiegu sprzęgła 9 s i wsteczny jak przy NV3500', `${SM99_3}, s. 7-7 oraz s. 7-550`),
        r('Części z katalogów', 'pozycje RPO MT8 z lat 1991–1993 (skrzynie kompletne, uszczelniacze wejścia/tyłu, odpowietrznik, koło reluktora) — pełna lista w sekcji części. Katalog nie listuje korków oleju ani zestawu remontowego MT8 w tych rocznikach', `${PC88}, s. PDF 348–353; ${PC92}, s. PDF 274–279`),
      ],
    },
  ],
};

export function engineManualTopics(slug: string): ManualTopic[] {
  return ENGINE_MANUAL_TOPICS[slug] ?? [];
}

export function gearboxManualTopics(slug: string): ManualTopic[] {
  return GEARBOX_MANUAL_TOPICS[slug] ?? [];
}
