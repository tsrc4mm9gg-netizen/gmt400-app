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
  ZAPLON_GRAPHICS,
  ZAPLON_NODES,
  ZAPLON_PARTS,
  ZAPLON_START,
  ZAPLON_TOOLS,
  ZAPLON_VALUES,
} from '../../../lib/zaplon-guide';

export const dynamic = 'force-static';
export const revalidate = false;

import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Zapłon Vortec 5.7 L31 — przewodnik krok po kroku',
  description:
    'Zapłon Vortec 5.7 L31 (1996–2000): nie odpala, misfire P0300–P0308, gaśnięcie po nagrzaniu, P1345/cam retard, testy iskry, kopułka, cewka, ICM, CKP/CMP.',
  alternates: { canonical: 'https://www.gmt400.pl/poradniki/zaplon' },
  openGraph: {
    type: 'website',
    locale: 'pl_PL',
    siteName: 'GMT400',
    url: 'https://www.gmt400.pl/poradniki/zaplon',
    title: 'Zapłon Vortec 5.7 L31 — przewodnik krok po kroku',
    description: 'Od objawu do rozwiązania: testy iskry, kody P0300–P0308 i P1345, kopułka, cewka, ICM, czujniki CKP/CMP.',
  },
}, { path: '/poradniki/zaplon', type: 'article' });

const faqItems = [
  {
    question: 'Co ile wymieniać kopułkę i palec?',
    answer:
      'Fabryka nie podaje interwału dla kopułki i palca. Wiadomo z forów, że zużywają się szybciej przy przerwie świec 0,060 in. Fabryczny interwał świec i przeglądu przewodów to 100 000 mil (166 000 km).',
  },
  {
    question: 'Jakie świece do Vortec 5.7 L31?',
    answer:
      'Oryginał wg manuala GM to AC 41-932 z przerwą 0,060 in (1,52 mm). ACDelco 41-962 to polecany na forach zamiennik podwójnej platyny. Nie stosuj przerwy 0,040 ani 0,045 in — biuletyn z taką wartością dotyczy silników LS, nie L31.',
  },
  {
    question: 'Czy da się przestawić zapłon w Vortec?',
    answer:
      'Nie. Kąt zapłonu liczy PCM. Reguluje się tylko ustawienie rozdzielacza (cam retard 0° ± 2° przy 1000 obr/min, odczyt skanerem), żeby iskra trafiała we właściwy cylinder.',
  },
  {
    question: 'Auto gaśnie po nagrzaniu — od czego zacząć?',
    answer:
      'Od testu iskry na gorącym silniku, od razu po zgaśnięciu. Brak iskry na gorąco wskazuje ICM, cewkę albo czujnik CKP; iskra obecna kieruje do paliwa i CSFI. Drzewko powyżej prowadzi przez te pomiary.',
  },
];

