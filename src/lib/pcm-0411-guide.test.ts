import { describe, expect, it } from 'vitest';
import { partHref, toolHref, validateGuideTree } from './guide-tree';
import {
  PCM_FORUM_URL,
  PCM_GRAPHICS,
  PCM_NODES,
  PCM_PARTS,
  PCM_START,
  PCM_TOOLS,
  PCM_VALUES,
} from './pcm-0411-guide';

describe('przewodnik Swap PCM 0411 — drzewko decyzyjne', () => {
  it('drzewko kompletne: 29 węzłów, 4 grafiki, osiągalność', () => {
    const errors = validateGuideTree(
      PCM_NODES,
      PCM_START,
      new Set(PCM_PARTS.map(p => p.id)),
      new Set(PCM_TOOLS.map(t => t.name)),
      new Set(Object.keys(PCM_GRAPHICS)),
    );
    expect(errors).toEqual([]);
    expect(Object.keys(PCM_NODES)).toHaveLength(29);
    expect(Object.keys(PCM_GRAPHICS)).toHaveLength(4);
  });

  it('fakty manualowe ze stronami, pinout 0411 jawnie niezweryfikowany', () => {
    const text = JSON.stringify(PCM_NODES) + JSON.stringify(PCM_VALUES);
    for (const needle of [
      '12200411', 'Black Box', '6-916', '6-919', '6-1394', '6-1398', '6E-487',
      '12129025', '12129225', 'P1336', 'Passlock', 'CKP',
      'NIEZWERYFIKOWANE', 'nie przepinaj', 'nie porada prawna',
    ]) {
      expect(text, needle).toContain(needle);
    }
    expect(PCM_FORUM_URL).toContain('gmt400.com/threads/12200411');
    // Żadna część nie udaje zweryfikowanego ASIN
    for (const part of PCM_PARTS) expect(part.asin).toBeUndefined();
  });

  it('afiliacja Amazon z tagiem, wyszukiwanie po numerze, bez cen', () => {
    expect(PCM_PARTS).toHaveLength(6);
    for (const part of PCM_PARTS) {
      expect(partHref(part)).toContain('amazon.de/s?k=');
      expect(partHref(part)).toContain('tag=gmt400pl-20');
    }
    for (const tool of PCM_TOOLS) expect(toolHref(tool)).toContain('tag=gmt400pl-20');
  });

  it('linki wewnętrzne: przewodniki, silniki, skrzynie, kody, RPO/VIN', () => {
    const hrefs = Object.values(PCM_NODES).flatMap(n => (n.links ?? []).map(l => l.href));
    for (const href of [
      '/poradniki/zaplon', '/poradniki/paliwo-csfi', '/poradniki/konwersja-mpfi',
      '/poradniki/skrzynia-4l60e', '/poradniki/naped-4x4', '/poradniki/zamiennosc',
      '/poradniki/gdzie-kupic', '/diagnoza', '/kody-obd', '/kody-obd/p1336',
      '/narzedzia/rpo', '/vin', '/silniki/5-7-vortec-l31', '/skrzynie/4l60-e',
      '/skrzynie/4l80-e',
    ]) {
      expect(hrefs, href).toContain(href);
    }
  });
});
