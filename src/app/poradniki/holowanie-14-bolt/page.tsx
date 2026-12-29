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
  HOLOWANIE_GRAPHICS,
  HOLOWANIE_NODES,
  HOLOWANIE_PARTS,
  HOLOWANIE_START,
  HOLOWANIE_TOOLS,
  HOLOWANIE_VALUES,
} from '../../../lib/holowanie-guide';

export const dynamic = 'force-static';
export const revalidate = false;

import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Holowanie i tylny most 14-bolt GMT400 — masy, hak, swap SF/FF',
  description: 'Holowanie GMT400: masy i GCWR, RPO VR4/Z82/KC4/KNP, hak i elektryka 7/13-pin, hamulec najazdowy, 14-bolt SF 9,5 i FF 10,5, swap z 10-bolt, przepisy PL ogólnie.',
  alternates: { canonical: 'https://www.gmt400.pl/poradniki/holowanie-14-bolt' },
  openGraph: {
    type: 'website', locale: 'pl_PL', siteName: 'GMT400',
    url: 'https://www.gmt400.pl/poradniki/holowanie-14-bolt',
    title: 'Holowanie i tylny most 14-bolt GMT400 — przewodnik krok po kroku',
    description: 'Od mas i kategorii prawa jazdy, przez hak i wiązkę, do swapu 14-bolt SF: ile wolno ciągnąć Tahoe, Suburbanem i pickupem GMT400 w Polsce.',
  },
}, { path: '/poradniki/holowanie-14-bolt', type: 'article' });

const faqItems = [
  { question: 'Ile wolno holować GMT400 w Polsce?', answer: 'Wiąże najniższa z liczb: O.1/O.2 w dowodzie rejestracyjnym, DMC auta i osi (nacisk na hak obciąża tył), GCWR zestawu, tabliczka haka i kategoria prawa jazdy. Amerykańska tabela z instrukcji (np. K1500 Suburban 5.7 z 3.73: 6000 lb wg kopii instrukcji 1999) nie zastępuje wpisu w dowodzie.' },
  { question: 'Co oznaczają RPO VR4, Z82, KC4 i KNP?', answer: 'VR4 to fabryczna platforma haka weight-distributing, Z82 pakiet heavy-duty trailer provisions, KC4 chłodzenie oleju silnika, a KNP heavy-duty chłodzenie skrzyni. KC4 nie chłodzi skrzyni — to dwa różne układy, sprawdzisz je na tabliczce SPID i w dekoderze RPO.' },
  { question: '7-pin czy 13-pin do przyczepy?', answer: '7-pin (ISO 1724) daje podstawowe światła i wystarczy lekkiej przyczepie towarowej. 13-pin (ISO 11446) dokłada światło cofania, stałe zasilanie i zasilanie po zapłonie — potrzebne kempingowi z akumulatorem/lodówką. Adapter przenosi tylko światła.' },
  { question: 'Hamulec najazdowy czy elektryczny?', answer: 'W Polsce przyczepa powyżej 750 kg DMC ma hamulec najazdowy działający mechanicznie przez dyszel. Amerykańskie hamulce elektryczne sterowane kontrolerem (niebieski przewód wiązki USA) to inny system; w Europie liczy się zgodność zestawu z przepisami i sprawność hamulca przyczepy.' },
  { question: 'Czy swap na 14-bolt podnosi limit holowania?', answer: 'Nie w papierach. 14-bolt semi-float 9,5 cala (zwłaszcza 6-śrubowy, zachowujący felgi 1500) daje zapas mechaniczny i większe bębny, ale DMC, GAWR i O.1/O.2 w dowodzie zostają bez zmian. Holuj w granicach dokumentów.' },
  { question: 'Jak rozpoznać 14-bolt SF i FF?', answer: 'Policz śruby pokrywy: 14 śrub i brak kołnierza piasty to semi-float 9,5 cala na C-clipach; 14 śrub i kołnierz piasty przykręcany na końcu półosi to full-float 10,5 cala, zawsze 8 śrub koła. 10 śrub to 10-bolt 8,5/8,625 cala.' },
];

