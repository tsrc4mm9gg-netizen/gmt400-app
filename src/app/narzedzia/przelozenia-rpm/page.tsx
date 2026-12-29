import type { Metadata } from 'next';
import Link from 'next/link';
import { buildMetadata } from '@/lib/seo';
import { SITE_ORGANIZATION } from '../../../lib/structured-data';
import GearRatioCalculator from './GearRatioCalculator';

const title = 'Kalkulator przełożeń i RPM — prędkość z opony, biegu i mostu';
const description =
  'Policz prędkość GMT400 z obrotów silnika, średnicy opony, przełożenia biegu i mostu. Porównaj konfigurację obecną z planowaną, w km/h i mph.';
const url = 'https://www.gmt400.pl/narzedzia/przelozenia-rpm';

export const metadata: Metadata = buildMetadata(
  {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { type: 'website', locale: 'pl_PL', siteName: 'GMT400', title, description, url },
    twitter: { card: 'summary', title, description },
  },
  { path: '/narzedzia/przelozenia-rpm', type: 'website' },
);

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: 'Kalkulator przełożeń i RPM GMT400',
  description,
  url,
  inLanguage: 'pl-PL',
  applicationCategory: 'UtilitiesApplication',
  operatingSystem: 'Web',
  author: SITE_ORGANIZATION,
  publisher: SITE_ORGANIZATION,
};

export default function GearRatioPage() {
  return (
    <div className="mx-auto w-full max-w-4xl min-w-0 space-y-4 p-4">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <section className="rounded-lg border border-white/10 bg-[#0c1b30] p-5">
        <Link href="/narzedzia" className="inline-flex min-h-11 items-center text-sm font-semibold text-amber-300 underline underline-offset-2">
          ← Narzędzia GMT400
        </Link>
        <h1 className="text-2xl font-semibold text-neutral-100">Kalkulator przełożeń i RPM</h1>
        <p className="mt-1 max-w-prose text-sm leading-relaxed text-neutral-300">
          Jaką prędkość osiągniesz przy danych obrotach silnika? Wpisz średnicę opony, przełożenie biegu
          i przełożenie mostu — osobno dla konfiguracji obecnej i planowanej. Wynik zobaczysz w km/h i mph.
        </p>
        <div className="mt-5">
          <GearRatioCalculator />
        </div>
      </section>

      <section className="rounded-lg border border-white/10 bg-[#0c1b30] p-5" aria-labelledby="gear-note">
        <h2 id="gear-note" className="text-base font-semibold text-neutral-100">Jak czytać wynik</h2>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-relaxed text-neutral-300">
          <li>Obliczenie jest teoretyczne: zakłada zapięty lockup konwertera, bez poślizgu, i nominalną średnicę opony bez ugięcia pod obciążeniem.</li>
          <li>Przy napędzie 4x4 przełożenia przodu i tyłu oraz średnice kół muszą być zgodne — kalkulator liczy jeden tor napędowy i nie sprawdza tej zgodności.</li>
          <li>Po zmianie opony lub mostu prędkościomierz może wskazywać inaczej niż rzeczywista prędkość. Kalibrację licznika dla roczników 1988–1995 opisuje{' '}
            <Link href="/poradniki/drac-vssb#kalkulator-dip" className="font-semibold text-amber-300 underline underline-offset-2">
              kalkulator DIP DRAC/VSSB
            </Link>
            , a średnicę koła z rozmiaru opony policzysz w{' '}
            <Link href="/narzedzia/kalkulatory" className="font-semibold text-amber-300 underline underline-offset-2">
              kalkulatorze opon
            </Link>
            .
          </li>
        </ul>
        <p className="mt-3 text-sm text-neutral-300">
          Opracowanie: <Link href="/o-projekcie" className="font-semibold text-amber-300 underline underline-offset-2">Redakcja GMT400.pl</Link>
        </p>
      </section>
    </div>
  );
}
