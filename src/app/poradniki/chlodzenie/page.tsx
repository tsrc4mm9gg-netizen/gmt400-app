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
  CHLODZENIE_GRAPHICS,
  CHLODZENIE_NODES,
  CHLODZENIE_PARTS,
  CHLODZENIE_START,
  CHLODZENIE_TOOLS,
  CHLODZENIE_VALUES,
} from '../../../lib/chlodzenie-guide';

export const dynamic = 'force-static';
export const revalidate = false;

import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Chłodzenie i przegrzewanie GMT400 — termostat, pompa, sprzęgło, DEX-COOL',
  description:
    'Chłodzenie GMT400 Vortec 5.0 L30 / 5.7 L31 / 7.4 L29 (1996–2000): przegrzewanie, brak ogrzewania, termostat 87–97 °C, pompa wody, sprzęgło, korek 103 kPa.',
  alternates: { canonical: 'https://www.gmt400.pl/poradniki/chlodzenie' },
  openGraph: {
    type: 'website',
    locale: 'pl_PL',
    siteName: 'GMT400',
    url: 'https://www.gmt400.pl/poradniki/chlodzenie',
    title: 'Chłodzenie GMT400 — przewodnik krok po kroku',
    description: 'Od objawu do rozwiązania: test ciśnieniowy, termostat, sprzęgło wentylatora, pompa, chłodnica, korek i odpowietrzanie.',
  },
}, { path: '/poradniki/chlodzenie', type: 'article' });

const faqItems = [
  {
    question: 'Dlaczego GMT400 przegrzewa się w korku, a w trasie jest dobrze?',
    answer:
      'W trasie powietrze samo przepływa przez chłodnicę, w korku robi to wentylator ze sprzęgłem wiskotycznym. Sprzęgło ma załączyć przy 65–90 °C powietrza między chłodnicą a wentylatorem (manual GM 1999 tom 2, s. 6-681). Słabe sprzęgło, brak osłony albo zapchany rdzeń dają dokładnie ten objaw.',
  },
  {
    question: 'Jaka jest prawidłowa temperatura pracy Vorteca?',
    answer:
      'Normalny zakres pracy termostatu wg manuala to 87–97 °C (tom 2, s. 6-679). Korek 103 kPa podnosi wrzenie do ok. 125 °C, więc wskazówka lekko powyżej 100 °C przy obciążeniu nie oznacza jeszcze wrzenia — czerwone pole i para oznaczają STOP.',
  },
  {
    question: 'Czy mogę dolać zielony płyn do DEX-COOL?',
    answer:
      'Manual: dolanie płynu krzemianowego do DEX-COOL skraca wymianę do 50 000 km / 24 mies. i grozi korozją (tom 2, s. 6-686). Albo trzymaj się fabrycznego płynu, albo zrób pełną konwersję po dokładnym płukaniu — obie szkoły opisuje przewodnik.',
  },
  {
    question: 'Jak odpowietrzyć układ po wymianie termostatu lub pompy?',
    answer:
      'Wlewaj powoli przez duży lejek na szyjce, benzyna do 13 mm poniżej szyjki; uruchom silnik, po otwarciu termostatu poziom może spaść — uzupełnij, załóż korek i sprawdź zbiorniczek (tom 2, s. 6-686). Po ostygnięciu sprawdź poziom na zimno jeszcze raz.',
  },
];

