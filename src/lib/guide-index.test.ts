import { describe, expect, it } from 'vitest';
import { existsSync } from 'node:fs';
import path from 'node:path';
import {
  DECISION_GUIDES,
  GUIDE_CATEGORIES,
  featuredGuides,
  guideHref,
  guidesInCategory,
  searchGuides,
} from './guide-index';

describe('indeks przewodników decyzyjnych', () => {
  it('ma 51 przewodników o unikalnych slugach, każdy z istniejącą stroną', () => {
    expect(DECISION_GUIDES).toHaveLength(51);
    expect(new Set(DECISION_GUIDES.map(g => g.slug)).size).toBe(51);
    for (const guide of DECISION_GUIDES) {
      expect(guideHref(guide)).toBe(`/poradniki/${guide.slug}`);
      expect(
        existsSync(path.join(process.cwd(), 'src/app/poradniki', guide.slug, 'page.tsx')),
        `brak strony przewodnika ${guide.slug}`,
      ).toBe(true);
      expect(guide.title.length).toBeGreaterThan(3);
      expect(guide.description.length).toBeGreaterThan(40);
      expect(guide.scope.length).toBeGreaterThan(3);
    }
  });

  it('każda kategoria ma przewodniki, a suma kategorii to wszystkie przewodniki', () => {
    const total = GUIDE_CATEGORIES.reduce((sum, cat) => sum + guidesInCategory(cat.id).length, 0);
    expect(total).toBe(DECISION_GUIDES.length);
    for (const cat of GUIDE_CATEGORIES) expect(guidesInCategory(cat.id).length).toBeGreaterThan(0);
    for (const guide of DECISION_GUIDES) {
      expect(GUIDE_CATEGORIES.some(cat => cat.id === guide.category)).toBe(true);
    }
  });

  it('wyróżnione przewodniki na stronę główną istnieją i jest ich 6', () => {
    expect(featuredGuides).toHaveLength(6);
    expect(featuredGuides.map(g => g.slug)).toContain('hamulce-abs');
  });

  it('wyszukiwarka znajduje po objawie, kodzie i bez polskich znaków', () => {
    expect(searchGuides('miękki pedał').map(g => g.slug)).toContain('hamulce-abs');
    expect(searchGuides('miekki pedal').map(g => g.slug)).toContain('hamulce-abs');
    expect(searchGuides('P0300').map(g => g.slug)).toContain('zaplon');
    expect(searchGuides('korozja').map(g => g.slug)).toEqual(['korozja-progow', 'korozja-ramy-przewodow']);
    expect(searchGuides('zzzzbrak')).toEqual([]);
    expect(searchGuides('')).toHaveLength(51);
  });

  it('filtr kategorii zawęża wyniki wyszukiwania', () => {
    const naped = searchGuides('', 'skrzynia-i-naped');
    expect(naped.map(g => g.slug).sort()).toEqual(['holowanie-14-bolt', 'naped-4x4', 'naped-4x4-np241-np243', 'skrzynia-4l60e', 'skrzynia-4l80e', 'skrzynie-swapy', 'tylny-most']);
    expect(searchGuides('skrzynia', 'silnik-i-osprzet').map(g => g.slug)).not.toContain('skrzynia-4l60e');
  });
});
