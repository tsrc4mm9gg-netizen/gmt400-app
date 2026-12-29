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
  NP24_GRAPHICS,
  NP24_NODES,
  NP24_PARTS,
  NP24_START,
  NP24_TOOLS,
  NP24_VALUES,
} from '../../../lib/np241-np243-guide';

export const dynamic = 'force-static';
export const revalidate = false;

import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Napęd 4x4 NP241 i NP243 GMT400 — thermal actuator, enkoder, TCCM',
  description: 'Napęd 4x4 przed NVG 246: NP241 (NP2) i NP243 (NP1), siłownik termiczny mostu, enkoder, TCCM, kody DTC 1–4, Dexron III, porównanie 241/243/246.',
  alternates: { canonical: 'https://www.gmt400.pl/poradniki/naped-4x4-np241-np243' },
  openGraph: {
    type: 'website',
    locale: 'pl_PL',
    siteName: 'GMT400',
    url: 'https://www.gmt400.pl/poradniki/naped-4x4-np241-np243',
    title: 'Napęd 4x4 NP241 i NP243 GMT400 — przewodnik krok po kroku',
    description: 'Od objawu do rozwiązania: thermal actuator, enkoder i TCCM NP243, cięgno NP241, porównanie reduktorów.',
  },
}, { path: '/poradniki/naped-4x4-np241-np243', type: 'article' });

const faqItems = [
  {
    question: 'Czym różni się NP241 od NP243 i NVG 246?',
    answer: 'NP241 (RPO NP2) ma dźwignię ręczną, NP243 (RPO NP1) przyciski 2HI/4HI/4LO bez AUTO, a NVG 246 (RPO NP8) dokłada tryb AUTO ze sprzęgłem. Reduktor 241/243 to 2,72:1, płyn Dexron III ok. 2,3 l; 246 używa płynu 12378396.',
  },
  {
    question: 'Dlaczego zimą 4x4 zapina się długo albo wcale?',
    answer: 'Starsze GMT400 mają siłownik termiczny przedniego mostu: ciepło wysuwa trzpień zapinający most. Biuletyn GM 76-43-01A podaje 5–30 s dla sprawnego siłownika i wydłużanie czasu wraz ze spadkiem temperatury; zaleca upgrade na siłownik elektryczny z wiązką, z wyjątkiem ciężkich 1988–1993 powyżej 8500 lb GVW.',
  },
  {
    question: 'Przyciski NP243 migają i nie przełącza. Co najpierw?',
    answer: 'Sprawdź warunki 4LO (poniżej 3 mph, skrzynia w N), bezpieczniki i złącze silnika enkodera, a potem odczytaj kody TCCM DTC 1–4. DTC 2 to enkoder, DTC 3 obwód silnika, DTC 4 pamięć TCCM. Moduł wymieniaj na końcu.',
  },
  {
    question: 'Czy mogę jeździć w 4HI po suchym asfalcie?',
    answer: 'Nie. NP241 i NP243 to part-time bez dyferencjału międzyosiowego, więc na suchym napęd wiąże, opony zużywają się szybciej, a skrzynka gorzej się przełącza i hałasuje. Na asfalt służy 2HI; 4HI zostaw na śliskie podłoże.',
  },
];

