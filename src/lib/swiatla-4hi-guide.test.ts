import { describe, expect, it } from 'vitest';
import { partHref, toolHref, validateGuideTree } from './guide-tree';
import {
  SWIATLA_GRAPHICS,
  SWIATLA_NODES,
  SWIATLA_PARTS,
  SWIATLA_START,
  SWIATLA_TOOLS,
  SWIATLA_VALUES,
} from './swiatla-4hi-guide';

describe('przewodnik Światła 4-Hi — drzewko decyzyjne', () => {
  it('drzewko jest kompletne: osiągalność, części, narzędzia, grafiki', () => {
    const errors = validateGuideTree(
      SWIATLA_NODES,
      SWIATLA_START,
      new Set(SWIATLA_PARTS.map(p => p.id)),
      new Set(SWIATLA_TOOLS.map(t => t.name)),
      new Set(Object.keys(SWIATLA_GRAPHICS)),
    );
    expect(errors).toEqual([]);
    expect(Object.keys(SWIATLA_NODES)).toHaveLength(29);
    expect(Object.keys(SWIATLA_GRAPHICS)).toHaveLength(4);
  });

  it('każdy liść rozwiązania ma części albo linki wewnętrzne', () => {
    for (const node of Object.values(SWIATLA_NODES)) {
      if (node.kind !== 'solution') continue;
      expect((node.partIds?.length ?? 0) + (node.links?.length ?? 0), node.id).toBeGreaterThan(0);
    }
  });

  it('linki afiliacyjne: wyszukiwanie Amazon z tagiem, bez niezweryfikowanych ASIN', () => {
    for (const part of SWIATLA_PARTS) {
      const href = partHref(part);
      expect(href).toContain('tag=gmt400pl-20');
      expect(part.asin, part.id).toBeUndefined();
      expect(href).toContain('amazon.de/s?k=');
    }
    for (const tool of SWIATLA_TOOLS) {
      expect(toolHref(tool)).toContain('amazon.de/s?k=');
      expect(toolHref(tool)).toContain('tag=gmt400pl-20');
    }
  });

  it('kluczowe fakty, obwody i zastrzeżenie prawne są na miejscu', () => {
    const text =
      JSON.stringify(SWIATLA_NODES) + JSON.stringify(SWIATLA_PARTS) + JSON.stringify(SWIATLA_VALUES);
    for (const needle of [
      'CKT 12',
      'CKT 11',
      'CKT 10',
      'tan',
      'jasnozielony',
      '17 A',
      'HB4',
      'HB3',
      '9006',
      '9005',
      'H6054',
      'G112',
      'G113',
      '7,62 m',
      '101,6 mm',
      'T15',
      'nie porada prawna',
      'homologacji',
      'DRL',
      'pin 30',
      'pin 87',
      'pin 86',
      'pin 85',
    ]) {
      expect(text, needle).toContain(needle);
    }
  });

  it('linki zwrotne: światła EU, homologacja, rozruch, gdzie kupić, diagnoza', () => {
    const hrefs = Object.values(SWIATLA_NODES).flatMap(n => (n.links ?? []).map(l => l.href));
    for (const href of [
      '/dla-wlasciciela/swiatla-eu',
      '/dla-wlasciciela/homologacja',
      '/dla-wlasciciela/przeglady',
      '/poradniki/rozruch-ladowanie',
      '/poradniki/gdzie-kupic',
      '/poradniki/zamiennosc',
      '/diagnoza',
      '/usterki',
      '/modele',
    ]) {
      expect(hrefs, href).toContain(href);
    }
  });
});
