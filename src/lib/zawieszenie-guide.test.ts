import { describe, expect, it } from 'vitest';
import { partHref, toolHref, validateGuideTree } from './guide-tree';
import {
  ZAWIESZENIE_GRAPHICS,
  ZAWIESZENIE_NODES,
  ZAWIESZENIE_PARTS,
  ZAWIESZENIE_START,
  ZAWIESZENIE_TOOLS,
  ZAWIESZENIE_VALUES,
} from './zawieszenie-guide';

describe('przewodnik Zawieszenie i geometria — drzewko decyzyjne', () => {
  it('drzewko kompletne: 29 węzłów, 4 grafiki, osiągalność', () => {
    const errors = validateGuideTree(
      ZAWIESZENIE_NODES,
      ZAWIESZENIE_START,
      new Set(ZAWIESZENIE_PARTS.map(p => p.id)),
      new Set(ZAWIESZENIE_TOOLS.map(t => t.name)),
      new Set(Object.keys(ZAWIESZENIE_GRAPHICS)),
    );
    expect(errors).toEqual([]);
    expect(Object.keys(ZAWIESZENIE_NODES)).toHaveLength(29);
    expect(Object.keys(ZAWIESZENIE_GRAPHICS)).toHaveLength(4);
  });

  it('afiliacje: wyszukiwanie Amazon z tagiem, bez ASIN i cen', () => {
    for (const part of ZAWIESZENIE_PARTS) {
      expect(partHref(part)).toContain('tag=gmt400pl-20');
      expect(part.asin, part.id).toBeUndefined();
      expect(partHref(part)).toContain('amazon.de/s?k=');
    }
    for (const tool of ZAWIESZENIE_TOOLS) {
      expect(toolHref(tool)).toContain('tag=gmt400pl-20');
    }
    const text = JSON.stringify(ZAWIESZENIE_NODES) + JSON.stringify(ZAWIESZENIE_PARTS);
    expect(text).not.toMatch(/\d+\s*zł/);
  });

  it('kluczowe fakty i niepewności oznaczone wprost', () => {
    const text =
      JSON.stringify(ZAWIESZENIE_NODES) +
      JSON.stringify(ZAWIESZENIE_PARTS) +
      JSON.stringify(ZAWIESZENIE_VALUES);
    for (const needle of [
      'Torsion crank',
      'wysokość Z',
      'diff drop',
      'body lift',
      'C-notch',
      'flip kit',
      'SAS',
      'crossover',
      'caster',
      'camber',
      'toe',
      '8600 GVW',
      '3,18 mm',
      'NIEPEWNOŚĆ',
      'nie porada prawna',
      'TXK6292',
      'K201426',
      '6605',
      '8519',
    ]) {
      expect(text, needle).toContain(needle);
    }
  });

  it('linki wewnętrzne: kierownica, felgi, napęd, most, hamulce, DRAC, gdzie kupić', () => {
    const hrefs = Object.values(ZAWIESZENIE_NODES).flatMap(n => (n.links ?? []).map(l => l.href));
    for (const href of [
      '/poradniki/kierownica-zawieszenie',
      '/poradniki/felgi-opony',
      '/poradniki/naped-4x4',
      '/poradniki/tylny-most',
      '/poradniki/hamulce-abs',
      '/poradniki/drac-vssb',
      '/poradniki/gdzie-kupic',
      '/momenty-dokrecania',
      '/diagnoza',
    ]) {
      expect(hrefs, href).toContain(href);
    }
  });
});
