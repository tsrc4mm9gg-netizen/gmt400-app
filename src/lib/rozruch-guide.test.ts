import { describe, expect, it } from 'vitest';
import { partHref, toolHref, validateGuideTree } from './guide-tree';
import {
  ROZRUCH_GRAPHICS,
  ROZRUCH_NODES,
  ROZRUCH_PARTS,
  ROZRUCH_START,
  ROZRUCH_TOOLS,
  ROZRUCH_VALUES,
} from './rozruch-guide';

describe('przewodnik Rozruch i ładowanie — drzewko decyzyjne', () => {
  it('drzewko jest kompletne: osiągalność, części, narzędzia, grafiki', () => {
    const errors = validateGuideTree(
      ROZRUCH_NODES,
      ROZRUCH_START,
      new Set(ROZRUCH_PARTS.map(p => p.id)),
      new Set(ROZRUCH_TOOLS.map(t => t.name)),
      new Set(Object.keys(ROZRUCH_GRAPHICS)),
    );
    expect(errors).toEqual([]);
    expect(Object.keys(ROZRUCH_NODES)).toHaveLength(29);
    expect(Object.keys(ROZRUCH_GRAPHICS)).toHaveLength(4);
  });

  it('każdy liść rozwiązania ma części albo linki wewnętrzne', () => {
    for (const node of Object.values(ROZRUCH_NODES)) {
      if (node.kind !== 'solution') continue;
      expect((node.partIds?.length ?? 0) + (node.links?.length ?? 0), node.id).toBeGreaterThan(0);
    }
  });

  it('linki afiliacyjne: tylko ASIN z rejestru kanonicznego, reszta wyszukiwanie z tagiem', () => {
    for (const part of ROZRUCH_PARTS) {
      const href = partHref(part);
      expect(href).toContain('tag=gmt400pl-20');
      if (part.asin) expect(part.asin, part.id).toBe('B000CO7DIQ');
      else expect(href).toContain('amazon.de/s?k=');
    }
    for (const tool of ROZRUCH_TOOLS) {
      expect(toolHref(tool)).toContain('amazon.de/s?k=');
      expect(toolHref(tool)).toContain('tag=gmt400pl-20');
    }
  });

  it('kluczowe wartości i parametry są na miejscu', () => {
    const text =
      JSON.stringify(ROZRUCH_NODES) + JSON.stringify(ROZRUCH_PARTS) + JSON.stringify(ROZRUCH_VALUES);
    for (const needle of [
      '600 CCA',
      'RC 115',
      '300 A',
      '9,6 V',
      '9,5 V',
      '0,5 V',
      '13–16 V',
      'RC/4',
      '29 mA',
      '20 minut',
      'CS130D',
      'CS144',
      'K60',
      'KG9',
      'PG260',
      '28-MT',
      '43 N·m',
      '20 N·m',
      '23 N·m',
      'G105',
      'Szkoła 1',
      'Szkoła 2',
      'rozbieżność manuala',
      'do zweryfikowania',
    ]) {
      expect(text, needle).toContain(needle);
    }
  });

  it('linki zwrotne: przewodniki, diagnoza, DIY, schematy, momenty', () => {
    const hrefs = Object.values(ROZRUCH_NODES).flatMap(n => (n.links ?? []).map(l => l.href));
    for (const href of [
      '/poradniki/zaplon',
      '/poradniki/paliwo-csfi',
      '/poradniki/chlodzenie',
      '/poradniki/skrzynia-4l60e',
      '/diagnoza',
      '/usterki',
      '/silniki/5-7-vortec-l31',
      '/diy/wymiana-rozrusznika',
      '/diy/wymiana-alternatora',
      '/diy/wymiana-paska-klinowego',
      '/schematy',
      '/momenty-dokrecania',
    ]) {
      expect(hrefs, href).toContain(href);
    }
  });
});
