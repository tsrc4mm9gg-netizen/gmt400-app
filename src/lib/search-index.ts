// Lekki indeks globalnej wyszukiwarki w nagłówku (SearchOverlay): tytuł, krótki opis, adres i zakres (model/lata).
// Zamiast pełnego /api/notion (~0,9 MB) — tylko to, czego potrzeba do natychmiastowych wyników.
import { BODY_STYLES } from './body-styles';
import { getGuideEntries, getGuideTreeEntries, getObdEntries, type KnowledgeEntry } from './knowledge-index';
import { knowledgeHref } from './knowledge-slugs';
import { findRpo } from './rpo-catalog';
import { getGuide } from './guides';
import { getNewsletterSignupAction } from './monetyzacja';
import { EXTRA_SEARCH_PAGES } from './search-corpus';

export type SearchGroup = 'usterki' | 'diy' | 'obd' | 'modele' | 'poradniki' | 'strony';

export type SearchIndexDoc = {
  /** Grupa wyników. */ g: SearchGroup;
  /** Klucz jak w /szukaj (href lub id) — te same podbicia tematów. */ k: string;
  /** Tytuł. */ t: string;
  /** Adres strony. */ u: string;
  /** Krótki opis (≤ 140 znaków). */ s: string;
  /** Tekst do dopasowania (bez polskich znaków, przycięty). */ b: string;
  /** Lata (tekst z bazy). */ y?: string;
  /** Modele z bazy. */ m?: string[];
  /** Zastosowanie: model / lata. */ am?: string[]; ay?: string[];
  /** Typ ogólny (OBD, poradnik, strona) — bez filtrowania po aucie. */ x?: 1;
};

export type SearchIndex = { version: 1; partial: boolean; docs: SearchIndexDoc[]; engines: Record<string, string> };

