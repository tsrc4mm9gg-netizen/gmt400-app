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
  PCM_CHECKED,
  PCM_FORUM_URL,
  PCM_GRAPHICS,
  PCM_NODES,
  PCM_PARTS,
  PCM_START,
  PCM_TOOLS,
  PCM_VALUES,
} from '../../../lib/pcm-0411-guide';

export const dynamic = 'force-static';
export const revalidate = false;

import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Swap PCM 0411 (12200411) zamiast Black Box — GMT400 1996–2000',
  description: 'Swap PCM 12200411 w GMT400 1996–2000: 1996/1997 kontra 1998–2000, złącza Black Box C1–C4 (manual GM 1999), piny, kalibracja, Passlock, CKP learn P1336.',
  alternates: { canonical: 'https://www.gmt400.pl/poradniki/pcm-0411' },
  openGraph: {
    type: 'website',
    locale: 'pl_PL',
    siteName: 'GMT400',
    url: 'https://www.gmt400.pl/poradniki/pcm-0411',
    title: 'Swap PCM 0411 (12200411) zamiast Black Box — przewodnik krok po kroku',
    description: 'Decyzja, części, własna tabela pinów z manuali GM, kalibracja i odbiór swapu w GMT400 1996–2000.',
  },
}, { path: '/poradniki/pcm-0411', type: 'article' });

const faqItems = [
  {
    question: 'Czy PCM 0411 działa bez kalibracji?',
    answer: 'Nie. Swap wymaga wgrania kalibracji pod silnik, skrzynię i napęd Twojego auta (forum wymienia EFILive/HP Tuners albo warsztat). Manual GM 1999 dla wymiany VCM mówi wprost: sterownik trzeba zaprogramować, wykonać Passlock i CKP learn, inaczej auto nie pojedzie i ustawi się DTC P1336.',
  },
  {
    question: 'Czy na stronie jest gotowa tabela pinów 0411?',
    answer: 'Nie i to świadomie. W sesji przygotowania nie mieliśmy manuala GM 2001–2002 z tabelami złączy PCM 12200411, a plików pinout z forum nie kopiujemy, bo autor rozsyłał je prywatnie. Strona Black Box jest zweryfikowana w manualach 1996, 1997 i 1999; stronę 0411 musisz wziąć z manuala dawcy i zbudować własną tabelę.',
  },
  {
    question: 'Czy rocznik auta ma znaczenie?',
    answer: 'Tak. Manual 1996 i 1997 pokazuje w złączu C1 inne funkcje niż manual 1999 (m.in. piny 4, 5, 12, 15, 18). Tabelę Black Box buduj wyłącznie z manuala swojego rocznika.',
  },
  {
    question: 'Czy przy seryjnym aucie swap się opłaca?',
    answer: 'Z doświadczeń wątku forum: przy serii zysk daje głównie kalibracja, nie sam sterownik. Argumenty za 0411 rosną przy tuningu, wentylatorach elektrycznych i planach LS. To streszczenie forum, niezweryfikowane w manualu GM.',
  },
];

