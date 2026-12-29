'use client';
import { useEffect, useMemo, useState } from 'react';
import { knowledgeHref } from '../../lib/knowledge-slugs';
import Link from 'next/link';
import { buildKnowledgeIndex, getKnowledgeEntries, searchKnowledge, type KnowledgeEntry } from '../../lib/knowledge-index';
import { prepareQuery } from '../../lib/search-aliases.mjs';
import RandomCodeLink from './random-code-link';
import Breadcrumbs from '../ui/Breadcrumbs';
import SymptomSearch from '../SymptomSearch';
import ModelThumb from '../ModelThumb';
import EntryBadges, { type EntryBadge } from '../ui/EntryBadges';
import { bodyForEntry } from '../../lib/model-images';
import { searchResultsLabel } from '../../lib/search-results-label';

type Entry = KnowledgeEntry;
const PAGE_SIZE = 50;
const guideExamples = ['tahoe lpg', 'akcyza auto z usa', 'czerwone kierunkowskazy usa', 'żółte tablice', 'suburban spalanie', 'rdza progi', 'dmuchawa rezystor', 'wkładka stacyjki'];
const queryExamples = ['P0300', '4L60E', 'EGR', 'MAF', 'EVAP', 'O2 sensor', 'fuel trim', 'idle air control'];
/* Te same przykłady co pusty stan nakładki wyszukiwarki (SearchOverlay, etap 3). */
const emptyStateExamples = ['P0300', 'nie odpala', 'pompa paliwa', 'VIN'];

/*
 * Grupowanie wyników wg typu wpisu — te same grupy i etykiety co nakładka
 * (SearchOverlay grupuje po polu doc.g; ta strona dostaje wpisy z polem Typ).
 * Nieznany lub brakujący Typ trafia do „Przewodniki i strony”, żeby żaden wynik nie zniknął.
 */
type ResultGroupId = 'usterki' | 'diy' | 'obd' | 'modele' | 'poradniki' | 'pozostale';
const RESULT_GROUP_LABELS: Record<ResultGroupId, string> = {
  usterki: 'Usterki',
  diy: 'DIY / Porady',
  obd: 'Kody OBD',
  modele: 'Modele',
  poradniki: 'Przewodniki',
  pozostale: 'Przewodniki i strony',
};

function resultGroupId(result: Entry): ResultGroupId {
  if (result.id?.startsWith('obd:') || result.Typ === 'Kod błędu') return 'obd';
  switch (result.Typ) {
    case 'Usterka': return 'usterki';
    case 'Porada': return 'diy';
    case 'Model': return 'modele';
    case 'Poradnik': return 'poradniki';
    default: return 'pozostale';
  }
}

/* Odznaka typu wpisu wyłącznie z istniejących danych (pole Typ / kod OBD). */
function resultTypeBadge(result: Entry): EntryBadge | null {
  const groupId = resultGroupId(result);
  const label = groupId === 'obd' ? 'Kod OBD'
    : groupId === 'poradniki' ? 'Poradnik'
    : groupId === 'usterki' ? 'Usterka'
    : groupId === 'diy' ? 'Porada'
    : groupId === 'modele' ? 'Model'
    : (result.Typ ?? '').trim();
  if (!label) return null;
  return { label, tone: groupId === 'obd' || groupId === 'poradniki' ? 'accent' : 'neutral', testId: 'search-result-type' };
}

function isEntry(value: unknown): value is Entry {
  if (!value || typeof value !== 'object') return false;
  const record = value as Record<string, unknown>;
  return typeof record.id === 'string' && typeof record.Nazwa === 'string' && ['Opis', 'Objawy', 'Rozwiązanie', 'Model', 'Typ'].every(key => record[key] === undefined || typeof record[key] === 'string');
}

