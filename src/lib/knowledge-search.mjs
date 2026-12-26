import { prepareQuery, scoreDocument } from './search-aliases.mjs';
import { fuzzyFallback } from './search-fuzzy.mjs';

export function normalizeSearch(value) {
  return String(value ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ł/gi, 'l').toLowerCase().replace(/\s+/g, ' ').trim();
}

export function tokenizeSearch(query) {
  return [...new Set(normalizeSearch(query).split(/[^a-z0-9]+/).filter(Boolean))];
}

export function searchDocuments(documents, query) {
  const prepared = prepareQuery(query);
  if (prepared.normalized.length < 2 || !prepared.tokens.length) return [];
  const seen = new Set();
  const results = documents.map((document, index) => {
    const body = [document.title, document.description, ...(document.keywords || [])].join(' ');
    return { document, score: scoreDocument(prepared, { title: document.title, body, id: document.id }), index };
  }).filter(result => {
    if (!result.score || seen.has(result.document.id)) return false;
    seen.add(result.document.id);
    return true;
  }).sort((a, b) => b.score - a.score || a.index - b.index);
  if (results.length) return results;
  // Literówka w jednowyrazowym zapytaniu („p1354”, „hamulze”) — Fuse.js.
  return fuzzyFallback(documents, query, (document) => ({
    title: document.title,
    body: [document.description, ...(document.keywords || [])].join(' '),
  })).map((document) => ({ document, score: 1, index: documents.indexOf(document) }));
}

/** Notka o luce w treści (np. spalanie) albo null — do pokazania nad wynikami. */
export function searchNote(query) {
  return prepareQuery(query).note;
}
