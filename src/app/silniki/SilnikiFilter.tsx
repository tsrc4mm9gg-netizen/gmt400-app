'use client';

import { useState } from 'react';
import Link from 'next/link';
import EntryBadges from '../ui/EntryBadges';

export type EngineTile = {
  slug: string;
  name: string;
  rpo: string;
  years: string;
  output: string;
  fuel: 'benzyna' | 'diesel';
  fuelLabel: string;
  feed: string;
  verdict: string;
};

const FILTERS = [
  { id: 'wszystkie', label: 'Wszystkie' },
  { id: 'benzyna', label: 'Benzyna' },
  { id: 'diesel', label: 'Diesel' },
] as const;

type FilterId = (typeof FILTERS)[number]['id'];

export default function SilnikiFilter({ tiles }: { tiles: EngineTile[] }) {
  const [filter, setFilter] = useState<FilterId>('wszystkie');
  const visible = tiles.filter(tile => filter === 'wszystkie' || tile.fuel === filter);

  return (
    <div>
      <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Filtr paliwa silników">
        {FILTERS.map(item => (
          <button
            key={item.id}
            type="button"
            aria-pressed={filter === item.id}
            onClick={() => setFilter(item.id)}
            className={`inline-flex min-h-11 items-center rounded-full border px-4 text-sm font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-silver-400 ${
              filter === item.id
                ? 'border-silver-500 bg-silver-600/20 text-silver-200'
                : 'border-white/15 text-neutral-200 hover:border-silver-600'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>
      <p className="mt-3 text-sm text-neutral-400" aria-live="polite">
        Pokazano {visible.length} z {tiles.length} silników.
      </p>
      <ul className="mt-3 grid gap-3 sm:grid-cols-2" data-testid="engine-tiles">
        {visible.map(tile => (
          <li key={tile.slug}>
            <Link
              href={`/silniki/${tile.slug}`}
              aria-label={`Karta silnika ${tile.name}, RPO ${tile.rpo}, lata ${tile.years}`}
              className="premium-card block h-full min-h-11 p-4 hover:border-silver-600/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-silver-400 sm:p-5"
            >
              <span className="text-lg font-semibold text-white">{tile.name}</span>
              <span className="mt-2 block">
                <EntryBadges
                  label={`Dane silnika ${tile.name}`}
                  badges={[
                    { label: `RPO: ${tile.rpo}`, tone: 'accent' },
                    { label: `Lata: ${tile.years}` },
                    { label: tile.output },
                    { label: tile.fuelLabel },
                    { label: tile.feed },
                  ]}
                />
              </span>
              <span className="mt-3 block text-sm leading-relaxed text-neutral-300">{tile.verdict}</span>
              <span className="mt-3 block text-sm font-semibold text-silver-300">Otwórz kartę silnika →</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