export default function HolowanieGuidePage() {
  const nodeCount = Object.keys(HOLOWANIE_NODES).length;
  const jsonLd = {
    '@context': 'https://schema.org', '@type': 'HowTo', author: { '@type': 'Organization', '@id': 'https://www.gmt400.pl/#organization', name: 'Redakcja GMT400.pl', url: 'https://www.gmt400.pl/o-projekcie' }, publisher: { '@type': 'Organization', '@id': 'https://www.gmt400.pl/#organization', name: 'Redakcja GMT400.pl', url: 'https://www.gmt400.pl/o-projekcie' }, 
    name: 'Holowanie i tylny most 14-bolt GMT400',
    description: metadata.description,
    url: 'https://www.gmt400.pl/poradniki/holowanie-14-bolt',
    step: [
      { '@type': 'HowToStep', name: 'Policz masy', text: 'O.1/O.2 w dowodzie, DMC i GAWR, GCWR, tabliczka haka, kategoria prawa jazdy — wiąże najniższa liczba.' },
      { '@type': 'HowToStep', name: 'Hak i elektryka PL', text: 'Platforma haka do podłużnic (śruby 100 N·m), gniazdo 7- albo 13-pin, osobny stop i dedykowana masa, hamulec najazdowy przyczepy.' },
      { '@type': 'HowToStep', name: 'Przygotuj auto', text: 'Chłodzenie silnika i skrzyni (KC4/KNP), świeży ATF, hamulce i bębny wyregulowane, opony o właściwej nośności i ciśnieniu.' },
      { '@type': 'HowToStep', name: 'Most i nacisk', text: 'Rozpoznaj 10-bolt / 14-bolt SF / FF, przełożenie zgodne z przodem 4x4, nacisk na hak zmierzony wagą.' },
    ],
  };
  return (
    <div className="mx-auto min-h-screen max-w-5xl bg-transparent px-4 py-6 pb-28 text-white sm:px-5 sm:py-10">
      <Breadcrumbs items={[{ label: 'Poradniki', href: '/poradniki' }, { label: 'Holowanie i 14-bolt' }]} />
      <header className="premium-card mt-3 p-4 sm:p-6">
        <p className="text-xs font-semibold uppercase tracking-widest text-silver-400">Przewodnik krok po kroku · drzewko decyzyjne</p>
        <h1 className="mt-1 text-3xl font-bold sm:text-4xl">Holowanie i tylny most 14-bolt GMT400 — masy, hak i swap bez zgadywania</h1>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-neutral-300">Ile wolno ciągnąć Twoim Tahoe, Suburbanem albo pickupem, jak podłączyć europejską przyczepę do amerykańskiej wiązki, co przygotować w chłodzeniu, skrzyni i hamulcach oraz czy warto wymienić 10-bolt na 14-bolt semi-float 9,5 cala albo full-float 10,5 cala? Idź od pytania: masy i przepisy, hak i elektryka, przygotowanie auta, rozpoznanie i swap mostu.</p>
        <div className="mt-3">
          <EntryBadges label="Zakres przewodnika holowania i 14-bolt" badges={[
            { label: `Węzły drzewka: ${nodeCount}`, tone: 'accent' },
            { label: 'VR4 · Z82 · KC4 · KNP', tone: 'accent' },
            { label: '14-bolt SF 9,5" · FF 10,5"' },
            { label: '7/13-pin · hamulec najazdowy' },
          ]} />
        </div>
        <ul className="mt-4 flex flex-wrap gap-2 text-xs">
          {[
            ['/poradniki/tylny-most', 'Przewodnik: tylny most i G80'],
            ['/poradniki/skrzynia-4l60e', 'Przewodnik: skrzynia 4L60-E'],
            ['/poradniki/hamulce-abs', 'Przewodnik: hamulce i ABS'],
            ['/poradniki/chlodzenie', 'Przewodnik: chłodzenie'],
            ['/poradniki/felgi-opony', 'Przewodnik: felgi i opony'],
            ['/poradniki/zakup-w-polsce', 'Przewodnik: zakup w Polsce'],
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
        <GuideTree nodes={HOLOWANIE_NODES} startId={HOLOWANIE_START} parts={HOLOWANIE_PARTS} tools={HOLOWANIE_TOOLS} graphics={HOLOWANIE_GRAPHICS} />
      </div>

      <section aria-labelledby="grafiki-holowanie" className="mt-10">
        <h2 id="grafiki-holowanie" className="text-2xl font-semibold">Zestaw, hak i mosty na rysunkach technicznych</h2>
        <p className="mt-1 max-w-prose text-sm text-neutral-300">Cztery plansze blueprint bez napisów na rysunku: zestaw z masami i naciskiem na hak, platforma haka z wiązką, rozpoznanie mostów po pokrywie oraz swap 14-bolt SF. Legenda w HTML pod każdą grafiką.</p>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {Object.values(HOLOWANIE_GRAPHICS).map(graphic => (<GuideGraphic key={graphic.id} graphic={graphic} />))}
        </div>
      </section>

      <section aria-labelledby="wartosci-holowanie" className="mt-10">
        <h2 id="wartosci-holowanie" className="text-2xl font-semibold">Wartości i procedury ze źródłami</h2>
        <div className="mt-4 overflow-x-auto rounded-2xl border border-white/10 bg-neutral-900">
          <table className="w-full min-w-[460px] text-left text-sm">
            <thead><tr className="border-b border-white/10 bg-white/5 text-xs uppercase tracking-wide text-neutral-400">
              <th scope="col" className="px-4 py-2.5">Parametr</th><th scope="col" className="px-4 py-2.5">Wartość</th><th scope="col" className="px-4 py-2.5">Źródło</th>
            </tr></thead>
            <tbody>
              {HOLOWANIE_VALUES.map(v => (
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

      <section aria-labelledby="czesci-holowanie" className="mt-10">
        <h2 id="czesci-holowanie" className="text-2xl font-semibold">Części i narzędzia — numery klikalne</h2>
        <p className="mt-1 max-w-prose text-sm text-neutral-300">Kliknij nazwę części, aby otworzyć wyszukiwanie na Amazonie. Linki do Amazon.de (tag afiliacyjny tylko po ustawieniu go dla rynku DE) — gdy tag jest aktywny, nie płacisz więcej. Konkretnych produktów (ASIN) i cen nie pokazujemy, bo nie zweryfikowaliśmy ich w tej sesji; dobór potwierdź po nadwoziu, roczniku, RPO i VIN.</p>
        <div className="mt-4 rounded-2xl border border-amber-500/30 bg-gradient-to-br from-neutral-900 to-neutral-950 px-4 py-3">
          <ul className="space-y-2.5" data-testid="holowanie-parts-all">
            {HOLOWANIE_PARTS.map(part => (
              <li key={part.id} className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-neutral-300">
                <a href={partHref(part)} target="_blank" rel={amazonRel('de')} className="inline-flex min-h-11 items-center gap-1 rounded-lg border border-amber-500/40 bg-amber-600/10 px-3 py-1.5 text-xs font-semibold text-amber-300 transition hover:border-amber-400 hover:bg-amber-600/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400">{part.number} <span className="font-normal opacity-70">{amazonLinkLabel(part)}</span> <span aria-hidden="true" className="opacity-60">↗</span></a>
                <span>{part.name} — {part.fitment}{part.note ? <span className="block text-xs text-neutral-400">{part.note}</span> : null}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="mt-4">
          <h3 className="text-lg font-semibold">Narzędzia</h3>
          <ul className="mt-2 flex flex-wrap gap-2" data-testid="holowanie-tools-all">
            {HOLOWANIE_TOOLS.map(tool => (
              <li key={tool.name}>
                <a href={toolHref(tool)} target="_blank" rel={amazonRel('de')} title={tool.note} className="inline-flex min-h-11 items-center gap-1 rounded-lg border border-amber-500/40 bg-amber-600/10 px-3 py-1.5 text-xs font-semibold text-amber-300 transition hover:border-amber-400 hover:bg-amber-600/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400">{tool.name} <span className="font-normal opacity-70">{amazonLinkLabel({ search: tool.search })}</span> <span aria-hidden="true" className="opacity-60">↗</span></a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="mapa-drzewka-holowanie" className="mt-10">
        <h2 id="mapa-drzewka-holowanie" className="text-2xl font-semibold">Mapa drzewka</h2>
        <p className="mt-1 max-w-prose text-sm text-neutral-300">{nodeCount} węzłów: masy i przepisy, hak i elektryka, przygotowanie auta, rozpoznanie i swap 14-bolt, problemy w drodze oraz plany dla lekkiej i ciężkiej przyczepy.</p>
        <ul className="mt-4 grid gap-2 sm:grid-cols-2">
          {Object.values(HOLOWANIE_NODES).map(node => (
            <li key={node.id} className="rounded-xl border border-white/10 bg-neutral-900 px-4 py-3">
              <p className="m-0 text-sm font-semibold text-neutral-100"><span className="mr-2 font-mono text-xs text-amber-300">{node.id}</span>{node.title}</p>
              <p className="mt-1 text-xs leading-relaxed text-neutral-400">{node.short}</p>
            </li>
          ))}
        </ul>
      </section>

      <div className="mt-10">
        <AccordionSection title="Częste pytania o holowanie i 14-bolt GMT400"><FAQ items={faqItems} /></AccordionSection>
        <AccordionSection title="Źródła przewodnika">
          <ul className="list-disc space-y-1.5 pl-5 text-sm text-neutral-300">
            <li>GM 1999 C/K Service Manual tom 1 (otwarte w sesji 25.12.2026): etykieta certyfikacji i GCWR s. 0-1, lista RPO (VR4, Z82, KC4, KNP, przełożenia, hamulce JB/JD), opis mostów s. 4-163/4-164, specyfikacja hamulców s. 5-5. Opis własnymi słowami, bez kopiowania tablic.</li>
            <li>GM 1999 C/K Service Manual tom 4: wiązka przyczepy s. 8-455/8-456 (8 przewodów, bez gniazda), wymiana haka s. 8-1446/8-1447 (śruby do ramy 100 N·m).</li>
            <li>Kopia instrukcji obsługi Suburban/Tahoe 1999 otwarta w sesji (limity wg silnika i przełożenia, nacisk 10%/12%, chłodnica oleju powyżej 2000 lb) — kopia osoby trzeciej, oznaczona NIEPEWNOŚCIĄ; potwierdź we własnej instrukcji i dowodzie rejestracyjnym.</li>
            <li>Forum gmt400.com (własnymi słowami): <a href="https://www.gmt400.com/threads/k1500-rear-axle-swap-6-lug-10-bolt-to-6-lug-14-bolt-sf.34127/" target="_blank" rel="noopener noreferrer" className="font-semibold text-amber-300 underline underline-offset-2">swap 6-śrubowego 14-bolt SF do K1500 — dawca, uszczelniacze, cylinderki, linki postojowego</a>.</li>
            <li>Przepisy PL i gniazda 7/13-pin: źródła otwarte w sesji 25.12.2026 o kategoriach B/kod 96/B+E, DMC zespołu, prędkościach z przyczepą oraz ISO 1724/ISO 11446 — informacje ogólne, nie porada prawna. Grafiki to własne schematy blueprint SVG bez napisów; legenda jest w HTML.</li>
          </ul>
        </AccordionSection>
      </div>
      <JsonLd data={jsonLd} />
    </div>
  );
}
