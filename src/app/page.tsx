import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import HomeHero from './HomeHero';
import JsonLd from './ui/JsonLd';
import { OBD_CODES } from '../lib/obd-codes';
import { DECISION_GUIDES } from '../lib/guide-index';
import { RPO_CATALOG } from '../lib/rpo-catalog';
import { TORQUE_ROWS } from '../lib/torque-gm';
import { HOME_FAQ } from '../lib/home-faq';

const HOME_TITLE = 'GMT400: Chevrolet Tahoe, Suburban, Silverado i GMC Yukon';
const HOME_DESCRIPTION = `Polska baza GMT 400 (Tahoe, Suburban, Silverado): diagnostyka objawów, ${DECISION_GUIDES.length} przewodników, ${OBD_CODES.length} kart OBD, ${RPO_CATALOG.length} kodów RPO, dekoder VIN, momenty GM i DIY.`;

import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: { absolute: HOME_TITLE },
  description: HOME_DESCRIPTION,
  openGraph: { type: 'website', locale: 'pl_PL', siteName: 'GMT400', title: HOME_TITLE, description: HOME_DESCRIPTION, url: 'https://www.gmt400.pl/' },
  alternates: { canonical: 'https://www.gmt400.pl/' },
}, { path: '/', type: 'website' });

// Stare linki typu /?tab=diy kierujemy do nowych podstron, żeby strona główna została krótka.
const LEGACY_TABS: Record<string, string> = {
  vin: '/vin',
  modele: '/modele',
  diy: '/diy',
  diy_content: '/diy',
  diycontent: '/diy',
  usterki: '/usterki',
  kody: '/kody-obd',
  schematy: '/schematy',
};

export default async function Page({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const params = await searchParams;
  const tab = typeof params.tab === 'string' ? params.tab : '';
  if (tab) redirect(LEGACY_TABS[tab] ?? `/baza?tab=${encodeURIComponent(tab)}`);
  return (
    <>
      <JsonLd data={{ '@context': 'https://schema.org', '@type': 'WebSite', name: 'GMT400', url: 'https://www.gmt400.pl/', inLanguage: 'pl-PL', publisher: { '@type': 'Organization', name: 'GMT400.pl', url: 'https://www.gmt400.pl/' }, potentialAction: { '@type': 'SearchAction', target: 'https://www.gmt400.pl/szukaj?q={search_term_string}', 'query-input': 'required name=search_term_string' } }} />
      <JsonLd data={{ '@context': 'https://schema.org', '@type': 'Organization', name: 'GMT400.pl', url: 'https://www.gmt400.pl/', description: 'Polska encyklopedia Chevrolet i GMC GMT400 1988–2000: diagnostyka, poradniki DIY, kody OBD i RPO, dekoder VIN oraz dane serwisowe GM.' }} />
      <JsonLd data={{ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: HOME_FAQ.map(item => ({ '@type': 'Question', name: item.q, acceptedAnswer: { '@type': 'Answer', text: item.a } })) }} />
      <HomeHero obdCount={OBD_CODES.length} rpoCount={RPO_CATALOG.length} torqueCount={TORQUE_ROWS.length} />
    </>
  );
}
