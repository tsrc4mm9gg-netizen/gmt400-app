import { describe, expect, it } from 'vitest';
import { partHref, toolHref, validateGuideTree } from './guide-tree';
import {
  CHLODZENIE_GRAPHICS,
  CHLODZENIE_NODES,
  CHLODZENIE_PARTS,
  CHLODZENIE_START,
  CHLODZENIE_TOOLS,
  CHLODZENIE_VALUES,
} from './chlodzenie-guide';

describe('przewodnik Chłodzenie — drzewko decyzyjne', () => {
  it('drzewko jest kompletne: osiągalność, części, narzędzia, grafiki', () => {
    const errors = validateGuideTree(
      CHLODZENIE_NODES,
      CHLODZENIE_START,
      new Set(CHLODZENIE_PARTS.map(p => p.id)),
      new Set(CHLODZENIE_TOOLS.map(t => t.name)),
      new Set(Object.keys(CHLODZENIE_GRAPHICS)),
    );
    expect(errors).toEqual([]);
    expect(Object.keys(CHLODZENIE_NODES)).toHaveLength(29);
    expect(Object.keys(CHLODZENIE_GRAPHICS)).toHaveLength(4);
  });

  it('każdy liść rozwiązania ma części albo linki wewnętrzne', () => {
    for (const node of Object.values(CHLODZENIE_NODES)) {
      if (node.kind !== 'solution') continue;
      expect((node.partIds?.length ?? 0) + (node.links?.length ?? 0), node.id).toBeGreaterThan(0);
    }
  });

  it('linki afiliacyjne: ASIN = konkretny produkt, reszta wyszukiwanie, zawsze tag', () => {
    for (const part of CHLODZENIE_PARTS) {
      const href = partHref(part);
      expect(href).toContain('tag=gmt400pl-20');
      if (part.asin) expect(href).toBe(`https://www.amazon.de/dp/${part.asin}?tag=gmt400pl-20`);
      else expect(href).toContain('amazon.de/s?k=');
    }
    // ASIN tylko zweryfikowane 20.12.2026 (lista dopasowań afiliacyjnych).
    expect(CHLODZENIE_PARTS.filter(p => p.asin).map(p => p.id).sort()).toEqual(['pompa-252-711']);
    for (const tool of CHLODZENIE_TOOLS) {
      expect(toolHref(tool)).toContain('amazon.de/s?k=');
      expect(toolHref(tool)).toContain('tag=gmt400pl-20');
    }
  });

  it('kluczowe wartości, kody i numery części są na miejscu', () => {
    const text =
      JSON.stringify(CHLODZENIE_NODES) + JSON.stringify(CHLODZENIE_PARTS) + JSON.stringify(CHLODZENIE_VALUES);
    for (const needle of [
      'P0128',
      'P0117',
      '103 kPa',
      '138 kPa',
      '87–97 °C',
      '65–90 °C',
      '41 N·m',
      '28 N·m',
      '37 N·m',
      '56 N·m',
      '131-113',
      '252-711',
      'RC-36',
      'DEX-COOL',
      '240 000 km',
      'do zweryfikowania',
      'Szkoła 1',
      'Szkoła 2',
    ]) {
      expect(text, needle).toContain(needle);
    }
  });

  it('linki zwrotne: przewodniki, diagnoza, silniki, DIY, kody, momenty', () => {
    const hrefs = Object.values(CHLODZENIE_NODES).flatMap(n => (n.links ?? []).map(l => l.href));
    for (const href of [
      '/poradniki/zaplon',
      '/poradniki/paliwo-csfi',
      '/poradniki/uszczelki-kolektora',
      '/poradniki/egr',
      '/diagnoza',
      '/usterki',
      '/silniki/5-7-vortec-l31',
      '/silniki/7-4-vortec-l29',
      '/diy/wymiana-termostatu',
      '/diy/wymiana-pompy-wody',
      '/kody-obd/p0128',
      '/momenty-dokrecania',
      '/pojemnosci',
    ]) {
      expect(hrefs, href).toContain(href);
    }
  });
});