export default function Np241Np243GuidePage() {
  const nodeCount = Object.keys(NP24_NODES).length;
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'HowTo', author: { '@type': 'Organization', '@id': 'https://www.gmt400.pl/#organization', name: 'Redakcja GMT400.pl', url: 'https://www.gmt400.pl/o-projekcie' }, publisher: { '@type': 'Organization', '@id': 'https://www.gmt400.pl/#organization', name: 'Redakcja GMT400.pl', url: 'https://www.gmt400.pl/o-projekcie' }, 
    name: 'Napęd 4x4 NP241 i NP243 GMT400',
    description: metadata.description,
    url: 'https://www.gmt400.pl/poradniki/naped-4x4-np241-np243',
    step: [
      { '@type': 'HowToStep', name: 'Identyfikacja skrzynki', text: 'Dźwignia NP241 NP2, przyciski bez AUTO NP243 NP1, przycisk AUTO NVG 246 NP8; potwierdź SPID i tabliczką skrzynki.' },
      { '@type': 'HowToStep', name: 'Dwa warunki napędu na przód', text: 'Sprawdź, czy skrzynka napędza wał przedni i czy siłownik zapina przedni most; to rozdziela winę skrzynki i mostu.' },
      { '@type': 'HowToStep', name: 'Thermal actuator albo enkoder/TCCM', text: 'Zimą najpierw siłownik termiczny i jego zasilanie; przy migających przyciskach kody TCCM DTC 1–4, złącza i enkoder.' },
    ],
  };

  return (
    <div className="mx-auto min-h-screen max-w-5xl bg-transparent px-4 py-6 pb-28 text-white sm:px-5 sm:py-10">
      <Breadcrumbs items={[{ label: 'Poradniki', href: '/poradniki' }, { label: 'Napęd 4x4 NP241/NP243' }]} />

      <header className="premium-card mt-3 p-4 sm:p-6">
        <p className="text-xs font-semibold uppercase tracking-widest text-silver-400">Przewodnik krok po kroku · drzewko decyzyjne</p>
        <h1 className="mt-1 text-3xl font-bold sm:text-4xl">Napęd 4x4 przed NVG 246 — NP241 i NP243</h1>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-neutral-300">Ręczna NP241 i elektryczna NP243 bez trybu AUTO: siłownik termiczny przedniego mostu i upgrade na elektryczny, enkoder i TCCM, cięgno dźwigni, płyn Dexron III oraz porównanie reduktorów 241/243/246. Wybierz objaw i idź od testu rozdzielającego skrzynkę i most do rozwiązania.</p>
        <div className="mt-3">
          <EntryBadges
            label="Zakres przewodnika Napęd 4x4 NP241 i NP243"
            badges={[
              { label: `Węzły drzewka: ${nodeCount}`, tone: 'accent' },
              { label: 'NP241 NP2 · NP243 NP1', tone: 'accent' },
              { label: 'Thermal actuator · enkoder · TCCM' },
              { label: 'Dexron III · reduktor 2,72:1' },
            ]}
          />
        </div>
        <ul className="mt-4 flex flex-wrap gap-2 text-xs">
          {[
            ['/poradniki/naped-4x4', 'Przewodnik: NVG 246 AUTO'],
            ['/diagnoza', 'Diagnoza objawów'],
            ['/kody-obd', 'Kody błędów'],
            ['/narzedzia/rpo', 'Dekoder RPO'],
            ['/poradniki/skrzynia-4l60e', 'Przewodnik: skrzynia 4L60-E'],
            ['/poradniki/zamiennosc', 'Przewodnik: zamienność'],
            ['/poradniki/gdzie-kupic', 'Gdzie kupić części'],
            ['/poradniki/rozruch-ladowanie', 'Przewodnik: rozruch'],
            ['/schematy', 'Schematy i bezpieczniki'],
            ['/pojemnosci', 'Pojemności i płyny'],
            ['/poradniki/tylny-most', 'Przewodnik: tylny most'],
            ['/poradniki/felgi-opony', 'Przewodnik: felgi i opony'],
          ].map(([href, label]) => (
            <li key={href}>
              <Link href={href} className="inline-flex min-h-11 items-center rounded-md border border-white/15 bg-white/5 px-3 py-1.5 font-semibold text-neutral-200 transition hover:border-amber-400/60 hover:text-amber-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400">
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </header>

      <div className="mt-6">
        <GuideTree nodes={NP24_NODES} startId={NP24_START} parts={NP24_PARTS} tools={NP24_TOOLS} graphics={NP24_GRAPHICS} />
      </div>

      <section aria-labelledby="grafiki-np241-np243" className="mt-10">
        <h2 id="grafiki-np241-np243" className="text-2xl font-semibold">NP241 i NP243 na rysunkach technicznych</h2>
        <p className="mt-1 max-w-prose text-sm text-neutral-300">Cztery plansze blueprint bez napisów na rysunku: układ przed NVG 246, siłownik termiczny, enkoder i TCCM oraz porównanie reduktorów. Legenda w HTML pod każdą grafiką.</p>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {Object.values(NP24_GRAPHICS).map(graphic => (
            <GuideGraphic key={graphic.id} graphic={graphic} />
          ))}
        </div>
      </section>

      <section aria-labelledby="wartosci-np241-np243" className="mt-10">
        <h2 id="wartosci-np241-np243" className="text-2xl font-semibold">Wartości i procedury ze źródłami</h2>
        <div className="mt-4 overflow-x-auto rounded-2xl border border-white/10 bg-neutral-900">
          <table className="w-full min-w-[460px] text-left text-sm">
            <thead>
              <tr className="border-b border-white/10 bg-white/5 text-xs uppercase tracking-wide text-neutral-400">
                <th scope="col" className="px-4 py-2.5">Parametr</th>
                <th scope="col" className="px-4 py-2.5">Wartość</th>
                <th scope="col" className="px-4 py-2.5">Źródło</th>
              </tr>
            </thead>
            <tbody>
              {NP24_VALUES.map(v => (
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

      <section aria-labelledby="czesci-np241-np243" className="mt-10">
        <h2 id="czesci-np241-np243" className="text-2xl font-semibold">Części i narzędzia — numery klikalne</h2>
        <p className="mt-1 max-w-prose text-sm text-neutral-300">Kliknij numer części, aby otworzyć wyszukiwanie na Amazonie. Linki do Amazon.de (tag afiliacyjny tylko po ustawieniu go dla rynku DE) — gdy tag jest aktywny, nie płacisz więcej. Konkretnych produktów (ASIN) i cen nie pokazujemy, bo nie zweryfikowaliśmy ich w tej sesji; dobór potwierdź po RPO NP2/NP1, tabliczce skrzynki i VIN.</p>
        <div className="mt-4 rounded-2xl border border-amber-500/30 bg-gradient-to-br from-neutral-900 to-neutral-950 px-4 py-3">
          <ul className="space-y-2.5" data-testid="np241-np243-parts-all">
            {NP24_PARTS.map(part => (
              <li key={part.id} className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-neutral-300">
                <a
                  href={partHref(part)}
                  target="_blank"
                  rel={amazonRel('de')}
                  className="inline-flex min-h-11 items-center gap-1 rounded-lg border border-amber-500/40 bg-amber-600/10 px-3 py-1.5 text-xs font-semibold text-amber-300 transition hover:border-amber-400 hover:bg-amber-600/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400"
                >
                  {part.number} <span className="font-normal opacity-70">{amazonLinkLabel(part)}</span> <span aria-hidden="true" className="opacity-60">↗</span>
                </a>
                <span>
                  {part.name} — {part.fitment}
                  {part.note ? <span className="block text-xs text-neutral-400">{part.note}</span> : null}
                </span>
              </li>
            ))}
          </ul>
        </div>
        <div className="mt-4">
          <h3 className="text-lg font-semibold">Narzędzia</h3>
          <ul className="mt-2 flex flex-wrap gap-2" data-testid="np241-np243-tools-all">
            {NP24_TOOLS.map(tool => (
              <li key={tool.name}>
                <a
                  href={toolHref(tool)}
                  target="_blank"
                  rel={amazonRel('de')}
                  title={tool.note}
                  className="inline-flex min-h-11 items-center gap-1 rounded-lg border border-amber-500/40 bg-amber-600/10 px-3 py-1.5 text-xs font-semibold text-amber-300 transition hover:border-amber-400 hover:bg-amber-600/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400"
                >
                  {tool.name} <span className="font-normal opacity-70">{amazonLinkLabel({ search: tool.search })}</span> <span aria-hidden="true" className="opacity-60">↗</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="mapa-drzewka-np241-np243" className="mt-10">
        <h2 id="mapa-drzewka-np241-np243" className="text-2xl font-semibold">Mapa drzewka</h2>
        <p className="mt-1 max-w-prose text-sm text-neutral-300">{nodeCount} węzłów: objawy, identyfikacja, thermal actuator, enkoder i TCCM, cięgno NP241, procedura 4LO, płyn, wnętrze skrzynki, porównanie reduktorów i plany rozwiązań.</p>
        <ul className="mt-4 grid gap-2 sm:grid-cols-2">
          {Object.values(NP24_NODES).map(node => (
            <li key={node.id} className="rounded-xl border border-white/10 bg-neutral-900 px-4 py-3">
              <p className="m-0 text-sm font-semibold text-neutral-100">
                <span className="mr-2 font-mono text-xs text-amber-300">{node.id}</span>
                {node.title}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-neutral-400">{node.short}</p>
            </li>
          ))}
        </ul>
      </section>

      <div className="mt-10">
        <AccordionSection title="Częste pytania o NP241 i NP243">
          <FAQ items={faqItems} />
        </AccordionSection>
        <AccordionSection title="Źródła przewodnika">
          <ul className="list-disc space-y-1.5 pl-5 text-sm text-neutral-300">
            <li>Manual serwisowy GM 1999 C/K Truck tom 1: NV241 s. 4-213, NV243 s. 4-234, NVG 246 s. 4-270 (płyny, pojemności ok. 2,3 l, identyfikacja NP2/NP1/NP8) — te same strony, na których stoi przewodnik NVG 246 na tej stronie.</li>
            <li>Biuletyn GM 76-43-01A (wrzesień 1998): siłownik termiczny zapina wolniej wraz ze spadkiem temperatury, sprawny w 5–30 s; wymiana na elektryczny z wiązką dla 1988–1997 K, wyjątek 1988–1993 powyżej 8500 lb GVW; numer siłownika 26060073.</li>
            <li>Instrukcja obsługi Chevrolet C/K 1997 rozdz. 2: 4HI w ruchu, 4LO poniżej 3 mph i skrzynia w N (najlepiej toczenie 1–2 mph), dźwignia jednym ruchem, zakaz długiej jazdy 4x4 na suchym asfalcie.</li>
            <li>Opisy skrzynek 241/243 i diagnostyka enkodera TCCM otwarte w sesji budowy: reduktor planetarny 2,72:1, part-time bez dyferencjału międzyosiowego, DTC 2 po 8 błędnych pozycjach enkodera i ograniczenie do 2HI/4LO, kody DTC 1–4. Treść opisana własnymi słowami, bez kopiowania tablic.</li>
            <li>Forum gmt400.com (opinia właściciela, streszczona własnymi słowami): <a href="http://gmt400.com/threads/the-plow-truck-99-454-ccsb.61300/page-20" target="_blank" rel="noopener noreferrer" className="font-semibold text-amber-300 underline underline-offset-2">wymiana silnika wyboru nie pomogła, winny był niedawno wymieniony siłownik mostu</a> — lekcja: testuj także nowe części.</li>
            <li>Grafiki to własne schematy blueprint SVG bez napisów na rysunku; legenda jest w HTML.</li>
          </ul>
        </AccordionSection>
      </div>

      <JsonLd data={jsonLd} />
    </div>
  );
}
