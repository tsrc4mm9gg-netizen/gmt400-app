import { describe, expect, it } from 'vitest';
import { partHref, toolHref, validateGuideTree } from './guide-tree';
import {
  ZAPLON_GRAPHICS,
  ZAPLON_NODES,
  ZAPLON_PARTS,
  ZAPLON_START,
  ZAPLON_TOOLS,
} from './zaplon-guide';

describe('przewodnik Zapłon — drzewko decyzyjne', () => {
  it('drzewko jest kompletne: osiągalność, części, narzędzia, grafiki', () => {
    const errors = validateGuideTree(
      ZAPLON_NODES,
      ZAPLON_START,
      new Set(ZAPLON_PARTS.map(p => p.id)),
      new Set(ZAPLON_TOOLS.map(t => t.name)),
      new Set(Object.keys(ZAPLON_GRAPHICS)),
    );
    expect(errors).toEqual([]);
    expect(Object.keys(ZAPLON_NODES)).toHaveLength(29);
  });

  it('każdy liść rozwiązania ma części albo linki wewnętrzne', () => {
    for (const node of Object.values(ZAPLON_NODES)) {
      if (node.kind !== 'solution') continue;
      expect((node.partIds?.length ?? 0) + (node.links?.length ?? 0), node.id).toBeGreaterThan(0);
    }
  });

  it('linki afiliacyjne: ASIN = konkretny produkt, reszta wyszukiwanie, zawsze tag', () => {
    for (const part of ZAPLON_PARTS) {
      const href = partHref(part);
      expect(href).toContain('tag=gmt400pl-20');
      if (part.asin) expect(href).toBe(`https://www.amazon.de/dp/${part.asin}?tag=gmt400pl-20`);
      else expect(href).toContain('amazon.de/s?k=');
    }
    for (const tool of ZAPLON_TOOLS) {
      expect(toolHref(tool)).toContain('amazon.de/s?k=');
      expect(toolHref(tool)).toContain('tag=gmt400pl-20');
    }
    expect(ZAPLON_PARTS.filter(p => p.asin).length).toBeGreaterThanOrEqual(5);
  });

  it('kluczowe wartości i numery części są na miejscu', () => {
    const text = JSON.stringify(ZAPLON_NODES) + JSON.stringify(ZAPLON_PARTS);
    for (const needle of ['0,060 in', '41-932', '9718Q', 'D329A', 'D465', 'D577', 'D1943A', '12596851', '10485432', '60–66 psi', '1-8-4-3-6-5-7-2', 'cam retard']) {
      expect(text, needle).toContain(needle);
    }
    // Zestaw V6 oznaczony jako nie do V8, P0335 wyjaśniony jako kod diesla.
    expect(text).toContain('9746MM');
    expect(text).toContain('P0335');
  });
});
