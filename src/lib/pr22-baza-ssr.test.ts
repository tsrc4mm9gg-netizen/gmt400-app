import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { getKnowledgeSlugs, knowledgeHref } from './knowledge-slugs';

const read = (p: string) => readFileSync(new URL(p, import.meta.url), 'utf8');

describe('PR22: /baza SSR, slugi zamiast UUID', () => {
  it('/baza ma własny widoczny H1, inny niż /modele', () => {
    expect(read('../app/baza/page.tsx')).toContain('pageHeading="Baza wiedzy GMT400"');
    expect(read('../app/modele/page.tsx')).toContain('pageHeading="Modele GMT400"');
    const enc = read('../app/Encyclopedia.tsx');
    expect(enc).not.toContain('<h1 className="sr-only">');
    expect(enc).toContain('pageHeading ??');
  });

  it('wpis /baza/[slug]: H1 przed sekcjami, author/publisher w JSON-LD', () => {
    const page = read('../app/baza/[id]/page.tsx');
    expect(page.indexOf('<h1')).toBeLessThan(page.indexOf('<h2'));
    expect(page).toContain('Redakcja GMT400.pl');
    const sd = read('../app/baza/[id]/StructuredData.tsx');
    expect(sd).toContain('author: SITE_ORGANIZATION');
    expect(sd).toContain('publisher: SITE_ORGANIZATION');
  });

  it('knowledgeHref daje slug, a UUID przekierowuje trwale na slug', () => {
    const [first] = getKnowledgeSlugs();
    expect(knowledgeHref({ id: first.id, Nazwa: 'x' })).toBe(`/baza/${first.slug}`);
    expect(read('../app/baza/[id]/page.tsx')).toContain('permanentRedirect(`/baza/${encodeURIComponent(slug)}`)');
  });

  it('komponenty nie linkują już /baza po UUID', () => {
    for (const p of ['../app/ui/EntryTile.tsx', '../app/ModelCatalog.tsx', '../app/SymptomSearch.tsx', '../app/diagnoza/DiagnozaTool.tsx', '../app/modele/[id]/ModelMaterials.tsx', '../app/moj-samochod/MyCar.tsx', '../app/szukaj/SearchPage.tsx']) {
      const src = read(p);
      expect(src, p).toContain('knowledgeHref(');
      expect(src, p).not.toMatch(/\/baza\/\$\{(?:encodeURIComponent\()?(?:e|item|link|result)\.id/);
    }
  });

  it('sitemap bez UUID i bez /newsletter przy noindex', () => {
    const sitemap = read('../app/sitemap.ts');
    expect(sitemap).toContain('/baza/${encodeURIComponent(slug)}');
    expect(sitemap).toContain('getNewsletterSignupAction(process.env.NEXT_PUBLIC_BUTTONDOWN_USERNAME) !== null');
  });
});
