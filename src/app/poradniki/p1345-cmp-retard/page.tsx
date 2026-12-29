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
  P1345_GRAPHICS,
  P1345_NODES,
  P1345_PARTS,
  P1345_START,
  P1345_TOOLS,
  P1345_VALUES,
} from '../../../lib/p1345-guide';

export const dynamic = 'force-static';
export const revalidate = false;

import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'P1345 GMT400 — CMP retard, rozdzielacz, korelacja CKP/CMP',
  description: 'Kod P1345 w Vortec 5.0/5.7 1996–2000: Camshaft Retard Offset (0° ± 2° przy 1000 obr/min): pomiar, regulacja, rozdzielacz, TDC cylindra 1, CMP/CKP.',
  alternates: { canonical: 'https://www.gmt400.pl/poradniki/p1345-cmp-retard' },
  openGraph: {
    type: 'website',
    locale: 'pl_PL',
    siteName: 'GMT400',
    url: 'https://www.gmt400.pl/poradniki/p1345-cmp-retard',
    title: 'P1345 / CMP retard GMT400 — przewodnik krok po kroku',
    description: 'Rozdzielacz nie ustawia zapłonu w Vortec. Ustawia fazę palca i sygnał CMP — mierz skanerem, cel 0°.',
  },
}, { path: '/poradniki/p1345-cmp-retard', type: 'article' });

const faqItems = [
  {
    question: 'Co oznacza kod P1345 w GMT400?',
    answer: 'Korelację czujników CKP (wał) i CMP (wałek, w rozdzielaczu): impuls CMP nie trafia w oczekiwane okno względem CKP. Najczęściej rozdzielacz jest źle ustawiony albo włożony o ząb źle; manual wymienia też luźny czujnik CMP, luźny palec, luzy łańcucha i luźną śrubę klamry.',
  },
  {
    question: 'Jaka jest prawidłowa wartość CMP retard?',
    answer: 'Cel 0°, dopuszczalnie −2° do +2°, mierząc na rozgrzanym silniku przy 1000 obr/min skanerem z parametrem Camshaft Retard Offset. Poniżej 1000 obr/min odczyt jest niedokładny (manual GM 1999 tom 2, s. 6-1304 i 6-1427).',
  },
  {
    question: 'Czy obracanie rozdzielacza zmienia kąt zapłonu?',
    answer: 'Nie. W Vortec 1996–2000 kąt zapłonu liczy PCM z czujnika CKP. Obracanie rozdzielacza zmienia fazę palca względem kopułki (ryzyko crossfire) i przesunięcie sygnału CMP — dlatego reguluje się je skanerem, a nie lampą stroboskopową.',
  },
  {
    question: 'Nie da się ustawić 0° retard. Co teraz?',
    answer: 'Najpewniej rozdzielacz jest włożony o jeden ząb źle: silnik pracuje, ale zera nie uzyskasz (manual 1999). Wyjmij rozdzielacz i włóż go procedurą TDC cylindra 1 w suwie sprężania, z palcem przy odlewanym wskaźniku „8”, a potem wyreguluj retard.',
  },
];

