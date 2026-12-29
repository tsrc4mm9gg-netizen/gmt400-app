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
  ELEKTRYKA_GRAPHICS,
  ELEKTRYKA_NODES,
  ELEKTRYKA_PARTS,
  ELEKTRYKA_START,
  ELEKTRYKA_TOOLS,
  ELEKTRYKA_VALUES,
} from '../../../lib/elektryka-guide';

export const dynamic = 'force-static';
export const revalidate = false;

import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Elektryka i masy GMT400 — szalone wskazówki, spadki napięcia, licznik',
  description: 'Elektryka GMT400: punkty masy silnik–rama–kabina, test spadku napięcia, szalone wskazówki, pobór spoczynkowy, fusible links, wiązki. Ładowanie: rozruch.',
  alternates: { canonical: 'https://www.gmt400.pl/poradniki/elektryka-masy' },
  openGraph: {
    type: 'website', locale: 'pl_PL', siteName: 'GMT400',
    url: 'https://www.gmt400.pl/poradniki/elektryka-masy',
    title: 'Elektryka i masy GMT400 — przewodnik krok po kroku',
    description: 'Od objawu do pomiaru: masy, kable, spadki napięcia, licznik i pobór spoczynkowy bez zgadywania części.',
  },
}, { path: '/poradniki/elektryka-masy', type: 'article' });

const faqItems = [
  { question: 'Dlaczego wskazówki w GMT400 szaleją naraz?', answer: 'Kilka wskazówek skaczących razem zwykle oznacza wspólne zasilanie, masę deski, wtyczkę albo zimne luty licznika — nie kilka czujników naraz. Najpierw potwierdź akumulator i ładowanie, potem masy główne i masę licznika pomiarem spadku napięcia pod obciążeniem.' },
  { question: 'Jak sprawdzić masę multimetrem?', answer: 'Testem spadku napięcia: obwód włączony pod obciążeniem, sondy na końcach badanego odcinka (np. biegun minus akumulatora i blok silnika). Jedno połączenie cel ≤0,1 V, cała droga masy ≤0,2 V. Pomiar omomierzem bez obciążenia potrafi pokazać dobrą masę, która siada pod prądem.' },
  { question: 'Gdzie są główne masy w GMT400?', answer: 'Minus akumulatora do bloku silnika, pomocnicza masa do nadwozia, taśma tył głowicy–ściana grodziowa, taśma ściana–rama, kabina–rama, masy deski oraz tył przy zbiorniku i światłach. Dokładne miejsca różnią się rocznikiem — potwierdź w schemacie swojego auta.' },
  { question: 'Ile może wynosić pobór spoczynkowy?', answer: 'Orientacyjnie po uśpieniu modułów ≤50 mA; powyżej szukaj obwodu spadkiem napięcia na bezpiecznikach. Najpierw wyklucz akumulator, który nie trzyma ładunku, i niedoładowanie.' },
  { question: 'Czy Big 3 naprawi słabą masę?', answer: 'Nie. Wzmocnienie kabli 4 AWG ma sens dopiero na oczyszczonych, pewnych punktach masy. Dodatkowe kable na skorodowane styki maskują usterkę, a niezabezpieczony przewód B+ to ryzyko pożaru.' },
];

