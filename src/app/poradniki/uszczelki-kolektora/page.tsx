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
  USZCZELKI_GRAPHICS,
  USZCZELKI_NODES,
  USZCZELKI_PARTS,
  USZCZELKI_START,
  USZCZELKI_TOOLS,
  USZCZELKI_VALUES,
} from '../../../lib/uszczelki-guide';

export const dynamic = 'force-static';
export const revalidate = false;

import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Uszczelki kolektora dolotowego Vortec — przewodnik krok po kroku',
  description:
    'Uszczelki kolektora dolotowego Vortec 5.0 L30 / 5.7 L31 (1996–2000): ubytek płynu, wyciek w narożnikach, płyn w oleju, misfire, DEX-COOL, momenty 3→12→15 N·m.',
  alternates: { canonical: 'https://www.gmt400.pl/poradniki/uszczelki-kolektora' },
  openGraph: {
    type: 'website',
    locale: 'pl_PL',
    siteName: 'GMT400',
    url: 'https://www.gmt400.pl/poradniki/uszczelki-kolektora',
    title: 'Uszczelki kolektora Vortec — przewodnik krok po kroku',
    description: 'Od objawu do rozwiązania: test ciśnieniowy, lokalizacja wycieku, DEX-COOL, momenty 3→12→15 N·m.',
  },
}, { path: '/poradniki/uszczelki-kolektora', type: 'article' });

const faqItems = [
  {
    question: 'Jakim momentem dokręca się dolny kolektor Vortec 5.7?',
    answer:
      'Bardzo niskim, w trzech etapach i w kolejności 1–8: 3 N·m, potem 12 N·m, finalnie 15 N·m (manual GM 1999 tom 2, s. 6-209). Górny kolektor: 5 N·m, potem 10 N·m. Dla 7.4 L29 wartości są inne: 30 → 40 N·m — nie przenoś ich na 5.0/5.7.',
  },
  {
    question: 'Uszczelki z rdzeniem metalowym czy plastikowe OEM?',
    answer:
      'Pokazujemy obie szkoły. Metalowy rdzeń (np. Fel-Pro MS98000T) ma mniej pracować i pękać przy kanale płynu; plastikowy nośnik OEM-style jest fabryczny i tańszy, ale z wiekiem potrafi pękać. Niezależnie od wyboru decydują czyste powierzchnie, wałek RTV 5 mm na bloku i momenty w kolejności.',
  },
  {
    question: 'DEX-COOL czy zielony płyn po wymianie uszczelek?',
    answer:
      'Fabrycznie DEX-COOL 50/50, interwał 240 000 km lub 60 miesięcy. Zielony płyn z krzemianami to alternatywa po dokładnym płukaniu, z wymianą co ok. 2 lata; dolanie go do DEX-COOL bez płukania manual każe traktować wymianą po 50 000 km lub 24 miesiącach.',
  },
  {
    question: 'Płyn w oleju — kolektor czy uszczelka głowicy?',
    answer:
      'W Vortec 5.0/5.7 płyn do doliny silnika i oleju najczęściej wpuszcza uszczelka dolnego kolektora. Uszczelka głowicy częściej daje spaliny w płynie, białą parę z wydechu i twarde węże. Rozróżniają: test ciśnieniowy, block test i kompresja — drzewko prowadzi przez nie krok po kroku.',
  },
];

