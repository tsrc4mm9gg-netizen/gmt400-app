import Link from 'next/link';
import { DECISION_GUIDES, GUIDE_CATEGORIES, featuredGuides, guideHref, guidesInCategory } from '../lib/guide-index';
import EntryBadges from './ui/EntryBadges';

/**
 * Sekcja przewodników na stronie głównej: wyróżnione drzewka decyzyjne
 * (najczęstsze problemy), skróty do kategorii w indeksie /poradniki
 * oraz wejście do kart kodów OBD. Liczbę kodów podaje strona główna
 * z serwera, żeby baza kodów nie trafiała do pakietu klienta.
 */
export default function HomeGuides({ obdCount }: { obdCount: number }) {
  return (
    <section aria-labelledby="home-guides-title" data-testid="home-guides" className="premium-card mx-4 mb-3 px-4 py-5 sm:px-6">
      <p className="text-xs font-bold uppercase tracking-[0.22em] text-silver-400" style={{ margin: 0 }}>
        Drzewka decyzyjne
      </p>
      <h2 id="home-guides-title" className="mt-1.5 text-xl font-extrabold tracking-tight text-white" style={{ margin: '0.375rem 0 0' }}>
        {DECISION_GUIDES.length} przewodników krok po kroku
      </h2>
      <p className="mt-2 max-w-prose text-sm leading-relaxed text-neutral-300">
        Od objawu, przez pomiary z manuali GM, do rozwiązania. Zacznij od najczęstszych problemów
        albo wybierz kategorię — pełny spis z wyszukiwarką jest w indeksie przewodników.
      </p>

      <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
        {featuredGuides.map(guide => (
          <li key={guide.slug}>
            <Link
              href={guideHref(guide)}
              data-testid="home-guide-card"
              data-guide-slug={guide.slug}
              className="group flex h-full min-h-11 flex-col gap-1.5 rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3.5 transition hover:border-silver-500/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-silver-400"
            >
              <span className="flex items-start justify-between gap-3">
                <span className="font-bold leading-snug text-white">{guide.title}</span>
                <span aria-hidden="true" className="shrink-0 text-silver-400 transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none">→</span>
              </span>
              <span className="line-clamp-3 flex-1 text-sm leading-relaxed text-neutral-300">{guide.description}</span>
              <EntryBadges label={guide.badgeLabel} badges={[{ label: guide.scope, tone: 'accent' }]} />
            </Link>
          </li>
        ))}
      </ul>

      <nav aria-label="Kategorie przewodników" className="mt-4 flex flex-wrap gap-2">
        {GUIDE_CATEGORIES.map(cat => (
          <Link
            key={cat.id}
            href={`/poradniki#kategoria-${cat.id}`}
            className="inline-flex min-h-11 items-center rounded-full border border-white/20 bg-white/5 px-3.5 text-sm font-semibold text-neutral-200 transition hover:border-silver-400 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-silver-400"
          >
            {cat.label} · {guidesInCategory(cat.id).length}
          </Link>
        ))}
      </nav>

      <div className="mt-5 flex flex-wrap gap-2.5">
        <Link
          href="/poradniki"
          className="inline-flex min-h-11 items-center rounded-full bg-silver-500 px-5 text-sm font-bold text-neutral-950 transition hover:bg-silver-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-silver-300"
        >
          Wszystkie {DECISION_GUIDES.length} przewodników <span aria-hidden="true" className="ml-1.5">→</span>
        </Link>
        <Link
          href="/kody-obd"
          className="inline-flex min-h-11 items-center rounded-full border border-white/25 bg-white/5 px-5 text-sm font-bold text-neutral-100 transition hover:border-silver-400 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-silver-400"
        >
          {obdCount} kart kodów OBD <span aria-hidden="true" className="ml-1.5">→</span>
        </Link>
      </div>
    </section>
  );
}
