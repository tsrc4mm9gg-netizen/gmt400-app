import type { Metadata } from 'next';
import { PowertrainCardLinks } from '../ui/PowertrainSections';
import Link from 'next/link';
import { OBD_CODES, searchObdCodes } from '@/lib/obd-codes';
import RandomCodeLink from './random-code-link';
import Breadcrumbs from '../ui/Breadcrumbs';
import AffiliateBox from '../ui/AffiliateBox';
import FAQ from '../ui/FAQ';
import PartLink from '../ui/PartLink';
import AccordionSection from '../ui/AccordionSection';
import { Badge } from '../../components/ui/badge';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { StatusNotice } from '../../components/ui/status-notice';

import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Kody błędów GMT400 — silnik, skrzynia, ABS, poduszki | Tahoe, Suburban, Silverado',
  description: 'Baza kodów OBD-II dla Chevrolet Tahoe, Suburban, Silverado i GMC GMT400 (1996+). Znaczenie kodu, typowe przyczyny i co sprawdzić najpierw.',
  alternates: { canonical: 'https://www.gmt400.pl/kody-obd' },
  openGraph: {
    type: 'website',
    locale: 'pl_PL',
    siteName: 'GMT400',
    url: 'https://www.gmt400.pl/kody-obd',
    title: 'Kody OBD GMT400',
    description: 'Objaśnienia kodów diagnostycznych dla Tahoe, Suburban i Silverado.',
  },
}, { path: '/kody-obd', type: 'website' });

const systemFilters = ['Silnik benzynowy 5.0/5.7', 'Silnik benzynowy 7.4', 'Diesel 6.5', 'Skrzynia 4L60-E', 'Skrzynia 4L80-E', 'ABS', 'Poduszki powietrzne SIR', 'Skrzynia rozdzielcza NVG 246', 'Immobilizer Passlock', 'Wspomaganie EVO', 'Komunikacja Class 2'];

const systemCounts = Object.fromEntries(
  systemFilters.map(system => [
    system,
    OBD_CODES.filter(code => code.systems.includes(system)).length
  ])
);

const CODE_PARTS = [
  { code: 'P0300', name: 'Wypadanie zapłonu', parts: ['41-932', '9718Q', 'D577'] },
  { code: 'P0171', name: 'Uboga mieszanka', parts: ['A1300C', 'GF652', 'EP381'] },
  { code: 'P0174', name: 'Uboga mieszanka (bank 2)', parts: ['A1300C', 'GF652'] },
  { code: 'P0440', name: 'EVAP', parts: [] },
  { code: 'P0442', name: 'Mały wyciek EVAP', parts: [] },
  { code: 'P0700', name: 'Skrzynia biegów', parts: ['TF289'] },
  { code: 'P0751', name: 'Elektrozawór 1/2', parts: ['TF289'] },
  { code: 'P0758', name: 'Elektrozawór 2/3', parts: ['TF289'] },
  { code: 'P0128', name: 'Termostat', parts: ['131-113'] },
  { code: 'P0420', name: 'Katalizator', parts: [] },
];

const TIPS = [
  { title: 'Przed odczytem', tip: 'Upewnij się, że akumulator jest naładowany (min. 12V). Słaby akumulator może powodować fałszywe kody.' },
  { title: 'Podczas odczytu', tip: 'Zapisz wszystkie kody przed czyszczeniem. Niektóre kody wymagają kilku cykli jazdy, aby się potwierdzić.' },
  { title: 'Po odczycie', tip: 'Nie czyść kodów przed naprawą. Sprawdź dane live (wartości czujników). Potwierdź diagnozę pomiarami.' },
];

const faqItems = [
  {
    question: 'Jak odczytać kody OBD w GMT400?',
    answer: 'W modelach 1996+ (OBD-II) użyj skanera OBD2 podłączonego do gniazda 16-pin. W starszych (1988–1995, OBD-I) zwrzyj piny A–B w złączu ALDL 12-pin i odczytaj migającą lampkę Check Engine.',
  },
  {
    question: 'Co oznacza kod P0300?',
    answer: 'P0300 to losowe/wielo-cylindrowe wypadanie zapłonu. Przyczyny: zużyte świece, przewody, cewka, problemy z paliwem lub kompresją. Sprawdź najpierw świece i przewody.',
  },
  {
    question: 'Czy kody OBD zawsze oznaczają usterkę?',
    answer: 'Nie. Kody wskazują na problem wykryty przez komputer, ale nie zawsze oznaczają uszkodzoną część. Mogą być spowodowane luźnym złączem, niskim napięciem akumulatora lub tymczasowym problemem. Zawsze potwierdź diagnozę pomiarami.',
  },
  {
    question: 'Jak wyczyścić kody OBD?',
    answer: 'Skanerem OBD2 (opcja Clear Codes) lub przez odłączenie akumulatora na 15 minut. Uwaga: wyczyszczenie kodów bez naprawy usterki spowoduje ich powrót. Niektóre kody wymagają kilku cykli jazdy, aby się potwierdzić.',
  },
];

