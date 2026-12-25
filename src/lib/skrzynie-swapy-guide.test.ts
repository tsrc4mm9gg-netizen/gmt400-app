import { describe, expect, it } from 'vitest';
import { partHref, toolHref, validateGuideTree } from './guide-tree';
import {
  SKRZYNIE_GRAPHICS,
  SKRZYNIE_NODES,
  SKRZYNIE_PARTS,
  SKRZYNIE_START,
  SKRZYNIE_TOOLS,
  SKRZYNIE_VALUES,
} from './skrzynie-swapy-guide';

describe('przewodnik Skrzynie i swapy — drzewko decyzyjne', () => {
  it('drzewko jest kompletne: 29 węzłów, 4 grafiki, osiągalność', () => {
    const errors = validateGuideTree(
      SKRZYNIE_NODES,
      SKRZYNIE_START,
      new Set(SKRZYNIE_PARTS.map(p => p.id)),
      new Set(SKRZYNIE_TOOLS.map(t => t.name)),
      new Set(Object.keys(SKRZYNIE_GRAPHICS)),
    );
    expect(errors).toEqual([]);
    expect(Object.keys(SKRZYNIE_NODES)).toHaveLength(29);
    expect(Object.keys(SKRZYNIE_GRAPHICS)).toHaveLength(4);
  });

  it('linki afiliacyjne: wyszukiwanie Amazon z tagiem, bez niezweryfikowanych ASIN i cen', () => {
    for (const part of SKRZYNIE_PARTS) {
      expect(partHref(part)).toContain('tag=gmt400pl-20');
      expect(part.asin, part.id).toBeUndefined();
      expect(partHref(part)).toContain('amazon.de/s?k=');
    }
    for (const tool of SKRZYNIE_TOOLS) {
      expect(toolHref(tool)).toContain('tag=gmt400pl-20');
    }
    const text = JSON.stringify(SKRZYNIE_NODES) + JSON.stringify(SKRZYNIE_PARTS);
    expect(text).not.toMatch(/\d+\s*zł/);
  });

  it('kluczowe fakty ze źródeł sesji i niepewności są oznaczone wprost', () => {
    const text =
      JSON.stringify(SKRZYNIE_NODES) + JSON.stringify(SKRZYNIE_PARTS) + JSON.stringify(SKRZYNIE_VALUES);
    for (const needle of [
      '700R4',
      'linka TV',
      '1 3/32',
      '33/67',
      'Holley 20-121',
      'Edelbrock 8026',
      '2-1',
      '0–300 psi',
      '4L80-E',
      '2.48',
      '3.06',
      '0.75',
      '32-spline',
      '27-spline',
      'ISS',
      'NV3500',
      'NV4500',
      '5.61',
      '6.34',
      '4.01',
      'GL-4',
      '12346190',
      'MD8',
      'M30',
      'MT1',
      'NIEPEWNOŚĆ',
    ]) {
      expect(text, needle).toContain(needle);
    }
  });

  it('TV to nie kickdown; brak zaleceń jazdy bez linki, GL-5 i spawania nakrętki', () => {
    const text = JSON.stringify(SKRZYNIE_NODES);
    expect(text).toContain('nie kickdown');
    expect(text).toContain('Świadomie nie zalecamy');
    expect(text).not.toContain('można jeździć bez linki TV');
    expect(text).not.toContain('wlej GL-5 do NV4500');
  });

  it('linki wewnętrzne: 4L60-E, napęd, LS, PCM, most, DRAC, zamienność, RPO, diagnoza', () => {
    const hrefs = Object.values(SKRZYNIE_NODES).flatMap(n => (n.links ?? []).map(l => l.href));
    for (const href of [
      '/poradniki/skrzynia-4l60e',
      '/poradniki/naped-4x4',
      '/poradniki/ls-swap',
      '/poradniki/pcm-0411',
      '/poradniki/tylny-most',
      '/poradniki/drac-vssb',
      '/poradniki/zamiennosc',
      '/poradniki/gdzie-kupic',
      '/narzedzia/rpo',
      '/diagnoza',
      '/kody-obd',
    ]) {
      expect(hrefs, href).toContain(href);
    }
  });
});
