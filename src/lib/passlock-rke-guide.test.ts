import { describe, expect, it } from 'vitest';
import { partHref, toolHref, validateGuideTree } from './guide-tree';
import {
  PASSLOCK_GRAPHICS,
  PASSLOCK_NODES,
  PASSLOCK_PARTS,
  PASSLOCK_START,
  PASSLOCK_TOOLS,
  PASSLOCK_VALUES,
} from './passlock-rke-guide';

describe('przewodnik Passlock + RKE/BCM — drzewko decyzyjne', () => {
  it('drzewko jest kompletne: 29 węzłów, 4 grafiki, osiągalność', () => {
    const errors = validateGuideTree(
      PASSLOCK_NODES,
      PASSLOCK_START,
      new Set(PASSLOCK_PARTS.map(p => p.id)),
      new Set(PASSLOCK_TOOLS.map(t => t.name)),
      new Set(Object.keys(PASSLOCK_GRAPHICS)),
    );
    expect(errors).toEqual([]);
    expect(Object.keys(PASSLOCK_NODES)).toHaveLength(29);
    expect(Object.keys(PASSLOCK_GRAPHICS)).toHaveLength(4);
  });

  it('linki afiliacyjne: wyszukiwanie Amazon z tagiem, bez niezweryfikowanych ASIN i cen', () => {
    for (const part of PASSLOCK_PARTS) {
      expect(partHref(part)).toContain('tag=gmt400pl-20');
      expect(part.asin, part.id).toBeUndefined();
      expect(partHref(part)).toContain('amazon.de/s?k=');
    }
    for (const tool of PASSLOCK_TOOLS) {
      expect(toolHref(tool)).toContain('tag=gmt400pl-20');
    }
    const text = JSON.stringify(PASSLOCK_NODES) + JSON.stringify(PASSLOCK_PARTS);
    expect(text).not.toMatch(/\d+\s*zł/);
  });

  it('kluczowe fakty i niepewności są oznaczone wprost', () => {
    const text =
      JSON.stringify(PASSLOCK_NODES) + JSON.stringify(PASSLOCK_PARTS) + JSON.stringify(PASSLOCK_VALUES);
    for (const needle of [
      'Passlock',
      'SECURITY',
      'P1626',
      'B3031',
      'B2947',
      'B3033',
      '3 × 10',
      'AU0',
      'AU3',
      'AB01502T',
      '16245100-29',
      'CR2032',
      'EVO/Passlock',
      'Class 2',
      'cylinder',
      'NIEPEWNOŚĆ',
      'bez obchodzenia zabezpieczenia',
    ]) {
      expect(text, needle).toContain(needle);
    }
  });

  it('tylko relearn i diagnostyka — bez instrukcji obchodzenia zabezpieczenia', () => {
    const text = (JSON.stringify(PASSLOCK_NODES) + JSON.stringify(PASSLOCK_VALUES)).toLowerCase();
    for (const banned of [
      'resistor',
      'rezystor między',
      'przetnij',
      'przeciąć przewód',
      'żółty przewód',
      'yellow wire',
      'wyłącz passlock w',
      'disable passlock',
      'vats delete',
    ]) {
      expect(text, banned).not.toContain(banned);
    }
    expect(text).toContain('bez obchodzenia zabezpieczenia');
  });

  it('linki wewnętrzne: DIY pilot, porady, kody, tips, rozruch, paliwo, PCM, drzwi, bezpieczniki, RPO', () => {
    const hrefs = Object.values(PASSLOCK_NODES).flatMap(n => (n.links ?? []).map(l => l.href));
    for (const href of [
      '/diy/kodowanie-pilota',
      '/porady-wlasciciela',
      '/kody-obd',
      '/poradniki/tips-tricks',
      '/poradniki/rozruch-ladowanie',
      '/poradniki/paliwo-csfi',
      '/poradniki/pcm-0411',
      '/poradniki/drzwi',
      '/schematy/bezpieczniki',
      '/diagnoza',
      '/narzedzia/rpo',
    ]) {
      expect(hrefs, href).toContain(href);
    }
  });
});
