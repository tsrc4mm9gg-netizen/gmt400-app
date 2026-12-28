'use client';

import { useMemo, useState } from 'react';
import EntryBadges from '../ui/EntryBadges';
import {
  CATALOG_CATEGORIES,
  CATALOG_PRODUCT_COUNT,
  catalogProductLink,
  searchCatalog,
} from '../../lib/katalog-czesci';
import { amazonLinkLabel, amazonRel } from '../../lib/affiliate';

/**
 * Katalog części: wyszukiwarka + filtry kategorii nad połączonymi dawnymi
 * stronami /eksploatacja i /polecane. Domyślnie (i w SSR) widać wszystko,
 * więc kotwice kategorii z DIY działają bez interakcji.
 */
export default function KatalogCzesciClient() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('wszystkie');
  const visible = useMemo(() => searchCatalog(query, category), [query, category]);
  const visibleCount = visible.reduce((sum, cat) => sum + cat.items.length, 0);

  return (
    <div>
      <div className="premium-card p-4 sm:p-5">
        <label htmlFor="katalog-szukaj" className="text-sm font-semibold text-silver-200">
          Szukaj części po nazwie lub numerze
        </label>
        <input
          id="katalog-szukaj"
          type="search"
          value={query}
          onChange={event => setQuery(event.target.value)}
          placeholder="np. PF52, filtr, termostat, 41-932…"
          className="mt-2 min-h-11 w-full rounded-xl border border-white/20 bg-neutral-900 px-3 text-base text-white placeholder:text-neutral-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-silver-400"
        />
        <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Filtr kategorii katalogu">
          <button
            type="button"
            onClick={() => setCategory('wszystkie')}
            aria-pressed={category === 'wszystkie'}
            className={`inline-flex min-h-11 items-center rounded-lg border px-3 text-sm transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-silver-400 ${category === 'wszystkie' ? 'border-amber-500 bg-amber-600 font-semibold text-[#0B1120]' : 'border-white/20 text-neutral-200 hover:border-silver-400'}`}
          >
            Wszystkie · {CATALOG_PRODUCT_COUNT}
          </button>
          {CATALOG_CATEGORIES.map(cat => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setCategory(cat.id)}
              aria-pressed={category === cat.id}
              className={`inline-flex min-h-11 items-center rounded-lg border px-3 text-sm transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-silver-400 ${category === cat.id ? 'border-amber-500 bg-amber-600 font-semibold text-[#0B1120]' : 'border-white/20 text-neutral-200 hover:border-silver-400'}`}
            >
              {cat.name} · {cat.items.length}
            </button>
          ))}
        </div>
        <p className="mt-3 text-sm text-neutral-400" role="status">
          Widoczne produkty: {visibleCount} z {CATALOG_PRODUCT_COUNT}.
        </p>
      </div>

      {visible.length === 0 && (
        <div data-testid="katalog-empty" className="premium-card mt-4 p-5 text-center">
          <p className="text-sm text-neutral-300">Brak produktów dla tego zapytania. Spróbuj numeru części albo krótszej nazwy.</p>
          <button
            type="button"
            onClick={() => { setQuery(''); setCategory('wszystkie'); }}
            className="mt-3 inline-flex min-h-11 items-center rounded-lg bg-amber-600 px-4 text-sm font-semibold text-[#0B1120] transition hover:bg-amber-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400"
          >
            Pokaż wszystkie produkty
          </button>
        </div>
      )}

      {visible.map(cat => (
        <section key={cat.id} id={cat.id} aria-labelledby={`katalog-${cat.id}`} className="mt-8 scroll-mt-24">
          <h2 id={`katalog-${cat.id}`} className="text-xl font-bold text-white">{cat.name}</h2>
          <p className="mt-1 text-sm leading-6 text-neutral-400">{cat.description}</p>
          <ul className="mt-3 space-y-2">
            {cat.items.map(item => (
              <li key={item.id} data-testid="katalog-product" data-product-id={item.id} className="premium-card min-w-0 p-4">
                <a
                  href={catalogProductLink(item)}
                  target="_blank"
                  rel={amazonRel('de')}
                  className="inline-flex min-h-11 items-center gap-1 break-words font-medium text-amber-400 hover:text-amber-300 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-silver-500"
                >
                  {item.name} <span className="text-xs font-normal opacity-70">{amazonLinkLabel(item)}</span> <span aria-hidden="true" className="text-xs opacity-50">↗</span>
                </a>
                <p className="mt-1 text-sm leading-6 text-neutral-300">{item.note}</p>
                <div className="mt-2">
                  <EntryBadges
                    label={`Kategoria i pasowanie: ${item.name}`}
                    badges={[
                      { label: cat.name, tone: 'accent' },
                      ...(item.fitment ? [{ label: item.fitment }] : []),
                    ]}
                  />
                </div>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
