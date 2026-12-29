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
  DIESEL65_GRAPHICS,
  DIESEL65_NODES,
  DIESEL65_PARTS,
  DIESEL65_START,
  DIESEL65_TOOLS,
  DIESEL65_VALUES,
} from '../../../lib/diesel65-guide';

export const dynamic = 'force-static';
export const revalidate = false;

import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Diesel 6.5 GMT400 — PMD/FSD, lift pump, świece, DB2 vs DS4',
  description: 'Diesel 6.5 GMT400: PMD/FSD i relokacja, lift pump i OPS, świece żarowe, DB2 (1992–1993) kontra DS4 (1994+), chłodzenie 1997+ i wastegate.',
  alternates: { canonical: 'https://www.gmt400.pl/poradniki/diesel-65' },
  openGraph: {
    type: 'website', locale: 'pl_PL', siteName: 'GMT400',
    url: 'https://www.gmt400.pl/poradniki/diesel-65',
    title: 'Diesel 6.5 GMT400 — przewodnik krok po kroku',
    description: 'Od objawu do pomiaru: gaśnięcie na ciepło, zimny start, szarpanie pod obciążeniem i przegrzewanie bez kupowania pompy na ślepo.',
  },
}, { path: '/poradniki/diesel-65', type: 'article' });

const faqItems = [
  { question: 'Dlaczego 6.5 gaśnie na ciepło i odpala po ostygnięciu?', answer: 'To klasyczny objaw PMD/FSD w DS4: moduł na pompie w dolinie silnika przegrzewa się, zwłaszcza po zgaszeniu gorącego silnika, gdy ustaje chłodzenie przepływem paliwa. Naprawa to nowy PMD na radiatorze w chłodnym miejscu (relokacja), z właściwym kolorem modułu i rezystorem kalibracyjnym. Szarpanie pod obciążeniem najpierw kieruj na lift pump i OPS.' },
  { question: 'DB2 czy DS4 — jaka różnica?', answer: '1992–1993: mechaniczna pompa DB2, linka gazu, brak PMD. Od 1994: elektroniczna DS4 z PMD, czujnikiem optycznym i sterowaniem przez PCM. Zamiana pompy między układami to projekt obejmujący wiązkę, sterowanie i skrzynię, nie wymiana plug-and-play.' },
  { question: 'Ile ciśnienia ma dawać lift pump?', answer: 'Mierz na wejściu pompy wtryskowej, za filtrem. Orientacyjnie co najmniej ok. 4 psi w pracy, starsze procedury podają 5,8–8,7 psi na wolnych obrotach, a test kręcenia dla 1994+ min. 3 psi — próg zależy od rocznika i procedury, potwierdź w manualu. Wydajność: co najmniej ok. 0,24 l w 15 s.' },
  { question: 'Jak sprawdzić świece żarowe 6.5?', answer: 'Bez wykręcania: opór zimnej świecy 0,8–1,8 Ω (nowa ACDelco ok. 0,8 Ω), pobór w pre-heat ok. 40–50 A łącznie. Wymieniaj komplet 8 na ACDelco 60G i uważaj na podróbki. Nigdy nie używaj eteru/samostartu przy świecach żarowych.' },
  { question: 'Czy sama pompa wody HO wyleczy przegrzanie starszego 6.5?', answer: 'Nie jako pojedyncza część. Od 1997 GM stosował pakiet: pompa 130 GPM i dwa termostaty. Mocna pompa z jednym termostatem (ok. 90 GPM przepływu) grozi kawitacją i skokami ciśnienia. Najpierw czysty pakiet chłodnic, sprzęgło wentylatora i termostaty 195 °F.' },
];

