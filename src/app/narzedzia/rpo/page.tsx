'use client';
import { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { useVehicleProfile } from '../../VehicleProfileProvider';
import { ScanButtons, ScanPanel, useStickerScan } from './StickerScan';
import RpoContentsTile from './RpoContentsTile';
import EntryBadges from '../../ui/EntryBadges';
import { Badge } from '../../../components/ui/badge';
import { Button } from '../../../components/ui/button';
import { CopyButton } from '../../../components/ui/copy-button';
import { Input } from '../../../components/ui/input';
import { StatusNotice } from '../../../components/ui/status-notice';
import { RPO_AGGREGATOR, RPO_CATALOG, RPO_CATEGORIES, RPO_CONTENTS_NOTE, RPO_DOCS, RPO_VEHICLES, decodeRpo, rpoFit, rpoVehicleFor, type RpoDoc, type RpoEntry, type RpoFit } from '@/lib/rpo-catalog';

const YEARS = Array.from({ length: 13 }, (_, i) => String(1988 + i));
const LIMIT = 120;
const FIT_LABEL: Record<RpoFit, string> = {
  listed: 'Jest w dokumentach GM dla tego modelu i rocznika',
  'other-years': 'Dla tego modelu tylko w innych rocznikach',
  'other-vehicle': 'Brak w dokumentach dla tego modelu',
  'no-data': '',
};
const STATUS_LABEL = { verified: '', disputed: 'Opis sporny w źródłach', internal: 'Kod wewnętrzny / zakładowy GM' } as const;

type Result = { kind: 'entry'; entry: RpoEntry } | { kind: 'unknown'; code: string; suggestion: string | null; hint: string | null };

function search(query: string, category: string): { results: Result[]; mode: 'decode' | 'search' | 'browse' | 'none'; ratioConflict: boolean } {
  const q = query.trim();
  const inCategory = (entry: RpoEntry) => !category || entry.category === category;
  if (!q) {
    if (!category) return { results: [], mode: 'none', ratioConflict: false };
    return { results: RPO_CATALOG.filter(inCategory).map(entry => ({ kind: 'entry', entry })), mode: 'browse', ratioConflict: false };
  }
  const decoded = decodeRpo(q);
  const codeLike = decoded.results.every(r => r.entry || r.hint || /^[A-Z0-9]{3}$/.test(r.code)) && decoded.results.some(r => r.entry || r.hint || /\d/.test(r.code));
  if (codeLike) {
    const results: Result[] = decoded.results.flatMap((r): Result[] => r.entry ? (inCategory(r.entry) ? [{ kind: 'entry', entry: r.entry }] : []) : [{ kind: 'unknown', code: r.code, suggestion: r.suggestion, hint: r.hint }]);
    return { results, mode: 'decode', ratioConflict: decoded.ratioConflict };
  }
  const lower = q.toLowerCase();
  const results: Result[] = RPO_CATALOG.filter(entry => inCategory(entry) && (entry.code.includes(q.toUpperCase()) || entry.description.toLowerCase().includes(lower) || entry.original.toLowerCase().includes(lower))).map(entry => ({ kind: 'entry', entry }));
  return { results, mode: 'search', ratioConflict: false };
}

export default function RpoPage() {
  const { profile } = useVehicleProfile();
  const profileVehicle = profile ? rpoVehicleFor(profile.brand, profile.platform) : null;
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('');
  const [vehicleChoice, setVehicleChoice] = useState<string | null>(null);
  const [yearChoice, setYearChoice] = useState<string | null>(null);
  const vehicle = vehicleChoice ?? profileVehicle ?? '';
  const year = yearChoice ?? (profile?.year || '');
  const [submitted, setSubmitted] = useState<{ query: string; category: string } | null>(null);
  const outcome = useMemo(() => submitted ? search(submitted.query, submitted.category) : null, [submitted]);
  const shown = outcome ? outcome.results.slice(0, LIMIT) : [];
  const resultsRef = useRef<HTMLDivElement | null>(null);
  const run = (next: string) => { setQuery(next); setSubmitted({ query: next, category }); };
  const tokensOf = (text: string) => text.toUpperCase().split(/[\s,;|/]+/).filter(Boolean);
  // Kody ze zdjęcia trafiają do tego samego pola (dopisane do już wpisanych kodów) i od razu są rozkodowane.
  const scan = useStickerScan(codes => {
    const existing = tokensOf(query);
    const base = existing.every(t => /^[A-Z0-9]{3}$/.test(t)) ? existing : [];
    run(Array.from(new Set([...base, ...codes])).join(' '));
  });
  useEffect(() => { if (scan.phase === 'review') resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, [scan.phase]);
  const fillFromProfile = () => { if (profile?.rpoCodes.length) { setQuery(profile.rpoCodes.join(' ')); setSubmitted({ query: profile.rpoCodes.join(' '), category }); } };

  return <div className="mx-auto max-w-4xl space-y-4 p-4">
    <section className="rounded-lg border border-white/10 bg-[#0c1b30] p-5">
      <p className="tech-num font-mono text-[11px] tracking-[0.18em] text-[#a9bcd4]">SERVICE PARTS IDENTIFICATION · SPID</p>
      <h1 className="text-2xl font-semibold text-white">Co oznaczają kody RPO?</h1>
      <p className="mt-1 text-sm text-neutral-300">Wklej kody z naklejki <strong>Service Parts Identification</strong> (zwykle w schowku lub na drzwiach), np. <strong>G80 Z71 GU6 L31 M30</strong> — każdy zostanie rozkodowany osobno. Kody możesz też odczytać ze zdjęcia naklejki (ikona aparatu przy polu). Możesz też szukać po nazwie, np. „przełożenie” albo „holowanie”, lub przeglądać kategorię.</p>
      <form onSubmit={event => { event.preventDefault(); setSubmitted({ query, category }); }} className="mt-4 grid gap-3 sm:grid-cols-2">
        <div className="min-w-0 sm:col-span-2">
          <label htmlFor="rpo-query" className="mb-1 block text-sm font-medium text-white">Kody RPO lub szukana fraza</label>
          <div className="flex items-stretch gap-2" data-testid="rpo-input-row">
            <Input mono id="rpo-query" value={query} onChange={event => setQuery(event.target.value)} placeholder="Wpisz kod lub szukaną frazę" autoCapitalize="characters" autoCorrect="off" spellCheck={false} autoComplete="off" className="m-0! h-12 min-w-0 flex-1" />
            <ScanButtons scan={scan} />
          </div>
          <p className="mt-1 text-xs text-neutral-400" data-testid="rpo-scan-privacy">Zdjęcie jest przetwarzane tylko w Twojej przeglądarce.</p>
          <ScanPanel scan={scan} query={query}
            onRemove={code => run(tokensOf(query).filter(t => t !== code).join(' '))}
            onReplace={(from, to) => run(Array.from(new Set(tokensOf(query).map(t => t === from ? to : t))).join(' '))}
            onAdd={code => run(Array.from(new Set([...tokensOf(query), code])).join(' '))} />
        </div>
        <div className="min-w-0"><label htmlFor="rpo-category" className="mb-1 block text-sm font-medium text-white">Kategoria kodów RPO</label><select id="rpo-category" value={category} onChange={event => setCategory(event.target.value)} className="min-h-11 w-full rounded-md border border-white/15 bg-[#060f1e] px-3 py-2 text-base"><option value="">Wszystkie kategorie</option>{RPO_CATEGORIES.map(item => <option key={item} value={item}>{item}</option>)}</select></div>
        <div className="grid min-w-0 grid-cols-[1fr_6.5rem] gap-3">
          <div className="min-w-0"><label htmlFor="rpo-vehicle" className="mb-1 block text-sm font-medium text-white">Porównaj z modelem</label><select id="rpo-vehicle" value={vehicle} onChange={event => setVehicleChoice(event.target.value)} className="min-h-11 w-full rounded-md border border-white/15 bg-[#060f1e] px-3 py-2 text-base"><option value="">— bez porównania —</option>{RPO_VEHICLES.map(v => <option key={v} value={v}>{v}</option>)}</select></div>
          <div className="min-w-0"><label htmlFor="rpo-year" className="mb-1 block text-sm font-medium text-white">Rocznik</label><select id="rpo-year" value={year} onChange={event => setYearChoice(event.target.value)} className="min-h-11 w-full rounded-md border border-white/15 bg-[#060f1e] px-3 py-2 text-base"><option value="">—</option>{YEARS.map(y => <option key={y} value={y}>{y}</option>)}</select></div>
        </div>
        <Button type="submit" variant="primary" className="sm:col-span-2">Sprawdź kody</Button>
      </form>
      <p className="mt-3 text-xs text-neutral-400">Baza: <strong>{RPO_CATALOG.length}</strong> kodów wydrukowanych w dokumentach GM dla GMT400 (Chevrolet C/K, Suburban, Tahoe; GMC Sierra, Suburban, Yukon), lata 1988–2000. Kodów spoza dokumentów nie dopisujemy — pokażemy je jako „nieznany – sprawdź”.</p>
      {profile && <p className="mt-2 text-sm text-neutral-300">Twoje auto: <Link href="/moj-samochod" className="underline">{profile.brand} {profile.model}{profile.year ? ' ' + profile.year : ''}</Link>{profile.rpoCodes.length > 0 && <> · <button type="button" onClick={fillFromProfile} className="ml-1 inline-flex min-h-11 items-center rounded-md border border-white/15 px-4 py-1 text-sm">Wstaw moje kody RPO ({profile.rpoCodes.length})</button></>}</p>}
    </section>

    {outcome && outcome.mode !== 'none' && <p className="text-sm text-neutral-300" role="status" data-testid="rpo-count">{outcome.mode === 'decode' ? 'Rozkodowane pozycje' : 'Znaleziono wyników'}: <strong>{outcome.results.length}</strong>{outcome.results.length > LIMIT && ` (pokazano ${LIMIT} — zawęź kategorię lub frazę)`}</p>}
    {outcome?.mode === 'none' && <p className="text-sm text-neutral-300" role="status">Wpisz kody albo wybierz kategorię.</p>}
    {outcome?.ratioConflict && <StatusNotice tone="error" data-testid="rpo-ratio-conflict">Uwaga: podane kody wskazują różne przełożenia tylnego mostu. Auto ma jedno przełożenie — sprawdź naklejkę jeszcze raz.</StatusNotice>}
    {outcome && (outcome.mode === 'search' || outcome.mode === 'browse') && outcome.results.length === 0 && <p className="text-sm text-neutral-300">Brak kodów pasujących do frazy w tej kategorii.</p>}

    {outcome && shown.length > 0 && <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-white/10 bg-[#10243e] px-4 py-2" data-testid="rpo-spid-panel">
      <p className="tech-num font-mono text-[11px] tracking-[0.18em] text-[#a9bcd4]">GM SERVICE PARTS IDENTIFICATION</p>
      <CopyButton text={shown.map(i => i.kind === 'entry' ? i.entry.code : i.code).join(' ')} label="Kopiuj listę kodów" />
    </div>}
    <div ref={resultsRef} className="scroll-mt-4 space-y-3" data-testid="rpo-results">{shown.map((item, index) => item.kind === 'unknown'
      ? <article key={`u-${item.code}-${index}`} data-testid="rpo-unknown" className="rounded-lg border border-white/10 bg-[#0c1b30] p-4 sm:p-5">
          <p className="text-base font-semibold text-white"><Badge variant="danger" className="tech-num mr-2 text-sm font-bold">{item.code}</Badge>nieznany – sprawdź</p>
          <p className="mt-1 text-sm text-neutral-300">{item.hint ?? 'Tego kodu nie ma w dokumentach GM dla GMT400, z których korzystamy. Sprawdź pisownię na naklejce i w instrukcji serwisowej swojego rocznika.'}</p>
          {item.suggestion && <p className="mt-1 text-sm text-neutral-300">Czy chodziło o <button type="button" className="inline-flex min-h-11 items-center rounded-md border border-white/15 px-3 py-1 font-mono text-sm" onClick={() => { const next = query.toUpperCase().split(/[\s,;|/]+/).map(t => t === item.code ? item.suggestion : t).join(' '); setQuery(next); setSubmitted({ query: next, category }); }}>{item.suggestion}</button>? Na naklejkach i w skanach litera O bywa mylona z zerem, a I z jedynką.</p>}
        </article>
      : <RpoCard key={`${item.entry.code}-${index}`} entry={item.entry} vehicle={vehicle || null} year={year ? Number(year) : null} />)}
    </div>

    <section className="rounded-lg border border-white/10 bg-[#0c1b30] p-5" aria-labelledby="rpo-sources">
      <h2 id="rpo-sources" className="text-lg font-semibold text-white">Źródła</h2>
      <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-neutral-300">
        <li><strong>GM Service Manual — General Information › RPO Code List</strong> (1998, 1999, 2000; Chevrolet i GMC, także wersje CNG 1997–2000). <a className="underline" href={RPO_DOCS.find(d => d.id === 'SM-1999-Chevrolet')?.url ?? RPO_DOCS[0].url} target="_blank" rel="noopener noreferrer">Przykład: lista RPO 1999</a>.</li>
        <li><strong>GM Heritage Center — Vehicle Information Kits</strong> (order guides Chevrolet Truck 1988–1999, Suburban 1992–1999, Tahoe 1995–1999) — przy każdym kodzie link do właściwego PDF.</li>
        <li><strong>{RPO_AGGREGATOR.label}</strong>: {RPO_AGGREGATOR.urls.map((url, i) => <span key={url}>{i > 0 && ' · '}<a className="underline" href={url} target="_blank" rel="noopener noreferrer">{RPO_VEHICLES[i]}</a></span>)}.</li>
      </ul>
      <p className="mt-2 text-xs text-neutral-400">Polskie opisy to tłumaczenie oryginalnego tekstu GM (oryginał przy każdym kodzie). Kody bez tłumaczenia pokazujemy w brzmieniu GM. Lata = roczniki, w których kod występuje w dokumentach dla danego modelu. Naklejka w Twoim aucie jest nadrzędna — <strong>sprawdź w swoim aucie / manualu</strong>.</p>
    </section>
  </div>;
}

function DocLink({ doc }: { doc: RpoDoc }) {
  return doc.url ? <a href={doc.url} target="_blank" rel="noopener noreferrer" className="underline">{doc.label}</a> : <span>{doc.label}</span>;
}

function ManualPages({ entry, id }: { entry: RpoEntry; id: string }) {
  const pages = entry.manualRefs.filter(r => r.doc.id === id).map(r => r.page);
  return pages.length ? <span className="text-neutral-400"> — s. PDF {pages.join(', ')}</span> : null;
}

function RpoCard({ entry, vehicle, year }: { entry: RpoEntry; vehicle: string | null; year: number | null }) {
  const fit = rpoFit(entry, vehicle, year);
  const contentSources = Array.from(new Map((entry.contents?.groups ?? []).flatMap(g => g.sources).map(doc => [doc.id, doc])).values());
  return <article className="rounded-lg border border-white/10 bg-[#0c1b30] p-4 sm:p-5" data-testid="rpo-result" data-code={entry.code}>
    <div className="flex flex-wrap items-start justify-between gap-2"><p className="min-w-0 text-base font-medium leading-snug text-white"><Badge variant="accent" className="tech-num mr-2 text-sm font-bold">{entry.code}</Badge>{entry.description}</p><CopyButton text={entry.code} label={`Kopiuj ${entry.code}`} /></div>
    {entry.hasPolish && <p className="mt-0.5 break-words text-xs text-neutral-400" lang="en" data-testid="rpo-gm-name">GM: {entry.original}</p>}
    <div className="mt-2 flex flex-wrap items-center gap-2">
      <EntryBadges label="Kategoria i status kodu" badges={[{ label: entry.category, tone: 'accent' }, ...(entry.status !== 'verified' ? [{ label: STATUS_LABEL[entry.status], tone: 'warning' as const }] : [])]} />
      {fit !== 'no-data' && <span data-testid="rpo-fit" data-fit={fit} className={`inline-flex items-center rounded-sm border px-2 py-1 text-xs font-medium ${fit === 'listed' ? 'border-silver-500 text-white' : 'text-neutral-300'}`}>{fit === 'listed' ? '✓ ' : ''}{FIT_LABEL[fit]}</span>}
    </div>
    <RpoContentsTile entry={entry} />
    <details className="mt-1 text-sm" data-testid="rpo-more">
      <summary className="flex min-h-11 cursor-pointer items-center text-neutral-300" data-testid="rpo-more-toggle">Model, lata i źródła ({entry.sources.length + contentSources.length})</summary>
      <div className="space-y-2 pb-1 text-xs text-neutral-300">
        <p data-testid="rpo-applies"><span className="font-semibold text-white">Model i lata (dokumenty GM): </span>{entry.applies.map((a, i) => <span key={a.vehicle}>{i > 0 && '; '}{a.vehicle} {a.years}{a.original ? <span lang="en"> („{a.original}”)</span> : null}</span>)}</p>
        <p data-testid="rpo-contents-note">{RPO_CONTENTS_NOTE}</p>
        <p data-testid="rpo-check-note" className="text-neutral-400">Sprawdź w swoim aucie / manualu.</p>
        {entry.notes && <p className="text-neutral-400" lang="en">Uwagi zestawienia: {entry.notes}</p>}
        <div><p className="font-semibold text-white">Źródła</p>
          <ul className="mt-1 space-y-1">{entry.sources.map(doc => <li key={doc.id}><DocLink doc={doc} />{doc.url ? null : <ManualPages entry={entry} id={doc.id} />}</li>)}</ul></div>
        {contentSources.length > 0 && <div><p className="font-semibold text-white">Źródła opisu „Zawiera”</p>
          <ul className="mt-1 space-y-1">{contentSources.map(doc => <li key={doc.id}><DocLink doc={doc} /></li>)}</ul></div>}
      </div>
    </details>
  </article>;
}
