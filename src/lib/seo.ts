import type { Metadata } from 'next';

export const SITE_URL = 'https://www.gmt400.pl';
export type SeoType = 'website' | 'article';

function textTitle(title: Metadata['title']): string {
  if (typeof title === 'string') return title;
  if (title && typeof title === 'object') {
    if ('absolute' in title && title.absolute) return title.absolute;
    if ('default' in title && title.default) return title.default;
  }
  return 'GMT400 Encyklopedia';
}

function imageFor(path: string): string {
  if (path.startsWith('/poradniki/')) return `${path}/opengraph-image`;
  if (/^\/kody-obd\/[^/]+$/.test(path) && !['/kody-obd/obd1', '/kody-obd/mode-06'].includes(path)) return `${path}/opengraph-image`;
  if (path === '/schematy' || path.startsWith('/schematy#')) return '/schematy/opengraph-image';
  if (path === '/modele' || path.startsWith('/modele/')) return '/modele/opengraph-image';
  if (path === '/diy' || path.startsWith('/diy/')) return '/diy/opengraph-image';
  return '/opengraph-image';
}

/** Centralny helper metadanych społecznościowych: zachowuje title/description/canonical
 *  i pozostałe pola strony, a zawsze dokłada kompletny OpenGraph + Twitter large card. */
export function buildMetadata(
  metadata: Metadata,
  options: { path: string; type?: SeoType; image?: string; imageAlt?: string },
): Metadata {
  const path = options.path.startsWith('/') ? options.path : `/${options.path}`;
  const title = textTitle(metadata.title);
  const description = metadata.description ?? 'Baza wiedzy dla właścicieli Chevrolet C/K, Tahoe, Suburban i GMC (1988–2000)';
  const canonical = typeof metadata.alternates?.canonical === 'string'
    ? metadata.alternates.canonical
    : `${SITE_URL}${path === '/' ? '' : path}`;
  const image = options.image ?? imageFor(path);
  const alt = options.imageAlt ?? `GMT400: ${title}`;
  const images = [{ url: image, width: 1200, height: 630, alt }];
  return {
    ...metadata,
    description,
    alternates: { ...metadata.alternates, canonical },
    openGraph: {
      type: options.type ?? 'website',
      locale: 'pl_PL',
      siteName: 'GMT400',
      url: canonical,
      title,
      description,
      images,
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images,
    },
  };
}
