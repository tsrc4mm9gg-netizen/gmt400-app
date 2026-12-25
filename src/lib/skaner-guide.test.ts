import { describe, expect, it } from 'vitest';
import { partHref, toolHref, validateGuideTree } from './guide-tree';
import { SKANER_GRAPHICS, SKANER_NODES, SKANER_PARTS, SKANER_START, SKANER_TOOLS, SKANER_VALUES } from './skaner-guide';

describe('przewodnik skanera diagnostycznego GMT400 — drzewko decyzyjne', () => {
  it('drzewko jest kompletne: 29 węzłów, 4 grafiki, osiągalność', () => {
    const errors = validateGuideTree(SKANER_NODES, SKANER_START,
      new Set(SKANER_PARTS.map(p => p.id)), new Set(SKANER_TOOLS.map(t => t.name)),
      new Set(Object.keys(SKANER_GRAPHICS)));
    expect(errors).toEqual([]);
    expect(Object.keys(SKANER_NODES)).toHaveLength(29);
    expect(Object.keys(SKANER_GRAPHICS)).toHaveLength(4);
  });
  it('linki afiliacyjne: wyszukiwanie Amazon z tagiem, bez ASIN i cen', () => {
    for (const part of SKANER_PARTS) {
      expect(partHref(part)).toContain('tag=gmt400pl-20');
      expect(part.asin, part.id).toBeUndefined();
      expect(partHref(part)).toContain('amazon.de/s?k=');
    }
    for (const tool of SKANER_TOOLS) expect(toolHref(tool)).toContain('tag=gmt400pl-20');
    const text = JSON.stringify(SKANER_NODES) + JSON.stringify(SKANER_PARTS);
    expect(text).not.toMatch(/\d+\s*zł/);
  });
  it('kluczowe fakty protokołów i funkcji', () => {
    const text = JSON.stringify(SKANER_NODES) + JSON.stringify(SKANER_VALUES);
    for (const needle of ['ALDL','pin 9','J1850 VPW','Class 2','Tech 2','CANDI','cam retard','CASE','P0315','P1345','SW-CAN','NIEPEWNOŚĆ']) {
      expect(text, needle).toContain(needle);
    }
  });
  it('linki wewnętrzne: kody, diagnoza, zakup, hamulce, skrzynia, PCM, tuning', () => {
    const hrefs = Object.values(SKANER_NODES).flatMap(n => (n.links ?? []).map(l => l.href));
    for (const href of ['/kody-obd','/diagnoza','/poradniki/zakup-w-polsce','/poradniki/hamulce-abs','/poradniki/skrzynia-4l60e','/poradniki/pcm-0411','/poradniki/tuning']) {
      expect(hrefs, href).toContain(href);
    }
  });
});
