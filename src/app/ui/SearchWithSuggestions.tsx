'use client';

import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';

type Suggestion = {
  type: 'usterka' | 'diy' | 'kod' | 'czesc' | 'model';
  title: string;
  href: string;
};

const SUGGESTIONS: Suggestion[] = [
  { type: 'usterka', title: 'Nie odpala', href: '/usterki?q=nie+odpala' },
  { type: 'usterka', title: 'Szarpie / gaśnie', href: '/usterki?q=szarpie' },
  { type: 'usterka', title: 'Skrzynia ślizga', href: '/usterki?q=skrzynia' },
  { type: 'usterka', title: 'Przegrzewa się', href: '/usterki?q=przegrzewa' },
  { type: 'usterka', title: 'Check Engine', href: '/kody-obd' },
  { type: 'diy', title: 'Wymiana oleju', href: '/diy?q=olej' },
  { type: 'diy', title: 'Wymiana świec', href: '/diy?q=swiece' },
  { type: 'diy', title: 'Wymiana klocków', href: '/diy?q=klocki' },
  { type: 'diy', title: 'Wymiana filtra ATF', href: '/diy?q=atf' },
  { type: 'kod', title: 'P0300 — wypadanie zapłonu', href: '/kody-obd/p0300' },
  { type: 'kod', title: 'P0171 — uboga mieszanka', href: '/kody-obd/p0171' },
  { type: 'kod', title: 'P0440 — EVAP', href: '/kody-obd/p0440' },
  { type: 'czesc', title: 'Filtr oleju PF52', href: '/katalog-czesci#filtry' },
  { type: 'czesc', title: 'Świece 41-932', href: '/katalog-czesci#zaplon' },
  { type: 'czesc', title: 'Pompa paliwa EP381', href: '/katalog-czesci#paliwo' },
  { type: 'model', title: 'Tahoe', href: '/modele?q=tahoe' },
  { type: 'model', title: 'Suburban', href: '/modele?q=suburban' },
  { type: 'model', title: 'Silverado', href: '/modele?q=silverado' },
  { type: 'model', title: 'Sierra', href: '/modele?q=sierra' },
  { type: 'model', title: 'Yukon', href: '/modele?q=yukon' },
];

const TYPE_LABELS: Record<Suggestion['type'], string> = {
  usterka: 'Usterka',
  diy: 'DIY',
  kod: 'Kod OBD',
  czesc: 'Część',
  model: 'Model',
};

/* Kolejność grup: najpierw to, od czego zwykle zaczyna się diagnoza. */
const TYPE_ORDER: Suggestion['type'][] = ['usterka', 'kod', 'czesc', 'diy', 'model'];

/* Przykłady pokazywane przed wpisaniem zapytania — wybór z istniejącej listy wyżej. */
const EXAMPLES: Suggestion[] = [
  SUGGESTIONS.find(s => s.title.startsWith('P0300'))!,
  SUGGESTIONS.find(s => s.title === 'Nie odpala')!,
  SUGGESTIONS.find(s => s.title.startsWith('Pompa paliwa'))!,
  SUGGESTIONS.find(s => s.title === 'Tahoe')!,
];

const EMPTY_STATE_QUERIES = ['P0300', 'nie odpala', 'pompa paliwa', 'Tahoe'];
const focusRing = 'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-silver-400';

/* Polskie znaki opcjonalne: „swiece” znajduje „Świece”. */
function fold(value: string): string {
  return value.toLocaleLowerCase('pl').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ł/g, 'l');
}

