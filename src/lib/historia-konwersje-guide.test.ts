import { describe, expect, it } from 'vitest';
import { partHref, toolHref, validateGuideTree } from './guide-tree';
import {
  HISTORIA_KONWERSJE_GRAPHICS,
  HISTORIA_KONWERSJE_NODES,
  HISTORIA_KONWERSJE_PARTS,
  HISTORIA_KONWERSJE_START,
  HISTORIA_KONWERSJE_TOOLS,
  HISTORIA_KONWERSJE_VALUES,
} from './historia-konwersje-guide';

describe('przewodnik historia/wersje/konwersje — drzewko decyzyjne', () => {
  it('drzewko jest kompletne: 29 węzłów, 4 grafiki, osiągalność', () => {
    const errors = validateGuideTree(
      HISTORIA_KONWERSJE_NODES,
      HISTORIA_KONWERSJE_START,
      new Set(HISTORIA_KONWERSJE_PARTS.map(p => p.id)),
      new Set(HISTORIA_KONWERSJE_TOOLS.map(t => t.name)),
      new Set(Object.keys(HISTORIA_KONWERSJE_GRAPHICS)),
    );
    expect(errors).toEqual([]);
    expect(Object.keys(HISTORIA_KONWERSJE_NODES)).toHaveLength(29);
    expect(Object.keys(HISTORIA_KONWERSJE_GRAPHICS)).toHaveLength(4);
  });

  it('linki afiliacyjne: wyszukiwanie Amazon z tagiem, bez ASIN i cen', () => {
    for (const part of HISTORIA_KONWERSJE_PARTS) {
      expect(partHref(part)).toContain('tag=gmt400pl-20');
      expect(part.asin, part.id).toBeUndefined();
      expect(partHref(part)).toContain('amazon.de/s?k=');
    }
    for (const tool of HISTORIA_KONWERSJE_TOOLS) {
      expect(toolHref(tool)).toContain('tag=gmt400pl-20');
    }
    const text = JSON.stringify(HISTORIA_KONWERSJE_NODES) + JSON.stringify(HISTORIA_KONWERSJE_PARTS);
    expect(text).not.toMatch(/\d+\s*zł/);
  });

  it('kluczowe fakty i niepewności oznaczone wprost', () => {
    const text =
      JSON.stringify(HISTORIA_KONWERSJE_NODES) + JSON.stringify(HISTORIA_KONWERSJE_PARTS) + JSON.stringify(HISTORIA_KONWERSJE_VALUES);
    for (const needle of ['1994','1995','Escalade','Denali','stepper','4000 impulsów','10 000 lb','14-bolt','GT4','G80','Precision 447','NIEPEWNOŚĆ','sidemarker']) {
      expect(text, needle).toContain(needle);
    }
  });

  it('linki wewnętrzne: modele, zamienność, wnętrze, most, RPO, VIN', () => {
    const hrefs = Object.values(HISTORIA_KONWERSJE_NODES).flatMap(n => (n.links ?? []).map(l => l.href));
    for (const href of ['/modele','/poradniki/zamiennosc','/poradniki/wnetrze','/poradniki/tylny-most','/poradniki/swiatla-4hi','/poradniki/hamulce-abs','/poradniki/gdzie-kupic','/diagnoza','/narzedzia/rpo','/vin']) {
      expect(hrefs, href).toContain(href);
    }
  });
});
