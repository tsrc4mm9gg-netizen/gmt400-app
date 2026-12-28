import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumbs from '../ui/Breadcrumbs';
import FAQ from '../ui/FAQ';
import AccordionSection from '../ui/AccordionSection';
import KatalogCzesciClient from './KatalogCzesciClient';
import { CATALOG_CATEGORIES, CATALOG_PRODUCT_COUNT } from '../../lib/katalog-czesci';

import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Katalog części GMT400 — filtry, płyny, hamulce, narzędzia i diagnostyka',
  description: 'Jeden katalog części GMT400 (dawniej Eksploatacja i Polecane): filtry, płyny, zapłon, chłodzenie, hamulce, zawieszenie, oświetlenie, diagnostyka i narzędzia. Linki do produktów lub wyszukiwania po numerze części.',
  alternates: { canonical: 'https://www.gmt400.pl/katalog-czesci' },
  openGraph: {
    type: 'website',
    locale: 'pl_PL',
    siteName: 'GMT400',
    url: 'https://www.gmt400.pl/katalog-czesci',
    title: 'Katalog części GMT400',
    description: 'Części eksploatacyjne i polecane produkty w jednym miejscu — z numerami i pasowaniem.',
  },
}, { path: '/katalog-czesci', type: 'website' });

// Wskazówki zakupu i FAQ przeniesione bez zmian z dawnej strony /eksploatacja.
const TIPS = [
  { title: 'Przed zakupem', tip: 'Sprawdź numer części w instrukcji lub na starej części. Użyj dekoder VIN, aby poznać rocznik i silnik. Sprawdź pasowanie na Amazonie.' },
  { title: 'Przy zakupie', tip: 'Porównaj ceny na Amazon.de i Allegro. Sprawdź opinie. Zamów z wyprzedzeniem — dostawa może trwać kilka dni.' },
  { title: 'Po zakupie', tip: 'Sprawdź, czy część pasuje przed montażem. Zachowaj paragon. Zapisz numer części na przyszłość.' },
];

const faqItems = [
  {
    question: 'Jakie części eksploatacyjne wymieniać regularnie?',
    answer: 'Co 5000–10000 km: olej i filtr oleju. Co 15000–30000 km: filtr powietrza, filtr paliwa, świece. Co 30000–60000 km: filtr ATF, płyn hamulcowy, płyn chłodniczy. Wycieraczki i żarówki wymieniaj w razie potrzeby.',
  },
  {
    question: 'Czy części ACDelco są oryginalne?',
    answer: 'ACDelco to marka części GM. Linia Gold/Professional to wysokiej jakości zamienniki spełniające specyfikacje GM. Są tańsze od oryginalnych GM, ale zachowują wysoką jakość.',
  },
  {
    question: 'Gdzie kupić części do GMT400 w Polsce?',
    answer: 'Amazon.de (szybka dostawa), Allegro, sklepy z częściami amerykańskimi. Numery GM są uniwersalne — można zamawiać z USA lub Europy.',
  },
  {
    question: 'Jak sprawdzić, czy część pasuje do mojego auta?',
    answer: 'Sprawdź numer części w instrukcji lub na starej części. Użyj dekoder VIN na stronie, aby poznać rocznik i silnik. Przy zakupie na Amazonie sprawdź listę kompatybilnych pojazdów.',
  },
];

export default function KatalogCzesciPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-8 pb-28">
      <Breadcrumbs items={[{ label: 'Katalog części' }]} />
      <header className="premium-card mt-4 p-5 sm:p-6">
        <h1 className="text-2xl font-bold text-white">Katalog części GMT400</h1>
        <p className="mt-2 text-sm leading-6 text-neutral-300">
          {CATALOG_PRODUCT_COUNT} produktów w {CATALOG_CATEGORIES.length} kategoriach — dawne strony
          „Eksploatacja” i „Polecane” połączone w jedno miejsce, bez duplikatów. Linki prowadzą do
          produktów lub wyszukiwania po numerze części na Amazon.de i mogą być afiliacyjne — nie płacisz więcej.
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          <Link href="/narzedzia/czesci" className="inline-flex min-h-11 items-center rounded-full bg-amber-600 px-4 text-sm font-semibold text-white transition hover:bg-amber-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400">
            Sprawdź pasowanie do swojego auta →
          </Link>
          <Link href="/poradniki/zamiennosc" className="inline-flex min-h-11 items-center rounded-full border border-white/25 px-4 text-sm font-medium text-silver-200 transition hover:border-silver-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-silver-400">
            Zamienność części — drzewko
          </Link>
          <Link href="/poradniki/gdzie-kupic" className="inline-flex min-h-11 items-center rounded-full border border-white/25 px-4 text-sm font-medium text-silver-200 transition hover:border-silver-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-silver-400">
            Gdzie kupić — drzewko
          </Link>
        </div>
      </header>

      <section aria-label="Kategorie katalogu części" className="premium-paper mt-6 rounded-3xl px-4 py-5 sm:px-5">
        <KatalogCzesciClient />

        <div className="mt-8">
          <AccordionSection title="Wskazówki zakupu">
            <div className="space-y-3">
              {TIPS.map(item => (
                <div key={item.title} className="premium-card p-4">
                  <h3 className="font-semibold text-silver-200">{item.title}</h3>
                  <p className="mt-1 text-sm text-neutral-300">{item.tip}</p>
                </div>
              ))}
            </div>
          </AccordionSection>
          <AccordionSection title="Częste pytania">
            <FAQ items={faqItems} />
          </AccordionSection>
        </div>
      </section>
    </div>
  );
}
