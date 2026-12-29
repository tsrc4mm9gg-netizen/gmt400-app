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
import {
  SRUBY_GRAPHICS,
  SRUBY_NODES,
  SRUBY_PARTS,
  SRUBY_START,
  SRUBY_TOOLS,
  SRUBY_VALUES,
} from '../../../lib/sruby-kolektora-guide';

export const dynamic = 'force-static';
export const revalidate = false;

import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Urwane śruby kolektora wydechowego GMT400 — Vortec, TBI, 7.4',
  description: 'Urwane śruby kolektora GMT400: tykanie na zimno, demontaż bez urywania, spawanie nakrętki, lewe wiertła, gwint 3/8-16, uszczelki i momenty z manuali GM.',
  alternates: { canonical: 'https://www.gmt400.pl/poradniki/sruby-kolektora-wydechowego' },
  openGraph: {
    type: 'website', locale: 'pl_PL', siteName: 'GMT400',
    url: 'https://www.gmt400.pl/poradniki/sruby-kolektora-wydechowego',
    title: 'Urwane śruby kolektora wydechowego GMT400 — przewodnik krok po kroku',
    description: 'Od tykania na zimno do ekstrakcji kikuta i montażu momentem z manuala: Vortec 5.0/5.7, TBI i big block 7.4.',
  },
}, { path: '/poradniki/sruby-kolektora-wydechowego', type: 'article' });

const faqItems = [
  { question: 'Tykanie na zimno, które cichnie po rozgrzaniu — co to?', answer: 'Najczęściej urwana skrajna śruba kolektora wydechowego, w 5.7 Vortec zwykle tylna po stronie kierowcy. Na zimno szczelina przy kołnierzu tyka, po rozgrzaniu metal domyka wyciek. Tykanie rosnące na ciepło kieruj na popychacze, nie na kolektor.' },
  { question: 'Jaki moment dokręcania śrub kolektora 5.7 Vortec?', answer: 'Manual GM 1999: etapami 15 N·m, potem 30 N·m, od środka na zewnątrz, ze środkiem do gwintów GM 12345493. TBI ma inne wartości (wtórnie środkowe 35 N·m, skrajne 27 N·m — potwierdź w manualu rocznika), a 7.4 Vortec nakrętki 30 N·m i śrubę środkową 54 N·m.' },
  { question: 'Spawanie nakrętki czy wykrętak easy-out?', answer: 'Na zapieczony kikut na równo z głowicą spawanie nakrętki MIG jest zwykle pewniejsze: ciepło spawu zrywa korozję gwintu. Wykrętak stożkowy rozpiera kikut i potrafi urwać się w środku, blokując wiercenie — zostaw go na koniec.' },
  { question: 'Jaki gwint mają śruby kolektora small block?', answer: '3/8-16 dla 4.3/5.0/5.7. Długość zależy od pozycji i wsporników; w zestawie Fel-Pro MSB 94054 katalog podaje śruby 3/8-16 × 2-11/32 cala. Porównaj ze swoimi przed zakupem.' },
  { question: 'Czy mogę jeździć z jedną urwaną śrubą?', answer: 'Krótko zwykle tak, docelowo nie. Szczelina rośnie, sąsiednie śruby pękają, wyciek przed sondą fałszuje mieszankę i może wywołać P0420, a zapach spalin w kabinie i świecący MIL to problem zdrowotny i na badaniu technicznym.' },
];

