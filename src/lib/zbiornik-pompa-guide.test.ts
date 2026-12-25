import { describe, expect, it } from 'vitest';
import { partHref, toolHref, validateGuideTree } from './guide-tree';
import {
  ZBIORNIK_POMPA_GRAPHICS,
  ZBIORNIK_POMPA_NODES,
  ZBIORNIK_POMPA_PARTS,
  ZBIORNIK_POMPA_START,
  ZBIORNIK_POMPA_TOOLS,
  ZBIORNIK_POMPA_VALUES,
} from './zbiornik-pompa-guide';

describe('przewodnik Zbiornik i pompa paliwa — drzewko decyzyjne', () => {
  it('drzewko jest kompletne: 29 węzłów, 4 grafiki, osiągalność', () => {
    const errors = validateGuideTree(
      ZBIORNIK_POMPA_NODES,
      ZBIORNIK_POMPA_START,
      new Set(ZBIORNIK_POMPA_PARTS.map(p => p.id)),
      new Set(ZBIORNIK_POMPA_TOOLS.map(t => t.name)),
      new Set(Object.keys(ZBIORNIK_POMPA_GRAPHICS)),
    );
    expect(errors).toEqual([]);
    expect(Object.keys(ZBIORNIK_POMPA_NODES)).toHaveLength(29);
    expect(Object.keys(ZBIORNIK_POMPA_GRAPHICS)).toHaveLength(4);
    for (const graphic of Object.values(ZBIORNIK_POMPA_GRAPHICS)) {
      expect(graphic.legend.length).toBeGreaterThanOrEqual(4);
      expect(graphic.src).toMatch(/^\/zbiornik-pompa-illustrations\/.+\.svg$/);
    }
  });

  it('linki afiliacyjne: wyszukiwanie Amazon z tagiem, bez ASIN i cen', () => {
    for (const part of ZBIORNIK_POMPA_PARTS) {
      expect(partHref(part)).toContain('tag=gmt400pl-20');
      expect(part.asin, part.id).toBeUndefined();
      expect(partHref(part)).toContain('amazon.de/s?k=');
    }
    for (const tool of ZBIORNIK_POMPA_TOOLS) {
      expect(toolHref(tool)).toContain('tag=gmt400pl-20');
    }
    const text = JSON.stringify(ZBIORNIK_POMPA_NODES) + JSON.stringify(ZBIORNIK_POMPA_PARTS);
    expect(text).not.toMatch(/\d+\s*zł/);
  });

  it('kluczowe fakty, bezpieczeństwo i niepewności oznaczone wprost', () => {
    const text =
      JSON.stringify(ZBIORNIK_POMPA_NODES) + JSON.stringify(ZBIORNIK_POMPA_PARTS) + JSON.stringify(ZBIORNIK_POMPA_VALUES);
    for (const needle of [
      'P0461', 'P0462', 'P0463', '13 N·m', '166,6 l', '98 l', 'ok. 5 V', '30–260 Ω',
      'gaśnica', 'klasy B', 'Odłącz', 'iskier', 'ciśnienie', 'NIEPEWNOŚĆ',
      'sitko', 'pasy', 'szyjka wlewu', 'dual tank', 'gmt400.com',
    ]) {
      expect(text, needle).toContain(needle);
    }
  });

  it('linki wewnętrzne: CSFI, TBI, EVAP, kody, DIY, diagnoza', () => {
    const hrefs = Object.values(ZBIORNIK_POMPA_NODES).flatMap(n => (n.links ?? []).map(l => l.href));
    for (const href of [
      '/poradniki/paliwo-csfi', '/poradniki/tbi', '/poradniki/evap-wydech',
      '/kody-obd/p0461', '/kody-obd/p0462', '/kody-obd/p0463',
      '/diy/wymiana-pompy-paliwa', '/poradniki/gdzie-kupic', '/diagnoza', '/narzedzia/rpo',
    ]) {
      expect(hrefs, href).toContain(href);
    }
  });
});
