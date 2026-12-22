import { describe, expect, it } from 'vitest';
import { partHref, toolHref, validateGuideTree } from './guide-tree';
import {
  GDZIE_GRAPHICS,
  GDZIE_NODES,
  GDZIE_PARTS,
  GDZIE_SHOPS,
  GDZIE_START,
  GDZIE_TOOLS,
  GDZIE_VALUES,
} from './gdzie-kupic-guide';

describe('przewodnik Gdzie kupić części — drzewko decyzyjne', () => {
  it('drzewko kompletne: 29 węzłów, 4 grafiki, osiągalność', () => {
    const errors = validateGuideTree(
      GDZIE_NODES,
      GDZIE_START,
      new Set(GDZIE_PARTS.map(p => p.id)),
      new Set(GDZIE_TOOLS.map(t => t.name)),
      new Set(Object.keys(GDZIE_GRAPHICS)),
    );
    expect(errors).toEqual([]);
    expect(Object.keys(GDZIE_NODES)).toHaveLength(29);
    expect(Object.keys(GDZIE_GRAPHICS)).toHaveLength(4);
  });

  it('sklepy zweryfikowane PL/EU/USA z datą, bez Allegro/OLX', () => {
    expect(GDZIE_SHOPS.filter(s => s.region === 'PL')).toHaveLength(4);
    expect(GDZIE_SHOPS.filter(s => s.region === 'EU')).toHaveLength(3);
    expect(GDZIE_SHOPS.filter(s => s.region === 'USA')).toHaveLength(3);
    // Sklepy bez linków (decyzja Pawła 22.12.2026): tylko nazwa i notatka
    for (const shop of GDZIE_SHOPS) {
      expect(shop).not.toHaveProperty('href');
      expect(shop.name).not.toMatch(/allegro|olx|facebook/i);
    }
    const text = JSON.stringify(GDZIE_NODES) + JSON.stringify(GDZIE_VALUES);
    for (const needle of ['RockAuto', '12.08.2026', 'PPWR', '19.12.2026', 'PartUSA', 'USAuta', 'Amerpol', 'Summit', 'LMC', 'numer OE', 'Czerwone flagi', 'nie porada podatkowa']) {
      expect(text, needle).toContain(needle);
    }
  });

  it('afiliacja Amazon z tagiem, ASIN tylko zweryfikowane, bez cen', () => {
    expect(GDZIE_PARTS).toHaveLength(9);
    for (const part of GDZIE_PARTS) {
      expect(partHref(part)).toContain('amazon.de/');
      expect(partHref(part)).toContain('tag=gmt400pl-20');
      if (!part.asin) expect(partHref(part)).toContain('amazon.de/s?k=');
    }
    for (const tool of GDZIE_TOOLS) expect(toolHref(tool)).toContain('tag=gmt400pl-20');
  });

  it('linki wewnętrzne: przewodniki, silniki, skrzynie, kody, RPO/VIN', () => {
    const hrefs = Object.values(GDZIE_NODES).flatMap(n => (n.links ?? []).map(l => l.href));
    for (const href of [
      '/poradniki/zaplon', '/poradniki/paliwo-csfi', '/poradniki/chlodzenie',
      '/poradniki/hamulce-abs', '/poradniki/naped-4x4', '/poradniki/skrzynia-4l60e',
      '/diagnoza', '/narzedzia/rpo', '/vin', '/silniki', '/skrzynie',
      '/narzedzia/czy-ta-czesc-pasuje',
    ]) {
      expect(hrefs, href).toContain(href);
    }
  });
});
