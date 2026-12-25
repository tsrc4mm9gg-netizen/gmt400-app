import { describe, expect, it } from 'vitest';
import { partHref, toolHref, validateGuideTree } from './guide-tree';
import {
  DIESEL65_GRAPHICS,
  DIESEL65_NODES,
  DIESEL65_PARTS,
  DIESEL65_START,
  DIESEL65_TOOLS,
  DIESEL65_VALUES,
} from './diesel65-guide';

describe('przewodnik Diesel 6.5 — drzewko decyzyjne', () => {
  it('drzewko jest kompletne: 29 węzłów, 4 grafiki, osiągalność', () => {
    const errors = validateGuideTree(
      DIESEL65_NODES,
      DIESEL65_START,
      new Set(DIESEL65_PARTS.map(p => p.id)),
      new Set(DIESEL65_TOOLS.map(t => t.name)),
      new Set(Object.keys(DIESEL65_GRAPHICS)),
    );
    expect(errors).toEqual([]);
    expect(Object.keys(DIESEL65_NODES)).toHaveLength(29);
    expect(Object.keys(DIESEL65_GRAPHICS)).toHaveLength(4);
  });

  it('linki afiliacyjne: wyszukiwanie Amazon z tagiem, bez niezweryfikowanych ASIN i cen', () => {
    for (const part of DIESEL65_PARTS) {
      expect(partHref(part)).toContain('tag=gmt400pl-20');
      expect(part.asin, part.id).toBeUndefined();
      expect(partHref(part)).toContain('amazon.de/s?k=');
    }
    for (const tool of DIESEL65_TOOLS) {
      expect(toolHref(tool)).toContain('tag=gmt400pl-20');
    }
    const text = JSON.stringify(DIESEL65_NODES) + JSON.stringify(DIESEL65_PARTS);
    expect(text).not.toMatch(/\d+\s*zł/);
  });

  it('kluczowe fakty, granice i niepewności są oznaczone wprost', () => {
    const text =
      JSON.stringify(DIESEL65_NODES) + JSON.stringify(DIESEL65_PARTS) + JSON.stringify(DIESEL65_VALUES);
    for (const needle of [
      'PMD',
      'rezystor kalibracyjny',
      'DB2',
      'DS4',
      'lift pump',
      'OPS',
      '0,8–1,8 Ω',
      'ACDelco 60G',
      '130 GPM',
      '15 inHg',
      'P0251',
      'NIEPEWNOŚĆ',
      'eter',
    ]) {
      expect(text, needle).toContain(needle);
    }
  });

  it('linki wewnętrzne: chłodzenie, rozruch, EGR, zamienność, diagnoza', () => {
    const hrefs = Object.values(DIESEL65_NODES).flatMap(n => (n.links ?? []).map(l => l.href));
    for (const href of [
      '/poradniki/chlodzenie',
      '/poradniki/rozruch-ladowanie',
      '/poradniki/egr',
      '/poradniki/zamiennosc',
      '/poradniki/tuning',
      '/poradniki/tips-tricks',
      '/poradniki/gdzie-kupic',
      '/diagnoza',
      '/kody-obd',
      '/narzedzia/rpo',
    ]) {
      expect(hrefs, href).toContain(href);
    }
  });
});
