import { describe, expect, it } from 'vitest';
import { partHref, toolHref, validateGuideTree } from './guide-tree';
import {
  KIEROWNICA_GRAPHICS,
  KIEROWNICA_NODES,
  KIEROWNICA_PARTS,
  KIEROWNICA_START,
  KIEROWNICA_TOOLS,
  KIEROWNICA_VALUES,
} from './kierownica-guide';

describe('przewodnik Kierownica i zawieszenie — drzewko decyzyjne', () => {
  it('drzewko jest kompletne: 29 węzłów, osiągalność, części, narzędzia, grafiki', () => {
    const errors = validateGuideTree(
      KIEROWNICA_NODES,
      KIEROWNICA_START,
      new Set(KIEROWNICA_PARTS.map(p => p.id)),
      new Set(KIEROWNICA_TOOLS.map(t => t.name)),
      new Set(Object.keys(KIEROWNICA_GRAPHICS)),
    );
    expect(errors).toEqual([]);
    expect(Object.keys(KIEROWNICA_NODES)).toHaveLength(29);
    expect(Object.keys(KIEROWNICA_GRAPHICS)).toHaveLength(4);
  });

  it('każdy liść rozwiązania ma części albo linki wewnętrzne', () => {
    for (const node of Object.values(KIEROWNICA_NODES)) {
      if (node.kind !== 'solution') continue;
      expect((node.partIds?.length ?? 0) + (node.links?.length ?? 0), node.id).toBeGreaterThan(0);
    }
  });

  it('linki afiliacyjne: tylko ASIN z rejestru kanonicznego, reszta wyszukiwanie z tagiem', () => {
    for (const part of KIEROWNICA_PARTS) {
      const href = partHref(part);
      expect(href).toContain('tag=gmt400pl-20');
      if (part.asin) expect(part.asin, part.id).toBe('B0BKLRWNKG');
      else expect(href).toContain('amazon.de/s?k=');
    }
    for (const tool of KIEROWNICA_TOOLS) {
      expect(toolHref(tool)).toContain('amazon.de/s?k=');
      expect(toolHref(tool)).toContain('tag=gmt400pl-20');
    }
  });

  it('limity, momenty i numery ze źródeł są na miejscu', () => {
    const text =
      JSON.stringify(KIEROWNICA_NODES) + JSON.stringify(KIEROWNICA_PARTS) + JSON.stringify(KIEROWNICA_VALUES);
    for (const needle of [
      'dry park',
      'max 2 mm',
      '3,18 mm',
      '250 N·m',
      '62 N·m',
      '99 N·m',
      '100 N·m',
      '128 N·m',
      '190 N·m',
      '165 N·m',
      'TXK6292',
      'TXMS50574',
      'TXK6477',
      'TXK6291',
      'TXMS50570',
      'K201426',
      'RS77401',
      '33-174525',
      'rag joint',
      'Jeep',
      'geometria',
      '2-69',
      '3-36',
      '3-19',
    ]) {
      expect(text, needle).toContain(needle);
    }
  });

  it('linki wewnętrzne: diagnoza, hamulce, napęd, zamienność, momenty, VIN/RPO', () => {
    const hrefs = Object.values(KIEROWNICA_NODES).flatMap(n => (n.links ?? []).map(l => l.href));
    for (const href of [
      '/diagnoza',
      '/poradniki/hamulce-abs',
      '/poradniki/naped-4x4',
      '/poradniki/zamiennosc',
      '/poradniki/gdzie-kupic',
      '/poradniki/wnetrze',
      '/momenty-dokrecania',
      '/pojemnosci',
      '/vin',
      '/narzedzia/rpo',
      '/modele',
      '/silniki',
      '/skrzynie',
      '/kody-obd',
      '/schematy',
    ]) {
      expect(hrefs, href).toContain(href);
    }
  });
});