export default function SearchPage({ query }: { query: string }) {
  const [items, setItems] = useState<Entry[]>([]);
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading');

  useEffect(() => {
    let active = true;
    const controller = new AbortController();
    const timeout = window.setTimeout(() => { if (active) { setStatus('error'); controller.abort(); } }, 15000);
    void fetch('/api/notion', { signal: controller.signal }).then(async response => {
      if (!response.ok) throw new Error('HTTP');
      const data: unknown = await response.json();
      if (!data || typeof data !== 'object' || !('results' in data) || !Array.isArray(data.results)) throw new Error('Invalid response');
      if (active) { setItems(data.results.filter(isEntry)); setStatus('ready'); }
    }).catch(() => { if (active) setStatus('error'); }).finally(() => window.clearTimeout(timeout));
    return () => { active = false; window.clearTimeout(timeout); controller.abort(); };
  }, []);

  const index = useMemo(() => buildKnowledgeIndex(getKnowledgeEntries(items)), [items]);
  const results = useMemo(() => searchKnowledge(index, query), [index, query]);
  const gapNote = useMemo(() => prepareQuery(query).note, [query]);
  const normalizedQuery = query.trim();
  const [shown, setShown] = useState({ query, count: PAGE_SIZE });
  const visibleCount = shown.query === query ? shown.count : PAGE_SIZE;
  const visibleResults = results.slice(0, visibleCount);
  const hasMore = results.length > visibleResults.length;
  /*
   * Widoczne wyniki pogrupowane wg typu. Kolejność grup wyznacza najlepszy
   * (najwyżej oceniony) wynik każdej grupy, a wewnątrz grupy zostaje ranking —
   * dzięki temu pierwszy wynik na stronie nadal jest najlepszym trafieniem,
   * a stronicowanie („Pokaż więcej”) działa jak dotąd na płaskiej liście.
   */
  const groupTotals = new Map<ResultGroupId, number>();
  for (const result of results) groupTotals.set(resultGroupId(result), (groupTotals.get(resultGroupId(result)) ?? 0) + 1);
  const groupedResults: { id: ResultGroupId; label: string; rows: Entry[]; total: number }[] = [];
  for (const result of visibleResults) {
    const id = resultGroupId(result);
    let group = groupedResults.find(item => item.id === id);
    if (!group) {
      group = { id, label: RESULT_GROUP_LABELS[id], rows: [], total: groupTotals.get(id) ?? 0 };
      groupedResults.push(group);
    }
    group.rows.push(result);
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 text-white">
      <Breadcrumbs items={[{ label: 'Szukaj' }]} />

      <h1 className="text-3xl font-bold">Szukaj w bazie wiedzy</h1>

      <form action="/szukaj" method="get" role="search" className="my-6">
        <label htmlFor="page-search" className="mb-2 block text-sm font-medium text-neutral-300">
          Kod, objaw lub nazwa materiału
        </label>
        <div className="flex flex-col gap-3 sm:flex-row">
          <input
            key={query}
            id="page-search"
            name="q"
            type="search"
            inputMode="search"
            enterKeyHint="search"
            autoComplete="off"
            autoCorrect="off"
            autoCapitalize="none"
            spellCheck={false}
            maxLength={120}
            defaultValue={query}
            placeholder="Szukaj kodu lub systemu, np. P0300"
            className="min-h-14 flex-1 rounded-xl border-2 border-silver-600 bg-neutral-900 px-4 py-3 text-lg text-white placeholder:text-neutral-500 focus:border-silver-500 focus:outline-none focus:ring-2 focus:ring-silver-600/40"
          />
          <button
            type="submit"
            className="min-h-14 rounded-xl bg-silver-600 px-8 text-lg font-semibold text-neutral-950 shadow-lg shadow-silver-600/30 transition hover:bg-silver-500"
          >
            Szukaj
          </button>
        </div>
        <div className="mt-3">
          <RandomCodeLink />
        </div>
      </form>

      <SymptomSearch entries={status === 'ready' ? items : undefined} padded={false} className="mb-6 rounded-xl border border-white/10 bg-neutral-900/40 p-4" />

      <section aria-labelledby="search-examples-title" className="mb-6 rounded-xl border border-white/10 bg-neutral-900 p-4">
        <h2 id="search-examples-title" className="text-lg font-semibold text-silver-400">Popularne hasła</h2>
        <p className="mt-1 text-sm text-neutral-400">Wybierz hasło, aby zawęzić wyniki.</p>
        <ul className="mt-3 flex flex-wrap gap-2" data-testid="search-examples">
          {[...guideExamples, ...queryExamples].map(example => (
            <li key={example}>
              <Link
                href={`/szukaj?q=${encodeURIComponent(example)}`}
                className="inline-flex min-h-11 items-center rounded-lg border border-white/15 bg-neutral-950 px-4 py-2 text-silver-300 transition hover:border-silver-600 hover:text-white"
              >
                {example}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <p className="mb-4 text-sm text-neutral-400">
        Baza OBD i materiały Notion. Ten widok pokazuje wszystkie auta, bez filtra profilu. Rozumiemy też potoczne frazy i nazwy modeli („tahoe lpg”, „auto z usa”); dla pozostałych fraz wielowyrazowych wymagane są wszystkie słowa. Powiązanie z hasłem nie potwierdza zastosowania kodu w konkretnym aucie.
      </p>

      {normalizedQuery && (
        <p role="status" aria-live="polite" data-testid="search-status" className="mb-4">
          Wyświetlanie {results.length} {searchResultsLabel(results.length)} dla: <strong className="text-neutral-200">{normalizedQuery}</strong>.{' '}
          {status === 'loading' ? 'Trwa pobieranie dodatkowych materiałów Notion.' : status === 'error' ? 'Nie udało się pobrać materiałów Notion w wymaganym czasie lub wystąpił błąd. Wyniki obejmują lokalną bazę strony i OBD.' : 'Materiały Notion załadowane.'}
          {results.length > PAGE_SIZE && (hasMore ? ` Pokazujemy ${visibleResults.length} z ${results.length}.` : ` Pokazujemy wszystkie ${results.length}.`)}
        </p>
      )}

      {normalizedQuery && gapNote && (
        <p data-testid="search-gap-note" className="mb-4 rounded-lg border border-silver-600/60 bg-silver-950/30 p-3 text-sm text-neutral-200">{gapNote}</p>
      )}

      {!normalizedQuery ? (
        <p className="text-neutral-400">Wpisz frazę lub wybierz popularne hasło, aby zobaczyć wyniki.</p>
      ) : (
        <>
          <div className="space-y-8">
            {groupedResults.map(group => (
              <section key={group.id} role="group" data-testid={`search-group-${group.id}`} aria-labelledby={`search-group-title-${group.id}`}>
                <h2 id={`search-group-title-${group.id}`} className="mb-3 flex items-baseline justify-between gap-2 text-sm font-semibold uppercase tracking-wide text-neutral-400">
                  <span className="inline-flex items-center gap-2">
                    <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-silver-400" />
                    {group.label}
                  </span>
                  <span className="rounded-full border border-white/10 px-2 py-0.5 text-xs font-normal normal-case tracking-normal text-neutral-300">
                    {group.rows.length < group.total ? `${group.rows.length} z ${group.total}` : group.total}
                  </span>
                </h2>
                <ul className="space-y-4 [overflow-wrap:anywhere]">
                  {group.rows.map(result => {
                    const obdCode = result.id?.startsWith('obd:') ? result.id.slice(4) : undefined;
                    const isGuide = result.Typ === 'Poradnik';
                    const body = obdCode || isGuide ? null : bodyForEntry(result);
                    const typeBadge = resultTypeBadge(result);
                    return (
                      <li key={result.id} className="rounded-xl border border-white/10 bg-neutral-900/50 p-4">
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="text-lg">
                            <Link
                              href={result.href || (result.id ? knowledgeHref({ id: result.id, Nazwa: '' }) : '/')}
                              className="inline-flex min-h-11 items-center text-silver-300 hover:text-white"
                            >
                              {result.Nazwa}
                            </Link>
                          </h3>
                          <EntryBadges badges={typeBadge ? [typeBadge] : []} label="Typ wpisu" />
                        </div>
                        {body && <div className="mt-2"><ModelThumb body={body} /></div>}
                        <p className="mt-2 text-neutral-300">{(result.Opis || result.Objawy || '').slice(0, 250)}</p>
                        {obdCode && (
                          <Link href={`/kody-obd/${obdCode.toLowerCase()}`} className="mt-1 inline-flex min-h-11 items-center text-silver-400 hover:text-white">
                            Otwórz kartę kodu {obdCode}
                          </Link>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </section>
            ))}
          </div>
          {hasMore && (
            <div className="mt-6 flex justify-center">
              <button
                type="button"
                data-testid="search-more"
                onClick={() => setShown({ query, count: visibleCount + PAGE_SIZE })}
                className="min-h-12 rounded-xl border-2 border-silver-600 bg-neutral-900 px-6 text-base font-semibold text-silver-200 transition hover:bg-silver-950/50 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-silver-500"
              >
                Pokaż więcej wyników
              </button>
            </div>
          )}
          {status === 'loading' && !results.length && (
            <ul aria-hidden="true" data-testid="search-skeleton" className="space-y-4">
              {[0, 1, 2].map(i => <li key={i} className="h-28 animate-pulse rounded-xl border border-white/10 bg-neutral-900/60" />)}
            </ul>
          )}
          {status !== 'loading' && !results.length && (
            <div data-testid="search-empty" className="rounded-xl border border-white/10 bg-neutral-900/60 p-4 text-neutral-300">
              <p>Brak wyników dla „{normalizedQuery}”. Spróbuj krótszej frazy albo wybierz przykładowe zapytanie. Polskie znaki nie są wymagane (np. „sprzeglo” = „sprzęgło”).</p>
              <ul className="mt-3 flex flex-wrap gap-2" aria-label="Przykładowe zapytania">
                {emptyStateExamples.map(example => (
                  <li key={example}>
                    <Link
                      href={`/szukaj?q=${encodeURIComponent(example)}`}
                      data-testid="search-empty-suggestion"
                      className="inline-flex min-h-11 items-center rounded-full border border-silver-500/50 bg-neutral-950 px-4 text-sm font-medium text-silver-100 transition hover:border-silver-300 hover:bg-neutral-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-silver-400"
                    >
                      {example}
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="mt-3 flex flex-wrap gap-2">
                <Link href="/szukaj" className="inline-flex min-h-11 items-center rounded-lg border border-silver-600/50 px-4 font-semibold text-silver-300 hover:bg-silver-950/40">Wyczyść wyszukiwanie</Link>
                <Link href="/kody-obd" className="inline-flex min-h-11 items-center rounded-lg border border-white/15 px-4 text-neutral-200 hover:border-silver-600">Lista kodów OBD</Link>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}