export default function ElektrykaGuidePage() {
  const nodeCount = Object.keys(ELEKTRYKA_NODES).length;
  const jsonLd = {
    '@context': 'https://schema.org', '@type': 'HowTo', author: { '@type': 'Organization', '@id': 'https://www.gmt400.pl/#organization', name: 'Redakcja GMT400.pl', url: 'https://www.gmt400.pl/o-projekcie' }, publisher: { '@type': 'Organization', '@id': 'https://www.gmt400.pl/#organization', name: 'Redakcja GMT400.pl', url: 'https://www.gmt400.pl/o-projekcie' }, 
    name: 'Elektryka i masy GMT400',
    description: metadata.description,
    url: 'https://www.gmt400.pl/poradniki/elektryka-masy',
    step: [
      { '@type': 'HowToStep', name: 'Zasilanie i ładowanie', text: 'Potwierdź akumulator i ładowanie w przewodniku rozruchu, zanim obwinisz licznik.' },
      { '@type': 'HowToStep', name: 'Spadek napięcia', text: 'Pod obciążeniem: jedno połączenie ≤0,1 V, droga masy ≤0,2 V, masa silnika przy rozruchu ≤0,2 V.' },
      { '@type': 'HowToStep', name: 'Masy główne', text: 'Minus–blok, głowica–ściana, ściana–rama, kabina–rama, deska i tył auta na czysty metal.' },
      { '@type': 'HowToStep', name: 'Licznik i pobór', text: 'Zasilanie/masa licznika, potem zimne luty; pobór spoczynkowy orientacyjnie ≤50 mA.' },
    ],
  };
  return (
    <div className="mx-auto min-h-screen max-w-5xl bg-transparent px-4 py-6 pb-28 text-white sm:px-5 sm:py-10">
      <Breadcrumbs items={[{ label: 'Poradniki', href: '/poradniki' }, { label: 'Elektryka i masy' }]} />
      <header className="premium-card mt-3 p-4 sm:p-6">
        <p className="text-xs font-semibold uppercase tracking-widest text-silver-400">Przewodnik krok po kroku · drzewko decyzyjne</p>
        <h1 className="mt-1 text-3xl font-bold sm:text-4xl">Elektryka i masy GMT400 — szalone wskazówki bez zgadywania</h1>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-neutral-300">Wskazówki szaleją, światła migają, auto klika mimo dobrego akumulatora albo rozładowuje się na postoju? Idź od objawu: masy silnik–rama–kabina, kable side-post, spadki napięcia pod obciążeniem, licznik, pobór spoczynkowy i fusible links. Akumulator, rozrusznik i alternator jako podzespoły opisuje przewodnik rozruchu — tu diagnozujemy ich obwody.</p>
        <div className="mt-3">
          <EntryBadges label="Zakres przewodnika elektryki i mas" badges={[
            { label: `Węzły drzewka: ${nodeCount}`, tone: 'accent' },
            { label: 'Masy · kable · licznik', tone: 'accent' },
            { label: 'Spadek ≤0,1–0,2 V' },
            { label: 'Pobór ≤50 mA orientacyjnie' },
          ]} />
        </div>
        <ul className="mt-4 flex flex-wrap gap-2 text-xs">
          {[
            ['/poradniki/rozruch-ladowanie', 'Przewodnik: rozruch i ładowanie'],
            ['/schematy', 'Bezpieczniki'],
            ['/kody-obd', 'Kody OBD'],
            ['/poradniki/swiatla-4hi', 'Przewodnik: światła 4-Hi'],
            ['/poradniki/wnetrze', 'Przewodnik: wnętrze'],
            ['/poradniki/drzwi', 'Przewodnik: drzwi'],
            ['/poradniki/paliwo-csfi', 'Przewodnik: paliwo CSFI'],
            ['/poradniki/ls-swap', 'Przewodnik: LS swap'],
            ['/poradniki/tips-tricks', 'Przewodnik: Tips & tricks'],
            ['/poradniki/gdzie-kupic', 'Gdzie kupić części'],
            ['/diagnoza', 'Diagnoza objawów'],
            ['/narzedzia/rpo', 'Dekoder RPO'],
          ].map(([href, label]) => (
            <li key={href}>
              <Link href={href} className="inline-flex min-h-11 items-center rounded-md border border-white/15 bg-white/5 px-3 py-1.5 font-semibold text-neutral-200 transition hover:border-amber-400/60 hover:text-amber-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400">{label}</Link>
            </li>
          ))}
        </ul>
      </header>

      <div className="mt-6">
        <GuideTree nodes={ELEKTRYKA_NODES} startId={ELEKTRYKA_START} parts={ELEKTRYKA_PARTS} tools={ELEKTRYKA_TOOLS} graphics={ELEKTRYKA_GRAPHICS} />
      </div>

      <section aria-labelledby="grafiki-elektryka" className="mt-10">
        <h2 id="grafiki-elektryka" className="text-2xl font-semibold">Elektryka na rysunkach technicznych</h2>
        <p className="mt-1 max-w-prose text-sm text-neutral-300">Cztery plansze blueprint bez napisów na rysunku: mapa mas, test spadku napięcia, licznik i pobór spoczynkowy. Legenda w HTML pod każdą grafiką.</p>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {Object.values(ELEKTRYKA_GRAPHICS).map(graphic => (<GuideGraphic key={graphic.id} graphic={graphic} />))}
        </div>
      </section>

      <section aria-labelledby="wartosci-elektryka" className="mt-10">
        <h2 id="wartosci-elektryka" className="text-2xl font-semibold">Wartości i procedury ze źródłami</h2>
        <div className="mt-4 overflow-x-auto rounded-2xl border border-white/10 bg-neutral-900">
          <table className="w-full min-w-[460px] text-left text-sm">
            <thead><tr className="border-b border-white/10 bg-white/5 text-xs uppercase tracking-wide text-neutral-400">
              <th scope="col" className="px-4 py-2.5">Parametr</th><th scope="col" className="px-4 py-2.5">Wartość</th><th scope="col" className="px-4 py-2.5">Źródło</th>
            </tr></thead>
            <tbody>
              {ELEKTRYKA_VALUES.map(v => (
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

      <section aria-labelledby="czesci-elektryka" className="mt-10">
        <h2 id="czesci-elektryka" className="text-2xl font-semibold">Części i narzędzia — numery klikalne</h2>
        <p className="mt-1 max-w-prose text-sm text-neutral-300">Kliknij nazwę części, aby otworzyć wyszukiwanie na Amazonie. Linki do Amazon.de (tag afiliacyjny tylko po ustawieniu go dla rynku DE) — gdy tag jest aktywny, nie płacisz więcej. Konkretnych produktów (ASIN) i cen nie pokazujemy, bo nie zweryfikowaliśmy ich w tej sesji; dobór potwierdź po roczniku, silniku i schemacie.</p>
        <div className="mt-4 rounded-2xl border border-amber-500/30 bg-gradient-to-br from-neutral-900 to-neutral-950 px-4 py-3">
          <ul className="space-y-2.5" data-testid="elektryka-parts-all">
            {ELEKTRYKA_PARTS.map(part => (
              <li key={part.id} className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-neutral-300">
                <a href={partHref(part)} target="_blank" rel={amazonRel('de')} className="inline-flex min-h-11 items-center gap-1 rounded-lg border border-amber-500/40 bg-amber-600/10 px-3 py-1.5 text-xs font-semibold text-amber-300 transition hover:border-amber-400 hover:bg-amber-600/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400">{part.number} <span className="font-normal opacity-70">{amazonLinkLabel(part)}</span> <span aria-hidden="true" className="opacity-60">↗</span></a>
                <span>{part.name} — {part.fitment}{part.note ? <span className="block text-xs text-neutral-400">{part.note}</span> : null}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="mt-4">
          <h3 className="text-lg font-semibold">Narzędzia</h3>
          <ul className="mt-2 flex flex-wrap gap-2" data-testid="elektryka-tools-all">
            {ELEKTRYKA_TOOLS.map(tool => (
              <li key={tool.name}>
                <a href={toolHref(tool)} target="_blank" rel={amazonRel('de')} title={tool.note} className="inline-flex min-h-11 items-center gap-1 rounded-lg border border-amber-500/40 bg-amber-600/10 px-3 py-1.5 text-xs font-semibold text-amber-300 transition hover:border-amber-400 hover:bg-amber-600/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400">{tool.name} <span className="font-normal opacity-70">{amazonLinkLabel({ search: tool.search })}</span> <span aria-hidden="true" className="opacity-60">↗</span></a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="mapa-drzewka-elektryka" className="mt-10">
        <h2 id="mapa-drzewka-elektryka" className="text-2xl font-semibold">Mapa drzewka</h2>
        <p className="mt-1 max-w-prose text-sm text-neutral-300">{nodeCount} węzłów: szalone wskazówki, słaby rozruch, światła, pobór spoczynkowy, martwy obwód, problemy po naprawie, mapa mas, pomiary, plany napraw oraz mity i bezpieczeństwo.</p>
        <ul className="mt-4 grid gap-2 sm:grid-cols-2">
          {Object.values(ELEKTRYKA_NODES).map(node => (
            <li key={node.id} className="rounded-xl border border-white/10 bg-neutral-900 px-4 py-3">
              <p className="m-0 text-sm font-semibold text-neutral-100"><span className="mr-2 font-mono text-xs text-amber-300">{node.id}</span>{node.title}</p>
              <p className="mt-1 text-xs leading-relaxed text-neutral-400">{node.short}</p>
            </li>
          ))}
        </ul>
      </section>

      <div className="mt-10">
        <AccordionSection title="Częste pytania o elektrykę i masy GMT400"><FAQ items={faqItems} /></AccordionSection>
        <AccordionSection title="Źródła przewodnika">
          <ul className="list-disc space-y-1.5 pl-5 text-sm text-neutral-300">
            <li>Przewodnik Rozruch i ładowanie na tej stronie (manual GM 1999 tom 2: kontrola ładowania s. 6-748, test alternatora s. 6-761, słabe masy jako przyczyna awarii ładowania) — granica zakresu: podzespoły tam, obwody tutaj.</li>
            <li>Forum gmt400.com (opinie właścicieli, streszczone własnymi słowami): <a href="https://www.gmt400.com/threads/truck-is-acting-crazy.58709/page-5" target="_blank" rel="noopener noreferrer" className="font-semibold text-amber-300 underline underline-offset-2">„szalejące” auto, taśmy głowica–ściana–rama i nieprzenoszenie mas wiązki</a>.</li>
            <li>Materiały diagnostyczne otwarte w sesji budowy: limity spadku napięcia pod obciążeniem (połączenie ≤0,1 V, droga masy ≤0,2 V, plus rozrusznika ≤0,5 V), pobór spoczynkowy orientacyjnie ≤50 mA po uśpieniu, objawy liczników GMT400 (zimne luty, silniczki wskazówek, przebieg w liczniku) i masa czujnika paliwa przy ramie. Limity warsztatowe to nie specyfikacja GM — wartości rocznika potwierdź w manualu i schemacie.</li>
            <li>Grafiki to własne schematy blueprint SVG bez napisów na rysunku; legenda jest w HTML.</li>
          </ul>
        </AccordionSection>
      </div>
      <JsonLd data={jsonLd} />
    </div>
  );
}