export default function SrubyKolektoraGuidePage() {
  const nodeCount = Object.keys(SRUBY_NODES).length;
  const jsonLd = {
    '@context': 'https://schema.org', '@type': 'HowTo', author: { '@type': 'Organization', '@id': 'https://www.gmt400.pl/#organization', name: 'Redakcja GMT400.pl', url: 'https://www.gmt400.pl/o-projekcie' }, publisher: { '@type': 'Organization', '@id': 'https://www.gmt400.pl/#organization', name: 'Redakcja GMT400.pl', url: 'https://www.gmt400.pl/o-projekcie' }, 
    name: 'Urwane śruby kolektora wydechowego GMT400',
    description: metadata.description,
    url: 'https://www.gmt400.pl/poradniki/sruby-kolektora-wydechowego',
    step: [
      { '@type': 'HowToStep', name: 'Potwierdź wyciek', text: 'Oględziny łbów śrub, sadza przy kołnierzu, test papieru na zimno.' },
      { '@type': 'HowToStep', name: 'Demontaż bez urywania', text: 'Ciepło na flanszę, nasadka 6-kątna przegubowa, długie ramię, siła bez bocznego obciążenia.' },
      { '@type': 'HowToStep', name: 'Ekstrakcja kikuta', text: 'Wystający: szczypce lub dwie nakrętki. Na równo: spawanie nakrętki MIG albo lewe wiertła w osi.' },
      { '@type': 'HowToStep', name: 'Montaż momentem z manuala', text: 'Nowa uszczelka, płaski kołnierz, etapami od środka: Vortec 5.7 to 15, potem 30 N·m.' },
    ],
  };
  return (
    <div className="mx-auto min-h-screen max-w-5xl bg-transparent px-4 py-6 pb-28 text-white sm:px-5 sm:py-10">
      <Breadcrumbs items={[{ label: 'Poradniki', href: '/poradniki' }, { label: 'Śruby kolektora wydechowego' }]} />
      <header className="premium-card mt-3 p-4 sm:p-6">
        <p className="text-xs font-semibold uppercase tracking-widest text-silver-400">Przewodnik krok po kroku · drzewko decyzyjne</p>
        <h1 className="mt-1 text-3xl font-bold sm:text-4xl">Urwane śruby kolektora wydechowego GMT400 — ekstrakcja i montaż bez zgadywania</h1>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-neutral-300">Kolektor tyka na zimno, przy kołnierzu jest sadza albo śruba urwała się przy odkręcaniu? Idź od sytuacji: potwierdzenie wycieku, demontaż bez urywania kolejnych śrub, wyciągnięcie kikuta szczypcami, spawaniem nakrętki albo lewymi wiertłami, naprawa gwintu i montaż na nowej uszczelce momentem z manuala GM dla Vortec, TBI i big blocka 7.4.</p>
        <div className="mt-3">
          <EntryBadges label="Zakres przewodnika śrub kolektora wydechowego" badges={[
            { label: `Węzły drzewka: ${nodeCount}`, tone: 'accent' },
            { label: 'Vortec 15 → 30 N·m', tone: 'accent' },
            { label: 'Gwint 3/8-16 · TBI · 7.4' },
            { label: 'Spawanie nakrętki · lewe wiertła' },
          ]} />
        </div>
        <ul className="mt-4 flex flex-wrap gap-2 text-xs">
          {[
            ['/poradniki/evap-wydech', 'Przewodnik: EVAP i wydech'],
            ['/poradniki/uszczelki-kolektora', 'Przewodnik: uszczelki kolektora dolotowego'],
            ['/poradniki/egr', 'Przewodnik: EGR'],
            ['/poradniki/tbi', 'Przewodnik: TBI'],
            ['/kody-obd/p0420', 'Karta kodu P0420'],
            ['/momenty-dokrecania', 'Momenty dokręcania'],
            ['/poradniki/gdzie-kupic', 'Gdzie kupić części'],
            ['/diagnoza', 'Diagnoza objawów'],
            ['/narzedzia/rpo', 'Dekoder RPO'],
          ].map(([href, label]) => (
            <li key={href}>
              <Link href={href} className="inline-flex min-h-11 items-center rounded-md border border-white/15 bg-white/5 px-3 py-1.5 font-semibold text-neutral-200 transition hover:border-amber-400/60 hover:text-amber-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400">{label}</Link>
            </li>
          ))}
        </ul>
      </header>

      <div className="mt-6">
        <GuideTree nodes={SRUBY_NODES} startId={SRUBY_START} parts={SRUBY_PARTS} tools={SRUBY_TOOLS} graphics={SRUBY_GRAPHICS} />
      </div>

      <section aria-labelledby="grafiki-sruby" className="mt-10">
        <h2 id="grafiki-sruby" className="text-2xl font-semibold">Kolektor i ekstrakcja na rysunkach technicznych</h2>
        <p className="mt-1 max-w-prose text-sm text-neutral-300">Cztery plansze blueprint bez napisów na rysunku: kolektor z urwaną śrubą skrajną, spawanie nakrętki, wiercenie lewym wiertłem i montaż z kolejnością dokręcania. Legenda w HTML pod każdą grafiką.</p>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {Object.values(SRUBY_GRAPHICS).map(graphic => (<GuideGraphic key={graphic.id} graphic={graphic} />))}
        </div>
      </section>

      <section aria-labelledby="wartosci-sruby" className="mt-10">
        <h2 id="wartosci-sruby" className="text-2xl font-semibold">Wartości i procedury ze źródłami</h2>
        <div className="mt-4 overflow-x-auto rounded-2xl border border-white/10 bg-neutral-900">
          <table className="w-full min-w-[460px] text-left text-sm">
            <thead><tr className="border-b border-white/10 bg-white/5 text-xs uppercase tracking-wide text-neutral-400">
              <th scope="col" className="px-4 py-2.5">Parametr</th><th scope="col" className="px-4 py-2.5">Wartość</th><th scope="col" className="px-4 py-2.5">Źródło</th>
            </tr></thead>
            <tbody>
              {SRUBY_VALUES.map(v => (
                <tr key={v.label} className="border-b border-white/5 last:border-0">
                  <th scope="row" className="px-4 py-2.5 font-medium text-neutral-200">{v.label}</th>
                  <td className="px-4 py-2.5 font-semibold text-amber-200">{v.value}</td>
                  <td className="px-4 py-2.5 text-xs text-neutral-400">{v.source}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section aria-labelledby="czesci-sruby" className="mt-10">
        <h2 id="czesci-sruby" className="text-2xl font-semibold">Części i narzędzia — numery klikalne</h2>
        <p className="mt-1 max-w-prose text-sm text-neutral-300">Kliknij nazwę części, aby otworzyć wyszukiwanie na Amazonie. Linki do Amazon.de (tag afiliacyjny tylko po ustawieniu go dla rynku DE) — gdy tag jest aktywny, nie płacisz więcej. Konkretnych produktów (ASIN) i cen nie pokazujemy, bo nie zweryfikowaliśmy ich w tej sesji; dobór potwierdź po silniku, roczniku i VIN.</p>
        <div className="mt-4 rounded-2xl border border-amber-500/30 bg-gradient-to-br from-neutral-900 to-neutral-950 px-4 py-3">
          <ul className="space-y-2.5" data-testid="sruby-parts-all">
            {SRUBY_PARTS.map(part => (
              <li key={part.id} className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-neutral-300">
                <a href={partHref(part)} target="_blank" rel={amazonRel('de')} className="inline-flex min-h-11 items-center gap-1 rounded-lg border border-amber-500/40 bg-amber-600/10 px-3 py-1.5 text-xs font-semibold text-amber-300 transition hover:border-amber-400 hover:bg-amber-600/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400">{part.number} <span className="font-normal opacity-70">{amazonLinkLabel(part)}</span> <span aria-hidden="true" className="opacity-60">↗</span></a>
                <span>{part.name} — {part.fitment}{part.note ? <span className="block text-xs text-neutral-400">{part.note}</span> : null}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="mt-4">
          <h3 className="text-lg font-semibold">Narzędzia</h3>
          <ul className="mt-2 flex flex-wrap gap-2" data-testid="sruby-tools-all">
            {SRUBY_TOOLS.map(tool => (
              <li key={tool.name}>
                <a href={toolHref(tool)} target="_blank" rel={amazonRel('de')} title={tool.note} className="inline-flex min-h-11 items-center gap-1 rounded-lg border border-amber-500/40 bg-amber-600/10 px-3 py-1.5 text-xs font-semibold text-amber-300 transition hover:border-amber-400 hover:bg-amber-600/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400">{tool.name} <span className="font-normal opacity-70">{amazonLinkLabel({ search: tool.search })}</span> <span aria-hidden="true" className="opacity-60">↗</span></a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="mapa-drzewka-sruby" className="mt-10">
        <h2 id="mapa-drzewka-sruby" className="text-2xl font-semibold">Mapa drzewka</h2>
        <p className="mt-1 max-w-prose text-sm text-neutral-300">{nodeCount} węzłów: objawy, demontaż, ekstrakcja kikuta, gwint, płaskość i uszczelki, momenty wg silnika, plany napraw oraz zapobieganie i bezpieczeństwo.</p>
        <ul className="mt-4 grid gap-2 sm:grid-cols-2">
          {Object.values(SRUBY_NODES).map(node => (
            <li key={node.id} className="rounded-xl border border-white/10 bg-neutral-900 px-4 py-3">
              <p className="m-0 text-sm font-semibold text-neutral-100"><span className="mr-2 font-mono text-xs text-amber-300">{node.id}</span>{node.title}</p>
              <p className="mt-1 text-xs leading-relaxed text-neutral-400">{node.short}</p>
            </li>
          ))}
        </ul>
      </section>

      <div className="mt-10">
        <AccordionSection title="Częste pytania o śruby kolektora wydechowego GMT400"><FAQ items={faqItems} /></AccordionSection>
        <AccordionSection title="Źródła przewodnika">
          <ul className="list-disc space-y-1.5 pl-5 text-sm text-neutral-300">
            <li>GM 1999 C/K Service Manual tom 2 (otwarte w sesji 25.12.2026): momenty 5.0/5.7 s. 6-20, montaż kolektora s. 6-215/6-216, płaskość s. 6-22, naprawa gwintu s. 6-181, 7.4 s. 6-438 i 6-486/6-487. Opis własnymi słowami, bez kopiowania tablic.</li>
            <li>GM 1999 C/K Service Manual tom 3: Engine Exhaust, nakrętki flanszy rury s. 6-2571.</li>
            <li>Forum gmt400.com (własnymi słowami): <a href="https://www.gmt400.com/threads/broken-rear-exhaust-manifold-bolt.64506/" target="_blank" rel="noopener noreferrer" className="font-semibold text-amber-300 underline underline-offset-2">urwana tylna śruba kolektora — demontaż, spawanie nakrętek, mosiężne nakrętki flanszy</a> oraz wątki o 7.4 Vortec i adapterach urwanych śrub.</li>
            <li>Momenty TBI 1988–1995 z wtórnego zestawienia FullSizeChevy Torque Spec Finder — oznaczone NIEPEWNOŚCIĄ, potwierdź w manualu rocznika.</li>
            <li>Numery uszczelek z katalogów Fel-Pro/MAHLE otwartych w sesji (MS 94054, MSB 94054, MS16093, MS16091, MS 95842). Grafiki to własne schematy blueprint SVG bez napisów; legenda jest w HTML.</li>
          </ul>
        </AccordionSection>
      </div>
      <JsonLd data={jsonLd} />
    </div>
  );
}