export default function P1345GuidePage() {
  const nodeCount = Object.keys(P1345_NODES).length;
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'HowTo', author: { '@type': 'Organization', '@id': 'https://www.gmt400.pl/#organization', name: 'Redakcja GMT400.pl', url: 'https://www.gmt400.pl/o-projekcie' }, publisher: { '@type': 'Organization', '@id': 'https://www.gmt400.pl/#organization', name: 'Redakcja GMT400.pl', url: 'https://www.gmt400.pl/o-projekcie' }, 
    name: 'P1345 / CMP retard w GMT400',
    description: metadata.description,
    url: 'https://www.gmt400.pl/poradniki/p1345-cmp-retard',
    step: [
      { '@type': 'HowToStep', name: 'Pomiar retard', text: 'Rozgrzany silnik, 1000 obr/min, odczyt Camshaft Retard Offset na skanerze; prawidłowo −2° do +2°, cel 0°.' },
      { '@type': 'HowToStep', name: 'Regulacja', text: 'Odczyt ujemny koryguj obrotem rozdzielacza w lewo, dodatni w prawo; dokręć klamrę 25 N·m i sprawdź ponownie.' },
      { '@type': 'HowToStep', name: 'Montaż o ząb źle', text: 'Gdy zera nie da się uzyskać, wyjmij rozdzielacz i włóż procedurą TDC cylindra 1 w suwie sprężania.' },
    ],
  };

  return (
    <div className="mx-auto min-h-screen max-w-5xl bg-transparent px-4 py-6 pb-28 text-white sm:px-5 sm:py-10">
      <Breadcrumbs items={[{ label: 'Poradniki', href: '/poradniki' }, { label: 'P1345 / CMP retard' }]} />

      <header className="premium-card mt-3 p-4 sm:p-6">
        <p className="text-xs font-semibold uppercase tracking-widest text-silver-400">Przewodnik krok po kroku · drzewko decyzyjne</p>
        <h1 className="mt-1 text-3xl font-bold sm:text-4xl">P1345 GMT400 — CMP retard i rozdzielacz bez zgadywania</h1>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-neutral-300">Kod korelacji CKP/CMP w Vortec 5.0/5.7 1996–2000: pomiar i regulacja Camshaft Retard Offset skanerem (cel 0°, zakres −2°…+2° przy 1000 obr/min), montaż rozdzielacza na znaki i procedurą TDC, koło zębate o 180°, czujniki CMP/CKP oraz luzy łańcucha. Wybierz kafelek od swojego objawu.</p>
        <div className="mt-3">
          <EntryBadges
            label="Zakres przewodnika P1345"
            badges={[
              { label: `Węzły drzewka: ${nodeCount}`, tone: 'accent' },
              { label: 'Vortec 5.0/5.7 · 1996–2000', tone: 'accent' },
              { label: 'Cel: 0° ± 2° przy 1000 obr/min' },
              { label: 'Manual GM 1999 tom 2' },
            ]}
          />
        </div>
        <ul className="mt-4 flex flex-wrap gap-2 text-xs">
          {[
            ['/kody-obd/p1345', 'Karta kodu P1345'],
            ['/poradniki/zaplon', 'Przewodnik: zapłon'],
            ['/silniki/5-7-vortec-l31', 'Silnik L31 5.7 Vortec'],
            ['/silniki/5-0-vortec-l30', 'Silnik L30 5.0 Vortec'],
            ['/poradniki/uszczelki-kolektora', 'Przewodnik: uszczelki kolektora'],
            ['/poradniki/gdzie-kupic', 'Gdzie kupić części'],
            ['/poradniki/zamiennosc', 'Przewodnik: zamienność'],
            ['/momenty-dokrecania', 'Momenty dokręcania'],
            ['/kody-obd', 'Kody błędów'],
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
        <GuideTree nodes={P1345_NODES} startId={P1345_START} parts={P1345_PARTS} tools={P1345_TOOLS} graphics={P1345_GRAPHICS} />
      </div>

      <section aria-labelledby="grafiki-p1345" className="mt-10">
        <h2 id="grafiki-p1345" className="text-2xl font-semibold">P1345 i rozdzielacz na rysunkach technicznych</h2>
        <p className="mt-1 max-w-prose text-sm text-neutral-300">Cztery plansze blueprint bez napisów na rysunku: korelacja CKP/CMP, przekrój rozdzielacza, regulacja retard skanerem oraz znaki TDC cylindra 1. Legenda w HTML pod każdą grafiką.</p>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {Object.values(P1345_GRAPHICS).map(graphic => (
            <GuideGraphic key={graphic.id} graphic={graphic} />
          ))}
        </div>
      </section>

      <section aria-labelledby="wartosci-p1345" className="mt-10">
        <h2 id="wartosci-p1345" className="text-2xl font-semibold">Wartości i procedury ze źródłami</h2>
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
              {P1345_VALUES.map(v => (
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

      <section aria-labelledby="czesci-p1345" className="mt-10">
        <h2 id="czesci-p1345" className="text-2xl font-semibold">Części i narzędzia — numery klikalne</h2>
        <p className="mt-1 max-w-prose text-sm text-neutral-300">Kliknij numer części, aby otworzyć wyszukiwanie na Amazonie. Linki do Amazon.de (tag afiliacyjny tylko po ustawieniu go dla rynku DE) — gdy tag jest aktywny, nie płacisz więcej. Konkretnych produktów (ASIN) i cen nie pokazujemy, bo nie zweryfikowaliśmy ich w tej sesji; dobór potwierdź po VIN/RPO, roczniku i silniku.</p>
        <div className="mt-4 rounded-2xl border border-amber-500/30 bg-gradient-to-br from-neutral-900 to-neutral-950 px-4 py-3">
          <ul className="space-y-2.5" data-testid="p1345-parts-all">
            {P1345_PARTS.map(part => (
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
          <ul className="mt-2 flex flex-wrap gap-2" data-testid="p1345-tools-all">
            {P1345_TOOLS.map(tool => (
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

      <section aria-labelledby="mapa-drzewka-p1345" className="mt-10">
        <h2 id="mapa-drzewka-p1345" className="text-2xl font-semibold">Mapa drzewka</h2>
        <p className="mt-1 max-w-prose text-sm text-neutral-300">{nodeCount} węzłów: znaczenie kodu i zakres silników, pomiar i regulacja retard, montaż rozdzielacza dwiema procedurami manuala, koło zębate i palec, czujniki CMP/CKP, luzy mechaniczne, mity oraz plany rozwiązań.</p>
        <ul className="mt-4 grid gap-2 sm:grid-cols-2">
          {Object.values(P1345_NODES).map(node => (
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
        <AccordionSection title="Częste pytania o P1345 i CMP retard">
          <FAQ items={faqItems} />
        </AccordionSection>
        <AccordionSection title="Źródła przewodnika">
          <ul className="list-disc space-y-1.5 pl-5 text-sm text-neutral-300">
            <li>Manual serwisowy GM 1999 C/K Truck tom 2, otwarty w sesji budowy i opisany własnymi słowami: DTC P1345 s. 6-1303–6-1305, regulacja Camshaft Retard Offset s. 6-1427–6-1428, składanie i montaż rozdzielacza s. 6-787–6-798. Nie kopiujemy tabel ani rysunków GM.</li>
            <li>Forum gmt400.com (opinie właścicieli, streszczone własnymi słowami): <a href="https://www.gmt400.com/threads/5-7-vortec-coolant-issues.77965/" target="_blank" rel="noopener noreferrer" className="font-semibold text-amber-300 underline underline-offset-2">5.7 Vortec po pracach przy głowicach — pytanie o procedurę Camshaft Retard Offset i P1345</a>.</li>
            <li>Numery części (CMP GM 10485432, CKP GM 12596851, kopułka D329A, palec D465, przewody 9718Q) zgodne z przewodnikiem Zapłon na tej stronie — pochodzą z katalogów części, nie z manuala; potwierdź po VIN i roczniku.</li>
            <li>NIEPEWNOŚCI oznaczone wprost w treści: sprzeczny druk momentu klamry na s. 6-1428, liczbowy próg zapisu kodu ze źródeł wtórnych, procedury 4.3 V6 i 7.4 oraz numer OE kompletnego rozdzielacza — tych nie zweryfikowaliśmy w manualu w tej sesji.</li>
            <li>Grafiki to własne schematy blueprint SVG bez napisów na rysunku; legenda jest w HTML.</li>
          </ul>
        </AccordionSection>
      </div>

      <JsonLd data={jsonLd} />
    </div>
  );
}
