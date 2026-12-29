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
  WYCIERACZKI_GRAPHICS,
  WYCIERACZKI_NODES,
  WYCIERACZKI_PARTS,
  WYCIERACZKI_START,
  WYCIERACZKI_TOOLS,
  WYCIERACZKI_VALUES,
} from '../../../lib/wycieraczki-guide';

export const dynamic = 'force-static';
export const revalidate = false;

import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Wycieraczki GMT400 — pulse board, zimne luty, parkowanie, spryskiwacz',
  description: 'Wycieraczki GMT400: parkowanie gdzie popadnie, brak wyłączania/przerywanego/spryskiwacza: zimne luty pulse board. Przelutowanie, piny A–E.',
  alternates: { canonical: 'https://www.gmt400.pl/poradniki/wycieraczki' },
  openGraph: {
    type: 'website',
    locale: 'pl_PL',
    siteName: 'GMT400',
    url: 'https://www.gmt400.pl/poradniki/wycieraczki',
    title: 'Wycieraczki GMT400 — pulse board i zimne luty | GMT400',
    description: 'Od parkowania gdzie popadnie do finału: przelutowanie płytki, pomiary złącza, spryskiwacz, manetka i mechanika.',
  },
}, { path: '/poradniki/wycieraczki', type: 'article' });

const faqItems = [
  {
    question: 'Wycieraczki parkują gdzie popadnie — co wymienić?',
    answer: 'Zwykle nic: w GMT400 1991+ pękają luty pinów złącza na płytce pulse board w pokrywie silniczka, skrajny pin masy pierwszy. Odepnij wtyczkę, odkręć trzy śruby pokrywy, wysuń płytkę i przelutuj luty złącza. To ok. 30 minut i naprawa za grosze zamiast nowego silniczka.',
  },
  {
    question: 'Czy płytka Dorman 906-136 pasuje do rocznika 1988–1990?',
    answer: 'Nie zakładaj tego mimo katalogów piszących „od 1988”. Właściciele rozróżniają inny silniczek i inną płytkę 1988–1990 oraz kwadratową płytkę od 1991. Rozstrzyga kształt płytki po zdjęciu pokrywy; do starego auta pasuje kompletny silniczek 1991+, a wtyczka wiązki wchodzi bez przeróbek.',
  },
  {
    question: 'Nie działa spryskiwacz — kupić pompkę?',
    answer: 'Najpierw zmierz. Pompka dostaje zasilanie przez płytkę pulse board (pin A, obwód 228), więc brak napięcia na pompce to zwykle płytka albo przewód, nie pompka. Lampka próbna na wtyczce pompki i pinie E modułu rozstrzyga w kilka minut wg manuala GM 1999 tom 4, s. 8-233.',
  },
  {
    question: 'Czy manetka jest winna braku trybu przerywanego?',
    answer: 'Może być, ale zmierz ją przed zakupem: rezystancja na złączu C266 ma wynosić ok. 680 Ω w LO i rosnąć skokowo do ok. 450 kΩ przy maksymalnym opóźnieniu (manual s. 8-237). Dobry wynik kieruje podejrzenie na przewody i płytkę, zły na manetkę.',
  },
];

