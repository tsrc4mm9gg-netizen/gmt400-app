import { describe, expect, it } from 'vitest';
import { partHref, toolHref, validateGuideTree } from './guide-tree';
import {
  SZYBY_GRAPHICS,
  SZYBY_NODES,
  SZYBY_PARTS,
  SZYBY_START,
  SZYBY_TOOLS,
  SZYBY_VALUES,
} from './szyby-zamki-guide';

describe('przewodnik Szyby elektryczne i zamki — drzewko decyzyjne', () => {
  it('drzewko jest kompletne: osiągalność, części, narzędzia, grafiki', () => {
    const errors = validateGuideTree(
      SZYBY_NODES,
      SZYBY_START,
      new Set(SZYBY_PARTS.map(p => p.id)),
      new Set(SZYBY_TOOLS.map(t => t.name)),
      new Set(Object.keys(SZYBY_GRAPHICS)),
    );
    expect(errors).toEqual([]);
    expect(Object.keys(SZYBY_NODES)).toHaveLength(29);
    expect(Object.keys(SZYBY_GRAPHICS)).toHaveLength(4);
    expect(SZYBY_PARTS).toHaveLength(12);
    expect(SZYBY_TOOLS).toHaveLength(8);
  });

  it('każdy liść rozwiązania ma części albo linki wewnętrzne', () => {
    for (const node of Object.values(SZYBY_NODES)) {
      if (node.kind !== 'solution') continue;
      expect((node.partIds?.length ?? 0) + (node.links?.length ?? 0), node.id).toBeGreaterThan(0);
    }
  });

  it('linki afiliacyjne: wyszukiwanie Amazon z tagiem, bez niezweryfikowanych ASIN', () => {
    for (const part of SZYBY_PARTS) {
      const href = partHref(part);
      expect(href).toContain('tag=gmt400pl-20');
      expect(part.asin, part.id).toBeUndefined();
      expect(href).toContain('amazon.de/s?k=');
    }
    for (const tool of SZYBY_TOOLS) {
      expect(toolHref(tool)).toContain('amazon.de/s?k=');
      expect(toolHref(tool)).toContain('tag=gmt400pl-20');
    }
  });

  it('kluczowe fakty, wartości i niepewności są na miejscu', () => {
    const text =
      JSON.stringify(SZYBY_NODES) + JSON.stringify(SZYBY_PARTS) + JSON.stringify(SZYBY_VALUES);
    for (const needle of [
      '741-655',
      '741-644',
      'GMT800',
      '742-142',
      '746-014',
      'NIEPEWNE',
      '30 A',
      'CKT 343',
      'CKT 1307',
      'CKT 150',
      'CKT 295',
      'CKT 294',
      'lockout',
      'przelot',
      'pod obciążeniem',
      '9 N·m',
      'express down',
    ]) {
      expect(text, needle).toContain(needle);
    }
  });

  it('linki wewnętrzne: drzwi, elektryka-masy, passlock, diagnoza, schematy', () => {
    const hrefs = Object.values(SZYBY_NODES).flatMap(n => (n.links ?? []).map(l => l.href));
    for (const href of [
      '/poradniki/drzwi',
      '/poradniki/elektryka-masy',
      '/poradniki/passlock-rke-bcm',
      '/poradniki/wnetrze',
      '/poradniki/zamiennosc',
      '/poradniki/gdzie-kupic',
      '/diagnoza',
      '/schematy',
      '/katalog-czesci',
      '/momenty-dokrecania',
    ]) {
      expect(hrefs, href).toContain(href);
    }
  });
});
