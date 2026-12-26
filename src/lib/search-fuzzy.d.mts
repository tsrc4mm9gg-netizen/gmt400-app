export function fuzzyFallback<T>(
  items: readonly T[],
  query: string,
  textOf: (item: T) => { title: string; body?: string },
  limit?: number,
): T[];
