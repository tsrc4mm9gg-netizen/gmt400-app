import { describe, expect, it } from 'vitest';
import { readdirSync } from 'node:fs';
import path from 'node:path';
import { DIY_SHORTCUTS, diyShortcutBySlug } from './diy-shortcuts';
import { DECISION_GUIDES } from './guide-index';
import {
  CATALOG_CATEGORIES,
  CATALOG_PRODUCT_COUNT,
  catalogProductLink,
  searchCatalog,
} from './katalog-czesci';

describe('DIY jako skróty wykonawcze (audyt pkt 4)', () => {
  it('każda z 26 podstron /diy ma dokładnie jeden skrót z linkiem do drzewka', () => {
    const dirs = readdirSync(path.join(process.cwd(), 'src/app/diy'), { withFileTypes: true })
      .filter(entry => entry.isDirectory())
      .map(entry => entry.name)
      .sort();
    expect(dirs).toHaveLength(26);
    expect(DIY_SHORTCUTS.map(s => s.slug).sort()).toEqual(dirs);
    for (const shortcut of DIY_SHORTCUTS) {
      expect(shortcut.guides.length, shortcut.slug).toBeGreaterThanOrEqual(1);
      expect(shortcut.why.length, shortcut.slug).toBeGreaterThan(40);
    }
  });

  it('wszystkie slug-i przewodników istnieją w indeksie drzewek', () => {
    const guideSlugs = new Set(DECISION_GUIDES.map(g => g.slug));
    for (const shortcut of DIY_SHORTCUTS) {
      for (const guide of shortcut.guides) {
        expect(guideSlugs.has(guide), `${shortcut.slug} -> ${guide}`).toBe(true);
      }
    }
  });

  it('kotwice katalogu wskazują istniejące kategorie', () => {
    const anchors = new Set(CATALOG_CATEGORIES.map(c => c.id));
    for (const shortcut of DIY_SHORTCUTS) {
      if (shortcut.catalogAnchor) {
        expect(anchors.has(shortcut.catalogAnchor), shortcut.slug).toBe(true);
      }
    }
  });

  it('kluczowe mapowania: świece→zapłon, pompa paliwa→paliwo, odpowietrzanie→hamulce', () => {
    expect(diyShortcutBySlug('wymiana-swiec-zaplonowych')?.guides[0]).toBe('zaplon');
    expect(diyShortcutBySlug('wymiana-pompy-paliwa')?.guides[0]).toBe('paliwo-csfi');
    expect(diyShortcutBySlug('odpowietrzanie-hamulcow')?.guides[0]).toBe('hamulce-abs');
    expect(diyShortcutBySlug('wymiana-zaworu-egr')?.guides[0]).toBe('egr');
    expect(diyShortcutBySlug('wymiana-czujnika-vss')?.guides[0]).toBe('drac-vssb');
  });
});

describe('Katalog części = Eksploatacja + Polecane (audyt pkt 4)', () => {
  const items = CATALOG_CATEGORIES.flatMap(cat => cat.items);

  it('43 unikalne produkty w 14 kategoriach, unikalne id i kotwice', () => {
    expect(CATALOG_CATEGORIES).toHaveLength(14);
    expect(CATALOG_PRODUCT_COUNT).toBe(43);
    expect(new Set(items.map(i => i.id)).size).toBe(items.length);
    expect(new Set(CATALOG_CATEGORIES.map(c => c.id)).size).toBe(CATALOG_CATEGORIES.length);
  });

  it('żaden produkt z dawnych stron nie zniknął (źródła eksploatacja/polecane)', () => {
    // 32 wpisy /eksploatacja i 32 wpisy /polecane przed połączeniem;
    // duplikaty mają jeden wpis z oboma źródłami, więc suma źródeł >= 43
    // i każda dawna strona jest reprezentowana.
    expect(items.some(i => i.sources.includes('eksploatacja'))).toBe(true);
    expect(items.some(i => i.sources.includes('polecane'))).toBe(true);
    const both = items.filter(i => i.sources.length === 2);
    expect(both.length).toBeGreaterThanOrEqual(15);
    for (const item of items) expect(item.sources.length, item.id).toBeGreaterThanOrEqual(1);
  });

  it('ASIN tylko zweryfikowane: rejestr kanoniczny zastąpił błędne numery dawnych stron', () => {
    // Integracja 25.12.2026: GF652 (B000C9SR90) i 9718Q (B000S2SRXC) z rejestru
    // kanonicznego; zdjęte ASIN błędnych pozycji: termostat 131-122 (S10/Sonoma),
    // przewody 9718D jako „GMT400 V8”, klocki 14D52 i MANNOL DOT3.
    const asins = items.filter(i => i.asin).map(i => i.asin).sort();
    expect(asins).toEqual([
      'B000BYGD4W', 'B000C9QX50', 'B000C9SR90', 'B000C9SU1A', 'B000S2SRXC',
      'B0012P3X9C', 'B002K4OWDK', 'B003JY828G', 'B005JU5UEW',
      'B099X6S3BT', 'B0DGXVWWP2', 'B0F9D5BL3H',
    ]);
    for (const asin of asins) expect(asin).toMatch(/^[A-Z0-9]{10}$/);
  });

  it('produkty bez ASIN linkują do wyszukiwania po numerze, z tagiem afiliacyjnym', () => {
    for (const item of items) {
      const link = catalogProductLink(item);
      expect(link, item.id).toContain('tag=gmt400pl-20');
      if (item.asin) expect(link).toContain(`/dp/${item.asin}`);
      else {
        expect(item.search, item.id).toBeTruthy();
        expect(link).toContain('/s?k=');
      }
    }
  });

  it('jeden katalog: numery kanoniczne, bez błędnych pozycji zakupowych', () => {
    const ids = items.map(i => i.id);
    expect(ids).toContain('termostat-131-113');
    expect(ids).not.toContain('termostat-131-122');
    expect(ids).toContain('gf652');
    expect(ids).not.toContain('gf626');
    expect(ids).toContain('przewody-9718q');
    expect(ids).toContain('przewody-9718d');
    expect(ids).toContain('klocki-17d369mh');
    expect(ids).not.toContain('klocki-14d52');
    const gf = items.find(i => i.id === 'gf652');
    expect(gf?.asin).toBe('B000C9SR90');
    const q = items.find(i => i.id === 'przewody-9718q');
    expect(q?.asin).toBe('B000S2SRXC');
    expect(q?.fitment).toContain('Vortec');
    const d = items.find(i => i.id === 'przewody-9718d');
    expect(d?.asin).toBeUndefined();
    expect(d?.fitment).toContain('TBI 1994–1995');
  });

  it('wyszukiwanie działa po numerze i bez polskich znaków, filtr kategorii zawęża', () => {
    const pf52 = searchCatalog('PF52').flatMap(c => c.items);
    expect(pf52.map(i => i.id)).toEqual(['pf52']);
    const swiece = searchCatalog('swiece').flatMap(c => c.items);
    expect(swiece.map(i => i.id)).toContain('swiece-41-932');
    const hamulce = searchCatalog('', 'hamulce');
    expect(hamulce).toHaveLength(1);
    expect(hamulce[0].items.map(i => i.id)).toEqual(['klocki-17d369mh', 'tarcze']);
    expect(searchCatalog('zzzzbrak')).toEqual([]);
  });
});
