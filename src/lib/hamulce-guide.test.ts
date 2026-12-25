import { describe, expect, it } from 'vitest';
import { partHref, toolHref, validateGuideTree } from './guide-tree';
import {
  HAMULCE_GRAPHICS,
  HAMULCE_NODES,
  HAMULCE_PARTS,
  HAMULCE_START,
  HAMULCE_TOOLS,
  HAMULCE_VALUES,
} from './hamulce-guide';

describe('przewodnik Hamulce i ABS — drzewko decyzyjne', () => {
  it('drzewko jest kompletne: osiągalność, części, narzędzia, grafiki', () => {
    const errors = validateGuideTree(
      HAMULCE_NODES,
      HAMULCE_START,
      new Set(HAMULCE_PARTS.map(p => p.id)),
      new Set(HAMULCE_TOOLS.map(t => t.name)),
      new Set(Object.keys(HAMULCE_GRAPHICS)),
    );
    expect(errors).toEqual([]);
    expect(Object.keys(HAMULCE_NODES)).toHaveLength(29);
    expect(Object.keys(HAMULCE_GRAPHICS)).toHaveLength(5);
  });

  it('każdy liść rozwiązania ma części albo linki wewnętrzne', () => {
    for (const node of Object.values(HAMULCE_NODES)) {
      if (node.kind !== 'solution') continue;
      expect((node.partIds?.length ?? 0) + (node.links?.length ?? 0), node.id).toBeGreaterThan(0);
    }
  });

  it('linki afiliacyjne: tylko ASIN z rejestru kanonicznego, reszta wyszukiwanie z tagiem', () => {
    for (const part of HAMULCE_PARTS) {
      const href = partHref(part);
      expect(href).toContain('tag=gmt400pl-20');
      if (part.asin) expect(part.asin, part.id).toBe('B001DRGBT8');
      else expect(href).toContain('amazon.de/s?k=');
    }
    for (const tool of HAMULCE_TOOLS) {
      expect(toolHref(tool)).toContain('amazon.de/s?k=');
      expect(toolHref(tool)).toContain('tag=gmt400pl-20');
    }
  });

  it('kluczowe wartości i kody są na miejscu', () => {
    const text =
      JSON.stringify(HAMULCE_NODES) + JSON.stringify(HAMULCE_PARTS) + JSON.stringify(HAMULCE_VALUES);
    for (const needle of [
      '12377967',
      'DOT 3',
      '80 mm',
      '110 mm',
      '455 N',
      '13 N·m',
      '140–170 kPa',
      'ABS bleed',
      'Automated Bleed',
      'C0221',
      'C0265',
      'C0267',
      'C0281',
      '855–1230',
      '3100 kPa',
      '200 kPa',
      '18°',
      'bolec 3 mm',
      'rozbieżność manuala',
      'do zweryfikowania',
    ]) {
      expect(text, needle).toContain(needle);
    }
  });

  it('linki zwrotne: przewodniki, diagnoza, DIY, kody, momenty', () => {
    const hrefs = Object.values(HAMULCE_NODES).flatMap(n => (n.links ?? []).map(l => l.href));
    for (const href of [
      '/poradniki/naped-4x4',
      '/poradniki/skrzynia-4l60e',
      '/poradniki/rozruch-ladowanie',
      '/diagnoza',
      '/usterki',
      '/kody-obd',
      '/diy/odpowietrzanie-hamulcow',
      '/diy/wymiana-klockow-hamulcowych',
      '/diy/wymiana-czujnika-abs',
      '/momenty-dokrecania',
      '/pojemnosci',
      '/narzedzia/rpo',
    ]) {
      expect(hrefs, href).toContain(href);
    }
  });
});
