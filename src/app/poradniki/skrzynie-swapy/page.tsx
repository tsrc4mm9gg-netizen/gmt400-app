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
  SKRZYNIE_GRAPHICS,
  SKRZYNIE_NODES,
  SKRZYNIE_PARTS,
  SKRZYNIE_START,
  SKRZYNIE_TOOLS,
  SKRZYNIE_VALUES,
} from '../../../lib/skrzynie-swapy-guide';

export const dynamic = 'force-static';
export const revalidate = false;

import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Skrzynie i swapy GMT400 — 700R4 TV cable, 4L80-E, NV3500/NV4500',
  description: 'Skrzynie GMT400: linka TV 700R4 (geometria 1 3/32 cala, test 2-1), swap 4L60-E na 4L80-E (belka, wał 32-spline, konwerter, ISS, PCM), manual NV3500/NV4500.',
  alternates: { canonical: 'https://www.gmt400.pl/poradniki/skrzynie-swapy' },
  openGraph: {
    type: 'website',
    locale: 'pl_PL',
    siteName: 'GMT400',
    url: 'https://www.gmt400.pl/poradniki/skrzynie-swapy',
    title: 'Skrzynie i swapy GMT400 — przewodnik krok po kroku',
    description: 'Linka TV to nie kickdown, 4L80-E to nie wymiana jeden do jednego, a manual swap to nie tylko skrzynia.',
  },
}, { path: '/poradniki/skrzynie-swapy', type: 'article' });

const faqItems = [
  {
    question: 'Czy można jeździć 700R4 z odpiętą linką TV?',
    answer: 'Nie. Linka TV steruje ciśnieniem głównym skrzyni, nie tylko kickdownem. Za niskie ciśnienie potrafi spalić pakiet sprzęgieł 3-4 w kilka mil. Najpierw prawidłowa geometria dźwigni i regulacja, potem jazda próbna z testem redukcji 2-1.',
  },
  {
    question: 'Czy 4L80-E pasuje w miejsce 4L60-E bez przeróbek?',
    answer: 'Nie. 4L80-E jest dłuższa i cięższa, poduszka siedzi dalej z tyłu, wyjście ma 32 spline zamiast 27, konwerter i flexplate są inne, wiązka wymaga adaptera lub przepinowania i czujnika ISS, a PCM musi mieć kalibrację pod 4L80-E albo potrzebny jest sterownik samodzielny.',
  },
  {
    question: 'NV3500 czy NV4500 do GMT400?',
    answer: 'NV3500 (jedynka 4.01, nadbieg 0.78) jest lżejsza i płynniejsza do lżejszych aut. NV4500 (jedynka 5.61, wczesna GM 6.34, nadbieg 0.73) daje granny first i zapas na holowanie oraz moment, kosztem masy i charakteru ciężarówki.',
  },
  {
    question: 'Jaki olej do NV4500?',
    answer: 'Syntetyczny GL-4 75W-85 według specyfikacji NV4500 (Castrol Syntorq LT / GM 12346190). Nie wlewaj GL-5 do mostów — dodatki EP szkodzą synchronizatorom. Numer części potwierdź przed zakupem, źródła podają też 12346191.',
  },
];