export default function ZaplonGuidePage() {
  const nodeCount = Object.keys(ZAPLON_NODES).length;
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'HowTo', author: { '@type': 'Organization', '@id': 'https://www.gmt400.pl/#organization', name: 'Redakcja GMT400.pl', url: 'https://www.gmt400.pl/o-projekcie' }, publisher: { '@type': 'Organization', '@id': 'https://www.gmt400.pl/#organization', name: 'Redakcja GMT400.pl', url: 'https://www.gmt400.pl/o-projekcie' }, 
    name: 'Diagnostyka zapłonu Vortec 5.7 L31',
    description: metadata.description,
    url: 'https://www.gmt400.pl/poradniki/zaplon',
    step: [
      { '@type': 'HowToStep', name: 'Wybierz objaw', text: 'Nie odpala, nierówna praca, gaśnięcie po nagrzaniu albo kod błędu.' },
      { '@type': 'HowToStep', name: 'Wykonaj testy iskry', text: 'Przewód, kopułka, wieża cewki — pomiar dzieli układ na części.' },
      { '@type': 'HowToStep', name: 'Wymień wskazaną część', text: 'Świeca, przewód, kopułka z palcem, cewka, ICM albo czujnik CKP/CMP.' },
    ],
  };

  return (
    <div className="mx-auto min-h-screen max-w-5xl bg-transparent px-4 py-6 pb-28 text-white sm:px-5 sm:py-10">
      <Breadcrumbs items={[{ label: 'Przewodniki', href: '/poradniki' }, { label: 'Zapłon Vortec 5.7' }]} />

      <header className="premium-card mt-3 p-4 sm:p-6">
        <p className="text-xs font-semibold uppercase tracking-widest text-silver-400">Przewodnik krok po kroku · drzewko decyzyjne</p>
        <h1 className="mt-1 text-3xl font-bold sm:text-4xl">Zapłon Vortec 5.7 L31 — od objawu do rozwiązania</h1>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-neutral-300">
          Nie odpala, szarpie, gaśnie po nagrzaniu albo świeci Check Engine? Wybierz kafelek objawu i idź
          pomiarami do rozwiązania. Każdy krok ma wartości z manuali GM, numery części i linki do kart kodów,
          silnika i DIY. Zakres: Vortec 5.7 L31 1996–2000 (nie TBI 1988–1995).
        </p>
        <div className="mt-3">
          <EntryBadges
            label="Zakres przewodnika Zapłon"
            badges={[
              { label: `Węzły drzewka: ${nodeCount}`, tone: 'accent' },
              { label: 'Silnik: L31 5.7 Vortec', tone: 'accent' },
              { label: 'Lata: 1996–2000' },
              { label: 'Źródła: manuale GM 1998/1999' },
            ]}
          />
        </div>
        <ul className="mt-4 flex flex-wrap gap-2 text-xs">
          {[
            ['/silniki/5-7-vortec-l31', 'Karta silnika L31'],
            ['/kody-obd/p0300', 'Kod P0300'],
            ['/kody-obd/p1345', 'Kod P1345'],
            ['/diagnoza', 'Diagnoza objawów'],
            ['/swiece', 'Świece — dobór'],
            ['/momenty-dokrecania', 'Momenty dokręcania'],
            ['/poradniki/konwersja-mpfi', 'Przewodnik: konwersja CSFI→MPFI'],
            ['/poradniki/tbi', 'Przewodnik: TBI 1988–1995'],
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
        <GuideTree nodes={ZAPLON_NODES} startId={ZAPLON_START} parts={ZAPLON_PARTS} tools={ZAPLON_TOOLS} graphics={ZAPLON_GRAPHICS} />
      </div>

      <section aria-labelledby="grafiki-zaplon" className="mt-10">
        <h2 id="grafiki-zaplon" className="text-2xl font-semibold">Układ zapłonowy na rysunkach technicznych</h2>
        <p className="mt-1 max-w-prose text-sm text-neutral-300">
          Cztery plansze blueprint: cały układ, kopułka z palcem, cewka z modułem ICM oraz czujniki CKP/CMP.
          To schematy poglądowe, nie zdjęcia — legenda pod każdą grafiką.
        </p>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {Object.values(ZAPLON_GRAPHICS).map(graphic => (
            <GuideGraphic key={graphic.id} graphic={graphic} />
          ))}
        </div>
      </section>

      <section aria-labelledby="wartosci-zaplon" className="mt-10">
        <h2 id="wartosci-zaplon" className="text-2xl font-semibold">Wartości zweryfikowane w manualach GM</h2>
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
              {ZAPLON_VALUES.map(v => (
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
          Pełne tabele momentów i pojemności: <Link href="/momenty-dokrecania" className="font-semibold text-amber-300 underline underline-offset-2">momenty dokręcania</Link>,{' '}
          <Link href="/pojemnosci" className="font-semibold text-amber-300 underline underline-offset-2">pojemności i płyny</Link>.
        </p>
      </section>

      <section aria-labelledby="czesci-zaplon" className="mt-10">
        <h2 id="czesci-zaplon" className="text-2xl font-semibold">Części i narzędzia — numery klikalne</h2>
        <p className="mt-1 max-w-prose text-sm text-neutral-300">
          Kliknij numer części, aby otworzyć produkt albo wyszukiwanie na Amazonie. Linki do Amazon.de (tag afiliacyjny tylko po ustawieniu go dla rynku DE) — gdy tag jest aktywny, nie płacisz więcej. Cen nie pokazujemy, bo nie udało się ich zweryfikować na Amazon.de.
        </p>
        <div className="mt-4 rounded-2xl border border-amber-500/30 bg-gradient-to-br from-neutral-900 to-neutral-950 px-4 py-3">
          <ul className="space-y-2.5" data-testid="zaplon-parts-all">
            {ZAPLON_PARTS.map(part => (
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
          <ul className="mt-2 flex flex-wrap gap-2" data-testid="zaplon-tools-all">
            {ZAPLON_TOOLS.map(tool => (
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

      <section aria-labelledby="mapa-drzewka" className="mt-10">
        <h2 id="mapa-drzewka" className="text-2xl font-semibold">Mapa drzewka</h2>
        <p className="mt-1 max-w-prose text-sm text-neutral-300">
          {nodeCount} węzłów: wejście od objawu, gałęzie misfire, gaśnięcia i kodów oraz dziesięć liści rozwiązań.
          Ten sam wzorzec posłuży kolejnym przewodnikom.
        </p>
        <ul className="mt-4 grid gap-2 sm:grid-cols-2">
          {Object.values(ZAPLON_NODES).map(node => (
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
        <AccordionSection title="Częste pytania o zapłon Vortec">
          <FAQ items={faqItems} />
        </AccordionSection>
        <AccordionSection title="Źródła przewodnika">
          <ul className="list-disc space-y-1.5 pl-5 text-sm text-neutral-300">
            <li>Manual serwisowy GM 1998 GMT-98 C/K, tomy CK-1 i CK-3 (oryginał) — wartości, momenty, procedura rozdzielacza.</li>
            <li>Manual serwisowy GM 1999 C/K Truck, tomy 1–4 (GMT/99-CK) — świece, kolejność zapłonu, cam retard, kody.</li>
            <li>Instrukcja obsługi Chevrolet 1999, rozdział 7 — interwały serwisowe.</li>
            <li>Biuletyn GM TSB 00-06-04-003B (CSFI) i TSB 03-06-04-060 (LS, nie L31) — kopie, streszczone własnymi słowami.</li>
            <li>easyautodiagnostics.com — testy misfire i braku iskry 4.3/5.0/5.7 1996–2004, streszczone własnymi słowami.</li>
            <li>Forum gmt400.com — doświadczenia użytkowników (kopułka „crab cap”, masa G104, pułapki montażu), streszczone własnymi słowami.</li>
            <li>Numery cewki, ICM, CKP i CMP pochodzą z katalogów części, nie z manuala GM — oznaczone przy częściach.</li>
          </ul>
        </AccordionSection>
      </div>

      <JsonLd data={jsonLd} />
    </div>
  );
}