export default function SearchWithSuggestions() {
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState<Suggestion[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const suggestionsRef = useRef<HTMLDivElement>(null);
  const router = useRouter();

  const trimmed = query.trim();
  const displayed = trimmed.length < 2 ? EXAMPLES : suggestions;
  const panelOpen = showSuggestions && (displayed.length > 0 || trimmed.length >= 2);

  /* Grupowanie po istniejącym polu `type` podpowiedzi; indeksy płaskie do klawiatury. */
  let optionCursor = 0;
  const groups = TYPE_ORDER
    .map(type => ({
      type,
      label: TYPE_LABELS[type],
      rows: displayed.filter(s => s.type === type).map(s => ({ suggestion: s, index: optionCursor++ })),
    }))
    .filter(group => group.rows.length > 0);
  const flatRows = groups.flatMap(group => group.rows);
  const activeId = selectedIndex >= 0 && flatRows[selectedIndex]
    ? `home-search-option-${flatRows[selectedIndex].index}`
    : undefined;

  /* Lista jest mała i statyczna — filtrujemy od razu, bez opóźnienia i migania pustego stanu. */
  function filterSuggestions(q: string) {
    if (q.trim().length < 2) {
      setSuggestions([]);
      return;
    }
    const needle = fold(q.trim());
    const filtered = SUGGESTIONS.filter(s =>
      fold(`${s.title} ${TYPE_LABELS[s.type]}`).includes(needle)
    ).slice(0, 6);
    setSuggestions(filtered);
    setSelectedIndex(-1);
  }

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (
        suggestionsRef.current &&
        !suggestionsRef.current.contains(e.target as Node) &&
        inputRef.current &&
        !inputRef.current.contains(e.target as Node)
      ) {
        setShowSuggestions(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  function openSuggestion(suggestion: Suggestion) {
    router.push(suggestion.href);
    setShowSuggestions(false);
    setSelectedIndex(-1);
  }

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === 'Escape' && showSuggestions) {
      e.preventDefault();
      setShowSuggestions(false);
      setSelectedIndex(-1);
      return;
    }
    if (!panelOpen || flatRows.length === 0) return;

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex(i => Math.min(i + 1, flatRows.length - 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex(i => Math.max(i - 1, -1));
    } else if (e.key === 'Enter' && selectedIndex >= 0 && flatRows[selectedIndex]) {
      e.preventDefault();
      openSuggestion(flatRows[selectedIndex].suggestion);
    }
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (selectedIndex >= 0 && flatRows[selectedIndex]) {
      openSuggestion(flatRows[selectedIndex].suggestion);
    } else if (trimmed) {
      router.push(`/szukaj?q=${encodeURIComponent(trimmed)}`);
      setShowSuggestions(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      onBlur={e => { if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget as Node)) { setShowSuggestions(false); setSelectedIndex(-1); } }}
      role="search"
      className="relative px-4 pb-4"
    >
      <label htmlFor="home-search" className="sr-only">Szukaj w encyklopedii GMT400</label>
      <p id="home-search-hint" className="sr-only">Kod OBD, objaw, część albo model. Strzałki wybierają podpowiedź, Enter otwiera, Escape zamyka podpowiedzi.</p>
      <div className="flex gap-2">
        <input
          ref={inputRef}
          id="home-search"
          type="search"
          inputMode="search"
          enterKeyHint="search"
          role="combobox"
          aria-expanded={panelOpen}
          aria-controls="home-search-listbox"
          aria-activedescendant={activeId}
          aria-autocomplete="list"
          aria-describedby="home-search-hint"
          value={query}
          onChange={e => { setQuery(e.target.value); filterSuggestions(e.target.value); setShowSuggestions(true); setSelectedIndex(-1); }}
          onFocus={() => setShowSuggestions(true)}
          onKeyDown={handleKeyDown}
          maxLength={120}
          placeholder="Szukaj: kod, objaw, część…"
          autoComplete="off"
          autoCorrect="off"
          spellCheck={false}
          className="min-h-14 min-w-0 flex-1 rounded-xl border-2 border-silver-600 bg-neutral-900 px-4 text-lg text-white placeholder:text-neutral-500 focus:border-silver-400 focus:outline-none focus:ring-2 focus:ring-silver-400/50"
        />
        <button type="submit" className={`min-h-14 shrink-0 rounded-xl bg-silver-600 px-5 text-lg font-bold text-neutral-950 shadow-lg shadow-silver-600/30 transition hover:bg-silver-500 ${focusRing}`}>
          Szukaj
        </button>
      </div>

      {panelOpen && (
        <div
          ref={suggestionsRef}
          className="absolute left-4 right-4 top-full z-50 mt-1 max-h-80 overflow-auto rounded-2xl border border-silver-500/30 bg-neutral-950 shadow-2xl shadow-black/50"
        >
          {flatRows.length === 0 ? (
            <div data-testid="home-search-empty" className="px-4 py-4">
              <p className="text-sm text-neutral-200">Brak podpowiedzi dla „{trimmed}”.</p>
              <p className="mt-1 text-sm text-neutral-400">Naciśnij Enter, by szukać w całej bazie, albo wybierz przykład:</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {EMPTY_STATE_QUERIES.map(item => (
                  <button
                    key={item}
                    type="button"
                    data-testid="home-search-empty-suggestion"
                    onClick={() => { setQuery(item); filterSuggestions(item); setShowSuggestions(true); setSelectedIndex(-1); inputRef.current?.focus(); }}
                    className={`min-h-11 rounded-full border border-silver-500/50 bg-neutral-900 px-4 text-sm font-medium text-silver-100 transition hover:border-silver-300 ${focusRing}`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div id="home-search-listbox" role="listbox" aria-label={trimmed.length < 2 ? 'Przykładowe wyszukiwania' : 'Podpowiedzi wyszukiwania'} className="py-1">
              {trimmed.length < 2 && (
                <p className="px-4 pb-1 pt-2 text-xs font-semibold uppercase tracking-wide text-neutral-400">Przykłady — kod, objaw, część, model</p>
              )}
              {groups.map(group => (
                <div key={group.type} role="group" aria-labelledby={`home-search-group-${group.type}`}>
                  <p id={`home-search-group-${group.type}`} className="flex items-center gap-2 px-4 pb-0.5 pt-2 text-xs font-semibold uppercase tracking-wide text-silver-300">
                    <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-silver-400" />{group.label}
                  </p>
                  {group.rows.map(({ suggestion: s, index }) => (
                    <button
                      key={s.href + s.title}
                      type="button"
                      id={`home-search-option-${index}`}
                      role="option"
                      aria-selected={index === selectedIndex}
                      tabIndex={-1}
                      onMouseEnter={() => setSelectedIndex(index)}
                      onClick={() => openSuggestion(s)}
                      className={`flex min-h-11 w-full items-center gap-3 border-l-2 px-4 py-2 text-left transition hover:bg-neutral-800 ${index === selectedIndex ? 'border-silver-400 bg-neutral-800' : 'border-transparent'} ${focusRing}`}
                    >
                      <span className="shrink-0 rounded-full border border-white/15 bg-neutral-900 px-2 py-0.5 text-xs text-neutral-300">
                        {TYPE_LABELS[s.type]}
                      </span>
                      <span className="min-w-0 text-white">{s.title}</span>
                    </button>
                  ))}
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </form>
  );
}
