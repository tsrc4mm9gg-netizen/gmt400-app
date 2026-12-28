import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { OBD_CODES } from './obd-codes';
import { ENGINE_CARDS, GEARBOX_CARDS } from './powertrain-cards';
import {
  engineMetaDescription,
  gearboxMetaDescription,
  obdMetaDescription,
  truncateMetaDescription,
} from './meta-description';
import {
  breadcrumbListJsonLd,
  faqPageJsonLd,
  howToJsonLd,
  techArticleJsonLd,
} from './structured-data';

const appDir = join(process.cwd(), 'src/app');
const readApp = (path: string) => readFileSync(join(appDir, path), 'utf8');

function walkTsx(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap(entry => {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) return walkTsx(path);
    return entry.name.endsWith('.tsx') ? [path] : [];
  });
}

describe('JSON-LD z istniejących danych (SEO)', () => {
  it('BreadcrumbList: strona główna + pozycje, ostatni adres bieżącej strony', () => {
    const data = breadcrumbListJsonLd([
      { href: '/kody-obd', label: 'Kody OBD' },
      { href: '/kody-obd/p0171', label: 'P0171' },
    ]) as { itemListElement: Record<string, unknown>[] };
    expect(data.itemListElement).toEqual([
      { '@type': 'ListItem', position: 1, name: 'Strona główna', item: 'https://www.gmt400.pl/' },
      { '@type': 'ListItem', position: 2, name: 'Kody OBD', item: 'https://www.gmt400.pl/kody-obd' },
      { '@type': 'ListItem', position: 3, name: 'P0171', item: 'https://www.gmt400.pl/kody-obd/p0171' },
    ]);
  });

  it('TechArticle, FAQPage i HowTo przepisują treść 1:1, bez dat i ocen', () => {
    const article = techArticleJsonLd({
      headline: 'P0171 — Mieszanka zbyt uboga',
      description: 'Opis z karty kodu.',
      url: '/kody-obd/p0171',
      keywords: ['P0171', 'GMT400'],
    });
    expect(article['@type']).toBe('TechArticle');
    expect(article.url).toBe('https://www.gmt400.pl/kody-obd/p0171');
    expect(article).not.toHaveProperty('datePublished');
    expect(article).not.toHaveProperty('aggregateRating');

    const faq = faqPageJsonLd([{ question: 'Pytanie?', answer: 'Odpowiedź.' }]) as {
      mainEntity: { name: string; acceptedAnswer: { text: string } }[];
    };
    expect(faq.mainEntity[0].name).toBe('Pytanie?');
    expect(faq.mainEntity[0].acceptedAnswer.text).toBe('Odpowiedź.');

    const howTo = howToJsonLd({
      name: 'Wymiana termostatu',
      description: 'Opis procedury.',
      url: '/diy/wymiana-termostatu',
      steps: [{ title: 'Przygotowanie', desc: 'Poczekaj aż silnik ostygnie.' }],
    }) as { step: Record<string, unknown>[] };
    expect(howTo.step).toEqual([
      {
        '@type': 'HowToStep',
        position: 1,
        name: 'Przygotowanie',
        text: 'Poczekaj aż silnik ostygnie.',
        url: 'https://www.gmt400.pl/diy/wymiana-termostatu',
      },
    ]);
  });

  it('Breadcrumbs dokłada BreadcrumbList, a strony z własnym go wyłączają', () => {
    expect(readApp('ui/Breadcrumbs.tsx')).toContain('breadcrumbListJsonLd(items)');
    expect(readApp('baza/[id]/page.tsx')).toContain('jsonLd={false}');
    expect(readApp('dla-wlasciciela/GuideView.tsx')).toContain('jsonLd={false}');
  });

  it('strona kodu OBD ma TechArticle i FAQPage z pól karty', () => {
    const source = readApp('kody-obd/[code]/page.tsx');
    expect(source).toContain('techArticleJsonLd({');
    expect(source).toContain('faqPageJsonLd(faqItems)');
    expect(source).toContain('item.commonCauses');
    expect(source).toContain('item.diagnosticSteps');
  });

  it('każda z 25 procedur DIY ma HowTo ze STEPS i FAQPage z faqItems', () => {
    const diy = readdirSync(join(appDir, 'diy'), { withFileTypes: true })
      .filter(entry => entry.isDirectory() && entry.name !== 'procedury')
      .map(entry => entry.name);
    expect(diy).toHaveLength(25);
    for (const slug of diy) {
      const source = readApp(join('diy', slug, 'page.tsx'));
      expect(source, slug).toContain(`howToJsonLdFromMetadata(metadata, '/diy/${slug}', STEPS)`);
      expect(source, slug).toContain('faqPageJsonLd(faqItems)');
      expect(source, slug).toContain(`href: '/diy/${slug}'`);
    }
  });
});

