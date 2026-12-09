import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    // Tylko prawdziwe testy jednostkowe Vitest.
    // Bez tego Vitest zbiera też testy Playwright (tests/*.spec.cjs)
    // i testy node:test (tests/*.test.*), które padają już na zbieraniu
    // — tak padł Quality gate w PR #112 (98 z 99 plików).
    // Testy node:test uruchamia osobny krok „Run unit tests" (node --test).
    include: ['src/**/*.test.ts'],
  },
});
