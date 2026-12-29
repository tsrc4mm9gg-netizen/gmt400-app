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
  HISTORIA_KONWERSJE_GRAPHICS,
  HISTORIA_KONWERSJE_NODES,
  HISTORIA_KONWERSJE_PARTS,
  HISTORIA_KONWERSJE_START,
  HISTORIA_KONWERSJE_TOOLS,
  HISTORIA_KONWERSJE_VALUES,
} from '../../../lib/historia-konwersje-guide';

export const dynamic = 'force-static';
export const revalidate = false;

import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Historia, wersje i konwersje GMT400 — grille, deska, Escalade, Denali, tempomat, 14-bolt',
  description: 'Drzewko decyzyjne: oś czasu GMT400 1988–2000, swap grille 1994+, deska 1995+, front clip Escalade/Denali, tempomat, holowanie i most 14-bolt SF.',
  alternates: { canonical: 'https://www.gmt400.pl/poradniki/historia-wersje-konwersje' },
  openGraph: {
    type: 'website', locale: 'pl_PL', siteName: 'GMT400',
    url: 'https://www.gmt400.pl/poradniki/historia-wersje-konwersje',
    title: 'Historia, wersje i konwersje GMT400 — przewodnik krok po kroku',
    description: 'Od rozpoznania rocznika po plan konwersji: grille, deska, Escalade/Denali, tempomat, holowanie i 14-bolt.',
  },
}, { path: '/poradniki/historia-wersje-konwersje', type: 'article' });

const faqItems = [
  { question: 'Czym różni się GMT400 1988–1993 od 1994–1998 z przodu?', answer: 'W 1994 r. wszedł nowy grille z szerszym pasem środkowym, kierunki zeszły do zderzaka, a pod grille pojawił się inny filler panel. Reflektor composite jest ten sam od 1990 r., ale sidemarkery i lampy narożne nie wymieniają się między generacjami ani między Chevy i GMC.' },
  { question: 'Czy deskę 1995+ da się przełożyć do auta 1988–1994?', answer: 'Tak, ale jako kompletny system: deska z wiązką, HVAC, zegary, kolumna z airbagiem, boczki drzwi i konsola z jednego dawcy. Sam plastik deski bez wiązki i HVAC kończy się hybrydą, w której nic nie działa jak fabryka.' },
  { question: 'Czy Escalade 1999–2000 to prawdziwy Cadillac?', answer: 'Mechanicznie to GMT400 z 5.7 L31, 4L60-E i napędem 4WD, blisko spokrewniony z Yukonem Denali. Cadillac różni się grille, kolorami, drewnem i detalami wnętrza. Konwersja Denali na Escalade nie tworzy fabrycznego Escalade.' },
  { question: 'Jak działa tempomat w późnym GMT400?', answer: 'Moduł ze silnikiem krokowym nawija linkę przepustnicy. Potrzebuje zasilania, masy, sygnałów manetki (ON, SET, RESUME), sprawnego włącznika hamulca i sygnału prędkości z VCM. Najczęstsze przyczyny braku działania to włącznik hamulca i urwane przewody manetki.' },
  { question: 'Ile może holować Suburban GMT400?', answer: 'Zależy od silnika, przełożenia mostu i wersji. Suburban 2500 7.4 z przełożeniem 4.10 ma w instrukcji 1999 do 10 000 lb, a 5.7 wyraźnie mniej. W Polsce decyduje DMC przyczepy z dowodu rejestracyjnego i homologacja haka.' },
  { question: 'Czy 14-bolt pasuje w miejsce 10-bolt bez zmiany felg?', answer: 'Wersja semi-float 9,5 cala 6-lug zachowuje rozstaw 6×5,5 i większe bębny. Półki resorów pasują, ale potrzebne są nowe U-bolty, krzyżak konwersyjny i sprawdzenie linek ręcznego oraz mocowań stabilizatora.' },
];

