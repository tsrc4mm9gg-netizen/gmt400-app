import { describe, expect, it } from 'vitest';
import { partHref, toolHref, validateGuideTree } from './guide-tree';
import {
  LS_GRAPHICS,
  LS_NODES,
  LS_PARTS,
  LS_START,
  LS_TOOLS,
  LS_VALUES,
} from './ls-swap-guide';

describe('przewodnik LS swap — drzewko decyzyjne', () => {
  it('drzewko jest kompletne: 29 węzłów, 4 grafiki, osiągalność', () => {
    const errors = validateGuideTree(
      LS_NODES,
      LS_START,
      new Set(LS_PARTS.map(p => p.id)),
      new Set(LS_TOOLS.map(t => t.name)),
      new Set(Object.keys(LS_GRAPHICS)),
    );
    expect(errors).toEqual([]);
    expect(Object.keys(LS_NODES)).toHaveLength(29);
    expect(Object.keys(LS_GRAPHICS)).toHaveLength(4);
  });

  it('każdy liść rozwiązania ma części albo linki wewnętrzne', () => {
    for (const node of Object.values(LS_NODES)) {
      if (node.kind !== 'solution') continue;
      expect((node.partIds?.length ?? 0) + (node.links?.length ?? 0), node.id).toBeGreaterThan(0);
    }
  });

  it('linki afiliacyjne: wyszukiwanie Amazon z tagiem, bez niezweryfikowanych ASIN', () => {
    for (const part of LS_PARTS) {
      const href = partHref(part);
      expect(href).toContain('tag=gmt400pl-20');
      expect(part.asin, part.id).toBeUndefined();
      expect(href).toContain('amazon.de/s?k=');
    }
    for (const tool of LS_TOOLS) {
      expect(toolHref(tool)).toContain('amazon.de/s?k=');
      expect(toolHref(tool)).toContain('tag=gmt400pl-20');
    }
  });

  it('kluczowe fakty, koszty i niepewności są na miejscu', () => {
    const text =
      JSON.stringify(LS_NODES) + JSON.stringify(LS_PARTS) + JSON.stringify(LS_VALUES);
    for (const needle of [
      '4.8', '5.3', '6.0', '24x', '58x', '58 psi', '60–66 psi',
      'DD-2550C', 'DD-2575-4', 'Holley 302-1', '19212593', 'EP381',
      '12563532', 'ATP Z-270', 'steam port', 'DRAC',
      '5 000–15 000 USD', '4,1542', '20 800–62 300 zł',
      'art. 81 ust. 11 pkt 3', '30 dni', 'nie porada prawna',
      'pinoutów wiązki nie publikujemy', 'niezweryfikowane',
    ]) {
      expect(text, needle).toContain(needle);
    }
  });

  it('linki wewnętrzne: silniki, skrzynie, kody, PCM 0411, paliwo, chłodzenie, gdzie kupić', () => {
    const hrefs = Object.values(LS_NODES).flatMap(n => (n.links ?? []).map(l => l.href));
    for (const href of [
      '/silniki',
      '/skrzynie',
      '/kody-obd',
      '/poradniki/pcm-0411',
      '/poradniki/paliwo-csfi',
      '/poradniki/chlodzenie',
      '/poradniki/gdzie-kupic',
      '/poradniki/skrzynia-4l60e',
      '/poradniki/drac-vssb',
      '/diagnoza',
    ]) {
      expect(hrefs, href).toContain(href);
    }
  });
});
