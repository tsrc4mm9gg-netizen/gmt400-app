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
  TBI_GRAPHICS,
  TBI_NODES,
  TBI_PARTS,
  TBI_START,
  TBI_TOOLS,
  TBI_VALUES,
} from '../../../lib/tbi-guide';

export const dynamic = 'force-static';
export const revalidate = false;

import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'TBI GMT400 1988–1995 — nie odpala, wysoki jałowy, kody ALDL, zapłon EST',
  description: 'Wtrysk TBI GMT400 (LB4/L03/L05/L19): ciśnienie 9–13 psi, pompa, regulator, wtryskiwacze, podciśnienia, IAC/TPS/MAP/CTS, kody ALDL, zapłon, EST bypass.',
  alternates: { canonical: 'https://www.gmt400.pl/poradniki/tbi' },
  openGraph: {
    type: 'website',
    locale: 'pl_PL',
    siteName: 'GMT400',
    url: 'https://www.gmt400.pl/poradniki/tbi',
    title: 'TBI GMT400 — przewodnik krok po kroku',
    description: 'Od objawu do naprawy: paliwo 9–13 psi, czujniki, kody ALDL i zapłon EST bez zgadywania części.',
  },
}, { path: '/poradniki/tbi', type: 'article' });

const faqItems = [
  {
    question: 'Jakie ciśnienie paliwa ma TBI?',
    answer: 'Dla 4.3/5.0/5.7 TBI zakres to 9–13 psi (62–90 kPa) przy pracującej pompie. 7.4 TBI pracuje wyżej — wartość potwierdź w manualu swojego rocznika. Fabrycznie nie ma króćca pomiarowego, więc manometr wpina się adapterem przy filtrze paliwa.',
  },
  {
    question: 'Jak odczytać kody błędów w TBI bez skanera?',
    answer: 'Zmostkuj styki A i B złącza ALDL pod deską, włącz zapłon bez uruchamiania silnika i licz mignięcia kontrolki SES. Kod 12 na początku i końcu oznacza, że tryb diagnostyczny działa — to nie usterka. Każdy zapisany kod miga trzy razy.',
  },
  {
    question: 'Dlaczego jałowy jest wysoki po rozgrzaniu?',
    answer: 'Najczęściej dodatkowe powietrze: uszczelka podstawy TBI, wężyki podciśnienia albo zawieszony IAC. Dalej TPS pokazujący otwarcie przepustnicy i CTS kłamiący, że silnik jest zimny. Nie zaczynaj od kręcenia śrubą minimalnego jałowego.',
  },
  {
    question: 'Jak ustawić zapłon bazowy w TBI?',
    answer: 'Rozgrzej silnik, rozłącz przewód EST bypass i dopiero wtedy ustaw bazę lampą stroboskopową na wartość z naklejki emisji pod maską (typowo 0° dla wielu 5.7, ale nie uniwersalnie). Po ustawieniu podłącz bypass i skasuj kod 42.',
  },
];

