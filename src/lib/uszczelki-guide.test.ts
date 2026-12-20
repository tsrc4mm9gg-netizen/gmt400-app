import { describe, expect, it } from 'vitest';
import { partHref, toolHref, validateGuideTree } from './guide-tree';
import {
  USZCZELKI_GRAPHICS,
  USZCZELKI_NODES,
  USZCZELKI_PARTS,
  USZCZELKI_START,
  USZCZELKI_TOOLS,
  USZCZELKI_VALUES,
} from './uszczelki-guide';

describe('przewodnik Uszczelki kolektora — drzewko decyzyjne', () => {
  it('drzewko jest kompletne: osiągalność, części, narzędzia, grafiki', () => {
    const errors = validateGuideTree(
      USZCZELKI_NODES,
      USZCZELKI_START,
      new Set(USZCZELKI_PARTS.map(p => p.id)),
      new Set(USZCZELKI_TOOLS.map(t => t.name)),
      new Set(Object.keys(USZCZELKI_GRAPHICS)),
    );
    expect(errors).toEqual([]);
    expect(Object.keys(USZCZELKI_NODES)).toHaveLength(29);
    expect(Object.keys(USZCZELKI_GRAPHICS)).toHaveLength(4);
  });

  it('każdy liść rozwiązania ma części albo linki wewnętrzne', () => {
    for (const node of Object.values(USZCZELKI_NODES)) {
      if (node.kind !== 'solution') continue;
      expect((node.partIds?.length ?? 0) + (node.links?.length ?? 0), node.id).toBeGreaterThan(0);
    }
  });

  it('linki afiliacyjne: ASIN = konkretny produkt, reszta wyszukiwanie, zawsze tag', () => {
    for (const part of USZCZELKI_PARTS) {
      const href = partHref(part);
      expect(href).toContain('tag=gmt400pl-20');
      if (part.asin) expect(href).toBe(`https://www.amazon.de/dp/${part.asin}?tag=gmt400pl-20`);
      else expect(href).toContain('amazon.de/s?k=');
    }
    // ASIN tylko zweryfikowane 20.12.2026 (lista dopasowań afiliacyjnych).
    expect(USZCZELKI_PARTS.filter(p => p.asin).map(p => p.id).sort()).toEqual(['pompa-wody', 'rtv']);
    for (const tool of USZCZELKI_TOOLS) {
      expect(toolHref(tool)).toContain('amazon.de/s?k=');
      expect(toolHref(tool)).toContain('tag=gmt400pl-20');
    }
  });

  it('kluczowe wartości i numery części są na miejscu', () => {
    const text =
      JSON.stringify(USZCZELKI_NODES) + JSON.stringify(USZCZELKI_PARTS) + JSON.stringify(USZCZELKI_VALUES);
    for (const needle of [
      '3 N·m',
      '12 N·m',
      '15 N·m',
      '5 N·m',
      '10 N·m',
      '30 N·m',
      '40 N·m',
      '103 kPa (15 psi)',
      '138 kPa (20 psi)',
      'MS98000T',
      'MS90269',
      '131-113',
      '252-711',
      'DEX-COOL',
      '240 000 km',
      '19,0 l',
      '12345382',
      '12346141',
      'P0300',
      'P0171',
      'TSB 00-06-02-006D',
      'do zweryfikowania',
    ]) {
      expect(text, needle).toContain(needle);
    }
    // Obie szkoły uszczelek i płynu, rozbieżność króćca pokazana wprost.
    expect(text).toContain('rdzeniem metalowym');
    expect(text).toContain('nośnik plastikowy');
    expect(text).toContain('28 N·m');
    expect(text).toContain('25 N·m');
  });

  it('linki zwrotne: zapłon, paliwo, diagnoza, silniki, DIY, pojemności, momenty', () => {
    const hrefs = Object.values(USZCZELKI_NODES).flatMap(n => (n.links ?? []).map(l => l.href));
    for (const href of [
      '/poradniki/zaplon',
      '/poradniki/paliwo-csfi',
      '/diagnoza',
      '/usterki',
      '/silniki/5-7-vortec-l31',
      '/silniki/7-4-vortec-l29',
      '/diy/wymiana-uszczelki-kolektora',
      '/diy/wymiana-pompy-wody',
      '/diy/wymiana-termostatu',
      '/pojemnosci',
      '/momenty-dokrecania',
    ]) {
      expect(hrefs, href).toContain(href);
    }
  });
});