export default function UszczelkiGuidePage() {
  const nodeCount = Object.keys(USZCZELKI_NODES).length;
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'HowTo', author: { '@type': 'Organization', '@id': 'https://www.gmt400.pl/#organization', name: 'Redakcja GMT400.pl', url: 'https://www.gmt400.pl/o-projekcie' }, publisher: { '@type': 'Organization', '@id': 'https://www.gmt400.pl/#organization', name: 'Redakcja GMT400.pl', url: 'https://www.gmt400.pl/o-projekcie' }, 
    name: 'Diagnostyka i wymiana uszczelek kolektora dolotowego Vortec',
    description: metadata.description,
    url: 'https://www.gmt400.pl/poradniki/uszczelki-kolektora',
    step: [
      { '@type': 'HowToStep', name: 'Wybierz objaw', text: 'Ubytek płynu, płyn w oleju, misfire albo przegrzewanie.' },
      { '@type': 'HowToStep', name: 'Wykonaj test ciśnieniowy', text: 'Na zimnym silniku, sufit 138 kPa (20 psi), korek 103 kPa (15 psi).' },
      { '@type': 'HowToStep', name: 'Napraw wskazane źródło', text: 'Uszczelki kolektora 3→12→15 N·m w kolejności 1–8, pompa wody, termostat, węże albo głowica w warsztacie.' },
    ],
  };

  return (
    <div className="mx-auto min-h-screen max-w-5xl bg-transparent px-4 py-6 pb-28 text-white sm:px-5 sm:py-10">
      <Breadcrumbs items={[{ label: 'Przewodniki', href: '/poradniki' }, { label: 'Uszczelki kolektora Vortec' }]} />

      <header className="premium-card mt-3 p-4 sm:p-6">
        <p className="text-xs font-semibold uppercase tracking-widest text-silver-400">Przewodnik krok po kroku · drzewko decyzyjne</p>
        <h1 className="mt-1 text-3xl font-bold sm:text-4xl">Uszczelki kolektora Vortec — od objawu do rozwiązania</h1>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-neutral-300">
          Ubywa płynu, cieknie w narożnikach kolektora, „majonez” pod korkiem oleju albo misfire z kodami
          P0300/P0171/P0174? Wybierz kafelek objawu i idź testami — ciśnieniowym, lokalizacji wycieku,
          block testem i kompresją — do rozwiązania. Zakres główny: Vortec 5.0 L30 i 5.7 L31 1996–2000;
          7.4 L29 ma inne momenty, a 4.3 L35 oznaczamy „do zweryfikowania”.
        </p>
        <div className="mt-3">
          <EntryBadges
            label="Zakres przewodnika Uszczelki kolektora"
            badges={[
              { label: `Węzły drzewka: ${nodeCount}`, tone: 'accent' },
              { label: 'Silniki: L30 / L31 (+ L29, L35)', tone: 'accent' },
              { label: 'Lata: 1996–2000' },
              { label: 'Źródła: manual GM 1999 tom 1–2' },
            ]}
          />
        </div>
        <ul className="mt-4 flex flex-wrap gap-2 text-xs">
          {[
            ['/silniki/5-7-vortec-l31', 'Karta silnika L31'],
            ['/silniki/5-0-vortec-l30', 'Karta silnika L30'],
            ['/kody-obd/p0300', 'Kod P0300'],
            ['/kody-obd/p0171', 'Kod P0171'],
            ['/poradniki/zaplon', 'Przewodnik: zapłon'],
            ['/poradniki/paliwo-csfi', 'Przewodnik: paliwo CSFI'],
            ['/poradniki/konwersja-mpfi', 'Przewodnik: konwersja CSFI→MPFI'],
            ['/diagnoza', 'Diagnoza objawów'],
            ['/pojemnosci', 'Pojemności i płyny'],
            ['/momenty-dokrecania', 'Momenty dokręcania'],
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
        <GuideTree nodes={USZCZELKI_NODES} startId={USZCZELKI_START} parts={USZCZELKI_PARTS} tools={USZCZELKI_TOOLS} graphics={USZCZELKI_GRAPHICS} />
      </div>

      <section aria-labelledby="grafiki-uszczelki" className="mt-10">
        <h2 id="grafiki-uszczelki" className="text-2xl font-semibold">Kolektor i testy na rysunkach technicznych</h2>
        <p className="mt-1 max-w-prose text-sm text-neutral-300">
          Cztery plansze blueprint: kolektor w widoku rozstrzelonym, test ciśnieniowy, kolejność dokręcania
          śrub 1–8 oraz przekrój uszczelki plastikowej i z rdzeniem metalowym. To schematy poglądowe, nie zdjęcia — legenda pod każdą grafiką.
        </p>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {Object.values(USZCZELKI_GRAPHICS).map(graphic => (
            <GuideGraphic key={graphic.id} graphic={graphic} />
          ))}
        </div>
      </section>

      <section aria-labelledby="wartosci-uszczelki" className="mt-10">
        <h2 id="wartosci-uszczelki" className="text-2xl font-semibold">Wartości zweryfikowane w manualu GM 1999</h2>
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
              {USZCZELKI_VALUES.map(v => (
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
          Pełne tabele: <Link href="/momenty-dokrecania" className="font-semibold text-amber-300 underline underline-offset-2">momenty dokręcania</Link>,{' '}
          <Link href="/pojemnosci" className="font-semibold text-amber-300 underline underline-offset-2">pojemności i płyny</Link>.
          Rozbieżność manuala przy króćcu termostatu (28 vs 25 N·m) pokazujemy wprost w tabeli.
        </p>
      </section>

      <section aria-labelledby="czesci-uszczelki" className="mt-10">
        <h2 id="czesci-uszczelki" className="text-2xl font-semibold">Części i narzędzia — numery klikalne</h2>
        <p className="mt-1 max-w-prose text-sm text-neutral-300">
          Kliknij numer części, aby otworzyć wyszukiwanie na Amazonie. Linki do Amazon.de (tag afiliacyjny tylko po ustawieniu go dla rynku DE) —
          nie płacisz więcej. Cen i konkretnych produktów (ASIN) nie pokazujemy, bo nie udało się ich
          zweryfikować w tej sesji; numery części pochodzą z manuala GM i katalogu części na stronie.
        </p>
        <div className="mt-4 rounded-2xl border border-amber-500/30 bg-gradient-to-br from-neutral-900 to-neutral-950 px-4 py-3">
          <ul className="space-y-2.5" data-testid="uszczelki-parts-all">
            {USZCZELKI_PARTS.map(part => (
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
                  {part.name}{part.gmNumber ? ` (GM ${part.gmNumber})` : ''} — {part.fitment}
                  {part.note ? <span className="block text-xs text-neutral-400">{part.note}</span> : null}
                </span>
              </li>
            ))}
          </ul>
        </div>
        <div className="mt-4">
          <h3 className="text-lg font-semibold">Narzędzia</h3>
          <ul className="mt-2 flex flex-wrap gap-2" data-testid="uszczelki-tools-all">
            {USZCZELKI_TOOLS.map(tool => (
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

      <section aria-labelledby="mapa-drzewka-uszczelki" className="mt-10">
        <h2 id="mapa-drzewka-uszczelki" className="text-2xl font-semibold">Mapa drzewka</h2>
        <p className="mt-1 max-w-prose text-sm text-neutral-300">
          {nodeCount} węzłów: wejście od objawu, gałęzie testów ciśnieniowego, spalin i kompresji,
          obie szkoły uszczelek i płynu oraz liście rozwiązań od węży po głowicę w warsztacie.
        </p>
        <ul className="mt-4 grid gap-2 sm:grid-cols-2">
          {Object.values(USZCZELKI_NODES).map(node => (
            <li key={node.id} className="rounded-xl border border-white/10 bg-neutral-900 px-4 py-3">
              <p className="!m-0 text-sm font-semibold text-neutral-100">
                <span className="mr-2 font-mono text-xs text-amber-300">{node.id}</span>
                {node.title}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-neutral-400">{node.short}</p>
            </li>
          ))}
        </ul>
      </section>

      <div className="mt-10">
        <AccordionSection title="Częste pytania o uszczelki kolektora">
          <FAQ items={faqItems} />
        </AccordionSection>
        <AccordionSection title="Źródła przewodnika">
          <ul className="list-disc space-y-1.5 pl-5 text-sm text-neutral-300">
            <li>Manual serwisowy GM 1999 C/K Truck, tom 2 (GMT/99-CK-2) — specyfikacje i momenty s. 6-19–6-21, kompresja s. 6-32, wymiana kolektora s. 6-56–6-62, montaż i kolejność s. 6-208–6-209, chłodzenie s. 6-668 i 6-677–6-731, momenty 7.4 s. 6-439.</li>
            <li>Manual serwisowy GM 1999 C/K Truck, tom 1 (GMT/99-CK-1) — pojemności s. 0-43, płyny s. 0-44, harmonogram serwisu chłodzenia 240 000 km / 60 miesięcy.</li>
            <li>Numery części zamiennych (Fel-Pro MS98000T, MS90269, ACDelco 131-113, 252-711) pochodzą z katalogu części gmt400.pl, nie z manuala GM — oznaczone przy częściach.</li>
            <li>Biuletyn TSB 00-06-02-006D o DEX-COOL: treści nie udało się otworzyć w tej sesji — oznaczony w drzewku jako „do zweryfikowania”, bez streszczania z pamięci.</li>
            <li>4.3 L35: brak rozdziału mechaniki w manualu 1999 C/K — momenty tego silnika do zweryfikowania, nie zgadywane.</li>
          </ul>
        </AccordionSection>
      </div>

      <JsonLd data={jsonLd} />
    </div>
  );
}
