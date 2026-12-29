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
  FELGI_GRAPHICS,
  FELGI_NODES,
  FELGI_PARTS,
  FELGI_START,
  FELGI_TOOLS,
  FELGI_VALUES,
} from '../../../lib/felgi-guide';

export const dynamic = 'force-static';
export const revalidate = false;

import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Felgi i opony GMT400 — rozmiar fabryczny, ET, 285 bez lifta, momenty',
  description: 'Felgi i opony GMT400: rozmiar ze SPID, rozstaw 6×139,7, M14×1,5, ET/backspacing, opona AT/MT/zimowa, największa bez lifta, moment 170 N·m, rotacja, zapas.',
  alternates: { canonical: 'https://www.gmt400.pl/poradniki/felgi-opony' },
  openGraph: {
    type: 'website',
    locale: 'pl_PL',
    siteName: 'GMT400',
    url: 'https://www.gmt400.pl/poradniki/felgi-opony',
    title: 'Felgi i opony GMT400 — przewodnik krok po kroku',
    description: 'Od fabrycznego rozmiaru do finału: ET/backspacing, 285/75R16 bez lifta, momenty, ciśnienia i rotacja.',
  },
}, { path: '/poradniki/felgi-opony', type: 'article' });

const faqItems = [
  {
    question: 'Jaki jest fabryczny rozmiar opon w moim GMT400?',
    answer: 'Sprawdź naklejkę opon na tylnej krawędzi drzwi kierowcy (rozmiar i ciśnienie na zimno) oraz kody RPO na naklejce SPID. Manual 1999 podaje m.in. P245/75R16 109S i P265/75R16 114S (tom 1, s. 0-17, 3-123).',
  },
  {
    question: 'Czy 285/75R16 wejdzie bez lifta?',
    answer: 'Opinie właścicieli z forum gmt400.com: na fabrycznych felgach zwykle tak, na fabrycznej wysokości albo przy lekkim podkręceniu drążków. Inne ET felgi zmienia dopasowanie, a przy przełożeniu 3,42 licz się z utratą dynamiki. Przymierz koło testowe przy pełnym skręcie.',
  },
  {
    question: 'Jaki moment dokręcania nakrętek kół?',
    answer: 'Manual GM 1999: 170 N·m (125 lb·ft) dla kół 5, 6 i 8-śrubowych, dokręcanie na krzyż na czystych i suchych powierzchniach (tom 1, s. 3-105, 3-111). Wartość 140 lb·ft dla lat 1995–98 wymaga potwierdzenia w manualu rocznika. Nakrętka piasty K to 225 N·m, nie 240 N·m z GMT800.',
  },
  {
    question: 'ET44 czy ET50 dla Tahoe 4WD 1999?',
    answer: 'Rozbieżność jest nierozstrzygnięta w źródłach wtórnych. Rozstrzyga stempel na feldze: kod przy wentylu felgi stalowej albo kod i numer odlany na odwrocie felgi aluminiowej (tom 1, s. 3-107), ewentualnie pomiar backspacingu.',
  },
];

