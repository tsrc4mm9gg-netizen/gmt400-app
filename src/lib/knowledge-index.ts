import { OBD_CODES } from './obd-codes';
import { GUIDE_ENTRIES } from './guide-entries.mjs';
import { prepareQuery, scoreDocument } from './search-aliases.mjs';
import { fuzzyFallback } from './search-fuzzy.mjs';
import type { Applicability } from './vehicle-compatibility';
import { DECISION_GUIDES } from './guide-index';
import { EXTRA_SEARCH_PAGES } from './search-corpus';

export type KnowledgeEntry = {
  id?: string;
  Nazwa: string;
  Typ: string;
  Model?: string;
  Opis?: string;
  Objawy?: string;
  Rozwiązanie?: string;
  Lata?: string;
  Slowa?: string;
  href?: string;
  applicability?: Applicability;
};

export type IndexedKnowledge = KnowledgeEntry & {
  searchId: string;
  searchTitle: string;
  searchBody: string;
  searchKeywords: string[];
};

const normalizeSearch = (value: unknown) => String(value ?? '')
  .normalize('NFD')
  .replace(/[\u0300-\u036f]/g, '')
  .replace(/ł/gi, 'l')
  .toLowerCase()
  .replace(/\s+/g, ' ')
  .trim();

const tokenizeSearch = (query: string) => [...new Set(
  normalizeSearch(query).split(/[^a-z0-9]+/).filter(Boolean)
)];

export function toSearchDocument(entry: KnowledgeEntry): IndexedKnowledge {
  const searchId = entry.href || entry.id || '';
  const searchTitle = entry.Nazwa;
  const searchKeywords = [entry.Typ, entry.Model, entry.Lata].filter((value): value is string => Boolean(value));
  const searchBody = [entry.Nazwa, entry.Typ, entry.Model, entry.Lata, entry.Opis, entry.Objawy, entry.Rozwiązanie, entry.Slowa]
    .filter(Boolean)
    .join(' ');
  return { ...entry, searchId, searchTitle, searchBody, searchKeywords };
}

export function buildKnowledgeIndex(entries: readonly KnowledgeEntry[]): IndexedKnowledge[] {
  const seen = new Set<string>();
  const documents: IndexedKnowledge[] = [];
  for (const entry of entries) {
    const key = entry.href || entry.id;
    if (!key || seen.has(key)) continue;
    seen.add(key);
    documents.push(toSearchDocument(entry));
  }
  return documents;
}

export function searchKnowledge(index: readonly IndexedKnowledge[], query: string): KnowledgeEntry[] {
  const prepared = prepareQuery(query);
  if (prepared.normalized.length < 2 || !prepared.tokens.length) return [];
  const seen = new Set<string>();
  const results = index.map((document, originalIndex) => {
    const body = [document.searchTitle, document.searchBody, ...document.searchKeywords].join(' ');
    const score = scoreDocument(prepared, { title: document.searchTitle, body, id: document.searchId });
    return { document, score, originalIndex };
  })
    .filter(({ document, score }) => {
      if (!score || seen.has(document.searchId)) return false;
      seen.add(document.searchId);
      return true;
    })
    .sort((a, b) => b.score - a.score || a.originalIndex - b.originalIndex)
    .map(({ document }) => document);
  if (results.length) return results;
  // Literówka w jednowyrazowym zapytaniu („p1354”, „hamulze”) — Fuse.js.
  return fuzzyFallback(index, query, (document) => ({
    title: document.searchTitle,
    body: document.searchBody,
  }));
}

export function getObdEntries(): KnowledgeEntry[] {
  return OBD_CODES.map(item => ({
    id: `obd:${item.code}`,
    Nazwa: `${item.code} — ${item.title}`,
    Typ: 'Kod błędu',
    Model: 'Zakres zastosowania wymaga sprawdzenia',
    Opis: item.description,
    Objawy: item.commonCauses.join('\n'),
    Rozwiązanie: item.diagnosticSteps.join('\n'),
    href: `/kody-obd/${item.code.toLowerCase()}`,
  }));
}

export function getGuideEntries(): KnowledgeEntry[] {
  return GUIDE_ENTRIES.map(entry => ({ ...entry }));
}

