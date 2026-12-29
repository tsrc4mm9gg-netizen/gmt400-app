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
  SZYBY_GRAPHICS,
  SZYBY_NODES,
  SZYBY_PARTS,
  SZYBY_START,
  SZYBY_TOOLS,
  SZYBY_VALUES,
} from '../../../lib/szyby-zamki-guide';

export const dynamic = 'force-static';
export const revalidate = false;

import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Szyby elektryczne i zamki GMT400 — silniczki, regulatory, wiązka drzwi',
  description: 'Szyby elektryczne i centralny zamek GMT400: martwa/wolna szyba, master switch, lockout, breakery 30 A, wiązka drzwi, pomiary napięć, regulator, siłowniki.',
  alternates: { canonical: 'https://www.gmt400.pl/poradniki/szyby-elektryczne-zamki' },
  openGraph: {
    type: 'website',
    locale: 'pl_PL',
    siteName: 'GMT400',
    url: 'https://www.gmt400.pl/poradniki/szyby-elektryczne-zamki',
    title: 'Szyby elektryczne i zamki GMT400 | GMT400',
    description: 'Od martwej lub wolnej szyby i zamków do finału: breakery, wiązka drzwi, pomiary pod obciążeniem, regulator i siłowniki.',
  },
}, { path: '/poradniki/szyby-elektryczne-zamki', type: 'article' });

const faqItems = [
  {
    question: 'Jedna szyba nie działa z żadnego przełącznika — co wymienić?',
    answer: 'Najpierw zmierz napięcie na wtyczce silniczka pod obciążeniem (lampka lub żarówka reflektora). Pęknięte żyły w przelocie drzwi i odpięty przełącznik pasażera (obwód szeregowy) udają martwy silniczek. Dopiero pełne napięcie przy ciszy silniczka uzasadnia wymianę regulatora.',
  },
  {
    question: 'Czy regulator Dorman 741-644 pasuje do GMT400 z 1999?',
    answer: 'Nie — 741-644 to GMT800 (Silverado/Suburban 1999–2007). Do GMT400 katalogi wtórne podają m.in. komplet 741-655 (przód lewy 1988–2000) i silniczki 742-141/742-142; pozycję i stronę zawsze potwierdź po starym zespole.',
  },
  {
    question: 'Szyba chodzi wolno, zwłaszcza w górę — silniczek do wymiany?',
    answer: 'Nie od razu. Wolna szyba to często tarcie prowadnic i rolek oraz spadek napięcia na stykach przełączników i wiązce. Zmierz napięcie na silniczku pod obciążeniem i wyczyść/nasmaruj prowadnice; silniczek wymieniaj, gdy przy pełnym napięciu dalej jest wolny.',
  },
  {
    question: 'Zamki nie działają, a zapalniczka też martwa — zbieg okoliczności?',
    answer: 'Raczej wskazówka: przełączniki i przekaźnik zamka zasila bezpiecznik CIG LTR #13 20 A, wspólny z zapalniczką (manual GM 1999 tom 4, s. 8-449). Siłowniki zasila osobny breaker PWR ACC 30 A.',
  },
];

