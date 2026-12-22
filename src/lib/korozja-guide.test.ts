import { describe, expect, it } from 'vitest';
import { partHref, toolHref, validateGuideTree } from './guide-tree';
import {
  KOROZJA_GRAPHICS,
  KOROZJA_NODES,
  KOROZJA_PARTS,
  KOROZJA_START,
  KOROZJA_TOOLS,
  KOROZJA_VALUES,
} from './korozja-guide';

describe('przewodnik korozji progów — drzewko decyzyjne', () => {
  it('drzewko jest kompletne: osiągalność, części, narzędzia, grafiki', () => {
    const errors = validateGuideTree(
      KOROZJA_NODES,
      KOROZJA_START,
      new Set(KOROZJA_PARTS.map(p => p.id)),
      new Set(KOROZJA_TOOLS.map(t => t.name)),
      new Set(Object.keys(KOROZJA_GRAPHICS)),
    );
    expect(errors).toEqual([]);
    expect(Object.keys(KOROZJA_NODES)).toHaveLength(29);
    expect(Object.keys(KOROZJA_GRAPHICS)).toHaveLength(4);
    expect(KOROZJA_PARTS).toHaveLength(12);
    expect(KOROZJA_TOOLS).toHaveLength(8);
  });

  it('każdy liść rozwiązania ma części albo linki wewnętrzne', () => {
    for (const node of Object.values(KOROZJA_NODES)) {
      if (node.kind !== 'solution') continue;
      expect((node.partIds?.length ?? 0) + (node.links?.length ?? 0), node.id).toBeGreaterThan(0);
    }
  });

  it('linki afiliacyjne: wyszukiwanie Amazon z tagiem, bez niezweryfikowanych ASIN', () => {
    for (const part of KOROZJA_PARTS) {
      const href = partHref(part);
      expect(href).toContain('tag=gmt400pl-20');
      expect(part.asin, part.id).toBeUndefined();
      expect(href).toContain('amazon.de/s?k=');
    }
    for (const tool of KOROZJA_TOOLS) {
      expect(toolHref(tool)).toContain('amazon.de/s?k=');
      expect(toolHref(tool)).toContain('tag=gmt400pl-20');
    }
  });

  it('kluczowe fakty, wartości i niepewności są na miejscu', () => {
    const text =
      JSON.stringify(KOROZJA_NODES) + JSON.stringify(KOROZJA_PARTS) + JSON.stringify(KOROZJA_VALUES);
    for (const needle of [
      '900-03L',
      '900-02L',
      'T70203',
      'T70625',
      'T70770',
      'T70824',
      '12346225',
      '152,4 mm',
      '14 l/min',
      '155 kPa',
      '0.023',
      'dren',
      'piank',
      'NIEPEWNE',
      'od środka',
      'konstrukcyjn',
    ]) {
      expect(text, needle).toContain(needle);
    }
  });

  it('linki zwrotne: kupujący, wnętrze, HVAC, zamienność, diagnoza', () => {
    const hrefs = Object.values(KOROZJA_NODES).flatMap(n => (n.links ?? []).map(l => l.href));
    for (const href of [
      '/poradnik-kupujacego',
      '/poradniki/wnetrze',
      '/poradniki/hvac',
      '/poradniki/zamiennosc',
      '/poradniki/gdzie-kupic',
      '/diagnoza',
      '/usterki',
      '/modele',
      '/vin',
    ]) {
      expect(hrefs, href).toContain(href);
    }
  });
});
