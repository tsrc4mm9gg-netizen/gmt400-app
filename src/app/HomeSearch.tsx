import Link from 'next/link';

/* Przykłady oparte o istniejące treści serwisu (te same hasła co w wyszukiwarce głównej). */
const EXAMPLES: { label: string; query: string }[] = [
  { label: 'Kod OBD: P0300', query: 'P0300' },
  { label: 'Objaw: nie odpala', query: 'nie odpala' },
  { label: 'Część: pompa paliwa', query: 'pompa paliwa' },
  { label: 'Model: Tahoe', query: 'Tahoe' },
];

export default function HomeSearch() {
  return (
    <form action="/szukaj" method="get" role="search" className="px-4 pb-4">
      <label htmlFor="home-search-secondary" className="sr-only">Szukaj w encyklopedii GMT400 — pełne wyniki</label>
      <p id="home-search-secondary-hint" className="sr-only">Kod OBD, objaw, część albo model. Polskie znaki są opcjonalne.</p>
      <div className="flex gap-2">
        <input
          id="home-search-secondary"
          name="q"
          type="search"
          inputMode="search"
          enterKeyHint="search"
          autoComplete="off"
          autoCorrect="off"
          spellCheck={false}
          aria-describedby="home-search-secondary-hint"
          maxLength={120}
          placeholder="Szukaj: kod, objaw, część…"
          className="min-h-14 min-w-0 flex-1 rounded-xl border-2 border-silver-600 bg-neutral-900 px-4 text-lg text-white placeholder:text-neutral-500 focus:border-silver-400 focus:outline-none focus:ring-2 focus:ring-silver-400/50"
        />
        <button type="submit" className="min-h-14 shrink-0 rounded-xl bg-silver-600 px-5 text-lg font-bold text-neutral-950 shadow-lg shadow-silver-600/30 transition hover:bg-silver-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-silver-400">
          Szukaj
        </button>
      </div>
      <div className="mt-2 flex flex-wrap items-center gap-2">
        <span className="text-xs font-semibold uppercase tracking-wide text-neutral-400">Przykłady:</span>
        {EXAMPLES.map(example => (
          <Link
            key={example.query}
            href={`/szukaj?q=${encodeURIComponent(example.query)}`}
            data-testid="home-search-example"
            className="inline-flex min-h-11 items-center rounded-full border border-white/15 bg-neutral-900 px-4 text-sm text-silver-100 transition hover:border-silver-400 hover:bg-neutral-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-silver-400"
          >
            {example.label}
          </Link>
        ))}
      </div>
    </form>
  );
}