/** Strony i narzędzia serwisu (adresy istnieją w src/app). */
export const SEARCH_PAGES: { u: string; t: string; s: string; w: string }[] = [
  { u: '/narzedzia/rpo', t: 'Kody RPO — dekoder tabliczki', s: 'Odczytaj kody wyposażenia z tabliczki SPID i sprawdź ich znaczenie po polsku.', w: 'rpo kody wyposazenia tabliczka spid naklejka schowek g80 z71 gu6 opcje fabryczne' },
  { u: '/przeglady', t: 'Harmonogram przeglądów', s: 'Interwały z instrukcji GM dla Twojego rocznika: olej, ATF, świece, płyn chłodniczy.', w: 'przeglad przeglady serwis interwal harmonogram wymiana oleju atf plyn swiece filtr maintenance schedule' },
  { u: '/pojemnosci', t: 'Pojemności i płyny', s: 'Pojemności oleju, chłodzenia, skrzyń, mostów, zbiorników i A/C 1988–1999 z instrukcji GM, numery filtrów.', w: 'pojemnosc pojemnosci ile oleju plyn chlodniczy atf dexron skrzynia rozdzielcza most olej przekladniowy zbiornik paliwa klimatyzacja r134a filtr pf35 pf52 capacities fluids' },
  { u: '/momenty-dokrecania', t: 'Momenty dokręcania', s: 'Momenty dokręcania śrub i nakrętek z instrukcji GM (Nm i lb-ft) według układów, z silnikiem, rocznikiem i stroną.', w: 'moment momenty dokrecania dokrecenia sruba sruby nakretka klucz dynamometryczny nm lb-ft niutonometr torque specifications miska olejowa kolektor glowica korek spustowy zawias' },
  { u: '/checklista', t: 'Checklista zakupowa PDF', s: 'Darmowa checklista oględzin GMT400 i plan pierwszych 30 dni do pobrania w PDF.', w: 'checklista pdf zakup oględziny pierwsze 30 dni kupno' },
  { u: '/newsletter', t: 'Newsletter GMT400 po polsku', s: 'Raz w miesiącu: nowy przewodnik, pułapka techniczna, część z numerem OE.', w: 'newsletter zapis email wiadomosci miesieczny' },
  { u: '/poradnik-kupujacego', t: 'Poradnik kupującego', s: 'Na co patrzeć przy zakupie GMT400: rdza, rama, silnik, skrzynia, papiery.', w: 'zakup kupno kupic poradnik kupujacego ogledziny rdza rama checklista' },
  { u: '/schematy', t: 'Schematy', s: 'Schematy i punkty masy, bezpieczniki, przekaźniki.', w: 'schemat schematy elektryka masa punkty masy g103 g104 g200 bezpieczniki przekazniki amperaz instalacja elektryczna wiring pinout vcm pcm c1 c2 c3 c4 podcisnienia vacuum evap pompa paliwa passlock kolory przewodow zaplon kolejnosc zaplonu cylindry kopulka crab cap pasek wielorowkowy serpentine napinacz rolka prowadzenie paska' },
  { u: '/vin', t: 'Sprawdź VIN', s: 'Dekodowanie 17-znakowego VIN: marka, model, rocznik, silnik.', w: 'vin dekoder numer nadwozia rocznik silnik fabryka dekodowanie' },
  { u: '/narzedzia/historia-vin', t: 'Historia VIN', s: 'Akcje serwisowe i skargi w bazie NHTSA oraz linki do archiwów aukcji.', w: 'historia vin nhtsa akcje serwisowe recall skargi aukcje raport' },
  { u: '/moj-samochod', t: 'Mój samochód', s: 'Profil auta: model, rocznik, silnik, RPO — dopasowane materiały i przeglądy.', w: 'moj samochod moje auto profil auta garaz pojazd' },
  { u: '/kody-obd', t: 'Kody OBD', s: 'Lista kodów błędów OBD z opisem, przyczynami i pierwszymi krokami.', w: 'kody obd bledy check engine kontrolka skaner obd1 obd2 obdii' },
  { u: '/diagnoza', t: 'Diagnoza objawów', s: 'Od objawu do przyczyny: krok po kroku, co sprawdzić najpierw.', w: 'diagnoza objaw objawy usterka nie odpala stuk wibracje diagnostyka' },
  { u: '/diagnoza/tester-obd2-wartosci', t: 'Tester OBD-II: typowe odczyty na biegu jałowym (Vortec 4.3 / 5.0 / 5.7, 1996–99)', s: 'Typowe odczyty skanera OBD-II na jałowym dla Vortec 1996–99: IAC, TPS, korekty paliwa, MAP, sondy O2.', w: 'diagnoza poradnik gm tester skaner obd2 obdii scan tool typowe wartosci odczyty parametry live data dane biezace bieg jalowy obroty 650 iac kroki tps przepustnica ect temperatura map kpa maf g/s ltft stft korekta paliwa fuel trim block learn blm wyprzedzenie zaplonu knock retard wtrysk ms vortec 4.3 5.0 5.7 l35 l30 l31' },
  { u: '/diagnoza/halas-silnika', t: 'Hałasy silnika: stuki, tykanie, popychacze — jak je rozróżnić (wg GM)', s: 'Jak rozróżnić stuki i tykanie silnika: popychacze, panewki, tłoki, osprzęt; próba sprężania wg GM.', w: 'diagnoza poradnik gm halas halasy stuk stuki stukanie tykanie klekotanie popychacze hydrauliczne szklanki luz zaworowy dzwigienka panewki korbowod tlok klawiszowanie kompresja cisnienie sprezania test mokry uszczelka pod glowica wtryskiwacz 6.5 noise knock tick lifter' },
  { u: '/diagnoza/zuzycie-oleju-wycieki', t: 'Ubywa oleju: zużycie, ciśnienie oleju i szukanie wycieków (wg GM)', s: 'Ile oleju to norma wg GM, kolejność kontroli ciśnienia oleju i metody szukania wycieków.', w: 'diagnoza poradnik gm zuzycie oleju bierze olej ubywa oleju pali olej cisnienie oleju cisnienie oleju manometr kontrolka oleju czujnik cisnienia wyciek oleju plama barwnik uv puder pcv odma uszczelniacze zaworow pierscienie oil consumption leak pressure' },
  { u: '/diagnoza/pasek-osprzetu', t: 'Pasek osprzętu: ćwierkanie, pisk, wycie, spadający pasek (wg GM)', s: 'Ćwierkanie, pisk, wycie i spadanie paska osprzętu: przyczyny i kolejność sprawdzania wg GM.', w: 'diagnoza poradnik gm pasek osprzetu pasek wieloklinowy serpentynowy pisk piszczy cwierkanie cwierka wycie spada pasek napinacz rolka kolo pasowe alternator wspomaganie klimatyzacja sprzeglo wiskotyczne wentylator belt chirp squeal whine' },
  { u: '/diagnoza/detonacja-dieseling', t: 'Detonacja (stuki przy przyspieszaniu), dieseling i strzały — lista kontrolna GM', s: 'Stuki przy przyspieszaniu, praca po wyłączeniu zapłonu i strzały w dolot/wydech — co sprawdzić wg GM.', w: 'diagnoza poradnik gm detonacja spalanie stukowe stuki przy przyspieszaniu dzwonienie metaliczne stuki pinging spark knock oktany liczba oktanowa benzyna 98 czujnik spalania stukowego knock sensor esc nagar dieseling run on silnik pracuje po wylaczeniu zaplonu wtryskiwacz cieknie tbi backfire strzaly w wydech strzela w gaznik' },
  { u: '/diagnoza/przydlawienie-falowanie', t: 'Przydławienie przy ruszaniu i falowanie mocy na stałym gazie — lista kontrolna GM', s: 'Dziura przy dodawaniu gazu i falowanie mocy na stałym gazie — lista kontrolna z instrukcji GM.', w: 'diagnoza poradnik gm przydlawienie przyduszenie zawahanie dziura przy dodawaniu gazu zamula przy ruszaniu hesitation sag stumble falowanie pompowanie szarpanie na stalym gazie tempomat surge chuggle tcc sprzeglo konwertera vss sonda o2 krzem korekta paliwa tps map pochlaniacz evap' },
  { u: '/usterki', t: 'Usterki — lista', s: 'Typowe usterki GMT400 z objawami i rozwiązaniami.', w: 'usterki awarie problemy typowe usterki' },
  { u: '/diy', t: 'DIY / Porady — lista', s: 'Naprawy i porady krok po kroku do zrobienia samemu.', w: 'diy porady naprawa samemu krok po kroku' },
  { u: '/narzedzia', t: 'Narzędzia', s: 'RPO, kody OBD, kalkulator opon, historia VIN, dobór części.', w: 'narzedzia kalkulator dekoder' },
  { u: '/narzedzia/kalkulatory', t: 'Kalkulator opon', s: 'Porównaj opony: średnica, prędkościomierz, przełożenie osi.', w: 'kalkulator opon opony rozmiar srednica predkosciomierz przelozenie felgi kola' },
  { u: '/narzedzia/przelozenia-rpm', t: 'Kalkulator przełożeń i RPM', s: 'Prędkość z obrotów, średnicy opony, biegu i mostu; porównanie konfiguracji.', w: 'kalkulator przelozen rpm obroty predkosc most bieg skrzynia gear ratio' },
  { u: '/narzedzia/czesci', t: 'Dobór części', s: 'Referencyjne informacje o częściach według modelu, rocznika i silnika.', w: 'czesci dobor czesci numer czesci zamienniki parts' },
  { u: '/narzedzia/dane-pojazdu', t: 'Dane pojazdu', s: 'Oficjalne dane pojazdu i specyfikacje.', w: 'dane pojazdu specyfikacja parametry dane techniczne' },
  { u: '/narzedzia/diagnostyka', t: 'Kody błędów — wyszukiwarka', s: 'Sprawdź znaczenie kodu ze skanera i pierwsze czynności.', w: 'diagnostyka kody bledow obd skaner p0300 p0171' },
  { u: '/porady-wlasciciela', t: 'Porady właściciela (tips & tricks)', s: 'Porady z instrukcji GM: 4×4, przyczepa, opony, łańcuchy, pilot, PassLock, bezpieczniki, ALDL, kompresja.', w: 'porady tips tricks triki wskazowki instrukcja obslugi owners manual 4x4 reduktor przyczepa holowanie lancuchy opony rotacja pilot passlock security docieranie tempomat zakopany blizniaki grzalka kompresja aldl' },
  { u: '/dla-wlasciciela', t: 'Dla właściciela w PL', s: 'Rejestracja, przegląd, LPG, światła, żółte tablice, homologacja.', w: 'wlasciciel rejestracja urzad przepisy polska' },
  { u: '/dla-wlasciciela/import', t: 'Import, homologacja i badanie techniczne w PL', s: 'Import auta z USA: dokumenty, badanie techniczne przed rejestracją i opłaty.', w: 'badanie techniczne stacja kontroli pojazdow skp przeglad rejestracyjny homologacja dopuszczenie tdt' },
  { u: '/dla-wlasciciela/zolte-tablice', t: 'Żółte tablice (pojazd zabytkowy)', s: 'Rejestracja GMT400 jako pojazd zabytkowy.', w: 'zolte tablice zabytek pojazd zabytkowy konserwator' },
  { u: '/baza', t: 'Baza wiedzy', s: 'Wszystkie materiały: usterki, DIY, kody, modele.', w: 'baza wiedzy encyklopedia materialy' },
  { u: '/modele', t: 'Modele GMT400', s: 'Tahoe, Suburban, Yukon, C/K, Sierra, Blazer — roczniki i wersje.', w: 'modele nadwozia wersje tahoe suburban yukon blazer sierra silverado ck pickup' },
  { u: '/silniki', t: 'Karty silników i skrzyń GMT400', s: 'Silniki LB4–L65 i skrzynie TH400–NV4500: dane, modele, płyny, usterki, części.', w: 'silniki skrzynie karty rpo lb4 l35 l03 l30 l05 l31 l19 l29 lh6 l49 l56 l65 th400 700r4 4l60e 4l80e sm465 hm290 nv3500 nv4500' },
  { u: '/silniki/4-3-v6-tbi-lb4', t: 'Silnik 4.3 V6 TBI (RPO LB4)', s: 'Bazowy V6 TBI: dane, modele, skrzynie, płyny, typowe usterki i części.', w: 'silnik 4.3 v6 tbi lb4 vortec 4300 karta' },
  { u: '/silniki/4-3-vortec-l35', t: 'Silnik 4.3 Vortec 4300 (RPO L35)', s: 'Vortec 4300 CSFI: dane, modele, spider, płyny, usterki i części.', w: 'silnik 4.3 vortec 4300 l35 csfi spider karta' },
  { u: '/silniki/5-0-v8-tbi-l03', t: 'Silnik 5.0 V8 TBI (RPO L03)', s: 'Mały V8 TBI: dane, modele, skrzynie, płyny, usterki i części.', w: 'silnik 5.0 v8 tbi l03 305 karta' },
  { u: '/silniki/5-0-vortec-l30', t: 'Silnik 5.0 Vortec 5000 (RPO L30)', s: 'Vortec 5000: dane, modele, uszczelka kolektora, spider, płyny i części.', w: 'silnik 5.0 vortec 5000 l30 karta' },
  { u: '/silniki/5-7-v8-tbi-l05', t: 'Silnik 5.7 V8 TBI (RPO L05)', s: 'Klasyczny 350 TBI: dane, modele, skrzynie, płyny, usterki i części.', w: 'silnik 5.7 v8 tbi l05 350 karta' },
  { u: '/silniki/5-7-vortec-l31', t: 'Silnik 5.7 Vortec 5700 (RPO L31)', s: 'Najpopularniejszy silnik GMT400: dane, modele, uszczelka kolektora, spider, CMP retard, płyny i części.', w: 'silnik 5.7 vortec 5700 l31 350 spider kolektor karta' },
  { u: '/silniki/7-4-v8-tbi-l19', t: 'Silnik 7.4 V8 TBI (RPO L19)', s: 'Big-block 454 TBI: dane, modele, skrzynie, płyny, usterki i części.', w: 'silnik 7.4 v8 tbi l19 454 big block karta' },
  { u: '/silniki/7-4-vortec-l29', t: 'Silnik 7.4 Vortec 7400 (RPO L29)', s: 'Vortec 7400: dane, modele, wtryskiwacze, płyny, usterki i części.', w: 'silnik 7.4 vortec 7400 l29 454 karta' },
  { u: '/silniki/6-2-diesel-lh6-ll4', t: 'Silnik 6.2 diesel (RPO LH6 / LL4)', s: 'Wolnossący diesel 6.2: dane, modele, świece żarowe, płyny i usterki.', w: 'silnik 6.2 diesel lh6 ll4 karta' },
  { u: '/silniki/6-5-diesel-l49', t: 'Silnik 6.5 diesel wolnossący (RPO L49)', s: 'Wolnossące 6.5 1994–1995: dane, modele, pojemności, płyny i usterki.', w: 'silnik 6.5 diesel l49 wolnossacy karta' },
  { u: '/silniki/6-5-turbodiesel-l56-l65', t: 'Silnik 6.5 turbodiesel (RPO L56 / L65)', s: '6.5 TD: PMD, dane, modele, płyny, typowe usterki i części.', w: 'silnik 6.5 turbodiesel l56 l65 pmd karta' },
  { u: '/skrzynie/th400-3l80', t: 'Skrzynia TH400 / 3L80 (RPO M40)', s: 'Ciężki automat 3-biegowy: przełożenia, płyn Dexron, modele, silniki i usterki.', w: 'skrzynia th400 3l80 m40 automat karta' },
  { u: '/skrzynie/700r4-4l60', t: 'Skrzynia 700R4 / 4L60 (RPO MD8)', s: 'Automat z linką TV: przełożenia, płyn, modele, silniki i usterki.', w: 'skrzynia 700r4 4l60 md8 linka tv karta' },
  { u: '/skrzynie/4l60-e', t: 'Skrzynia 4L60-E (RPO M30)', s: 'Najczęstszy automat GMT400: przełożenia, płyn, sunshell, sprzęgło 3-4, modele i części.', w: 'skrzynia 4l60e 4l60-e m30 automat sunshell karta' },
  { u: '/skrzynie/4l80-e', t: 'Skrzynia 4L80-E (RPO MT1)', s: 'Mocny automat 2500/3500: przełożenia, płyn, pojemność, modele i usterki.', w: 'skrzynia 4l80e 4l80-e mt1 automat karta' },
  { u: '/skrzynie/sm465', t: 'Skrzynia SM465 (RPO MM4)', s: 'Żeliwny manual 4-biegowy: przełożenia, olej 80W-90, modele i silniki.', w: 'skrzynia sm465 mm4 manual muncie karta' },
  { u: '/skrzynie/hm290-5lm60', t: 'Skrzynia Getrag HM290 / 5LM60 (RPO MG5)', s: 'Wczesny manual 5-biegowy: przełożenia, Synchromesh, modele i silniki.', w: 'skrzynia hm290 5lm60 getrag mg5 manual karta' },
  { u: '/skrzynie/nv3500', t: 'Skrzynia NV3500 (RPO MG5)', s: 'Manual 5-biegowy 1500: przełożenia, Synchromesh 1,98 l, modele i silniki.', w: 'skrzynia nv3500 mg5 manual synchromesh karta' },
  { u: '/skrzynie/nv4500', t: 'Skrzynia NV4500 (RPO MT8 / MW3)', s: 'Ciężki manual: GM 12346190 / SAE 75W-90 GL-4 (Syntorq LT), przełożenia, modele i silniki.', w: 'skrzynia nv4500 mt8 mw3 manual syntorq karta' },
  { u: '/swiat-gmt400', t: 'Świat GMT400', s: 'Historia, ciekawostki i kultura wokół GMT400.', w: 'swiat historia ciekawostki kultura' },
];

