import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { howToJsonLd, SITE_ORGANIZATION, techArticleJsonLd } from './structured-data';

const read = (p: string) => readFileSync(new URL(p, import.meta.url), 'utf8');

describe('PR21: autorstwo, nagłówki, sitemap, strona główna', () => {
  it('TechArticle i HowTo mają author i publisher Redakcji', () => {
    const article = techArticleJsonLd({ headline: 'P0300', description: 'x', url: '/kody-obd/p0300' });
    const howto = howToJsonLd({ name: 'DIY', description: 'x', url: '/diy/x', steps: [{ title: 'a', desc: 'b' }] });
    for (const data of [article, howto]) {
      expect(data.author).toEqual(SITE_ORGANIZATION);
      expect(data.publisher).toEqual(SITE_ORGANIZATION);
    }
    expect(SITE_ORGANIZATION.url).toBe('https://www.gmt400.pl/o-projekcie');
  });

  it('sitemap zgłasza /newsletter tylko przy aktywnych zapisach (bez noindex)', () => {
    const sitemap = read('../app/sitemap.ts');
    expect(sitemap).toContain('getNewsletterSignupAction(process.env.NEXT_PUBLIC_BUTTONDOWN_USERNAME) !== null');
    expect(sitemap).not.toMatch(/^\s*\{ url: `\$\{BASE\}\/newsletter`/m);
  });

  it('next.config ma nagłówki bezpieczeństwa i CSP tylko Report-Only', () => {
    const config = read('../../next.config.ts');
    for (const header of ['X-Content-Type-Options', 'X-Frame-Options', 'Referrer-Policy', 'Permissions-Policy', 'Content-Security-Policy-Report-Only']) {
      expect(config).toContain(header);
    }
    expect(config).not.toContain("'Content-Security-Policy',");
    expect(config).toContain('camera=(), microphone=(), geolocation=()');
    // Bez report-to/report-uri WebKit loguje błąd konsoli na każdej stronie.
    expect(config).toContain('report-to csp-endpoint');
    expect(config).toContain('report-uri /api/csp-report');
    expect(config).toContain('Reporting-Endpoints');
  });

  it('strona główna nie używa searchParams (statyczny render), stare ?tab= w redirectach', () => {
    const home = read('../app/page.tsx');
    expect(home).not.toContain('searchParams');
    expect(home).toContain("export const dynamic = 'force-static'");
    const proxy = read('../proxy.ts');
    expect(proxy).toContain("vin: '/vin'");
    expect(proxy).toContain("url.pathname = '/baza'");
  });
});
