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
  MPFI_GRAPHICS,
  MPFI_NODES,
  MPFI_PARTS,
  MPFI_START,
  MPFI_TOOLS,
  MPFI_VALUES,
} from '../../../lib/mpfi-guide';

export const dynamic = 'force-static';
export const revalidate = false;

import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Konwersja CSFI→MPFI Vortec — przewodnik krok po kroku',
  description:
    'Konwersja CSFI→MPFI Vortec 4.3/5.0/5.7 (1996–2000): poppety, kody P0300/P0171/P0174, ciśnienie 60–66 psi, TSB 00-06-04-003B, ACDelco 217-3029/217-3028.',
  alternates: { canonical: 'https://www.gmt400.pl/poradniki/konwersja-mpfi' },
  openGraph: {
    type: 'website',
    locale: 'pl_PL',
    siteName: 'GMT400',
    url: 'https://www.gmt400.pl/poradniki/konwersja-mpfi',
    title: 'Konwersja CSFI→MPFI Vortec — przewodnik krok po kroku',
    description: 'Czy konwersja jest potrzebna, który zestaw wybrać i jak go zamontować: pomiary, TSB, momenty 5→10 N·m, rozruch i skan po montażu.',
  },
}, { path: '/poradniki/konwersja-mpfi', type: 'article' });

const faqItems = [
  {
    question: 'Czy konwersja CSFI→MPFI daje więcej mocy albo niższe spalanie?',
    answer:
      'Sama z siebie nie. Sprawny CSFI i sprawny MPFI jeżdżą tak samo; poprawa po wymianie zwykle oznacza, że stary pająk był już niesprawny. Konwersja usuwa zaworki poppet, które zacinają się od osadów — to naprawa niezawodności, nie tuning.',
  },
  {
    question: 'Który zestaw do V8, a który do V6?',
    answer:
      'V8 5.0/5.7: ACDelco 217-3029 (GM 93441235 / 89060440), zamiennik Standard FJ504. V6 4.3: ACDelco 217-3028 (GM 12568332 / 89060439), zamienniki Standard FJ503 i Delphi FJ10565. Uwaga: FJ504 to numer Standard Motor Products, nie Delphi.',
  },
  {
    question: 'Czy można wymienić jeden wtrysk CSFI na MPFI?',
    answer:
      'Nie. Konwersja wg biuletynu GM TSB 00-06-04-003B wymienia cały korpus z rurkami na zestaw z elektronicznymi wtryskiwaczami. Pojedynczych wtrysków MPFI nie wolno mieszać z korpusem CSFI. Biuletyn każe też najpierw wyczyścić poppety warsztatowo, a konwersję robić przy nawrocie usterki.',
  },
  {
    question: 'Jakim momentem dokręca się górny kolektor?',
    answer:
      'Szpilki górnego kolektora V8: pierwszy przebieg 5 N·m, drugi 10 N·m (manual GM 1999 tom 2, s. 6-21 i 6-176). Dla 4.3 manual 1997 podaje 44, potem 88 lb-in, czyli ok. 5 i 10 N·m. Nakrętki płyty przewodów paliwa 3 N·m, śruba przewodów 6 N·m.',
  },
];

