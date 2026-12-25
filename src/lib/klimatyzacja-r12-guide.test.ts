import { describe, expect, it } from 'vitest';
import { partHref, toolHref, validateGuideTree } from './guide-tree';
import {
  KLIMA_R12_GRAPHICS,
  KLIMA_R12_NODES,
  KLIMA_R12_PARTS,
  KLIMA_R12_START,
  KLIMA_R12_TOOLS,
  KLIMA_R12_VALUES,
} from './klimatyzacja-r12-guide';

describe('przewodnik Klimatyzacja retrofit R12→R134a — drzewko decyzyjne', () => {
  it('drzewko jest kompletne: 29 węzłów, 4 grafiki, osiągalność', () => {
    const errors = validateGuideTree(
      KLIMA_R12_NODES,
      KLIMA_R12_START,
      new Set(KLIMA_R12_PARTS.map(p => p.id)),
      new Set(KLIMA_R12_TOOLS.map(t => t.name)),
      new Set(Object.keys(KLIMA_R12_GRAPHICS)),
    );
    expect(errors).toEqual([]);
    expect(Object.keys(KLIMA_R12_NODES)).toHaveLength(29);
    expect(Object.keys(KLIMA_R12_GRAPHICS)).toHaveLength(4);
  });

  it('linki afiliacyjne: wyszukiwanie Amazon z tagiem, bez niezweryfikowanych ASIN i cen', () => {
    for (const part of KLIMA_R12_PARTS) {
      expect(partHref(part)).toContain('tag=gmt400pl-20');
      expect(part.asin, part.id).toBeUndefined();
      expect(partHref(part)).toContain('amazon.de/s?k=');
    }
    for (const tool of KLIMA_R12_TOOLS) {
      expect(toolHref(tool)).toContain('tag=gmt400pl-20');
    }
    const text = JSON.stringify(KLIMA_R12_NODES) + JSON.stringify(KLIMA_R12_PARTS);
    expect(text).not.toMatch(/\d+\s*zł/);
  });

  it('kluczowe fakty ze źródeł i niepewności są oznaczone wprost', () => {
    const text =
      JSON.stringify(KLIMA_R12_NODES) + JSON.stringify(KLIMA_R12_PARTS) + JSON.stringify(KLIMA_R12_VALUES);
    for (const needle of [
      '80–90%',
      'HNBR',
      '3096068',
      '2724689',
      '52460954',
      '175 kPa',
      '315 kPa',
      '91–101 kPa',
      'NIEPEWNOŚĆ',
      'black death',
      'ester',
      'C69',
    ]) {
      expect(text, needle).toContain(needle);
    }
  });

  it('linki wewnętrzne: HVAC, chłodzenie, katalog, kody, diagnoza, RPO', () => {
    const hrefs = Object.values(KLIMA_R12_NODES).flatMap(n => (n.links ?? []).map(l => l.href));
    for (const href of [
      '/poradniki/hvac',
      '/poradniki/chlodzenie',
      '/katalog-czesci',
      '/kody-obd',
      '/diagnoza',
      '/narzedzia/rpo',
      '/poradniki/gdzie-kupic',
      '/poradniki/zamiennosc',
    ]) {
      expect(hrefs, href).toContain(href);
    }
  });
});
