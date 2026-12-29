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
  KONWERSJE_GRAPHICS,
  KONWERSJE_NODES,
  KONWERSJE_PARTS,
  KONWERSJE_START,
  KONWERSJE_TOOLS,
  KONWERSJE_VALUES,
} from '../../../lib/konwersje-grille-deska-guide';

export const dynamic = 'force-static';
export const revalidate = false;

import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Konwersje grille i deski GMT400 — zamienność, montaż, Escalade/Denali',
  description: 'Konwersje GMT400: grille sealed beam kontra composite 1994–1998, GMC kontra Chevy, core support, deska 1988–1994/1995–1998, wiązka, front clip Escalade/Denali.',
  alternates: { canonical: 'https://www.gmt400.pl/poradniki/konwersje-grille-deska' },
  openGraph: {
    type: 'website', locale: 'pl_PL', siteName: 'GMT400',
    url: 'https://www.gmt400.pl/poradniki/konwersje-grille-deska',
    title: 'Konwersje grille i deski GMT400 — przewodnik krok po kroku',
    description: 'Co pasuje plug-and-play, co wymaga fillera, wsporników i wiązki, a gdzie kończy się sensowna konwersja: grille, deska i front clip Escalade/Denali.',
  },
}, { path: '/poradniki/konwersje-grille-deska', type: 'article' });

const faqItems = [
  { question: 'Czy grille 1994–1998 pasuje na auto 1988–1993?', answer: 'Skorupa pasuje, ale komplet to filler środkowy i narożne, wsporniki wewnętrzne zderzaka, lampy narożne i kierunki 1994+ w zderzaku. Reflektory composite są te same 1990–1998, a quad sealed beam też może zostać. Core support zwykle zostaje; otwory w pasach 1988–1989 porównaj przed zakupem.' },
  { question: 'Chevy na GMC: co trzeba wymienić?', answer: 'W tej samej generacji grille tylko skorupę i lampy narożne drugiej marki. Reflektory i kierunki w zderzaku (1994–1998) są te same. GMC 1988–1993 ma jedną wysoką lampę narożną, Chevy dwie mniejsze.' },
  { question: 'Czy deska 1995–1998 wejdzie do auta 1988–1994?', answer: 'Fizycznie deska siada, ale to projekt elektryczny: wiązka kabiny, zegary, panel HVAC, przełączniki, kolumna i układ poduszek różnią się między generacjami. Bez kompletnego dawcy i schematów obu roczników nie zaczynaj. Wymiana w tej samej generacji jest przewidywalna, choć pracochłonna.' },
  { question: 'Czy mogę przenieść tabliczkę VIN z dawcy?', answer: 'Nie. Tabliczki z numerem VIN nie przenosi się między autami ani deskami. Diagnosta porównuje VIN z dowodem, niezgodność to negatywne badanie, a przerabianie znaków identyfikacyjnych to przestępstwo. Zniszczona tabliczka to sprawa decyzji starosty o zastępczej tabliczce.' },
  { question: 'Co z poduszką powietrzną przy wymianie deski?', answer: 'Nie rozbrajaj i nie omijaj modułu. Pracę przy desce i kolumnie aut 1995+ wykonuj po procedurze wyłączenia SIR z manuala; energia rezerwowa trwa do 10 minut. Deska 1995–1996 nie zastąpi wersji 1997+ z poduszką pasażera.' },
  { question: 'Escalade/Denali: wystarczy sam grille?', answer: 'Nie. To cały front clip: fascia/grille, reflektory, kierunki, maska, błotniki, zderzak ze wzmocnieniem i wspornikami oraz adapter zamka maski. Core support zwykle zostaje, a błotniki dawcy mają otwory po claddingu.' },
];

