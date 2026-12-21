import { describe, expect, it } from 'vitest';
import { partHref, toolHref, validateGuideTree } from './guide-tree';
import {
  WNETRZE_GRAPHICS,
  WNETRZE_NODES,
  WNETRZE_PARTS,
  WNETRZE_START,
  WNETRZE_TOOLS,
  WNETRZE_VALUES,
} from './wnetrze-guide';

describe('przewodnik Wnętrze — drzewko decyzyjne', () => {
  it('drzewko jest kompletne: osiągalność, części, narzędzia, grafiki', () => {
    const errors = validateGuideTree(
      WNETRZE_NODES,
      WNETRZE_START,
      new Set(WNETRZE_PARTS.map(p => p.id)),
      new Set(WNETRZE_TOOLS.map(t => t.name)),
      new Set(Object.keys(WNETRZE_GRAPHICS)),
    );
    expect(errors).toEqual([]);
    expect(Object.keys(WNETRZE_NODES)).toHaveLength(29);
    expect(Object.keys(WNETRZE_GRAPHICS)).toHaveLength(4);
  });

  it('każdy liść rozwiązania ma części albo linki wewnętrzne', () => {
    for (const node of Object.values(WNETRZE_NODES)) {
      if (node.kind !== 'solution') continue;
      expect((node.partIds?.length ?? 0) + (node.links?.length ?? 0), node.id).toBeGreaterThan(0);
    }
  });

  it('linki afiliacyjne: wyszukiwanie Amazon z tagiem, bez niezweryfikowanych ASIN', () => {
    for (const part of WNETRZE_PARTS) {
      const href = partHref(part);
      expect(href).toContain('tag=gmt400pl-20');
      expect(part.asin, part.id).toBeUndefined();
      expect(href).toContain('amazon.de/s?k=');
    }
    for (const tool of WNETRZE_TOOLS) {
      expect(toolHref(tool)).toContain('amazon.de/s?k=');
      expect(toolHref(tool)).toContain('tag=gmt400pl-20');
    }
  });

  it('kluczowe fakty, generacje i niepewności są na miejscu', () => {
    const text =
      JSON.stringify(WNETRZE_NODES) + JSON.stringify(WNETRZE_PARTS) + JSON.stringify(WNETRZE_VALUES);
    for (const needle of [
      '39-2442',
      '39-2443',
      '88–94',
      '95–96',
      '97–99',
      '52I',
      'NIEPEWNE',
      'SPID',
      'SIR',
      '10 minut',
      '7 razy',
      '55 N·m',
      '20 N·m',
      '2 N·m',
      'DashSkin',
      'Coverlay',
      'Coverking',
      'GM 1050214',
      'GM 1050429',
      'J 38778',
    ]) {
      expect(text, needle).toContain(needle);
    }
  });

  it('linki zwrotne: RPO, modele, kody SIR, rozruch, diagnoza, zamienność', () => {
    const hrefs = Object.values(WNETRZE_NODES).flatMap(n => (n.links ?? []).map(l => l.href));
    for (const href of [
      '/narzedzia/rpo',
      '/modele',
      '/kody-obd',
      '/poradniki/rozruch-ladowanie',
      '/diagnoza',
      '/narzedzia/czy-ta-czesc-pasuje',
      '/usterki',
      '/momenty-dokrecania',
    ]) {
      expect(hrefs, href).toContain(href);
    }
  });
});
