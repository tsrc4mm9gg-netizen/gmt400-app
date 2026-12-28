import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumbs from '../../ui/Breadcrumbs';
import JsonLd from '../../ui/JsonLd';
import { faqPageJsonLd, howToJsonLdFromMetadata } from '../../../lib/structured-data';
import AccordionSection from '../../ui/AccordionSection';
import AffiliateBox from '../../ui/AffiliateBox';
import FAQ from '../../ui/FAQ';
import DiyGuideShortcut from '../../ui/DiyGuideShortcut';
import { BeltDiagram } from '../../schematy/Pr16Tables';

import { buildMetadata } from '@/lib/seo';
import { amazonSearchHref, amazonRel } from '../../../lib/affiliate';

export const metadata: Metadata = buildMetadata({
  title: 'Wymiana paska wielorowkowego GMT400 — instrukcja krok po kroku',
  description: 'Jak wymienić pasek wielorowkowy (serpentine) w GMT400: schemat prowadzenia wg silnika z manuali GM, procedura 1996 i 1999, lista części.',
  alternates: { canonical: 'https://www.gmt400.pl/diy/wymiana-paska-klinowego' },
}, { path: '/diy/wymiana-paska-klinowego', type: 'article' });

const STEPS = [
  { step: 1, title: 'Przygotowanie', desc: 'Odłącz minus akumulatora. Zrób zdjęcie schematu prowadzenia paska (naklejka na masce lub silniku).' },
  { step: 2, title: 'Odciąż napinacz', desc: '1999 (SM 1999): napęd 3/8" na napinacz, obrót przeciwnie do ruchu wskazówek zegara. 1996 (SM 1996 6B-35): 1/2" breaker na śrubę osi rolki napinacza. Nie pozwól napinaczowi „strzelić” w pozycję swobodną.' },
  { step: 3, title: 'Zdejmij pasek', desc: 'Zdejmij pasek ze wszystkich kół. Sprawdź stan kół (luzy, hałasy).' },
  { step: 4, title: 'Załóż nowy pasek', desc: 'Załóż pasek najpierw na wszystkie koła oprócz napinacza, na końcu na napinacz (SM 1999). Rowki paska muszą pasować do rowków kół; koła oznaczone [gł] pracują gładką stroną.' },
  { step: 5, title: 'Zwolnij napinacz powoli', desc: 'Zwolnij napinacz powoli i sprawdź osadzenie paska w rowkach każdego koła. Porównaj prowadzenie z naklejką pod maską swojego auta.' },
  { step: 6, title: 'Test', desc: 'Podłącz akumulator. Uruchom silnik. Sprawdź, czy pasek nie piszczy i nie spada.' },
];

const faqItems = [
  {
    question: 'Jak rozpoznać zużyty pasek?',
    answer: 'Objawy: pęknięcia, postrzępienia, piszczenie przy uruchamianiu, ślizganie się.',
  },
  {
    question: 'Jak często wymieniać pasek?',
    answer: 'Co 60 000–100 000 km lub co 4–6 lat. Sprawdzaj przy każdej wymianie oleju.',
  },
];

export default function WymianaPaskaKlinowegoPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-8 pb-28 text-white">
      <Breadcrumbs items={[{ href: '/diy', label: 'DIY' }, { href: '/diy/wymiana-paska-klinowego', label: 'Wymiana paska klinowego' }]} />
      {/* JSON-LD 1:1 z istniejących kroków (STEPS) i pytań (faqItems) tej procedury. */}
      <JsonLd data={howToJsonLdFromMetadata(metadata, '/diy/wymiana-paska-klinowego', STEPS)} />
      <JsonLd data={faqPageJsonLd(faqItems)} />
      <header className="mt-4">
        <p className="text-sm uppercase tracking-wide text-silver-400">DIY</p>
        <h1 className="mt-1 text-3xl font-bold">Wymiana paska wielorowkowego</h1>
        <p className="mt-3 text-neutral-300">
          Instrukcja wymiany paska wielorowkowego (serpentine) w GMT400 wg manuali GM 1996 i 1999. Pasek napędza alternator, pompę wody, wspomaganie, sprężarkę A/C i rolki — dokładny układ zależy od silnika i wyposażenia, wybierz wariant na schemacie poniżej.
        </p>
      </header>
      <DiyGuideShortcut slug="wymiana-paska-klinowego" />

      <div className="mt-6 rounded-xl border border-amber-500/30 bg-amber-950/20 p-4">
        <p className="text-sm text-amber-200">
          <strong>Trudność:</strong> Łatwa | <strong>Czas:</strong> 15–30 minut | <strong>Narzędzia:</strong> klucz do napinacza
        </p>
      </div>

      <div className="mt-6">
        <AccordionSection title="Procedura krok po kroku" defaultOpen>
          <ol className="space-y-4">
            {STEPS.map(s => (
              <li key={s.step} className="rounded-lg border border-white/10 bg-neutral-800 p-3">
                <div className="flex items-center gap-3">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-silver-600 text-sm font-bold text-neutral-950">{s.step}</span>
                  <h3 className="font-semibold text-silver-200">{s.title}</h3>
                </div>
                <p className="mt-2 text-sm text-neutral-300">{s.desc}</p>
              </li>
            ))}
          </ol>
        </AccordionSection>

        <AccordionSection title="Schemat — prowadzenie paska wg silnika" defaultOpen>
          <BeltDiagram />
          <p className="mt-3 text-sm text-neutral-300">Ten sam schemat jest też w dziale <Link href="/schematy#pasek-wielorowkowy" className="font-semibold text-silver-300 underline">Schematy — pasek wielorowkowy</Link>.</p>
        </AccordionSection>

        <AccordionSection title="Czego potrzebujesz" defaultOpen>
          <div className="rounded-lg border border-amber-500/30 bg-amber-950/20 p-4">
            <h3 className="font-semibold text-amber-300">Części</h3>
            <ul className="mt-2 list-inside list-disc text-sm text-neutral-300">
              <li>Pasek wielorowkowy (długość wg silnika i wyposażenia — manuale w sekcji paska jej nie podają, sprawdź naklejkę/stary pasek)</li>
              <li>Napinacz (opcjonalnie)</li>
            </ul>
            <a
              href={amazonSearchHref('GMT400 serpentine belt')}
              target="_blank"
              rel={amazonRel('de')}
              className="mt-4 inline-flex items-center gap-2 rounded-lg bg-amber-600 px-4 py-2 text-sm font-semibold text-white hover:bg-amber-500"
            >
              Szukaj paska na Amazon.de ↗
            </a>
          </div>
          <div className="mt-4">
            <AffiliateBox
              title=""
              items={[
                { name: 'Pasek klinowy GMT400', search: 'GMT400 serpentine belt' },
                { name: 'Napinacz paska', search: 'GMT400 belt tensioner' },
              ]}
            />
          </div>
        </AccordionSection>

        <AccordionSection title="Częste pytania">
          <FAQ items={faqItems} />
        </AccordionSection>
      </div>

      <p className="mt-6 text-sm text-neutral-400">
        <Link href="/diy" className="text-silver-400 hover:underline">← Wróć do DIY</Link>
      </p>
    </div>
  );
}
