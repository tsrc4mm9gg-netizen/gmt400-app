import { describe, expect, it } from 'vitest';
import { SEARCH_PAGES } from './search-index';
import { getKnowledgeEntries } from './knowledge-index.ts';
import { EXTRA_SEARCH_PAGES } from './search-corpus';
import { buildMetadata } from './seo';
import { prepareQuery, scoreDocument } from './search-aliases.mjs';

function corpus() {
  const seen = new Set<string>();
  const docs = [
    ...getKnowledgeEntries([]).map(entry => ({ u: entry.href!, t: entry.Nazwa, b: [entry.Opis, entry.Objawy, entry.Rozwiązanie, entry.Slowa].filter(Boolean).join(' '), k: entry.href! })),
    ...SEARCH_PAGES.map(page => ({ u: page.u, t: page.t, b: `${page.s} ${page.w}`, k: page.u })),
  ].filter(doc => doc.u && !seen.has(doc.u) && seen.add(doc.u));
  return docs;
}

function topUrls(query: string, count = 3): string[] {
  const prepared = prepareQuery(query);
  return corpus()
    .map(doc => ({ doc, score: scoreDocument(prepared, { title: doc.t, body: `${doc.t} ${doc.b}`, id: doc.k }) }))
    .filter(row => row.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, count)
    .map(row => row.doc.u);
}

describe('PR19 wyszukiwarka', () => {
  it.each([
    ['np246', '/poradniki/naped-4x4'],
    ['pump rub', '/poradniki/naped-4x4'],
    ['pasek', '/diagnoza/pasek-osprzetu'],
    ['przekaźniki', '/schematy#fuse-locations'],
    ['pinout', '/schematy#pinouty-vcm'],
    ['vcm', '/schematy#pinouty-vcm'],
    ['g101', '/schematy#masy-1996-1999'],
    ['korozja', '/poradniki/korozja-ramy-przewodow'],
    ['lpg', '/dla-wlasciciela/lpg'],
    ['aldl', '/schematy#aldl-12-pin'],
    ['zapłon', '/poradniki/zaplon'],
  ])('%s zwraca %s w Top 3', (query, expected) => {
    expect(topUrls(query)).toContain(expected);
  });

  it('korpus zawiera 51 przewodników, DIY i wcześniej brakujące strony bez duplikatów URL', () => {
    const urls = corpus().map(doc => doc.u);
    expect(new Set(urls).size).toBe(urls.length);
    expect(urls.filter(url => url.startsWith('/poradniki/'))).toHaveLength(51);
    expect(urls.filter(url => url.startsWith('/diy/'))).toHaveLength(26);
    expect(EXTRA_SEARCH_PAGES.length).toBeGreaterThan(40);
    for (const url of ['/historia', '/holowanie', '/porownanie', '/katalog-czesci', '/swiece', '/skrzynie', '/kody-obd/obd1', '/kody-obd/mode-06', '/narzedzia/czy-ta-czesc-pasuje']) {
      expect(urls).toContain(url);
    }
  });
});

describe('PR19 SEO helper', () => {
  it('dokłada og:image z alt i twitter summary_large_image', () => {
    const metadata = buildMetadata(
      { title: 'Schematy', description: 'Opis schematów' },
      { path: '/schematy', type: 'website' },
    );
    expect(metadata.openGraph?.images).toEqual([
      { url: '/schematy/opengraph-image', width: 1200, height: 630, alt: 'GMT400: Schematy' },
    ]);
    expect(metadata.twitter?.card).toBe('summary_large_image');
    expect(metadata.twitter?.images).toEqual(metadata.openGraph?.images);
  });

  it('przewodnik ma typ article i własną kartę OG', () => {
    const metadata = buildMetadata(
      { title: 'Zapłon', description: 'Opis zapłonu' },
      { path: '/poradniki/zaplon', type: 'article' },
    );
    expect(metadata.openGraph?.type).toBe('article');
    expect(metadata.openGraph?.images).toEqual([
      { url: '/poradniki/zaplon/opengraph-image', width: 1200, height: 630, alt: 'GMT400: Zapłon' },
    ]);
  });
});
