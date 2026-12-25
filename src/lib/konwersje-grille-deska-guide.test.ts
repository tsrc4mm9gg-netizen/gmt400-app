import { describe, expect, it } from 'vitest';
import { partHref, toolHref, validateGuideTree } from './guide-tree';
import {
  KONWERSJE_GRAPHICS,
  KONWERSJE_NODES,
  KONWERSJE_PARTS,
  KONWERSJE_START,
  KONWERSJE_TOOLS,
  KONWERSJE_VALUES,
} from './konwersje-grille-deska-guide';

describe('przewodnik konwersji grille i deski — drzewko decyzyjne', () => {
  it('drzewko jest kompletne: 29 węzłów, 4 grafiki, osiągalność', () => {
    const errors = validateGuideTree(
      KONWERSJE_NODES,
      KONWERSJE_START,
      new Set(KONWERSJE_PARTS.map(p => p.id)),
      new Set(KONWERSJE_TOOLS.map(t => t.name)),
      new Set(Object.keys(KONWERSJE_GRAPHICS)),
    );
    expect(errors).toEqual([]);
    expect(Object.keys(KONWERSJE_NODES)).toHaveLength(29);
    expect(Object.keys(KONWERSJE_GRAPHICS)).toHaveLength(4);
  });

  it('linki afiliacyjne: wyszukiwanie Amazon z tagiem, bez niezweryfikowanych ASIN i cen', () => {
    for (const part of KONWERSJE_PARTS) {
      expect(partHref(part)).toContain('tag=gmt400pl-20');
      expect(part.asin, part.id).toBeUndefined();
      expect(partHref(part)).toContain('amazon.de/s?k=');
    }
    for (const tool of KONWERSJE_TOOLS) {
      expect(toolHref(tool)).toContain('tag=gmt400pl-20');
    }
    const text = JSON.stringify(KONWERSJE_NODES) + JSON.stringify(KONWERSJE_PARTS);
    expect(text).not.toMatch(/\d+\s*zł/);
  });

  it('kluczowe fakty, granice i niepewności są oznaczone wprost', () => {
    const text =
      JSON.stringify(KONWERSJE_NODES) + JSON.stringify(KONWERSJE_PARTS) + JSON.stringify(KONWERSJE_VALUES);
    for (const needle of [
      'sealed beam',
      'composite',
      'core support',
      'filler',
      'lampy narożne',
      '1994–1998',
      '1988–1994',
      '1995–1998',
      'HVAC',
      'Nie rozbrajaj',
      'VIN',
      'Nie przenoś',
      'Escalade',
      'Denali',
      'front clip',
      'NIEPEWNOŚĆ',
      'nie porada prawna',
      'plug-and-play',
    ]) {
      expect(text, needle).toContain(needle);
    }
  });

  it('linki wewnętrzne: historia, wnętrze, światła, elektryka, zamienność, katalog', () => {
    const hrefs = Object.values(KONWERSJE_NODES).flatMap(n => (n.links ?? []).map(l => l.href));
    for (const href of [
      '/poradniki/historia-wersje-konwersje',
      '/poradniki/wnetrze',
      '/poradniki/swiatla-4hi',
      '/poradniki/elektryka-masy',
      '/poradniki/zamiennosc',
      '/poradniki/hvac',
      '/poradniki/gdzie-kupic',
      '/katalog-czesci',
    ]) {
      expect(hrefs, href).toContain(href);
    }
  });
});
