import { describe, expect, it } from 'vitest';
import {
  CANONICAL_PARTS,
  SUPERSEDED_OR_WRONG,
  affiliateHref,
  canonicalGuidePart,
  resolveCanonicalByNumber,
} from './parts-canonical';
import { PARTS } from './parts-catalog';
import { contextualItems } from '../app/ui/ContextualAffiliate';

describe('rejestr kanoniczny części (jedno źródło prawdy)', () => {
  it('9718Q = Vortec, 9718D = TBI — nie zamienne', () => {
    expect(CANONICAL_PARTS['przewody-9718q'].fitment).toContain('Vortec');
    expect(CANONICAL_PARTS['przewody-9718d-tbi'].fitment).toContain('TBI');
    expect(resolveCanonicalByNumber('9718Q')?.number).toBe('ACDelco 9718Q');
    expect(resolveCanonicalByNumber('9718D')?.number).toBe('ACDelco 9718D');
  });

  it('GF626 (fabryczny) rozwiązuje się do zakupowego GF652 z ASIN', () => {
    const p = resolveCanonicalByNumber('GF626');
    expect(p?.number).toBe('ACDelco GF652');
    expect(p?.asin).toBe('B000C9SR90');
    expect(SUPERSEDED_OR_WRONG.GF626.useInstead).toBe('filtr-gf652');
  });

  it('131-122 (S10) rozwiązuje się do 131-113, bez ASIN = wyszukiwanie', () => {
    const p = resolveCanonicalByNumber('131-122');
    expect(p?.number).toBe('ACDelco 131-113');
    expect(p?.asin).toBeUndefined();
    expect(affiliateHref(p!)).toContain('amazon.de/s?k=');
    expect(affiliateHref(p!)).toContain('tag=gmt400pl-20');
  });

  it('każdy ASIN w rejestrze ma źródło i link dp z tagiem, bez cen', () => {
    for (const part of Object.values(CANONICAL_PARTS)) {
      expect(part.source.length, part.id).toBeGreaterThan(20);
      const href = affiliateHref(part);
      expect(href).toContain('tag=gmt400pl-20');
      if (part.asin) expect(href).toBe(`https://www.amazon.de/dp/${part.asin}?tag=gmt400pl-20`);
      else expect(href).toContain('amazon.de/s?k=');
    }
  });

  it('katalog części zgadza się z rejestrem dla spornych numerów', () => {
    const oems = PARTS.map((p) => p.oem);
    expect(oems).toContain('AC Delco GF652');
    expect(oems).toContain('AC Delco 9718Q');
    expect(oems).toContain('AC Delco 9718D');
    expect(oems).toContain('AC Delco 131-113');
    expect(oems).not.toContain('AC Delco GF626');
    expect(oems).not.toContain('AC Delco 131-122');
  });

  it('canonicalGuidePart bierze numer i ASIN wyłącznie z rejestru', () => {
    const g = canonicalGuidePart('silownik-hvac-604-107', { id: 'silownik-604107' });
    expect(g.number).toBe('Dorman 604-107');
    expect(g.asin).toBe('B001C6OYF8');
  });

  it('kontekstowa afiliacja: brak dopasowania = brak bloku, bez generyków', () => {
    expect(contextualItems('Korozja progów i podłogi')).toEqual([]);
    expect(contextualItems('Stuki w zawieszeniu')).toEqual([]);
    expect(contextualItems('Wymiana filtra paliwa')[0].name).toContain('GF652');
    expect(contextualItems('Termostat nie otwiera się')[0].name).toContain('131-113');
    for (const item of contextualItems('Słabe hamulce i miękki pedał')) {
      expect(item.name).not.toMatch(/skaner|klucz dynamometryczny|zestaw kluczy/i);
    }
  });
});
