import { describe, expect, it } from 'vitest';
import { partHref, toolHref, validateGuideTree } from './guide-tree';
import {
  SKRZYNIA_GRAPHICS,
  SKRZYNIA_NODES,
  SKRZYNIA_PARTS,
  SKRZYNIA_START,
  SKRZYNIA_TOOLS,
  SKRZYNIA_VALUES,
} from './skrzynia-guide';

describe('przewodnik Skrzynia 4L60-E — drzewko decyzyjne', () => {
  it('drzewko jest kompletne: osiągalność, części, narzędzia, grafiki', () => {
    const errors = validateGuideTree(
      SKRZYNIA_NODES,
      SKRZYNIA_START,
      new Set(SKRZYNIA_PARTS.map(p => p.id)),
      new Set(SKRZYNIA_TOOLS.map(t => t.name)),
      new Set(Object.keys(SKRZYNIA_GRAPHICS)),
    );
    expect(errors).toEqual([]);
    expect(Object.keys(SKRZYNIA_NODES)).toHaveLength(29);
    expect(Object.keys(SKRZYNIA_GRAPHICS)).toHaveLength(4);
  });

  it('każdy liść rozwiązania ma części albo linki wewnętrzne', () => {
    for (const node of Object.values(SKRZYNIA_NODES)) {
      if (node.kind !== 'solution') continue;
      expect((node.partIds?.length ?? 0) + (node.links?.length ?? 0), node.id).toBeGreaterThan(0);
    }
  });

  it('linki afiliacyjne: ASIN = konkretny produkt, reszta wyszukiwanie, zawsze tag', () => {
    for (const part of SKRZYNIA_PARTS) {
      const href = partHref(part);
      expect(href).toContain('tag=gmt400pl-20');
      if (part.asin) expect(href).toBe(`https://www.amazon.de/dp/${part.asin}?tag=gmt400pl-20`);
      else expect(href).toContain('amazon.de/s?k=');
    }
    // ASIN tylko zweryfikowane 20.12.2026 (lista dopasowań afiliacyjnych).
    expect(SKRZYNIA_PARTS.filter(p => p.asin).map(p => p.id).sort()).toEqual(['filtr-tf289', 'solenoid-ab-24230298', 'vss-24203876']);
    for (const tool of SKRZYNIA_TOOLS) {
      expect(toolHref(tool)).toContain('amazon.de/s?k=');
      expect(toolHref(tool)).toContain('tag=gmt400pl-20');
    }
  });

  it('kluczowe wartości, kody i numery części są na miejscu', () => {
    const text =
      JSON.stringify(SKRZYNIA_NODES) + JSON.stringify(SKRZYNIA_PARTS) + JSON.stringify(SKRZYNIA_VALUES);
    for (const needle of [
      'P1870',
      'P0748',
      'P1860',
      'P0218',
      '130–800',
      '−20 do +50',
      '19–24 Ω',
      '3–5 Ω',
      '10–11 Ω',
      '82–93 °C',
      '4,7 l',
      '10,6 l',
      'DEXRON-III',
      'TF289',
      'TOS18663',
      '24230298',
      '24203876',
      '11 N·m',
      '60 N·m',
      '4L80-E',
      'Szkoła 1',
      'Szkoła 2',
      'nie zweryfikowano',
    ]) {
      expect(text, needle).toContain(needle);
    }
  });

  it('linki zwrotne: przewodniki, diagnoza, skrzynie, DIY, kody, momenty', () => {
    const hrefs = Object.values(SKRZYNIA_NODES).flatMap(n => (n.links ?? []).map(l => l.href));
    for (const href of [
      '/poradniki/zaplon',
      '/poradniki/paliwo-csfi',
      '/poradniki/chlodzenie',
      '/poradniki/rozruch-ladowanie',
      '/diagnoza',
      '/usterki',
      '/skrzynie/4l60-e',
      '/skrzynie/4l80-e',
      '/diy/wymiana-filtra-atf',
      '/diy/wymiana-czujnika-vss',
      '/kody-obd/p1870',
      '/momenty-dokrecania',
      '/pojemnosci',
    ]) {
      expect(hrefs, href).toContain(href);
    }
  });
});
