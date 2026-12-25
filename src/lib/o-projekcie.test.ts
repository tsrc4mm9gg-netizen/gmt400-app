import { describe, expect, it } from 'vitest';
import {
  AFFILIATE_DISCLOSURE,
  AFFILIATE_TAG,
  CHECKLIST_SHORTCUT,
  COFFEE,
  PROJECT_TILES,
} from './o-projekcie';

describe('strona /o-projekcie — wsparcie i afiliacja', () => {
  it('kawa aktywna: potwierdzone konto właściciela, wsparcie dobrowolne', () => {
    expect(COFFEE.href).toBe('https://www.buymeacoffee.com/gmt400');
    expect(COFFEE.badge).toBe('Dobrowolnie');
    expect(COFFEE.text).toContain('dobrowolnie');
    expect(COFFEE.text).toContain('darmowe');
  });

  it('afiliacja jawna: tag, prowizja i „nie płacisz więcej” wprost', () => {
    const text = AFFILIATE_DISCLOSURE.paragraphs.join(' ');
    expect(AFFILIATE_TAG).toBe('gmt400pl-20');
    expect(text).toContain('gmt400pl-20');
    expect(text).toContain('prowizj');
    expect(text).toContain('Nie płacisz więcej');
    expect(text).toContain('VIN');
    for (const link of AFFILIATE_DISCLOSURE.links) {
      expect(link.href.startsWith('/')).toBe(true);
    }
  });

  it('checklista: skrót do istniejącego poradnika kupującego', () => {
    expect(CHECKLIST_SHORTCUT.href).toBe('/checklista');
    expect(CHECKLIST_SHORTCUT.text).toContain('4L60-E');
  });

  it('kafle projektu prowadzą tylko do tras wewnętrznych', () => {
    expect(PROJECT_TILES.length).toBeGreaterThanOrEqual(4);
    for (const tile of PROJECT_TILES) {
      expect(tile.href).toMatch(/^\/(poradniki|diagnoza|kody-obd|vin)$/);
    }
  });
});
