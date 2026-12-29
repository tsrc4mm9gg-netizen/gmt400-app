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
  ROZRUCH_GRAPHICS,
  ROZRUCH_NODES,
  ROZRUCH_PARTS,
  ROZRUCH_START,
  ROZRUCH_TOOLS,
  ROZRUCH_VALUES,
} from '../../../lib/rozruch-guide';

export const dynamic = 'force-static';
export const revalidate = false;

import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Rozruch i ładowanie GMT400 — akumulator, rozrusznik, alternator, masy',
  description:
    'Rozruch i ładowanie GMT400: nie kręci, klika, kręci wolno, akumulator pada, kontrolka ładowania, spadki 0,5 V, alternator CS130D/CS144, rozrusznik PG260.',
  alternates: { canonical: 'https://www.gmt400.pl/poradniki/rozruch-ladowanie' },
  openGraph: {
    type: 'website',
    locale: 'pl_PL',
    siteName: 'GMT400',
    url: 'https://www.gmt400.pl/poradniki/rozruch-ladowanie',
    title: 'Rozruch i ładowanie GMT400 — przewodnik krok po kroku',
    description: 'Od objawu do rozwiązania: test akumulatora, spadki napięcia, ładowanie 13–16 V, pobór na postoju, masy i kable.',
  },
}, { path: '/poradniki/rozruch-ladowanie', type: 'article' });

const faqItems = [
  {
    question: 'Jakie napięcie ładowania jest prawidłowe w GMT400?',
    answer:
      'Przy pracującym silniku 13–16 V, także przy światłach, ogrzewaniu tylnej szyby i dmuchawie na HI przy 2500 obr./min przez 2 minuty; kontrolka ładowania ma wtedy zgasnąć (manual GM 1999 tom 2, s. 6-748).',
  },
  {
    question: 'Klika, ale nie kręci — akumulator czy rozrusznik?',
    answer:
      'Rozstrzyga pomiar pod obciążeniem: po 15 s kręcenia napięcie na akumulatorze powyżej 9,5 V, a spadki na kablu masowym i dodatnim poniżej 0,5 V każdy. Wynik wskazuje akumulator, kabel albo rozrusznik (tom 2, s. 6-759).',
  },
  {
    question: 'Ile prądu może pobierać GMT400 na postoju?',
    answer:
      'Limit manuala to pojemność rezerwowa akumulatora podzielona przez 4, w miliamperach, po 20 minutach uśpienia modułów. Dla fabrycznego RC 115 min to ok. 29 mA (tom 2, s. 6-733, 6-756).',
  },
  {
    question: 'Jaki akumulator do Suburbana/Tahoe GMT400?',
    answer:
      'Fabrycznie grupa 78 z klemami bocznymi, 600 CCA i RC 115 min; mocniejsze opcje miały 690–770 CCA (tom 2, s. 6-733). Dobieraj co najmniej te parametry i sprawdź ładowanie oraz pobór, inaczej nowy akumulator podzieli los starego.',
  },
];

