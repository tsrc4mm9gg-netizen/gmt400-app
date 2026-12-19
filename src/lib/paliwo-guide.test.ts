import { describe, expect, it } from 'vitest';
import { partHref, toolHref, validateGuideTree } from './guide-tree';
import {
  PALIWO_GRAPHICS,
  PALIWO_NODES,
  PALIWO_PARTS,
  PALIWO_START,
  PALIWO_TOOLS,
  PALIWO_VALUES,
} from './paliwo-guide';

describe('przewodnik Paliwo CSFI — drzewko decyzyjne', () => {
  it('drzewko jest kompletne: osiągalność, części, narzędzia, grafiki', () => {
    const errors = validateGuideTree(
      PALIWO_NODES,
      PALIWO_START,
      new Set(PALIWO_PARTS.map(p => p.id)),
      new Set(PALIWO_TOOLS.map(t => t.name)),
      new Set(Object.keys(PALIWO_GRAPHICS)),
    );
    expect(errors).toEqual([]);
    expect(Object.keys(PALIWO_NODES)).toHaveLength(29);
    expect(Object.keys(PALIWO_GRAPHICS)).toHaveLength(4);
  });

  it('każdy liść rozwiązania ma części albo linki wewnętrzne', () => {
    for (const node of Object.values(PALIWO_NODES)) {
      if (node.kind !== 'solution') continue;
      expect((node.partIds?.length ?? 0) + (node.links?.length ?? 0), node.id).toBeGreaterThan(0);
    }
  });

  it('linki afiliacyjne: ASIN = konkretny produkt, reszta wyszukiwanie, zawsze tag', () => {
    for (const part of PALIWO_PARTS) {
      const href = partHref(part);
      expect(href).toContain('tag=gmt400pl-20');
      if (part.asin) expect(href).toBe(`https://www.amazon.de/dp/${part.asin}?tag=gmt400pl-20`);
      else expect(href).toContain('amazon.de/s?k=');
    }
    for (const tool of PALIWO_TOOLS) {
      expect(toolHref(tool)).toContain('amazon.de/s?k=');
      expect(toolHref(tool)).toContain('tag=gmt400pl-20');
    }
    // Konkretne produkty zweryfikowane w indeksie: filtr, regulator, MFI V8/V6, moduł i pompa.
    expect(PALIWO_PARTS.filter(p => p.asin).map(p => p.id).sort()).toEqual(
      ['filtr-gf652', 'mfi-v6', 'mfi-v8', 'pompa-ep381', 'pompa-modul', 'regulator'],
    );
  });

  it('kluczowe wartości i numery części są na miejscu', () => {
    const text =
      JSON.stringify(PALIWO_NODES) + JSON.stringify(PALIWO_PARTS) + JSON.stringify(PALIWO_VALUES);
    for (const needle of [
      '60–66 psi',
      '55–60 psi',
      '40 psi',
      '75 psi',
      'GF652',
      'GF626',
      '19210686',
      '217-3029',
      '217-3028',
      '93441235',
      '12568332',
      'MU1748',
      'EP381',
      'TSB 00-06-04-003B',
      'P0171',
      'P0174',
      'P0300',
      '27 N·m',
      '3,0 N·m',
    ]) {
      expect(text, needle).toContain(needle);
    }
    // Moduł pompy oznaczony jako zależny od nadwozia/RPO, konwersja jako cały zestaw.
    expect(text).toContain('K55');
    expect(text).toContain('cały korpus');
  });

  it('linki zwrotne: zapłon, diagnoza, silniki i baza wiedzy CSFI', () => {
    const hrefs = Object.values(PALIWO_NODES).flatMap(n => (n.links ?? []).map(l => l.href));
    for (const href of [
      '/poradniki/zaplon',
      '/diagnoza',
      '/usterki',
      '/silniki/5-7-vortec-l31',
      '/diy/wymiana-pompy-paliwa',
      '/diy/wymiana-przekaznika-pompy',
    ]) {
      expect(hrefs, href).toContain(href);
    }
  });
});