export default function Diesel65GuidePage() {
  const nodeCount = Object.keys(DIESEL65_NODES).length;
  const jsonLd = {
    '@context': 'https://schema.org', '@type': 'HowTo', author: { '@type': 'Organization', '@id': 'https://www.gmt400.pl/#organization', name: 'Redakcja GMT400.pl', url: 'https://www.gmt400.pl/o-projekcie' }, publisher: { '@type': 'Organization', '@id': 'https://www.gmt400.pl/#organization', name: 'Redakcja GMT400.pl', url: 'https://www.gmt400.pl/o-projekcie' }, 
    name: 'Diesel 6.5 GMT400',
    description: metadata.description,
    url: 'https://www.gmt400.pl/poradniki/diesel-65',
    step: [
      { '@type': 'HowToStep', name: 'Rocznik i pompa', text: 'Ustal DB2 (1992–1993) czy DS4 (1994+); PMD występuje tylko w DS4.' },
      { '@type': 'HowToStep', name: 'Zasilanie paliwa', text: 'Ciśnienie i wydajność lift pump na wejściu pompy, OPS, filtr i powietrze w paliwie.' },
      { '@type': 'HowToStep', name: 'PMD i świece', text: 'Gaśnięcie na ciepło: PMD z relokacją. Zimny start: opór świec 0,8–1,8 Ω i pobór 40–50 A.' },
      { '@type': 'HowToStep', name: 'Chłodzenie i boost', text: 'Pakiet 1997+ jako całość; wastegate min. 15 inHg na wolnych obrotach.' },
    ],
  };
  return (
    <div className="mx-auto min-h-screen max-w-5xl bg-transparent px-4 py-6 pb-28 text-white sm:px-5 sm:py-10">
      <Breadcrumbs items={[{ label: 'Poradniki', href: '/poradniki' }, { label: 'Diesel 6.5' }]} />
      <header className="premium-card mt-3 p-4 sm:p-6">
        <p className="text-xs font-semibold uppercase tracking-widest text-silver-400">Przewodnik krok po kroku · drzewko decyzyjne</p>
        <h1 className="mt-1 text-3xl font-bold sm:text-4xl">Diesel 6.5 GMT400 — PMD, lift pump i świece bez zgadywania</h1>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-neutral-300">Gaśnie na ciepło, ciężko odpala zimą, szarpie pod obciążeniem albo grzeje się z przyczepą? Idź od objawu: PMD/FSD i relokacja, lift pump i OPS, świece żarowe i sterownik, DB2 vs DS4, chłodzenie 1997+ oraz wastegate. Drogą pompę wtryskową diagnozujemy na końcu, nie na początku.</p>
        <div className="mt-3">
          <EntryBadges label="Zakres przewodnika diesla 6.5" badges={[
            { label: `Węzły drzewka: ${nodeCount}`, tone: 'accent' },
            { label: 'PMD · lift pump · świece', tone: 'accent' },
            { label: 'DB2 1992–1993 / DS4 1994+' },
            { label: 'Świece 0,8–1,8 Ω' },
          ]} />
        </div>
        <ul className="mt-4 flex flex-wrap gap-2 text-xs">
          {[
            ['/poradniki/chlodzenie', 'Przewodnik: chłodzenie'],
            ['/poradniki/rozruch-ladowanie', 'Przewodnik: rozruch i ładowanie'],
            ['/kody-obd', 'Kody OBD'],
            ['/poradniki/egr', 'Przewodnik: EGR'],
            ['/poradniki/zamiennosc', 'Przewodnik: zamienność części'],
            ['/poradniki/tuning', 'Przewodnik: tuning'],
            ['/poradniki/tips-tricks', 'Przewodnik: Tips & tricks'],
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
        <GuideTree nodes={DIESEL65_NODES} startId={DIESEL65_START} parts={DIESEL65_PARTS} tools={DIESEL65_TOOLS} graphics={DIESEL65_GRAPHICS} />
      </div>

      <section aria-labelledby="grafiki-diesel65" className="mt-10">
        <h2 id="grafiki-diesel65" className="text-2xl font-semibold">Diesel 6.5 na rysunkach technicznych</h2>
        <p className="mt-1 max-w-prose text-sm text-neutral-300">Cztery plansze blueprint bez napisów na rysunku: relokacja PMD, droga paliwa, świece żarowe i chłodzenie z dwoma termostatami. Legenda w HTML pod każdą grafiką.</p>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {Object.values(DIESEL65_GRAPHICS).map(graphic => (<GuideGraphic key={graphic.id} graphic={graphic} />))}
        </div>
      </section>

      <section aria-labelledby="wartosci-diesel65" className="mt-10">
        <h2 id="wartosci-diesel65" className="text-2xl font-semibold">Wartości i procedury ze źródłami</h2>
        <div className="mt-4 overflow-x-auto rounded-2xl border border-white/10 bg-neutral-900">
          <table className="w-full min-w-[460px] text-left text-sm">
            <thead><tr className="border-b border-white/10 bg-white/5 text-xs uppercase tracking-wide text-neutral-400">
              <th scope="col" className="px-4 py-2.5">Parametr</th><th scope="col" className="px-4 py-2.5">Wartość</th><th scope="col" className="px-4 py-2.5">Źródło</th>
            </tr></thead>
            <tbody>
              {DIESEL65_VALUES.map(v => (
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

      <section aria-labelledby="czesci-diesel65" className="mt-10">
        <h2 id="czesci-diesel65" className="text-2xl font-semibold">Części i narzędzia — numery klikalne</h2>
        <p className="mt-1 max-w-prose text-sm text-neutral-300">Kliknij nazwę części, aby otworzyć wyszukiwanie na Amazonie. Linki do Amazon.de (tag afiliacyjny tylko po ustawieniu go dla rynku DE) — gdy tag jest aktywny, nie płacisz więcej. Konkretnych produktów (ASIN) i cen nie pokazujemy, bo nie zweryfikowaliśmy ich w tej sesji; dobór potwierdź po roczniku, pompie (DB2/DS4) i VIN.</p>
        <div className="mt-4 rounded-2xl border border-amber-500/30 bg-gradient-to-br from-neutral-900 to-neutral-950 px-4 py-3">
          <ul className="space-y-2.5" data-testid="diesel65-parts-all">
            {DIESEL65_PARTS.map(part => (
              <li key={part.id} className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-neutral-300">
                <a href={partHref(part)} target="_blank" rel={amazonRel('de')} className="inline-flex min-h-11 items-center gap-1 rounded-lg border border-amber-500/40 bg-amber-600/10 px-3 py-1.5 text-xs font-semibold text-amber-300 transition hover:border-amber-400 hover:bg-amber-600/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400">{part.number} <span className="font-normal opacity-70">{amazonLinkLabel(part)}</span> <span aria-hidden="true" className="opacity-60">↗</span></a>
                <span>{part.name} — {part.fitment}{part.note ? <span className="block text-xs text-neutral-400">{part.note}</span> : null}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="mt-4">
          <h3 className="text-lg font-semibold">Narzędzia</h3>
          <ul className="mt-2 flex flex-wrap gap-2" data-testid="diesel65-tools-all">
            {DIESEL65_TOOLS.map(tool => (
              <li key={tool.name}>
                <a href={toolHref(tool)} target="_blank" rel={amazonRel('de')} title={tool.note} className="inline-flex min-h-11 items-center gap-1 rounded-lg border border-amber-500/40 bg-amber-600/10 px-3 py-1.5 text-xs font-semibold text-amber-300 transition hover:border-amber-400 hover:bg-amber-600/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400">{tool.name} <span className="font-normal opacity-70">{amazonLinkLabel({ search: tool.search })}</span> <span aria-hidden="true" className="opacity-60">↗</span></a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="mapa-drzewka-diesel65" className="mt-10">
        <h2 id="mapa-drzewka-diesel65" className="text-2xl font-semibold">Mapa drzewka</h2>
        <p className="mt-1 max-w-prose text-sm text-neutral-300">{nodeCount} węzłów: gaśnięcie na ciepło, zimny start, szarpanie, brak startu, przegrzanie, czarny dym, kody DS4, DB2 vs DS4, pomiary, plany napraw oraz mity i eksploatacja w Polsce.</p>
        <ul className="mt-4 grid gap-2 sm:grid-cols-2">
          {Object.values(DIESEL65_NODES).map(node => (
            <li key={node.id} className="rounded-xl border border-white/10 bg-neutral-900 px-4 py-3">
              <p className="m-0 text-sm font-semibold text-neutral-100"><span className="mr-2 font-mono text-xs text-amber-300">{node.id}</span>{node.title}</p>
              <p className="mt-1 text-xs leading-relaxed text-neutral-400">{node.short}</p>
            </li>
          ))}
        </ul>
      </section>

      <div className="mt-10">
        <AccordionSection title="Częste pytania o diesla 6.5 GMT400"><FAQ items={faqItems} /></AccordionSection>
        <AccordionSection title="Źródła przewodnika">
          <ul className="list-disc space-y-1.5 pl-5 text-sm text-neutral-300">
            <li>DieselHub (otwarte w sesji 25.12.2026): <a href="https://www.dieselhub.com/maintenance/6.5-diesel-pmd-relocation.html" target="_blank" rel="noopener noreferrer" className="font-semibold text-amber-300 underline underline-offset-2">PMD/FSD — objawy, rezystor #1–#9, czarny/szary, relokacja</a>, <a href="https://www.dieselhub.com/maintenance/6.5-diesel-glow-plugs.html" target="_blank" rel="noopener noreferrer" className="font-semibold text-amber-300 underline underline-offset-2">świece żarowe — 0,8–1,8 Ω, pobór 40–50 A, 60G</a>, <a href="https://www.dieselhub.com/maintenance/6.5-diesel-wastegate-solenoid.html" target="_blank" rel="noopener noreferrer" className="font-semibold text-amber-300 underline underline-offset-2">solenoid wastegate — 15 inHg na wolnych</a>.</li>
            <li>The Diesel Page (otwarte w sesji 25.12.2026): <a href="https://www.thedieselpage.com/features/dualstats.htm" target="_blank" rel="noopener noreferrer" className="font-semibold text-amber-300 underline underline-offset-2">podwójne termostaty i pompa 130 GPM od 1997</a> — pakiet jako całość, ryzyko kawitacji przy jednym termostacie.</li>
            <li>Materiały otwarte w tej samej sesji: DB2 1992–1993 vs DS4 1994+, lift pump/OPS i procedury ciśnienia zależne od rocznika (oznaczone NIEPEWNOŚĆ), kody P0251/P0370/P1216/P1217 i wpływ powietrza w paliwie. Fora właścicieli streszczone własnymi słowami.</li>
            <li>Grafiki to własne schematy blueprint SVG bez napisów na rysunku; legenda jest w HTML.</li>
          </ul>
        </AccordionSection>
      </div>
      <JsonLd data={jsonLd} />
    </div>
  );
}
