import { describe, expect, it } from 'vitest';
import { validateGuideTree } from './guide-tree';
import { SKRZYNIA_4L80E_GRAPHICS, SKRZYNIA_4L80E_NODES, SKRZYNIA_4L80E_PARTS, SKRZYNIA_4L80E_START, SKRZYNIA_4L80E_TOOLS } from './skrzynia-4l80e-guide';
import { GENERACJE_GRAPHICS, GENERACJE_NODES, GENERACJE_PARTS, GENERACJE_START, GENERACJE_TOOLS } from './generacje-elektryki-guide';

describe('przewodniki PR13 — drzewka kompletne', () => {
  it('4L80-E: osiągalność, części, narzędzia, grafiki', () => {
    expect(validateGuideTree(SKRZYNIA_4L80E_NODES, SKRZYNIA_4L80E_START, new Set(SKRZYNIA_4L80E_PARTS.map(p => p.id)), new Set(SKRZYNIA_4L80E_TOOLS.map(t => t.name)), new Set(Object.keys(SKRZYNIA_4L80E_GRAPHICS)))).toEqual([]);
    const text = JSON.stringify(SKRZYNIA_4L80E_NODES);
    for (const needle of ['MT1', 'DEXRON-III', '7,3 l', 'tylko 2. bieg', 'P0748', '17 śrub']) expect(text).toContain(needle);
  });
  it('generacje elektryki: osiągalność i kluczowe granice', () => {
    expect(validateGuideTree(GENERACJE_NODES, GENERACJE_START, new Set(GENERACJE_PARTS.map(p => p.id)), new Set(GENERACJE_TOOLS.map(t => t.name)), new Set(Object.keys(GENERACJE_GRAPHICS)))).toEqual([]);
    const text = JSON.stringify(GENERACJE_NODES);
    for (const needle of ['pinie 9', 'J1850 VPW', '1995', 'Passlock']) expect(text).toContain(needle);
  });
});
