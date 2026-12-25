import { describe, expect, it } from 'vitest';
import { partHref, toolHref, validateGuideTree } from './guide-tree';
import {
  ELEKTRYKA_GRAPHICS,
  ELEKTRYKA_NODES,
  ELEKTRYKA_PARTS,
  ELEKTRYKA_START,
  ELEKTRYKA_TOOLS,
  ELEKTRYKA_VALUES,
} from './elektryka-guide';

describe('przewodnik Elektryka i masy — drzewko decyzyjne', () => {
  it('drzewko jest kompletne: 29 węzłów, 4 grafiki, osiągalność', () => {
    const errors = validateGuideTree(
      ELEKTRYKA_NODES,
      ELEKTRYKA_START,
      new Set(ELEKTRYKA_PARTS.map(p => p.id)),
      new Set(ELEKTRYKA_TOOLS.map(t => t.name)),
      new Set(Object.keys(ELEKTRYKA_GRAPHICS)),
    );
    expect(errors).toEqual([]);
    expect(Object.keys(ELEKTRYKA_NODES)).toHaveLength(29);
    expect(Object.keys(ELEKTRYKA_GRAPHICS)).toHaveLength(4);
  });

  it('linki afiliacyjne: wyszukiwanie Amazon z tagiem, bez niezweryfikowanych ASIN i cen', () => {
    for (const part of ELEKTRYKA_PARTS) {
      expect(partHref(part)).toContain('tag=gmt400pl-20');
      expect(part.asin, part.id).toBeUndefined();
      expect(partHref(part)).toContain('amazon.de/s?k=');
    }
    for (const tool of ELEKTRYKA_TOOLS) {
      expect(toolHref(tool)).toContain('tag=gmt400pl-20');
    }
    const text = JSON.stringify(ELEKTRYKA_NODES) + JSON.stringify(ELEKTRYKA_PARTS);
    expect(text).not.toMatch(/\d+\s*zł/);
  });

  it('kluczowe fakty, granica ładowania i niepewności są oznaczone wprost', () => {
    const text =
      JSON.stringify(ELEKTRYKA_NODES) + JSON.stringify(ELEKTRYKA_PARTS) + JSON.stringify(ELEKTRYKA_VALUES);
    for (const needle of [
      'spadku napięcia',
      '≤0,1 V',
      '≤0,2 V',
      '≤0,5 V',
      '50 mA',
      'side-post',
      'fusible link',
      'zimne luty',
      'EEPROM',
      'NIEPEWNOŚĆ',
      'Big 3',
      'Rozruch i ładowanie',
    ]) {
      expect(text, needle).toContain(needle);
    }
  });

  it('linki wewnętrzne: rozruch, bezpieczniki, światła, wnętrze, diagnoza', () => {
    const hrefs = Object.values(ELEKTRYKA_NODES).flatMap(n => (n.links ?? []).map(l => l.href));
    for (const href of [
      '/poradniki/rozruch-ladowanie',
      '/schematy/bezpieczniki',
      '/poradniki/swiatla-4hi',
      '/poradniki/wnetrze',
      '/poradniki/drzwi',
      '/poradniki/paliwo-csfi',
      '/poradniki/ls-swap',
      '/poradniki/gdzie-kupic',
      '/diagnoza',
      '/kody-obd',
    ]) {
      expect(hrefs, href).toContain(href);
    }
  });
});
