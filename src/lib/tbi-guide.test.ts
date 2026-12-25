import { describe, expect, it } from 'vitest';
import { partHref, toolHref, validateGuideTree } from './guide-tree';
import {
  TBI_GRAPHICS,
  TBI_NODES,
  TBI_PARTS,
  TBI_START,
  TBI_TOOLS,
  TBI_VALUES,
} from './tbi-guide';

describe('przewodnik TBI — drzewko decyzyjne', () => {
  it('drzewko jest kompletne: 29 węzłów, 4 grafiki, osiągalność', () => {
    const errors = validateGuideTree(
      TBI_NODES,
      TBI_START,
      new Set(TBI_PARTS.map(p => p.id)),
      new Set(TBI_TOOLS.map(t => t.name)),
      new Set(Object.keys(TBI_GRAPHICS)),
    );
    expect(errors).toEqual([]);
    expect(Object.keys(TBI_NODES)).toHaveLength(29);
    expect(Object.keys(TBI_GRAPHICS)).toHaveLength(4);
  });

  it('linki afiliacyjne: wyszukiwanie Amazon z tagiem, bez niezweryfikowanych ASIN i cen', () => {
    for (const part of TBI_PARTS) {
      expect(partHref(part)).toContain('tag=gmt400pl-20');
      expect(part.asin, part.id).toBeUndefined();
      expect(partHref(part)).toContain('amazon.de/s?k=');
    }
    for (const tool of TBI_TOOLS) {
      expect(toolHref(tool)).toContain('tag=gmt400pl-20');
    }
    const text = JSON.stringify(TBI_NODES) + JSON.stringify(TBI_PARTS);
    expect(text).not.toMatch(/\d+\s*zł/);
  });

  it('kluczowe fakty i niepewności są oznaczone wprost', () => {
    const text =
      JSON.stringify(TBI_NODES) + JSON.stringify(TBI_PARTS) + JSON.stringify(TBI_VALUES);
    for (const needle of [
      '9–13 psi',
      'ALDL',
      'EST bypass',
      'IAC',
      'TPS',
      'MAP',
      'CTS',
      'Kod 12',
      'kod 54',
      'GF481',
      '1103952',
      'NIEPEWNOŚĆ',
      'naklejka emisji',
      'clear-flood',
    ]) {
      expect(text, needle).toContain(needle);
    }
  });

  it('linki wewnętrzne: kody OBD-I, zapłon, paliwo, EGR, chłodzenie, diagnoza', () => {
    const hrefs = Object.values(TBI_NODES).flatMap(n => (n.links ?? []).map(l => l.href));
    for (const href of [
      '/kody-obd/obd1',
      '/poradniki/zaplon',
      '/poradniki/paliwo-csfi',
      '/poradniki/egr',
      '/poradniki/chlodzenie',
      '/poradniki/rozruch-ladowanie',
      '/poradniki/gdzie-kupic',
      '/diagnoza',
      '/schematy/bezpieczniki',
    ]) {
      expect(hrefs, href).toContain(href);
    }
  });
});
