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
  SKANER_GRAPHICS,
  SKANER_NODES,
  SKANER_PARTS,
  SKANER_START,
  SKANER_TOOLS,
  SKANER_VALUES,
} from '../../../lib/skaner-guide';

export const dynamic = 'force-static';
export const revalidate = false;

import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: "Skaner diagnostyczny do GMT400 — ALDL, OBD-II J1850 VPW, ABS, Tech 2",
  description: 'Wybór skanera do GMT400: ALDL 12-pin do 1994, przejściowy 1995, OBD-II J1850 VPW od 1996, dane na żywo, ABS/SRS/skrzynia, cam retard, Tech 2.',
  alternates: { canonical: 'https://www.gmt400.pl/poradniki/skaner-diagnostyczny' },
  openGraph: {
    type: 'website',
    locale: 'pl_PL',
    siteName: 'GMT400',
    url: 'https://www.gmt400.pl/poradniki/skaner-diagnostyczny',
    title: "Skaner diagnostyczny do GMT400 — przewodnik zakupowy",
    description: "Rocznik i protokół najpierw: ALDL, 1995, J1850 VPW. Potem poziom funkcji i forma sprzętu.",
  },
}, { path: '/poradniki/skaner-diagnostyczny', type: 'article' });

const faqItems = [
  {
    question: "Czy dongle OBD-II zadziała w GMT400 z 1994 roku?",
    answer: "Nie. Do 1994 GMT400 używa ALDL 12-pin, a nie OBD-II. Potrzebujesz kodów błyskowych, kabla ALDL do PC albo Tech 2 z adapterem. Rocznik 1995 ma gniazdo 16-pin, ale dane ALDL na pinie 9.",
  },
  {
    question: "Co musi obsługiwać skaner do GMT400 1996–2000?",
    answer: "Protokół SAE J1850 VPW / GM Class 2 na pinie 2. Do ABS, SRS i skrzyni potrzebne jest enhanced GM dla Twojego rocznika; hasło SW-CAN dotyczy późniejszych GM i nie dowodzi pokrycia GMT400.",
  },
  {
    question: "Kiedy potrzebny jest Tech 2 albo skaner warsztatowy?",
    answer: "Przy funkcjach dwukierunkowych i relearn: cam retard offset, CASE relearn, odpowietrzanie ABS i testy wykonawcze. Jednorazową funkcję często taniej zrobi warsztat.",
  },
  {
    question: "Czy warto kupować tani klon ELM327?",
    answer: "Zwykle nie do GMT400: niestabilna komunikacja na J1850 VPW, brak enhanced i płatne funkcje aplikacji. Markowy dongle z listą pokrycia i zwrotem jest bezpieczniejszy.",
  },
];

