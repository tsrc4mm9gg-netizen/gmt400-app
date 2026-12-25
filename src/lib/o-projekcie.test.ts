import { describe, expect, it } from 'vitest';
import {
  AFFILIATE_DISCLOSURE,
  AFFILIATE_TAG,
  CHECKLIST_SHORTCUT,
  COFFEE_PLACEHOLDER,
  PROJECT_TILES,
} from './o-projekcie';

describe('strona /o-projekcie — wsparcie i afiliacja', () => {
  it('kawa to placeholder: bez adresu płatności, jawnie „wkrótce”', () => {
    expect(COFFEE_PLACEHOLDER).not.toHaveProperty('href');
    expect(COFFEE_PLACEHOLDER.badge).toBe('Wkrótce');
    expect(COFFEE_PLACEHOLDER.text).toContain('nie przyjmujemy wpłat');
    expect(JSON.stringify(COFFEE_PLACEHOLDER)).not.toMatch(/buymeacoffee|https?:\/\//i);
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
    expect(CHECKLIST_SHORTCUT.href).toBe('/poradnik-kupujacego');
    expect(CHECKLIST_SHORTCUT.text).toContain('4L60-E');
  });

  it('kafle projektu prowadzą tylko do tras wewnętrznych', () => {
    expect(PROJECT_TILES.length).toBeGreaterThanOrEqual(4);
    for (const tile of PROJECT_TILES) {
      expect(tile.href).toMatch(/^\/(poradniki|diagnoza|kody-obd|vin)$/);
    }
  });
});