const fold = (value: unknown) => String(value ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ł/gi, 'l').toLowerCase().replace(/\s+/g, ' ').trim();
const snippet = (value: unknown, max = 140) => {
  const text = String(value ?? '').replace(/\s+/g, ' ').trim();
  return text.length > max ? `${text.slice(0, max - 1).replace(/\s+\S*$/, '')}…` : text;
};
const body = (parts: unknown[], max = 1200) => fold(parts.filter(Boolean).join(' ')).slice(0, max);
/** Wpisy Notion: unikalne słowa całej treści (bez krótkich spójników), żeby nakładka znajdowała to samo co /szukaj (np. „termostat” w dalszej części opisu), a indeks pozostał lekki. */
const keywords = (parts: unknown[], max = 3200) => {
  const seen = new Set<string>();
  for (const word of fold(parts.filter(Boolean).join(' ')).match(/[a-z0-9][a-z0-9./–-]*[a-z0-9]|[a-z0-9]/g) || []) if (word.length >= 3 || /^\d+$/.test(word)) seen.add(word);
  return [...seen].join(' ').slice(0, max);
};
const ENGINE_CODES = ['L03', 'L05', 'L19', 'L29', 'L30', 'L31', 'L35', 'L56', 'L65', 'LB4', 'LH6', 'LL4'];

