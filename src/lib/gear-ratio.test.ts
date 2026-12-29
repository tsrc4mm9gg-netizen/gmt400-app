import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import {
  AXLE_RATIO_PRESETS,
  GEAR_RATIO_EXAMPLE,
  calculateGearRatio,
  parseGearNumber,
} from './gear-ratio';

const read = (path: string) => readFileSync(new URL(path, import.meta.url), 'utf8');

describe('gear-ratio helper (kontrakt API)', () => {
  it('przykład z API daje tę samą prędkość co dotychczasowy wzór', () => {
    const result = calculateGearRatio(GEAR_RATIO_EXAMPLE);
    expect(result).not.toBeNull();
    // 2000 * 31.6 / (1 * 3.73 * 336.13) = 50.4 mph; * 1.609344 = 81.1 km/h
    expect(result?.speedMph).toBe(50.4);
    expect(result?.speedKmh).toBe(81.1);
    expect(result?.input).toEqual(GEAR_RATIO_EXAMPLE);
    expect(result?.note).toContain('bez poślizgu konwertera');
  });

  it('odrzuca zero, wartości ujemne i NaN jak API', () => {
    for (const bad of [
      { ...GEAR_RATIO_EXAMPLE, tireDiameterInches: 0 },
      { ...GEAR_RATIO_EXAMPLE, engineRpm: -2000 },
      { ...GEAR_RATIO_EXAMPLE, transmissionRatio: NaN },
      { ...GEAR_RATIO_EXAMPLE, axleRatio: Infinity },
    ]) {
      expect(calculateGearRatio(bad)).toBeNull();
    }
  });

  it('parsuje przecinek dziesiętny i odrzuca śmieci', () => {
    expect(parseGearNumber('3,73')).toBe(3.73);
    expect(parseGearNumber(' 31.6 ')).toBe(31.6);
    expect(parseGearNumber('')).toBeNaN();
    expect(parseGearNumber('abc')).toBeNaN();
  });

  it('presety mostu tylko z danych repo (GU6/GT4/GT5)', () => {
    expect(AXLE_RATIO_PRESETS.map((preset) => preset.value)).toEqual([3.42, 3.73, 4.1]);
  });

  it('API używa współdzielonego helpera, bez drugiego wzoru', () => {
    const route = read('../app/api/calculators/route.ts');
    expect(route).toContain('calculateGearRatio');
    expect(route).not.toContain('336.13');
  });
});

describe('strona /narzedzia/przelozenia-rpm', () => {
  it('canonical czysty bez query, JSON-LD WebApplication z author/publisher', () => {
    const page = read('../app/narzedzia/przelozenia-rpm/page.tsx');
    expect(page).toContain("const url = 'https://www.gmt400.pl/narzedzia/przelozenia-rpm'");
    expect(page).toContain('alternates: { canonical: url }');
    expect(page).not.toContain('canonical: `${url}?');
    expect(page).toContain("'@type': 'WebApplication'");
    expect(page).toContain('author: SITE_ORGANIZATION');
    expect(page).toContain('publisher: SITE_ORGANIZATION');
    expect(page.indexOf('<h1')).toBeLessThan(page.indexOf('<h2'));
  });

  it('trasa w sitemap, hubie, kalkulatorze opon i DRAC (0 sierot)', () => {
    expect(read('../app/sitemap.ts')).toContain('/narzedzia/przelozenia-rpm');
    expect(read('../app/narzedzia/page.tsx')).toContain("href: '/narzedzia/przelozenia-rpm'");
    expect(read('../app/narzedzia/kalkulatory/page.tsx')).toContain('/narzedzia/przelozenia-rpm');
    expect(read('../app/poradniki/drac-vssb/page.tsx')).toContain('/narzedzia/przelozenia-rpm');
    expect(read('./search-index.ts')).toContain('/narzedzia/przelozenia-rpm');
  });
});
