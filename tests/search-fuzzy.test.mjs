import test from 'node:test';
import assert from 'node:assert/strict';
import { fuzzyFallback } from '../src/lib/search-fuzzy.mjs';
import { searchDocuments } from '../src/lib/knowledge-search.mjs';

const documents = [
  { id: 'p1345', title: 'P1345 — CMP retard, rozdzielacz', description: 'Cam retard i korelacja czujnika wałka rozrządu.' },
  { id: 'hamulce', title: 'Hamulce i ABS — miękki pedał', description: 'Pompa hamulcowa, klocki, tarcze, odpowietrzanie.' },
  { id: 'p0300', title: 'P0300 — wypadanie zapłonu', description: 'Świece, przewody, kopułka, misfire.' },
  { id: 'skrzynia', title: 'Skrzynia 4L60-E', description: 'Ślizganie, solenoidy, płyn ATF.' },
];

test('literówka w kodzie znajduje właściwy dokument', () => {
  assert.equal(searchDocuments(documents, 'p1354')[0]?.document.id, 'p1345');
  assert.equal(searchDocuments(documents, 'p03000')[0]?.document.id, 'p0300');
});

test('literówka w słowie znajduje właściwy dokument', () => {
  assert.equal(searchDocuments(documents, 'hamulze')[0]?.document.id, 'hamulce');
  assert.equal(searchDocuments(documents, 'skrzynja')[0]?.document.id, 'skrzynia');
});

test('reguła AND zostaje: zapytanie dwuwyrazowe bez trafienia daje 0', () => {
  assert.equal(searchDocuments(documents, 'P0300 EVAP').length, 0);
});

test('losowe zapytanie i za krótkie zapytanie dają 0', () => {
  assert.equal(searchDocuments(documents, 'xyzabc').length, 0);
  assert.equal(fuzzyFallback(documents, 'p30', (d) => ({ title: d.title })).length, 0);
});

test('dokładne trafienie nie jest zastępowane fuzzy', () => {
  assert.equal(searchDocuments(documents, 'p0300')[0]?.document.id, 'p0300');
  assert.equal(searchDocuments(documents, 'hamulce')[0]?.document.id, 'hamulce');
});
