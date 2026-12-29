import type { Metadata } from 'next';

/**
 * Budowniczowie JSON-LD (schema.org) wyłącznie z danych już obecnych na
 * stronie — bez dopowiadania faktów GM, dat ani ocen. Używane przez
 * komponent Breadcrumbs oraz strony kodów OBD i procedur DIY.
 */

export const STRUCTURED_DATA_SITE_URL = 'https://www.gmt400.pl';

/** Jedna encja redakcyjna dla author/publisher we wszystkich szablonach. */
export const SITE_ORGANIZATION = {
  '@type': 'Organization',
  '@id': 'https://www.gmt400.pl/#organization',
  name: 'Redakcja GMT400.pl',
  url: 'https://www.gmt400.pl/o-projekcie',
} as const;

export type BreadcrumbCrumb = { href?: string; label: string };

const absoluteUrl = (path: string) => new URL(path, STRUCTURED_DATA_SITE_URL).toString();

/**
 * BreadcrumbList z tych samych okruszków, które renderuje komponent
 * Breadcrumbs (strona główna dokładana tak samo jak w komponencie).
 * Ostatni okruszek bez href nie dostaje `item` — jak dotychczas w
 * baza/[id]/StructuredData.tsx.
 */
export function breadcrumbListJsonLd(items: BreadcrumbCrumb[]): Record<string, unknown> {
  const all: BreadcrumbCrumb[] = [{ href: '/', label: 'Strona główna' }, ...items];
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: all.map((crumb, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: crumb.label,
      ...(crumb.href ? { item: absoluteUrl(crumb.href) } : {}),
    })),
  };
}

export function techArticleJsonLd({
  headline,
  description,
  url,
  keywords,
}: {
  headline: string;
  description: string;
  url: string;
  keywords?: string[];
}): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    headline,
    description,
    url: absoluteUrl(url),
    inLanguage: 'pl-PL',
    isPartOf: { '@type': 'WebSite', name: 'GMT400', url: STRUCTURED_DATA_SITE_URL },
    author: SITE_ORGANIZATION,
    publisher: SITE_ORGANIZATION,
    ...(keywords?.length ? { keywords } : {}),
  };
}

export type FaqEntry = { question: string; answer: string };

/** FAQPage 1:1 z pytań i odpowiedzi już widocznych na stronie. */
export function faqPageJsonLd(items: FaqEntry[]): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map(item => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer },
    })),
  };
}

export type HowToStepEntry = { title: string; desc: string };

/** HowTo 1:1 z istniejących kroków procedury (STEPS na stronach DIY). */
export function howToJsonLd({
  name,
  description,
  url,
  steps,
}: {
  name: string;
  description: string;
  url: string;
  steps: HowToStepEntry[];
}): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name,
    description,
    url: absoluteUrl(url),
    inLanguage: 'pl-PL',
    author: SITE_ORGANIZATION,
    publisher: SITE_ORGANIZATION,
    step: steps.map((step, index) => ({
      '@type': 'HowToStep',
      position: index + 1,
      name: step.title,
      text: step.desc,
      url: absoluteUrl(url),
    })),
  };
}

function metadataTitleText(title: Metadata['title']): string {
  if (typeof title === 'string') return title;
  if (title && typeof title === 'object') {
    if ('absolute' in title && title.absolute) return title.absolute;
    if ('default' in title && title.default) return title.default;
  }
  return 'GMT400';
}

/** HowTo z tytułu i opisu z metadata strony oraz jej istniejących kroków. */
export function howToJsonLdFromMetadata(
  metadata: Metadata,
  url: string,
  steps: HowToStepEntry[],
): Record<string, unknown> {
  return howToJsonLd({
    name: metadataTitleText(metadata.title),
    description: metadata.description ?? '',
    url,
    steps,
  });
}
