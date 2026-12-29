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
  MOST_GRAPHICS,
  MOST_NODES,
  MOST_PARTS,
  MOST_START,
  MOST_TOOLS,
  MOST_VALUES,
} from '../../../lib/tylny-most-guide';

export const dynamic = 'force-static';
export const revalidate = false;

import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Tylny most i G80 Gov-Loc GMT400 — 10-bolt, 14-bolt, przełożenia, olej',
  description: 'Tylny most GMT400: 10-bolt 8,5, 14-bolt SF 9,5 i FF 10,5, Dana 80, przełożenia z RPO, G80 Gov-Loc, olej 80W-90, swap na 14-bolt SF.',
  alternates: { canonical: 'https://www.gmt400.pl/poradniki/tylny-most' },
  openGraph: {
    type: 'website',
    locale: 'pl_PL',
    siteName: 'GMT400',
    url: 'https://www.gmt400.pl/poradniki/tylny-most',
    title: 'Tylny most i G80 Gov-Loc GMT400 — przewodnik krok po kroku',
    description: 'Od objawu do rozwiązania: jedno koło się kręci, wycie z tyłu, wyciek, rozpoznanie mostu i przełożenia, swap 14-bolt SF.',
  },
}, { path: '/poradniki/tylny-most', type: 'article' });

const faqItems = [
  {
    question: 'Jaki olej do tylnego mostu z blokadą G80?',
    answer: 'SAE 80W-90, tylko GM 1052271 — manual wyraźnie zakazuje dodatku friction modifier. Pojemność: 2,0 l (8,5 cala), 2,6 l (9,5), 3,08 l (10,5), poziom do korka wlewowego (tom 1, s. 0-44, 4-104).',
  },
  {
    question: 'Dlaczego G80 nie blokuje na podnośniku albo przy szybkiej jeździe?',
    answer: 'Blokada załącza się dopiero przy różnicy prędkości kół ok. 100 obr./min, a powyżej ok. 32 km/h zapadka celowo nie załącza mechanizmu. To automatyczna blokada, nie LSD z preloadem (tom 1, s. 4-163–4-164).',
  },
  {
    question: 'Jak rozpoznać most 10-bolt, 14-bolt SF i 14-bolt FF?',
    answer: 'Policz śruby pokrywy: 10 = 8,5/8,625 cala, 14 = 9,5 semi-float albo 10,5 full-float. Full-float poznasz po kołnierzu piasty na końcu półosi. Przełożenie podaje RPO i kod broadcast na prawej rurze (tom 1, s. 0-14, 4-163).',
  },
  {
    question: 'Czy swap na 14-bolt SF wymaga zmiany kół?',
    answer: 'Nie, jeśli dawca to 6-śrubowy 14-bolt semi-float z 2500 — pasuje do kół 1500. Warunki krytyczne: przełożenie równe przedniemu mostowi, zgodne bębny, linki postojowego, jarzmo wału i mocowania (doświadczenie forum gmt400.com).',
  },
];

