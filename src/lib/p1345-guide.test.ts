import { describe, expect, it } from 'vitest';
import { partHref, toolHref, validateGuideTree } from './guide-tree';
import {
  P1345_GRAPHICS,
  P1345_NODES,
  P1345_PARTS,
  P1345_START,
  P1345_TOOLS,
  P1345_VALUES,
} from './p1345-guide';

describe('przewodnik P1345 / CMP retard — drzewko decyzyjne', () => {
  it('drzewko jest kompletne: 29 węzłów, 4 grafiki, osiągalność', () => {
    const errors = validateGuideTree(
      P1345_NODES,
      P1345_START,
      new Set(P1345_PARTS.map(p => p.id)),
      new Set(P1345_TOOLS.map(t => t.name)),
      new Set(Object.keys(P1345_GRAPHICS)),
    );
    expect(errors).toEqual([]);
    expect(Object.keys(P1345_NODES)).toHaveLength(29);
    expect(Object.keys(P1345_GRAPHICS)).toHaveLength(4);
  });

  it('linki afiliacyjne: wyszukiwanie Amazon z tagiem, bez niezweryfikowanych ASIN i cen', () => {
    for (const part of P1345_PARTS) {
      expect(partHref(part)).toContain('tag=gmt400pl-20');
      expect(part.asin, part.id).toBeUndefined();
      expect(partHref(part)).toContain('amazon.de/s?k=');
    }
    for (const tool of P1345_TOOLS) {
      expect(toolHref(tool)).toContain('tag=gmt400pl-20');
    }
    const text = JSON.stringify(P1345_NODES) + JSON.stringify(P1345_PARTS);
    expect(text).not.toMatch(/\d+\s*zł/);
  });

  it('kluczowe fakty z manuala GM 1999 i niepewności są oznaczone wprost', () => {
    const text =
      JSON.stringify(P1345_NODES) + JSON.stringify(P1345_PARTS) + JSON.stringify(P1345_VALUES);
    for (const needle of [
      'P1345',
      'Camshaft Retard Offset',
      '0°',
      '−2°',
      '1000 obr/min',
      '2000 obr/min',
      '25 N·m',
      '2,4 N·m',
      '1,9 N·m',
      '2,2 N·m',
      '42°',
      '1-8-4-3-6-5-7-2',
      '10485432',
      '12596851',
      'D329A',
      'D465',
      '9718Q',
      'crossfire',
      'NIEPEWNOŚĆ',
      '6-1303',
      '6-1427',
    ]) {
      expect(text, needle).toContain(needle);
    }
  });

  it('rozdzielacz nie ustawia zapłonu; brak zaleceń piłowania klamry i kasowania kodu jako naprawy', () => {
    const text = JSON.stringify(P1345_NODES);
    expect(text).toContain('kąta zapłonu nie reguluje się');
    expect(text).toContain('Świadomie nie zalecamy');
    expect(text).not.toContain('spiłuj otwór klamry, żeby');
  });

  it('linki wewnętrzne: karta kodu, zapłon, silniki, gdzie kupić, zamienność, momenty, diagnoza', () => {
    const hrefs = Object.values(P1345_NODES).flatMap(n => (n.links ?? []).map(l => l.href));
    for (const href of [
      '/kody-obd/p1345',
      '/poradniki/zaplon',
      '/silniki/5-7-vortec-l31',
      '/silniki/5-0-vortec-l30',
      '/poradniki/gdzie-kupic',
      '/poradniki/zamiennosc',
      '/poradniki/uszczelki-kolektora',
      '/momenty-dokrecania',
      '/kody-obd',
      '/diagnoza',
      '/narzedzia/rpo',
    ]) {
      expect(hrefs, href).toContain(href);
    }
  });
});