export default function MpfiGuidePage() {
  const nodeCount = Object.keys(MPFI_NODES).length;
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'HowTo', author: { '@type': 'Organization', '@id': 'https://www.gmt400.pl/#organization', name: 'Redakcja GMT400.pl', url: 'https://www.gmt400.pl/o-projekcie' }, publisher: { '@type': 'Organization', '@id': 'https://www.gmt400.pl/#organization', name: 'Redakcja GMT400.pl', url: 'https://www.gmt400.pl/o-projekcie' }, 
    name: 'Konwersja CSFI na MPFI Vortec',
    description: metadata.description,
    url: 'https://www.gmt400.pl/poradniki/konwersja-mpfi',
    step: [
      { '@type': 'HowToStep', name: 'Sprawdź, czy konwersja jest potrzebna', text: 'Objawy poppetów, kody P0300/P0171/P0174, ciśnienie paliwa i test bilansu.' },
      { '@type': 'HowToStep', name: 'Wybierz zestaw i zdemontuj górny kolektor', text: 'V8: ACDelco 217-3029, V6: 217-3028. Uszczelki, wspornik i o-ringi nowe.' },
      { '@type': 'HowToStep', name: 'Zamontuj i zweryfikuj', text: 'Szpilki górnego kolektora 5, potem 10 N·m. Kontrola szczelności, ciśnienie 60–66 psi, skan korekt i misfire.' },
    ],
  };

  return (
    <div className="mx-auto min-h-screen max-w-5xl bg-transparent px-4 py-6 pb-28 text-white sm:px-5 sm:py-10">
      <Breadcrumbs items={[{ label: 'Przewodniki', href: '/poradniki' }, { label: 'Konwersja CSFI→MPFI' }]} />

      <header className="premium-card mt-3 p-4 sm:p-6">
        <p className="text-xs font-semibold uppercase tracking-widest text-silver-400">Przewodnik krok po kroku · drzewko decyzyjne</p>
        <h1 className="mt-1 text-3xl font-bold sm:text-4xl">Konwersja CSFI→MPFI — czy potrzebna i jak zamontować</h1>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-neutral-300">
          Wypadanie zapłonów, trudny rozruch i kody P0300 albo P0171/P0174 mogą oznaczać zacinające się
          zaworki poppet. Drzewko najpierw sprawdza pomiarami, czy konwersja jest potrzebna, potem prowadzi
          przez wybór zestawu, demontaż górnego kolektora, momenty i pierwszy rozruch. Zakres: Vortec
          4.3 L35, 5.0 L30 i 5.7 L31 z CSFI 1996–2000 (nie TBI 1988–1995 i nie 7.4 L29).
        </p>
        <div className="mt-3">
          <EntryBadges
            label="Zakres przewodnika Konwersja CSFI MPFI"
            badges={[
              { label: `Węzły drzewka: ${nodeCount}`, tone: 'accent' },
              { label: 'Silniki: L35 / L30 / L31', tone: 'accent' },
              { label: 'Lata: 1996–2000' },
              { label: 'Źródła: manuale GM 1999/1997, TSB 00-06-04-003B, forum gmt400.com' },
            ]}
          />
        </div>
        <ul className="mt-4 flex flex-wrap gap-2 text-xs">
          {[
            ['/silniki/5-7-vortec-l31', 'Karta silnika L31'],
            ['/silniki/4-3-vortec-l35', 'Karta silnika L35'],
            ['/kody-obd/p0171', 'Kod P0171'],
            ['/kody-obd/p0174', 'Kod P0174'],
            ['/kody-obd/p0300', 'Kod P0300'],
            ['/poradniki/paliwo-csfi', 'Przewodnik: paliwo CSFI'],
            ['/poradniki/zaplon', 'Przewodnik: zapłon'],
            ['/poradniki/uszczelki-kolektora', 'Przewodnik: uszczelki kolektora'],
            ['/diagnoza', 'Diagnoza objawów'],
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
        <GuideTree nodes={MPFI_NODES} startId={MPFI_START} parts={MPFI_PARTS} tools={MPFI_TOOLS} graphics={MPFI_GRAPHICS} />
      </div>

      <section aria-labelledby="grafiki-mpfi" className="mt-10">
        <h2 id="grafiki-mpfi" className="text-2xl font-semibold">Konwersja CSFI→MPFI na rysunkach technicznych</h2>
        <p className="mt-1 max-w-prose text-sm text-neutral-300">
          Cztery plansze blueprint: poppet CSFI kontra wtryskiwacz MPFI, pająk w kolektorze, etapy demontażu
          górnego kolektora oraz test ciśnienia po montażu. To schematy poglądowe, nie zdjęcia — legenda pod każdą grafiką.
        </p>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {Object.values(MPFI_GRAPHICS).map(graphic => (
            <GuideGraphic key={graphic.id} graphic={graphic} />
          ))}
        </div>
      </section>

      <section aria-labelledby="wartosci-mpfi" className="mt-10">
        <h2 id="wartosci-mpfi" className="text-2xl font-semibold">Wartości zweryfikowane w manualu GM i biuletynie</h2>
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
              {MPFI_VALUES.map(v => (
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
          Pełne tabele momentów i pojemności: <Link href="/momenty-dokrecania" className="font-semibold text-amber-300 underline underline-offset-2">momenty dokręcania</Link>,{' '}
          <Link href="/pojemnosci" className="font-semibold text-amber-300 underline underline-offset-2">pojemności i płyny</Link>.
        </p>
      </section>

      <section aria-labelledby="czesci-mpfi" className="mt-10">
        <h2 id="czesci-mpfi" className="text-2xl font-semibold">Części i narzędzia — numery klikalne</h2>
        <p className="mt-1 max-w-prose text-sm text-neutral-300">
          Kliknij numer części, aby otworzyć produkt albo wyszukiwanie na Amazonie. Linki do Amazon.de (tag afiliacyjny tylko po ustawieniu go dla rynku DE) — gdy tag jest aktywny, nie płacisz więcej. Cen nie pokazujemy, bo nie udało się ich zweryfikować na Amazon.de.
          Zestaw dobieraj po silniku: V8 217-3029, V6 217-3028; sprawdź, czy zawiera wspornik i uszczelki.
        </p>
        <div className="mt-4 rounded-2xl border border-amber-500/30 bg-gradient-to-br from-neutral-900 to-neutral-950 px-4 py-3">
          <ul className="space-y-2.5" data-testid="mpfi-parts-all">
            {MPFI_PARTS.map(part => (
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
          <ul className="mt-2 flex flex-wrap gap-2" data-testid="mpfi-tools-all">
            {MPFI_TOOLS.map(tool => (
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

      <section aria-labelledby="mapa-drzewka-mpfi" className="mt-10">
        <h2 id="mapa-drzewka-mpfi" className="text-2xl font-semibold">Mapa drzewka</h2>
        <p className="mt-1 max-w-prose text-sm text-neutral-300">
          {nodeCount} węzłów: czy konwersja potrzebna, wybór zestawu, demontaż i montaż, pierwszy rozruch,
          skan po montażu oraz gałęzie problemów. Ten sam wzorzec co przewodnik Paliwo CSFI.
        </p>
        <ul className="mt-4 grid gap-2 sm:grid-cols-2">
          {Object.values(MPFI_NODES).map(node => (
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
        <AccordionSection title="Częste pytania o konwersję CSFI→MPFI">
          <FAQ items={faqItems} />
        </AccordionSection>
        <AccordionSection title="Źródła przewodnika">
          <ul className="list-disc space-y-1.5 pl-5 text-sm text-neutral-300">
            <li>Manual serwisowy GM 1999 C/K Truck, tom 2 (GMT/99-CK-2) — momenty s. 6-21, rozbiórka i montaż kolektora s. 6-170–6-177, diagnostyka paliwa s. 6-941–6-947, kody P0171–P0175 s. 6-1123–6-1140, test bilansu s. 6-1360–6-1363, wymiana wtrysku s. 6-1491, opis CSFI s. 6-1546–6-1555.</li>
            <li>Manual serwisowy GM 1997 Light Duty C/K Truck, tom 1, sekcja 6A (4.3L VIN W) — specyfikacje momentów i demontaż/montaż górnego kolektora 4.3.</li>
            <li>Biuletyn GM TSB 00-06-04-003B z 30.01.2003 (kopia tekstu) — osady na poppetach, czyszczenie warsztatowe i konwersja CSFI→MFI z listą części, streszczony własnymi słowami.</li>
            <li>Forum gmt400.com (opinie użytkowników, streszczone własnymi słowami): <a href="https://www.gmt400.com/threads/mpfi-spider-injector-swap-upgrade-info-and-questions-thread.38867/" target="_blank" rel="noopener noreferrer" className="font-semibold text-amber-300 underline underline-offset-2">MPFI spider injector swap/upgrade info and questions thread</a> oraz <a href="https://www.gmt400.com/threads/sci-mpi.49744/" target="_blank" rel="noopener noreferrer" className="font-semibold text-amber-300 underline underline-offset-2">SCI/MPI</a>.</li>
            <li>Numery zamienników (Standard FJ504/FJ503, Delphi FJ10565, Fel-Pro MS90131/MS90269) i ASIN pochodzą z katalogów części zweryfikowanych w indeksie wyszukiwarki, nie z manuala GM. FJ504 to numer Standard Motor Products, nie Delphi.</li>
          </ul>
        </AccordionSection>
      </div>

      <JsonLd data={jsonLd} />
    </div>
  );
}
