import type { Metadata } from 'next';
import { PowertrainCardLinks } from '../ui/PowertrainSections';
import Link from 'next/link';
import JsonLd from '../ui/JsonLd';
import AffiliateBox from '../ui/AffiliateBox';
import FAQ from '../ui/FAQ';
import PartLink from '../ui/PartLink';
import AccordionSection from '../ui/AccordionSection';
import EntryBadges from '../ui/EntryBadges';
import { DIAG_GUIDES } from '../../lib/diagnosis-guides';
import DiagnozaTool from './DiagnozaTool';
import { getListEntries } from '../../lib/notion-entries';
import { buildMeta } from '../../lib/diagnosis-meta';
import { SYMPTOMS } from '../../lib/diagnosis';

export const metadata: Metadata = {
  title: 'Diagnoza objawów GMT400 — nie odpala, szarpie, Check Engine | Tahoe, Suburban',
  description: 'Wybierz objaw (nie odpala, szarpie, wycieki, skrzynia 4L60-E, hamulce, klima, przegrzewanie). Odpowiedz na 1–2 pytania i zobacz możliwe przyczyny z linkami do usterek i DIY dla GMT400.',
  alternates: { canonical: 'https://www.gmt400.pl/diagnoza' },
  openGraph: {
    type: 'website',
    locale: 'pl_PL',
    siteName: 'GMT400',
    url: 'https://www.gmt400.pl/diagnoza',
    title: 'Diagnoza objawów GMT400',
    description: 'Szybka diagnoza problemów Tahoe, Suburban, Silverado i innych GMT400.',
  },
};

export const dynamic = 'force-static';
export const revalidate = false;

const SYMPTOM_PARTS = [
  { symptom: 'Nie odpala', parts: ['EP381', '41-932', 'D577', 'GF626'], codes: ['P0300', 'P0336'] },
  { symptom: 'Szarpie / gaśnie', parts: ['41-932', '9718D', 'A1300C', 'GF626'], codes: ['P0300', 'P0171', 'P0174'] },
  { symptom: 'Check Engine', parts: ['41-932', '9718D', 'D577'], codes: ['P0300', 'P0171', 'P0440'] },
  { symptom: 'Skrzynia ślizga', parts: ['TF289', 'TOS18663'], codes: ['P0700', 'P0751', 'P0758'] },
  { symptom: 'Przegrzewa się', parts: ['131-113', '252-711'], codes: [] },
  { symptom: 'Stuki w zawieszeniu', parts: ['14D52'], codes: [] },
  { symptom: 'Hałas z kół', parts: ['14D52'], codes: [] },
  { symptom: 'Słabe hamulce', parts: ['14D52'], codes: [] },
  { symptom: 'Wycieki oleju', parts: ['PF52'], codes: [] },
  { symptom: 'Klima nie chłodzi', parts: [], codes: [] },
];

const DIAGNOSTIC_TIPS = [
  { title: 'Zacznij od prostych rzeczy', tip: 'Sprawdź poziom płynów, stan filtrów, napięcie akumulatora. 50% problemów to proste przyczyny.' },
  { title: 'Odczytaj kody OBD', tip: 'Skaner OBD2 pokaże kody błędów. Zapisz je przed czyszczeniem — pomogą w diagnozie.' },
  { title: 'Nie wymieniaj części na oślep', tip: 'Potwierdź usterkę pomiarami. Wymiana sprawnej części nie rozwiąże problemu.' },
  { title: 'Sprawdź połączenia', tip: 'Luźne złącza i skorodowane styki powodują wiele problemów. Sprawdź przed wymianą części.' },
];

