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
  PALIWO_GRAPHICS,
  PALIWO_NODES,
  PALIWO_PARTS,
  PALIWO_START,
  PALIWO_TOOLS,
  PALIWO_VALUES,
} from '../../../lib/paliwo-guide';

export const dynamic = 'force-static';
export const revalidate = false;

import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Paliwo CSFI Vortec — przewodnik krok po kroku',
  description:
    'Układ paliwowy CSFI Vortec 4.3/5.0/5.7 (1996–2000): trudny rozruch, misfire, gaśnięcie, kody P0171/P0174/P0300, ciśnienie 60–66 psi, pompa, regulator, poppety.',
  alternates: { canonical: 'https://www.gmt400.pl/poradniki/paliwo-csfi' },
  openGraph: {
    type: 'website',
    locale: 'pl_PL',
    siteName: 'GMT400',
    url: 'https://www.gmt400.pl/poradniki/paliwo-csfi',
    title: 'Paliwo CSFI Vortec — przewodnik krok po kroku',
    description: 'Od objawu do rozwiązania: ciśnienie 60–66 psi, pompa, regulator, filtr, przekaźnik, poppety i konwersja MFI.',
  },
}, { path: '/poradniki/paliwo-csfi', type: 'article' });

const faqItems = [
  {
    question: 'Jakie ciśnienie paliwa ma CSFI Vortec?',
    answer:
      'Przy pracującej pompie i wyłączonym silniku 60–66 psi (415–455 kPa). Po zatrzymaniu pompy ciśnienie ma trzymać się w zakresie 55–60 psi i nie spadać dalej; na rozgrzanym biegu jałowym norma to również 55–60 psi. Zaworek poppet otwiera się przy ok. 40 psi, więc nawet niewielki spadek poniżej normy daje objawy.',
  },
  {
    question: 'Długo kręci po postoju, potem pracuje normalnie — co to?',
    answer:
      'Najczęściej ciśnienie ucieka po wyłączeniu silnika: zawór zwrotny pompy w zbiorniku, regulator albo cieknący wtrysk/poppet. Pomaga test dobijania: kilka cykli zapłonu po 2 sekundy przed rozruchem. Rozstrzyga manometr i izolacja spadku ciśnienia zaworami odcinającymi.',
  },
  {
    question: 'Czy można wymienić jeden wtrysk CSFI na MFI?',
    answer:
      'Nie. Konwersja CSFI→MFI wg biuletynu GM TSB 00-06-04-003B wymienia cały korpus z rurkami na zestaw z elektronicznymi wtryskiwaczami (V8: ACDelco 217-3029, V6: 217-3028). Pojedynczych wtrysków MFI nie wolno mieszać z korpusem CSFI.',
  },
  {
    question: 'P0171 i P0174 razem — od czego zacząć?',
    answer:
      'Od przyczyn wspólnych dla obu banków: ciśnienia paliwa, filtra, nieszczelności dolotu i podciśnienia oraz odczytu MAF. Korekta długoterminowa powyżej +20% na biegu jałowym potwierdza ubogą mieszankę. Drzewko powyżej prowadzi przez te pomiary.',
  },
];

