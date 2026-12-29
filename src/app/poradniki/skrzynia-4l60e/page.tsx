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
  SKRZYNIA_GRAPHICS,
  SKRZYNIA_NODES,
  SKRZYNIA_PARTS,
  SKRZYNIA_START,
  SKRZYNIA_TOOLS,
  SKRZYNIA_VALUES,
} from '../../../lib/skrzynia-guide';

export const dynamic = 'force-static';
export const revalidate = false;

import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Skrzynia 4L60-E GMT400 — ślizganie, P1870, solenoidy, płyn i filtr',
  description:
    'Skrzynia 4L60-E (RPO M30) GMT400: ślizganie, P1870 i poślizg TCC, solenoidy A/B/PC/TCC, DEXRON-III i filtr, brak biegów, tryb awaryjny, ciśnienie liniowe.',
  alternates: { canonical: 'https://www.gmt400.pl/poradniki/skrzynia-4l60e' },
  openGraph: {
    type: 'website',
    locale: 'pl_PL',
    siteName: 'GMT400',
    url: 'https://www.gmt400.pl/poradniki/skrzynia-4l60e',
    title: 'Skrzynia 4L60-E GMT400 — przewodnik krok po kroku',
    description: 'Od objawu do rozwiązania: poziom ATF, kody, jazda próbna ze skanerem, ciśnienie liniowe, solenoidy, P1870 i miska.',
  },
}, { path: '/poradniki/skrzynia-4l60e', type: 'article' });

const faqItems = [
  {
    question: 'Co znaczy kod P1870 w 4L60-E?',
    answer:
      'Nadmierny poślizg blokady konwertera TCC: zdrowy poślizg to −20 do +50 obr./min, a kod zapisuje się przy 130–800 obr./min przez 7 sekund w trzech cyklach TCC (manual GM 1999 tom 3, s. 7-113–7-114). Komputer wyłącza wtedy blokadę, podnosi ciśnienie do maksimum i zamraża adaptacje.',
  },
  {
    question: 'Dlaczego skrzynia jedzie tylko na 3. biegu?',
    answer:
      'Gdy oba solenoidy zmiany tracą zasilanie, 4L60-E zostaje na 3. biegu (tom 3, s. 7-194). Najpierw bezpiecznik, złącze i wiązka oraz napięcie ładowania, dopiero potem solenoidy i mechanika.',
  },
  {
    question: 'Ile płynu wchodzi do 4L60-E przy wymianie z miski?',
    answer:
      'Przy zdjęciu miski schodzi ok. 4,7 l z ok. 10,6 l całości; reszta zostaje głównie w konwerterze (tom 3, s. 7-32). Płyn wg manuala 1999 to DEXRON-III, poziom sprawdzaj na gorąco 82–93 °C (s. 7-121–7-122).',
  },
  {
    question: 'Czy wymiana płynu naprawi ślizgającą skrzynię?',
    answer:
      'Tylko jeśli przyczyną był poziom albo zatkany filtr. Ciemny płyn, ślizganie i duże opiłki w misce to zużyte okładziny — manual przy dużych kawałkach metalu w misce wskazuje remont (tom 3, s. 7-121). Serwis miski jest wtedy diagnostyką, nie obietnicą naprawy.',
  },
];