/** Przewodniki-drzewka decyzyjne budowane w kodzie (wzorzec: Zapłon). */
export function getGuideTreeEntries(): KnowledgeEntry[] {
  const entries: KnowledgeEntry[] = [
    {
      id: 'przewodnik:skrzynia-4l60e',
      Nazwa: 'Skrzynia 4L60-E GMT400 — przewodnik krok po kroku',
      Typ: 'Przewodnik',
      Model: '4L60-E (RPO M30), silniki L35/L30/L31, 1993–2000',
      Opis: 'Drzewko decyzyjne skrzyni 4L60-E: ślizganie, P1870 i poślizg TCC, solenoidy A/B/PC/TCC, płyn DEXRON-III i filtr, brak biegów i tryb awaryjny, ciśnienie liniowe, różnice 4L80-E.',
      Objawy: 'skrzynia ślizga, P1870, brak blokady konwertera, tylko trzeci bieg, twarde zmiany, wyciek ATF, przegrzanie skrzyni',
      Rozwiązanie: 'filtr TF289, uszczelka miski TOS18663, solenoid A/B 24230298, czujnik 24203876, DEXRON-III 4,7 l z miski',
      Lata: '1993–2000',
      Slowa: 'skrzynia 4L60-E 4L60E P1870 TCC solenoid płyn ATF filtr ciśnienie liniowe tryb awaryjny 4L80-E',
      href: '/poradniki/skrzynia-4l60e',
    },
    {
      id: 'przewodnik:skrzynia-4l80e',
      Nazwa: 'Skrzynia 4L80-E GMT400 — przewodnik krok po kroku',
      Typ: 'Przewodnik',
      Model: '4L80-E (RPO MT1), 2500/3500, silniki L31/L56/L65/L29',
      Opis: 'Drzewko decyzyjne skrzyni 4L80-E: identyfikacja kontra 4L60-E, DEXRON-III i filtr, tylko 2. bieg w trybie awaryjnym, solenoidy, TCC, kody P07xx/P18xx.',
      Objawy: 'skrzynia ślizga, tylko drugi bieg, twarde zmiany, brak wstecznego, brak czwartego biegu, szarpanie TCC, przegrzanie',
      Rozwiązanie: 'DEXRON-III 7,3 l z miski, filtr 4L80-E, solenoidy A/B, czujnik prędkości 24203876',
      Lata: '1991–2000',
      Slowa: 'skrzynia 4L80-E 4L80E MT1 automat diesel 7.4 TCC solenoid ATF ciśnienie liniowe',
      href: '/poradniki/skrzynia-4l80e',
    },
    {
      id: 'przewodnik:generacje-elektryki',
      Nazwa: 'Generacje elektryki GMT400 1988–2000 — przewodnik krok po kroku',
      Typ: 'Przewodnik',
      Model: 'GMT400 1988–1994, 1995, 1996–2000',
      Opis: 'Porównanie trzech epok: ALDL 12-pin, przejściowy 1995 z danymi na pinie 9, OBD-II J1850 VPW, deska 1995, TBI kontra Vortec, poduszki, Passlock, pułapki zamienności.',
      Objawy: 'skaner nie łączy się w 1995, część z innego rocznika nie pasuje, deska nie pasuje, wiązka inna',
      Rozwiązanie: 'kupuj po VIN, RPO i numerze OE; przy 1995 porównaj złącza fizycznie',
      Lata: '1988–2000',
      Slowa: 'generacje elektryki rocznik 1995 przejściowy ALDL OBD2 deska TBI Vortec zamienność części',
      href: '/poradniki/generacje-elektryki',
    },
    {
      id: 'przewodnik:korozja-ramy-przewodow',
      Nazwa: 'Korozja GMT400 — rama, kabina i przewody',
      Typ: 'Przewodnik',
      Model: 'GMT400 1988–2000, praktyka warsztatowa',
      Opis: 'Mapa miejsc korozji: rama nad mostem, wieszaki resorów, mocowania kabiny, gniazda drążków skrętnych, progi, narożniki kabiny, core support, przewody hamulcowe i paliwowe wzdłuż lewej podłużnicy. Tabela oględzin i zasady konserwacji.',
      Objawy: 'rdza ramy, dziura w progu, narożnik kabiny, wyciek przewodu hamulcowego, zapach benzyny, baranek na podwoziu',
      Rozwiązanie: 'oględziny na kanale, czyszczenie do zdrowego metalu, wymiana wżerowych przewodów, wosk do profili po naprawie',
      Lata: '1988–2000',
      Slowa: 'korozja rdza rama progi narożniki cab corners core support przewody hamulcowe paliwowe konserwacja wosk oględziny zakup',
      href: '/poradniki/korozja-ramy-przewodow',
    },
    {
      id: 'przewodnik:lpg-tbi-vortec',
      Nazwa: 'LPG w GMT400: TBI vs Vortec',
      Typ: 'Przewodnik',
      Model: 'TBI 1988–1995, Vortec CSFI/MPFI 1996–2000, praktyka warsztatowa',
      Opis: 'Architektura zasilania a instalacja LPG: ciśnienie paliwa TBI 9–13 psi kontra CSFI 60–66 psi, ALDL kontra OBD-II, zapłon, korekty STFT/LTFT, pompa paliwa i diagnostyka najpierw na benzynie.',
      Objawy: 'szarpie na gazie, P0171, P0174, P0300, uboga mieszanka, misfire na LPG, trudny rozruch po jeździe na gazie',
      Rozwiązanie: 'sprawny zapłon i benzyna jako baza, kontrola korekt STFT/LTFT, nie jeździć na rezerwie, diagnoza po odcięciu gazu',
      Lata: '1988–2000',
      Slowa: 'lpg gaz instalacja gazowa tbi vortec csfi mpfi stft ltft p0171 p0174 p0300 zapłon pompa paliwa',
      href: '/poradniki/lpg-tbi-vortec',
    },
    {
      id: 'przewodnik:zaplon',
      Nazwa: 'Zapłon Vortec 5.7 L31 — przewodnik krok po kroku',
      Typ: 'Przewodnik',
      Model: 'Vortec 5.7 L31, 1996–2000',
      Opis: 'Drzewko decyzyjne: nie odpala, wypadanie zapłonów P0300–P0308, gaśnięcie po nagrzaniu, P1345 i cam retard. Testy iskry, kopułka, palec, cewka, ICM, czujniki CKP/CMP.',
      Objawy: 'nie odpala, szarpie, nierówna praca, gaśnie po nagrzaniu, Check Engine, misfire',
      Rozwiązanie: 'świece 41-932, przewody 9718Q, kopułka D329A, palec D465, cewka D577, ICM D1943A, CKP, CMP, cam retard 0°',
      Lata: '1996–2000',
      Slowa: 'zapłon rozdzielacz kopułka palec cewka ICM CKP CMP cam retard P0300 P1345',
      href: '/poradniki/zaplon',
    },
    {
      id: 'przewodnik:uszczelki-kolektora',
      Nazwa: 'Uszczelki kolektora dolotowego Vortec — przewodnik krok po kroku',
      Typ: 'Przewodnik',
      Model: 'Vortec 5.0 L30 / 5.7 L31, 1996–2000 (+ 7.4 L29, 4.3 L35)',
      Opis: 'Drzewko decyzyjne uszczelek kolektora: ubytek płynu, wyciek w narożnikach, płyn w oleju, misfire, przegrzewanie. Test ciśnieniowy, block test, kompresja, DEX-COOL, momenty 3→12→15 N·m w kolejności 1–8.',
      Objawy: 'ubytek płynu chłodzącego, wyciek płynu, majonez pod korkiem, płyn w oleju, przegrzewanie, biała para, misfire',
      Rozwiązanie: 'uszczelki MS98000T / OEM-style, plenum MS90269, pompa wody 252-711, termostat 131-113, DEX-COOL',
      Lata: '1996–2000',
      Slowa: 'uszczelka kolektora dolotowego intake gasket Vortec DEX-COOL wyciek płynu test ciśnieniowy block test MS98000T P0300',
      href: '/poradniki/uszczelki-kolektora',
    },
    {
      id: 'przewodnik:chlodzenie',
      Nazwa: 'Chłodzenie i przegrzewanie GMT400 — przewodnik krok po kroku',
      Typ: 'Przewodnik',
      Model: 'Vortec 5.0 L30 / 5.7 L31 / 7.4 L29, 1996–2000',
      Opis: 'Drzewko decyzyjne chłodzenia: przegrzewanie w korku i na autostradzie, brak ogrzewania, ubytek płynu, P0128. Test ciśnieniowy, termostat 87–97 °C, sprzęgło wentylatora 65–90 °C, pompa, chłodnica, korek 103 kPa, odpowietrzanie, DEX-COOL.',
      Objawy: 'przegrzewanie, gotuje się, brak ogrzewania, ubytek płynu, wyciek, za zimny silnik, P0128',
      Rozwiązanie: 'termostat 131-113, pompa 252-711, korek RC-36, sprzęgło wentylatora, chłodnica, DEX-COOL 50/50',
      Lata: '1996–2000',
      Slowa: 'chłodzenie przegrzewanie termostat pompa wody sprzęgło wentylatora chłodnica korek DEX-COOL nagrzewnica odpowietrzanie P0128',
      href: '/poradniki/chlodzenie',
    },
    {
      id: 'przewodnik:paliwo-csfi',
      Nazwa: 'Paliwo CSFI Vortec — przewodnik krok po kroku',
      Typ: 'Przewodnik',
      Model: 'Vortec 4.3 L35 / 5.0 L30 / 5.7 L31, 1996–2000',
      Opis: 'Drzewko decyzyjne układu paliwowego CSFI: trudny rozruch, misfire, gaśnięcie, kody P0171/P0174 i P0300. Ciśnienie paliwa 60–66 psi, pompa, regulator, filtr, przekaźnik, zawór zwrotny, wtryski poppet i konwersja CSFI→MFI wg TSB 00-06-04-003B.',
      Objawy: 'trudny rozruch, długo kręci, szarpie, gaśnie, brak mocy, Check Engine, misfire, uboga mieszanka',
      Rozwiązanie: 'filtr GF652, przekaźnik pompy, moduł pompy MU1748, regulator 19210686, konwersja MFI 217-3029 / 217-3028',
      Lata: '1996–2000',
      Slowa: 'paliwo CSFI poppet MFI ciśnienie paliwa pompa regulator filtr przekaźnik P0171 P0174 P0300 TSB 00-06-04-003B',
      href: '/poradniki/paliwo-csfi',
    },
    {
      id: 'przewodnik:konwersja-mpfi',
      Nazwa: 'Konwersja CSFI→MPFI Vortec — przewodnik krok po kroku',
      Typ: 'Przewodnik',
      Model: 'Vortec 4.3 L35 / 5.0 L30 / 5.7 L31, 1996–2000',
      Opis: 'Drzewko decyzyjne konwersji CSFI→MPFI: objawy poppetów, kody P0300/P0171/P0174, test ciśnienia 60–66 psi i bilansu, TSB 00-06-04-003B, zestawy 217-3029/217-3028, demontaż górnego kolektora, momenty 5→10 N·m, pierwszy rozruch i problemy po montażu.',
      Objawy: 'misfire, wypadanie zapłonów, trudny rozruch, zapach benzyny, uboga mieszanka, P0300, P0171, P0174, zacinające się poppety',
      Rozwiązanie: 'konwersja MPFI ACDelco 217-3029 / 217-3028, Standard FJ504/FJ503, uszczelki 17113206, wspornik 93442096',
      Lata: '1996–2000',
      Slowa: 'konwersja CSFI MPFI MFI poppet pajak spider wtryskiwacze 217-3029 217-3028 FJ504 TSB 00-06-04-003B P0300',
      href: '/poradniki/konwersja-mpfi',
    },
    {
      id: 'przewodnik:egr',
      Nazwa: 'EGR Vortec — przewodnik krok po kroku (P0401, czyszczenie, wymiana, delete)',
      Typ: 'Przewodnik',
      Model: 'Vortec 5.0 L30 / 5.7 L31 / 7.4 L29, 1996–2000 (+ 4.3 L35, diesel 6.5, TBI)',
      Opis: 'Drzewko decyzyjne EGR: kody P0401/P0404/P0405/P1404, test zaworu liniowego skanerem, czyszczenie kanałów, wymiana 10→25 N·m, opinia o delete i konsekwencje prawne PL/UE.',
      Objawy: 'P0401, P0404, nierówny bieg jałowy, gaśnięcie, stukanie pinging, spadek mocy, Check Engine',
      Rozwiązanie: 'czyszczenie kanałów EGR, zawór liniowy ACDelco 214-1080 / Standard EGV589, uszczelka kołnierza, czujnik MAP',
      Lata: '1996–2000',
      Slowa: 'EGR recyrkulacja spalin P0401 P0404 P1404 zawór liniowy nagar kanały delete NOx Vortec',
      href: '/poradniki/egr',
    },
    {
      id: 'przewodnik:rozruch-ladowanie',
      Nazwa: 'Rozruch i ładowanie GMT400 — przewodnik krok po kroku',
      Typ: 'Przewodnik',
      Model: 'Benzyna L35/L30/L31/L29 i diesel 6.5, 1996–2000',
      Opis: 'Drzewko decyzyjne rozruchu i ładowania: nie kręci, klika i kręci wolno, akumulator pada na postoju, kontrolka ładowania. Test akumulatora 300 A, spadki napięcia 0,5 V, ładowanie 13–16 V, pobór postojowy RC/4, alternator CS130D/CS144, rozrusznik PG260.',
      Objawy: 'nie kręci, klika nie kręci, kręci wolno, akumulator pada, kontrolka ładowania, słabe masy, pobór prądu na postoju',
      Rozwiązanie: 'akumulator grupa 78 600 CCA RC 115, kable i masy, rozrusznik PG260 43 N·m, alternator CS144, pasek i napinacz',
      Lata: '1996–2000',      Slowa: 'rozruch ładowanie akumulator rozrusznik alternator masy spadki napięcia pobór prądu parasitic CS144 PG260',
      href: '/poradniki/rozruch-ladowanie',
    },
    {
      id: 'przewodnik:hamulce-abs',
      Nazwa: 'Hamulce i ABS GMT400 — przewodnik krok po kroku',
      Typ: 'Przewodnik',
      Model: 'ABS 4WAL, układy JB/JD, 1996–2000',
      Opis: 'Drzewko decyzyjne hamulców i ABS: miękki pedał, opadanie pedału, kontrolki BRAKE/ABS, odpowietrzanie z ABS bleed, kody C0221–C0288, modulator BPMV, przewody, bębny i postojowy.',
      Objawy: 'miękki pedał, duży skok pedału, pedał opada, kontrolka BRAKE, kontrolka ABS, ściąga przy hamowaniu, postojowy nie trzyma',
      Rozwiązanie: 'płyn DOT 3 12377967, pompa hamulcowa, przewody i węże, klocki i szczęki, czujnik ABS, EBCM/BPMV, serwo, linki postojowego',
      Lata: '1996–2000',      Slowa: 'hamulce ABS miękki pedał odpowietrzanie ABS bleed BPMV EBCM C0221 C0265 DOT 3 postojowy bębny',
      href: '/poradniki/hamulce-abs',
    },
    {
      id: 'przewodnik:naped-4x4',
      Nazwa: 'Napęd 4x4 NVG 246 GMT400 — przewodnik krok po kroku',
      Typ: 'Przewodnik',
      Model: 'NVG 246 NP8 Auto 4WD, 1998–2000',
      Opis: 'Drzewko decyzyjne napędu 4x4 NVG 246: brak napędu na przód, brak przełączania, SERVICE 4WD, AUTO i poślizg, kody C0300–C0387, silnik i enkoder, siłownik mostu, płyn AutoTrak II, różnice 241/243.',
      Objawy: 'brak napędu 4x4, nie przełącza 4HI 4LO, przyciski migają, SERVICE 4WD, AUTO nie działa, szarpanie napędu',
      Rozwiązanie: 'płyn 12378396 AutoTrak II, silnik i enkoder NP8, siłownik przedniego mostu, czujnik wału, przełącznik trybów, TCCM',
      Lata: '1998–2000',
      Slowa: 'napęd 4x4 NVG 246 NP246 NP8 AutoTrac AUTO enkoder TCCM C0327 C0374 AutoTrak II 12378396 skrzynka rozdzielcza pump rub przetarcie obudowy pompa oleju reduktora',
      href: '/poradniki/naped-4x4',
    },
    {
      id: 'przewodnik:naped-4x4-np241-np243',
      Nazwa: 'Napęd 4x4 NP241 i NP243 GMT400 — przewodnik krok po kroku',
      Typ: 'Przewodnik',
      Model: 'NP241 NP2 dźwignia, NP243 NP1 przyciski, przed NVG 246',
      Opis: 'Drzewko decyzyjne napędu 4x4 przed NVG 246: brak napędu na przód, siłownik termiczny przedniego mostu i upgrade na elektryczny, enkoder i TCCM NP243, kody DTC 1–4, cięgno NP241, płyn Dexron III, porównanie reduktorów 241/243/246.',
      Objawy: 'brak napędu 4x4, zimą nie zapina mostu, przyciski migają, dźwignia luźna, 4LO nie wchodzi, wiązanie na asfalcie',
      Rozwiązanie: 'zestaw upgrade siłownika Dorman 600-490, siłownik GM 26060073, silnik enkodera NP243, TCCM NP1, tulejki cięgna, Dexron III 12346143',
      Lata: '1988–2000',      Slowa: 'napęd 4x4 NP241 NP243 NP2 NP1 thermal actuator siłownik termiczny enkoder TCCM DTC 2 Dexron III reduktor 2.72 part-time',
      href: '/poradniki/naped-4x4-np241-np243',
    },
    {
      id: 'przewodnik:tylny-most',
      Nazwa: 'Tylny most i G80 Gov-Loc GMT400 — przewodnik krok po kroku',
      Typ: 'Przewodnik',
      Model: 'Mosty 10-bolt 8,5, 14-bolt SF 9,5, FF 10,5, Dana 80, 1988–2000',
      Opis: 'Drzewko decyzyjne tylnego mostu i blokady G80 Gov-Loc: rozpoznanie mostów, przełożenia z RPO i kodu broadcast, działanie i test blokady, olej 80W-90 bez friction modifier, swap na 14-bolt SF, hałasy, wycieki i łożyska.',
      Objawy: 'jedno koło się kręci, brak blokady, wycie z tyłu, stuki z mostu, wyciek oleju mostu, jaki mam most, przełożenie mostu',
      Rozwiązanie: 'olej GM 1052271 bez friction modifier, uszczelka pokrywy, łożysko i uszczelniacz półosi, uszczelniacz wałka ataku, kosz G80, swap 14-bolt SF',
      Lata: '1988–2000',
      Slowa: 'tylny most G80 Gov-Loc Gov Lock blokada 10 bolt 14 bolt semi float full float Dana 80 przełożenie GU6 GT4 GT5 1052271 friction modifier swap mostu',
      href: '/poradniki/tylny-most',
    },
    {
      id: 'przewodnik:wnetrze',
      Nazwa: 'Wnętrze GMT400 — przewodnik krok po kroku',
      Typ: 'Przewodnik',
      Model: 'GMT400, deska 88–94 / 95–96 / 97–99, 1988–2000',
      Opis: 'Drzewko decyzyjne wnętrza: pęknięta deska (nakładka DashSkin/Coverlay, naprawa, nowa LMC 39-2442/39-2443, używana), poduszka pasażera i SIR, kolor ze SPID/RPO (52I niepewne), fotele i elektryka, panele drzwi, podsufitka, dywan i wygłuszenie, wilgoć, skrzypienia, czyszczenie.',
      Objawy: 'pęknięta deska, opadająca podsufitka, zapadnięty fotel, mokry dywan, stęchlizna, skrzypienia, luźny panel drzwi',
      Rozwiązanie: 'nakładka DashSkin/Coverlay, deska LMC 39-2442/39-2443, pokrowce Coverking/CalTrend, pianka fotela, klipsy paneli, folia wodna, materiał podsufitki, dywan formowany',
      Lata: '1988–2000',
      Slowa: 'wnetrze deska rozdzielcza peknieta nakladka DashSkin Coverlay LMC 39-2442 39-2443 SPID RPO 52I kolor trim fotele pianka poszycie pokrowce panel drzwi podsufitka dywan wygluszenie wilgoc skrzypienia SIR poduszka',
      href: '/poradniki/wnetrze',
    },
    {
      id: 'przewodnik:zamiennosc',
      Nazwa: 'Zamienność części GMT400 między rocznikami — przewodnik krok po kroku',
      Typ: 'Przewodnik',
      Model: 'GMT400 1988–2000 (C/K, Tahoe, Yukon, Suburban, Blazer)',
      Opis: 'Drzewko decyzyjne zamienności: VIN i SPID/RPO dawcy i biorcy, numery OE i supersesje, TBI vs Vortec, przejściowy 1995, skrzynie, reduktory, mosty, hamulce, zawieszenie, blachy, wnętrze, PCM i koła. Werdykty: pasuje, z przeróbką, nie pasuje, zweryfikuj numer.',
      Objawy: 'czy ta część pasuje, część z innego rocznika, dawca, swap silnika, skrzynia z innego roku, drzwi z innego modelu, koła nie pasują',
      Rozwiązanie: 'identyfikacja VIN/SPID, numer OE z katalogu GM, komplet dawcy przy przeróbce, pomiar wypustów/pinów/rozstawu',
      Lata: '1988–2000',
      Slowa: 'zamienność części czy pasuje interchange rocznik dawca VIN SPID RPO numer OE supersesja TBI Vortec 1995 4L60E NV4500 reduktor most hamulce JB deska PCM koła rozstaw',
      href: '/poradniki/zamiennosc',
    },
    {
      id: 'przewodnik:gdzie-kupic',
      Nazwa: 'Gdzie kupić części do GMT400 — Polska, Europa, USA, RockAuto',
      Typ: 'Przewodnik',
      Model: 'Chevrolet/GMC GMT400, 1988–2000',
      Opis: 'Drzewko decyzyjne zakupu części: numer OE, VIN i RPO, OE vs zamiennik vs używana, sklepy PL/EU/USA, status RockAuto po 12.08.2026, wysyłka i odprawa ogólnie, zwroty, czerwone flagi.',
      Objawy: 'gdzie kupić części, sklep z częściami USA, RockAuto Polska, sprowadzenie części, cło VAT części, zwrot części',
      Rozwiązanie: 'numer OE, PartUSA, USAuta, Amerpol, US-Partscenter, Summit, LMC, checklista przed płatnością',
      Lata: '1988–2000',
      Slowa: 'gdzie kupić części sklep części USA RockAuto PartUSA USAuta Amerpol Summit LMC cło VAT import części numer OE',
      href: '/poradniki/gdzie-kupic',
    },
    {
      id: 'przewodnik:hvac',
      Nazwa: 'HVAC GMT400 — siłowniki klap, nagrzewnica, parownik',
      Typ: 'Przewodnik',
      Model: 'GMT400 z klimą i tylko ogrzewaniem, 1988–2000, tylny układ C69',
      Opis: 'Drzewko decyzyjne HVAC: klikanie pod deską i trzy siłowniki klap (tryb, temperatura, recyrkulacja, Dorman 604-107 z zastrzeżeniem pinów recirc), rozkład powietrza, brak ogrzewania, słaba klimatyzacja CCOT, dmuchawa i rezystor, nagrzewnica, parownik, zapach i tylny HVAC Suburban/Tahoe.',
      Objawy: 'klika pod deską, powietrze tylko na szybę, nie grzeje, nie chłodzi, dmuchawa tylko na najwyższym biegu, słaby nawiew, stęchlizna, zaparowane szyby',
      Rozwiązanie: 'siłownik klapy Dorman 604-107, nagrzewnica ACDelco 15-60059, parownik GM 15-6794, rezystor dmuchawy Dorman 973-402, czyszczenie parownika, serwis czynnika',
      Lata: '1988–2000',
      Slowa: 'hvac klima klimatyzacja ogrzewanie nagrzewnica parownik silownik klapy blend door mode recirc recyrkulacja klika pod deska dmuchawa rezystor 604-107 15-60059 15-6794 C60 C69',
      href: '/poradniki/hvac',
    },
    {
      id: 'przewodnik:drzwi',
      Nazwa: 'Opadające drzwi GMT400 — przewodnik krok po kroku',
      Typ: 'Przewodnik',
      Model: 'GMT400, drzwi przednie/tylne/access door, 1988–2000',
      Opis: 'Drzewko decyzyjne opadających drzwi: test luzu, sworznie i tuleje Dorman 38416 / LMC 31-2701 / GM 16632192 / Cunningham, rolka i sprężyna ogranicznika, zamek i striker, klamki, uszczelki, zawiasy spawane i przykręcane, szczeliny i momenty z manuala GM 1999 tom 4.',
      Objawy: 'opadające drzwi, trzaskanie drzwiami, grzechotanie drzwi, drzwi nie trzymają pozycji, klamka nie działa, zamek nie trzyma',
      Rozwiązanie: 'zestaw sworzni i tulei, rolka Cunningham, sprężyna LMC 31-3101, striker LMC 29-7775, zamek LMC 29-7712/29-7713, zawiasy LMC 39-6620–39-6623, uszczelka LMC 38-8310',
      Lata: '1988–2000',
      Slowa: 'drzwi opadaja sworznie tuleje zawiasy rolka sprezyna ogranicznik zamek striker klamka uszczelka Dorman 38416 LMC 31-2701 GM 16632192 Cunningham J 36604',
      href: '/poradniki/drzwi',
    },
    {
      id: 'przewodnik:swiatla-4hi',
      Nazwa: 'Światła 4-Hi GMT400 — mijania z drogowymi, wiązka przekaźnikowa',
      Typ: 'Przewodnik',
      Model: 'GMT400 quad/composite HB4+HB3, 1988–2000',
      Opis: 'Drzewko decyzyjne 4-Hi: jeden przekaźnik (30 z akumulatora przez bezpiecznik, 87 na mijania obwód 12 tan, 86 z drogowych obwód 11 jasnozielony, 85 masa) albo pełna wiązka 2 przekaźników. Pomiary napięcia, masy G112/G113, żarówki HB4/9006 i HB3/9005, DRL, ustawianie 7,62 m, homologacja i przegląd w Polsce.',
      Objawy: 'słabe światła, mijania gasną przy drogowych, ciemno przed maską na drogowych, grzejący się wyłącznik świateł, spadek napięcia na żarówce',
      Rozwiązanie: 'przekaźnik 40 A, bezpiecznik 15 A, przewód 14 AWG, wiązka 9005/9006, żarówki HB4/9006 i HB3/9005, naprawa mas i wtyczek, wyłącznik odcinający',
      Lata: '1988–2000',
      Slowa: 'swiatla 4-hi 4hi mijania drogowe przekaznik wiazka 9005 9006 HB3 HB4 tan jasnozielony obwod 11 12 DRL ustawianie reflektorow homologacja',
      href: '/poradniki/swiatla-4hi',
    },
    {
      id: 'przewodnik:kierownica-zawieszenie',
      Nazwa: 'Luz w układzie kierowniczym i przednim zawieszeniu GMT400 — przewodnik krok po kroku',
      Typ: 'Przewodnik',
      Model: 'GMT400 C/K 2WD i 4WD, 1988–2000',
      Opis: 'Drzewko decyzyjne luzu kierownicy: test dry park, pitman i idler (limit 2 mm), końcówki drążków, sworznie wahaczy (limit 3,18 mm, warianty dolnego), rag joint i wałek Jeep XJ, przekładnia, tuleje, geometria i momenty z manuala GM 1999.',
      Objawy: 'luz na kierownicy, auto pływa po drodze, ściąga, stukanie przy skręcie, nierówne zużycie opon, drgania kierownicy, shimmy',
      Rozwiązanie: 'pitman i idler, końcówki drążków, sworznie Mevotech TTX, rag joint, przekładnia, tuleje wahaczy, geometria kół, moment pitmana 250 N·m',
      Lata: '1988–2000',
      Slowa: 'kierownica luz zawieszenie dry park pitman idler drazki koncowki sworznie wahacze rag joint przekladnia geometria shimmy plywa',
      href: '/poradniki/kierownica-zawieszenie',
    },
    {
      id: 'przewodnik:pcm-0411',
      Nazwa: 'Swap PCM 0411 (12200411) zamiast Black Box — przewodnik krok po kroku',
      Typ: 'Przewodnik',
      Model: 'GMT400 Vortec 1996–2000 (4.3/5.0/5.7/7.4)',
      Opis: 'Drzewko decyzyjne swapu PCM 12200411: czy warto, roczniki 1996/1997 vs 1998–2000, złącza Black Box C1–C4 z manuala GM 1999, własna tabela pinów z manuali obu stron, kalibracja, Passlock, CKP learn P1336, ryzyka emisji. Pinout 0411 tylko z manuala dawcy.',
      Objawy: 'swap PCM 0411, 12200411, Black Box, tuning Vortec, limit obrotów, wentylatory elektryczne, LS swap sterownik',
      Rozwiązanie: 'PCM 12200411, złącza 80-pin, kalibracja EFILive HP Tuners, własna tabela pinów, CKP learn, Passlock',
      Lata: '1996–2000',
      Slowa: 'pcm 0411 12200411 swap black box vcm tuning kalibracja efIlive hp tuners pinout przepinanie passlock ckp learn p1336 wentylatory elektryczne ls',
      href: '/poradniki/pcm-0411',
    },
    {
      id: 'przewodnik:wycieraczki',
      Nazwa: 'Wycieraczki GMT400 — pulse board, zimne luty, spryskiwacz',
      Typ: 'Przewodnik',
      Model: 'GMT400 1988–2000, warianty silniczka 1988–1990 i 1991+, tylna wycieraczka Tahoe/Suburban',
      Opis: 'Drzewko decyzyjne wycieraczek: parkowanie gdzie popadnie, brak wyłączania, brak trybu przerywanego i spryskiwacza jako zimne luty płytki pulse board, przelutowanie zamiast wymiany, pomiary pinów A–E, rezystancja manetki, mechanika ramion i tylna wycieraczka SUV.',
      Objawy: 'wycieraczki parkują gdzie popadnie, nie wyłączają się, brak przerywanego, brak spryskiwacza, wycieraczki martwe, przeskakiwanie i smugi',
      Rozwiązanie: 'przelutowanie płytki pulse board, Dorman 906-136, ACDelco 19254082, silniczek 1991+, pompka spryskiwacza, manetka, pióra 18 cali',
      Lata: '1988–2000',
      Slowa: 'wycieraczki pulse board zimne luty parkowanie spryskiwacz manetka delay przerywany 906-136 19254082 silniczek wycieraczek pompka piora',
      href: '/poradniki/wycieraczki',
    },
    {
      id: 'przewodnik:przewody-chlodnicy-oleju',
      Nazwa: 'Przewody chłodnicy oleju GMT400 — wycieki, AN/PTFE, delete',
      Typ: 'Przewodnik',
      Model: 'GMT400 z chłodnicą oleju silnikowego, 1988–2000, silniki 5.0/5.7, 7.4 i 6.5 diesel',
      Opis: 'Drzewko decyzyjne przewodów chłodnicy oleju: plama pod przodem i ubytek oleju, wycieki na zagniotach guma-metal, plastikowe klipsy szybkozłączy i żółty pasek, adapter filtra, nagła utrata ciśnienia, wymiana na przewody fabryczne, przebudowa AN/PTFE, delete z konsekwencjami przy holowaniu oraz kontrola ciśnienia manometrem.',
      Objawy: 'plama oleju pod przodem, ubywa oleju, cieknie na zagniocie, mokry adapter filtra, zero ciśnienia oleju, dym spod maski, ślad oleju za autem',
      Rozwiązanie: 'przewody Sunsong 5801010 / Dorman 625-123, złączki Dorman 800-705 i 800-701, nowe klipsy, uszczelka adaptera, przewody AN/PTFE, delete tylko z wskaźnikiem temperatury oleju',
      Lata: '1988–2000',
      Slowa: 'przewody chlodnicy oleju oil cooler lines wyciek zagniot klips szybkozlacze adapter filtra AN PTFE delete usuniecie chlodnicy holowanie cisnienie oleju 5801010 625-123 800-705',
      href: '/poradniki/przewody-chlodnicy-oleju',
    },
    {
      id: 'przewodnik:drac-vssb',
      Nazwa: 'Kalibracja prędkościomierza DRAC/VSSB GMT400 + kalkulator DIP',
      Typ: 'Przewodnik',
      Model: 'GMT400 1988–2000 (C/K, Tahoe, Yukon, Suburban, Blazer)',
      Opis: 'Kalkulator DIP dla modułu DRAC/VSSB 1992–1995: rozmiar opony, przełożenie mostu i impulsy VSS dają ustawienie zworek i procent błędu, z korektą GPS. Licznik 1988–1991 z bezpiecznikami kalibracyjnymi, kalibracja PCM 1996+, test czujnika VSS i drzewko decyzyjne.',
      Objawy: 'prędkościomierz zawyża, licznik zaniża po zmianie opon, błąd prędkości GPS, licznik nie działa, skacze wskazówka, tempomat źle trzyma prędkość',
      Rozwiązanie: 'kalkulator DIP DRAC VSSB, zworki modułu 1992-1995, DIP w liczniku 1988-1991, kalibracja PCM, czujnik VSS 40 impulsów, korekta GPS',
      Lata: '1988–2000',
      Slowa: 'drac vssb kalibracja predkosciomierza kalkulator dip zworki vss czujnik predkosci ppm impulsy na mile opony przelozenie mostu gps licznik zawyza zaniza',
      href: '/poradniki/drac-vssb',
    },
    {
      id: 'przewodnik:korozja-progow',
      Nazwa: 'Korozja progów i narożników kabiny GMT400 — ocena, naprawa, zabezpieczenie',
      Typ: 'Przewodnik',
      Model: 'Chevrolet/GMC GMT400 regular/extended/crew cab, Tahoe, Suburban, Yukon, 1988–2000',
      Opis: 'Drzewko decyzyjne korozji: bąble pod lakierem, dziura w progu, miękki narożnik kabiny, woda w kabinie, ocena przed zakupem, zabezpieczenie na zimę. Panele Sherman 900-03L/R i OER T70203/T70625/T70770, spawanie punktowe, wosk do profili, drożne dreny, zasady GM 1999 tom 4 s. 8-1420–8-1422.',
      Objawy: 'rdza progi, bąble pod lakierem, dziura w progu, miękki narożnik kabiny, korozja kabiny, woda w kabinie, mokry dywan',
      Rozwiązanie: 'próg Sherman 900-03L 900-03R, narożnik OER T70203 T70625 T70770, wstawka spawana, wosk do profili, Fluid Film, masa uszczelniająca, test wodny',
      Lata: '1988–2000',
      Slowa: 'korozja rdza progi narozniki kabiny rocker panel cab corner Sherman 900-03 OER T70203 T70625 T70770 wosk profile dreny sol zima blacharka spawanie',
      href: '/poradniki/korozja-progow',
    },
    {
      id: 'przewodnik:felgi-opony',
      Nazwa: 'Felgi i opony GMT400 — przewodnik krok po kroku',
      Typ: 'Przewodnik',
      Model: 'GMT400 6-śrubowe 4WD, 1988–2000',
      Opis: 'Drzewko decyzyjne felg i opon: rozmiar fabryczny ze SPID i naklejki drzwi, rozstaw 6×139,7, ET i backspacing, dobór opony AT/MT/zimowej, 285/75R16 bez lifta, klucze skrętne, moment nakrętek 170 N·m, ciśnienia, rotacja i zapas.',
      Objawy: 'ociera przy skręcie, ściąga, wibracje kół, nierówne zużycie opon, za duże opony, prędkościomierz przekłamuje',
      Rozwiązanie: 'nakrętki Dorman 611-110, szpilki 610-434, dekiel 909-006, ciśnienie z naklejki, rotacja co 10–12,5 tys. km',
      Lata: '1988–2000',
      Slowa: 'felgi opony rozmiar ET backspacing 6x139.7 M14x1.5 285/75R16 lift klucze skrętne moment nakrętek ciśnienie rotacja zapas SPID',
      href: '/poradniki/felgi-opony',
    },
    {
      id: 'przewodnik:tuning',
      Nazwa: 'Tuning GMT400 — Vortec i TBI bez mitów',
      Typ: 'Przewodnik',
      Model: 'GMT400 Vortec L31/L29 1996–2000 i TBI L05/L19 1988–1995',
      Opis: 'Drzewko decyzyjne tuningu: zdrowa baza, PCM tune Black Box vs 0411, headers shorty/long tube, dolot i stożki, wałek i limit wzniosu głowic Vortec, głowice na TBI, chip PROM, kompresor/turbo, skrzynia i przełożenia, paliwo CSFI/MPFI, realne przyrosty, chip-boxy, koszty składnikowo i przepisy PL ogólnie.',
      Objawy: 'za mało mocy, tuning Vortec, chip box, stożek, wałek L31, headers, kompresor Whipple, turbo GMT400, PCM tune',
      Rozwiązanie: 'wydech i kalibracja PCM, wałek COMP 08-501-8 ze sprężynami 26915, MPFI 217-3029, PCM 12200411, głowice Vortec z kolektorem 2116',
      Lata: '1988–2000',
      Slowa: 'tuning vortec tbi l31 l05 l19 l29 pcm tune black box 0411 walek glowice headers wydech dolot stozek chip box kompresor turbo whipple moc przyrost',
      href: '/poradniki/tuning',
    },
    {
      id: 'przewodnik:ls-swap',
      Nazwa: 'LS swap w GMT400 — przewodnik krok po kroku',
      Typ: 'Przewodnik',
      Model: 'GMT400 1988–2000, dawcy LS truck 4.8/5.3/6.0 Gen III/IV',
      Opis: 'Drzewko decyzyjne LS swapu: wybór dawcy 4.8/5.3/6.0, skrzynia 4L60-E/4L80-E i manual, mocowania Dirty Dingo, miska, wiązka i PCM 24x/58x, zegary i DRAC, paliwo 58 psi, chłodzenie i steam port, wydech, klimatyzacja, koszty orientacyjne USD/PLN i polskie formalności rejestracji.',
      Objawy: 'LS swap, wymiana silnika na LS, 5.3 LM7, 6.0 LQ4, brak mocy Vortec, swap silnika GMT400',
      Rozwiązanie: 'kompletny dawca pullout, mocowania DD-2550C DD-2575-4, miska Holley 302-1, pompa EP381, spacer 12563532, kalibracja PCM, badanie po zmianach konstrukcyjnych',
      Lata: '1988–2000',
      Slowa: 'ls swap 5.3 6.0 4.8 LM7 LQ4 LQ9 LR4 Gen III Gen IV 24x 58x mocowania miska wiazka PCM paliwo 58 psi skrzynia 4L80E formalnosci rejestracja',
      href: '/poradniki/ls-swap',
    },
    {
      id: 'przewodnik:tips-tricks',
      Nazwa: 'Tips & tricks GMT400 — triki właściciela bez mitów',
      Typ: 'Przewodnik',
      Model: 'GMT400 1988–2000',
      Opis: 'Drzewko decyzyjne trików właściciela: ukryte funkcje kabiny (DOME OVERRIDE, kompas, synchronizacja pilota), tanie naprawy najpierw (masy, klemy side-post, kopułka, moduł ICM, bezpiecznik ECM-B), zestaw do wożenia, zima i sól w Polsce, zamienniki bez wtopy oraz PassLock wyłącznie jako relearn i diagnostyka.',
      Objawy: 'miga SECURITY, nie odpala, słabo kręci, pilot nie działa po wymianie baterii, co wozić w aucie, ukryte funkcje, tanie naprawy',
      Rozwiązanie: 'czyszczenie klem i mas, relearn PassLock 3 × 10 min, synchronizacja pilota LOCK+UNLOCK 5 s, zapasowy ICM z pastą, klucz 5,5 mm, gaśnica i trójkąt',
      Lata: '1988–2000',
      Slowa: 'tips tricks triki porady wlasciciela ukryte funkcje dome override kompas pilot synchronizacja passlock security relearn b3031 masy klemy side post icm kopulka ecm-b co wozic zestaw awaryjny zima sol polska grzalka 110v',
      href: '/poradniki/tips-tricks',
    },
    {
      id: 'przewodnik:tbi',
      Nazwa: 'TBI GMT400 1988–1995 — wtrysk jednopunktowy',
      Typ: 'Przewodnik',
      Model: 'GMT400 TBI 4.3 LB4 / 5.0 L03 / 5.7 L05 / 7.4 L19, 1988–1995',
      Opis: 'Drzewko decyzyjne TBI: nie odpala, wysoki i nierówny jałowy, szarpanie, ciśnienie paliwa 9–13 psi, pompa i regulator, wtryskiwacze, nieszczelności podciśnienia, czujniki IAC/TPS/MAP/CTS, kody ALDL zworką A–B i zapłon bazowy po rozłączeniu EST bypass.',
      Objawy: 'TBI nie odpala, wysoki jałowy, falowanie obrotów, szarpanie, kod 35, kod 42, kod 44, ubogo, bogato, SES',
      Rozwiązanie: 'kody ALDL, pomiar ciśnienia 9–13 psi, uszczelka podstawy TBI, czyszczenie IAC, TPS ok. 0,5 V, wężyk MAP, CTS, zapłon bazowy EST',
      Lata: '1988–1995',
      Slowa: 'tbi throttle body injection lb4 l03 l05 l19 5.7 350 aldl kody obd1 est bypass zaplon bazowy iac tps map cts cisnienie paliwa 9-13 psi pompa regulator wtryskiwacze wysoki jalowy',
      href: '/poradniki/tbi',
    },
    {
      id: 'przewodnik:elektryka-masy',
      Nazwa: 'Elektryka i masy GMT400 — wskazówki, licznik, spadki napięcia',
      Typ: 'Przewodnik',
      Model: 'GMT400 1988–2000',
      Opis: 'Drzewko decyzyjne elektryki i mas: taśmy i przewody masowe silnik–rama–kabina, pomiar spadku napięcia pod obciążeniem, szalone wskazówki i licznik (cluster), pobór spoczynkowy i fusible links.',
      Objawy: 'szalone wskazówki, licznik wariuje, migają światła, rozładowuje akumulator na postoju, brak masy, słaba masa, przerywa elektryka',
      Rozwiązanie: 'czyszczenie i wymiana taśm masowych, pomiar spadku napięcia ≤0,2 V, test poboru spoczynkowego ≤50 mA, kontrola fusible linków i klem side-post',
      Lata: '1988–2000',
      Slowa: 'masa masy g100 g101 g102 g103 g104 g105 g112 g113 ground strap spadek napiecia wskazowki licznik cluster pobor spoczynkowy parasitic fusible link side post big 3 elektryka',
      href: '/poradniki/elektryka-masy',
    },
    {
      id: 'przewodnik:passlock-rke-bcm',
      Nazwa: 'Passlock + RKE/BCM GMT400 — SECURITY, relearn, pilot AU0',
      Typ: 'Przewodnik',
      Model: 'GMT400 Passlock 1998–2000, RKE AU0',
      Opis: 'Drzewko decyzyjne Passlock i pilota RKE: kontrolka SECURITY, start-and-stall, relearn 3 × 10, kod P1626 i kody B3031/B29xx, cylinder stacyjki i czujnik w kolumnie, moduł EVO/Passlock zamiast BCM z GMT800 oraz programowanie pilotów AU0. Bez obchodzenia zabezpieczenia.',
      Objawy: 'miga SECURITY, zapala i gaśnie, start and stall, P1626, B3031, pilot nie działa, programowanie pilota AU0',
      Rozwiązanie: 'czytaj SECURITY, zasilanie i masy, kody ze wszystkich modułów, relearn 3 × 10 po wymianie elementu, pilot FCC AB01502T programowany kompletem przez DLC',
      Lata: '1996–2000',
      Slowa: 'passlock security relearn 3x10 p1626 b3031 b2947 evo bcm rke au0 pilot programowanie fcc ab01502t 16245100 cylinder stacyjki czujnik kolumna class 2',
      href: '/poradniki/passlock-rke-bcm',
    },
    {
      id: 'przewodnik:p1345-cmp-retard',
      Nazwa: 'P1345 / CMP retard GMT400 — rozdzielacz i korelacja CKP/CMP',
      Typ: 'Przewodnik',
      Model: 'GMT400 Vortec 5.0/5.7 1996–2000 (uwagi 4.3 V6, 7.4)',
      Opis: 'Drzewko decyzyjne kodu P1345: pomiar i regulacja Camshaft Retard Offset skanerem (0° ± 2° przy 1000 obr/min), montaż rozdzielacza procedurą znaków i TDC cylindra 1, rozdzielacz o ząb źle, koło zębate o 180°, luźny palec i czujnik CMP, czujnik CKP, luzy łańcucha rozrządu, mity i weryfikacja po naprawie.',
      Objawy: 'P1345, check engine po wymianie rozdzielacza, wypadanie zapłonów, crossfire, nie odpala po pracach przy głowicach, cam retard poza zakresem',
      Rozwiązanie: 'regulacja retard do 0° przy 1000 obr/min, montaż rozdzielacza procedurą TDC, wymiana CMP 10485432 lub CKP 12596851, kopułka D329A i palec D465, kontrola łańcucha rozrządu',
      Lata: '1996–2000',
      Slowa: 'p1345 cmp retard cam retard offset korelacja ckp cmp rozdzielacz vortec 5.7 l31 distributor timing crossfire tdc cylinder 1 jeden zab kolo zebate 180 czujnik walka czujnik walu p0340 p0336 p1336',
      href: '/poradniki/p1345-cmp-retard',
    },
    {
      id: 'przewodnik:skrzynie-swapy',
      Nazwa: 'Skrzynie i swapy GMT400 — 700R4 TV cable, 4L80-E, NV3500/NV4500',
      Typ: 'Przewodnik',
      Model: 'GMT400 1988–2000',
      Opis: 'Drzewko decyzyjne skrzyń i swapów: rozpoznanie po RPO (MD8, M30, MT1, MT8/MW3), linka TV 700R4 (geometria 1 3/32 cala, regulacja zapadkowa, test redukcji 2-1, manometr ciśnienia), swap 4L60-E na 4L80-E (przełożenia 2.48/0.75, belka, wał 32-spline, konwerter, czujnik ISS, kalibracja PCM) oraz konwersja na manual NV3500/NV4500 (pedały, hydraulika, sprzęgło, olej GL-4).',
      Objawy: '700R4 wczesne miękkie zmiany, brak kickdown, spalony pakiet 3-4, swap 4L80E, manual swap, NV4500 utrata 5 biegu, dobór skrzyni',
      Rozwiązanie: 'regulacja i geometria linki TV, korektory Holley 20-121 i Edelbrock 8026, komplet swapu 4L80-E z kalibracją, komplet dawcy NV3500/NV4500 z pedałami i hydrauliką',
      Lata: '1988–2000',
      Slowa: 'skrzynia swap 700r4 4l60 tv cable linka tv throttle valve 4l80e 4l80-e segment swap iss nv3500 nv4500 manual swap konwersja sprzeglo granny first md8 m30 mt1 mt8 mw3',
      href: '/poradniki/skrzynie-swapy',
    },
    {
      id: 'przewodnik:zawieszenie-geometria',
      Nazwa: 'Zawieszenie i geometria GMT400 — crank, lift, lowering, SAS',
      Typ: 'Przewodnik',
      Model: 'GMT400 1988–2000, C 2WD i K 4WD',
      Opis: 'Drzewko decyzyjne zawieszenia: torsion crank i wysokość Z, lift IFS 4–6 cali z diff drop, body lift, lowering 2WD i 4x4 (zwrotnice, flip kit, C-notch, klucze), SAS na sztywnym moście, rebuild IFS oraz geometria caster/camber/toe z manuala GM i formalności w Polsce.',
      Objawy: 'auto siada z przodu, rake, ocieranie opony, chcę większe opony, obniżenie, lift, sztywny most, geometria po wymianie sworzni',
      Rozwiązanie: 'crank 1–2 cale z geometrią, zestaw IFS z diff drop, flip + C-notch, SAS crossover steering, rebuild sworzni, caster camber toe wg GVW',
      Lata: '1988–2000',
      Slowa: 'zawieszenie geometria torsion crank drazki skretne wysokosc z lift ifs diff drop body lift lowering obnizenie flip kit c-notch drop spindles sas sztywny most rebuild caster camber toe zbieznosc',
      href: '/poradniki/zawieszenie-geometria',
    },
    {
      id: 'przewodnik:diesel-65',
      Nazwa: 'Diesel 6.5 GMT400 — PMD/FSD, lift pump, świece, DB2 vs DS4',
      Typ: 'Przewodnik',
      Model: 'GMT400 6.5 diesel 1992–2000',
      Opis: 'Drzewko decyzyjne diesla 6.5: PMD/FSD i relokacja, lift pump i OPS, świece żarowe i sterownik, mechaniczna DB2 (1992–1993) vs elektroniczna DS4 (1994+), chłodzenie 1997+ i wastegate.',
      Objawy: 'gaśnie na ciepło, nie odpala ciepły, ciężki zimny start, biały dym, szarpie pod obciążeniem, przegrzewa się z przyczepą, czarny dym, kody P0251 P0370',
      Rozwiązanie: 'relokacja PMD na radiator, pomiar ciśnienia lift pump, wymiana OPS, komplet świec ACDelco 60G, pakiet chłodzenia 130 GPM z dwoma termostatami',
      Lata: '1992–2000',
      Slowa: 'diesel 6.5 pmd fsd lift pump ops swiece zarowe 60g db2 ds4 stanadyne wastegate przegrzanie gasnie na cieplo',
      href: '/poradniki/diesel-65',
    },
    {
      id: 'przewodnik:evap-wydech',
      Nazwa: 'EVAP, wydech, katalizator i sondy GMT400 — P0440–P0446, P0420',
      Typ: 'Przewodnik',
      Model: 'GMT400 1988–2000, enhanced EVAP 1996–2000',
      Opis: 'Drzewko decyzyjne EVAP i wydechu: P0440, P0442, P0446 i P1441, test dymem, P0420 i katalizator, sondy O2 Bank/Sensor, urwane śruby kolektora 5.7 Vortec.',
      Objawy: 'P0440, P0442, P0446, P0420, zapach paliwa, pistolet odbija przy tankowaniu, tykanie kolektora na zimno, brak mocy',
      Rozwiązanie: 'korek i przewody EVAP, zawory purge/vent, test dymem, przebiegi sond, katalizator direct-fit, ekstrakcja urwanej śruby',
      Lata: '1988–2000',
      Slowa: 'evap p0440 p0442 p0446 p1441 purge vent kanister ftp p0420 katalizator sonda lambda o2 kolektor urwana sruba wydech',
      href: '/poradniki/evap-wydech',
    },
    {
      id: 'przewodnik:zbiornik-pompa-paliwa',
      Nazwa: 'Zbiornik i pompa paliwa GMT400 — moduł, sender, wskazówka P0461–P0463',
      Typ: 'Przewodnik',
      Model: 'GMT400 1988–2000, bak wg nadwozia 98–166,6 l',
      Opis: 'Drzewko decyzyjne strony zbiornika: moduł pompy i sender, wskazówka poziomu i kody P0461–P0463 (sygnał ok. 5 V), masa i złącze przy baku, wycieki, szyjka wlewu, przewody nylonowe 3/8 i 5/16 cala, pasy baku 13 N·m, opuszczanie baku albo podnoszenie paki, czyszczenie zbiornika i bezpieczeństwo paliwa.',
      Objawy: 'wskazówka paliwa kłamie, P0461, P0462, P0463, pompy nie słychać, zapach paliwa przy baku, wyciek ze zbiornika, gaśnie na niskim poziomie, wymiana pompy paliwa',
      Rozwiązanie: 'pomiar sendera i masy, moduł dobrany po VIN i nadwoziu, nowa uszczelka i sitko, pasy nowymi śrubami 13 N·m, kontrola szczelności ON 2 s OFF 10 s ON',
      Lata: '1988–2000',
      Slowa: 'zbiornik bak pompa paliwa modul sender wskazowka poziomu p0461 p0462 p0463 wlew filler neck pasy straps sitko strainer opuszczanie baku paka czyszczenie zbiornika dual tank pompa balansowa',
      href: '/poradniki/zbiornik-pompa-paliwa',
    },
    {
      id: 'przewodnik:zakup-w-polsce',
      Nazwa: 'Zakup GMT400 w Polsce — bez drogich niespodzianek',
      Typ: 'Przewodnik',
      Model: 'GMT400 1988–2000, zakup w Polsce / sprowadzenie UE / import USA',
      Opis: 'Drzewko decyzyjne zakupu GMT400 w Polsce: ścieżka Polska/UE/USA/projekt, budżet całkowity, dokumenty i Historia Pojazdu CEPiK, oględziny korozji i mechaniki, umowa oraz formalności ogólnie — PCC-3 w 14 dni, rejestracja w 30 dni, OC, akcyza 18,6%, badanie i światła.',
      Objawy: 'kupno GMT400, zakup Tahoe Suburban Silverado w Polsce, sprowadzenie z USA, akcyza, PCC, rejestracja, oględziny przed zakupem',
      Rozwiązanie: 'budżet całkowity z rezerwą, Historia Pojazdu, oględziny ramy i progów, umowa z VIN, PCC-3, rejestracja w 30 dni, AKC-US przy UE',
      Lata: '1988–2000',
      Slowa: 'zakup kupno gmt400 polska pcc pcc-3 rejestracja 30 dni akcyza 18,6 akc-us import usa ue historia pojazdu cepik oględziny umowa oc budzet calkowity',
      href: '/poradniki/zakup-w-polsce',
    },
    {
      id: 'przewodnik:skaner-diagnostyczny',
      Nazwa: 'Skaner diagnostyczny do GMT400 — co kupić',
      Typ: 'Przewodnik',
      Model: 'GMT400 1988–2000, ALDL / OBD-II J1850 VPW',
      Opis: 'Drzewko decyzyjne wyboru skanera do GMT400: ALDL 12-pin do 1994, przejściowy 1995 pin 9, OBD-II J1850 VPW/Class 2 od 1996, dane na żywo, enhanced ABS/SRS/skrzynia, funkcje dwukierunkowe, cam retard, CASE relearn, dongle, skaner ręczny, warsztatowy i Tech 2/Tech2Win.',
      Objawy: 'jaki skaner do GMT400, dongle OBD2, ABS SRS skrzynia kody, ALDL kabel, Tech 2, cam retard, CASE relearn',
      Rozwiązanie: 'dongle J1850 VPW z enhanced GM rocznika, kabel ALDL do PC, Tech 2/Tech2Win do funkcji specjalnych',
      Lata: '1988–2000',
      Slowa: 'skaner diagnostyczny obd2 obdii aldl j1850 vpw class 2 tech2 tech2win obdlink bluedriver innova abs srs skrzynia cam retard case relearn p1345 p0315 dongle elm327',
      href: '/poradniki/skaner-diagnostyczny',
    },
    {
      id: 'przewodnik:historia-wersje-konwersje',
      Nazwa: 'Historia, wersje i konwersje GMT400 — grille, deska, Escalade, Denali, tempomat, 14-bolt',
      Typ: 'Przewodnik',
      Model: 'GMT400 1988–2000',
      Opis: 'Drzewko decyzyjne historii i konwersji GMT400: oś czasu 1988–2000, grille 1994+, deska 1995+, Escalade i Denali, tempomat, holowanie i most 14-bolt.',
      Objawy: 'jaki rocznik, grille przed liftingiem, deska rozdzielcza, konwersja Escalade Denali, brak tempomatu, holowanie przyczepy, mocniejszy most',
      Rozwiązanie: 'identyfikacja rocznika i wersji, dobór grilla i deski, konwersja front clip, dokładka tempomatu, przygotowanie do holowania i swap mostu 14-bolt',
      Lata: '1988–2000',
      Slowa: 'historia wersje konwersje grille deska rozdzielcza escalade denali tempomat cruise holowanie przyczepa 14-bolt most swap front clip',
      href: '/poradniki/historia-wersje-konwersje',
    },
    {
      id: 'przewodnik:tempomat',
      Nazwa: 'Tempomat GMT400 (cruise control K34) — manetka, włącznik stopu, stepper',
      Typ: 'Przewodnik',
      Model: 'GMT400 1988–2000 z RPO K34, benzyna stepper + linka, diesel 6.5 DS4 przez PCM',
      Opis: 'Drzewko decyzyjne tempomatu: nie włącza się, wypada, nie trzyma prędkości, brak RESUME, nie rozłącza hamulcem, test drogowy GM, bezpieczniki CRUISE/BRAKE/STOP-HAZ, manetka i łamiące się przewody, włącznik stopu o dwóch kontaktach (obwody 17 i 420), sygnał VSS 4000 PPM, luz linki 0,0–1,0 mm, kody diesla P0567/P0568/P0571 i dokładka K34.',
      Objawy: 'tempomat nie działa, cruise control nie włącza się, wypada tempomat, nie trzyma prędkości, resume nie działa, nie rozłącza hamulcem, P0567, P0568, P0571',
      Rozwiązanie: 'test drogowy powyżej 40 km/h, bezpieczniki, pomiar obwodów 17 i 420 włącznika stopu, sygnały manetki ON 397 SET 84 RESUME 87, regulacja linki, moduł stepper na końcu',
      Lata: '1988–2000',
      Slowa: 'tempomat cruise control k34 manetka stalk multifunction wlacznik stopu brake switch stepper modul linka vss 4000 ppm p0567 p0568 p0571 resume set coast tap up',
      href: '/poradniki/tempomat',
    },
    {
      id: 'przewodnik:holowanie-14-bolt',
      Nazwa: 'Holowanie i tylny most 14-bolt GMT400 — masy, hak, swap SF/FF',
      Typ: 'Przewodnik',
      Model: 'GMT400 1988–2000, 1500/2500/3500, mosty 10-bolt i 14-bolt',
      Opis: 'Drzewko decyzyjne holowania: masy i GCWR, RPO VR4/Z82/KC4/KNP, hak i elektryka 7/13-pin, hamulec najazdowy kontra elektryczny USA, przygotowanie auta (chłodzenie, skrzynia, hamulce, opony, przełożenie), 14-bolt semi-float 9,5 cala kontra full-float 10,5 cala, swap z 10-bolt i przepisy PL ogólnie (B, kod 96, B+E).',
      Objawy: 'ile wolno holować, przyczepa kempingowa laweta, nacisk na hak, bujanie zestawu, grzanie z przyczepą, mocniejszy most, swap 14-bolt',
      Rozwiązanie: 'policz masy i kategorię, hak z wpisem i gniazdo 7/13-pin, chłodzenie KC4/KNP, nacisk zmierzony wagą, dawca SF z tym samym przełożeniem',
      Lata: '1988–2000',
      Slowa: 'holowanie przyczepa hak gcwr vr4 z82 kc4 knp 14-bolt semi float full float swap nacisk kemping laweta b+e kod 96 13-pin',
      href: '/poradniki/holowanie-14-bolt',
    },
    {
      id: 'przewodnik:przekladnia-kierownicza',
      Nazwa: 'Przekładnia kierownicza i wspomaganie GMT400 — pompa, EVO, hydroboost',
      Typ: 'Przewodnik',
      Model: 'GMT400 1988–2000, przekładnia Saginaw 700/708, EVO ok. 1997+, hydroboost heavy duty/diesel',
      Opis: 'Drzewko decyzyjne hydrauliki wspomagania: ciężki skręt, wycie i syk pompy, wyciek i piana w zbiorniku, ściąganie i brak powrotu, luz wewnętrzny przekładni. Poziom FULL COLD/FULL HOT, płyn GM 9985010/1050017 i Ravenol PSF-Y, odpowietrzanie próżnią 68 kPa, płukanie, test ciśnienia 1350–1450 psi (C3500HD 1465–1515), EVO i czujnik kolumny, hydroboost, regulacja preloadów na stole. Luz mechaniczny drążków w przewodniku kierownica-zawieszenie.',
      Objawy: 'ciężko się kręci, brak wspomagania, pompa wyje jęczy, wyciek płynu wspomagania, piana w zbiorniku, ściąga, kierownica nie wraca, luz w przekładni',
      Rozwiązanie: 'poziom i płyn 9985010, pasek, lokalizacja wycieku, odpowietrzenie 68 kPa, test ciśnienia pompa kontra przekładnia, naprawa EVO albo obejście, regulacja preloadów na stole',
      Lata: '1988–2000',
      Slowa: 'przekladnia kierownicza wspomaganie pompa power steering gear box saginaw evo hydroboost plyn 9985010 1050017 ravenol psf-y wyciek piana odpowietrzanie cisnienie',
      href: '/poradniki/przekladnia-kierownicza',
    },
  ];
  const known = new Set(entries.map(entry => entry.href));
  for (const guide of DECISION_GUIDES) {
    const href = `/poradniki/${guide.slug}`;
    if (known.has(href)) continue;
    entries.push({
      id: `przewodnik:${guide.slug}`,
      Nazwa: guide.treeTitle,
      Typ: 'Przewodnik',
      Model: guide.scope,
      Opis: guide.description,
      Slowa: `${guide.title} ${guide.keywords}`,
      href,
    });
  }
  return entries;
}

export function getKnowledgeEntries(items: readonly KnowledgeEntry[] = []): KnowledgeEntry[] {
  const extraPages: KnowledgeEntry[] = EXTRA_SEARCH_PAGES.map(page => ({
    id: `strona:${page.u}`, Nazwa: page.t, Typ: page.g === 'diy' ? 'Porada' : 'Strona',
    Opis: page.s, Slowa: page.w, href: page.u,
  }));
  return [...getGuideTreeEntries(), ...getGuideEntries(), ...getObdEntries(), ...extraPages, ...items];
}
