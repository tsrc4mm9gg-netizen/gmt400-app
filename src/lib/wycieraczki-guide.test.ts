import { describe, expect, it } from 'vitest';
import { partHref, toolHref, validateGuideTree } from './guide-tree';
import {
  WYCIERACZKI_GRAPHICS,
  WYCIERACZKI_NODES,
  WYCIERACZKI_PARTS,
  WYCIERACZKI_START,
  WYCIERACZKI_TOOLS,
  WYCIERACZKI_VALUES,
} from './wycieraczki-guide';

describe('przewodnik Wycieraczki — drzewko decyzyjne', () => {
  it('drzewko jest kompletne: osiągalność, części, narzędzia, grafiki', () => {
    const errors = validateGuideTree(
      WYCIERACZKI_NODES,
      WYCIERACZKI_START,
      new Set(WYCIERACZKI_PARTS.map(p => p.id)),
      new Set(WYCIERACZKI_TOOLS.map(t => t.name)),
      new Set(Object.keys(WYCIERACZKI_GRAPHICS)),
    );
    expect(errors).toEqual([]);
    expect(Object.keys(WYCIERACZKI_NODES)).toHaveLength(29);
    expect(Object.keys(WYCIERACZKI_GRAPHICS)).toHaveLength(4);
    expect(WYCIERACZKI_PARTS).toHaveLength(12);
    expect(WYCIERACZKI_TOOLS).toHaveLength(8);
  });

  it('każdy liść rozwiązania ma części albo linki wewnętrzne', () => {
    for (const node of Object.values(WYCIERACZKI_NODES)) {
      if (node.kind !== 'solution') continue;
      expect((node.partIds?.length ?? 0) + (node.links?.length ?? 0), node.id).toBeGreaterThan(0);
    }
  });

  it('linki afiliacyjne: wyszukiwanie Amazon z tagiem, bez niezweryfikowanych ASIN', () => {
    for (const part of WYCIERACZKI_PARTS) {
      const href = partHref(part);
      expect(href).toContain('tag=gmt400pl-20');
      expect(part.asin, part.id).toBeUndefined();
      expect(href).toContain('amazon.de/s?k=');
    }
    for (const tool of WYCIERACZKI_TOOLS) {
      expect(toolHref(tool)).toContain('amazon.de/s?k=');
      expect(toolHref(tool)).toContain('tag=gmt400pl-20');
    }
  });

  it('kluczowe fakty, wartości i niepewności są na miejscu', () => {
    const text =
      JSON.stringify(WYCIERACZKI_NODES) + JSON.stringify(WYCIERACZKI_PARTS) + JSON.stringify(WYCIERACZKI_VALUES);
    for (const needle of [
      '906-136',
      '19254082',
      'pulse board',
      'zimne luty',
      '1988–1990',
      '1991+',
      'NIEPEWNE',
      '25 A',
      '680 Ω',
      '450 kΩ',
      '1–22 s',
      '2,6 N·m',
      '7,8–9,5 N',
      '22154886',
      '22154396',
      'pin masy',
    ]) {
      expect(text, needle).toContain(needle);
    }
  });

  it('linki wewnętrzne: diagnoza, schematy, eksploatacja, wnętrze, zamienność', () => {
    const hrefs = Object.values(WYCIERACZKI_NODES).flatMap(n => (n.links ?? []).map(l => l.href));
    for (const href of [
      '/diagnoza',
      '/schematy',
      '/katalog-czesci#wycieraczki',
      '/poradniki/wnetrze',
      '/poradniki/rozruch-ladowanie',
      '/poradniki/zamiennosc',
      '/poradniki/gdzie-kupic',
      '/usterki',
      '/momenty-dokrecania',
      '/pojemnosci',
    ]) {
      expect(hrefs, href).toContain(href);
    }
  });
});
