// Fallback wyszukiwarki na literówki (Fuse.js, Apache-2.0).
// Używany WYŁĄCZNIE, gdy zwykłe wyszukiwanie (search-aliases) nie dało
// żadnego wyniku i zapytanie jest jednowyrazowe — dzięki temu reguła AND
// („P0300 EVAP” = 0 wyników) i trasy do poradników działają jak wcześniej,
// a „p1354” albo „hamulze” przestają dawać pustą stronę.
import Fuse from 'fuse.js';
import { normalizeSearch } from './search-aliases.mjs';

/**
 * @param {readonly any[]} items dokumenty do przeszukania
 * @param {string} query zapytanie użytkownika
 * @param {(item:any)=>{title:string, body?:string}} textOf tytuł i treść dokumentu
 * @param {number} [limit]
 * @returns {any[]} dopasowane dokumenty, najlepsze pierwsze (pusta lista = brak)
 */
export function fuzzyFallback(items, query, textOf, limit = 12) {
  const normalized = normalizeSearch(query);
  const tokens = normalized.split(/[^a-z0-9]+/).filter(Boolean);
  // Tylko jedno słowo i co najmniej 4 znaki: krótsze zapytania („p30”)
  // obsługuje zwykłe wyszukiwanie, a fuzzy dawałby głównie szum.
  if (tokens.length !== 1 || tokens[0].length < 4 || !items.length) return [];
  const docs = items.map((item, index) => {
    const { title, body } = textOf(item);
    return {
      item,
      index,
      title: normalizeSearch(title),
      // Treść przycinamy: Fuse na bardzo długim tekście dopasowuje przypadkowe
      // podciągi; tytuł i początek opisu wystarczają do literówek.
      body: normalizeSearch(body ?? '').slice(0, 600),
    };
  });
  const fuse = new Fuse(docs, {
    includeScore: true,
    ignoreLocation: true,
    minMatchCharLength: 3,
    // 0 = identyczne, 1 = nic wspólnego. Zmierzono na przykładowych
    // dokumentach: jedna literówka w kodzie („p1354”) daje ok. 0.55,
    // w słowie („hamulze”) ok. 0.39, a losowe „xyzabc” ok. 0.84.
    // Próg 0.6 łapie literówki i odrzuca luźne skojarzenia.
    threshold: 0.6,
    keys: [
      { name: 'title', weight: 0.75 },
      { name: 'body', weight: 0.25 },
    ],
  });
  return fuse
    .search(tokens[0], { limit })
    .filter((result) => (result.score ?? 1) <= 0.6)
    .map((result) => result.item.item);
}
