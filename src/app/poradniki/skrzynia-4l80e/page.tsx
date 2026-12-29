import type { Metadata } from 'next';
import Link from 'next/link';
import AccordionSection from '../../ui/AccordionSection';
import Breadcrumbs from '../../ui/Breadcrumbs';
import EntryBadges from '../../ui/EntryBadges';
import FAQ from '../../ui/FAQ';
import GuideGraphic from '../../ui/GuideGraphic';
import GuideTree from '../../ui/GuideTree';
import JsonLd from '../../ui/JsonLd';
import { amazonLinkLabel, amazonRel } from '../../../lib/affiliate';
import { partHref, toolHref } from '../../../lib/guide-tree';
import { SKRZYNIA_4L80E_GRAPHICS, SKRZYNIA_4L80E_NODES, SKRZYNIA_4L80E_PARTS, SKRZYNIA_4L80E_START, SKRZYNIA_4L80E_TOOLS, SKRZYNIA_4L80E_VALUES } from '../../../lib/skrzynia-4l80e-guide';

export const dynamic = 'force-static';
export const revalidate = false;

import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Skrzynia 4L80-E GMT400 — identyfikacja, płyn, objawy i kody',
  description: 'Skrzynia 4L80-E (RPO MT1) GMT400: kontra 4L60-E, DEXRON-III 7,3 l z miski, tylko 2. bieg w trybie awaryjnym, solenoidy, TCC, kody P07xx/P18xx.',
  alternates: { canonical: 'https://www.gmt400.pl/poradniki/skrzynia-4l80e' },
  openGraph: { type: 'website', locale: 'pl_PL', siteName: 'GMT400', url: 'https://www.gmt400.pl/poradniki/skrzynia-4l80e', title: 'Skrzynia 4L80-E GMT400 — identyfikacja, płyn, objawy i kody', description: 'Skrzynia 4L80-E (RPO MT1) GMT400: kontra 4L60-E, DEXRON-III 7,3 l z miski, tylko 2. bieg w trybie awaryjnym, solenoidy, TCC, kody P07xx/P18xx.' },
}, { path: '/poradniki/skrzynia-4l80e', type: 'article' });

const faqItems = [
  { question: 'Po czym poznać 4L80-E?', answer: 'Kod RPO MT1 na naklejce SPID i miska na 17 śrub; 4L60-E ma RPO M30 i 16 śrub miski wg karty serwisu.' },
  { question: 'Ile płynu schodzi z miski 4L80-E?', answer: 'Ok. 7,3 l z ok. 12,8 l całości; płyn DEXRON-III wg manuala GM 1999 (s. 7-242). Poziom sprawdzaj na gorąco 82–93 °C.' },
  { question: 'Dlaczego jedzie tylko na 2. biegu?', answer: 'Oba solenoidy zmiany bez zasilania zostawiają 2. bieg przy maksymalnym ciśnieniu i bez TCC (Technician Guide 1998, s. 39). Najpierw bezpiecznik, złącze i wiązka.' },
];

