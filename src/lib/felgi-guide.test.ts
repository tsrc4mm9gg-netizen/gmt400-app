import { describe, expect, it } from 'vitest';
import { partHref, toolHref, validateGuideTree } from './guide-tree';
import {
  FELGI_GRAPHICS,
  FELGI_NODES,
  FELGI_PARTS,
  FELGI_START,
  FELGI_TOOLS,
  FELGI_VALUES,
} from './felgi-guide';

describe('przewodnik Felgi i opony — drzewko decyzyjne', () => {
  it('drzewko jest kompletne: osiągalność, części, narzędzia, grafiki', () => {
    const errors = validateGuideTree(
      FELGI_NODES,
      FELGI_START,
      new Set(FELGI_PARTS.map(p => p.id)),
      new Set(FELGI_TOOLS.map(t => t.name)),
      new Set(Object.keys(FELGI_GRAPHICS)),
    );
    expect(errors).toEqual([]);
    expect(Object.keys(FELGI_NODES)).toHaveLength(29);
    expect(Object.keys(FELGI_GRAPHICS)).toHaveLength(4);
  });

  it('każdy liść rozwiązania ma części albo linki wewnętrzne', () => {
    for (const node of Object.values(FELGI_NODES)) {
      if (node.kind !== 'solution') continue;
      expect((node.partIds?.length ?? 0) + (node.links?.length ?? 0), node.id).toBeGreaterThan(0);
    }
  });

  it('linki afiliacyjne: wyszukiwanie Amazon z tagiem, bez niezweryfikowanych ASIN', () => {
    for (const part of FELGI_PARTS) {
      const href = partHref(part);
      expect(href).toContain('tag=gmt400pl-20');
      expect(part.asin, part.id).toBeUndefined();
      expect(href).toContain('amazon.de/s?k=');
    }
    for (const tool of FELGI_TOOLS) {
      expect(toolHref(tool)).toContain('amazon.de/s?k=');
      expect(toolHref(tool)).toContain('tag=gmt400pl-20');
    }
  });

  it('kluczowe wartości i rozbieżności są na miejscu', () => {
    const text =
      JSON.stringify(FELGI_NODES) + JSON.stringify(FELGI_PARTS) + JSON.stringify(FELGI_VALUES);
    for (const needle of [
      '6×139,7',
      'M14×1,5',
      '22 mm',
      '170 N·m',
      '140 lb·ft',
      '225 N·m',
      '240 N·m',
      'ET44',
      'ET50',
      '285/75R16',
      'Dorman 611-110',
      'Dorman 610-434',
      'SPID',
      'do zweryfikowania',
      'nie porada prawna',
    ]) {
      expect(text, needle).toContain(needle);
    }
  });

  it('linki zwrotne: RPO, modele, hamulce, napęd, skrzynia, momenty, diagnoza', () => {
    const hrefs = Object.values(FELGI_NODES).flatMap(n => (n.links ?? []).map(l => l.href));
    for (const href of [
      '/narzedzia/rpo',
      '/modele',
      '/poradniki/hamulce-abs',
      '/poradniki/naped-4x4',
      '/poradniki/skrzynia-4l60e',
      '/momenty-dokrecania',
      '/diagnoza',
      '/usterki',
    ]) {
      expect(hrefs, href).toContain(href);
    }
  });
});
