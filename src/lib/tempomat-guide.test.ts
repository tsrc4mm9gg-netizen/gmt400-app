import { describe, expect, it } from 'vitest';
import { partHref, toolHref, validateGuideTree } from './guide-tree';
import {
  TEMPOMAT_GRAPHICS,
  TEMPOMAT_NODES,
  TEMPOMAT_PARTS,
  TEMPOMAT_START,
  TEMPOMAT_TOOLS,
  TEMPOMAT_VALUES,
} from './tempomat-guide';

describe('przewodnik Tempomat — drzewko decyzyjne', () => {
  it('drzewko jest kompletne: 29 węzłów, 4 grafiki, osiągalność', () => {
    const errors = validateGuideTree(
      TEMPOMAT_NODES,
      TEMPOMAT_START,
      new Set(TEMPOMAT_PARTS.map(p => p.id)),
      new Set(TEMPOMAT_TOOLS.map(t => t.name)),
      new Set(Object.keys(TEMPOMAT_GRAPHICS)),
    );
    expect(errors).toEqual([]);
    expect(Object.keys(TEMPOMAT_NODES)).toHaveLength(29);
    expect(Object.keys(TEMPOMAT_GRAPHICS)).toHaveLength(4);
  });

  it('linki afiliacyjne: wyszukiwanie Amazon z tagiem, bez niezweryfikowanych ASIN i cen', () => {
    for (const part of TEMPOMAT_PARTS) {
      expect(partHref(part)).toContain('tag=gmt400pl-20');
      expect(part.asin, part.id).toBeUndefined();
      expect(partHref(part)).toContain('amazon.de/s?k=');
    }
    for (const tool of TEMPOMAT_TOOLS) {
      expect(toolHref(tool)).toContain('tag=gmt400pl-20');
    }
    const text = JSON.stringify(TEMPOMAT_NODES) + JSON.stringify(TEMPOMAT_PARTS);
    expect(text).not.toMatch(/\d+\s*zł/);
  });

  it('kluczowe fakty z manuali i niepewności są oznaczone wprost', () => {
    const text =
      JSON.stringify(TEMPOMAT_NODES) + JSON.stringify(TEMPOMAT_PARTS) + JSON.stringify(TEMPOMAT_VALUES);
    for (const needle of [
      'K34',
      '40 km/h',
      '4000 PPM',
      '0,0–1,0 mm',
      '5 N·m',
      'P0567',
      'P0568',
      'P0571',
      '25074400',
      '14094368',
      '12065425',
      'NIEPEWNOŚĆ',
      'stepper',
    ]) {
      expect(text, needle).toContain(needle);
    }
  });

  it('linki wewnętrzne: elektryka, diesel, DRAC, historia, kody, diagnoza, RPO', () => {
    const hrefs = Object.values(TEMPOMAT_NODES).flatMap(n => (n.links ?? []).map(l => l.href));
    for (const href of [
      '/poradniki/elektryka-masy',
      '/poradniki/diesel-65',
      '/poradniki/drac-vssb',
      '/poradniki/historia-wersje-konwersje',
      '/poradniki/wycieraczki',
      '/schematy/bezpieczniki',
      '/kody-obd',
      '/diagnoza',
      '/narzedzia/rpo',
      '/silniki/5-7-vortec-l31',
    ]) {
      expect(hrefs, href).toContain(href);
    }
    const codes = Object.values(TEMPOMAT_NODES).flatMap(n => n.codes ?? []);
    expect(codes).toContain('P0571');
  });
});