export default function TylnyMostGuidePage() {
  const nodeCount = Object.keys(MOST_NODES).length;
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'HowTo', author: { '@type': 'Organization', '@id': 'https://www.gmt400.pl/#organization', name: 'Redakcja GMT400.pl', url: 'https://www.gmt400.pl/o-projekcie' }, publisher: { '@type': 'Organization', '@id': 'https://www.gmt400.pl/#organization', name: 'Redakcja GMT400.pl', url: 'https://www.gmt400.pl/o-projekcie' }, 
    name: 'Diagnostyka tylnego mostu i blokady G80 Gov-Loc GMT400',
    description: metadata.description,
    url: 'https://www.gmt400.pl/poradniki/tylny-most',
    step: [
      { '@type': 'HowToStep', name: 'Wybierz objaw', text: 'Jedno koło się kręci, wycie z tyłu, stuki, wyciek, rozpoznanie mostu i przełożenia, swap 14-bolt SF albo wibracje.' },
      { '@type': 'HowToStep', name: 'Rozpoznaj most i wykonaj testy', text: 'Pokrywa i półosie, RPO i kod broadcast, działanie i test G80, olej bez friction modifier, test hałasu drive/float/coast, łożyska i wycieki.' },
      { '@type': 'HowToStep', name: 'Napraw wskazane źródło', text: 'Serwis oleju, łożysko i uszczelniacz koła, uszczelniacz wałka ataku, regeneracja kosza, swap 14-bolt SF albo wał napędowy.' },
    ],
  };

  return (
    <div className="mx-auto min-h-screen max-w-5xl bg-transparent px-4 py-6 pb-28 text-white sm:px-5 sm:py-10">
      <Breadcrumbs items={[{ label: 'Przewodniki', href: '/poradniki' }, { label: 'Tylny most i G80 Gov-Loc' }]} />

      <header className="premium-card mt-3 p-4 sm:p-6">
        <p className="text-xs font-semibold uppercase tracking-widest text-silver-400">Przewodnik krok po kroku · drzewko decyzyjne</p>
        <h1 className="mt-1 text-3xl font-bold sm:text-4xl">Tylny most i G80 Gov-Loc — od objawu do rozwiązania</h1>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-neutral-300">Jedno koło się kręci, z tyłu wyje, cieknie olej albo nie wiesz, jaki masz most i przełożenie? Wybierz kafelek objawu: rozpoznasz 10-bolt, 14-bolt SF/FF i Dana 80, zrozumiesz, kiedy blokada G80 ma prawo działać, dobierzesz olej bez friction modifier i zaplanujesz swap na 14-bolt semi-float.</p>
        <div className="mt-3">
          <EntryBadges
            label="Zakres przewodnika Tylny most i G80"
            badges={[
              { label: `Węzły drzewka: ${nodeCount}`, tone: 'accent' },
              { label: '10-bolt · 14-bolt SF/FF · Dana 80', tone: 'accent' },
              { label: 'G80 · olej 1052271 bez friction modifier' },
              { label: 'Źródła: manual GM 1999 tom 1 + forum' },
            ]}
          />
        </div>
        <ul className="mt-4 flex flex-wrap gap-2 text-xs">
          {[
            ['/poradniki/naped-4x4', 'Przewodnik: napęd 4x4 NVG 246'],
            ['/poradniki/hamulce-abs', 'Przewodnik: hamulce i ABS'],
            ['/poradniki/zamiennosc', 'Przewodnik: zamienność części'],
            ['/poradniki/gdzie-kupic', 'Przewodnik: gdzie kupić części'],
            ['/poradniki/skrzynia-4l60e', 'Przewodnik: skrzynia 4L60-E'],
            ['/diagnoza', 'Diagnoza objawów'],
            ['/usterki', 'Baza usterek'],
            ['/narzedzia/rpo', 'Dekoder RPO (G80, GU6, GT4, GT5)'],
            ['/diy/wymiana-czujnika-vss', 'DIY: wymiana czujnika VSS'],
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
        <GuideTree nodes={MOST_NODES} startId={MOST_START} parts={MOST_PARTS} tools={MOST_TOOLS} graphics={MOST_GRAPHICS} />
      </div>

      <section aria-labelledby="grafiki-tylny-most" className="mt-10">
        <h2 id="grafiki-tylny-most" className="text-2xl font-semibold">Tylny most na rysunkach technicznych</h2>
        <p className="mt-1 max-w-prose text-sm text-neutral-300">Cztery plansze blueprint: rozpoznanie mostów po pokrywie, zasada blokady G80 z regulatorem i pakietami sprzęgieł, serwis oleju z poziomem do korka wlewowego oraz kompletny most 14-bolt SF do swapu. To schematy poglądowe, nie zdjęcia — legenda pod każdą grafiką.</p>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {Object.values(MOST_GRAPHICS).map(graphic => (
            <GuideGraphic key={graphic.id} graphic={graphic} />
          ))}
        </div>
      </section>

      <section aria-labelledby="wartosci-tylny-most" className="mt-10">
        <h2 id="wartosci-tylny-most" className="text-2xl font-semibold">Wartości zweryfikowane w manualu GM 1999</h2>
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
              {MOST_VALUES.map(v => (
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

      <section aria-labelledby="czesci-tylny-most" className="mt-10">
        <h2 id="czesci-tylny-most" className="text-2xl font-semibold">Części i narzędzia — numery klikalne</h2>
        <p className="mt-1 max-w-prose text-sm text-neutral-300">Kliknij numer części, aby otworzyć wyszukiwanie na Amazonie. Linki do Amazon.de (tag afiliacyjny tylko po ustawieniu go dla rynku DE) — gdy tag jest aktywny, nie płacisz więcej. Cen i konkretnych produktów (ASIN) nie pokazujemy, bo nie udało się ich zweryfikować w tej sesji; numery olejów pochodzą z manuala, pozostałe części dobieraj po rozmiarze mostu, RPO i VIN.</p>
        <div className="mt-4 rounded-2xl border border-amber-500/30 bg-gradient-to-br from-neutral-900 to-neutral-950 px-4 py-3">
          <ul className="space-y-2.5" data-testid="tylny-most-parts-all">
            {MOST_PARTS.map(part => (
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
          <ul className="mt-2 flex flex-wrap gap-2" data-testid="tylny-most-tools-all">
            {MOST_TOOLS.map(tool => (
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

      <section aria-labelledby="mapa-drzewka-tylny-most" className="mt-10">
        <h2 id="mapa-drzewka-tylny-most" className="text-2xl font-semibold">Mapa drzewka</h2>
        <p className="mt-1 max-w-prose text-sm text-neutral-300">{nodeCount} węzłów: wejście od objawu, gałęzie blokady, hałasu, stuków, wycieków, rozpoznania, swapu i wibracji, testy rozpoznania mostu i przełożenia, działania i testu G80, oleju, hałasu, łożysk, wycieków, zgodności dawcy, trwałości, oględzin, kalibracji i momentów oraz liście rozwiązań od serwisu oleju po wał napędowy.</p>
        <ul className="mt-4 grid gap-2 sm:grid-cols-2">
          {Object.values(MOST_NODES).map(node => (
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
        <AccordionSection title="Częste pytania o tylny most i G80">
          <FAQ items={faqItems} />
        </AccordionSection>
        <AccordionSection title="Źródła przewodnika">
          <ul className="list-disc space-y-1.5 pl-5 text-sm text-neutral-300">
            <li>Manual serwisowy GM 1999 C/K Truck, tom 1 (GMT/99-CK-1): kod broadcast i identyfikacja mostu s. 0-14, lista RPO (G80, przełożenia) s. 0-16, płyny i zakaz friction modifier s. 0-44, specyfikacje i momenty mostów s. 4-103, pojemności s. 4-104, diagnostyka hałasu s. 4-109–4-111, uszczelniacze i łożyska półosi s. 4-116–4-121, uszczelniacz wałka ataku s. 4-121–4-124, odpowietrznik s. 4-129, ustawianie zazębienia i luz 0,13–0,23 mm s. 4-138–4-147, opis mostów i blokady G80 s. 4-163–4-164, momenty mechanizmu blokującego s. 4-167.</li>
            <li>Forum gmt400.com — doświadczenie użytkowników, opisane własnymi słowami: swap 10-bolt → 6-śrubowy 14-bolt SF (<a href="https://www.gmt400.com/threads/k1500-rear-axle-swap-6-lug-10-bolt-to-6-lug-14-bolt-sf.34127/" target="_blank" rel="noopener noreferrer" className="font-semibold text-amber-300 underline underline-offset-2">wątek swapu</a>), wątki o G80 (<a href="https://www.gmt400.com/threads/lets-talk-about-the-g80.75762/" target="_blank" rel="noopener noreferrer" className="font-semibold text-amber-300 underline underline-offset-2">Lets talk about the G80</a>, <a href="https://www.gmt400.com/threads/g80-9-5-rear-end.53297/" target="_blank" rel="noopener noreferrer" className="font-semibold text-amber-300 underline underline-offset-2">G80 9.5 rear end</a>, <a href="https://www.gmt400.com/threads/rear-axle-question-g80-4-10.49294/" target="_blank" rel="noopener noreferrer" className="font-semibold text-amber-300 underline underline-offset-2">Rear axle question — G80, 4:10</a>). Reputacja „gov-bomb”, test drogowy blokady i przygotowanie dawcy oznaczone w treści jako doświadczenie forum.</li>
            <li>Części dobierane po rozmiarze koła talerzowego, RPO i numerach olejów z manuala (1052271, 12346140); konkretne numery katalogowe zamienników do zweryfikowania po VIN — bez wymyślonych numerów i bez ASIN.</li>
          </ul>
        </AccordionSection>
      </div>

      <JsonLd data={jsonLd} />
    </div>
  );
}
