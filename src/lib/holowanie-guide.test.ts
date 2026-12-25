import { describe, expect, it } from 'vitest';
import { partHref, toolHref, validateGuideTree } from './guide-tree';
import {
  HOLOWANIE_GRAPHICS,
  HOLOWANIE_NODES,
  HOLOWANIE_PARTS,
  HOLOWANIE_START,
  HOLOWANIE_TOOLS,
  HOLOWANIE_VALUES,
} from './holowanie-guide';

describe('przewodnik holowania i 14-bolt — drzewko decyzyjne', () => {
  it('drzewko jest kompletne: 29 węzłów, 4 grafiki, osiągalność', () => {
    const errors = validateGuideTree(
      HOLOWANIE_NODES,
      HOLOWANIE_START,
      new Set(HOLOWANIE_PARTS.map(p => p.id)),
      new Set(HOLOWANIE_TOOLS.map(t => t.name)),
      new Set(Object.keys(HOLOWANIE_GRAPHICS)),
    );
    expect(errors).toEqual([]);
    expect(Object.keys(HOLOWANIE_NODES)).toHaveLength(29);
    expect(Object.keys(HOLOWANIE_GRAPHICS)).toHaveLength(4);
  });

  it('linki afiliacyjne: wyszukiwanie Amazon z tagiem, bez niezweryfikowanych ASIN i cen', () => {
    for (const part of HOLOWANIE_PARTS) {
      expect(partHref(part)).toContain('tag=gmt400pl-20');
      expect(part.asin, part.id).toBeUndefined();
      expect(partHref(part)).toContain('amazon.de/s?k=');
    }
    for (const tool of HOLOWANIE_TOOLS) {
      expect(toolHref(tool)).toContain('tag=gmt400pl-20');
    }
    const text = JSON.stringify(HOLOWANIE_NODES) + JSON.stringify(HOLOWANIE_PARTS);
    expect(text).not.toMatch(/\d+\s*zł/);
  });

  it('kluczowe fakty, granice i niepewności są oznaczone wprost', () => {
    const text =
      JSON.stringify(HOLOWANIE_NODES) + JSON.stringify(HOLOWANIE_PARTS) + JSON.stringify(HOLOWANIE_VALUES);
    for (const needle of [
      'VR4',
      'Z82',
      'KC4',
      'KNP',
      'GCWR',
      '100 N·m',
      '9,5',
      '10,5',
      'semi-float',
      'full-float',
      'hamulec najazdowy',
      '13-pin',
      'kod 96',
      'B+E',
      'NIEPEWNOŚĆ',
      'nie porada prawna',
      'nie podnosi',
    ]) {
      expect(text, needle).toContain(needle);
    }
  });

  it('linki wewnętrzne: tylny most, skrzynia, hamulce, chłodzenie, felgi, zakup', () => {
    const hrefs = Object.values(HOLOWANIE_NODES).flatMap(n => (n.links ?? []).map(l => l.href));
    for (const href of [
      '/poradniki/tylny-most',
      '/poradniki/skrzynia-4l60e',
      '/poradniki/hamulce-abs',
      '/poradniki/chlodzenie',
      '/poradniki/felgi-opony',
      '/poradniki/zakup-w-polsce',
      '/poradniki/gdzie-kupic',
      '/diagnoza',
      '/narzedzia/rpo',
    ]) {
      expect(hrefs, href).toContain(href);
    }
  });
});