export default function ChlodzenieGuidePage() {
  const nodeCount = Object.keys(CHLODZENIE_NODES).length;
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'HowTo', author: { '@type': 'Organization', '@id': 'https://www.gmt400.pl/#organization', name: 'Redakcja GMT400.pl', url: 'https://www.gmt400.pl/o-projekcie' }, publisher: { '@type': 'Organization', '@id': 'https://www.gmt400.pl/#organization', name: 'Redakcja GMT400.pl', url: 'https://www.gmt400.pl/o-projekcie' }, 
    name: 'Diagnostyka chłodzenia i przegrzewania GMT400',
    description: metadata.description,
    url: 'https://www.gmt400.pl/poradniki/chlodzenie',
    step: [
      { '@type': 'HowToStep', name: 'Wybierz objaw', text: 'Przegrzewanie w korku albo w trasie, brak ogrzewania, ubytek płynu, za zimny silnik.' },
      { '@type': 'HowToStep', name: 'Wykonaj testy z manuala', text: 'Test ciśnieniowy i korka 103 kPa, test termostatu 87–97 °C, sprzęgła wentylatora 65–90 °C.' },
      { '@type': 'HowToStep', name: 'Napraw wskazane źródło', text: 'Termostat, pompa 41 N·m, sprzęgło, chłodnica, korek albo nagrzewnica; potem odpowietrzenie i weryfikacja.' },
    ],
  };

  return (
    <div className="mx-auto min-h-screen max-w-5xl bg-transparent px-4 py-6 pb-28 text-white sm:px-5 sm:py-10">
      <Breadcrumbs items={[{ label: 'Przewodniki', href: '/poradniki' }, { label: 'Chłodzenie i przegrzewanie' }]} />

      <header className="premium-card mt-3 p-4 sm:p-6">
        <p className="text-xs font-semibold uppercase tracking-widest text-silver-400">Przewodnik krok po kroku · drzewko decyzyjne</p>
        <h1 className="mt-1 text-3xl font-bold sm:text-4xl">Chłodzenie i przegrzewanie — od objawu do rozwiązania</h1>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-neutral-300">
          Przegrzewa się w korku albo na autostradzie, nie grzeje kabiny, ubywa płynu albo silnik
          nie osiąga temperatury? Wybierz kafelek objawu i idź testami z manuala GM — ciśnieniowym,
          termostatu, sprzęgła wentylatora i przepływu — do rozwiązania. Zakres główny: Vortec
          5.0 L30, 5.7 L31 i 7.4 L29 1996–2000; 4.3, diesel 6.5 i starsze TBI mają osobny węzeł
          różnic. DEX-COOL kontra zielony płyn i temperaturę termostatu omawiamy w obu szkołach.
        </p>
        <div className="mt-3">
          <EntryBadges
            label="Zakres przewodnika Chłodzenie"
            badges={[
              { label: `Węzły drzewka: ${nodeCount}`, tone: 'accent' },
              { label: 'Silniki: L30 / L31 / L29 (+ L35, 6.5, TBI)', tone: 'accent' },
              { label: 'Lata: 1996–2000' },
              { label: 'Źródła: manual GM 1999 tom 2' },
            ]}
          />
        </div>
        <ul className="mt-4 flex flex-wrap gap-2 text-xs">
          {[
            ['/silniki/5-7-vortec-l31', 'Karta silnika L31'],
            ['/silniki/7-4-vortec-l29', 'Karta silnika L29'],
            ['/kody-obd/p0128', 'Kod P0128'],
            ['/kody-obd/p0117', 'Kod P0117'],
            ['/poradniki/egr', 'Przewodnik: EGR'],
            ['/poradniki/zaplon', 'Przewodnik: zapłon'],
            ['/poradniki/paliwo-csfi', 'Przewodnik: paliwo CSFI'],
            ['/poradniki/uszczelki-kolektora', 'Przewodnik: uszczelki kolektora'],
            ['/poradniki/hvac', 'Przewodnik: HVAC (nagrzewnica)'],
            ['/poradniki/przewody-chlodnicy-oleju', 'Przewodnik: przewody chłodnicy oleju'],
            ['/poradniki/diesel-65', 'Przewodnik: diesel 6.5'],
            ['/diagnoza', 'Diagnoza objawów'],
            ['/diy/wymiana-termostatu', 'DIY: wymiana termostatu'],
            ['/diy/wymiana-pompy-wody', 'DIY: wymiana pompy wody'],
            ['/momenty-dokrecania', 'Momenty dokręcania'],
            ['/pojemnosci', 'Pojemności i płyny'],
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
        <GuideTree nodes={CHLODZENIE_NODES} startId={CHLODZENIE_START} parts={CHLODZENIE_PARTS} tools={CHLODZENIE_TOOLS} graphics={CHLODZENIE_GRAPHICS} />
      </div>

      <section aria-labelledby="grafiki-chlodzenie" className="mt-10">
        <h2 id="grafiki-chlodzenie" className="text-2xl font-semibold">Układ chłodzenia na rysunkach technicznych</h2>
        <p className="mt-1 max-w-prose text-sm text-neutral-300">
          Cztery plansze blueprint: układ chłodzenia w całości, przekrój termostatu woskowego,
          sprzęgło wiskotyczne wentylatora oraz test ciśnieniowy układu. To schematy poglądowe, nie zdjęcia — legenda pod każdą grafiką.
        </p>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {Object.values(CHLODZENIE_GRAPHICS).map(graphic => (
            <GuideGraphic key={graphic.id} graphic={graphic} />
          ))}
        </div>
      </section>

      <section aria-labelledby="wartosci-chlodzenie" className="mt-10">
        <h2 id="wartosci-chlodzenie" className="text-2xl font-semibold">Wartości zweryfikowane w manualu GM 1999</h2>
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
              {CHLODZENIE_VALUES.map(v => (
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
        </p>
      </section>

      <section aria-labelledby="czesci-chlodzenie" className="mt-10">
        <h2 id="czesci-chlodzenie" className="text-2xl font-semibold">Części i narzędzia — numery klikalne</h2>
        <p className="mt-1 max-w-prose text-sm text-neutral-300">
          Kliknij numer części, aby otworzyć wyszukiwanie na Amazonie. Linki do Amazon.de (tag afiliacyjny tylko po ustawieniu go dla rynku DE) —
          nie płacisz więcej. Cen i konkretnych produktów (ASIN) nie pokazujemy, bo nie udało się ich
          zweryfikować w tej sesji; numery termostatu, pompy i korka pochodzą z katalogu części strony, pozostałe dobieraj po VIN.
        </p>
        <div className="mt-4 rounded-2xl border border-amber-500/30 bg-gradient-to-br from-neutral-900 to-neutral-950 px-4 py-3">
          <ul className="space-y-2.5" data-testid="chlodzenie-parts-all">
            {CHLODZENIE_PARTS.map(part => (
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
          <ul className="mt-2 flex flex-wrap gap-2" data-testid="chlodzenie-tools-all">
            {CHLODZENIE_TOOLS.map(tool => (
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

      <section aria-labelledby="mapa-drzewka-chlodzenie" className="mt-10">
        <h2 id="mapa-drzewka-chlodzenie" className="text-2xl font-semibold">Mapa drzewka</h2>
        <p className="mt-1 max-w-prose text-sm text-neutral-300">
          {nodeCount} węzłów: wejście od objawu, gałęzie testów ciśnieniowego, termostatu, sprzęgła,
          pompy, chłodnicy i spalin w płynie, obie szkoły płynu i temperatury termostatu oraz
          liście rozwiązań od korka po nagrzewnicę i odpowietrzanie.
        </p>
        <ul className="mt-4 grid gap-2 sm:grid-cols-2">
          {Object.values(CHLODZENIE_NODES).map(node => (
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
        <AccordionSection title="Częste pytania o chłodzenie">
          <FAQ items={faqItems} />
        </AccordionSection>
        <AccordionSection title="Źródła przewodnika">
          <ul className="list-disc space-y-1.5 pl-5 text-sm text-neutral-300">
            <li>Manual serwisowy GM 1999 C/K Truck, tom 2 (GMT/99-CK-2), rozdział Engine Cooling — momenty s. 6-668, przegrzewanie s. 6-677, ubytek płynu s. 6-678–6-679, termostat s. 6-679–6-681, sprzęgło wentylatora s. 6-681, stężenie płynu s. 6-682, testy ciśnieniowe s. 6-683–6-685, napełnianie s. 6-686, płukanie s. 6-687, opis układu s. 6-727–6-731.</li>
            <li>Numery części: termostat ACDelco 131-113, pompa ACDelco 252-711 (GM 88926225) i korek RC-36 z katalogu części serwisu; sprzęgło, chłodnica, węże i nagrzewnica dobierane po silniku i VIN — bez wymyślonych numerów.</li>
            <li>4.3 L35: brak rozdziału mechaniki w manualu 1999 C/K — momenty tego silnika do zweryfikowania, nie zgadywane.</li>
            <li>Uwagi warsztatowe (zapadanie dolnego węża, złączka nagrzewnicy, płukanie nagrzewnicy) oznaczone w treści jako hipotezy/praktyka, nie zapisy manuala.</li>
          </ul>
        </AccordionSection>
      </div>

      <JsonLd data={jsonLd} />
    </div>
  );
}
