import { describe, expect, it } from 'vitest';
import { partHref, toolHref, validateGuideTree } from './guide-tree';
import {
  DRZWI_GRAPHICS,
  DRZWI_NODES,
  DRZWI_PARTS,
  DRZWI_START,
  DRZWI_TOOLS,
  DRZWI_VALUES,
} from './drzwi-guide';

describe('przewodnik Opadające drzwi — drzewko decyzyjne', () => {
  it('drzewko jest kompletne: osiągalność, części, narzędzia, grafiki', () => {
    const errors = validateGuideTree(
      DRZWI_NODES,
      DRZWI_START,
      new Set(DRZWI_PARTS.map(p => p.id)),
      new Set(DRZWI_TOOLS.map(t => t.name)),
      new Set(Object.keys(DRZWI_GRAPHICS)),
    );
    expect(errors).toEqual([]);
    expect(Object.keys(DRZWI_NODES)).toHaveLength(29);
    expect(Object.keys(DRZWI_GRAPHICS)).toHaveLength(4);
  });

  it('każdy liść rozwiązania ma części albo linki wewnętrzne', () => {
    for (const node of Object.values(DRZWI_NODES)) {
      if (node.kind !== 'solution') continue;
      expect((node.partIds?.length ?? 0) + (node.links?.length ?? 0), node.id).toBeGreaterThan(0);
    }
  });

  it('linki afiliacyjne: tylko ASIN z rejestru kanonicznego, reszta wyszukiwanie z tagiem', () => {
    for (const part of DRZWI_PARTS) {
      const href = partHref(part);
      expect(href).toContain('tag=gmt400pl-20');
      if (part.asin) expect(part.asin, part.id).toBe('B0002JMRXC');
      else expect(href).toContain('amazon.de/s?k=');
    }
    for (const tool of DRZWI_TOOLS) {
      expect(toolHref(tool)).toContain('amazon.de/s?k=');
      expect(toolHref(tool)).toContain('tag=gmt400pl-20');
    }
  });

  it('kluczowe fakty, momenty i numery są na miejscu', () => {
    const text =
      JSON.stringify(DRZWI_NODES) + JSON.stringify(DRZWI_PARTS) + JSON.stringify(DRZWI_VALUES);
    for (const needle of [
      '38416',
      '31-2701',
      '16632192',
      'Cunningham',
      '31-3101',
      '39-6620',
      '29-7775',
      '29-7712',
      '39-6494',
      '38-8310',
      '12345120',
      'J 36604',
      'T47',
      '35 N·m',
      '63 N·m',
      '28 N·m',
      '10 N·m',
      '4 N·m',
      '4,0–8,0 mm',
      '3,0–5,0 mm',
      '13,0 mm',
      'WD-40',
      'spawane',
    ]) {
      expect(text, needle).toContain(needle);
    }
  });

  it('linki zwrotne: wnętrze, zamienność, gdzie kupić, diagnoza, momenty', () => {
    const hrefs = Object.values(DRZWI_NODES).flatMap(n => (n.links ?? []).map(l => l.href));
    for (const href of [
      '/poradniki/wnetrze',
      '/poradniki/zamiennosc',
      '/poradniki/gdzie-kupic',
      '/diagnoza',
      '/usterki',
      '/momenty-dokrecania',
      '/modele',
    ]) {
      expect(hrefs, href).toContain(href);
    }
  });
});
