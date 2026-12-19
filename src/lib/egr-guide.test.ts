import { describe, expect, it } from 'vitest';
import { partHref, toolHref, validateGuideTree } from './guide-tree';
import {
  EGR_GRAPHICS,
  EGR_NODES,
  EGR_PARTS,
  EGR_START,
  EGR_TOOLS,
  EGR_VALUES,
} from './egr-guide';

describe('przewodnik EGR — drzewko decyzyjne', () => {
  it('drzewko jest kompletne: osiągalność, części, narzędzia, grafiki', () => {
    const errors = validateGuideTree(
      EGR_NODES,
      EGR_START,
      new Set(EGR_PARTS.map(p => p.id)),
      new Set(EGR_TOOLS.map(t => t.name)),
      new Set(Object.keys(EGR_GRAPHICS)),
    );
    expect(errors).toEqual([]);
    expect(Object.keys(EGR_NODES)).toHaveLength(29);
    expect(Object.keys(EGR_GRAPHICS)).toHaveLength(4);
  });

  it('każdy liść rozwiązania ma części albo linki wewnętrzne', () => {
    for (const node of Object.values(EGR_NODES)) {
      if (node.kind !== 'solution') continue;
      expect((node.partIds?.length ?? 0) + (node.links?.length ?? 0), node.id).toBeGreaterThan(0);
    }
  });

  it('linki afiliacyjne: wyszukiwanie Amazon z tagiem, bez niezweryfikowanych ASIN', () => {
    for (const part of EGR_PARTS) {
      const href = partHref(part);
      expect(href).toContain('tag=gmt400pl-20');
      expect(part.asin, part.id).toBeUndefined();
      expect(href).toContain('amazon.de/s?k=');
    }
    for (const tool of EGR_TOOLS) {
      expect(toolHref(tool)).toContain('amazon.de/s?k=');
      expect(toolHref(tool)).toContain('tag=gmt400pl-20');
    }
  });

  it('kluczowe wartości, kody i numery części są na miejscu', () => {
    const text =
      JSON.stringify(EGR_NODES) + JSON.stringify(EGR_PARTS) + JSON.stringify(EGR_VALUES);
    for (const needle of [
      'P0401',
      'P0404',
      'P0405',
      'P1404',
      'P0400',
      '10 N·m',
      '25 N·m',
      '30 N·m',
      '60 N·m',
      '26 N·m',
      '1500 obr/min',
      '0,12 V',
      '214-1080',
      'EGV589',
      'NOx',
      'art. 66',
      'do zweryfikowania',
      'nie wolno',
    ]) {
      expect(text, needle).toContain(needle);
    }
    // Obie szkoły i uczciwe prawo delete.
    expect(text).toContain('Szkoła 1');
    expect(text).toContain('Szkoła 2');
    expect(text).toContain('poza drogą publiczną');
  });

  it('linki zwrotne: zapłon, paliwo, uszczelki, diagnoza, silniki, DIY, momenty', () => {
    const hrefs = Object.values(EGR_NODES).flatMap(n => (n.links ?? []).map(l => l.href));
    for (const href of [
      '/poradniki/zaplon',
      '/poradniki/paliwo-csfi',
      '/poradniki/uszczelki-kolektora',
      '/diagnoza',
      '/usterki',
      '/silniki/5-7-vortec-l31',
      '/silniki/7-4-vortec-l29',
      '/diy/wymiana-zaworu-egr',
      '/kody-obd/p0401',
      '/kody-obd/p0404',
      '/momenty-dokrecania',
      '/pojemnosci',
    ]) {
      expect(hrefs, href).toContain(href);
    }
  });
});
