import { describe, expect, it } from 'vitest';
import { partHref, toolHref, validateGuideTree } from './guide-tree';
import {
  ZAMIENNOSC_GRAPHICS,
  ZAMIENNOSC_NODES,
  ZAMIENNOSC_PARTS,
  ZAMIENNOSC_START,
  ZAMIENNOSC_TOOLS,
  ZAMIENNOSC_VALUES,
} from './zamiennosc-guide';

describe('przewodnik Zamienność części — drzewko decyzyjne', () => {
  it('drzewko jest kompletne: osiągalność, części, narzędzia, grafiki', () => {
    const errors = validateGuideTree(
      ZAMIENNOSC_NODES,
      ZAMIENNOSC_START,
      new Set(ZAMIENNOSC_PARTS.map(p => p.id)),
      new Set(ZAMIENNOSC_TOOLS.map(t => t.name)),
      new Set(Object.keys(ZAMIENNOSC_GRAPHICS)),
    );
    expect(errors).toEqual([]);
    expect(Object.keys(ZAMIENNOSC_NODES)).toHaveLength(29);
    expect(Object.keys(ZAMIENNOSC_GRAPHICS)).toHaveLength(4);
  });

  it('każdy liść rozwiązania ma części albo linki wewnętrzne', () => {
    for (const node of Object.values(ZAMIENNOSC_NODES)) {
      if (node.kind !== 'solution') continue;
      expect((node.partIds?.length ?? 0) + (node.links?.length ?? 0), node.id).toBeGreaterThan(0);
    }
  });

  it('linki afiliacyjne: wyszukiwanie Amazon z tagiem, bez niezweryfikowanych ASIN', () => {
    for (const part of ZAMIENNOSC_PARTS) {
      const href = partHref(part);
      expect(href).toContain('tag=gmt400pl-20');
      expect(part.asin, part.id).toBeUndefined();
      expect(href).toContain('amazon.de/s?k=');
    }
    for (const tool of ZAMIENNOSC_TOOLS) {
      expect(toolHref(tool)).toContain('amazon.de/s?k=');
      expect(toolHref(tool)).toContain('tag=gmt400pl-20');
    }
  });

  it('werdykty i kluczowe kryteria są na miejscu', () => {
    const text =
      JSON.stringify(ZAMIENNOSC_NODES) + JSON.stringify(ZAMIENNOSC_PARTS) + JSON.stringify(ZAMIENNOSC_VALUES);
    for (const needle of [
      'PASUJE Z PRZERÓBKĄ',
      'NIE PASUJE',
      'ZWERYFIKUJ NUMER',
      'SPID',
      'J=1988',
      'Y=2000',
      '3701679',
      '14060682',
      '12378396',
      '27 wypustów',
      '32 wypusty',
      '10–15 Ω',
      '20–31 Ω',
      '5×127',
      '6×139,7',
      '8×165,1',
      'JB5',
      'NP8',
      'do zweryfikowania',
    ]) {
      expect(text, needle).toContain(needle);
    }
  });

  it('linki zwrotne: VIN, RPO, silniki, skrzynie, kody, przewodniki, modele', () => {
    const hrefs = Object.values(ZAMIENNOSC_NODES).flatMap(n => (n.links ?? []).map(l => l.href));
    for (const href of [
      '/vin',
      '/narzedzia/rpo',
      '/narzedzia/czy-ta-czesc-pasuje',
      '/modele',
      '/silniki',
      '/silniki/5-7-v8-tbi-l05',
      '/silniki/5-7-vortec-l31',
      '/skrzynie',
      '/skrzynie/4l60-e',
      '/skrzynie/4l80-e',
      '/skrzynie/nv3500',
      '/skrzynie/nv4500',
      '/poradniki/skrzynia-4l60e',
      '/poradniki/naped-4x4',
      '/poradniki/hamulce-abs',
      '/poradniki/zaplon',
      '/poradniki/paliwo-csfi',
      '/kody-obd',
      '/diagnoza',
      '/schematy',
      '/momenty-dokrecania',
      '/pojemnosci',
    ]) {
      expect(hrefs, href).toContain(href);
    }
  });
});
