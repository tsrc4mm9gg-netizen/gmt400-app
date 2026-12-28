import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumbs from '../ui/Breadcrumbs';
import JsonLd from '../ui/JsonLd';
import KnowledgeCategory from '../KnowledgeCategory';
import GuideIndex from './GuideIndex';
import { DECISION_GUIDES, GUIDE_CATEGORIES, guideHref } from '../../lib/guide-index';
import { getListEntries, itemListJsonLd } from '../../lib/notion-entries';
import { OBD_CODES } from '../../lib/obd-codes';

import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: `Przewodniki GMT400 — ${DECISION_GUIDES.length} drzewek decyzyjnych: skrzynia, zapłon, hamulce, chłodzenie | Tahoe, Suburban`,
  description: 'Wszystkie przewodniki decyzyjne GMT400 w jednym miejscu: od objawu, przez pomiary z manuali GM, do rozwiązania. Skrzynia 4L60-E, zapłon Vortec, paliwo CSFI, hamulce i ABS, napęd 4x4, LS swap i więcej — plus wpisy z bazy wiedzy.',
  alternates: { canonical: 'https://www.gmt400.pl/poradniki' },
  openGraph: {
    type: 'website',
    locale: 'pl_PL',
    siteName: 'GMT400',
    url: 'https://www.gmt400.pl/poradniki',
    title: 'Przewodniki GMT400 — drzewka decyzyjne krok po kroku',
    description: `${DECISION_GUIDES.length} przewodników decyzyjnych dla Tahoe, Suburban, Silverado i innych GMT400: objaw → pomiary → rozwiązanie, z wartościami z manuali GM.`,
    images: ['/opengraph-image'],
  },
  twitter: { card: 'summary_large_image', images: ['/opengraph-image'] },
}, { path: '/poradniki', type: 'website' });

// Strona statyczna (build): indeks przewodników i lista wpisów Notion są w HTML
// (dla wyszukiwarek). Bez ISR — jak dotychczasowa strona kategorii /poradniki.
export const dynamic = 'force-static';
export const revalidate = false;

/**
 * Indeks /poradniki: najpierw przewodniki decyzyjne (drzewka), poniżej —
 * bez kasowania — dotychczasowa lista wpisów „Porada” z bazy Notion
 * (ta sama treść, te same linki /baza/[id], co wcześniej pod tym adresem).
 */
export default async function Page() {
  const items = await getListEntries();
  const notionTips = (items ?? []).filter(entry => entry.Typ === 'Porada');
  const guidesJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Przewodniki decyzyjne GMT400',
    url: 'https://www.gmt400.pl/poradniki',
    numberOfItems: DECISION_GUIDES.length,
    itemListElement: DECISION_GUIDES.map((guide, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: guide.treeTitle,
      url: `https://www.gmt400.pl${guideHref(guide)}`,
    })),
  };
  return (
    <div className="mx-auto min-h-screen w-full max-w-5xl px-4 py-6 pb-28 text-white sm:px-5 sm:py-10">
      <Breadcrumbs items={[{ label: 'Przewodniki' }]} />

      <div className="home-hero mt-3 overflow-hidden rounded-xl border border-white/15 px-5 py-6 shadow-[0_24px_60px_rgba(0,0,0,0.45)] sm:px-8 sm:py-8">
        <p className="text-xs font-bold uppercase tracking-[0.22em] text-silver-400" style={{ margin: 0 }}>
          Drzewka decyzyjne
        </p>
        <h1 className="mt-2 text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl" style={{ margin: '0.5rem 0 0' }}>
          Przewodniki <span className="text-silver-400">GMT400</span>
        </h1>
        <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-neutral-200">
          {DECISION_GUIDES.length} przewodników krok po kroku: zaczynasz od objawu, wybierasz pasującą
          odpowiedź i idziesz pomiarami z manuali GM aż do rozwiązania — z numerami części i momentami dokręcania.
        </p>
        <dl aria-label="Skala przewodników i kodów" className="mt-5 grid max-w-lg grid-cols-3 gap-2 text-center">
          {[
            [String(DECISION_GUIDES.length), 'przewodników'],
            [String(GUIDE_CATEGORIES.length), 'kategorii'],
            [String(OBD_CODES.length), 'kart kodów OBD'],
          ].map(([value, label]) => (
            <div key={label} className="flex min-w-0 flex-col rounded-lg border border-white/10 bg-[#0c1b30] px-1.5 py-3 sm:px-2">
              <dt className="order-2 mt-0.5 block whitespace-nowrap text-[9px] font-semibold uppercase leading-tight tracking-tight text-neutral-400 sm:text-[11px]">{label}</dt>
              <dd className="tech-num order-1 m-0 text-2xl font-extrabold tracking-tight text-silver-300">{value}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-4 text-sm text-neutral-300">
          Nie wiesz, od którego zacząć?{' '}
          <Link href="/diagnoza" className="font-semibold text-silver-300 underline underline-offset-4 hover:text-silver-200">
            Diagnoza objawów
          </Link>{' '}
          poprowadzi Cię od symptomu, a{' '}
          <Link href="/kody-obd" className="font-semibold text-silver-300 underline underline-offset-4 hover:text-silver-200">
            kody OBD ({OBD_CODES.length} kart)
          </Link>{' '}
          wyjaśnią każdy błąd ze skanera.
        </p>
      </div>

      <GuideIndex />

      <section aria-labelledby="wpisy-z-bazy" className="mt-14 border-t border-white/10 pt-8">
        <h2 id="wpisy-z-bazy" className="text-xl font-bold tracking-tight text-white sm:text-2xl">
          Wpisy z bazy wiedzy
        </h2>
        <p className="mt-1 max-w-prose text-sm leading-relaxed text-neutral-400">
          Porady z encyklopedii GMT400 — ta sama lista, która wcześniej była pod tym adresem.
          Każdy wpis ma własną stronę ze szczegółami, objawami i rozwiązaniem.
        </p>
        <KnowledgeCategory section="poradniki" initialItems={items} headingLevel={3} />
      </section>

      <JsonLd data={guidesJsonLd} />
      {notionTips.length > 0 && (
        <JsonLd data={itemListJsonLd('Poradniki GMT400', 'https://www.gmt400.pl/poradniki', notionTips)} />
      )}
    </div>
  );
}