export default function WycieraczkiGuidePage() {
  const nodeCount = Object.keys(WYCIERACZKI_NODES).length;
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'HowTo', author: { '@type': 'Organization', '@id': 'https://www.gmt400.pl/#organization', name: 'Redakcja GMT400.pl', url: 'https://www.gmt400.pl/o-projekcie' }, publisher: { '@type': 'Organization', '@id': 'https://www.gmt400.pl/#organization', name: 'Redakcja GMT400.pl', url: 'https://www.gmt400.pl/o-projekcie' }, 
    name: 'Diagnostyka wycieraczek GMT400: pulse board, zimne luty, spryskiwacz',
    description: metadata.description,
    url: 'https://www.gmt400.pl/poradniki/wycieraczki',
    step: [
      { '@type': 'HowToStep', name: 'Nazwij objaw', text: 'Parkowanie gdzie popadnie, brak wyłączania, brak delay, brak spryskiwacza, martwe wycieraczki albo mechanika.' },
      { '@type': 'HowToStep', name: 'Zmierz przed wymianą', text: 'Test funkcji na mokrej szybie, oględziny lutów płytki, pomiary pinów A–E i rezystancji manetki.' },
      { '@type': 'HowToStep', name: 'Napraw i przetestuj', text: 'Przelutowanie płytki albo wymiana części, potem pełny test funkcji i jazda próbna.' },
    ],
  };

  return (
    <div className="mx-auto min-h-screen max-w-5xl bg-transparent px-4 py-6 pb-28 text-white sm:px-5 sm:py-10">
      <Breadcrumbs items={[{ label: 'Przewodniki', href: '/poradniki' }, { label: 'Wycieraczki' }]} />

      <header className="premium-card mt-3 p-4 sm:p-6">
        <p className="text-xs font-semibold uppercase tracking-widest text-silver-400">Przewodnik krok po kroku · drzewko decyzyjne</p>
        <h1 className="mt-1 text-3xl font-bold sm:text-4xl">Wycieraczki — pulse board i zimne luty krok po kroku</h1>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-neutral-300">Parkują gdzie popadnie, nie wyłączają się, zniknął tryb przerywany albo spryskiwacz? W GMT400 to zwykle zimne luty płytki pulse board — naprawa za grosze zamiast wymiany silniczka i manetki w ciemno. Wybierz kafelek i idź od objawu przez pomiary do finału.</p>
        <div className="mt-3">
          <EntryBadges
            label="Zakres przewodnika Wycieraczki"
            badges={[
              { label: `Węzły drzewka: ${nodeCount}`, tone: 'accent' },
              { label: 'Pulse board · zimne luty', tone: 'accent' },
              { label: 'Spryskiwacz · manetka · tył SUV' },
              { label: 'Źródła: manual GM 1999 tom 4 + forum' },
            ]}
          />
        </div>
        <ul className="mt-4 flex flex-wrap gap-2 text-xs">
          {[
            ['/diagnoza', 'Diagnoza objawów'],
            ['/schematy', 'Schematy i bezpieczniki'],
            ['/katalog-czesci#wycieraczki', 'Katalog części (pióra)'],
            ['/poradniki/wnetrze', 'Przewodnik: wnętrze i deska'],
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
        <GuideTree nodes={WYCIERACZKI_NODES} startId={WYCIERACZKI_START} parts={WYCIERACZKI_PARTS} tools={WYCIERACZKI_TOOLS} graphics={WYCIERACZKI_GRAPHICS} />
      </div>

      <section aria-labelledby="grafiki-wycieraczki" className="mt-10">
        <h2 id="grafiki-wycieraczki" className="text-2xl font-semibold">Wycieraczki na rysunkach technicznych</h2>
        <p className="mt-1 max-w-prose text-sm text-neutral-300">Cztery plansze blueprint bez napisów na rysunku: cały układ z silniczkiem i zbiorniczkiem, płytka pulse board z pękniętym lutem złącza, złącze 5-pinowe z obwodami oraz mechanika ramion, transmisji i tylnej wycieraczki. Legenda w HTML pod każdą grafiką.</p>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {Object.values(WYCIERACZKI_GRAPHICS).map(graphic => (
            <GuideGraphic key={graphic.id} graphic={graphic} />
          ))}
        </div>
      </section>

      <section aria-labelledby="wartosci-wycieraczki" className="mt-10">
        <h2 id="wartosci-wycieraczki" className="text-2xl font-semibold">Wartości i momenty z manuala GM 1999 tom 4</h2>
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
              {WYCIERACZKI_VALUES.map(v => (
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

      <section aria-labelledby="czesci-wycieraczki" className="mt-10">
        <h2 id="czesci-wycieraczki" className="text-2xl font-semibold">Części i narzędzia — numery klikalne</h2>
        <p className="mt-1 max-w-prose text-sm text-neutral-300">Kliknij numer części, aby otworzyć wyszukiwanie na Amazonie. Linki do Amazon.de (tag afiliacyjny tylko po ustawieniu go dla rynku DE) — gdy tag jest aktywny, nie płacisz więcej. Cen i konkretnych produktów (ASIN) nie pokazujemy, bo nie udało się ich zweryfikować w tej sesji; numery przykładowe wymagają potwierdzenia rocznika, kształtu płytki i złącza.</p>
        <div className="mt-4 rounded-2xl border border-amber-500/30 bg-gradient-to-br from-neutral-900 to-neutral-950 px-4 py-3">
          <ul className="space-y-2.5" data-testid="wycieraczki-parts-all">
            {WYCIERACZKI_PARTS.map(part => (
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
          <ul className="mt-2 flex flex-wrap gap-2" data-testid="wycieraczki-tools-all">
            {WYCIERACZKI_TOOLS.map(tool => (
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

      <section aria-labelledby="mapa-drzewka-wycieraczki" className="mt-10">
        <h2 id="mapa-drzewka-wycieraczki" className="text-2xl font-semibold">Mapa drzewka</h2>
        <p className="mt-1 max-w-prose text-sm text-neutral-300">{nodeCount} węzłów: sześć objawów, jak działa pulse board, test funkcji, oględziny płytki, pomiary złącza, spryskiwacza i manetki, warianty rocznikowe, mechanika i tył SUV oraz finały od przelutowania po warsztat.</p>
        <ul className="mt-4 grid gap-2 sm:grid-cols-2">
          {Object.values(WYCIERACZKI_NODES).map(node => (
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
        <AccordionSection title="Częste pytania o wycieraczki">
          <FAQ items={faqItems} />
        </AccordionSection>
        <AccordionSection title="Źródła przewodnika">
          <ul className="list-disc space-y-1.5 pl-5 text-sm text-neutral-300">
            <li>Manual serwisowy GM 1999 C/K Truck, tom 4, rozdział 8 Wipers/Washer Systems: specyfikacje s. 8-221, schemat s. 8-222, lokalizacje s. 8-224, złącza s. 8-230–8-231, diagnostyka s. 8-232–8-239, naprawy s. 8-240–8-252, opis s. 8-252–8-253.</li>
            <li>Forum gmt400.com (doświadczenie właścicieli, streszczone własnymi słowami): <a href="https://www.gmt400.com/threads/wiper-fix.39394/" target="_blank" rel="noopener noreferrer" className="font-semibold text-amber-300 underline underline-offset-2">naprawa płytki i pin masy</a>, <a href="https://www.gmt400.com/threads/wiper-pulse-board.52013/" target="_blank" rel="noopener noreferrer" className="font-semibold text-amber-300 underline underline-offset-2">wariant 1988–1990 i swap silniczka</a>, <a href="https://www.gmt400.com/threads/windshield-wiper-stops-in-random-places-new-wiper-pump-has-no-power-to-pump.70977/" target="_blank" rel="noopener noreferrer" className="font-semibold text-amber-300 underline underline-offset-2">parkowanie w losowych miejscach i pompka</a> oraz <a href="https://www.gmt400.com/posts/1008514/" target="_blank" rel="noopener noreferrer" className="font-semibold text-amber-300 underline underline-offset-2">tryb przerywany i styki parkowania</a>.</li>
            <li>Numery części z katalogów wtórnych otwartych 22.12.2026: Dorman 906-136 / 88136, ACDelco 19254082, GM 12463090, Cardone 81-158PB, Dorman 2330815 jako przykład manetki bez tempomatu. Dopasowanie zawsze potwierdź kształtem płytki, złączem i wyposażeniem.</li>
            <li>Niepewność oznaczona w treści: katalogi podają płytkę 906-136 od 1988, a forum rozróżnia inny silniczek 1988–1990 — rozstrzyga kształt płytki, nie rok z katalogu.</li>
            <li>Grafiki to własne schematy blueprint SVG bez napisów na rysunku; legenda jest w HTML. Narzędzie generowania obrazów nie było użyte.</li>
          </ul>
        </AccordionSection>
      </div>

      <JsonLd data={jsonLd} />
    </div>
  );
}