const faqItems = [
  {
    question: 'Jak zdiagnozować problem z GMT400?',
    answer: 'Zacznij od objawów: czy auto nie odpala, szarpie, świeci Check Engine? Sprawdź kody OBD (skaner), poziom płynów, stan filtrów. Użyj narzędzia diagnozy na tej stronie — wybierz objaw i odpowiedz na pytania.',
  },
  {
    question: 'Co sprawdzić, gdy auto nie odpala?',
    answer: 'Sprawdź: akumulator (napięcie), rozrusznik (czy kręci), iskrę (świece, cewka), paliwo (pompa, filtr, przekaźnik). W modelach 1996+ odczytaj kody OBD. W starszych sprawdź bezpieczniki i przekaźniki.',
  },
  {
    question: 'Dlaczego świeci Check Engine?',
    answer: 'Check Engine oznacza problem wykryty przez komputer. Odczytaj kod skanerem OBD2. Najczęstsze przyczyny: zużyte świece, problemy z paliwem (mieszanka), czujniki (MAF, O2), problemy z emisjami.',
  },
  {
    question: 'Jak sprawdzić, czy pompa paliwa działa?',
    answer: 'Włącz zapłon (nie kręć) — powinieneś usłyszeć buczenie pompy przez 2–3 sekundy. Jeśli nie, sprawdź bezpiecznik, przekaźnik i zasilanie. Ciśnienie paliwa można zmierzyć manometrem (norma: 60–66 psi dla Vortec).',
  },
];

