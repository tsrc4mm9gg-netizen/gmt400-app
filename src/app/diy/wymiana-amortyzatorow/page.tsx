import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumbs from '../../ui/Breadcrumbs';
import JsonLd from '../../ui/JsonLd';
import { faqPageJsonLd, howToJsonLdFromMetadata } from '../../../lib/structured-data';
import AccordionSection from '../../ui/AccordionSection';
import AffiliateBox from '../../ui/AffiliateBox';
import FAQ from '../../ui/FAQ';
import DiyGuideShortcut from '../../ui/DiyGuideShortcut';

import { buildMetadata } from '@/lib/seo';
import { amazonSearchHref, amazonRel } from '../../../lib/affiliate';

export const metadata: Metadata = buildMetadata({
  title: 'Wymiana amortyzatorów GMT400 — instrukcja krok po kroku',
  description: 'Jak wymienić amortyzatory w GMT400. Procedura, lista części.',
  alternates: { canonical: 'https://www.gmt400.pl/diy/wymiana-amortyzatorow' },
}, { path: '/diy/wymiana-amortyzatorow', type: 'article' });

const STEPS = [
  { step: 1, title: 'Przygotowanie', desc: 'Podnieś auto na podpory. Zdejmij koło (opcjonalnie, ułatwia dostęp).' },
  { step: 2, title: 'Odkręć górne mocowanie', desc: 'Odkręć nakrętkę górnego mocowania (pod maską lub w nadkolu).' },
  { step: 3, title: 'Odkręć dolne mocowanie', desc: 'Odkręć śrubę dolnego mocowania (przy wahaczu lub osi).' },
  { step: 4, title: 'Wyjmij amortyzator', desc: 'Wyciągnij stary amortyzator.' },
  { step: 5, title: 'Załóż nowy', desc: 'Załóż nowy amortyzator. Przykręć dolne, potem górne mocowanie.' },
  { step: 6, title: 'Dokręć', desc: 'Dokręć wszystkie śruby momentem. Załóż koło. Powtórz dla drugiego amortyzatora.' },
];

const faqItems = [
  {
    question: 'Jak rozpoznać zużyte amortyzatory?',
    answer: 'Objawy: auto nurkuje przy hamowaniu, kołysze się na zakrętach, nierównomierne zużycie opon, wycieki oleju.',
  },
  {
    question: 'Czy wymieniać parami?',
    answer: 'Tak, zawsze wymieniaj amortyzatory parami (oba przednie lub oba tylne).',
  },
];

export default function WymianaAmortyzatorowPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-8 pb-28 text-white">
      <Breadcrumbs items={[{ href: '/diy', label: 'DIY' }, { href: '/diy/wymiana-amortyzatorow', label: 'Wymiana amortyzatorów' }]} />
      {/* JSON-LD 1:1 z istniejących kroków (STEPS) i pytań (faqItems) tej procedury. */}
      <JsonLd data={howToJsonLdFromMetadata(metadata, '/diy/wymiana-amortyzatorow', STEPS)} />
      <JsonLd data={faqPageJsonLd(faqItems)} />
      <header className="mt-4">
        <p className="text-sm uppercase tracking-wide text-silver-400">DIY</p>
        <h1 className="mt-1 text-3xl font-bold">Wymiana amortyzatorów</h1>
        <p className="mt-3 text-neutral-300">
          Instrukcja wymiany amortyzatorów w GMT400. Wymieniaj zawsze parami.
        </p>
      </header>
      <DiyGuideShortcut slug="wymiana-amortyzatorow" />

      <div className="mt-6 rounded-xl border border-amber-500/30 bg-amber-950/20 p-4">
        <p className="text-sm text-amber-200">
          <strong>Trudność:</strong> Średnia | <strong>Czas:</strong> 1–2 godziny (para) | <strong>Narzędzia:</strong> podnośnik, klucze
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

        <AccordionSection title="Czego potrzebujesz" defaultOpen>
          <div className="rounded-lg border border-amber-500/30 bg-amber-950/20 p-4">
            <h3 className="font-semibold text-amber-300">Części</h3>
            <ul className="mt-2 list-inside list-disc text-sm text-neutral-300">
              <li>Amortyzatory (para)</li>
            </ul>
            <a
              href={amazonSearchHref('GMT400 shock absorber')}
              target="_blank"
              rel={amazonRel('de')}
              className="mt-4 inline-flex items-center gap-2 rounded-lg bg-amber-600 px-4 py-2 text-sm font-semibold text-white hover:bg-amber-500"
            >
              Szukaj amortyzatorów na Amazon.de ↗
            </a>
          </div>
          <div className="mt-4">
            <AffiliateBox
              title=""
              items={[
                { name: 'Amortyzatory GMT400', search: 'GMT400 shock absorber' },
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