type NotionLike = KnowledgeEntry & { id?: string; Modele?: string[] };
const GROUP_BY_TYPE: Record<string, SearchGroup> = { Usterka: 'usterki', Porada: 'diy', 'Kod błędu': 'obd', Model: 'modele' };

export function buildSearchIndex(notion: NotionLike[] | null): SearchIndex {
  const docs: SearchIndexDoc[] = [];
  for (const e of notion ?? []) {
    const { id, Nazwa } = e;
    if (!id || !Nazwa) continue;
    const doc: SearchIndexDoc = {
      g: GROUP_BY_TYPE[e.Typ] ?? 'diy', k: id, t: Nazwa, u: knowledgeHref({ ...e, id, Nazwa }),
      s: snippet(e.Opis || e.Objawy || e.Rozwiązanie),
      b: keywords([e.Typ, e.Model, e.Lata, e.Opis, e.Objawy, e.Rozwiązanie]),
    };
    if (e.Lata) doc.y = e.Lata;
    if (Array.isArray(e.Modele) && e.Modele.length) doc.m = e.Modele;
    if (e.applicability?.model?.length) doc.am = e.applicability.model;
    if (e.applicability?.years?.length) doc.ay = e.applicability.years;
    docs.push(doc);
  }
  for (const e of getObdEntries()) docs.push({ g: 'obd', k: e.href!, t: e.Nazwa, u: e.href!, s: snippet(e.Opis), b: body([e.Typ, e.Opis, e.Objawy], 600), x: 1 });
  for (const e of getGuideEntries()) docs.push({ g: 'poradniki', k: e.href!, t: e.Nazwa, u: e.href!, s: snippet(e.Opis), b: body([e.Typ, e.Opis, e.Slowa], 1500), x: 1 });
  for (const e of getGuideTreeEntries()) docs.push({ g: 'poradniki', k: e.href!, t: e.Nazwa, u: e.href!, s: snippet(e.Opis), b: body([e.Typ, e.Opis, e.Objawy, e.Rozwiązanie, e.Slowa], 1500), x: 1 });
  for (const b of BODY_STYLES) docs.push({ g: 'modele', k: `/modele/${b.id}`, t: b.name, u: `/modele/${b.id}`, s: `${b.from}–${b.to}${b.note ? ` · ${b.note}` : ''}`, b: body(['model nadwozie', b.note]), y: `${b.from}–${b.to}`, m: [b.name] });
  // Szkice poradników (/dla-wlasciciela/…, `draft: true`) zwracają 404 — nie pokazujemy ich w wynikach.
  const isDraftGuide = (u: string) => { const m = /^\/dla-wlasciciela\/([^/]+)$/.exec(u); return !!m && !getGuide(m[1]); };
  const newsletterActive = getNewsletterSignupAction(process.env.NEXT_PUBLIC_BUTTONDOWN_USERNAME) !== null;
  for (const p of SEARCH_PAGES) if (!isDraftGuide(p.u) && (newsletterActive || p.u !== '/newsletter')) docs.push({ g: 'strony', k: p.u, t: p.t, u: p.u, s: snippet(p.s), b: body([p.s, p.w]), x: 1 });
  for (const p of EXTRA_SEARCH_PAGES) docs.push({ g: p.g, k: p.u, t: p.t, u: p.u, s: snippet(p.s), b: body([p.s, p.w]), x: 1 });
  const engines: Record<string, string> = {};
  for (const code of ENGINE_CODES) { const liters = findRpo(code)?.original.match(/(\d\.\d)L/)?.[1]; if (liters) engines[code] = liters; }
  const seenUrls = new Set<string>();
  const uniqueDocs = docs.filter(doc => {
    if (seenUrls.has(doc.u)) return false;
    seenUrls.add(doc.u);
    return true;
  });
  return { version: 1, partial: notion === null, docs: uniqueDocs, engines };
}
