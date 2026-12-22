import { describe, expect, it } from 'vitest';
import { partHref, toolHref, validateGuideTree } from './guide-tree';
import {
  OLEJ_GRAPHICS,
  OLEJ_NODES,
  OLEJ_PARTS,
  OLEJ_START,
  OLEJ_TOOLS,
  OLEJ_VALUES,
} from './przewody-oleju-guide';

describe('przewodnik przewodów chłodnicy oleju — drzewko decyzyjne', () => {
  it('drzewko jest kompletne: osiągalność, części, narzędzia, grafiki', () => {
    const errors = validateGuideTree(
      OLEJ_NODES,
      OLEJ_START,
      new Set(OLEJ_PARTS.map(p => p.id)),
      new Set(OLEJ_TOOLS.map(t => t.name)),
      new Set(Object.keys(OLEJ_GRAPHICS)),
    );
    expect(errors).toEqual([]);
    expect(Object.keys(OLEJ_NODES)).toHaveLength(29);
    expect(Object.keys(OLEJ_GRAPHICS)).toHaveLength(4);
    expect(OLEJ_PARTS).toHaveLength(12);
    expect(OLEJ_TOOLS).toHaveLength(8);
  });

  it('każdy liść rozwiązania ma części albo linki wewnętrzne', () => {
    for (const node of Object.values(OLEJ_NODES)) {
      if (node.kind !== 'solution') continue;
      expect((node.partIds?.length ?? 0) + (node.links?.length ?? 0), node.id).toBeGreaterThan(0);
    }
  });

  it('linki afiliacyjne: wyszukiwanie Amazon z tagiem, bez niezweryfikowanych ASIN', () => {
    for (const part of OLEJ_PARTS) {
      const href = partHref(part);
      expect(href).toContain('tag=gmt400pl-20');
      expect(part.asin, part.id).toBeUndefined();
      expect(href).toContain('amazon.de/s?k=');
    }
    for (const tool of OLEJ_TOOLS) {
      expect(toolHref(tool)).toContain('amazon.de/s?k=');
      expect(toolHref(tool)).toContain('tag=gmt400pl-20');
    }
  });

  it('kluczowe fakty, wartości i niepewności są na miejscu', () => {
    const text =
      JSON.stringify(OLEJ_NODES) + JSON.stringify(OLEJ_PARTS) + JSON.stringify(OLEJ_VALUES);
    for (const needle of [
      '5801010',
      '625-123',
      '800-705',
      '800-701',
      'NIEPEWNE',
      '24 N·m',
      '25 N·m',
      '57 N·m',
      '42 kPa',
      '125 kPa',
      '166 kPa',
      '4,8 l',
      'żółty pasek',
      'PTFE',
      'delete',
      'holowaniu',
      'zerowym ciśnieniu',
      'pożarem',
      'restryktor',
      'M20x1.5',
    ]) {
      expect(text, needle).toContain(needle);
    }
  });

  it('linki zwrotne: chłodzenie, skrzynia, DIY oleju, zamienność, diagnoza', () => {
    const hrefs = Object.values(OLEJ_NODES).flatMap(n => (n.links ?? []).map(l => l.href));
    for (const href of [
      '/poradniki/chlodzenie',
      '/poradniki/skrzynia-4l60e',
      '/diy/wymiana-oleju-silnikowego',
      '/poradniki/zamiennosc',
      '/poradniki/gdzie-kupic',
      '/diagnoza',
      '/usterki',
      '/momenty-dokrecania',
      '/pojemnosci',
      '/holowanie',
      '/silniki/5-7-vortec-l31',
    ]) {
      expect(hrefs, href).toContain(href);
    }
  });
});
