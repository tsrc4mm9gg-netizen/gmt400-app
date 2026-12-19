import { describe, expect, it } from 'vitest';
import { partHref, toolHref, validateGuideTree } from './guide-tree';
import {
  NAPED_GRAPHICS,
  NAPED_NODES,
  NAPED_PARTS,
  NAPED_START,
  NAPED_TOOLS,
  NAPED_VALUES,
} from './naped-guide';

describe('przewodnik Napęd 4x4 NVG 246 — drzewko decyzyjne', () => {
  it('drzewko jest kompletne: osiągalność, części, narzędzia, grafiki', () => {
    const errors = validateGuideTree(
      NAPED_NODES,
      NAPED_START,
      new Set(NAPED_PARTS.map(p => p.id)),
      new Set(NAPED_TOOLS.map(t => t.name)),
      new Set(Object.keys(NAPED_GRAPHICS)),
    );
    expect(errors).toEqual([]);
    expect(Object.keys(NAPED_NODES)).toHaveLength(29);
    expect(Object.keys(NAPED_GRAPHICS)).toHaveLength(5);
  });

  it('każdy liść rozwiązania ma części albo linki wewnętrzne', () => {
    for (const node of Object.values(NAPED_NODES)) {
      if (node.kind !== 'solution') continue;
      expect((node.partIds?.length ?? 0) + (node.links?.length ?? 0), node.id).toBeGreaterThan(0);
    }
  });

  it('linki afiliacyjne: wyszukiwanie Amazon z tagiem, bez niezweryfikowanych ASIN', () => {
    for (const part of NAPED_PARTS) {
      const href = partHref(part);
      expect(href).toContain('tag=gmt400pl-20');
      expect(part.asin, part.id).toBeUndefined();
      expect(href).toContain('amazon.de/s?k=');
    }
    for (const tool of NAPED_TOOLS) {
      expect(toolHref(tool)).toContain('amazon.de/s?k=');
      expect(toolHref(tool)).toContain('tag=gmt400pl-20');
    }
  });

  it('kluczowe wartości i kody są na miejscu', () => {
    const text =
      JSON.stringify(NAPED_NODES) + JSON.stringify(NAPED_PARTS) + JSON.stringify(NAPED_VALUES);
    for (const needle of [
      '12378396',
      'AutoTrak II',
      '12346143',
      'NP8',
      'NP1',
      'NP2',
      '2,3 l',
      'C0300',
      'C0305',
      'C0327',
      'C0367',
      'C0374',
      'C0376',
      'C0387',
      'B2725',
      'P/A/B/C',
      '20 A',
      'rozbieżność manuala',
      'do zweryfikowania',
    ]) {
      expect(text, needle).toContain(needle);
    }
  });

  it('linki zwrotne: przewodniki, diagnoza, kody, RPO, momenty', () => {
    const hrefs = Object.values(NAPED_NODES).flatMap(n => (n.links ?? []).map(l => l.href));
    for (const href of [
      '/poradniki/hamulce-abs',
      '/poradniki/skrzynia-4l60e',
      '/poradniki/rozruch-ladowanie',
      '/skrzynie/4l60-e',
      '/diagnoza',
      '/usterki',
      '/kody-obd',
      '/narzedzia/rpo',
      '/diy/wymiana-czujnika-vss',
      '/momenty-dokrecania',
      '/pojemnosci',
      '/schematy',
    ]) {
      expect(hrefs, href).toContain(href);
    }
  });
});