export default function KonwersjeGuidePage() {
  const nodeCount = Object.keys(KONWERSJE_NODES).length;
  const jsonLd = {
    '@context': 'https://schema.org', '@type': 'HowTo', author: { '@type': 'Organization', '@id': 'https://www.gmt400.pl/#organization', name: 'Redakcja GMT400.pl', url: 'https://www.gmt400.pl/o-projekcie' }, publisher: { '@type': 'Organization', '@id': 'https://www.gmt400.pl/#organization', name: 'Redakcja GMT400.pl', url: 'https://www.gmt400.pl/o-projekcie' }, 
    name: 'Konwersje grille i deski rozdzielczej GMT400',
    description: metadata.description,
    url: 'https://www.gmt400.pl/poradniki/konwersje-grille-deska',
    step: [
      { '@type': 'HowToStep', name: 'Rozpoznaj przód i deskę', text: 'Typ reflektorów (quad, sealed beam, composite), generacja grille i deski oraz poduszka pasażera decydują o komplecie dawcy.' },
      { '@type': 'HowToStep', name: 'Kup komplet dawcy', text: 'Grille z fillerem, wspornikami i lampami; deska z wiązką, zegarami, HVAC i kolumną; Escalade/Denali jako cały front clip.' },
      { '@type': 'HowToStep', name: 'Przymiarka i wiązka', text: 'Przymiarka na sucho, adaptery zamiast cięcia wiązki, oznaczone złącza, masy oczyszczone.' },
      { '@type': 'HowToStep', name: 'Bezpieczeństwo i test', text: 'SIR procedurą z manuala, tabliczka VIN bez przenoszenia, test wszystkich świateł, zegarów i HVAC, ustawienie reflektorów.' },
    ],
  };
  return (
    <div className="mx-auto min-h-screen max-w-5xl bg-transparent px-4 py-6 pb-28 text-white sm:px-5 sm:py-10">
      <Breadcrumbs items={[{ label: 'Poradniki', href: '/poradniki' }, { label: 'Konwersje grille i deski' }]} />
      <header className="premium-card mt-3 p-4 sm:p-6">
        <p className="text-xs font-semibold uppercase tracking-widest text-silver-400">Przewodnik krok po kroku · drzewko decyzyjne</p>
        <h1 className="mt-1 text-3xl font-bold sm:text-4xl">Konwersje grille i deski GMT400 — zamienność i montaż bez zgadywania</h1>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-neutral-300">Grille 1994–1998 na starszym aucie, Chevy na GMC, zaokrąglona deska 1995+ w aucie z kanciastą albo cały front clip Escalade/Denali? Tu jest praktyka: co pasuje plug-and-play, co wymaga fillera, wsporników, wiązki albo cięcia i gdzie kończy się sensowna konwersja. Historię i oś czasu masz w przewodniku historia-wersje-konwersje.</p>
        <div className="mt-3">
          <EntryBadges label="Zakres przewodnika konwersji grille i deski" badges={[
            { label: `Węzły drzewka: ${nodeCount}`, tone: 'accent' },
            { label: 'sealed beam · composite · 1994+', tone: 'accent' },
            { label: 'deska 1988–1994 / 1995–1998' },
            { label: 'SIR · VIN · Escalade/Denali' },
          ]} />
        </div>
        <ul className="mt-4 flex flex-wrap gap-2 text-xs">
          {[
            ['/poradniki/historia-wersje-konwersje', 'Przewodnik: historia, wersje i konwersje'],
            ['/poradniki/wnetrze', 'Przewodnik: wnętrze'],
            ['/poradniki/swiatla-4hi', 'Przewodnik: światła 4-Hi'],
            ['/poradniki/elektryka-masy', 'Przewodnik: elektryka i masy'],
            ['/poradniki/zamiennosc', 'Przewodnik: zamienność części'],
            ['/poradniki/hvac', 'Przewodnik: HVAC'],
            ['/poradniki/gdzie-kupic', 'Gdzie kupić części'],
            ['/katalog-czesci', 'Katalog części'],
            ['/diagnoza', 'Diagnoza objawów'],
          ].map(([href, label]) => (
            <li key={href}>
              <Link href={href} className="inline-flex min-h-11 items-center rounded-md border border-white/15 bg-white/5 px-3 py-1.5 font-semibold text-neutral-200 transition hover:border-amber-400/60 hover:text-amber-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400">{label}</Link>
            </li>
          ))}
        </ul>
      </header>

      <div className="mt-6">
        <GuideTree nodes={KONWERSJE_NODES} startId={KONWERSJE_START} parts={KONWERSJE_PARTS} tools={KONWERSJE_TOOLS} graphics={KONWERSJE_GRAPHICS} />
      </div>

      <section aria-labelledby="grafiki-konwersje" className="mt-10">
        <h2 id="grafiki-konwersje" className="text-2xl font-semibold">Grille, core support, deski i front clip na rysunkach technicznych</h2>
        <p className="mt-1 max-w-prose text-sm text-neutral-300">Cztery plansze blueprint bez napisów i bez logo producenta na rysunku: generacje grille, core support z fillerem, deski dwóch generacji oraz front clip Escalade/Denali. Legenda w HTML pod każdą grafiką.</p>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {Object.values(KONWERSJE_GRAPHICS).map(graphic => (<GuideGraphic key={graphic.id} graphic={graphic} />))}
        </div>
      </section>

      <section aria-labelledby="wartosci-konwersje" className="mt-10">
        <h2 id="wartosci-konwersje" className="text-2xl font-semibold">Zamienność i wartości ze źródłami</h2>
        <div className="mt-4 overflow-x-auto rounded-2xl border border-white/10 bg-neutral-900">
          <table className="w-full min-w-[460px] text-left text-sm">
            <thead><tr className="border-b border-white/10 bg-white/5 text-xs uppercase tracking-wide text-neutral-400">
              <th scope="col" className="px-4 py-2.5">Parametr</th><th scope="col" className="px-4 py-2.5">Wartość</th><th scope="col" className="px-4 py-2.5">Źródło</th>
            </tr></thead>
            <tbody>
              {KONWERSJE_VALUES.map(v => (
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

      <section aria-labelledby="czesci-konwersje" className="mt-10">
        <h2 id="czesci-konwersje" className="text-2xl font-semibold">Części i narzędzia — numery klikalne</h2>
        <p className="mt-1 max-w-prose text-sm text-neutral-300">Kliknij nazwę części, aby otworzyć wyszukiwanie na Amazonie. Linki do Amazon.de (tag afiliacyjny tylko po ustawieniu go dla rynku DE) — gdy tag jest aktywny, nie płacisz więcej. Konkretnych produktów (ASIN) i cen nie pokazujemy, bo nie zweryfikowaliśmy ich w tej sesji; dobór potwierdź po generacji grille/deski, marce i typie reflektorów.</p>
        <div className="mt-4 rounded-2xl border border-amber-500/30 bg-gradient-to-br from-neutral-900 to-neutral-950 px-4 py-3">
          <ul className="space-y-2.5" data-testid="konwersje-parts-all">
            {KONWERSJE_PARTS.map(part => (
              <li key={part.id} className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-neutral-300">
                <a href={partHref(part)} target="_blank" rel={amazonRel('de')} className="inline-flex min-h-11 items-center gap-1 rounded-lg border border-amber-500/40 bg-amber-600/10 px-3 py-1.5 text-xs font-semibold text-amber-300 transition hover:border-amber-400 hover:bg-amber-600/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400">{part.number} <span className="font-normal opacity-70">{amazonLinkLabel(part)}</span> <span aria-hidden="true" className="opacity-60">↗</span></a>
                <span>{part.name} — {part.fitment}{part.note ? <span className="block text-xs text-neutral-400">{part.note}</span> : null}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="mt-4">
          <h3 className="text-lg font-semibold">Narzędzia</h3>
          <ul className="mt-2 flex flex-wrap gap-2" data-testid="konwersje-tools-all">
            {KONWERSJE_TOOLS.map(tool => (
              <li key={tool.name}>
                <a href={toolHref(tool)} target="_blank" rel={amazonRel('de')} title={tool.note} className="inline-flex min-h-11 items-center gap-1 rounded-lg border border-amber-500/40 bg-amber-600/10 px-3 py-1.5 text-xs font-semibold text-amber-300 transition hover:border-amber-400 hover:bg-amber-600/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400">{tool.name} <span className="font-normal opacity-70">{amazonLinkLabel({ search: tool.search })}</span> <span aria-hidden="true" className="opacity-60">↗</span></a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="mapa-drzewka-konwersje" className="mt-10">
        <h2 id="mapa-drzewka-konwersje" className="text-2xl font-semibold">Mapa drzewka</h2>
        <p className="mt-1 max-w-prose text-sm text-neutral-300">{nodeCount} węzłów: rozpoznanie przodu i deski, konwersje grille i Chevy↔GMC, deska przez granicę 1994/95, front clip Escalade/Denali, bezpieczeństwo i VIN oraz plany krok po kroku.</p>
        <ul className="mt-4 grid gap-2 sm:grid-cols-2">
          {Object.values(KONWERSJE_NODES).map(node => (
            <li key={node.id} className="rounded-xl border border-white/10 bg-neutral-900 px-4 py-3">
              <p className="m-0 text-sm font-semibold text-neutral-100"><span className="mr-2 font-mono text-xs text-amber-300">{node.id}</span>{node.title}</p>
              <p className="mt-1 text-xs leading-relaxed text-neutral-400">{node.short}</p>
            </li>
          ))}
        </ul>
      </section>

      <div className="mt-10">
        <AccordionSection title="Częste pytania o konwersje grille i deski GMT400"><FAQ items={faqItems} /></AccordionSection>
        <AccordionSection title="Źródła przewodnika">
          <ul className="list-disc space-y-1.5 pl-5 text-sm text-neutral-300">
            <li>GM 1999 C/K Service Manual tom 4 (otwarte w sesji 25.12.2026): SIR Cautions w przedmowie, grille — 5 śrub górnych s. 8-982, SIR s. 9-120/9-121. Opis własnymi słowami, bez kopiowania tablic.</li>
            <li>Forum gmt400.com (własnymi słowami): <a href="https://www.gmt400.com/threads/is-it-possible-to-go-from-a-chevy-grille-to-a-gmc-one.305/" target="_blank" rel="noopener noreferrer" className="font-semibold text-amber-300 underline underline-offset-2">grille Chevy na GMC</a>, <a href="https://www.gmt400.com/threads/difference-between-gmc-and-chevy-headlights.41629/" target="_blank" rel="noopener noreferrer" className="font-semibold text-amber-300 underline underline-offset-2">lampy Chevy kontra GMC</a>, <a href="https://www.gmt400.com/threads/front-grill-swap.74714/" target="_blank" rel="noopener noreferrer" className="font-semibold text-amber-300 underline underline-offset-2">front clip Escalade/Denali</a>, <a href="https://www.gmt400.com/threads/dash-replacement.17137/" target="_blank" rel="noopener noreferrer" className="font-semibold text-amber-300 underline underline-offset-2">wymiana deski 95+</a>.</li>
            <li>Przewodniki tego serwisu: historia-wersje-konwersje (oś czasu i generacje), wnętrze (deska, SIR, momenty), światła 4-Hi, elektryka i masy, zamienność części.</li>
            <li>Przepisy PL o tabliczce znamionowej i VIN: źródła otwarte w sesji 25.12.2026 — informacje ogólne, nie porada prawna. Grafiki to własne schematy blueprint SVG bez napisów i bez logo producenta; legenda jest w HTML.</li>
          </ul>
        </AccordionSection>
      </div>
      <JsonLd data={jsonLd} />
    </div>
  );
}