describe('meta description 130–160 znaków (SEO)', () => {
  it('wszystkie 298 kart OBD: meta z kodu/tytułu/układu w 130–160', () => {
    expect(OBD_CODES).toHaveLength(298);
    for (const item of OBD_CODES) {
      const meta = obdMetaDescription(item);
      expect(meta.length, item.code).toBeGreaterThanOrEqual(130);
      expect(meta.length, item.code).toBeLessThanOrEqual(160);
      expect(meta, item.code).toContain(item.code);
      expect(meta, item.code).toContain('GMT400');
    }
  });

  it('karty silników (11) i skrzyń (8): meta w 130–160', () => {
    expect(ENGINE_CARDS).toHaveLength(11);
    expect(GEARBOX_CARDS).toHaveLength(8);
    for (const card of ENGINE_CARDS) {
      const meta = engineMetaDescription(card);
      expect(meta.length, card.slug).toBeGreaterThanOrEqual(130);
      expect(meta.length, card.slug).toBeLessThanOrEqual(160);
    }
    for (const card of GEARBOX_CARDS) {
      const meta = gearboxMetaDescription(card);
      expect(meta.length, card.slug).toBeGreaterThanOrEqual(130);
      expect(meta.length, card.slug).toBeLessThanOrEqual(160);
    }
  });

  it('przycinanie meta /baza: maks. 160 i granica słowa', () => {
    const long = 'Słowo '.repeat(60).trim();
    const cut = truncateMetaDescription(long);
    expect(cut.length).toBeLessThanOrEqual(160);
    expect(cut.endsWith('…')).toBe(true);
    expect(truncateMetaDescription('Krótki opis.')).toBe('Krótki opis.');
  });

  it('żaden literalny meta description w src/app nie przekracza 160 znaków', () => {
    const over: string[] = [];
    for (const file of walkTsx(appDir)) {
      const source = readFileSync(file, 'utf8');
      for (const match of source.matchAll(
        /(?:seoDescription|description)\s*:\s*\n?\s*('(?:[^'\\]|\\.)*'|"(?:[^"\\]|\\.)*")|const description = ('(?:[^'\\]|\\.)*'|"(?:[^"\\]|\\.)*")/g,
      )) {
        const literal = match[1] ?? match[2];
        const text = literal.slice(1, -1);
        if (text.length > 160) over.push(`${file}: ${text.length} ${text.slice(0, 60)}`);
      }
    }
    expect(over).toEqual([]);
  });

  it('seoDescription przewodników dla właściciela też mieści się w 160', () => {
    const guidesDir = join(process.cwd(), 'src/lib/guides');
    for (const name of readdirSync(guidesDir).filter(file => file.endsWith('.ts'))) {
      const source = readFileSync(join(guidesDir, name), 'utf8');
      for (const match of source.matchAll(/seoDescription:\s*'([^']*)'/g)) {
        // Skracane były tylko >160 (do 130–160); krótsze zostają bez zmian.
        expect(match[1].length, name).toBeLessThanOrEqual(160);
      }
    }
  });
});