export default async function Page() {
  const entries = await getListEntries();
  const meta = entries ? buildMeta(entries) : null;
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Objawy w diagnozie GMT400',
    url: 'https://www.gmt400.pl/diagnoza',
    numberOfItems: SYMPTOMS.length,
    itemListElement: SYMPTOMS.map((s, i) => ({ '@type': 'ListItem', position: i + 1, name: s.label })),
  };
  return <>
    <DiagnozaTool initialMeta={meta} />
    <section aria-labelledby="przewodniki-drzewka" className="mx-auto w-full max-w-5xl px-4 pb-8">
      <h2 id="przewodniki-drzewka" className="text-xl font-semibold text-white">Przewodniki krok po kroku (drzewka decyzyjne)</h2>
      <p className="mt-1 max-w-prose text-sm text-neutral-300">Od objawu, przez pomiary, do rozwiązania — z wartościami z manuali GM i numerami części.</p>
      <ul className="mt-4 grid gap-2 sm:grid-cols-2">
        <li>
          <Link href="/poradniki/skrzynia-4l60e" className="flex h-full min-h-11 flex-col justify-center gap-1.5 rounded-xl border border-neutral-800 bg-neutral-900/60 px-4 py-3 text-sm text-silver-100 transition hover:border-silver-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-silver-500">
            <span className="font-semibold">Skrzynia 4L60-E — drzewko decyzyjne</span>
            <span className="text-xs leading-relaxed text-neutral-300">Ślizganie, P1870 i poślizg TCC, tylko trzeci bieg, twarde zmiany, płyn i filtr. Ciśnienie liniowe, solenoidy A/B/PC/TCC, miska, różnice 4L80-E.</span>
            <EntryBadges label="Zakres przewodnika Skrzynia 4L60-E" badges={[{ label: '29 węzłów', tone: 'accent' }, { label: 'M30 · L35/L30/L31' }]} />
          </Link>
        </li>
        <li>
          <Link href="/poradniki/zaplon" className="flex h-full min-h-11 flex-col justify-center gap-1.5 rounded-xl border border-neutral-800 bg-neutral-900/60 px-4 py-3 text-sm text-silver-100 transition hover:border-silver-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-silver-500">
            <span className="font-semibold">Zapłon Vortec 5.7 L31 — drzewko decyzyjne</span>
            <span className="text-xs leading-relaxed text-neutral-300">Nie odpala, wypadanie zapłonów P0300–P0308, gaśnięcie po nagrzaniu, P1345 i cam retard. Testy iskry, kopułka, cewka, ICM, CKP/CMP.</span>
            <EntryBadges label="Zakres przewodnika Zapłon" badges={[{ label: '29 węzłów', tone: 'accent' }, { label: 'L31 · 1996–2000' }]} />
          </Link>
        </li>
        <li>
          <Link href="/poradniki/uszczelki-kolektora" className="flex h-full min-h-11 flex-col justify-center gap-1.5 rounded-xl border border-neutral-800 bg-neutral-900/60 px-4 py-3 text-sm text-silver-100 transition hover:border-silver-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-silver-500">
            <span className="font-semibold">Uszczelki kolektora Vortec — drzewko decyzyjne</span>
            <span className="text-xs leading-relaxed text-neutral-300">Ubytek płynu, wyciek w narożnikach kolektora, płyn w oleju, misfire, przegrzewanie. Test ciśnieniowy, block test, DEX-COOL, momenty 3→12→15 N·m.</span>
            <EntryBadges label="Zakres przewodnika Uszczelki kolektora" badges={[{ label: '29 węzłów', tone: 'accent' }, { label: 'L30/L31 · 1996–2000' }]} />
          </Link>
        </li>
        <li>
          <Link href="/poradniki/chlodzenie" className="flex h-full min-h-11 flex-col justify-center gap-1.5 rounded-xl border border-neutral-800 bg-neutral-900/60 px-4 py-3 text-sm text-silver-100 transition hover:border-silver-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-silver-500">
            <span className="font-semibold">Chłodzenie i przegrzewanie — drzewko decyzyjne</span>
            <span className="text-xs leading-relaxed text-neutral-300">Przegrzewanie w korku i w trasie, brak ogrzewania, ubytek płynu, P0128. Test ciśnieniowy, termostat 87–97 °C, sprzęgło wentylatora, pompa, chłodnica, korek 103 kPa, DEX-COOL.</span>
            <EntryBadges label="Zakres przewodnika Chłodzenie" badges={[{ label: '29 węzłów', tone: 'accent' }, { label: 'L30/L31/L29 · 1996–2000' }]} />
          </Link>
        </li>
        <li>
          <Link href="/poradniki/paliwo-csfi" className="flex h-full min-h-11 flex-col justify-center gap-1.5 rounded-xl border border-neutral-800 bg-neutral-900/60 px-4 py-3 text-sm text-silver-100 transition hover:border-silver-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-silver-500">
            <span className="font-semibold">Paliwo CSFI Vortec — drzewko decyzyjne</span>
            <span className="text-xs leading-relaxed text-neutral-300">Trudny rozruch, misfire, gaśnięcie, kody P0171/P0174 i P0300. Ciśnienie paliwa 60–66 psi, pompa, regulator, filtr, przekaźnik, poppety i konwersja MFI.</span>
            <EntryBadges label="Zakres przewodnika Paliwo CSFI" badges={[{ label: '29 węzłów', tone: 'accent' }, { label: 'L35/L30/L31 · 1996–2000' }]} />
          </Link>
        </li>
        <li>
          <Link href="/poradniki/egr" className="flex h-full min-h-11 flex-col justify-center gap-1.5 rounded-xl border border-neutral-800 bg-neutral-900/60 px-4 py-3 text-sm text-silver-100 transition hover:border-silver-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-silver-500">
            <span className="font-semibold">EGR Vortec — drzewko decyzyjne</span>
            <span className="text-xs leading-relaxed text-neutral-300">Kody P0401/P0404/P1404, nierówny bieg jałowy, gaśnięcie, stukanie. Test zaworu liniowego skanerem, czyszczenie kanałów, wymiana 10→25 N·m, delete uczciwie.</span>
            <EntryBadges label="Zakres przewodnika EGR" badges={[{ label: '29 węzłów', tone: 'accent' }, { label: 'L30/L31/L29 · 1996–2000' }]} />
          </Link>
        </li>
        <li>
          <Link href="/poradniki/rozruch-ladowanie" className="flex h-full min-h-11 flex-col justify-center gap-1.5 rounded-xl border border-neutral-800 bg-neutral-900/60 px-4 py-3 text-sm text-silver-100 transition hover:border-silver-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-silver-500">
            <span className="font-semibold">Rozruch i ładowanie — drzewko decyzyjne</span>
            <span className="text-xs leading-relaxed text-neutral-300">Nie kręci, klika i kręci wolno, akumulator pada na postoju, kontrolka ładowania. Test akumulatora, spadki napięcia 0,5 V, ładowanie 13–16 V, pobór RC/4, masy.</span>
            <EntryBadges label="Zakres przewodnika Rozruch i ładowanie" badges={[{ label: '29 węzłów', tone: 'accent' }, { label: 'L35/L30/L31/L29 · 1996–2000' }]} />
          </Link>
        </li>
        <li>
          <Link href="/poradniki/hamulce-abs" className="flex h-full min-h-11 flex-col justify-center gap-1.5 rounded-xl border border-neutral-800 bg-neutral-900/60 px-4 py-3 text-sm text-silver-100 transition hover:border-silver-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-silver-500">
            <span className="font-semibold">Hamulce i ABS — drzewko decyzyjne</span>
            <span className="text-xs leading-relaxed text-neutral-300">Miękki pedał, opadanie pedału, kontrolki BRAKE/ABS, ściąganie, postojowy. Skok pedału 80/110 mm, odpowietrzanie i ABS bleed, kody C0xxx, DOT 3.</span>
            <EntryBadges label="Zakres przewodnika Hamulce i ABS" badges={[{ label: '29 węzłów', tone: 'accent' }, { label: 'ABS 4WAL · JB/JD' }]} />
          </Link>
        </li>
        <li>
          <Link href="/poradniki/naped-4x4" className="flex h-full min-h-11 flex-col justify-center gap-1.5 rounded-xl border border-neutral-800 bg-neutral-900/60 px-4 py-3 text-sm text-silver-100 transition hover:border-silver-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-silver-500">
            <span className="font-semibold">Napęd 4x4 NVG 246 — drzewko decyzyjne</span>
            <span className="text-xs leading-relaxed text-neutral-300">Brak napędu na przód, przyciski migają, SERVICE 4WD, AUTO nie koryguje poślizgu. Kody C03xx, enkoder, siłownik mostu, płyn AutoTrak II.</span>
            <EntryBadges label="Zakres przewodnika Napęd 4x4" badges={[{ label: '29 węzłów', tone: 'accent' }, { label: 'NVG 246 · NP8 · AUTO' }]} />
          </Link>
        </li>
        <li>
          <Link href="/poradniki/tylny-most" className="flex h-full min-h-11 flex-col justify-center gap-1.5 rounded-xl border border-neutral-800 bg-neutral-900/60 px-4 py-3 text-sm text-silver-100 transition hover:border-silver-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-silver-500">
            <span className="font-semibold">Tylny most i G80 Gov-Loc — drzewko decyzyjne</span>
            <span className="text-xs leading-relaxed text-neutral-300">Jedno koło się kręci, wycie z tyłu, wyciek, jaki mam most i przełożenie. G80 bez friction modifier, swap 14-bolt SF, hałasy drive/float/coast.</span>
            <EntryBadges label="Zakres przewodnika Tylny most i G80" badges={[{ label: '29 węzłów', tone: 'accent' }, { label: '10-bolt · 14-bolt · G80' }]} />
          </Link>
        </li>
        <li>
          <Link href="/poradniki/konwersja-mpfi" className="flex h-full min-h-11 flex-col justify-center gap-1.5 rounded-xl border border-neutral-800 bg-neutral-900/60 px-4 py-3 text-sm text-silver-100 transition hover:border-silver-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-silver-500">
            <span className="font-semibold">Konwersja CSFI→MPFI — drzewko decyzyjne</span>
            <span className="text-xs leading-relaxed text-neutral-300">Czy poppety są winne, który zestaw wybrać i jak go zamontować. Pomiary, TSB 00-06-04-003B, momenty 5→10 N·m, rozruch i skan po montażu.</span>
            <EntryBadges label="Zakres przewodnika Konwersja CSFI MPFI" badges={[{ label: '29 węzłów', tone: 'accent' }, { label: 'L35/L30/L31 · 1996–2000' }]} />
          </Link>
        </li>
        <li>
          <Link href="/poradniki/wnetrze" className="flex h-full min-h-11 flex-col justify-center gap-1.5 rounded-xl border border-neutral-800 bg-neutral-900/60 px-4 py-3 text-sm text-silver-100 transition hover:border-silver-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-silver-500">
            <span className="font-semibold">Wnętrze — drzewko decyzyjne</span>
            <span className="text-xs leading-relaxed text-neutral-300">Pęknięta deska, kolor ze SPID, fotele, panele, podsufitka, dywan. Nakładka czy LMC 39-2442/39-2443, SIR, momenty 55 N·m.</span>
            <EntryBadges label="Zakres przewodnika Wnętrze" badges={[{ label: '29 węzłów', tone: 'accent' }, { label: 'Deska · SPID · SIR' }]} />
          </Link>
        </li>
        <li>
          <Link href="/poradniki/drzwi" className="flex h-full min-h-11 flex-col justify-center gap-1.5 rounded-xl border border-neutral-800 bg-neutral-900/60 px-4 py-3 text-sm text-silver-100 transition hover:border-silver-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-silver-500">
            <span className="font-semibold">Opadające drzwi — drzewko decyzyjne</span>
            <span className="text-xs leading-relaxed text-neutral-300">Drzwi opadają, grzechoczą, nie trzymają pozycji. Sworznie i tuleje, rolka i sprężyna, zamek i striker, zawiasy spawane, szczeliny z manuala.</span>
            <EntryBadges label="Zakres przewodnika Opadające drzwi" badges={[{ label: '29 węzłów', tone: 'accent' }, { label: 'Zawiasy · striker · zamek' }]} />
          </Link>
        </li>
        <li>
          <Link href="/poradniki/zamiennosc" className="flex h-full min-h-11 flex-col justify-center gap-1.5 rounded-xl border border-neutral-800 bg-neutral-900/60 px-4 py-3 text-sm text-silver-100 transition hover:border-silver-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-silver-500">
            <span className="font-semibold">Zamienność części — drzewko decyzyjne</span>
            <span className="text-xs leading-relaxed text-neutral-300">Czy część z innego rocznika/modelu pasuje? VIN i SPID/RPO, numer OE, epoki TBI/1995/Vortec, werdykt: pasuje, z przeróbką, nie pasuje, zweryfikuj numer.</span>
            <EntryBadges label="Zakres przewodnika Zamienność części" badges={[{ label: '29 węzłów', tone: 'accent' }, { label: '1988–2000 · VIN/RPO' }]} />
          </Link>
        </li>
        <li>
          <Link href="/poradniki/gdzie-kupic" className="flex h-full min-h-11 flex-col justify-center gap-1.5 rounded-xl border border-neutral-800 bg-neutral-900/60 px-4 py-3 text-sm text-silver-100 transition hover:border-silver-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-silver-500">
            <span className="font-semibold">Gdzie kupić części — drzewko decyzyjne</span>
            <span className="text-xs leading-relaxed text-neutral-300">Numer OE, VIN/RPO, sklepy PL/EU/USA, status RockAuto, cło/VAT ogólnie, zwroty i czerwone flagi sprzedawcy.</span>
            <EntryBadges label="Zakres przewodnika Gdzie kupić części" badges={[{ label: '29 węzłów', tone: 'accent' }, { label: 'PL · EU · USA' }]} />
          </Link>
        </li>
        <li>
          <Link href="/poradniki/hvac" className="flex h-full min-h-11 flex-col justify-center gap-1.5 rounded-xl border border-neutral-800 bg-neutral-900/60 px-4 py-3 text-sm text-silver-100 transition hover:border-silver-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-silver-500">
            <span className="font-semibold">HVAC — drzewko decyzyjne</span>
            <span className="text-xs leading-relaxed text-neutral-300">Klika pod deską, powietrze tylko na szybę, nie grzeje, nie chłodzi, dmuchawa tylko na HI. Siłowniki klap, nagrzewnica, parownik, rezystor, tylny układ C69.</span>
            <EntryBadges label="Zakres przewodnika HVAC" badges={[{ label: '29 węzłów', tone: 'accent' }, { label: 'Siłowniki · nagrzewnica · parownik' }]} />
          </Link>
        </li>
        <li>
          <Link href="/poradniki/swiatla-4hi" className="flex h-full min-h-11 flex-col justify-center gap-1.5 rounded-xl border border-neutral-800 bg-neutral-900/60 px-4 py-3 text-sm text-silver-100 transition hover:border-silver-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-silver-500">
            <span className="font-semibold">Światła 4-Hi — drzewko decyzyjne</span>
            <span className="text-xs leading-relaxed text-neutral-300">Mijania razem z drogowymi: jeden przekaźnik albo pełna wiązka. Obwody 11/12, masy G112/G113, HB3/HB4, DRL, homologacja w Polsce.</span>
            <EntryBadges label="Zakres przewodnika Światła 4-Hi" badges={[{ label: '29 węzłów', tone: 'accent' }, { label: '9005/9006 · przekaźnik' }]} />
          </Link>
        </li>
        <li>
          <Link href="/poradniki/kierownica-zawieszenie" className="flex h-full min-h-11 flex-col justify-center gap-1.5 rounded-xl border border-neutral-800 bg-neutral-900/60 px-4 py-3 text-sm text-silver-100 transition hover:border-silver-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-silver-500">
            <span className="font-semibold">Kierownica i zawieszenie — drzewko decyzyjne</span>
            <span className="text-xs leading-relaxed text-neutral-300">Luz na kierownicy, auto pływa, ściąga, stuka, zjada opony. Test dry park, pitman/idler, drążki, sworznie, rag joint, geometria i momenty z manuala.</span>
            <EntryBadges label="Zakres przewodnika Kierownica i zawieszenie" badges={[{ label: '29 węzłów', tone: 'accent' }, { label: '1988–2000 · dry park' }]} />
          </Link>
        </li>
        <li>
          <Link href="/poradniki/pcm-0411" className="flex h-full min-h-11 flex-col justify-center gap-1.5 rounded-xl border border-neutral-800 bg-neutral-900/60 px-4 py-3 text-sm text-silver-100 transition hover:border-silver-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-silver-500">
            <span className="font-semibold">Swap PCM 0411 — drzewko decyzyjne</span>
            <span className="text-xs leading-relaxed text-neutral-300">PCM 12200411 zamiast Black Box 1996–2000: czy warto, własna tabela pinów z manuali GM, kalibracja, Passlock i CKP learn P1336.</span>
            <EntryBadges label="Zakres przewodnika Swap PCM 0411" badges={[{ label: '29 węzłów', tone: 'accent' }, { label: '12200411 · 1996–2000' }]} />
          </Link>
        </li>
        <li>
          <Link href="/poradniki/wycieraczki" className="flex h-full min-h-11 flex-col justify-center gap-1.5 rounded-xl border border-neutral-800 bg-neutral-900/60 px-4 py-3 text-sm text-silver-100 transition hover:border-silver-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-silver-500">
            <span className="font-semibold">Wycieraczki — drzewko decyzyjne</span>
            <span className="text-xs leading-relaxed text-neutral-300">Parkują gdzie popadnie, nie wyłączają się, brak trybu przerywanego i spryskiwacza. Zimne luty płytki pulse board: przelutowanie zamiast wymiany, pomiary pinów, warianty 1988–1990 i 1991+.</span>
            <EntryBadges label="Zakres przewodnika Wycieraczki" badges={[{ label: '29 węzłów', tone: 'accent' }, { label: 'Pulse board · zimne luty' }]} />
          </Link>
        </li>
        <li>
          <Link href="/poradniki/przewody-chlodnicy-oleju" className="flex h-full min-h-11 flex-col justify-center gap-1.5 rounded-xl border border-neutral-800 bg-neutral-900/60 px-4 py-3 text-sm text-silver-100 transition hover:border-silver-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-silver-500">
            <span className="font-semibold">Przewody chłodnicy oleju — drzewko decyzyjne</span>
            <span className="text-xs leading-relaxed text-neutral-300">Plama pod przodem, wycieki na zagniotach, plastikowe klipsy szybkozłączy, nagła utrata ciśnienia. Przewody fabryczne, AN/PTFE albo delete z konsekwencjami przy holowaniu.</span>
            <EntryBadges label="Zakres przewodnika przewodów chłodnicy oleju" badges={[{ label: '29 węzłów', tone: 'accent' }, { label: 'Zagnioty · klipsy · AN/PTFE · delete' }]} />
          </Link>
        </li>
        <li>
          <Link href="/poradniki/drac-vssb" className="flex h-full min-h-11 flex-col justify-center gap-1.5 rounded-xl border border-neutral-800 bg-neutral-900/60 px-4 py-3 text-sm text-silver-100 transition hover:border-silver-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-silver-500">
            <span className="font-semibold">DRAC/VSSB — drzewko decyzyjne i kalkulator DIP</span>
            <span className="text-xs leading-relaxed text-neutral-300">Licznik kłamie po zmianie opon lub mostu. Kalkulator DIP 1992–1995, licznik 88–91, PCM 96+, test czujnika VSS i korekta GPS.</span>
            <EntryBadges label="Zakres przewodnika DRAC VSSB" badges={[{ label: '29 węzłów', tone: 'accent' }, { label: 'Kalkulator DIP · VSS · GPS' }]} />
          </Link>
        </li>
        <li>
          <Link href="/poradniki/korozja-progow" className="flex h-full min-h-11 flex-col justify-center gap-1.5 rounded-xl border border-neutral-800 bg-neutral-900/60 px-4 py-3 text-sm text-silver-100 transition hover:border-silver-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-silver-500">
            <span className="font-semibold">Korozja progów — drzewko decyzyjne</span>
            <span className="text-xs leading-relaxed text-neutral-300">Bąble pod lakierem, miękki próg i narożnik kabiny, woda w kabinie, ocena przed zakupem. Panele Sherman/OER, spawanie, wosk do profili, drożne dreny.</span>
            <EntryBadges label="Zakres przewodnika Korozja progów" badges={[{ label: '29 węzłów', tone: 'accent' }, { label: 'Progi · narożniki · zima' }]} />
          </Link>
        </li>
        <li>
          <Link href="/poradniki/felgi-opony" className="flex h-full min-h-11 flex-col justify-center gap-1.5 rounded-xl border border-neutral-800 bg-neutral-900/60 px-4 py-3 text-sm text-silver-100 transition hover:border-silver-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-silver-500">
            <span className="font-semibold">Felgi i opony — drzewko decyzyjne</span>
            <span className="text-xs leading-relaxed text-neutral-300">Rozmiar fabryczny ze SPID, ET i backspacing, 285 bez lifta, ocieranie przy skręcie. Moment kół 170 N·m, ciśnienia, rotacja.</span>
            <EntryBadges label="Zakres przewodnika Felgi i opony" badges={[{ label: '29 węzłów', tone: 'accent' }, { label: '6×139,7 · M14×1,5' }]} />
          </Link>
        </li>
        <li>
          <Link href="/poradniki/tuning" className="flex h-full min-h-11 flex-col justify-center gap-1.5 rounded-xl border border-neutral-800 bg-neutral-900/60 px-4 py-3 text-sm text-silver-100 transition hover:border-silver-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-silver-500">
            <span className="font-semibold">Tuning — drzewko decyzyjne</span>
            <span className="text-xs leading-relaxed text-neutral-300">Vortec i TBI bez mitów: PCM tune Black Box vs 0411, wałek i limit wzniosu głowic, headers, dolot, głowice, kompresor/turbo, chip-boxy i przepisy PL.</span>
            <EntryBadges label="Zakres przewodnika Tuning" badges={[{ label: '29 węzłów', tone: 'accent' }, { label: 'L31 · L05 · 0411' }]} />
          </Link>
        </li>
        <li>
          <Link href="/poradniki/ls-swap" className="flex h-full min-h-11 flex-col justify-center gap-1.5 rounded-xl border border-neutral-800 bg-neutral-900/60 px-4 py-3 text-sm text-silver-100 transition hover:border-silver-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-silver-500">
            <span className="font-semibold">LS swap — drzewko decyzyjne</span>
            <span className="text-xs leading-relaxed text-neutral-300">Dawca 4.8/5.3/6.0, skrzynia, mocowania, wiązka i PCM, paliwo 58 psi, zegary. Koszty USD/PLN i formalności w Polsce.</span>
            <EntryBadges label="Zakres przewodnika LS swap" badges={[{ label: '29 węzłów', tone: 'accent' }, { label: '5.3 · 6.0 · 4L60-E/4L80-E' }]} />
          </Link>
        </li>
        <li>
          <Link href="/poradniki/tips-tricks" className="flex h-full min-h-11 flex-col justify-center gap-1.5 rounded-xl border border-neutral-800 bg-neutral-900/60 px-4 py-3 text-sm text-silver-100 transition hover:border-silver-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-silver-500">
            <span className="font-semibold">Tips &amp; tricks — drzewko decyzyjne</span>
            <span className="text-xs leading-relaxed text-neutral-300">Ukryte funkcje kabiny, tanie naprawy najpierw (masy, klemy, ICM, ECM-B), zestaw do wożenia, zima w Polsce i PassLock relearn bez obchodzenia zabezpieczenia.</span>
            <EntryBadges label="Zakres przewodnika Tips & tricks" badges={[{ label: '29 węzłów', tone: 'accent' }, { label: 'DOME OVERRIDE · ICM · PassLock' }]} />
          </Link>
        </li>
      </ul>
    </section>
    <section data-testid="diag-guides" aria-labelledby="poradniki-gm" className="mx-auto w-full max-w-5xl px-4 pb-8">
      <h2 id="poradniki-gm" className="text-xl font-semibold text-white">Poradniki diagnostyczne z instrukcji GM</h2>
      <p className="mt-1 max-w-prose text-sm text-neutral-300">Typowe odczyty testera, hałasy, olej, pasek, detonacja i falowanie — kolejność kontroli według instrukcji serwisowych, opisana własnymi słowami, ze stronami źródła.</p>
      <ul className="mt-4 grid gap-2 sm:grid-cols-2">
        {DIAG_GUIDES.map(g => <li key={g.slug}><Link href={`/diagnoza/${g.slug}`} className="flex h-full min-h-11 flex-col justify-center gap-1.5 rounded-xl border border-neutral-800 bg-neutral-900/60 px-4 py-3 text-sm text-silver-100 transition hover:border-silver-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-silver-500"><span className="font-semibold">{g.title}</span><span className="line-clamp-2 text-xs leading-relaxed text-neutral-300">{g.summary}</span><EntryBadges label={`Źródła poradnika ${g.title}`} badges={[{ label: `Źródła GM: ${g.sources.length}`, tone: 'accent' }]} /></Link></li>)}
      </ul>
    </section>
    <div className="mx-auto max-w-3xl px-4 pb-20">
      <AccordionSection title="Objawy i części" defaultOpen>
        <p className="mb-3 text-sm text-neutral-400">Kliknij numer części, aby wyszukać na Amazonie. Kliknij kod, aby zobaczyć szczegóły.</p>
        <div className="space-y-3">
          {SYMPTOM_PARTS.map(item => (
            <div key={item.symptom} className="rounded-lg border border-white/10 bg-neutral-800 p-3">
              <h3 className="font-semibold text-silver-200">{item.symptom}</h3>
              {item.parts.length > 0 && (
                <div className="mt-2 flex flex-wrap gap-2">
                  {item.parts.map(part => <PartLink key={part} partNumber={part} />)}
                </div>
              )}
              {item.codes.length > 0 && (
                <div className="mt-2 flex flex-wrap gap-2">
                  {item.codes.map(code => (
                    <Link key={code} href={`/kody-obd/${code.toLowerCase()}`} className="inline-flex min-h-11 items-center rounded bg-neutral-700 px-3 py-1 text-xs text-silver-300 hover:bg-neutral-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-silver-400">
                      {code}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </AccordionSection>

      <AccordionSection title="Wskazówki diagnostyczne">
        <div className="grid gap-3 sm:grid-cols-2">
          {DIAGNOSTIC_TIPS.map(item => (
            <div key={item.title} className="rounded-lg border border-white/10 bg-neutral-800 p-3">
              <h3 className="font-semibold text-silver-200">{item.title}</h3>
              <p className="mt-1 text-sm text-neutral-300">{item.tip}</p>
            </div>
          ))}
        </div>
      </AccordionSection>

      <AccordionSection title="Części do diagnostyki">
        <ul className="space-y-2 text-neutral-300">
          <li className="flex items-center gap-2">Świece zapłonowe: <PartLink partNumber="41-932" /></li>
          <li className="flex items-center gap-2">Przewody zapłonowe: <PartLink partNumber="9718D" /></li>
          <li className="flex items-center gap-2">Cewka zapłonowa: <PartLink partNumber="D577" /></li>
          <li className="flex items-center gap-2">Pompa paliwa: <PartLink partNumber="EP381" /></li>
          <li className="flex items-center gap-2">Filtr paliwa: <PartLink partNumber="GF626" /></li>
          <li className="flex items-center gap-2">Filtr powietrza: <PartLink partNumber="A1300C" /></li>
          <li className="flex items-center gap-2">Termostat: <PartLink partNumber="131-113" /></li>
          <li className="flex items-center gap-2">Pompa wody: <PartLink partNumber="252-711" /></li>
          <li className="flex items-center gap-2">Klocki hamulcowe: <PartLink partNumber="14D52" /></li>
          <li className="flex items-center gap-2">Filtr ATF: <PartLink partNumber="TF289" /></li>
        </ul>
      </AccordionSection>

      <AccordionSection title="Narzędzia do diagnostyki">
        <AffiliateBox
          title=""
          items={[
            { name: 'Skaner OBD2', search: 'OBD2 scanner' },
            { name: 'Multimetr', search: 'digital multimeter' },
            { name: 'Manometr paliwa', search: 'fuel pressure gauge' },
            { name: 'Lampa stroboskopowa', search: 'timing light' },
            { name: 'Termometr laserowy', search: 'infrared thermometer' },
          ]}
        />
      </AccordionSection>

      <PowertrainCardLinks />

      <AccordionSection title="Częste pytania">
        <FAQ items={faqItems} />
      </AccordionSection>
    </div>
    <JsonLd data={jsonLd} />
  </>;
}
