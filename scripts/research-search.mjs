// Skrypt badawczy: zbiera surowe wyniki wyszukiwania z Perplexity Search API
// (tytuł, URL, fragment, data) — linki-źródła przed pisaniem lub weryfikacją poradnika.
// Nie generuje odpowiedzi i nie jest publicznym endpointem: klucz zostaje na serwerze.
//
// Użycie:
//   PERPLEXITY_API_KEY=... node scripts/research-search.mjs "pytanie 1" ["pytanie 2" ...]
//   Opcje: --max-results N (domyślnie 5, maks. 10), --refresh (pomiń pamięć podręczną)
// Koszt: jedno zapytanie z maksymalnie 5 pytaniami to jedna jednostka rozliczeniowa;
// zawsze Fast Search (ok. 0,001 USD za zapytanie). Wyniki zapisywane są na dysku
// i używane ponownie przez 30 dni, żeby nie płacić dwa razy za to samo pytanie.
// Klucz: tylko ze zmiennej środowiskowej PERPLEXITY_API_KEY — nigdy go nie wypisuj,
// nie loguj ani nie zapisuj w plikach. Nigdy z prefiksem NEXT_PUBLIC_.
import { readFile, writeFile, mkdir, stat } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';
import path from 'node:path';

const API_URL = 'https://api.perplexity.ai/search';
const CACHE_TTL_DAYS = 30;
const MAX_QUERIES_PER_REQUEST = 5;

const cacheDir = fileURLToPath(new URL('.cache/', import.meta.url));

function slugify(text) {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 60) || 'zapytanie';
}

function cachePath(queries, maxResults) {
  const key = createHash('sha256')
    .update(JSON.stringify({ queries, maxResults, search_type: 'fast' }))
    .digest('hex')
    .slice(0, 16);
  return path.join(cacheDir, `research-${slugify(queries[0])}-${key}.json`);
}

async function readCache(file) {
  try {
    const info = await stat(file);
    const ageDays = (Date.now() - info.mtimeMs) / 86400000;
    if (ageDays > CACHE_TTL_DAYS) return null;
    const data = JSON.parse(await readFile(file, 'utf8'));
    if (!Array.isArray(data.results)) return null;
    return data;
  } catch {
    return null;
  }
}

function dedupeByUrl(results) {
  const seen = new Set();
  return results.filter((r) => {
    if (!r?.url || seen.has(r.url)) return false;
    seen.add(r.url);
    return true;
  });
}

async function search(queries, maxResults) {
  const key = process.env.PERPLEXITY_API_KEY;
  if (!key) throw new Error('Brak PERPLEXITY_API_KEY w środowisku. Ustaw go lokalnie, np. export PERPLEXITY_API_KEY=... (nigdy nie wklejaj klucza na czacie).');
  const body = JSON.stringify({ query: queries.length === 1 ? queries[0] : queries, max_results: maxResults, search_type: 'fast' });
  const response = await fetch(API_URL, {
    method: 'POST',
    headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
    body,
    redirect: 'error',
    signal: AbortSignal.timeout(30000),
  });
  if (response.status === 429) {
    const retryAfter = response.headers.get('retry-after');
    throw new Error(`Perplexity: limit zapytań (429). ${retryAfter ? `Spróbuj ponownie po ${retryAfter} s.` : 'Spróbuj później.'} Nie ponawiam automatycznie.`);
  }
  if (!response.ok) throw new Error(`Perplexity HTTP ${response.status}; nic nie zapisano.`);
  const payload = await response.json();
  if (!Array.isArray(payload.results)) throw new Error('Nieoczekiwana odpowiedź Perplexity: brak results[].');
  return payload.results.map((r) => ({ title: r.title, url: r.url, snippet: r.snippet, date: r.date ?? r.last_updated ?? null }));
}

function parseArgs(argv) {
  const queries = [];
  let maxResults = 5;
  let refresh = false;
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === '--refresh') refresh = true;
    else if (arg === '--max-results') {
      maxResults = Number(argv[++i]);
      if (!Number.isInteger(maxResults) || maxResults < 1 || maxResults > 10) throw new Error('--max-results przyjmuje liczbę całkowitą 1–10.');
    } else if (arg.startsWith('--')) throw new Error(`Nieznana opcja: ${arg}`);
    else queries.push(arg);
  }
  if (!queries.length) throw new Error('Podaj co najmniej jedno pytanie, np. node scripts/research-search.mjs "GMT400 L31 SFI".');
  if (queries.length > MAX_QUERIES_PER_REQUEST) throw new Error(`Jedno zapytanie API to maks. ${MAX_QUERIES_PER_REQUEST} pytań (1 jednostka rozliczeniowa).`);
  return { queries, maxResults, refresh };
}

async function main() {
  const { queries, maxResults, refresh } = parseArgs(process.argv.slice(2));
  const file = cachePath(queries, maxResults);
  let results;
  let fromCache = false;
  if (!refresh) {
    const cached = await readCache(file);
    if (cached) {
      results = cached.results;
      fromCache = true;
    }
  }
  if (!results) {
    results = dedupeByUrl(await search(queries, maxResults));
    await mkdir(cacheDir, { recursive: true });
    await writeFile(file, JSON.stringify({ queries, maxResults, search_type: 'fast', fetchedAt: new Date().toISOString(), results }, null, 2));
  }
  console.log(`Wyniki: ${results.length}${fromCache ? ' (z pamięci podręcznej, bez kosztu)' : ''}`);
  for (const r of results) console.log(`- ${r.title}\n  ${r.url}`);
}

main().catch((error) => {
  console.error(`Błąd: ${error.message}`);
  process.exit(1);
});