export default function SkrzynieSwapyGuidePage() {
  const nodeCount = Object.keys(SKRZYNIE_NODES).length;
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'HowTo', author: { '@type': 'Organization', '@id': 'https://www.gmt400.pl/#organization', name: 'Redakcja GMT400.pl', url: 'https://www.gmt400.pl/o-projekcie' }, publisher: { '@type': 'Organization', '@id': 'https://www.gmt400.pl/#organization', name: 'Redakcja GMT400.pl', url: 'https://www.gmt400.pl/o-projekcie' }, 
    name: 'Skrzynie i swapy w GMT400',
    description: metadata.description,
    url: 'https://www.gmt400.pl/poradniki/skrzynie-swapy',
    step: [
      { '@type': 'HowToStep', name: 'Linka TV 700R4', text: 'Sprawdź geometrię dźwigni (promień ok. 1 3/32 cala), wykonaj regulację zapadkową przy WOT i zweryfikuj jazdą próbną oraz redukcją 2-1.' },
      { '@type': 'HowToStep', name: 'Swap 4L80-E', text: 'Belka, wał 32-spline, konwerter i flexplate 4L80-E, wiązka z ISS oraz kalibracja PCM lub sterownik samodzielny.' },
      { '@type': 'HowToStep', name: 'Swap na manual', text: 'Komplet dawcy: skrzynia, pedały, pompa i hydraulika sprzęgła, koło zamachowe, sprzęgło, wał oraz kalibracja PCM pod manual.' },
    ],
  };

  return (
    <div className="mx-auto min-h-screen max-w-5xl bg-transparent px-4 py-6 pb-28 text-white sm:px-5 sm:py-10">
      <Breadcrumbs items={[{ label: 'Poradniki', href: '/poradniki' }, { label: 'Skrzynie i swapy' }]} />

      <header className="premium-card mt-3 p-4 sm:p-6">
        <p className="text-xs font-semibold uppercase tracking-widest text-silver-400">Przewodnik krok po kroku · drzewko decyzyjne</p>
        <h1 className="mt-1 text-3xl font-bold sm:text-4xl">Skrzynie i swapy GMT400 — 700R4, 4L80-E, NV3500/NV4500</h1>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-neutral-300">Linka TV w 700R4 steruje ciśnieniem głównym, a nie tylko kickdownem. Swap na 4L80-E rusza belkę, wał, konwerter, wiązkę i kalibrację PCM. Konwersja na manual NV3500/NV4500 to pedały, hydraulika, sprzęgło i elektronika — nie tylko skrzynia. Wybierz kafelek od swojej sytuacji.</p>
        <div className="mt-3">
          <EntryBadges
            label="Zakres przewodnika Skrzynie i swapy"
            badges={[
              { label: `Węzły drzewka: ${nodeCount}`, tone: 'accent' },
              { label: '700R4 · 4L80-E · NV3500/NV4500', tone: 'accent' },
              { label: 'TV cable · segment swap · manual swap' },
              { label: 'GMT400 1988–2000' },
            ]}
          />
        </div>
        <ul className="mt-4 flex flex-wrap gap-2 text-xs">
          {[
            ['/poradniki/skrzynia-4l60e', 'Przewodnik: skrzynia 4L60-E'],
            ['/poradniki/naped-4x4', 'Przewodnik: napęd 4x4'],
            ['/poradniki/ls-swap', 'Przewodnik: LS swap'],
            ['/poradniki/pcm-0411', 'Przewodnik: PCM 0411'],
            ['/poradniki/tylny-most', 'Przewodnik: tylny most i G80'],
            ['/poradniki/drac-vssb', 'Przewodnik: DRAC/VSSB'],
            ['/poradniki/zamiennosc', 'Przewodnik: zamienność'],
            ['/poradniki/gdzie-kupic', 'Gdzie kupić części'],
            ['/narzedzia/rpo', 'Dekoder RPO'],
            ['/diagnoza', 'Diagnoza objawów'],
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
        <GuideTree nodes={SKRZYNIE_NODES} startId={SKRZYNIE_START} parts={SKRZYNIE_PARTS} tools={SKRZYNIE_TOOLS} graphics={SKRZYNIE_GRAPHICS} />
      </div>

      <section aria-labelledby="grafiki-skrzynie" className="mt-10">
        <h2 id="grafiki-skrzynie" className="text-2xl font-semibold">Skrzynie i swapy na rysunkach technicznych</h2>
        <p className="mt-1 max-w-prose text-sm text-neutral-300">Cztery plansze blueprint bez napisów na rysunku: geometria linki TV, porównanie 4L60-E z 4L80-E, kabina i hydraulika manual swapa oraz linia napędowa po swapie. Legenda w HTML pod każdą grafiką.</p>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {Object.values(SKRZYNIE_GRAPHICS).map(graphic => (
            <GuideGraphic key={graphic.id} graphic={graphic} />
          ))}
        </div>
      </section>

      <section aria-labelledby="wartosci-skrzynie" className="mt-10">
        <h2 id="wartosci-skrzynie" className="text-2xl font-semibold">Wartości i przełożenia ze źródłami</h2>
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
              {SKRZYNIE_VALUES.map(v => (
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

      <section aria-labelledby="czesci-skrzynie" className="mt-10">
        <h2 id="czesci-skrzynie" className="text-2xl font-semibold">Części i narzędzia — numery klikalne</h2>
        <p className="mt-1 max-w-prose text-sm text-neutral-300">Kliknij numer części, aby otworzyć wyszukiwanie na Amazonie. Linki do Amazon.de (tag afiliacyjny tylko po ustawieniu go dla rynku DE) — gdy tag jest aktywny, nie płacisz więcej. Konkretnych produktów (ASIN) i cen nie pokazujemy, bo nie zweryfikowaliśmy ich w tej sesji; dobór potwierdź po VIN/RPO, roczniku skrzyni i napędzie 2WD/4WD.</p>
        <div className="mt-4 rounded-2xl border border-amber-500/30 bg-gradient-to-br from-neutral-900 to-neutral-950 px-4 py-3">
          <ul className="space-y-2.5" data-testid="skrzynie-parts-all">
            {SKRZYNIE_PARTS.map(part => (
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
          <ul className="mt-2 flex flex-wrap gap-2" data-testid="skrzynie-tools-all">
            {SKRZYNIE_TOOLS.map(tool => (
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

      <section aria-labelledby="mapa-drzewka-skrzynie" className="mt-10">
        <h2 id="mapa-drzewka-skrzynie" className="text-2xl font-semibold">Mapa drzewka</h2>
        <p className="mt-1 max-w-prose text-sm text-neutral-300">{nodeCount} węzłów: rozpoznanie skrzyni po RPO, zasada i regulacja linki TV, geometria korektorów, przełożenia i mechanika/elektronika swapu 4L80-E, wybór NV3500 kontra NV4500, mechanika i elektronika konwersji na manual, mity oraz plany rozwiązań.</p>
        <ul className="mt-4 grid gap-2 sm:grid-cols-2">
          {Object.values(SKRZYNIE_NODES).map(node => (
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
        <AccordionSection title="Częste pytania o skrzynie i swapy">
          <FAQ items={faqItems} />
        </AccordionSection>
        <AccordionSection title="Źródła przewodnika">
          <ul className="list-disc space-y-1.5 pl-5 text-sm text-neutral-300">
            <li>Linka TV: GEARS Magazine / ATRA o regulacji THM700-R4, instrukcja geometrii TV dla 700R4/4L60/200-4R (promień 1 3/32 cala, łuk 33/67, Holley 20-121, Edelbrock 8026 i 8018) oraz artykuły MotorTrend o TV i Bow Tie Overdrives — otwarte w sesji budowy, opisane własnymi słowami.</li>
            <li>Przełożenia automatów: zestawienia oparte o arkusze GM Powertrain / Chevrolet Performance (4L60-E 3.059/1.625/1.000/0.696, 4L80-E 2.482/1.482/1.000/0.750) — otwarte w sesji.</li>
            <li>Swap 4L80-E: przewodniki swapu 4L60-E → 4L80-E (belka, wał i yoke 32-spline, konwerter/flexplate, adapter wiązki, czujnik ISS, segment swap albo sterownik samodzielny, adapter reduktora 4x4) — otwarte w sesji, streszczone własnymi słowami.</li>
            <li>Manuale: bazy wiedzy Novak i Advance Adapters, MotorTrend spotter’s guide (NV3500 4.01/0.78, NV4500 6.34/5.61), materiały o oleju NV4500 GL-4 (GM 12346190/12346191) i nakrętce 5. biegu oraz relacje konwersji automat → NV4500 w GMT400 — otwarte w sesji.</li>
            <li>NIEPEWNOŚCI oznaczone wprost w treści: punkty zmiany 700R4 przy lekkim gazie (źródła się różnią), bezwzględne ciśnienia TV bez manuala rocznika, kod RPO NV3500, specyfikacja oleju NV3500, gwinty złączy chłodzenia 4L80-E, zakres kalibracji PCM „black box” pod 4L80-E/manual oraz formalności rejestracyjne w Polsce.</li>
            <li>Grafiki to własne schematy blueprint SVG bez napisów na rysunku; legenda jest w HTML.</li>
          </ul>
        </AccordionSection>
      </div>

      <JsonLd data={jsonLd} />
    </div>
  );
}
