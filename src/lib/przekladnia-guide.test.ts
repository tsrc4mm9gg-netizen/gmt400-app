import { describe, expect, it } from 'vitest';
import { partHref, toolHref, validateGuideTree } from './guide-tree';
import {
  PRZEKLADNIA_GRAPHICS,
  PRZEKLADNIA_NODES,
  PRZEKLADNIA_PARTS,
  PRZEKLADNIA_START,
  PRZEKLADNIA_TOOLS,
  PRZEKLADNIA_VALUES,
} from './przekladnia-guide';

describe('przewodnik przekładni i wspomagania — drzewko decyzyjne', () => {
  it('drzewko jest kompletne: 29 węzłów, 4 grafiki, osiągalność', () => {
    const errors = validateGuideTree(
      PRZEKLADNIA_NODES,
      PRZEKLADNIA_START,
      new Set(PRZEKLADNIA_PARTS.map(p => p.id)),
      new Set(PRZEKLADNIA_TOOLS.map(t => t.name)),
      new Set(Object.keys(PRZEKLADNIA_GRAPHICS)),
    );
    expect(errors).toEqual([]);
    expect(Object.keys(PRZEKLADNIA_NODES)).toHaveLength(29);
    expect(Object.keys(PRZEKLADNIA_GRAPHICS)).toHaveLength(4);
  });

  it('linki afiliacyjne: wyszukiwanie Amazon z tagiem, bez niezweryfikowanych ASIN i cen', () => {
    for (const part of PRZEKLADNIA_PARTS) {
      expect(partHref(part)).toContain('tag=gmt400pl-20');
      expect(part.asin, part.id).toBeUndefined();
      expect(partHref(part)).toContain('amazon.de/s?k=');
    }
    for (const tool of PRZEKLADNIA_TOOLS) {
      expect(toolHref(tool)).toContain('tag=gmt400pl-20');
    }
    const text = JSON.stringify(PRZEKLADNIA_NODES) + JSON.stringify(PRZEKLADNIA_PARTS);
    expect(text).not.toMatch(/\d+\s*zł/);
  });

  it('kluczowe fakty, granice i niepewności są oznaczone wprost', () => {
    const text =
      JSON.stringify(PRZEKLADNIA_NODES) + JSON.stringify(PRZEKLADNIA_PARTS) + JSON.stringify(PRZEKLADNIA_VALUES);
    for (const needle of [
      '9985010',
      '1050017',
      'RAVENOL PSF-Y',
      '1350–1450 psi',
      '68 kPa',
      '65–77 °C',
      '135 N·m',
      '0,7–1,7 N·m',
      'over-center',
      'EVO',
      'hydroboost',
      'NIEPEWNOŚĆ',
      '19168825',
      'FULL COLD',
    ]) {
      expect(text, needle).toContain(needle);
    }
  });

  it('linki wewnętrzne: luz, geometria, hamulce, Passlock, skaner, gdzie kupić', () => {
    const hrefs = Object.values(PRZEKLADNIA_NODES).flatMap(n => (n.links ?? []).map(l => l.href));
    for (const href of [
      '/poradniki/kierownica-zawieszenie',
      '/poradniki/zawieszenie-geometria',
      '/poradniki/hamulce-abs',
      '/poradniki/passlock-rke-bcm',
      '/poradniki/skaner-diagnostyczny',
      '/poradniki/gdzie-kupic',
      '/diagnoza',
      '/pojemnosci',
      '/narzedzia/rpo',
    ]) {
      expect(hrefs, href).toContain(href);
    }
  });
});
