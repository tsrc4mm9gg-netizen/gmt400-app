import { describe, expect, it } from 'vitest';
import { partHref, toolHref, validateGuideTree } from './guide-tree';
import {
  NP24_GRAPHICS,
  NP24_NODES,
  NP24_PARTS,
  NP24_START,
  NP24_TOOLS,
  NP24_VALUES,
} from './np241-np243-guide';

describe('przewodnik Napęd 4x4 NP241/NP243 — drzewko decyzyjne', () => {
  it('drzewko jest kompletne: 29 węzłów, 4 grafiki, osiągalność', () => {
    const errors = validateGuideTree(
      NP24_NODES,
      NP24_START,
      new Set(NP24_PARTS.map(p => p.id)),
      new Set(NP24_TOOLS.map(t => t.name)),
      new Set(Object.keys(NP24_GRAPHICS)),
    );
    expect(errors).toEqual([]);
    expect(Object.keys(NP24_NODES)).toHaveLength(29);
    expect(Object.keys(NP24_GRAPHICS)).toHaveLength(4);
  });

  it('linki afiliacyjne: wyszukiwanie Amazon z tagiem, bez niezweryfikowanych ASIN i cen', () => {
    for (const part of NP24_PARTS) {
      expect(partHref(part)).toContain('tag=gmt400pl-20');
      expect(part.asin, part.id).toBeUndefined();
      expect(partHref(part)).toContain('amazon.de/s?k=');
    }
    for (const tool of NP24_TOOLS) {
      expect(toolHref(tool)).toContain('tag=gmt400pl-20');
    }
    const text = JSON.stringify(NP24_NODES) + JSON.stringify(NP24_PARTS);
    expect(text).not.toMatch(/\d+\s*zł(?![a-ząćęłńóśźż])/u);
  });

  it('kluczowe fakty i niepewności są oznaczone wprost', () => {
    const text =
      JSON.stringify(NP24_NODES) + JSON.stringify(NP24_PARTS) + JSON.stringify(NP24_VALUES);
    for (const needle of [
      'NP241',
      'NP243',
      'NP2',
      'NP1',
      'NP8',
      '2,72:1',
      'Dexron III',
      '12346143',
      '12378396',
      '76-43-01A',
      '5–30 s',
      '8500 lb',
      'Dorman 600-490',
      '26060073',
      'DTC 2',
      'DTC 1–4',
      '2HI ↔ 4LO',
      'poniżej 3 mph',
      'bez dyferencjału międzyosiowego',
      'NIEPEWNOŚĆ',
      'gmt400.com',
    ]) {
      expect(text, needle).toContain(needle);
    }
  });

  it('płyn 241/243 to Dexron, a AutoTrak tylko jako ostrzeżenie dla 246', () => {
    const fluid = NP24_PARTS.find(p => p.id === 'plyn-dexron3');
    expect(fluid?.number).toContain('Dexron III');
    expect(fluid?.fitment).toContain('nie do 246');
    const text = JSON.stringify(NP24_NODES);
    expect(text).toContain('Nie wlewaj AutoTrak II');
  });

  it('linki wewnętrzne: NVG 246, diagnoza, kody, RPO, skrzynia, zamienność', () => {
    const hrefs = Object.values(NP24_NODES).flatMap(n => (n.links ?? []).map(l => l.href));
    for (const href of [
      '/poradniki/naped-4x4',
      '/diagnoza',
      '/kody-obd',
      '/narzedzia/rpo',
      '/poradniki/skrzynia-4l60e',
      '/poradniki/zamiennosc',
      '/poradniki/gdzie-kupic',
      '/schematy',
      '/pojemnosci',
    ]) {
      expect(hrefs, href).toContain(href);
    }
  });
});
