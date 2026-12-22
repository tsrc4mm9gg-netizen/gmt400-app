import { describe, expect, it } from 'vitest';
import { partHref, toolHref, validateGuideTree } from './guide-tree';
import {
  MOST_GRAPHICS,
  MOST_NODES,
  MOST_PARTS,
  MOST_START,
  MOST_TOOLS,
  MOST_VALUES,
} from './tylny-most-guide';

describe('przewodnik Tylny most i G80 Gov-Loc — drzewko decyzyjne', () => {
  it('drzewko jest kompletne: osiągalność, części, narzędzia, grafiki', () => {
    const errors = validateGuideTree(
      MOST_NODES,
      MOST_START,
      new Set(MOST_PARTS.map(p => p.id)),
      new Set(MOST_TOOLS.map(t => t.name)),
      new Set(Object.keys(MOST_GRAPHICS)),
    );
    expect(errors).toEqual([]);
    expect(Object.keys(MOST_NODES)).toHaveLength(29);
    expect(Object.keys(MOST_GRAPHICS)).toHaveLength(4);
  });

  it('każdy liść rozwiązania ma części albo linki wewnętrzne', () => {
    for (const node of Object.values(MOST_NODES)) {
      if (node.kind !== 'solution') continue;
      expect((node.partIds?.length ?? 0) + (node.links?.length ?? 0), node.id).toBeGreaterThan(0);
    }
  });

  it('linki afiliacyjne: wyszukiwanie Amazon z tagiem, bez niezweryfikowanych ASIN', () => {
    for (const part of MOST_PARTS) {
      const href = partHref(part);
      expect(href).toContain('tag=gmt400pl-20');
      expect(part.asin, part.id).toBeUndefined();
      expect(href).toContain('amazon.de/s?k=');
    }
    for (const tool of MOST_TOOLS) {
      expect(toolHref(tool)).toContain('amazon.de/s?k=');
      expect(toolHref(tool)).toContain('tag=gmt400pl-20');
    }
  });

  it('kluczowe wartości z manuala są na miejscu', () => {
    const text =
      JSON.stringify(MOST_NODES) + JSON.stringify(MOST_PARTS) + JSON.stringify(MOST_VALUES);
    for (const needle of [
      '1052271',
      '12346140',
      'friction modifier',
      '100 obr./min',
      '32 km/h',
      'G80',
      'GU6',
      'GT4',
      'GT5',
      '2,6 l',
      '0,13–0,23 mm',
      '27 N·m',
      '14-bolt',
      'doświadczenie forum',
    ]) {
      expect(text, needle).toContain(needle);
    }
  });

  it('linki zwrotne: przewodniki, diagnoza, RPO, momenty, pojemności', () => {
    const hrefs = Object.values(MOST_NODES).flatMap(n => (n.links ?? []).map(l => l.href));
    for (const href of [
      '/poradniki/naped-4x4',
      '/poradniki/hamulce-abs',
      '/poradniki/zamiennosc',
      '/poradniki/gdzie-kupic',
      '/diagnoza',
      '/usterki',
      '/narzedzia/rpo',
      '/diy/wymiana-czujnika-vss',
      '/momenty-dokrecania',
      '/pojemnosci',
    ]) {
      expect(hrefs, href).toContain(href);
    }
  });
});
