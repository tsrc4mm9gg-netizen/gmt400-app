import { describe, expect, it } from 'vitest';
import { partHref, toolHref, validateGuideTree } from './guide-tree';
import {
  EVAP_WYDECH_GRAPHICS,
  EVAP_WYDECH_NODES,
  EVAP_WYDECH_PARTS,
  EVAP_WYDECH_START,
  EVAP_WYDECH_TOOLS,
  EVAP_WYDECH_VALUES,
} from './evap-wydech-guide';

describe('przewodnik EVAP/wydech — drzewko decyzyjne', () => {
  it('drzewko jest kompletne: 29 węzłów, 4 grafiki, osiągalność', () => {
    const errors = validateGuideTree(
      EVAP_WYDECH_NODES,
      EVAP_WYDECH_START,
      new Set(EVAP_WYDECH_PARTS.map(p => p.id)),
      new Set(EVAP_WYDECH_TOOLS.map(t => t.name)),
      new Set(Object.keys(EVAP_WYDECH_GRAPHICS)),
    );
    expect(errors).toEqual([]);
    expect(Object.keys(EVAP_WYDECH_NODES)).toHaveLength(29);
    expect(Object.keys(EVAP_WYDECH_GRAPHICS)).toHaveLength(4);
  });

  it('linki afiliacyjne: wyszukiwanie Amazon z tagiem, bez ASIN i cen', () => {
    for (const part of EVAP_WYDECH_PARTS) {
      expect(partHref(part)).toContain('tag=gmt400pl-20');
      expect(part.asin, part.id).toBeUndefined();
      expect(partHref(part)).toContain('amazon.de/s?k=');
    }
    for (const tool of EVAP_WYDECH_TOOLS) {
      expect(toolHref(tool)).toContain('tag=gmt400pl-20');
    }
    const text = JSON.stringify(EVAP_WYDECH_NODES) + JSON.stringify(EVAP_WYDECH_PARTS);
    expect(text).not.toMatch(/\d+\s*zł/);
  });

  it('kluczowe fakty i niepewności oznaczone wprost', () => {
    const text =
      JSON.stringify(EVAP_WYDECH_NODES) + JSON.stringify(EVAP_WYDECH_PARTS) + JSON.stringify(EVAP_WYDECH_VALUES);
    for (const needle of ['P0440','P0442','P0446','P1441','P0420','purge','vent','FTP','in H2O','Bank 1','Sensor 2','urwana','NIEPEWNOŚĆ','AFS105']) {
      expect(text, needle).toContain(needle);
    }
  });

  it('linki wewnętrzne: kody, EGR, paliwo, zapłon, diagnoza', () => {
    const hrefs = Object.values(EVAP_WYDECH_NODES).flatMap(n => (n.links ?? []).map(l => l.href));
    for (const href of ['/kody-obd/p0440','/kody-obd/p0420','/poradniki/egr','/poradniki/paliwo-csfi','/poradniki/zaplon','/poradniki/uszczelki-kolektora','/poradniki/gdzie-kupic','/diagnoza','/narzedzia/rpo']) {
      expect(hrefs, href).toContain(href);
    }
  });
});