export default function SkrzyniaGuidePage() {
  const nodeCount = Object.keys(SKRZYNIA_NODES).length;
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'HowTo', author: { '@type': 'Organization', '@id': 'https://www.gmt400.pl/#organization', name: 'Redakcja GMT400.pl', url: 'https://www.gmt400.pl/o-projekcie' }, publisher: { '@type': 'Organization', '@id': 'https://www.gmt400.pl/#organization', name: 'Redakcja GMT400.pl', url: 'https://www.gmt400.pl/o-projekcie' }, 
    name: 'Diagnostyka skrzyni 4L60-E GMT400',
    description: metadata.description,
    url: 'https://www.gmt400.pl/poradniki/skrzynia-4l60e',
    step: [
      { '@type': 'HowToStep', name: 'Wybierz objaw', text: 'Ślizganie, P1870, brak biegów, twarde zmiany, płyn i wycieki, brak wstecznego.' },
      { '@type': 'HowToStep', name: 'Wykonaj testy z manuala', text: 'Poziom ATF na gorąco, kody, jazda próbna ze skanerem, ciśnienie liniowe, rezystancje solenoidów, miska.' },
      { '@type': 'HowToStep', name: 'Napraw wskazane źródło', text: 'Płyn i filtr, solenoidy i wiązka, ścieżka P1870, chłodzenie ATF albo remont; potem weryfikacja poślizgu TCC.' },
    ],
  };

  return (
    <div className="mx-auto min-h-screen max-w-5xl bg-transparent px-4 py-6 pb-28 text-white sm:px-5 sm:py-10">
      <Breadcrumbs items={[{ label: 'Przewodniki', href: '/poradniki' }, { label: 'Skrzynia 4L60-E' }]} />

      <header className="premium-card mt-3 p-4 sm:p-6">
        <p className="text-xs font-semibold uppercase tracking-widest text-silver-400">Przewodnik krok po kroku · drzewko decyzyjne</p>
        <h1 className="mt-1 text-3xl font-bold sm:text-4xl">Skrzynia 4L60-E — od objawu do rozwiązania</h1>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-neutral-300">
          Ślizga się, wyrzuca P1870, jedzie tylko na trzecim biegu, kopie przy zmianach albo
          ubywa płynu? Wybierz kafelek objawu i idź testami z manuala GM — poziomem ATF na
          gorąco, kodami, jazdą próbną ze skanerem, ciśnieniem liniowym i rezystancjami
          solenoidów — do rozwiązania. Zakres główny: 1500 z silnikami 4.3 L35, 5.0 L30 i
          5.7 L31 (RPO M30); 4L80-E ma osobny węzeł różnic, a wymianę płynu omawiamy w obu
          szkołach.
        </p>
        <div className="mt-3">
          <EntryBadges
            label="Zakres przewodnika Skrzynia 4L60-E"
            badges={[
              { label: `Węzły drzewka: ${nodeCount}`, tone: 'accent' },
              { label: 'Skrzynia: 4L60-E (M30), porównanie 4L80-E', tone: 'accent' },
              { label: 'Silniki: L35 / L30 / L31' },
              { label: 'Źródła: manual GM 1999 tom 3' },
            ]}
          />
        </div>
        <ul className="mt-4 flex flex-wrap gap-2 text-xs">
          {[
            ['/skrzynie/4l60-e', 'Karta skrzyni 4L60-E'],
            ['/skrzynie/4l80-e', 'Karta skrzyni 4L80-E'],
            ['/poradniki/skrzynia-4l80e', 'Przewodnik: skrzynia 4L80-E'],
            ['/kody-obd/p1870', 'Kod P1870'],
            ['/kody-obd/p0740', 'Kod P0740'],
            ['/kody-obd/p0751', 'Kod P0751'],
            ['/poradniki/rozruch-ladowanie', 'Przewodnik: rozruch i ładowanie'],
            ['/poradniki/zamiennosc', 'Przewodnik: zamienność części'],
            ['/poradniki/zaplon', 'Przewodnik: zapłon'],
            ['/poradniki/paliwo-csfi', 'Przewodnik: paliwo CSFI'],
            ['/poradniki/chlodzenie', 'Przewodnik: chłodzenie'],
            ['/poradniki/ls-swap', 'Przewodnik: LS swap'],
            ['/diagnoza', 'Diagnoza objawów'],
            ['/diy/wymiana-filtra-atf', 'DIY: wymiana filtra ATF'],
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
        <GuideTree nodes={SKRZYNIA_NODES} startId={SKRZYNIA_START} parts={SKRZYNIA_PARTS} tools={SKRZYNIA_TOOLS} graphics={SKRZYNIA_GRAPHICS} />
      </div>

      <section aria-labelledby="grafiki-skrzynia" className="mt-10">
        <h2 id="grafiki-skrzynia" className="text-2xl font-semibold">Skrzynia 4L60-E na rysunkach technicznych</h2>
        <p className="mt-1 max-w-prose text-sm text-neutral-300">
          Cztery plansze blueprint: przekrój skrzyni z konwerterem, płyta sterująca z
          solenoidami, test ciśnienia liniowego oraz miska z filtrem. To schematy poglądowe,
          nie zdjęcia — legenda pod każdą grafiką.
        </p>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {Object.values(SKRZYNIA_GRAPHICS).map(graphic => (
            <GuideGraphic key={graphic.id} graphic={graphic} />
          ))}
        </div>
      </section>

      <section aria-labelledby="wartosci-skrzynia" className="mt-10">
        <h2 id="wartosci-skrzynia" className="text-2xl font-semibold">Wartości zweryfikowane w manualu GM 1999</h2>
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
              {SKRZYNIA_VALUES.map(v => (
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

      <section aria-labelledby="czesci-skrzynia" className="mt-10">
        <h2 id="czesci-skrzynia" className="text-2xl font-semibold">Części i narzędzia — numery klikalne</h2>
        <p className="mt-1 max-w-prose text-sm text-neutral-300">
          Kliknij numer części, aby otworzyć wyszukiwanie na Amazonie. Linki do Amazon.de (tag afiliacyjny tylko po ustawieniu go dla rynku DE) —
          nie płacisz więcej. Cen i konkretnych produktów (ASIN) nie pokazujemy, bo nie udało się ich
          zweryfikować w tej sesji; numery filtra, uszczelki, solenoidu A/B, czujnika i uszczelki
          konwertera pochodzą z katalogu części strony, pozostałe dobieraj po VIN.
        </p>
        <div className="mt-4 rounded-2xl border border-amber-500/30 bg-gradient-to-br from-neutral-900 to-neutral-950 px-4 py-3">
          <ul className="space-y-2.5" data-testid="skrzynia-parts-all">
            {SKRZYNIA_PARTS.map(part => (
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
          <ul className="mt-2 flex flex-wrap gap-2" data-testid="skrzynia-tools-all">
            {SKRZYNIA_TOOLS.map(tool => (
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

      <section aria-labelledby="mapa-drzewka-skrzynia" className="mt-10">
        <h2 id="mapa-drzewka-skrzynia" className="text-2xl font-semibold">Mapa drzewka</h2>
        <p className="mt-1 max-w-prose text-sm text-neutral-300">
          {nodeCount} węzłów: wejście od objawu, gałęzie ślizgania, P1870, braku biegów,
          twardych zmian i płynu, testy drogowy, ciśnienia, elektryki, miski, wejść i
          konwertera, obie szkoły wymiany płynu, różnice 4L80-E oraz liście rozwiązań od
          serwisu po remont.
        </p>
        <ul className="mt-4 grid gap-2 sm:grid-cols-2">
          {Object.values(SKRZYNIA_NODES).map(node => (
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
        <AccordionSection title="Częste pytania o skrzynię 4L60-E">
          <FAQ items={faqItems} />
        </AccordionSection>
        <AccordionSection title="Źródła przewodnika">
          <ul className="list-disc space-y-1.5 pl-5 text-sm text-neutral-300">
            <li>Manual serwisowy GM 1999 C/K Truck, tom 3 (GMT/99-CK-3), rozdział Automatic Transmission - 4L60-E — specyfikacje i momenty s. 7-24–7-25, dane skanera s. 7-25–7-31, przełożenia i pojemności s. 7-32, stany solenoidów s. 7-33, ciśnienie s. 7-34, rezystancje s. 7-35, P1870 s. 7-113–7-117, płyn s. 7-121–7-122, jazda próbna s. 7-122–7-125, konwerter s. 7-125–7-126, objawy s. 7-135–7-144, wymiana płynu/filtra s. 7-153–7-154, opis elektroniki s. 7-194–7-196.</li>
            <li>Ten sam tom, rozdział 4L80-E — przełożenia, pojemności i rezystancje s. 7-242–7-243 (tylko do porównania w węźle Z1).</li>
            <li>Numery części: filtr TF289, uszczelka miski TOS18663, solenoid A/B 24230298, czujnik prędkości 24203876 i uszczelka konwertera 24202535 z katalogu części serwisu; solenoid PC, TCC/TCC PWM, konwerter i chłodnica dobierane po roczniku i VIN — bez wymyślonych numerów.</li>
            <li>Uwagi warsztatowe (pełna wymiana płynu przez chłodnicę, wymiana kompletu solenoidów, barwnik UV) oznaczone w treści jako hipotezy/praktyka, nie zapisy manuala. Nowszej specyfikacji płynu niż DEXRON-III nie zweryfikowano w lokalnych manualach.</li>
          </ul>
        </AccordionSection>
      </div>

      <JsonLd data={jsonLd} />
    </div>
  );
}