export default function HistoriaWersjeKonwersjeGuidePage() {
  const nodeCount = Object.keys(HISTORIA_KONWERSJE_NODES).length;
  const jsonLd = {
    '@context': 'https://schema.org', '@type': 'HowTo', author: { '@type': 'Organization', '@id': 'https://www.gmt400.pl/#organization', name: 'Redakcja GMT400.pl', url: 'https://www.gmt400.pl/o-projekcie' }, publisher: { '@type': 'Organization', '@id': 'https://www.gmt400.pl/#organization', name: 'Redakcja GMT400.pl', url: 'https://www.gmt400.pl/o-projekcie' }, 
    name: 'Historia, wersje i konwersje GMT400',
    description: metadata.description,
    url: 'https://www.gmt400.pl/poradniki/historia-wersje-konwersje',
    step: [
      { '@type': 'HowToStep', name: 'Rozpoznaj auto', text: 'Rocznik, grille, deska, VIN i RPO/SPID przed zakupem części.' },
      { '@type': 'HowToStep', name: 'Wybierz konwersję', text: 'Grille, deska, Escalade/Denali, tempomat, holowanie albo 14-bolt.' },
      { '@type': 'HowToStep', name: 'Kup komplet z dawcy', text: 'Wiązki, klipsy, fillery i drobiazgi razem z głównym elementem.' },
      { '@type': 'HowToStep', name: 'Weryfikacja', text: 'Światła, HVAC, tempomat, hamulce przyczepy i most po montażu.' },
    ],
  };
  return (
    <div className="mx-auto min-h-screen max-w-5xl bg-transparent px-4 py-6 pb-28 text-white sm:px-5 sm:py-10">
      <Breadcrumbs items={[{ label: 'Poradniki', href: '/poradniki' }, { label: 'Historia, wersje i konwersje' }]} />
      <header className="premium-card mt-3 p-4 sm:p-6">
        <p className="text-xs font-semibold uppercase tracking-widest text-silver-400">Przewodnik krok po kroku · drzewko decyzyjne</p>
        <h1 className="mt-1 text-3xl font-bold sm:text-4xl">Historia, wersje i konwersje GMT400 — grille, deska, Escalade, tempomat i 14-bolt</h1>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-neutral-300">Nie wiesz, który grille pasuje, czy deska 1995 wejdzie do starszego auta, ile naprawdę może holować Twój Suburban albo czy 14-bolt zachowa felgi? Idź od celu: oś czasu, rozpoznanie wersji, ocena konwersji i plan z listą części.</p>
        <div className="mt-3">
          <EntryBadges label="Zakres przewodnika historii i konwersji" badges={[
            { label: `Węzły drzewka: ${nodeCount}`, tone: 'accent' },
            { label: '1988–2000 · grille 1994 · deska 1995', tone: 'accent' },
            { label: 'Escalade / Denali 1999–2000' },
            { label: 'Tempomat · holowanie · 14-bolt' },
          ]} />
        </div>
        <ul className="mt-4 flex flex-wrap gap-2 text-xs">
          {[
            ['/modele', 'Modele GMT400'],
            ['/poradniki/zamiennosc', 'Przewodnik: zamienność'],
            ['/poradniki/wnetrze', 'Przewodnik: wnętrze'],
            ['/poradniki/tylny-most', 'Przewodnik: tylny most'],
            ['/poradniki/swiatla-4hi', 'Przewodnik: światła 4-HI'],
            ['/poradniki/hamulce-abs', 'Przewodnik: hamulce i ABS'],
            ['/poradniki/gdzie-kupic', 'Gdzie kupić części'],
            ['/diagnoza', 'Diagnoza objawów'],
            ['/narzedzia/rpo', 'Dekoder RPO'],
            ['/vin', 'Dekoder VIN'],
          ].map(([href, label]) => (
            <li key={href}>
              <Link href={href} className="inline-flex min-h-11 items-center rounded-md border border-white/15 bg-white/5 px-3 py-1.5 font-semibold text-neutral-200 transition hover:border-amber-400/60 hover:text-amber-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400">{label}</Link>
            </li>
          ))}
        </ul>
      </header>

      <div className="mt-6">
        <GuideTree nodes={HISTORIA_KONWERSJE_NODES} startId={HISTORIA_KONWERSJE_START} parts={HISTORIA_KONWERSJE_PARTS} tools={HISTORIA_KONWERSJE_TOOLS} graphics={HISTORIA_KONWERSJE_GRAPHICS} />
      </div>

      <section aria-labelledby="grafiki-historia-konwersje" className="mt-10">
        <h2 id="grafiki-historia-konwersje" className="text-2xl font-semibold">Konwersje na rysunkach technicznych</h2>
        <p className="mt-1 max-w-prose text-sm text-neutral-300">Cztery plansze blueprint bez napisów na rysunku: grille i reflektory, deska z tempomatem, front clip Escalade/Denali oraz holowanie z mostami 14-bolt. Legenda w HTML pod każdą grafiką.</p>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {Object.values(HISTORIA_KONWERSJE_GRAPHICS).map(graphic => (<GuideGraphic key={graphic.id} graphic={graphic} />))}
        </div>
      </section>

      <section aria-labelledby="wartosci-historia-konwersje" className="mt-10">
        <h2 id="wartosci-historia-konwersje" className="text-2xl font-semibold">Daty, limity i wartości ze źródłami</h2>
        <div className="mt-4 overflow-x-auto rounded-2xl border border-white/10 bg-neutral-900">
          <table className="w-full min-w-[460px] text-left text-sm">
            <thead><tr className="border-b border-white/10 bg-white/5 text-xs uppercase tracking-wide text-neutral-400">
              <th scope="col" className="px-4 py-2.5">Parametr</th><th scope="col" className="px-4 py-2.5">Wartość</th><th scope="col" className="px-4 py-2.5">Źródło</th>
            </tr></thead>
            <tbody>
              {HISTORIA_KONWERSJE_VALUES.map(v => (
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

      <section aria-labelledby="czesci-historia-konwersje" className="mt-10">
        <h2 id="czesci-historia-konwersje" className="text-2xl font-semibold">Części i narzędzia — numery klikalne</h2>
        <p className="mt-1 max-w-prose text-sm text-neutral-300">Kliknij nazwę części, aby otworzyć wyszukiwanie na Amazonie. Linki do Amazon.de (tag afiliacyjny tylko po ustawieniu go dla rynku DE) — gdy tag jest aktywny, nie płacisz więcej. Konkretnych produktów (ASIN) i cen nie pokazujemy, bo nie zweryfikowaliśmy ich w tej sesji; dobór potwierdź po roczniku, marce, typie świateł/deski i VIN.</p>
        <div className="mt-4 rounded-2xl border border-amber-500/30 bg-gradient-to-br from-neutral-900 to-neutral-950 px-4 py-3">
          <ul className="space-y-2.5" data-testid="historia-konwersje-parts-all">
            {HISTORIA_KONWERSJE_PARTS.map(part => (
              <li key={part.id} className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-neutral-300">
                <a href={partHref(part)} target="_blank" rel={amazonRel('de')} className="inline-flex min-h-11 items-center gap-1 rounded-lg border border-amber-500/40 bg-amber-600/10 px-3 py-1.5 text-xs font-semibold text-amber-300 transition hover:border-amber-400 hover:bg-amber-600/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400">{part.number} <span className="font-normal opacity-70">{amazonLinkLabel(part)}</span> <span aria-hidden="true" className="opacity-60">↗</span></a>
                <span>{part.name} — {part.fitment}{part.note ? <span className="block text-xs text-neutral-400">{part.note}</span> : null}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="mt-4">
          <h3 className="text-lg font-semibold">Narzędzia</h3>
          <ul className="mt-2 flex flex-wrap gap-2" data-testid="historia-konwersje-tools-all">
            {HISTORIA_KONWERSJE_TOOLS.map(tool => (
              <li key={tool.name}>
                <a href={toolHref(tool)} target="_blank" rel={amazonRel('de')} title={tool.note} className="inline-flex min-h-11 items-center gap-1 rounded-lg border border-amber-500/40 bg-amber-600/10 px-3 py-1.5 text-xs font-semibold text-amber-300 transition hover:border-amber-400 hover:bg-amber-600/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400">{tool.name} <span className="font-normal opacity-70">{amazonLinkLabel({ search: tool.search })}</span> <span aria-hidden="true" className="opacity-60">↗</span></a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="mapa-drzewka-historia-konwersje" className="mt-10">
        <h2 id="mapa-drzewka-historia-konwersje" className="text-2xl font-semibold">Mapa drzewka</h2>
        <p className="mt-1 max-w-prose text-sm text-neutral-300">{nodeCount} węzłów: historia i wersje, grille, deska, Escalade/Denali, tempomat, holowanie, 14-bolt, identyfikacja, zakup dawcy oraz plany konwersji.</p>
        <ul className="mt-4 grid gap-2 sm:grid-cols-2">
          {Object.values(HISTORIA_KONWERSJE_NODES).map(node => (
            <li key={node.id} className="rounded-xl border border-white/10 bg-neutral-900 px-4 py-3">
              <p className="m-0 text-sm font-semibold text-neutral-100"><span className="mr-2 font-mono text-xs text-amber-300">{node.id}</span>{node.title}</p>
              <p className="mt-1 text-xs leading-relaxed text-neutral-400">{node.short}</p>
            </li>
          ))}
        </ul>
      </section>

      <div className="mt-10">
        <AccordionSection title="Częste pytania o historię i konwersje GMT400"><FAQ items={faqItems} /></AccordionSection>
        <AccordionSection title="Źródła przewodnika">
          <ul className="list-disc space-y-1.5 pl-5 text-sm text-neutral-300">
            <li>Zestawienia roczników otwarte w sesji 25.12.2026: <a href="https://www.streettrucksmag.com/evolution-of-the-chevy/" target="_blank" rel="noopener noreferrer" className="font-semibold text-amber-300 underline underline-offset-2">Street Trucks — Evolution of the Chevy</a> oraz <a href="https://obsfabshop.com/reference/year-changes/" target="_blank" rel="noopener noreferrer" className="font-semibold text-amber-300 underline underline-offset-2">OBS Fab Shop — zmiany rocznikowe</a>.</li>
            <li>Escalade/Denali: <a href="https://www.edmunds.com/cadillac/escalade/1999/review/" target="_blank" rel="noopener noreferrer" className="font-semibold text-amber-300 underline underline-offset-2">Edmunds 1999 Escalade</a> i <a href="https://www.hagerty.com/media/automotive-history/25-years-ago-the-cadillac-escalade-changed-our-lives/" target="_blank" rel="noopener noreferrer" className="font-semibold text-amber-300 underline underline-offset-2">Hagerty o Denali/Escalade</a>.</li>
            <li>Grille swap i reflektory, deska 1995, opis obwodu tempomatu GM 1998/1999 (kopia wtórna — potwierdź w manualu GM), instrukcja właściciela Suburban 1999 (limity holowania, wiązka 7-przewodowa) oraz MotorTrend o 14-bolt SF i swapie do Tahoe. Opis własnymi słowami.</li>
            <li>Grafiki to własne schematy blueprint SVG bez napisów na rysunku; legenda jest w HTML.</li>
          </ul>
        </AccordionSection>
      </div>
      <JsonLd data={jsonLd} />
    </div>
  );
}
