import { describe, expect, it } from 'vitest';
import { partHref, toolHref, validateGuideTree } from './guide-tree';
import {
  TUNING_GRAPHICS,
  TUNING_NODES,
  TUNING_PARTS,
  TUNING_START,
  TUNING_TOOLS,
  TUNING_VALUES,
} from './tuning-guide';

describe('przewodnik Tuning — drzewko decyzyjne', () => {
  it('drzewko jest kompletne: 29 węzłów, 4 grafiki, osiągalność', () => {
    const errors = validateGuideTree(
      TUNING_NODES,
      TUNING_START,
      new Set(TUNING_PARTS.map(p => p.id)),
      new Set(TUNING_TOOLS.map(t => t.name)),
      new Set(Object.keys(TUNING_GRAPHICS)),
    );
    expect(errors).toEqual([]);
    expect(Object.keys(TUNING_NODES)).toHaveLength(29);
    expect(Object.keys(TUNING_GRAPHICS)).toHaveLength(4);
  });

  it('linki afiliacyjne: wyszukiwanie Amazon z tagiem, bez niezweryfikowanych ASIN i cen', () => {
    for (const part of TUNING_PARTS) {
      expect(partHref(part)).toContain('tag=gmt400pl-20');
      expect(part.asin, part.id).toBeUndefined();
      expect(partHref(part)).toContain('amazon.de/s?k=');
    }
    for (const tool of TUNING_TOOLS) {
      expect(toolHref(tool)).toContain('tag=gmt400pl-20');
    }
    const text = JSON.stringify(TUNING_NODES) + JSON.stringify(TUNING_PARTS);
    expect(text).not.toMatch(/\d+\s*zł/);
  });

  it('kluczowe fakty i niepewności są oznaczone wprost', () => {
    const text =
      JSON.stringify(TUNING_NODES) + JSON.stringify(TUNING_PARTS) + JSON.stringify(TUNING_VALUES);
    for (const needle of [
      '255 hp',
      'L31',
      'L05',
      'L19',
      'L29',
      '12200411',
      'Black Box',
      '0,420',
      'NIEPEWNOŚĆ',
      'chip-box',
      'stożek',
      '+30 KM',
      '60–66 psi',
      '41-932',
      'nie porada prawna',
      '08-501-8',
      '217-3029',
    ]) {
      expect(text, needle).toContain(needle);
    }
  });

  it('linki wewnętrzne: silniki, skrzynie, PCM, zapłon, paliwo, MPFI, EGR, gdzie kupić, kody', () => {
    const hrefs = Object.values(TUNING_NODES).flatMap(n => (n.links ?? []).map(l => l.href));
    for (const href of [
      '/silniki/5-7-vortec-l31',
      '/silniki/5-7-v8-tbi-l05',
      '/silniki/7-4-v8-tbi-l19',
      '/silniki/7-4-vortec-l29',
      '/skrzynie/4l60-e',
      '/skrzynie/4l80-e',
      '/poradniki/pcm-0411',
      '/poradniki/zaplon',
      '/poradniki/paliwo-csfi',
      '/poradniki/konwersja-mpfi',
      '/poradniki/egr',
      '/poradniki/gdzie-kupic',
      '/kody-obd',
    ]) {
      expect(hrefs, href).toContain(href);
    }
  });
});