export default function Page() {
  const nodeCount = Object.keys(SKRZYNIA_4L80E_NODES).length;
  const jsonLd = { '@context': 'https://schema.org', '@type': 'HowTo', author: { '@type': 'Organization', '@id': 'https://www.gmt400.pl/#organization', name: 'Redakcja GMT400.pl', url: 'https://www.gmt400.pl/o-projekcie' }, publisher: { '@type': 'Organization', '@id': 'https://www.gmt400.pl/#organization', name: 'Redakcja GMT400.pl', url: 'https://www.gmt400.pl/o-projekcie' },  name: 'Skrzynia 4L80-E GMT400 — identyfikacja, płyn, objawy i kody', description: metadata.description, url: 'https://www.gmt400.pl/poradniki/skrzynia-4l80e', step: [{ '@type': 'HowToStep', name: 'Wybierz temat lub objaw', text: 'Identyfikacja, serwis, objawy albo kody.' }, { '@type': 'HowToStep', name: 'Wykonaj testy ze źródeł GM', text: 'Poziom ATF na gorąco, kody, rezystancje, ciśnienie liniowe, miska.' }, { '@type': 'HowToStep', name: 'Napraw wskazane źródło', text: 'Serwis, elektryka albo remont wg odczytu z miski.' }] };
  return (
    <div className="mx-auto min-h-screen max-w-5xl bg-transparent px-4 py-6 pb-28 text-white sm:px-5 sm:py-10">
      <Breadcrumbs items={[{ label: 'Przewodniki', href: '/poradniki' }, { label: 'Skrzynia 4L80-E' }]} />
      <header className="premium-card mt-3 p-4 sm:p-6">
        <p className="text-xs font-semibold uppercase tracking-widest text-silver-400">Przewodnik krok po kroku · drzewko decyzyjne</p>
        <h1 className="mt-1 text-3xl font-bold sm:text-4xl">Skrzynia 4L80-E — cięższy automat GMT400</h1>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-neutral-300">Ślizga się, jedzie tylko na drugim biegu, kopie przy zmianach albo nie wiesz, czy to 4L80-E czy 4L60-E? Wybierz kafelek i idź testami z manuala GM: identyfikacją po RPO MT1 i 17 śrubach miski, poziomem ATF na gorąco, kodami, elektryką solenoidów i ciśnieniem liniowym.</p>
        <div className="mt-3"><EntryBadges label="Zakres przewodnika Skrzynia 4L80-E" badges={[{ label: `Węzły drzewka: ${nodeCount}`, tone: 'accent' }, { label: 'RPO MT1 · 2500/3500', tone: 'accent' }, { label: 'DEXRON-III · 7,3 l z miski' }, { label: 'Źródła: manual GM 1999 tom 3' }]} /></div>
        <ul className="mt-4 flex flex-wrap gap-2 text-xs">
          {[['/skrzynie/4l80-e', 'Karta skrzyni 4L80-E'], ['/poradniki/skrzynia-4l60e', 'Przewodnik 4L60-E'], ['/poradniki/skrzynie-swapy', 'Skrzynie i swapy'], ['/kody-obd/p0748', 'Kod P0748'], ['/kody-obd/p1860', 'Kod P1860'], ['/diagnoza', 'Diagnoza objawów'], ['/momenty-dokrecania', 'Momenty dokręcania'], ['/pojemnosci', 'Pojemności i płyny']].map(([href, label]) => (<li key={href}><Link href={href} className="inline-flex min-h-11 items-center rounded-md border border-white/15 bg-white/5 px-3 py-1.5 font-semibold text-neutral-200 transition hover:border-amber-400/60 hover:text-amber-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400">{label}</Link></li>))}
        </ul>
      </header>
      <div className="mt-6"><GuideTree nodes={SKRZYNIA_4L80E_NODES} startId={SKRZYNIA_4L80E_START} parts={SKRZYNIA_4L80E_PARTS} tools={SKRZYNIA_4L80E_TOOLS} graphics={SKRZYNIA_4L80E_GRAPHICS} /></div>
      
      <section aria-labelledby="grafiki-skrzynia-4l80e" className="mt-10">
        <h2 id="grafiki-skrzynia-4l80e" className="text-2xl font-semibold">Rysunki techniczne</h2>
        <p className="mt-1 max-w-prose text-sm text-neutral-300">Plansze blueprint w stylu serwisu; to schematy poglądowe, nie zdjęcia — legenda pod każdą grafiką.</p>
        <div className="mt-4 grid gap-4 md:grid-cols-2">{Object.values(SKRZYNIA_4L80E_GRAPHICS).map(g => <GuideGraphic key={g.id} graphic={g} />)}</div>
      </section>
      <section aria-labelledby="wartosci-skrzynia-4l80e" className="mt-10">
        <h2 id="wartosci-skrzynia-4l80e" className="text-2xl font-semibold">Wartości zweryfikowane ze źródłami</h2>
        <div className="mt-4 overflow-x-auto rounded-xl border border-white/10 bg-[#0c1b30]">
          <table className="w-full min-w-[460px] text-left text-sm">
            <thead><tr className="border-b border-white/10 bg-white/5 text-xs uppercase tracking-wide text-neutral-400"><th scope="col" className="px-4 py-2.5">Parametr</th><th scope="col" className="px-4 py-2.5">Wartość</th><th scope="col" className="px-4 py-2.5">Źródło</th></tr></thead>
            <tbody>{SKRZYNIA_4L80E_VALUES.map(v => (<tr key={v.label} className="border-b border-white/5 last:border-0"><th scope="row" className="px-4 py-2.5 font-medium text-neutral-200">{v.label}</th><td className="tech-num px-4 py-2.5 font-semibold text-amber-200">{v.value}</td><td className="px-4 py-2.5 text-xs text-neutral-400">{v.source}</td></tr>))}</tbody>
          </table>
        </div>
      </section>
      <section aria-labelledby="czesci-skrzynia-4l80e" className="mt-10">
        <h2 id="czesci-skrzynia-4l80e" className="text-2xl font-semibold">Części i narzędzia — numery klikalne</h2>
        <p className="mt-1 max-w-prose text-sm text-neutral-300">Linki do Amazon.de (tag afiliacyjny tylko po ustawieniu go dla rynku DE) do wyszukiwania na Amazonie; konkretnych produktów i cen nie pokazujemy bez weryfikacji. Dobór potwierdź po VIN i roczniku.</p>
        <ul className="mt-4 space-y-2.5" data-testid="skrzynia-4l80e-parts-all">
          {SKRZYNIA_4L80E_PARTS.map(part => (<li key={part.id} className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-neutral-300"><a href={partHref(part)} target="_blank" rel={amazonRel('de')} className="inline-flex min-h-11 items-center gap-1 rounded-md border border-amber-500/40 bg-amber-600/10 px-3 py-1.5 text-xs font-semibold text-amber-300">{part.number} <span className="font-normal opacity-70">{amazonLinkLabel(part)}</span> <span aria-hidden="true" className="opacity-60">↗</span></a><span>{part.name} — {part.fitment}{part.note ? <span className="block text-xs text-neutral-400">{part.note}</span> : null}</span></li>))}
        </ul>
        <ul className="mt-4 flex flex-wrap gap-2" data-testid="skrzynia-4l80e-tools-all">
          {SKRZYNIA_4L80E_TOOLS.map(tool => (<li key={tool.name}><a href={toolHref(tool)} target="_blank" rel={amazonRel('de')} title={tool.note} className="inline-flex min-h-11 items-center gap-1 rounded-md border border-amber-500/40 bg-amber-600/10 px-3 py-1.5 text-xs font-semibold text-amber-300">{tool.name} <span className="font-normal opacity-70">{amazonLinkLabel({ search: tool.search })}</span> <span aria-hidden="true" className="opacity-60">↗</span></a></li>))}
        </ul>
      </section>
      <section aria-labelledby="mapa-skrzynia-4l80e" className="mt-10">
        <h2 id="mapa-skrzynia-4l80e" className="text-2xl font-semibold">Mapa drzewka</h2>
        <ul className="mt-4 grid gap-2 sm:grid-cols-2">{Object.values(SKRZYNIA_4L80E_NODES).map(n => (<li key={n.id} className="rounded-xl border border-white/10 bg-[#0c1b30] px-4 py-3"><p className="m-0 text-sm font-semibold text-neutral-100"><span className="tech-num mr-2 text-xs text-amber-300">{n.id}</span>{n.title}</p><p className="mt-1 text-xs leading-relaxed text-neutral-400">{n.short}</p></li>))}</ul>
      </section>
      <div className="mt-10">
        <AccordionSection title="Częste pytania"><FAQ items={faqItems} /></AccordionSection>
        <AccordionSection title="Źródła przewodnika"><ul className="list-disc space-y-1.5 pl-5 text-sm text-neutral-300"><li>Manual GM 1999 tom 3, rozdział 4L80-E od s. 7-229: specyfikacje s. 7-242–7-243, momenty on-vehicle s. 7-230, kody s. 7-238–7-241, poziom i ciśnienie s. 7-425–7-426, objawy s. 7-439–7-465, miska/filtr s. 7-468–7-469.</li><li>GM 4L80-E Technician Guide 1998: sterowanie s. 39, czujniki s. 41, TCC s. 42–44, PC s. 45, dane s. 118.</li><li>Rozbieżności manuala (momenty overhaul kontra on-vehicle, zakresy rezystancji, GVW) oznaczone w treści. Liczby wypustów wyjścia i dokładnej listy modeli nie potwierdzono w manualach — nie publikujemy ich jako faktów GM.</li></ul></AccordionSection>
      </div>
      <JsonLd data={jsonLd} />
    </div>
  );
}