export default function TbiGuidePage() {
  const nodeCount = Object.keys(TBI_NODES).length;
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'HowTo', author: { '@type': 'Organization', '@id': 'https://www.gmt400.pl/#organization', name: 'Redakcja GMT400.pl', url: 'https://www.gmt400.pl/o-projekcie' }, publisher: { '@type': 'Organization', '@id': 'https://www.gmt400.pl/#organization', name: 'Redakcja GMT400.pl', url: 'https://www.gmt400.pl/o-projekcie' }, 
    name: 'TBI GMT400 1988–1995',
    description: metadata.description,
    url: 'https://www.gmt400.pl/poradniki/tbi',
    step: [
      { '@type': 'HowToStep', name: 'Kody ALDL', text: 'Zworka A–B, zapłon ON, zapisz mignięcia SES; kod 12 to nie usterka.' },
      { '@type': 'HowToStep', name: 'Ciśnienie paliwa', text: 'Manometr na adapterze przy filtrze: 9–13 psi dla 4.3/5.0/5.7 TBI.' },
      { '@type': 'HowToStep', name: 'Czujniki i jałowy', text: 'Nieszczelności podciśnienia, IAC, TPS ok. 0,5 V, MAP i CTS — test przed wymianą.' },
      { '@type': 'HowToStep', name: 'Zapłon bazowy', text: 'EST bypass rozłączony, lampa na wartość z naklejki emisji, potem kasowanie kodu 42.' },
    ],
  };

  return (
    <div className="mx-auto min-h-screen max-w-5xl bg-transparent px-4 py-6 pb-28 text-white sm:px-5 sm:py-10">
      <Breadcrumbs items={[{ label: 'Poradniki', href: '/poradniki' }, { label: 'TBI 1988–1995' }]} />

      <header className="premium-card mt-3 p-4 sm:p-6">
        <p className="text-xs font-semibold uppercase tracking-widest text-silver-400">Przewodnik krok po kroku · drzewko decyzyjne</p>
        <h1 className="mt-1 text-3xl font-bold sm:text-4xl">TBI GMT400 1988–1995 — wtrysk jednopunktowy bez zgadywania</h1>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-neutral-300">Nie odpala, wysoki jałowy, szarpanie albo świeci SES? Idź od objawu: kody ALDL, ciśnienie paliwa 9–13 psi, wtryskiwacze, podciśnienie, czujniki IAC/TPS/MAP/CTS i zapłon bazowy EST. Wartości zależne od rocznika oznaczamy jako NIEPEWNOŚĆ.</p>
        <div className="mt-3">
          <EntryBadges
            label="Zakres przewodnika TBI"
            badges={[
              { label: `Węzły drzewka: ${nodeCount}`, tone: 'accent' },
              { label: '1988–1995 · LB4/L03/L05/L19', tone: 'accent' },
              { label: 'Paliwo 9–13 psi' },
              { label: 'ALDL · EST · IAC/TPS/MAP/CTS' },
            ]}
          />
        </div>
        <ul className="mt-4 flex flex-wrap gap-2 text-xs">
          {[
            ['/kody-obd/obd1', 'Kody OBD-I (ALDL)'],
            ['/poradniki/zaplon', 'Przewodnik: zapłon'],
            ['/poradniki/paliwo-csfi', 'Przewodnik: paliwo CSFI'],
            ['/poradniki/egr', 'Przewodnik: EGR'],
            ['/poradniki/chlodzenie', 'Przewodnik: chłodzenie'],
            ['/poradniki/rozruch-ladowanie', 'Przewodnik: rozruch'],
            ['/poradniki/tuning', 'Przewodnik: tuning'],
            ['/poradniki/zamiennosc', 'Przewodnik: zamienność'],
            ['/poradniki/gdzie-kupic', 'Gdzie kupić części'],
            ['/schematy', 'Bezpieczniki'],
            ['/diagnoza', 'Diagnoza objawów'],
            ['/narzedzia/rpo', 'Dekoder RPO'],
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
        <GuideTree nodes={TBI_NODES} startId={TBI_START} parts={TBI_PARTS} tools={TBI_TOOLS} graphics={TBI_GRAPHICS} />
      </div>

      <section aria-labelledby="grafiki-tbi" className="mt-10">
        <h2 id="grafiki-tbi" className="text-2xl font-semibold">TBI na rysunkach technicznych</h2>
        <p className="mt-1 max-w-prose text-sm text-neutral-300">Cztery plansze blueprint bez napisów na rysunku: jednostka TBI, paliwo 9–13 psi, złącze ALDL i zapłon EST. Legenda w HTML pod każdą grafiką.</p>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {Object.values(TBI_GRAPHICS).map(graphic => (
            <GuideGraphic key={graphic.id} graphic={graphic} />
          ))}
        </div>
      </section>

      <section aria-labelledby="wartosci-tbi" className="mt-10">
        <h2 id="wartosci-tbi" className="text-2xl font-semibold">Wartości i procedury ze źródłami</h2>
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
              {TBI_VALUES.map(v => (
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

      <section aria-labelledby="czesci-tbi" className="mt-10">
        <h2 id="czesci-tbi" className="text-2xl font-semibold">Części i narzędzia — numery klikalne</h2>
        <p className="mt-1 max-w-prose text-sm text-neutral-300">Kliknij numer części, aby otworzyć wyszukiwanie na Amazonie. Linki do Amazon.de (tag afiliacyjny tylko po ustawieniu go dla rynku DE) — gdy tag jest aktywny, nie płacisz więcej. Konkretnych produktów (ASIN) i cen nie pokazujemy, bo nie zweryfikowaliśmy ich w tej sesji; dobór potwierdź po VIN/RPO, roczniku i silniku.</p>
        <div className="mt-4 rounded-2xl border border-amber-500/30 bg-gradient-to-br from-neutral-900 to-neutral-950 px-4 py-3">
          <ul className="space-y-2.5" data-testid="tbi-parts-all">
            {TBI_PARTS.map(part => (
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
          <ul className="mt-2 flex flex-wrap gap-2" data-testid="tbi-tools-all">
            {TBI_TOOLS.map(tool => (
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

      <section aria-labelledby="mapa-drzewka-tbi" className="mt-10">
        <h2 id="mapa-drzewka-tbi" className="text-2xl font-semibold">Mapa drzewka</h2>
        <p className="mt-1 max-w-prose text-sm text-neutral-300">{nodeCount} węzłów: nie odpala, wysoki jałowy, szarpanie, kody ALDL, zapłon EST, czujniki, regeneracja, mity oraz plany rozwiązań.</p>
        <ul className="mt-4 grid gap-2 sm:grid-cols-2">
          {Object.values(TBI_NODES).map(node => (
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
        <AccordionSection title="Częste pytania o TBI GMT400">
          <FAQ items={faqItems} />
        </AccordionSection>
        <AccordionSection title="Źródła przewodnika">
          <ul className="list-disc space-y-1.5 pl-5 text-sm text-neutral-300">
            <li>Lista kodów OBD-I na tej stronie z instrukcji GM 1988–1995 (ECM 1988–1992 i PCM 1993–1995): kody 12, 14/15, 21/22, 32–35, 42–45 i 54 wraz z progami dla roczników.</li>
            <li>Dane silników TBI 1988 (LB4, L03, L05, L19) z manuali GM w danych strony oraz katalog części strony (filtr GF481 dla 1995, rozdzielacz 1103952 do 1995).</li>
            <li>Forum gmt400.com (opinie właścicieli, streszczone własnymi słowami): <a href="https://www.gmt400.com/threads/1994-k1500-iac-issue.62538/" target="_blank" rel="noopener noreferrer" className="font-semibold text-amber-300 underline underline-offset-2">IAC, TPS 0,5/4,5 V i reset jałowego w 1994 K1500 5.7 TBI</a>.</li>
            <li>Materiały diagnostyczne TBI otwarte w sesji budowy: ciśnienie 9–13 psi, prime pompy ok. 2 s, test powrotu/regulatora i ustawianie zapłonu po rozłączeniu EST bypass. Kopie serwisowe osób trzecich to nie potwierdzenie producenta — wartości graniczne potwierdź w manualu rocznika i na naklejce emisji.</li>
            <li>Grafiki to własne schematy blueprint SVG bez napisów na rysunku; legenda jest w HTML.</li>
          </ul>
        </AccordionSection>
      </div>

      <JsonLd data={jsonLd} />
    </div>
  );
}
