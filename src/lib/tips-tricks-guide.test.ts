import { describe, expect, it } from 'vitest';
import { partHref, toolHref, validateGuideTree } from './guide-tree';
import {
  TIPS_GRAPHICS,
  TIPS_NODES,
  TIPS_PARTS,
  TIPS_START,
  TIPS_TOOLS,
  TIPS_VALUES,
} from './tips-tricks-guide';

describe('przewodnik Tips & tricks — drzewko decyzyjne', () => {
  it('drzewko jest kompletne: 29 węzłów, 4 grafiki, osiągalność', () => {
    const errors = validateGuideTree(
      TIPS_NODES,
      TIPS_START,
      new Set(TIPS_PARTS.map(p => p.id)),
      new Set(TIPS_TOOLS.map(t => t.name)),
      new Set(Object.keys(TIPS_GRAPHICS)),
    );
    expect(errors).toEqual([]);
    expect(Object.keys(TIPS_NODES)).toHaveLength(29);
    expect(Object.keys(TIPS_GRAPHICS)).toHaveLength(4);
  });

  it('linki afiliacyjne: wyszukiwanie Amazon z tagiem, bez niezweryfikowanych ASIN i cen', () => {
    for (const part of TIPS_PARTS) {
      expect(partHref(part)).toContain('tag=gmt400pl-20');
      expect(part.asin, part.id).toBeUndefined();
      expect(partHref(part)).toContain('amazon.de/s?k=');
    }
    for (const tool of TIPS_TOOLS) {
      expect(toolHref(tool)).toContain('tag=gmt400pl-20');
    }
    const text = JSON.stringify(TIPS_NODES) + JSON.stringify(TIPS_PARTS);
    expect(text).not.toMatch(/\d+\s*zł/);
  });

  it('kluczowe fakty i niepewności są oznaczone wprost', () => {
    const text =
      JSON.stringify(TIPS_NODES) + JSON.stringify(TIPS_PARTS) + JSON.stringify(TIPS_VALUES);
    for (const needle of [
      'PassLock',
      'SECURITY',
      'B3031',
      '3 cykle po 10 minut',
      'DOME OVERRIDE',
      'ECM-B',
      '41-932',
      'D577',
      'GF652',
      '5,5 mm',
      '110 V',
      '230 V',
      'NIEPEWNOŚĆ',
      'gaśnica',
      'trójkąt ostrzegawczy',
      'nie porada prawna',
    ]) {
      expect(text, needle).toContain(needle);
    }
  });

  it('PassLock tylko relearn i diagnostyka — bez instrukcji obchodzenia zabezpieczenia', () => {
    const text = (JSON.stringify(TIPS_NODES) + JSON.stringify(TIPS_VALUES)).toLowerCase();
    for (const banned of ['resistor', 'rezystor między', 'przetnij', 'przeciąć przewód', 'żółty przewód', 'yellow wire']) {
      expect(text, banned).not.toContain(banned);
    }
    expect(text).toContain('bez obchodzenia zabezpieczenia');
  });

  it('linki wewnętrzne: porady, zapłon, rozruch, paliwo, zamienność, gdzie kupić, korozja, felgi, bezpieczniki, kody', () => {
    const hrefs = Object.values(TIPS_NODES).flatMap(n => (n.links ?? []).map(l => l.href));
    for (const href of [
      '/porady-wlasciciela',
      '/poradniki/zaplon',
      '/poradniki/rozruch-ladowanie',
      '/poradniki/paliwo-csfi',
      '/poradniki/zamiennosc',
      '/poradniki/gdzie-kupic',
      '/poradniki/korozja-progow',
      '/poradniki/felgi-opony',
      '/schematy/bezpieczniki',
      '/kody-obd',
      '/diagnoza',
      '/narzedzia/rpo',
    ]) {
      expect(hrefs, href).toContain(href);
    }
  });
});
