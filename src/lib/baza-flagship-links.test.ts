import { describe, expect, it } from 'vitest';
import { flagshipLinksForEntry } from './baza-flagship-links';

describe('flagshipLinksForEntry (etap 7B)', () => {
  it('kod OBD w slugu prowadzi do dokładnej karty', () => {
    const links = flagshipLinksForEntry('p0300-misfire-detected-losowe-cylindry', 'P0300 Misfire');
    expect(links[0]).toMatchObject({ href: '/kody-obd/p0300', badge: 'P0300' });
  });

  it('nieznany kod nie daje linku', () => {
    expect(flagshipLinksForEntry('p9999-nieistniejacy', 'P9999')).toEqual([]);
  });

  it('momenty i pojemności prowadzą do narzędzi, maks. 3 linki', () => {
    const links = flagshipLinksForEntry(
      'skrzynia-4l80-e-wymiana-atf-kontrola-poziomu-pojemnosc-i-momenty-sm-gm',
      'Skrzynia 4L80-E: pojemność i momenty',
    );
    expect(links.map(link => link.href)).toContain('/momenty-dokrecania');
    expect(links.map(link => link.href)).toContain('/pojemnosci');
    expect(links.length).toBeLessThanOrEqual(3);
  });

  it('moc i moment silnika to nie momenty dokręcania', () => {
    const links = flagshipLinksForEntry('moc-i-moment-silnikow-gmt400-wg-gm', 'Moc i moment silników');
    expect(links.map(link => link.href)).not.toContain('/momenty-dokrecania');
  });

  it('pewna fraza DIY i przewodnika', () => {
    expect(flagshipLinksForEntry('wymiana-oleju-silnikowego-i-filtra-vortec', 'Wymiana oleju')[0].href)
      .toBe('/diy/wymiana-oleju-silnikowego');
    expect(flagshipLinksForEntry('kod-p1345-korelacja-ckp-cmp', 'Kod P1345').map(link => link.href))
      .toContain('/poradniki/p1345-cmp-retard');
  });

  it('brak dopasowania = brak modułu', () => {
    expect(flagshipLinksForEntry('historia-modelu-tahoe-1995', 'Historia Tahoe')).toEqual([]);
  });
});

import { readFileSync } from 'node:fs';

describe('pokrycie aktywnych wpisów bazy', () => {
  it('znaczna część aktywnych slugów dostaje pewne linki, każdy maks. 3', () => {
    const slugs = JSON.parse(readFileSync('data/knowledge-slugs.json', 'utf8')) as { slug: string }[];
    const superseded = JSON.parse(readFileSync('data/superseded-redirects.json', 'utf8')) as { source: string }[];
    const replaced = new Set(superseded.filter(r => r.source.startsWith('/baza/')).map(r => r.source.slice(6)));
    const active = slugs.filter(entry => !replaced.has(entry.slug));
    const counts = active.map(entry => flagshipLinksForEntry(entry.slug, '').length);
    // 330 aktywnych przed etapem 10; 4 cienkie wpisy przekierowane 308.
    expect(active.length).toBe(326);
    expect(counts.every(count => count <= 3)).toBe(true);
    expect(counts.filter(count => count > 0).length).toBeGreaterThanOrEqual(50);
  });
});