export default function RozruchGuidePage() {
  const nodeCount = Object.keys(ROZRUCH_NODES).length;
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'HowTo', author: { '@type': 'Organization', '@id': 'https://www.gmt400.pl/#organization', name: 'Redakcja GMT400.pl', url: 'https://www.gmt400.pl/o-projekcie' }, publisher: { '@type': 'Organization', '@id': 'https://www.gmt400.pl/#organization', name: 'Redakcja GMT400.pl', url: 'https://www.gmt400.pl/o-projekcie' }, 
    name: 'Diagnostyka rozruchu i ładowania GMT400',
    description: metadata.description,
    url: 'https://www.gmt400.pl/poradniki/rozruch-ladowanie',
    step: [
      { '@type': 'HowToStep', name: 'Wybierz objaw', text: 'Nie kręci, klika i kręci wolno, pada na postoju, kontrolka ładowania, hałas rozrusznika albo alternatora.' },
      { '@type': 'HowToStep', name: 'Wykonaj pomiary z manuala', text: 'Test obciążeniowy akumulatora, spadki napięcia 0,5 V, ładowanie 13–16 V, pobór postojowy RC/4, obwód sterowania START.' },
      { '@type': 'HowToStep', name: 'Napraw wskazane źródło', text: 'Akumulator, klemy/kable/masy, rozrusznik, alternator, pasek albo obwód poboru; potem weryfikacja pomiarami.' },
    ],
  };

  return (
    <div className="mx-auto min-h-screen max-w-5xl bg-transparent px-4 py-6 pb-28 text-white sm:px-5 sm:py-10">
      <Breadcrumbs items={[{ label: 'Przewodniki', href: '/poradniki' }, { label: 'Rozruch i ładowanie' }]} />

      <header className="premium-card mt-3 p-4 sm:p-6">
        <p className="text-xs font-semibold uppercase tracking-widest text-silver-400">Przewodnik krok po kroku · drzewko decyzyjne</p>
        <h1 className="mt-1 text-3xl font-bold sm:text-4xl">Rozruch i ładowanie — od objawu do rozwiązania</h1>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-neutral-300">
          Nie kręci, klika i kręci wolno, akumulator pada na postoju albo świeci kontrolka
          ładowania? Wybierz kafelek objawu i idź pomiarami z manuala GM — testem
          obciążeniowym akumulatora, spadkami napięcia, ładowaniem 13–16 V i poborem na
          postoju — do rozwiązania. Zakres główny: benzyna 4.3 L35, 5.0 L30, 5.7 L31 i
          7.4 L29; diesel 6.5 ma osobny węzeł różnic, a dobór akumulatora i alternatora
          omawiamy w obu szkołach.
        </p>
        <div className="mt-3">
          <EntryBadges
            label="Zakres przewodnika Rozruch i ładowanie"
            badges={[
              { label: `Węzły drzewka: ${nodeCount}`, tone: 'accent' },
              { label: 'Silniki: L35 / L30 / L31 / L29 (+ 6.5)', tone: 'accent' },
              { label: 'Akumulator gr. 78 · CS130D/CS144 · PG260' },
              { label: 'Źródła: manual GM 1999 tom 2' },
            ]}
          />
        </div>
        <ul className="mt-4 flex flex-wrap gap-2 text-xs">
          {[
            ['/silniki/5-7-vortec-l31', 'Karta silnika L31'],
            ['/poradniki/skrzynia-4l60e', 'Przewodnik: skrzynia 4L60-E'],
            ['/poradniki/wnetrze', 'Przewodnik: wnętrze'],
            ['/poradniki/wycieraczki', 'Przewodnik: wycieraczki (pulse board)'],
            ['/poradniki/zaplon', 'Przewodnik: zapłon'],
            ['/poradniki/paliwo-csfi', 'Przewodnik: paliwo CSFI'],
            ['/poradniki/chlodzenie', 'Przewodnik: chłodzenie'],
            ['/poradniki/tips-tricks', 'Przewodnik: tips & tricks'],
            ['/poradniki/elektryka-masy', 'Przewodnik: elektryka i masy'],
            ['/poradniki/diesel-65', 'Przewodnik: diesel 6.5'],
            ['/diagnoza', 'Diagnoza objawów'],
            ['/diy/wymiana-rozrusznika', 'DIY: wymiana rozrusznika'],
            ['/diy/wymiana-alternatora', 'DIY: wymiana alternatora'],
            ['/diy/wymiana-paska-klinowego', 'DIY: wymiana paska'],
            ['/schematy', 'Schematy i bezpieczniki'],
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
        <GuideTree nodes={ROZRUCH_NODES} startId={ROZRUCH_START} parts={ROZRUCH_PARTS} tools={ROZRUCH_TOOLS} graphics={ROZRUCH_GRAPHICS} />
      </div>

      <section aria-labelledby="grafiki-rozruch" className="mt-10">
        <h2 id="grafiki-rozruch" className="text-2xl font-semibold">Rozruch i ładowanie na rysunkach technicznych</h2>
        <p className="mt-1 max-w-prose text-sm text-neutral-300">
          Cztery plansze blueprint: układ rozruchu z akumulatorem i rozrusznikiem, przekrój
          alternatora CS144, pomiar spadków napięcia oraz pobór prądu na postoju. To
          schematy poglądowe, nie zdjęcia — legenda pod każdą grafiką.
        </p>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {Object.values(ROZRUCH_GRAPHICS).map(graphic => (
            <GuideGraphic key={graphic.id} graphic={graphic} />
          ))}
        </div>
      </section>

      <section aria-labelledby="wartosci-rozruch" className="mt-10">
        <h2 id="wartosci-rozruch" className="text-2xl font-semibold">Wartości zweryfikowane w manualu GM 1999</h2>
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
              {ROZRUCH_VALUES.map(v => (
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
          <Link href="/schematy" className="font-semibold text-amber-300 underline underline-offset-2">schematy i bezpieczniki</Link>.
        </p>
      </section>

      <section aria-labelledby="czesci-rozruch" className="mt-10">
        <h2 id="czesci-rozruch" className="text-2xl font-semibold">Części i narzędzia — numery klikalne</h2>
        <p className="mt-1 max-w-prose text-sm text-neutral-300">
          Kliknij numer części, aby otworzyć produkt albo wyszukiwanie na Amazonie. Linki do Amazon.de (tag afiliacyjny tylko po ustawieniu go dla rynku DE) — gdy tag jest aktywny, nie płacisz więcej, prowizja wspiera gmt400.pl. Cen nie pokazujemy.
          Konkretny produkt (ASIN) tylko dla boltów klem Dorman 60307; parametry akumulatora
          i alternatorów pochodzą z tabel manuala, pozostałe części dobieraj po silniku, RPO i VIN.
        </p>
        <div className="mt-4 rounded-2xl border border-amber-500/30 bg-gradient-to-br from-neutral-900 to-neutral-950 px-4 py-3">
          <ul className="space-y-2.5" data-testid="rozruch-parts-all">
            {ROZRUCH_PARTS.map(part => (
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
          <ul className="mt-2 flex flex-wrap gap-2" data-testid="rozruch-tools-all">
            {ROZRUCH_TOOLS.map(tool => (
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

      <section aria-labelledby="mapa-drzewka-rozruch" className="mt-10">
        <h2 id="mapa-drzewka-rozruch" className="text-2xl font-semibold">Mapa drzewka</h2>
        <p className="mt-1 max-w-prose text-sm text-neutral-300">
          {nodeCount} węzłów: wejście od objawu, gałęzie braku kręcenia, wolnego kręcenia,
          padania na postoju i kontrolki ładowania, testy akumulatora, spadków napięcia,
          ładowania, poboru, sterowania START i wydajności alternatora, obie szkoły doboru
          akumulatora i alternatora oraz liście rozwiązań od klem po obwód poboru.
        </p>
        <ul className="mt-4 grid gap-2 sm:grid-cols-2">
          {Object.values(ROZRUCH_NODES).map(node => (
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
        <AccordionSection title="Częste pytania o rozruch i ładowanie">
          <FAQ items={faqItems} />
        </AccordionSection>
        <AccordionSection title="Źródła przewodnika">
          <ul className="list-disc space-y-1.5 pl-5 text-sm text-neutral-300">
            <li>Manual serwisowy GM 1999 C/K Truck, tom 2 (GMT/99-CK-2), rozdział Engine Electrical — momenty i tabele akumulatora/rozrusznika/alternatora s. 6-732–6-733, kontrole ładowania i rozruchu s. 6-748–6-749, test akumulatora s. 6-755, pobór postojowy s. 6-756–6-757, niedo-/przeładowanie i kontrolka s. 6-757–6-759, wolne kręcenie i spadki s. 6-759, alternator s. 6-760–6-763, hałas rozrusznika s. 6-764, obwód sterowania s. 6-766–6-769, klemy s. 6-773, ładowanie i wymiana akumulatora s. 6-775–6-778, opis układów s. 6-837–6-843.</li>
            <li>Rozbieżność manuala oznaczona w treści: bolty klem 15 N·m w procedurze s. 6-773 i przy wymianie s. 6-777, ale 12 N·m w opisie s. 6-840 — przewodnik zaleca nie przeciągać gwintu w ołowiu.</li>
            <li>Części dobierane po parametrach z tabel manuala (akumulator gr. 78 600 CCA RC 115, alternatory K60/K68/KW2/KG9, rozrusznik PG260/28-MT); konkretne numery katalogowe zamienników do zweryfikowania po VIN — bez wymyślonych numerów.</li>
            <li>Uwagi warsztatowe (większy alternator z grubszym kablem B+, dodatkowa masa, tester elektroniczny jako przesiew) oznaczone w treści jako hipotezy/praktyka, nie zapisy manuala.</li>
          </ul>
        </AccordionSection>
      </div>

      <JsonLd data={jsonLd} />
    </div>
  );
}
