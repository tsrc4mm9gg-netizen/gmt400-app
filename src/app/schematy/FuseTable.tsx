'use client';
import { useId, useMemo, useState } from 'react';
import EntryBadges from '../ui/EntryBadges';
import { BULB_TABLES, FUSE_COLORS, FUSE_COLORS_SOURCE, FUSE_TABLES, FUSE_YEARS, filterFuseTables, normalizeFuseText, yearsLabel } from '@/lib/fuses.mjs';

/** Wyszukiwalna tabela bezpieczników (kabina + pod maską): OM GM 1994–1999 i EDD GM 1988–1993, plus żarówki 1990–1993. */
function SourceLink({ s }: { s: { title: string; url?: string } }) {
  return s.url
    ? <a href={s.url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center break-words text-silver-300 underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-silver-400">{s.title}</a>
    : <span className="text-neutral-400">{s.title}</span>;
}

export default function FuseTable({ initialYear = '' }: { initialYear?: string } = {}) {
  const [year, setYear] = useState(FUSE_YEARS.includes(initialYear) ? initialYear : '');
  const [query, setQuery] = useState('');
  const inputId = useId();
  const tables = useMemo(() => filterFuseTables(FUSE_TABLES, { year, query }), [year, query]);
  const count = tables.reduce((sum, t) => sum + t.rows.length, 0);
  const words = normalizeFuseText(query).split(' ').filter(Boolean);
  const bulbs = BULB_TABLES.filter(t => !year || t.years.includes(year)).map(t => ({ ...t, rows: t.rows
    .map(r => ({ ...r, variants: year ? r.variants.filter(v => v.years.includes(year)) : r.variants }))
    .filter(r => r.variants.length && words.every(w => normalizeFuseText([r.name, ...r.variants.map(v => v.trade)].join(' ')).includes(w))) })).filter(t => t.rows.length);
  return (
    <div className="premium-card mt-5 min-w-0 p-4 sm:p-5" data-testid="fuse-table">
      <h3 className="text-lg font-semibold text-white">Tabela bezpieczników — wyszukaj obwód</h3>
      <p className="mt-1 text-sm text-neutral-300">{initialYear ? 'Dane z instrukcji obsługi GM (Owner’s Manual) i podręczników EDD 1988–1993, te same co na stronie Schematy.' : <>Te same dane co na schematach powyżej: instrukcje obsługi GM (Owner&apos;s Manual) 1994–1999 i podręczniki EDD GM 1988–1993.</>} Wpisz np. <em>radio</em>, <em>wycieraczki</em>, <em>ABS</em> albo numer gniazda.</p>
      <div className="mt-3 flex flex-col gap-2 sm:flex-row">
        <label htmlFor={inputId} className="sr-only">Szukaj w tabeli bezpieczników</label>
        <input id={inputId} type="search" value={query} onChange={e => setQuery(e.target.value)} placeholder="Szukaj: obwód, nazwa, numer…" autoComplete="off"
          className="min-h-11 min-w-0 flex-1 rounded-xl border border-white/15 bg-neutral-950 px-3 text-base text-white placeholder:text-neutral-400 focus:border-silver-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-silver-400" />
        <label className="flex min-h-11 min-w-0 items-center gap-2 text-sm text-neutral-200">Rocznik
          <select value={year} onChange={e => setYear(e.target.value)} aria-label="Rocznik"
            className="min-h-11 min-w-0 rounded-xl border border-white/15 bg-neutral-950 px-3 text-base text-white focus:border-silver-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-silver-400">
            <option value="">wszystkie</option>
            {FUSE_YEARS.map(y => <option key={y} value={y}>{y}</option>)}
          </select>
        </label>
      </div>
      <p className="mt-2 text-sm text-neutral-300" aria-live="polite" data-testid="fuse-count">Wyniki: {count}</p>
      {tables.length === 0 && (
        <div data-testid="fuse-empty" className="mt-3 rounded-2xl border border-dashed border-white/25 bg-white/[0.04] p-4">
          <p className="text-neutral-200">Brak pozycji dla tego wyszukiwania. Sprawdź opis na pokrywie skrzynki i w instrukcji.</p>
          <button type="button" onClick={() => { setQuery(''); setYear(''); }} className="mt-3 inline-flex min-h-11 items-center rounded-full border border-silver-500/50 px-4 text-sm font-semibold text-silver-300 hover:border-silver-400 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-silver-400">Wyczyść wyszukiwanie i pokaż wszystkie</button>
        </div>
      )}
      {tables.map(table => (
        <section key={table.id} className="mt-4" aria-label={`${table.box}: ${table.models}`}>
          <h4 className="font-semibold text-silver-300">{table.box}</h4>
          <div className="mt-2"><EntryBadges label={`Model i lata tabeli: ${table.box ?? table.models}`} badges={[{ label: `Model i lata: ${table.models}`, tone: 'accent' }]} /></div>
          <p className="mt-1 text-sm text-neutral-300">{table.posNote} {table.ampsNote}</p>
          <ul className="mt-2 min-w-0 divide-y divide-white/10 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03]">
            {table.rows.map(row => (
              <li key={row.pos} className="grid grid-cols-[4.5rem_1fr] gap-3 p-3 sm:grid-cols-[6rem_10rem_1fr]">
                <span className="font-mono text-lg font-bold text-silver-400">{row.pos}</span>
                <span className="text-sm text-neutral-200 sm:col-auto">
                  <span className="font-semibold text-white">{row.name === row.pos ? '' : row.name}</span>
                  {row.amps !== '—' && <span className="block text-silver-200">{row.amps}</span>}
                </span>
                <span className="col-span-2 text-sm text-neutral-300 sm:col-span-1">
                  {row.variants.map(v => (
                    <span key={v.years.join()} className="block">
                      {(table.years.length > 1 && (row.variants.length > 1 || v.years.length < table.years.length)) && <strong className="mr-1 text-neutral-100">{yearsLabel(v.years)}:</strong>}
                      {v.text}
                    </span>
                  ))}
                </span>
              </li>
            ))}
          </ul>
          <p className="mt-2 text-sm text-neutral-300">{table.note}</p>
          <p className="mt-1 text-sm text-neutral-300">Źródła:{' '}
            {table.sources.map((s, i) => <span key={s.url ?? s.title}>{i > 0 && ' · '}<SourceLink s={s} /></span>)}
          </p>
        </section>
      ))}
      {bulbs.map(table => (
        <details key={table.id} className="mt-4 min-w-0 rounded-2xl border border-white/10 bg-white/[0.03] p-3 text-sm text-neutral-200" data-testid="bulb-table">
          <summary className="flex min-h-11 cursor-pointer items-center rounded-lg font-semibold text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-silver-400">Żarówki {yearsLabel(table.years)} — numery handlowe ({table.rows.length})</summary>
          <div className="mt-2"><EntryBadges label={`Model i lata tabeli: ${table.models}`} badges={[{ label: `Model i lata: ${table.models}`, tone: 'accent' }]} /></div>
          <ul className="mt-2 min-w-0 divide-y divide-white/10 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03]">
            {table.rows.map(r => (
              <li key={r.name} className="grid grid-cols-[1fr_auto] gap-x-3 p-3">
                <span className="text-neutral-100">{r.name} <span className="text-neutral-400">× {r.qty}</span></span>
                <span className="text-right">
                  {r.variants.map(v => <span key={v.years.join()} className="block">{(r.variants.length > 1 || v.years.length < table.years.length) && <strong className="mr-1 text-neutral-100">{yearsLabel(v.years)}:</strong>}<span className="font-mono text-silver-200">{v.trade}</span> <span className="text-neutral-400">{v.rating}</span></span>)}
                </span>
              </li>
            ))}
          </ul>
          <p className="mt-2 text-sm text-neutral-300">{table.note}</p>
          <p className="mt-1 text-sm text-neutral-300">Źródła: {table.sources.map((s, i) => <span key={s.title}>{i > 0 && ' · '}<SourceLink s={s} /></span>)}</p>
        </details>
      ))}
      <details className="mt-4 min-w-0 rounded-2xl border border-white/10 bg-white/[0.03] p-3 text-sm text-neutral-200">
        <summary className="flex min-h-11 cursor-pointer items-center rounded-lg font-semibold text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-silver-400">Kolory bezpieczników wg amperażu</summary>
        <ul className="mt-2 grid grid-cols-2 gap-1 sm:grid-cols-4">{FUSE_COLORS.map(c => <li key={c.amps}><strong className="text-white">{c.amps}</strong> — {c.color}</li>)}</ul>
        <p className="mt-1 text-sm text-neutral-300">{FUSE_COLORS_SOURCE}</p>
      </details>
      <p className="mt-3 text-sm text-neutral-300">Tabele 1988–1993 pochodzą z podręczników EDD dla C/K, 1994–1999 z instrukcji obsługi C/K i Suburbana; inne nadwozia (Tahoe, Yukon, Blazer) i wyposażenie mogą mieć inną obsadę — sprawdź na pokrywie skrzynki. Zawsze wkładaj bezpiecznik o tym samym amperażu.</p>
    </div>
  );
}