export default function SzybyZamkiGuidePage() {
  const nodeCount = Object.keys(SZYBY_NODES).length;
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'HowTo', author: { '@type': 'Organization', '@id': 'https://www.gmt400.pl/#organization', name: 'Redakcja GMT400.pl', url: 'https://www.gmt400.pl/o-projekcie' }, publisher: { '@type': 'Organization', '@id': 'https://www.gmt400.pl/#organization', name: 'Redakcja GMT400.pl', url: 'https://www.gmt400.pl/o-projekcie' }, 
    name: 'Diagnostyka szyb elektrycznych i zamków GMT400',
    description: metadata.description,
    url: 'https://www.gmt400.pl/poradniki/szyby-elektryczne-zamki',
    step: [
      { '@type': 'HowToStep', name: 'Nazwij objaw', text: 'Martwa lub wolna szyba, zamki, działanie tylko z jednego przełącznika albo mechanika regulatora.' },
      { '@type': 'HowToStep', name: 'Zmierz przed wymianą', text: 'Test funkcji z manuala, breakery 30 A, pomiary napięć pod obciążeniem i oględziny wiązki przelotu drzwi.' },
      { '@type': 'HowToStep', name: 'Napraw i przetestuj', text: 'Naprawa wiązki, przełącznika, regulatora albo siłownika, potem pełny test funkcji z obu przełączników.' },
    ],
  };

  return (
    <div className="mx-auto min-h-screen max-w-5xl bg-transparent px-4 py-6 pb-28 text-white sm:px-5 sm:py-10">
      <Breadcrumbs items={[{ label: 'Przewodniki', href: '/poradniki' }, { label: 'Szyby elektryczne i zamki' }]} />

      <header className="premium-card mt-3 p-4 sm:p-6">
        <p className="text-xs font-semibold uppercase tracking-widest text-silver-400">Przewodnik krok po kroku · drzewko decyzyjne</p>
        <h1 className="mt-1 text-3xl font-bold sm:text-4xl">Szyby elektryczne i zamki krok po kroku</h1>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-neutral-300">Martwa albo wolna szyba, zamki nie reagują, działa tylko z jednego klawisza? W GMT400 winne bywają pęknięte przewody w przelocie drzwi, styki master switcha i tarcie prowadnic — nie od razu silniczek. Wybierz kafelek i idź od objawu przez pomiary pod obciążeniem do finału.</p>
        <div className="mt-3">
          <EntryBadges
            label="Zakres przewodnika Szyby elektryczne i zamki"
            badges={[
              { label: `Węzły drzewka: ${nodeCount}`, tone: 'accent' },
              { label: 'Master szeregowo · lockout', tone: 'accent' },
              { label: 'Breakery 30 A · wiązka drzwi' },
              { label: 'Źródła: manual GM 1999 tom 4 + forum' },
            ]}
          />
        </div>
        <ul className="mt-4 flex flex-wrap gap-2 text-xs">
          {[
            ['/diagnoza', 'Diagnoza objawów'],
            ['/schematy', 'Schematy i bezpieczniki'],
            ['/katalog-czesci', 'Katalog części'],
            ['/poradniki/drzwi', 'Przewodnik: opadające drzwi'],
            ['/poradniki/elektryka-masy', 'Przewodnik: elektryka i masy'],
            ['/poradniki/passlock-rke-bcm', 'Przewodnik: Passlock + RKE/BCM'],
            ['/poradniki/wnetrze', 'Przewodnik: wnętrze i panele'],
            ['/poradniki/rozruch-ladowanie', 'Przewodnik: rozruch i ładowanie'],
            ['/poradniki/zamiennosc', 'Przewodnik: zamienność części'],
            ['/poradniki/gdzie-kupic', 'Przewodnik: gdzie kupić części'],
            ['/usterki', 'Baza usterek'],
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
        <GuideTree nodes={SZYBY_NODES} startId={SZYBY_START} parts={SZYBY_PARTS} tools={SZYBY_TOOLS} graphics={SZYBY_GRAPHICS} />
      </div>

      <section aria-labelledby="grafiki-szyby" className="mt-10">
        <h2 id="grafiki-szyby" className="text-2xl font-semibold">Szyby i zamki na rysunkach technicznych</h2>
        <p className="mt-1 max-w-prose text-sm text-neutral-300">Cztery plansze blueprint bez napisów na rysunku: drzwi z regulatorem i siłownikiem, obwód master switcha połączonego szeregowo, pęknięte żyły wiązki w przelocie oraz przekaźnik zamka odwracający polaryzację. Legenda w HTML pod każdą grafiką.</p>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {Object.values(SZYBY_GRAPHICS).map(graphic => (
            <GuideGraphic key={graphic.id} graphic={graphic} />
          ))}
        </div>
      </section>

      <section aria-labelledby="wartosci-szyby" className="mt-10">
        <h2 id="wartosci-szyby" className="text-2xl font-semibold">Wartości i momenty z manuala GM 1999 tom 4</h2>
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
              {SZYBY_VALUES.map(v => (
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
          Pełna tabela: <Link href="/momenty-dokrecania" className="font-semibold text-amber-300 underline underline-offset-2">momenty dokręcania</Link>
          {' · '}<Link href="/schematy" className="font-semibold text-amber-300 underline underline-offset-2">schematy i bezpieczniki</Link>.
        </p>
      </section>

      <section aria-labelledby="czesci-szyby" className="mt-10">
        <h2 id="czesci-szyby" className="text-2xl font-semibold">Części i narzędzia — numery klikalne</h2>
        <p className="mt-1 max-w-prose text-sm text-neutral-300">Kliknij numer części, aby otworzyć wyszukiwanie na Amazonie. Linki do Amazon.de (tag afiliacyjny tylko po ustawieniu go dla rynku DE) — gdy tag jest aktywny, nie płacisz więcej. Cen i konkretnych produktów (ASIN) nie pokazujemy, bo nie udało się ich zweryfikować w tej sesji; numery wymagają potwierdzenia strony, pozycji i złącza.</p>
        <div className="mt-4 rounded-2xl border border-amber-500/30 bg-gradient-to-br from-neutral-900 to-neutral-950 px-4 py-3">
          <ul className="space-y-2.5" data-testid="szyby-parts-all">
            {SZYBY_PARTS.map(part => (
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
          <ul className="mt-2 flex flex-wrap gap-2" data-testid="szyby-tools-all">
            {SZYBY_TOOLS.map(tool => (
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

      <section aria-labelledby="mapa-drzewka-szyby" className="mt-10">
        <h2 id="mapa-drzewka-szyby" className="text-2xl font-semibold">Mapa drzewka</h2>
        <p className="mt-1 max-w-prose text-sm text-neutral-300">{nodeCount} węzłów: siedem objawów, jak działają szyby i zamki (base/luxury), warianty rocznikowe, test funkcji, breakery, pomiary pod obciążeniem, wiązka, przełączniki i mechanika oraz finały od naprawy wiązki po warsztat.</p>
        <ul className="mt-4 grid gap-2 sm:grid-cols-2">
          {Object.values(SZYBY_NODES).map(node => (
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
        <AccordionSection title="Częste pytania o szyby i zamki">
          <FAQ items={faqItems} />
        </AccordionSection>
        <AccordionSection title="Źródła przewodnika">
          <ul className="list-disc space-y-1.5 pl-5 text-sm text-neutral-300">
            <li>Manual serwisowy GM 1999 C/K Truck, tom 4, rozdział 8 Doors: specyfikacje i momenty s. 8-1001, system check szyb i zamków s. 8-1037–8-1038, wymiana regulatora s. 8-1104–8-1106, opis działania szyb i zamków s. 8-1122–8-1125; bezpieczniki i breakery s. 8-449.</li>
            <li>Forum gmt400.com (doświadczenie właścicieli, streszczone własnymi słowami): <a href="https://www.gmt400.com/threads/help-me-fix-my-windows-please.24873/" target="_blank" rel="noopener noreferrer" className="font-semibold text-amber-300 underline underline-offset-2">przerwane przewody w przelocie drzwi i breakery</a>, <a href="https://www.gmt400.com/threads/power-window-problems.25311/" target="_blank" rel="noopener noreferrer" className="font-semibold text-amber-300 underline underline-offset-2">test pod obciążeniem żarówką</a>, <a href="https://www.gmt400.com/threads/power-windows.29779/" target="_blank" rel="noopener noreferrer" className="font-semibold text-amber-300 underline underline-offset-2">wolne szyby i smarowanie prowadnic</a> oraz <a href="https://www.gmt400.com/threads/power-window-problems.61879/" target="_blank" rel="noopener noreferrer" className="font-semibold text-amber-300 underline underline-offset-2">przełączniki szeregowo i breaker cykliczny</a>.</li>
            <li>Numery części z katalogów wtórnych otwartych 25.12.2026: Dorman 741-655 (komplet przód lewy), 742-141/742-142 (silniczki), 746-014 i 746-017 (siłowniki, zależnie od rocznika). Dorman 741-644 to GMT800, nie GMT400. Dopasowanie zawsze potwierdź stroną, pozycją i złączem.</li>
            <li>Niepewności oznaczone w treści: siłownik dla rocznika 1996, pozycje silniczków 742-141/142 bywające odwrócone w katalogach oraz lokalizacja breakerów przed 1995 bez schematu rocznika.</li>
            <li>Grafiki to własne schematy blueprint SVG bez napisów na rysunku; legenda jest w HTML. Narzędzie generowania obrazów nie było użyte.</li>
          </ul>
        </AccordionSection>
      </div>

      <JsonLd data={jsonLd} />
    </div>
  );
}
