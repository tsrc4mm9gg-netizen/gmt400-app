/** Polska odmiana rzeczownika „wynik” po liczebniku: 1 wynik, 2–4 wyniki, 5+ wyników. */
export function searchResultsLabel(count: number): string {
  if (count === 1) return 'wynik';
  const lastDigit = count % 10;
  const lastTwoDigits = count % 100;
  if (lastDigit >= 2 && lastDigit <= 4 && (lastTwoDigits < 12 || lastTwoDigits > 14)) return 'wyniki';
  return 'wyników';
}
