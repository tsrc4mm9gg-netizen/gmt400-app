import { describe, expect, it } from 'vitest';
import { partHref, toolHref, validateGuideTree } from './guide-tree';
import { ZAKUP_GRAPHICS, ZAKUP_NODES, ZAKUP_PARTS, ZAKUP_START, ZAKUP_TOOLS, ZAKUP_VALUES } from './zakup-guide';

describe('przewodnik zakupu GMT400 w Polsce — drzewko decyzyjne', () => {
  it('drzewko jest kompletne: 29 węzłów, 4 grafiki, osiągalność', () => {
    const errors = validateGuideTree(ZAKUP_NODES, ZAKUP_START,
      new Set(ZAKUP_PARTS.map(p => p.id)), new Set(ZAKUP_TOOLS.map(t => t.name)),
      new Set(Object.keys(ZAKUP_GRAPHICS)));
    expect(errors).toEqual([]);
    expect(Object.keys(ZAKUP_NODES)).toHaveLength(29);
    expect(Object.keys(ZAKUP_GRAPHICS)).toHaveLength(4);
  });
  it('linki afiliacyjne: wyszukiwanie Amazon z tagiem, bez ASIN', () => {
    for (const part of ZAKUP_PARTS) {
      expect(partHref(part)).toContain('tag=gmt400pl-20');
      expect(part.asin, part.id).toBeUndefined();
      expect(partHref(part)).toContain('amazon.de/s?k=');
    }
    for (const tool of ZAKUP_TOOLS) expect(toolHref(tool)).toContain('tag=gmt400pl-20');
  });
  it('formalności ogólnie ze źródłami i zastrzeżeniem', () => {
    const text = JSON.stringify(ZAKUP_NODES) + JSON.stringify(ZAKUP_VALUES);
    for (const needle of ['PCC-3','14 dni','30 dni','500 zł','18,6%','AKC-US','Historia Pojazdu','nie porada prawna','NIEPEWNOŚĆ','CEPiK']) {
      expect(text, needle).toContain(needle);
    }
  });
  it('linki wewnętrzne: kupujący, skaner, VIN, RPO, korozja, hamulce, skrzynia, gdzie kupić', () => {
    const hrefs = Object.values(ZAKUP_NODES).flatMap(n => (n.links ?? []).map(l => l.href));
    for (const href of ['/poradnik-kupujacego','/poradniki/skaner-diagnostyczny','/vin','/narzedzia/rpo','/poradniki/korozja-progow','/poradniki/hamulce-abs','/poradniki/skrzynia-4l60e','/poradniki/gdzie-kupic','/poradniki/swiatla-4hi']) {
      expect(hrefs, href).toContain(href);
    }
  });
});
