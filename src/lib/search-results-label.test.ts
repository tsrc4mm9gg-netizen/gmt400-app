import { describe, expect, it } from 'vitest';
import { searchResultsLabel } from './search-results-label';

describe('searchResultsLabel — polska odmiana „wynik”', () => {
  it('1 wynik', () => {
    expect(searchResultsLabel(1)).toBe('wynik');
  });

  it('2–4 wyniki', () => {
    expect(searchResultsLabel(2)).toBe('wyniki');
    expect(searchResultsLabel(3)).toBe('wyniki');
    expect(searchResultsLabel(4)).toBe('wyniki');
    expect(searchResultsLabel(22)).toBe('wyniki');
  });

  it('5+ wyników (w tym 12–14)', () => {
    expect(searchResultsLabel(0)).toBe('wyników');
    expect(searchResultsLabel(5)).toBe('wyników');
    expect(searchResultsLabel(12)).toBe('wyników');
    expect(searchResultsLabel(14)).toBe('wyników');
    expect(searchResultsLabel(120)).toBe('wyników');
  });
});
