import { describe, expect, it } from 'vitest';
import { partHref, toolHref, validateGuideTree } from './guide-tree';
import {
  SRUBY_GRAPHICS,
  SRUBY_NODES,
  SRUBY_PARTS,
  SRUBY_START,
  SRUBY_TOOLS,
  SRUBY_VALUES,
} from './sruby-kolektora-guide';

describe('przewodnik urwanych śrub kolektora wydechowego — drzewko decyzyjne', () => {
  it('drzewko jest kompletne: 29 węzłów, 4 grafiki, osiągalność', () => {
    const errors = validateGuideTree(
      SRUBY_NODES,
      SRUBY_START,
      new Set(SRUBY_PARTS.map(p => p.id)),
      new Set(SRUBY_TOOLS.map(t => t.name)),
      new Set(Object.keys(SRUBY_GRAPHICS)),
    );
    expect(errors).toEqual([]);
    expect(Object.keys(SRUBY_NODES)).toHaveLength(29);
    expect(Object.keys(SRUBY_GRAPHICS)).toHaveLength(4);
  });

  it('linki afiliacyjne: wyszukiwanie Amazon z tagiem, bez niezweryfikowanych ASIN i cen', () => {
    for (const part of SRUBY_PARTS) {
      expect(partHref(part)).toContain('tag=gmt400pl-20');
      expect(part.asin, part.id).toBeUndefined();
      expect(partHref(part)).toContain('amazon.de/s?k=');
    }
    for (const tool of SRUBY_TOOLS) {
      expect(toolHref(tool)).toContain('tag=gmt400pl-20');
    }
    const text = JSON.stringify(SRUBY_NODES) + JSON.stringify(SRUBY_PARTS);
    expect(text).not.toMatch(/\d+\s*zł/);
  });

  it('kluczowe fakty z manuali, granice i niepewności są oznaczone wprost', () => {
    const text =
      JSON.stringify(SRUBY_NODES) + JSON.stringify(SRUBY_PARTS) + JSON.stringify(SRUBY_VALUES);
    for (const needle of [
      '15 N·m',
      '30 N·m',
      '54 N·m',
      '64 N·m',
      '3/8-16',
      '12345493',
      'MS 94054',
      'MS16091',
      'spawanie nakrętki',
      'lewe wiertła',
      'easy-out',
      'NIEPEWNOŚĆ',
      'mosiężne nakrętki',
      '0,25 mm',
    ]) {
      expect(text, needle).toContain(needle);
    }
  });

  it('linki wewnętrzne: EVAP/wydech, uszczelki, EGR, TBI, diagnoza', () => {
    const hrefs = Object.values(SRUBY_NODES).flatMap(n => (n.links ?? []).map(l => l.href));
    for (const href of [
      '/poradniki/evap-wydech',
      '/poradniki/uszczelki-kolektora',
      '/poradniki/egr',
      '/poradniki/tbi',
      '/poradniki/gdzie-kupic',
      '/diagnoza',
      '/kody-obd/p0420',
      '/narzedzia/rpo',
      '/momenty-dokrecania',
    ]) {
      expect(hrefs, href).toContain(href);
    }
  });
});
