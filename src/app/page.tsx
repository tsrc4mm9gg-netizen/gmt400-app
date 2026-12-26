import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import HomeHero from './HomeHero';
import JsonLd from './ui/JsonLd';
import { OBD_CODES } from '../lib/obd-codes';
import { DECISION_GUIDES } from '../lib/guide-index';
import { RPO_CATALOG } from '../lib/rpo-catalog';
import { TORQUE_ROWS } from '../lib/torque-gm';

const HOME_TITLE = 'GMT400: Chevrolet Tahoe, Suburban, Silverado i GMC Yukon';
const HOME_DESCRIPTION = `Polska baza GMT 400: diagnostyka objawów, ${DECISION_GUIDES.length} przewodników, ${OBD_CODES.length} kart OBD, ${RPO_CATALOG.length} kodów RPO, dekoder VIN i momenty dokręcania GM. Znajdź przyczynę usterki.`;

export const metadata: Metadata = {
  title: { absolute: HOME_TITLE },
  description: HOME_DESCRIPTION,
  openGraph: { type: 'website', locale: 'pl_PL', siteName: 'GMT400', title: HOME_TITLE, description: HOME_DESCRIPTION, url: 'https://www.gmt400.pl/' },
  alternates: { canonical: 'https://www.gmt400.pl/' },
};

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
      <JsonLd data={{ '@context': 'https://schema.org', '@type': 'WebSite', name: 'GMT400', url: 'https://www.gmt400.pl/', inLanguage: 'pl-PL', potentialAction: { '@type': 'SearchAction', target: 'https://www.gmt400.pl/szukaj?q={search_term_string}', 'query-input': 'required name=search_term_string' } }} />
      <HomeHero obdCount={OBD_CODES.length} rpoCount={RPO_CATALOG.length} torqueCount={TORQUE_ROWS.length} />
    </>
  );
}
