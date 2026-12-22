import { describe, expect, it } from 'vitest';
import { partHref, toolHref, validateGuideTree } from './guide-tree';
import {
  DRAC_GRAPHICS,
  DRAC_NODES,
  DRAC_PARTS,
  DRAC_START,
  DRAC_TOOLS,
  DRAC_VALUES,
} from './drac-guide';

describe('przewodnik DRAC/VSSB — drzewko decyzyjne', () => {
  it('drzewko jest kompletne: osiągalność, części, narzędzia, grafiki', () => {
    const errors = validateGuideTree(
      DRAC_NODES,
      DRAC_START,
      new Set(DRAC_PARTS.map(p => p.id)),
      new Set(DRAC_TOOLS.map(t => t.name)),
      new Set(Object.keys(DRAC_GRAPHICS)),
    );
    expect(errors).toEqual([]);
    expect(Object.keys(DRAC_NODES)).toHaveLength(29);
    expect(Object.keys(DRAC_GRAPHICS)).toHaveLength(4);
    expect(DRAC_PARTS).toHaveLength(8);
    expect(DRAC_TOOLS).toHaveLength(8);
  });

  it('każdy liść rozwiązania ma części albo linki wewnętrzne', () => {
    for (const node of Object.values(DRAC_NODES)) {
      if (node.kind !== 'solution') continue;
      expect((node.partIds?.length ?? 0) + (node.links?.length ?? 0), node.id).toBeGreaterThan(0);
    }
  });

  it('linki afiliacyjne: wyszukiwanie Amazon z tagiem, bez niezweryfikowanych ASIN', () => {
    for (const part of DRAC_PARTS) {
      const href = partHref(part);
      expect(href).toContain('tag=gmt400pl-20');
      expect(part.asin, part.id).toBeUndefined();
      expect(href).toContain('amazon.de/s?k=');
    }
    for (const tool of DRAC_TOOLS) {
      expect(toolHref(tool)).toContain('amazon.de/s?k=');
      expect(toolHref(tool)).toContain('tag=gmt400pl-20');
    }
  });

  it('kluczowe fakty, wartości i niepewności są na miejscu', () => {
    const text =
      JSON.stringify(DRAC_NODES) + JSON.stringify(DRAC_PARTS) + JSON.stringify(DRAC_VALUES);
    for (const needle of [
      '1011010',
      '1010111',
      '1260–1540',
      '4000 PPM',
      '40 impulsów',
      'NIEPEWNE',
      'osobna tabela',
      'Drugi bank',
      'GU6',
      '16202908',
      'P0500',
    ]) {
      expect(text, needle).toContain(needle);
    }
  });

  it('linki wewnętrzne: skrzynia, napęd, ABS, zamienność, kalkulatory, RPO, VSS', () => {
    const hrefs = Object.values(DRAC_NODES).flatMap(n => (n.links ?? []).map(l => l.href));
    for (const href of [
      '/poradniki/skrzynia-4l60e',
      '/poradniki/naped-4x4',
      '/poradniki/hamulce-abs',
      '/poradniki/zamiennosc',
      '/narzedzia/kalkulatory',
      '/narzedzia/rpo',
      '/diy/wymiana-czujnika-vss',
      '/kody-obd/p0500',
    ]) {
      expect(hrefs, href).toContain(href);
    }
    // Felgi i tylny most nie są jeszcze live: żadnych martwych linków.
    expect(hrefs.some(h => h.includes('felgi') || h.includes('tylny-most'))).toBe(false);
  });
});
