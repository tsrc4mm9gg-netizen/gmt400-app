import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumbs from '../ui/Breadcrumbs';
import EntryBadges from '../ui/EntryBadges';
import SilnikiFilter from './SilnikiFilter';
import { ENGINE_CARDS, GEARBOX_CARDS, gearboxCardHref } from '../../lib/powertrain-cards';
import { CHECK_NOTE } from '../../lib/verified-specs';
import AffiliateBox from '../ui/AffiliateBox';

export const dynamic = 'force-static';
export const revalidate = false;

import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Silniki i skrzynie GMT400 — karty silników i skrzyń biegów',
  description: 'Karty wszystkich silników GMT400 (4.3 V6, 5.0/5.7/7.4 V8, 6.2 i 6.5 diesel) i skrzyń biegów (TH400, 700R4, 4L60-E, 4L80-E, SM465, NV3500, NV4500): RPO, lata, moc, przełożenia, płyny, części i diagnoza.',
  alternates: { canonical: 'https://www.gmt400.pl/silniki' },
  openGraph: {
    type: 'website', locale: 'pl_PL', url: '/silniki',
    title: 'Silniki i skrzynie GMT400 — karty silników i skrzyń biegów',
    description: 'RPO, lata, moc, przełożenia, płyny, zweryfikowane części i linki do diagnozy dla każdego silnika i skrzyni GMT400.',
  },
}, { path: '/silniki', type: 'website' });

export default function SilnikiPage() {
  const tiles = ENGINE_CARDS.map(card => ({
    slug: card.slug,
    name: card.spec.name,
    rpo: card.spec.rpo,
    years: card.spec.years,
    output: card.spec.output,
    fuel: card.fuel,
    fuelLabel: card.fuelLabel,
    feed: card.feed,
    verdict: card.verdict,
  }));

  return (
    <div className="mx-auto min-h-screen max-w-5xl bg-transparent px-4 py-6 pb-28 text-white sm:px-5 sm:py-10">
      <Breadcrumbs items={[{ label: 'Silniki i skrzynie' }]} />

      <header className="premium-card mt-3 p-4 sm:p-6">
        <p className="text-xs font-semibold uppercase tracking-widest text-silver-400">Silniki i skrzynie GMT400</p>
        <h1 className="mt-1 text-3xl font-bold sm:text-4xl">Karty silników i skrzyń biegów</h1>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-neutral-300">
          Każdy silnik i każda skrzynia GMT400 na osobnej karcie: kod RPO, lata, moc lub przełożenia,
          modele, płyny, zweryfikowane części i linki do diagnozy. Zacznij od kodu RPO z naklejki w schowku.
        </p>
        <div className="mt-3">
          <EntryBadges
            label="Zakres kart silników i skrzyń"
            badges={[
              { label: `Silniki: ${ENGINE_CARDS.length}`, tone: 'accent' },
              { label: `Skrzynie: ${GEARBOX_CARDS.length}`, tone: 'accent' },
              { label: 'Lata: 1988–2002' },
            ]}
          />
        </div>
      </header>

      <section aria-labelledby="silniki-title" className="mt-8">
        <h2 id="silniki-title" className="text-2xl font-semibold">Silniki</h2>
        <SilnikiFilter tiles={tiles} />
      </section>

      <section aria-labelledby="skrzynie-title" className="mt-10">
        <h2 id="skrzynie-title" className="text-2xl font-semibold">Skrzynie biegów</h2>
        <p className="mt-1 max-w-3xl text-sm leading-relaxed text-neutral-300">
          Karty automatów i manuali z przełożeniami, płynem i rozpoznaniem po RPO oraz misce oleju.
          Punkty zmiany biegów 4L60-E i 4L80-E opisuje osobna strona:{' '}
          <Link href="/skrzynie" className="inline-flex min-h-11 items-center rounded px-1 font-semibold text-silver-300 underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-silver-400">
            Punkty zmiany biegów 4L60-E i 4L80-E
          </Link>
        </p>
        <ul className="mt-3 grid gap-3 sm:grid-cols-2" data-testid="gearbox-tiles">
          {GEARBOX_CARDS.map(card => (
            <li key={card.slug}>
              <Link
                href={gearboxCardHref(card)}
                aria-label={`Karta skrzyni ${card.name}, RPO ${card.rpo}, lata ${card.years}`}
                className="premium-card block h-full min-h-11 p-4 hover:border-silver-600/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-silver-400 sm:p-5"
              >
                <span className="text-lg font-semibold text-white">{card.name}</span>
                <span className="mt-2 block">
                  <EntryBadges
                    label={`Dane skrzyni ${card.name}`}
                    badges={[
                      { label: `RPO: ${card.rpo}`, tone: 'accent' },
                      { label: `Lata: ${card.years}` },
                      { label: card.kindLabel },
                    ]}
                  />
                </span>
                <span className="mt-3 block text-sm leading-relaxed text-neutral-300">{card.verdict}</span>
                <span className="mt-3 block text-sm font-semibold text-silver-300">Otwórz kartę skrzyni →</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <AffiliateBox
        title="Części i płyny do obsługi silnika"
        items={[
          { name: 'Filtr oleju ACDelco PF52', search: 'ACDelco PF52' },
          { name: 'Świece ACDelco 41-932 (Vortec)', search: 'ACDelco 41-932' },
          { name: 'Olej silnikowy 5W-30', search: '5W-30 engine oil' },
          { name: 'Filtr powietrza ACDelco A1300C', search: 'ACDelco A1300C' },
        ]}
      />

      <p className="mt-8 rounded-xl border border-silver-600/40 bg-neutral-950 p-4 text-sm text-neutral-200">
        ⚠ {CHECK_NOTE} Kod silnika i skrzyni (RPO) znajdziesz na naklejce Service Parts Identification w schowku,
        a znaczenie kodów sprawdzisz w{' '}
        <Link href="/narzedzia/rpo" className="inline-flex min-h-11 items-center rounded px-1 font-semibold text-silver-300 underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-silver-400">
          dekoderze RPO
        </Link>{' '}
        i{' '}
        <Link href="/vin" className="inline-flex min-h-11 items-center rounded px-1 font-semibold text-silver-300 underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-silver-400">
          dekoderze VIN
        </Link>.
      </p>
    </div>
  );
}
