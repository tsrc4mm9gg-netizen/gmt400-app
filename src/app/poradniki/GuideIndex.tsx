'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';
import {
  DECISION_GUIDES,
  GUIDE_CATEGORIES,
  guideHref,
  searchGuides,
  type DecisionGuide,
  type GuideCategoryId,
} from '../../lib/guide-index';
import EntryBadges from '../ui/EntryBadges';

type CategoryFilter = GuideCategoryId | 'wszystkie';

function GuideCard({ guide }: { guide: DecisionGuide }) {
  return (
    <li>
      <Link
        href={guideHref(guide)}
        data-testid="guide-card"
        data-guide-slug={guide.slug}
        className="group flex h-full min-h-11 flex-col gap-2 rounded-2xl border border-white/10 bg-[linear-gradient(180deg,#16304f_0%,#0e2138_55%,#081426_100%)] px-4 py-4 text-left shadow-[0_14px_34px_rgba(0,0,0,0.35)] transition hover:border-silver-500/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-silver-400"
      >
        <span className="flex items-start justify-between gap-3">
          <h3 className="text-base font-bold leading-snug text-white">{guide.title}</h3>
          <span aria-hidden="true" className="mt-0.5 shrink-0 text-silver-400 transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none">→</span>
        </span>
        <span className="flex-1 text-sm leading-relaxed text-neutral-300">{guide.description}</span>
        <EntryBadges
          label={guide.badgeLabel}
          badges={[{ label: 'Drzewko decyzyjne', tone: 'accent' }, { label: guide.scope }]}
        />
      </Link>
    </li>
  );
}

/**
 * Indeks przewodników decyzyjnych: wyszukiwarka + filtry kategorii, karty
 * pogrupowane tematycznie. Stan początkowy pokazuje wszystkie przewodniki,
 * więc pełna lista jest w HTML z serwera (SEO, brak JS).
 */
export default function GuideIndex() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<CategoryFilter>('wszystkie');
  const results = useMemo(() => searchGuides(query, category), [query, category]);
  const filtering = query.trim() !== '' || category !== 'wszystkie';

  return (
    <div data-testid="guide-index">
      <div className="mt-6">
        <label htmlFor="guide-query" className="block text-sm font-semibold text-neutral-200">
          Szukaj przewodnika po objawie, układzie lub kodzie
        </label>
        <input
          id="guide-query"
          type="search"
          maxLength={120}
          value={query}
          onChange={event => setQuery(event.target.value)}
          placeholder="np. miękki pedał, P0300, nie kręci, korozja…"
          className="mt-2 min-h-12 w-full rounded-xl border border-white/20 bg-neutral-900 px-4 py-3 text-base text-white placeholder:text-neutral-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-silver-400"
        />
      </div>

      <div role="group" aria-label="Filtr kategorii przewodników" className="mt-4 flex flex-wrap gap-2">
        {[{ id: 'wszystkie' as CategoryFilter, label: 'Wszystkie', count: DECISION_GUIDES.length },
          ...GUIDE_CATEGORIES.map(cat => ({
            id: cat.id as CategoryFilter,
            label: cat.label,
            count: DECISION_GUIDES.filter(guide => guide.category === cat.id).length,
          }))].map(option => (
          <button
            key={option.id}
            type="button"
            aria-pressed={category === option.id}
            onClick={() => setCategory(option.id)}
            className={`inline-flex min-h-11 items-center rounded-full border px-3.5 text-sm font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-silver-400 ${
              category === option.id
                ? 'border-silver-400 bg-silver-500 text-neutral-950'
                : 'border-white/20 bg-white/5 text-neutral-200 hover:border-silver-400 hover:text-white'
            }`}
          >
            {option.label} · {option.count}
          </button>
        ))}
      </div>

      <p role="status" className="mt-4 text-sm text-neutral-400">
        {filtering
          ? `Widoczne przewodniki: ${results.length} z ${DECISION_GUIDES.length}.`
          : `${DECISION_GUIDES.length} przewodników decyzyjnych w ${GUIDE_CATEGORIES.length} kategoriach.`}
      </p>

      {results.length === 0 ? (
        <div data-testid="guide-index-empty" className="mt-4 rounded-2xl border border-white/15 bg-neutral-900 p-5">
          <p className="font-semibold text-white">Brak przewodnika dla tej frazy.</p>
          <p className="mt-1 text-sm text-neutral-300">
            Spróbuj krótszego hasła (np. „hamulce”, „zapłon”) albo zacznij od objawu w{' '}
            <Link href="/diagnoza" className="font-semibold text-silver-300 underline underline-offset-4 hover:text-silver-200">
              Diagnozie objawów
            </Link>
            .
          </p>
          <button
            type="button"
            onClick={() => { setQuery(''); setCategory('wszystkie'); }}
            className="mt-4 inline-flex min-h-11 items-center rounded-full border border-silver-300 bg-silver-600 px-4 text-sm font-semibold text-neutral-950 transition hover:bg-silver-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-silver-300"
          >
            Pokaż wszystkie przewodniki
          </button>
        </div>
      ) : (
        GUIDE_CATEGORIES.map(cat => {
          const guides = results.filter(guide => guide.category === cat.id);
          if (!guides.length) return null;
          return (
            <section key={cat.id} id={`kategoria-${cat.id}`} aria-labelledby={`przewodniki-${cat.id}`} className="mt-10 scroll-mt-24">
              <h2 id={`przewodniki-${cat.id}`} className="text-xl font-bold tracking-tight text-white sm:text-2xl">
                {cat.label}
                <span className="ml-2 align-middle text-sm font-semibold text-silver-400">{guides.length}</span>
              </h2>
              <p className="mt-1 max-w-prose text-sm leading-relaxed text-neutral-400">{cat.description}</p>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {guides.map(guide => <GuideCard key={guide.slug} guide={guide} />)}
              </ul>
            </section>
          );
        })
      )}
    </div>
  );
}