export default function ObdCodesPage({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  return searchParams.then(({ q }) => {
    const query = q || '';
    const results = searchObdCodes(query);
    const activeSystemCount = systemCounts[query];
    return (
      <div className="mx-auto max-w-5xl px-4 py-8 pb-28">
        <Breadcrumbs className="mb-2" items={[{ label: 'Kody OBD' }]} />
        <header className="mb-6">
          <p className="text-sm uppercase tracking-wide text-silver-400">Diagnostyka</p>
          <h1 className="mt-1 text-3xl font-bold text-white">Kody błędów GMT400 — {OBD_CODES.length} kart (1996+)</h1>
          <p className="mt-3 max-w-2xl text-neutral-300">Komplet kodów DTC z manuali GM C/K Truck 1999 (silnik, skrzynia, ABS, poduszki, napęd 4x4, immobilizer) oraz kody występujące tylko w manualach 1996/1997. Każda karta: objawy, przyczyny, kolejność testów, grafika układu i źródło z tomem oraz stroną manuala. Kody 1988–1995 (OBD-I) są na osobnej stronie. Przed wymianą części potwierdź usterkę pomiarami.</p>
          <p className="mt-3 max-w-2xl text-neutral-300">Wybierz system, aby zawęzić listę kodów.</p>
          <p className="mt-3 max-w-2xl text-neutral-300">
            <Link href="/kody-obd/mode-06" className="inline-flex min-h-11 items-center font-semibold text-amber-200 underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400">
              Mode $06 — progi monitorów GM (przy jakiej wartości PCM zgłasza kod) →
            </Link>
          </p>
          <nav aria-label="Filtry systemów" className="mt-4">
            <ul className="flex flex-wrap gap-2">
              {systemFilters.map(system => {
                const isActive = query === system;
                return (
                  <li key={system}>
                    <Link href={`/kody-obd?q=${encodeURIComponent(system)}`} aria-current={isActive ? 'page' : undefined} className={`inline-flex min-h-11 items-center rounded-md border px-4 py-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-silver-500 ${isActive ? 'border-silver-600 bg-silver-600 font-semibold text-neutral-950' : 'border-white/20 bg-neutral-950 text-silver-400'}`}>{system} — <span className="tech-num font-mono">{systemCounts[system]}</span><span className="sr-only">kodów</span>{isActive && <span className="sr-only">(aktywny filtr)</span>}</Link>
                  </li>
                );
              })}
            </ul>
          </nav>
        </header>

        <AccordionSection title="Najczęstsze kody i części" defaultOpen>
          <p className="mb-3 text-sm text-neutral-400">Kliknij numer części, aby wyszukać na Amazonie.</p>
          <div className="space-y-3">
            {CODE_PARTS.map(item => (
              <div key={item.code} className="rounded-lg border border-white/10 bg-neutral-800 p-3">
                <div className="flex items-center gap-2">
                  <Link href={`/kody-obd/${item.code.toLowerCase()}`} aria-label={`Kod ${item.code}`}><Badge variant="accent" className="tech-num text-sm font-bold">{item.code}</Badge></Link>
                  <span className="text-neutral-400">— {item.name}</span>
                </div>
                {item.parts.length > 0 && (
                  <div className="mt-2 flex flex-wrap gap-2">
                    {item.parts.map(part => <PartLink key={part} partNumber={part} />)}
                  </div>
                )}
              </div>
            ))}
          </div>
        </AccordionSection>

        <AccordionSection title="Wskazówki odczytu kodów">
          <div className="space-y-3">
            {TIPS.map(item => (
              <div key={item.title} className="rounded-lg border border-white/10 bg-neutral-800 p-3">
                <h3 className="font-semibold text-silver-200">{item.title}</h3>
                <p className="mt-1 text-sm text-neutral-300">{item.tip}</p>
              </div>
            ))}
          </div>
        </AccordionSection>

        <AccordionSection title="Części do kodów OBD">
          <ul className="space-y-2 text-neutral-300">
            <li className="flex items-center gap-2">Świece (P0300): <PartLink partNumber="41-932" /></li>
            <li className="flex items-center gap-2">Przewody zapłonowe V8 Vortec 1996–1999: <PartLink partNumber="9718Q" /></li>
            <li className="flex items-center gap-2">Cewka zapłonowa: <PartLink partNumber="D577" /></li>
            <li className="flex items-center gap-2">Filtr powietrza (P0171): <PartLink partNumber="A1300C" /></li>
            <li className="flex items-center gap-2">Filtr paliwa: <PartLink partNumber="GF652" /></li>
            <li className="flex items-center gap-2">Pompa paliwa: <PartLink partNumber="EP381" /></li>
            <li className="flex items-center gap-2">Termostat (P0128): <PartLink partNumber="131-113" /></li>
            <li className="flex items-center gap-2">Filtr ATF (P0700): <PartLink partNumber="TF289" /></li>
          </ul>
        </AccordionSection>

        <AccordionSection title="Do odczytu kodów">
          <AffiliateBox
            title=""
            items={[
              { name: 'Skaner OBD2 Bluetooth', search: 'OBD2 scanner Bluetooth' },
              { name: 'Skaner OBD2 z wyświetlaczem', search: 'OBD2 scanner handheld' },
              { name: 'Multimetr', search: 'digital multimeter' },
            ]}
          />
        </AccordionSection>

        <AccordionSection title="OBD-I czy OBD-II?">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <h3 className="font-semibold text-silver-400">OBD-I (1988–1995)</h3>
              <ul className="mt-2 list-disc pl-5 text-neutral-300">
                <li>Złącze ALDL 12-pin</li>
                <li>Odczyt: zwarcie pinów A–B, miganie lampki „Check Engine”</li>
                <li>Kod 12 = tryb diagnostyczny</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-silver-400">OBD-II (1996+)</h3>
              <ul className="mt-2 list-disc pl-5 text-neutral-300">
                <li>Gniazdo diagnostyczne 16-pin</li>
                <li>Odczyt skanerem OBD-II</li>
                <li>Kody P0xxx</li>
              </ul>
            </div>
          </div>
        </AccordionSection>

        <form role="search" className="mb-6 flex flex-wrap gap-3">
          <label htmlFor="obd-search" className="sr-only">Szukaj kodu OBD</label>
          <Input mono id="obd-search" name="q" type="search" defaultValue={query} placeholder="Szukaj kodu lub systemu, np. P0300" className="min-h-12 min-w-0 flex-1 px-4 py-3" />
          <Button type="submit" variant="primary" size="lg" className="px-5">Filtruj</Button>
          <RandomCodeLink />
        </form>
        {query && <p className="mb-4 text-sm text-neutral-400">Aktywny filtr: <strong className="text-neutral-200">{query}</strong>{typeof activeSystemCount === 'number' && <> · {activeSystemCount} kodów</>} · <Link href="/kody-obd" className="text-silver-400 underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-silver-500">Wyczyść filtr</Link></p>}
        <p className="mb-4 text-sm text-neutral-400">Wyświetlanie {results.length} z {OBD_CODES.length} kodów.</p>
        <ul className="grid gap-4 sm:grid-cols-2">
          {results.map(item => (
            <li key={item.code} className="rounded-lg border border-white/10 bg-[#0c1b30] p-4">
              <Link href={`/kody-obd/${item.code.toLowerCase()}`} aria-label={`Kod ${item.code}`} className="inline-flex min-h-11 items-center"><Badge variant="accent" className="tech-num text-base font-bold">{item.code}</Badge></Link>
              <p className="mt-1 text-neutral-200">{item.title}</p>
              <p className="mt-2 text-xs uppercase tracking-wide text-neutral-400">{item.systems.join(' · ')}</p>
            </li>
          ))}
        </ul>
        {!results.length && query && <StatusNotice className="p-4">Brak wyników dla filtra: <strong className="text-neutral-200">{query}</strong>. <Link href="/kody-obd" className="text-silver-400 underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-silver-500">Wyczyść filtr</Link>, aby zobaczyć wszystkie kody.</StatusNotice>}
        {!results.length && !query && <StatusNotice className="p-4">Brak wyników. Spróbuj samego kodu, np. „P0300”, albo krótszej frazy.</StatusNotice>}

        <PowertrainCardLinks />

        <AccordionSection title="Częste pytania">
          <FAQ items={faqItems} />
        </AccordionSection>
      </div>
    );
  });
}
