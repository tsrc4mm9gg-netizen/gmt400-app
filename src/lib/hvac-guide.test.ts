import { describe, expect, it } from 'vitest';
import { partHref, toolHref, validateGuideTree } from './guide-tree';
import {
  HVAC_GRAPHICS,
  HVAC_NODES,
  HVAC_PARTS,
  HVAC_START,
  HVAC_TOOLS,
  HVAC_VALUES,
} from './hvac-guide';

describe('przewodnik HVAC — drzewko decyzyjne', () => {
  it('drzewko jest kompletne: osiągalność, części, narzędzia, grafiki', () => {
    const errors = validateGuideTree(
      HVAC_NODES,
      HVAC_START,
      new Set(HVAC_PARTS.map(p => p.id)),
      new Set(HVAC_TOOLS.map(t => t.name)),
      new Set(Object.keys(HVAC_GRAPHICS)),
    );
    expect(errors).toEqual([]);
    expect(Object.keys(HVAC_NODES)).toHaveLength(29);
    expect(Object.keys(HVAC_GRAPHICS)).toHaveLength(4);
    expect(HVAC_PARTS).toHaveLength(12);
    expect(HVAC_TOOLS).toHaveLength(8);
  });

  it('każdy liść rozwiązania ma części albo linki wewnętrzne', () => {
    for (const node of Object.values(HVAC_NODES)) {
      if (node.kind !== 'solution') continue;
      expect((node.partIds?.length ?? 0) + (node.links?.length ?? 0), node.id).toBeGreaterThan(0);
    }
  });

  it('linki afiliacyjne: tylko ASIN z rejestru kanonicznego, reszta wyszukiwanie z tagiem', () => {
    for (const part of HVAC_PARTS) {
      const href = partHref(part);
      expect(href).toContain('tag=gmt400pl-20');
      if (part.asin) expect(part.asin, part.id).toBe('B001C6OYF8');
      else expect(href).toContain('amazon.de/s?k=');
    }
    for (const tool of HVAC_TOOLS) {
      expect(toolHref(tool)).toContain('amazon.de/s?k=');
      expect(toolHref(tool)).toContain('tag=gmt400pl-20');
    }
  });

  it('kluczowe fakty, wartości i niepewności są na miejscu', () => {
    const text =
      JSON.stringify(HVAC_NODES) + JSON.stringify(HVAC_PARTS) + JSON.stringify(HVAC_VALUES);
    for (const needle of [
      '604-107',
      '15-60059',
      '15-6794',
      '973-402',
      'recyrkulacji',
      'NIEPEWNE',
      '175 kPa',
      '315 kPa',
      '0,91 kg',
      '1,81 kg',
      '240 ml',
      '54 °C',
      '90 °C',
      'C69',
      'R-134a',
      'R-12',
      'samopozycjonować',
      'tylko serwis',
    ]) {
      expect(text, needle).toContain(needle);
    }
  });

  it('linki zwrotne: chłodzenie, wnętrze, DIY dmuchawy, zamienność, diagnoza', () => {
    const hrefs = Object.values(HVAC_NODES).flatMap(n => (n.links ?? []).map(l => l.href));
    for (const href of [
      '/poradniki/chlodzenie',
      '/poradniki/wnetrze',
      '/diy/wymiana-silnika-dmuchawy',
      '/poradniki/zamiennosc',
      '/poradniki/gdzie-kupic',
      '/diagnoza',
      '/usterki',
      '/momenty-dokrecania',
      '/pojemnosci',
    ]) {
      expect(hrefs, href).toContain(href);
    }
  });
});
