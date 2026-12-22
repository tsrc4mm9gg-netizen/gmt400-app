import { describe, expect, it } from 'vitest';
import { partHref, toolHref, validateGuideTree } from './guide-tree';
import {
  MPFI_GRAPHICS,
  MPFI_NODES,
  MPFI_PARTS,
  MPFI_START,
  MPFI_TOOLS,
  MPFI_VALUES,
} from './mpfi-guide';

describe('przewodnik Konwersja CSFI→MPFI — drzewko decyzyjne', () => {
  it('drzewko jest kompletne: 29 węzłów, osiągalność, części, narzędzia, grafiki', () => {
    const errors = validateGuideTree(
      MPFI_NODES,
      MPFI_START,
      new Set(MPFI_PARTS.map(p => p.id)),
      new Set(MPFI_TOOLS.map(t => t.name)),
      new Set(Object.keys(MPFI_GRAPHICS)),
    );
    expect(errors).toEqual([]);
    expect(Object.keys(MPFI_NODES)).toHaveLength(29);
    expect(Object.keys(MPFI_GRAPHICS)).toHaveLength(4);
  });

  it('każdy liść rozwiązania ma części albo linki wewnętrzne', () => {
    for (const node of Object.values(MPFI_NODES)) {
      if (node.kind !== 'solution') continue;
      expect((node.partIds?.length ?? 0) + (node.links?.length ?? 0), node.id).toBeGreaterThan(0);
    }
  });

  it('linki afiliacyjne: ASIN = konkretny produkt, reszta wyszukiwanie, zawsze tag', () => {
    for (const part of MPFI_PARTS) {
      const href = partHref(part);
      expect(href).toContain('tag=gmt400pl-20');
      if (part.asin) expect(href).toBe(`https://www.amazon.de/dp/${part.asin}?tag=gmt400pl-20`);
      else expect(href).toContain('amazon.de/s?k=');
    }
    for (const tool of MPFI_TOOLS) {
      expect(toolHref(tool)).toContain('amazon.de/s?k=');
      expect(toolHref(tool)).toContain('tag=gmt400pl-20');
    }
    // ASIN tylko zweryfikowane (wcześniej zestawy ACDelco i filtr; 20.12.2026 FJ503 i MS90131).
    expect(MPFI_PARTS.filter(p => p.asin).map(p => p.id).sort()).toEqual(
      ['felpro-ms90131', 'filtr-gf652', 'mpfi-v6', 'mpfi-v8', 'standard-fj503'],
    );
  });

  it('kluczowe wartości i numery części są na miejscu', () => {
    const text =
      JSON.stringify(MPFI_NODES) + JSON.stringify(MPFI_PARTS) + JSON.stringify(MPFI_VALUES);
    for (const needle of [
      '60–66 psi',
      '55–60 psi',
      '40 psi',
      '217-3029',
      '217-3028',
      '93441235',
      '12568332',
      'FJ504',
      'FJ503',
      'FJ10565',
      '17113206',
      '17113215',
      '93442096',
      'MS90131',
      'MS90269',
      'TSB 00-06-04-003B',
      'P0300',
      'P0171',
      'P0174',
      '5 N·m',
      '10 N·m',
      '150 psi',
    ]) {
      expect(text, needle).toContain(needle);
    }
    // FJ504 to Standard, nie Delphi — korekta ma być w treści.
    expect(text).toContain('Standard Motor Products (nie Delphi');
    expect(text).toContain('cały korpus');
  });

  it('linki zwrotne: paliwo, zapłon, uszczelki, diagnoza, silniki, momenty', () => {
    const hrefs = Object.values(MPFI_NODES).flatMap(n => (n.links ?? []).map(l => l.href));
    for (const href of [
      '/poradniki/paliwo-csfi',
      '/poradniki/zaplon',
      '/poradniki/uszczelki-kolektora',
      '/diagnoza',
      '/silniki/5-7-vortec-l31',
      '/silniki/5-0-vortec-l30',
      '/silniki/4-3-vortec-l35',
      '/momenty-dokrecania',
      '/pojemnosci',
      '/kody-obd/p0300',
    ]) {
      expect(hrefs, href).toContain(href);
    }
  });
});