export default function SkanerGuidePage() {
  const nodeCount = Object.keys(SKANER_NODES).length;
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'HowTo', author: { '@type': 'Organization', '@id': 'https://www.gmt400.pl/#organization', name: 'Redakcja GMT400.pl', url: 'https://www.gmt400.pl/o-projekcie' }, publisher: { '@type': 'Organization', '@id': 'https://www.gmt400.pl/#organization', name: 'Redakcja GMT400.pl', url: 'https://www.gmt400.pl/o-projekcie' }, 
    name: "Skaner diagnostyczny do GMT400 — co kupić?",
    description: metadata.description,
    url: 'https://www.gmt400.pl/poradniki/skaner-diagnostyczny',
    step: [
      { '@type': 'HowToStep', name: "Rocznik i protokół", text: "ALDL 12-pin do 1994, 1995 pin 9, OBD-II J1850 VPW od 1996." },
      { '@type': 'HowToStep', name: "Poziom zadania", text: "Kody, dane na żywo, enhanced ABS/SRS/skrzynia albo funkcje dwukierunkowe." },
      { '@type': 'HowToStep', name: "Forma i weryfikacja", text: "Dongle, ręczny, warsztatowy, Tech 2/PC; pokrycie rocznika u producenta i test na aucie." },
    ],
  };

  return (
    <div className="mx-auto min-h-screen max-w-5xl bg-transparent px-4 py-6 pb-28 text-white sm:px-5 sm:py-10">
      <Breadcrumbs items={[{ label: 'Poradniki', href: '/poradniki' }, { label: "Skaner diagnostyczny" }]} />

      <header className="premium-card mt-3 p-4 sm:p-6">
        <p className="text-xs font-semibold uppercase tracking-widest text-silver-400">Przewodnik krok po kroku · drzewko decyzyjne</p>
        <h1 className="mt-1 text-3xl font-bold sm:text-4xl">Skaner diagnostyczny do GMT400 — co kupić?</h1>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-neutral-300">Rocznik i protokół decydują o sprzęcie: ALDL 12-pin do 1994, przejściowy 1995 z danymi na pinie 9 i OBD-II J1850 VPW od 1996. Potem poziom zadania: kody, dane na żywo, ABS/SRS/skrzynia albo funkcje dwukierunkowe.</p>
        <div className="mt-3">
          <EntryBadges
            label="Zakres przewodnika skanera diagnostycznego"
            badges={[
              { label: `Węzły drzewka: ${nodeCount}`, tone: 'accent' },
              { label: "1988–2000", tone: 'accent' },
              { label: "ALDL · J1850 VPW · Tech 2", tone: 'accent' },
              { label: "Bez ASIN i cen" },
            ]}
          />
        </div>
        <ul className="mt-4 flex flex-wrap gap-2 text-xs">
          {[
            ['/kody-obd', 'Kody błędów OBD'],
            ['/diagnoza', 'Diagnoza objawów'],
            ['/poradniki/zakup-w-polsce', 'Zakup GMT400 w Polsce'],
            ['/poradniki/hamulce-abs', 'Hamulce i ABS'],
            ['/poradniki/skrzynia-4l60e', 'Skrzynia 4L60-E'],
            ['/poradniki/pcm-0411', 'Swap PCM 0411'],
            ['/poradniki/tuning', 'Tuning'],
            ['/poradniki/zaplon', 'Zapłon'],
            ['/poradniki/paliwo-csfi', 'Paliwo CSFI'],
            ['/poradniki/gdzie-kupic', 'Gdzie kupić części'],
            ['/vin', 'Dekoder VIN'],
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
        <GuideTree nodes={SKANER_NODES} startId={SKANER_START} parts={SKANER_PARTS} tools={SKANER_TOOLS} graphics={SKANER_GRAPHICS} />
      </div>

      <section aria-labelledby="grafiki-skaner-diagnostyczny" className="mt-10">
        <h2 id="grafiki-skaner-diagnostyczny" className="text-2xl font-semibold">Skaner na rysunkach technicznych</h2>
        <p className="mt-1 max-w-prose text-sm text-neutral-300">Cztery plansze blueprint bez napisów na rysunku: złącza ALDL i OBD-II, poziomy skanera, dongle z telefonem oraz skaner warsztatowy. Legenda w HTML pod każdą grafiką.</p>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {Object.values(SKANER_GRAPHICS).map(graphic => (
            <GuideGraphic key={graphic.id} graphic={graphic} />
          ))}
        </div>
      </section>

      <section aria-labelledby="wartosci-skaner-diagnostyczny" className="mt-10">
        <h2 id="wartosci-skaner-diagnostyczny" className="text-2xl font-semibold">Wartości i zasady ze źródłami</h2>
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
              {SKANER_VALUES.map(v => (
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

      <section aria-labelledby="czesci-skaner-diagnostyczny" className="mt-10">
        <h2 id="czesci-skaner-diagnostyczny" className="text-2xl font-semibold">Sprzęt diagnostyczny — nazwy klikalne</h2>
        <p className="mt-1 max-w-prose text-sm text-neutral-300">Kliknij nazwę, aby otworzyć wyszukiwanie na Amazonie. Linki do Amazon.de (tag afiliacyjny tylko po ustawieniu go dla rynku DE) — gdy tag jest aktywny, nie płacisz więcej. Konkretnych produktów (ASIN) i cen nie pokazujemy, bo nie zweryfikowaliśmy ich w tej sesji; pokrycie rocznika potwierdź u producenta.</p>
        <div className="mt-4 rounded-2xl border border-amber-500/30 bg-gradient-to-br from-neutral-900 to-neutral-950 px-4 py-3">
          <ul className="space-y-2.5" data-testid="skaner-diagnostyczny-parts-all">
            {SKANER_PARTS.map(part => (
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
          <ul className="mt-2 flex flex-wrap gap-2" data-testid="skaner-diagnostyczny-tools-all">
            {SKANER_TOOLS.map(tool => (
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

      <section aria-labelledby="mapa-drzewka-skaner-diagnostyczny" className="mt-10">
        <h2 id="mapa-drzewka-skaner-diagnostyczny" className="text-2xl font-semibold">Mapa drzewka</h2>
        <p className="mt-1 max-w-prose text-sm text-neutral-300">{nodeCount} węzłów: roczniki i protokoły, poziomy zadań, formy sprzętu, pułapki marketingowe i plany zestawów.</p>
        <ul className="mt-4 grid gap-2 sm:grid-cols-2">
          {Object.values(SKANER_NODES).map(node => (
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
        <AccordionSection title="Częste pytania o skaner do GMT400">
          <FAQ items={faqItems} />
        </AccordionSection>
        <AccordionSection title="Źródła przewodnika">
          <ul className="list-disc space-y-1.5 pl-5 text-sm text-neutral-300">
            <li>Materiały o GM ALDL otwarte w sesji 25.12.2026: 12-pin do 1994, 1995 gniazdo 16-pin z danymi ALDL 8192 baud na pinie 9, kody błyskowe dla właściwych roczników.</li>
            <li>Materiały o SAE J1850 VPW / GM Class 2 otwarte w sesji 25.12.2026: GM 1996–2007, pin 2, 10,4 kbit/s; CAN obowiązkowy w USA od rocznika 2008.</li>
            <li>Przewodnik wyboru GM Tech 2 otwarty w sesji 25.12.2026: ALDL z adapterem 12-pin, OBD-II/Class 2 bez CANDI dla GMT400, dostęp do ABS/SRS/skrzyni/nadwozia.</li>
            <li>Dokumentacja pokrycia OBDLink Enhanced Diagnostics i omówienia dongli otwarte w sesji 25.12.2026: enhanced zależy od rocznika/modelu/aplikacji, SW-CAN nie dotyczy GMT400.</li>
            <li>Instrukcja rozdzielacza Vortec JEGS 40007: cam retard offset 0° ±2° przy min. 1000 obr./min; materiały o CASE relearn: po wymianie PCM/czujnika wału, P0315 przy braku nauki.</li>
            <li>Grafiki to własne schematy blueprint SVG bez napisów na rysunku; legenda jest w HTML.</li>
          </ul>
        </AccordionSection>
      </div>

      <JsonLd data={jsonLd} />
    </div>
  );
}
