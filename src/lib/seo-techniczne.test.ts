import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import robots from '../app/robots';
import { stories } from './gmt400-stories';

const appDir = join(process.cwd(), 'src/app');
const read = (path: string) => readFileSync(join(appDir, path), 'utf8');

describe('SEO techniczne', () => {
  it('layout dokłada sufiks raz, więc metadata.title poradników go nie powtarza', () => {
    expect(read('layout.tsx')).toContain('template: "%s | GMT400"');
    const guides = readdirSync(join(appDir, 'poradniki'), { withFileTypes: true })
      .filter((entry) => entry.isDirectory())
      .map((entry) => entry.name);
    expect(guides.length).toBeGreaterThan(20);
    for (const guide of guides) {
      const source = read(join('poradniki', guide, 'page.tsx'));
      const metadata = source.slice(source.indexOf('export const metadata'));
      const title = metadata.match(/title:\s*'([^']*)'/)?.[1] ?? '';
      expect(title, guide).not.toMatch(/\| GMT400$/);
    }
  });

  it('sitemap nie udaje świeżości datą buildu i zawiera historie Świata GMT400', () => {
    const sitemap = read('sitemap.ts');
    expect(sitemap).not.toContain('new Date()');
    // Prawdziwa data edycji wpisów Notion zostaje.
    expect(sitemap).toContain('editedById.get');
    expect(sitemap).toContain('stories.map');
    expect(stories.length).toBeGreaterThan(0);
    expect(new Set(stories.map((story) => story.slug)).size).toBe(stories.length);
  });

  it('robots wskazuje kanoniczną mapę i host www, bez blokowania stron noindex', () => {
    const result = robots();
    expect(result.sitemap).toBe('https://www.gmt400.pl/sitemap.xml');
    expect(result.host).toBe('https://www.gmt400.pl');
    const rules = Array.isArray(result.rules) ? result.rules[0] : result.rules;
    // /szukaj, /moje-kolekcje i /offline mają meta noindex: muszą być
    // crawlable, inaczej wyszukiwarka nie zobaczy noindex.
    for (const path of ['/szukaj', '/moje-kolekcje', '/offline']) {
      expect(rules.disallow).not.toContain(path);
      expect(rules.disallow).not.toContain(`${path}/`);
    }
  });
});