export default function PaliwoGuidePage() {
  const nodeCount = Object.keys(PALIWO_NODES).length;
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'HowTo', author: { '@type': 'Organization', '@id': 'https://www.gmt400.pl/#organization', name: 'Redakcja GMT400.pl', url: 'https://www.gmt400.pl/o-projekcie' }, publisher: { '@type': 'Organization', '@id': 'https://www.gmt400.pl/#organization', name: 'Redakcja GMT400.pl', url: 'https://www.gmt400.pl/o-projekcie' }, 
    name: 'Diagnostyka układu paliwowego CSFI Vortec',
    description: metadata.description,
    url: 'https://www.gmt400.pl/poradniki/paliwo-csfi',
    step: [
      { '@type': 'HowToStep', name: 'Wybierz objaw', text: 'Trudny rozruch, wypadanie zapłonów, gaśnięcie albo kod błędu.' },
      { '@type': 'HowToStep', name: 'Zmierz ciśnienie paliwa', text: '60–66 psi przy pracującej pompie, trzymanie 55–60 psi po jej zatrzymaniu.' },
      { '@type': 'HowToStep', name: 'Napraw wskazany element', text: 'Filtr, przekaźnik, pompa, regulator, przewód albo konwersja CSFI na MFI.' },
    ],
  };

  return (
    <div className="mx-auto min-h-screen max-w-5xl bg-transparent px-4 py-6 pb-28 text-white sm:px-5 sm:py-10">
      <Breadcrumbs items={[{ label: 'Przewodniki', href: '/poradniki' }, { label: 'Paliwo CSFI Vortec' }]} />

      <header className="premium-card mt-3 p-4 sm:p-6">
        <p className="text-xs font-semibold uppercase tracking-widest text-silver-400">Przewodnik krok po kroku · drzewko decyzyjne</p>
        <h1 className="mt-1 text-3xl font-bold sm:text-4xl">Paliwo CSFI Vortec — od objawu do rozwiązania</h1>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-neutral-300">
          Trudno odpala, szarpie, gaśnie albo świeci Check Engine z kodami P0171/P0174 lub P0300? Wybierz
          kafelek objawu i idź pomiarem ciśnienia paliwa do rozwiązania. Każdy krok ma wartości z manuala GM,
          numery części i linki do kart kodów, silników i DIY. Zakres: Vortec 4.3 L35, 5.0 L30 i 5.7 L31
          z CSFI 1996–2000 (nie TBI 1988–1995 i nie 7.4 L29).
        </p>
        <div className="mt-3">
          <EntryBadges
            label="Zakres przewodnika Paliwo CSFI"
            badges={[
              { label: `Węzły drzewka: ${nodeCount}`, tone: 'accent' },
              { label: 'Silniki: L35 / L30 / L31', tone: 'accent' },
              { label: 'Lata: 1996–2000' },
              { label: 'Źródła: manual GM 1999 tom 2, TSB 00-06-04-003B' },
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
            ['/poradniki/zaplon', 'Przewodnik: zapłon'],
            ['/poradniki/konwersja-mpfi', 'Przewodnik: konwersja CSFI→MPFI'],
            ['/poradniki/tbi', 'Przewodnik: TBI 1988–1995'],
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
        <GuideTree nodes={PALIWO_NODES} startId={PALIWO_START} parts={PALIWO_PARTS} tools={PALIWO_TOOLS} graphics={PALIWO_GRAPHICS} />
      </div>

      <section aria-labelledby="grafiki-paliwo" className="mt-10">
        <h2 id="grafiki-paliwo" className="text-2xl font-semibold">Układ paliwowy CSFI na rysunkach technicznych</h2>
        <p className="mt-1 max-w-prose text-sm text-neutral-300">
          Cztery plansze blueprint: cały układ, pompa w zbiorniku z przekaźnikiem, regulator ciśnienia oraz
          porównanie zaworków poppet z konwersją MFI. To schematy poglądowe, nie zdjęcia — legenda pod każdą grafiką.
        </p>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {Object.values(PALIWO_GRAPHICS).map(graphic => (
            <GuideGraphic key={graphic.id} graphic={graphic} />
          ))}
        </div>
      </section>

      <section aria-labelledby="wartosci-paliwo" className="mt-10">
        <h2 id="wartosci-paliwo" className="text-2xl font-semibold">Wartości zweryfikowane w manualu GM i biuletynie</h2>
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
              {PALIWO_VALUES.map(v => (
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

      <section aria-labelledby="czesci-paliwo" className="mt-10">
        <h2 id="czesci-paliwo" className="text-2xl font-semibold">Części i narzędzia — numery klikalne</h2>
        <p className="mt-1 max-w-prose text-sm text-neutral-300">
          Kliknij numer części, aby otworzyć produkt albo wyszukiwanie na Amazonie. Linki do Amazon.de (tag afiliacyjny tylko po ustawieniu go dla rynku DE) — gdy tag jest aktywny, nie płacisz więcej. Cen nie pokazujemy, bo nie udało się ich zweryfikować na Amazon.de.
          Moduł pompy dobieraj po nadwoziu, zbiorniku i RPO, nie po samym silniku.
        </p>
        <div className="mt-4 rounded-2xl border border-amber-500/30 bg-gradient-to-br from-neutral-900 to-neutral-950 px-4 py-3">
          <ul className="space-y-2.5" data-testid="paliwo-parts-all">
            {PALIWO_PARTS.map(part => (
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
          <ul className="mt-2 flex flex-wrap gap-2" data-testid="paliwo-tools-all">
            {PALIWO_TOOLS.map(tool => (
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

      <section aria-labelledby="mapa-drzewka-paliwo" className="mt-10">
        <h2 id="mapa-drzewka-paliwo" className="text-2xl font-semibold">Mapa drzewka</h2>
        <p className="mt-1 max-w-prose text-sm text-neutral-300">
          {nodeCount} węzłów: wejście od objawu, gałęzie ciśnienia, kodów i poppetów oraz liście rozwiązań
          od filtra po konwersję MFI. Ten sam wzorzec co przewodnik Zapłon.
        </p>
        <ul className="mt-4 grid gap-2 sm:grid-cols-2">
          {Object.values(PALIWO_NODES).map(node => (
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
        <AccordionSection title="Częste pytania o paliwo CSFI">
          <FAQ items={faqItems} />
        </AccordionSection>
        <AccordionSection title="Źródła przewodnika">
          <ul className="list-disc space-y-1.5 pl-5 text-sm text-neutral-300">
            <li>Manual serwisowy GM 1999 C/K Truck, tom 2 (GMT/99-CK-2) — diagnostyka paliwa s. 6-938–6-947, kody P0171–P0175 s. 6-1123–6-1140, test bilansu s. 6-1360–6-1363, procedury wymiany s. 6-1428–6-1491, opis CSFI s. 6-1546–6-1555.</li>
            <li>Biuletyn GM TSB 00-06-04-003B z 30.01.2003 (kopia tekstu) — osady na poppetach, czyszczenie warsztatowe i konwersja CSFI→MFI z listą części, streszczony własnymi słowami.</li>
            <li>Instrukcja obsługi Chevrolet 1999 — filtr paliwa AC GF626 i interwał 30 000 mil.</li>
            <li>Numery części zamiennych i ASIN pochodzą z katalogów części zweryfikowanych w indeksie wyszukiwarki, nie z manuala GM — oznaczone przy częściach. Moduł pompy zależy od nadwozia i RPO.</li>
          </ul>
        </AccordionSection>
      </div>

      <JsonLd data={jsonLd} />
    </div>
  );
}