export default function FelgiGuidePage() {
  const nodeCount = Object.keys(FELGI_NODES).length;
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'HowTo', author: { '@type': 'Organization', '@id': 'https://www.gmt400.pl/#organization', name: 'Redakcja GMT400.pl', url: 'https://www.gmt400.pl/o-projekcie' }, publisher: { '@type': 'Organization', '@id': 'https://www.gmt400.pl/#organization', name: 'Redakcja GMT400.pl', url: 'https://www.gmt400.pl/o-projekcie' }, 
    name: 'Dobór felg i opon GMT400',
    description: metadata.description,
    url: 'https://www.gmt400.pl/poradniki/felgi-opony',
    step: [
      { '@type': 'HowToStep', name: 'Ustal rozmiar fabryczny', text: 'Naklejka drzwi kierowcy i kody RPO na SPID: rozmiar, indeksy, ciśnienie, GVWR i GAWR.' },
      { '@type': 'HowToStep', name: 'Dobierz felgę i oponę', text: 'Rozstaw 6×139,7, ET i backspacing, otwór centrujący, nośność, średnica opony i typ bieżnika.' },
      { '@type': 'HowToStep', name: 'Zamontuj i eksploatuj', text: 'Dokręcanie na krzyż momentem z manuala, ciśnienie na zimno, rotacja co 10–12,5 tys. km, zapas tej samej średnicy.' },
    ],
  };

  return (
    <div className="mx-auto min-h-screen max-w-5xl bg-transparent px-4 py-6 pb-28 text-white sm:px-5 sm:py-10">
      <Breadcrumbs items={[{ label: 'Przewodniki', href: '/poradniki' }, { label: 'Felgi i opony' }]} />

      <header className="premium-card mt-3 p-4 sm:p-6">
        <p className="text-xs font-semibold uppercase tracking-widest text-silver-400">Przewodnik krok po kroku · drzewko decyzyjne</p>
        <h1 className="mt-1 text-3xl font-bold sm:text-4xl">Felgi i opony — od rozmiaru fabrycznego do montażu</h1>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-neutral-300">Nie wiesz, jaki rozmiar był fabrycznie, czy 285 wejdzie bez lifta, albo dlaczego koło ociera przy skręcie? Wybierz kafelek i idź od naklejki drzwi i SPID, przez ET i backspacing, do montażu z momentem z manuala. Rozbieżności ET44/ET50 i momentu kół pokazujemy wprost.</p>
        <div className="mt-3">
          <EntryBadges
            label="Zakres przewodnika Felgi i opony"
            badges={[
              { label: `Węzły drzewka: ${nodeCount}`, tone: 'accent' },
              { label: '6×139,7 · M14×1,5 · klucz 22 mm', tone: 'accent' },
              { label: 'Moment kół 170 N·m (1999)' },
              { label: 'Źródła: manual GM 1999 tom 1 + forum' },
            ]}
          />
        </div>
        <ul className="mt-4 flex flex-wrap gap-2 text-xs">
          {[
            ['/narzedzia/rpo', 'Dekoder RPO'],
            ['/modele', 'Modele GMT400'],
            ['/poradniki/hamulce-abs', 'Przewodnik: hamulce i ABS'],
            ['/poradniki/naped-4x4', 'Przewodnik: napęd 4x4 NVG 246'],
            ['/poradniki/skrzynia-4l60e', 'Przewodnik: skrzynia 4L60-E'],
            ['/momenty-dokrecania', 'Momenty dokręcania'],
            ['/diagnoza', 'Diagnoza objawów'],
            ['/usterki', 'Baza usterek'],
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
        <GuideTree nodes={FELGI_NODES} startId={FELGI_START} parts={FELGI_PARTS} tools={FELGI_TOOLS} graphics={FELGI_GRAPHICS} />
      </div>

      <section aria-labelledby="grafiki-felgi-opony" className="mt-10">
        <h2 id="grafiki-felgi-opony" className="text-2xl font-semibold">Felgi i opony na rysunkach technicznych</h2>
        <p className="mt-1 max-w-prose text-sm text-neutral-300">Cztery plansze blueprint bez napisów na rysunku: parametry felgi ET i backspacing, porównanie średnic opon, ocieranie przy pełnym skręcie oraz sekwencja dokręcania nakrętek na krzyż. Legenda w HTML pod każdą grafiką.</p>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {Object.values(FELGI_GRAPHICS).map(graphic => (
            <GuideGraphic key={graphic.id} graphic={graphic} />
          ))}
        </div>
      </section>

      <section aria-labelledby="wartosci-felgi-opony" className="mt-10">
        <h2 id="wartosci-felgi-opony" className="text-2xl font-semibold">Wartości zweryfikowane w manualu GM 1999</h2>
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
              {FELGI_VALUES.map(v => (
                <tr key={v.label} className="border-b border-white/5 last:border-0">
                  <th scope="row" className="px-4 py-2.5 font-medium text-neutral-200">{v.label}</th>
                  <td className="px-4 py-2.5 font-semibold text-amber-200">{v.value}</td>
                  <td className="px-4 py-2.5 text-xs text-neutral-400">{v.source}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-2 text-xs text-neutral-400">
          Pełna tabela: <Link href="/momenty-dokrecania" className="font-semibold text-amber-300 underline underline-offset-2">momenty dokręcania</Link>.
        </p>
      </section>

      <section aria-labelledby="czesci-felgi-opony" className="mt-10">
        <h2 id="czesci-felgi-opony" className="text-2xl font-semibold">Części i narzędzia — numery klikalne</h2>
        <p className="mt-1 max-w-prose text-sm text-neutral-300">Kliknij numer części, aby otworzyć wyszukiwanie na Amazonie. Linki do Amazon.de (tag afiliacyjny tylko po ustawieniu go dla rynku DE) — gdy tag jest aktywny, nie płacisz więcej. Cen i konkretnych produktów (ASIN) nie pokazujemy, bo nie udało się ich zweryfikować w tej sesji; numery Dorman pochodzą z planu poradnika i wymagają porównania z częścią z auta.</p>
        <div className="mt-4 rounded-2xl border border-amber-500/30 bg-gradient-to-br from-neutral-900 to-neutral-950 px-4 py-3">
          <ul className="space-y-2.5" data-testid="felgi-opony-parts-all">
            {FELGI_PARTS.map(part => (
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
          <ul className="mt-2 flex flex-wrap gap-2" data-testid="felgi-opony-tools-all">
            {FELGI_TOOLS.map(tool => (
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

      <section aria-labelledby="mapa-drzewka-felgi-opony" className="mt-10">
        <h2 id="mapa-drzewka-felgi-opony" className="text-2xl font-semibold">Mapa drzewka</h2>
        <p className="mt-1 max-w-prose text-sm text-neutral-300">{nodeCount} węzłów: rozmiar fabryczny, dobór felgi i opony, największa opona bez lifta, objawy złego doboru oraz montaż i eksploatacja; testy SPID, parametrów felgi, średnic i indeksów, bieżnika, 285 bez lifta, kluczy skrętnych, skutków większych kół, ocierania, ściągania, montażu, ciśnień, rotacji i przepisów oraz liście rozwiązań.</p>
        <ul className="mt-4 grid gap-2 sm:grid-cols-2">
          {Object.values(FELGI_NODES).map(node => (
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
        <AccordionSection title="Częste pytania o felgi i opony">
          <FAQ items={faqItems} />
        </AccordionSection>
        <AccordionSection title="Źródła przewodnika">
          <ul className="list-disc space-y-1.5 pl-5 text-sm text-neutral-300">
            <li>Manual serwisowy GM 1999 C/K Truck, tom 1 (GMT/99-CK-1): naklejka certyfikacyjna s. 0-10, SPID i lista RPO s. 0-16–0-18, ciśnienia s. 0-45, harmonogram rotacji s. 0-47, bicie koła s. 0-81, nakrętka piasty K s. 3-31, Tires and Wheels s. 3-105–3-123, nakrętka półosi s. 4-54.</li>
            <li>Forum gmt400.com (opinie właścicieli, streszczone własnymi słowami): <a href="https://www.gmt400.com/threads/biggest-tire-possible-on-stock-suspension-and-setup.36076/" target="_blank" rel="noopener noreferrer" className="font-semibold text-amber-300 underline underline-offset-2">największa opona na fabrycznym zawieszeniu</a> oraz <a href="https://www.gmt400.com/threads/wheel-hitting-bumper-will-new-torsion-key-fix-it.61708/" target="_blank" rel="noopener noreferrer" className="font-semibold text-amber-300 underline underline-offset-2">ocieranie o zderzak i klucze skrętne</a>.</li>
            <li>Rozbieżności oznaczone w treści: ET44 vs ET50 dla Tahoe 4WD 1999 (rozstrzyga stempel felgi), moment kół 170 N·m z manuala 1999 wobec 140 lb·ft do potwierdzenia dla 1995–98, piasta 78,1 mm ze źródeł wtórnych do zweryfikowania pomiarem.</li>
            <li>Grafiki to własne schematy blueprint SVG bez napisów na rysunku; legenda jest w HTML. Narzędzie generowania obrazów nie było użyte.</li>
            <li>Przepisy PL opisane ogólnie, bez porady prawnej — formalności zmiany rozmiaru potwierdź u diagnosty.</li>
          </ul>
        </AccordionSection>
      </div>

      <JsonLd data={jsonLd} />
    </div>
  );
}