export default function Pcm0411GuidePage() {
  const nodeCount = Object.keys(PCM_NODES).length;
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'HowTo', author: { '@type': 'Organization', '@id': 'https://www.gmt400.pl/#organization', name: 'Redakcja GMT400.pl', url: 'https://www.gmt400.pl/o-projekcie' }, publisher: { '@type': 'Organization', '@id': 'https://www.gmt400.pl/#organization', name: 'Redakcja GMT400.pl', url: 'https://www.gmt400.pl/o-projekcie' }, 
    name: 'Swap PCM 0411 (12200411) zamiast Black Box w GMT400 1996–2000',
    description: metadata.description,
    url: 'https://www.gmt400.pl/poradniki/pcm-0411',
    step: [
      { '@type': 'HowToStep', name: 'Ustal cel i konfigurację', text: 'Rocznik z VIN, silnik, skrzynia, napęd; decyzja czy swap ma sens przy Twoim celu.' },
      { '@type': 'HowToStep', name: 'Zbuduj własną tabelę pinów', text: 'Strona Black Box z manuala swojego rocznika, strona 0411 wyłącznie z manuala GM dawcy.' },
      { '@type': 'HowToStep', name: 'Kalibracja i odbiór', text: 'Wgranie kalibracji, komunikacja testera, Passlock, CKP learn i skan kodów.' },
    ],
  };

  return (
    <div className="mx-auto min-h-screen max-w-5xl bg-transparent px-4 py-6 pb-28 text-white sm:px-5 sm:py-10">
      <Breadcrumbs items={[{ label: 'Przewodniki', href: '/poradniki' }, { label: 'Swap PCM 0411' }]} />

      <header className="premium-card mt-3 p-4 sm:p-6">
        <p className="text-xs font-semibold uppercase tracking-widest text-silver-400">Przewodnik krok po kroku · drzewko decyzyjne</p>
        <h1 className="mt-1 text-3xl font-bold sm:text-4xl">Swap PCM 0411 (12200411) zamiast Black Box</h1>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-neutral-300">Dla GMT400 1996–2000 z benzynowym Vorteciem: czy warto, co kupić, jak zbudować własną tabelę pinów z manuali GM, jak wygląda kalibracja, Passlock i CKP learn oraz jak odebrać swap. Strona Black Box zweryfikowana w manualach 1996/1997/1999; pozycje pinów 0411 celowo nie są tu opublikowane jako zweryfikowane — bez manuala dawcy nie przepinaj. Źródła sprawdzone {PCM_CHECKED}.</p>
        <div className="mt-3">
          <EntryBadges
            label="Zakres przewodnika Swap PCM 0411"
            badges={[
              { label: `Węzły drzewka: ${nodeCount}`, tone: 'accent' },
              { label: '1996–2000 · Vortec', tone: 'accent' },
              { label: 'Black Box C1–C4: manual GM 1999' },
              { label: 'Pinout 0411: tylko manual dawcy' },
            ]}
          />
        </div>
        <ul className="mt-4 flex flex-wrap gap-2 text-xs">
          {[
            ['/poradniki/zaplon', 'Przewodnik: zapłon'],
            ['/poradniki/paliwo-csfi', 'Przewodnik: paliwo CSFI'],
            ['/poradniki/konwersja-mpfi', 'Przewodnik: konwersja MPFI'],
            ['/poradniki/skrzynia-4l60e', 'Przewodnik: skrzynia 4L60-E'],
            ['/poradniki/naped-4x4', 'Przewodnik: napęd 4x4'],
            ['/poradniki/zamiennosc', 'Przewodnik: zamienność'],
            ['/poradniki/gdzie-kupic', 'Przewodnik: gdzie kupić'],
            ['/poradniki/tuning', 'Przewodnik: tuning'],
            ['/poradniki/ls-swap', 'Przewodnik: LS swap'],
            ['/silniki', 'Karty silników'],
            ['/skrzynie', 'Karty skrzyń'],
            ['/kody-obd', 'Kody OBD'],
            ['/kody-obd/p1336', 'Kod P1336'],
            ['/diagnoza', 'Diagnoza objawów'],
            ['/vin', 'Dekoder VIN'],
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
        <GuideTree nodes={PCM_NODES} startId={PCM_START} parts={PCM_PARTS} tools={PCM_TOOLS} graphics={PCM_GRAPHICS} />
      </div>

      <section aria-labelledby="czesci-pcm-0411" className="mt-10">
        <h2 id="czesci-pcm-0411" className="text-2xl font-semibold">Części do swapu — numery klikalne</h2>
        <p className="mt-1 max-w-prose text-sm text-neutral-300">Kliknij numer, aby otworzyć wyszukiwanie na Amazonie. Linki do Amazon.de (tag afiliacyjny tylko po ustawieniu go dla rynku DE) — gdy tag jest aktywny, nie płacisz więcej. Bez zweryfikowanego ASIN, więc wyłącznie wyszukiwanie po numerze/frazie; cen nie pokazujemy. Dopasowanie potwierdź po VIN/RPO i numerze na obudowie sterownika.</p>
        <div className="mt-4 rounded-2xl border border-amber-500/30 bg-gradient-to-br from-neutral-900 to-neutral-950 px-4 py-3">
          <ul className="space-y-2.5" data-testid="pcm-0411-parts-all">
            {PCM_PARTS.map(part => (
              <li key={part.id} className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-neutral-300">
                <a href={partHref(part)} target="_blank" rel={amazonRel('de')} className="inline-flex min-h-11 items-center gap-1 rounded-lg border border-amber-500/40 bg-amber-600/10 px-3 py-1.5 text-xs font-semibold text-amber-300 transition hover:border-amber-400 hover:bg-amber-600/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400">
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
          <ul className="mt-2 flex flex-wrap gap-2" data-testid="pcm-0411-tools-all">
            {PCM_TOOLS.map(tool => (
              <li key={tool.name}>
                <a href={toolHref(tool)} target="_blank" rel={amazonRel('de')} title={tool.note} className="inline-flex min-h-11 items-center gap-1 rounded-lg border border-amber-500/40 bg-amber-600/10 px-3 py-1.5 text-xs font-semibold text-amber-300 transition hover:border-amber-400 hover:bg-amber-600/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400">
                  {tool.name} <span className="font-normal opacity-70">{amazonLinkLabel({ search: tool.search })}</span> <span aria-hidden="true" className="opacity-60">↗</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="grafiki-pcm-0411" className="mt-10">
        <h2 id="grafiki-pcm-0411" className="text-2xl font-semibold">Swap na rysunkach technicznych</h2>
        <p className="mt-1 max-w-prose text-sm text-neutral-300">Cztery plansze blueprint: porównanie sterowników, metoda przepinania, obwody krytyczne i pierwsze uruchomienie. To schematy poglądowe, nie zdjęcia ani schematy pinów — legenda pod każdą grafiką.</p>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {Object.values(PCM_GRAPHICS).map(graphic => (
            <GuideGraphic key={graphic.id} graphic={graphic} />
          ))}
        </div>
      </section>

      <section aria-labelledby="wartosci-pcm-0411" className="mt-10">
        <h2 id="wartosci-pcm-0411" className="text-2xl font-semibold">Dane zweryfikowane i niezweryfikowane</h2>
        <div className="mt-4 overflow-x-auto rounded-2xl border border-white/10 bg-neutral-900">
          <table className="w-full min-w-[460px] text-left text-sm">
            <thead>
              <tr className="border-b border-white/10 bg-white/5 text-xs uppercase tracking-wide text-neutral-400">
                <th scope="col" className="px-4 py-2.5">Temat</th>
                <th scope="col" className="px-4 py-2.5">Stan</th>
                <th scope="col" className="px-4 py-2.5">Źródło</th>
              </tr>
            </thead>
            <tbody>
              {PCM_VALUES.map(v => (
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

      <section aria-labelledby="mapa-drzewka-pcm-0411" className="mt-10">
        <h2 id="mapa-drzewka-pcm-0411" className="text-2xl font-semibold">Mapa drzewka</h2>
        <p className="mt-1 max-w-prose text-sm text-neutral-300">{nodeCount} węzłów: cel i identyfikacja auta, części i kalibracja, własna tabela pinów z manuali, obwody krytyczne, pierwsze uruchomienie z Passlock i CKP learn, diagnostyka, ryzyka emisji oraz decyzje końcowe ze STOP bez manuala dawcy.</p>
        <ul className="mt-4 grid gap-2 sm:grid-cols-2">
          {Object.values(PCM_NODES).map(node => (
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
        <AccordionSection title="Częste pytania o swap PCM 0411">
          <FAQ items={faqItems} />
        </AccordionSection>
        <AccordionSection title="Źródła przewodnika">
          <ul className="list-disc space-y-1.5 pl-5 text-sm text-neutral-300">
            <li>GM 1999 C/K Truck Service Manual (GMT/99-CK), tom 2: VCM Connector End Views 5.0/5.7, s. 6-916–6-919; VCM Replacement/Programming i CKP System Variation Learn, s. 6-1394–6-1398.</li>
            <li>GM 1996 Chevrolet C/K Truck Service Manual, Book 2: Engine Controls Connector End Views 5.0/5.7/7.4, s. 6E-487–6E-493 (tabela złącza C1 i spis treści).</li>
            <li>GM 1997 Chevrolet Light Duty C/K Truck Service Manual, tom 2: Engine Controls Connector End Views, tabela złącza niebieskiego C1.</li>
            <li>
              Forum gmt400.com, wątek o swapie 12200411 — wyłącznie streszczenie własnymi słowami:{' '}
              <a href={PCM_FORUM_URL} target="_blank" rel="noopener noreferrer" className="font-semibold text-amber-300 underline decoration-amber-400/50 underline-offset-2 hover:text-amber-200">
                12200411 PCM swap for 1996 to 2000 GMT400 trucks
              </a>
              . Plików pinout autora wątku nie kopiujemy ani nie odtwarzamy.
            </li>
            <li>Pozycje pinów PCM 0411: niezweryfikowane w tej sesji (brak manuala GM 2001–2002) — świadomie nieopublikowane jako tabela.</li>
            <li>Emisje/homologacja: informacja ogólna, nie porada prawna; status prawny niezweryfikowany w sesji.</li>
          </ul>
        </AccordionSection>
      </div>

      <JsonLd data={jsonLd} />
    </div>
  );
}
