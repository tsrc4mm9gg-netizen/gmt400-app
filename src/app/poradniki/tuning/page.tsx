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
  TUNING_GRAPHICS,
  TUNING_NODES,
  TUNING_PARTS,
  TUNING_START,
  TUNING_TOOLS,
  TUNING_VALUES,
} from '../../../lib/tuning-guide';

export const dynamic = 'force-static';
export const revalidate = false;

import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Tuning GMT400 — Vortec i TBI: PCM tune, wałek, wydech, doładowanie',
  description: 'Tuning GMT400: Vortec L31/L29 i TBI L05/L19, PCM tune Black Box kontra 0411, wałki, limit wzniosu głowic, headers, dolot, kompresor/turbo.',
  alternates: { canonical: 'https://www.gmt400.pl/poradniki/tuning' },
  openGraph: {
    type: 'website',
    locale: 'pl_PL',
    siteName: 'GMT400',
    url: 'https://www.gmt400.pl/poradniki/tuning',
    title: 'Tuning GMT400 — przewodnik krok po kroku',
    description: 'Od zdrowej bazy przez wydech i kalibrację do wałka albo doładowania. Bez chip-boxów i obietnic z pudełka.',
  },
}, { path: '/poradniki/tuning', type: 'article' });

const faqItems = [
  {
    question: 'Ile KM da sam chip-box albo stożek?',
    answer: 'Chip-box oszukujący czujnik temperatury powietrza jest kasowany przez korekty paliwa — realny przyrost zwykle żaden. Otwarty stożek spod maski ssie gorące powietrze i daje co najwyżej kilka KM na górze, czasem stratę na dole. „+30 KM” bez wykresu hamowni to marketing.',
  },
  {
    question: 'Black Box czy swap PCM 0411 do tuningu?',
    answer: 'Przy łagodnym zestawie wystarczy kalibracja Black Box. Wałek, większe wtryskiwacze, wentylatory elektryczne albo doładowanie praktycznie wymagają 0411 (12200411) i strojenia z widebandem. Sam swap bez kalibracji nic nie daje — szczegóły w przewodniku PCM 0411.',
  },
  {
    question: 'Jaki wałek do L31 Vortec?',
    answer: 'Łagodny profil truckowy, np. 212/218° @ .050, wymaga sprężyn pod wznios: seryjne głowice Vortec kończą się ok. 0,420–0,450 cala wzniosu (źródła się różnią — mierz na swoich głowicach). Po wałku obowiązkowa kalibracja PCM.',
  },
  {
    question: 'Czy tuning przejdzie przegląd w Polsce?',
    answer: 'Ogólnie: auto ma spełniać warunki techniczne co do emisji i hałasu, a zmiany konstrukcyjne zmieniające dane w dowodzie wymagają dodatkowego badania technicznego (art. 81 ust. 11 pkt 3). Usuwanie katalizatora/EGR to ryzyko. To informacja ogólna, nie porada prawna — duży projekt konsultuj z diagnostą przed pracą.',
  },
];

export default function TuningGuidePage() {
  const nodeCount = Object.keys(TUNING_NODES).length;
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'HowTo', author: { '@type': 'Organization', '@id': 'https://www.gmt400.pl/#organization', name: 'Redakcja GMT400.pl', url: 'https://www.gmt400.pl/o-projekcie' }, publisher: { '@type': 'Organization', '@id': 'https://www.gmt400.pl/#organization', name: 'Redakcja GMT400.pl', url: 'https://www.gmt400.pl/o-projekcie' }, 
    name: 'Tuning GMT400 Vortec i TBI',
    description: metadata.description,
    url: 'https://www.gmt400.pl/poradniki/tuning',
    step: [
      { '@type': 'HowToStep', name: 'Zdrowa baza', text: 'Kody błędów, kompresja, ciśnienie paliwa, zapłon i chłodzenie przed zakupem części.' },
      { '@type': 'HowToStep', name: 'Wydech i kalibracja', text: 'Headers dobrane pod auto, sprawny katalizator i kalibracja PCM Black Box albo 0411 pod zestaw.' },
      { '@type': 'HowToStep', name: 'Wałek albo doładowanie', text: 'Wałek ze sprężynami pod limit wzniosu głowic albo kompresor/turbo z paliwem, sterowaniem i pomiarem na hamowni.' },
    ],
  };

  return (
    <div className="mx-auto min-h-screen max-w-5xl bg-transparent px-4 py-6 pb-28 text-white sm:px-5 sm:py-10">
      <Breadcrumbs items={[{ label: 'Przewodniki', href: '/poradniki' }, { label: 'Tuning' }]} />

      <header className="premium-card mt-3 p-4 sm:p-6">
        <p className="text-xs font-semibold uppercase tracking-widest text-silver-400">Przewodnik krok po kroku · drzewko decyzyjne</p>
        <h1 className="mt-1 text-3xl font-bold sm:text-4xl">Tuning GMT400 — Vortec i TBI bez mitów</h1>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-neutral-300">Co naprawdę działa na L31, L05, L19 i L29, a co jest marketingiem? Wybierz kafelek i idź od zdrowej bazy, przez wydech i kalibrację PCM, do wałka, głowic albo doładowania. Przyrosty podajemy jako przedziały ze źródłami, a niepewności oznaczamy wprost.</p>
        <div className="mt-3">
          <EntryBadges
            label="Zakres przewodnika Tuning"
            badges={[
              { label: `Węzły drzewka: ${nodeCount}`, tone: 'accent' },
              { label: 'L31 · L05 · L19 · L29', tone: 'accent' },
              { label: 'Black Box vs 0411' },
              { label: 'Bez chip-boxów i „+30 KM”' },
            ]}
          />
        </div>
        <ul className="mt-4 flex flex-wrap gap-2 text-xs">
          {[
            ['/silniki/5-7-vortec-l31', 'Silnik L31'],
            ['/silniki/5-7-v8-tbi-l05', 'Silnik L05'],
            ['/silniki/7-4-vortec-l29', 'Silnik L29'],
            ['/poradniki/pcm-0411', 'Przewodnik: PCM 0411'],
            ['/poradniki/zaplon', 'Przewodnik: zapłon'],
            ['/poradniki/paliwo-csfi', 'Przewodnik: paliwo CSFI'],
            ['/poradniki/konwersja-mpfi', 'Przewodnik: MPFI'],
            ['/poradniki/egr', 'Przewodnik: EGR'],
            ['/poradniki/skrzynia-4l60e', 'Przewodnik: skrzynia'],
            ['/poradniki/gdzie-kupic', 'Gdzie kupić części'],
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
        <GuideTree nodes={TUNING_NODES} startId={TUNING_START} parts={TUNING_PARTS} tools={TUNING_TOOLS} graphics={TUNING_GRAPHICS} />
      </div>

      <section aria-labelledby="grafiki-tuning" className="mt-10">
        <h2 id="grafiki-tuning" className="text-2xl font-semibold">Tuning na rysunkach technicznych</h2>
        <p className="mt-1 max-w-prose text-sm text-neutral-300">Cztery plansze blueprint bez napisów na rysunku: krzywe mocy i momentu, przepływ dolot–wydech, rozrząd i głowica oraz doładowanie z intercoolerem. Legenda w HTML pod każdą grafiką.</p>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {Object.values(TUNING_GRAPHICS).map(graphic => (
            <GuideGraphic key={graphic.id} graphic={graphic} />
          ))}
        </div>
      </section>

      <section aria-labelledby="wartosci-tuning" className="mt-10">
        <h2 id="wartosci-tuning" className="text-2xl font-semibold">Wartości i realne przyrosty ze źródłami</h2>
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
              {TUNING_VALUES.map(v => (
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

      <section aria-labelledby="czesci-tuning" className="mt-10">
        <h2 id="czesci-tuning" className="text-2xl font-semibold">Części i narzędzia — numery klikalne</h2>
        <p className="mt-1 max-w-prose text-sm text-neutral-300">Kliknij numer części, aby otworzyć wyszukiwanie na Amazonie. Linki do Amazon.de (tag afiliacyjny tylko po ustawieniu go dla rynku DE) — gdy tag jest aktywny, nie płacisz więcej. Konkretnych produktów (ASIN) i cen nie pokazujemy, bo nie zweryfikowaliśmy ich w tej sesji; dobór potwierdź po VIN/RPO i specyfikacji producenta.</p>
        <div className="mt-4 rounded-2xl border border-amber-500/30 bg-gradient-to-br from-neutral-900 to-neutral-950 px-4 py-3">
          <ul className="space-y-2.5" data-testid="tuning-parts-all">
            {TUNING_PARTS.map(part => (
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
          <ul className="mt-2 flex flex-wrap gap-2" data-testid="tuning-tools-all">
            {TUNING_TOOLS.map(tool => (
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

      <section aria-labelledby="mapa-drzewka-tuning" className="mt-10">
        <h2 id="mapa-drzewka-tuning" className="text-2xl font-semibold">Mapa drzewka</h2>
        <p className="mt-1 max-w-prose text-sm text-neutral-300">{nodeCount} węzłów: cel i budżet, Vortec, TBI, big block, czego unikać, baza silnika, PCM tune, wydech, dolot, wałek, głowice, chip TBI, doładowanie, skrzynia, paliwo, zapłon, pomiary, przepisy PL, koszty, EGR/chłodzenie, czytanie przyrostów oraz plany rozwiązań.</p>
        <ul className="mt-4 grid gap-2 sm:grid-cols-2">
          {Object.values(TUNING_NODES).map(node => (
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
        <AccordionSection title="Częste pytania o tuning GMT400">
          <FAQ items={faqItems} />
        </AccordionSection>
        <AccordionSection title="Źródła przewodnika">
          <ul className="list-disc space-y-1.5 pl-5 text-sm text-neutral-300">
            <li>Manual serwisowy GM 1999 C/K Truck: świece L31 i przerwa 1,52 mm (tom 1, s. 0-46), ciśnienie paliwa CSFI 60–66 psi (tom 2, s. 6-941, 6-943, 6-1126).</li>
            <li>Forum gmt400.com (opinie właścicieli, streszczone własnymi słowami): <a href="https://www.gmt400.com/threads/12200411-pcm-swap-for-1996-to-2000-gmt400-trucks.9644/page-55" target="_blank" rel="noopener noreferrer" className="font-semibold text-amber-300 underline underline-offset-2">swap PCM 0411 i kalibracja</a>, <a href="https://www.gmt400.com/threads/affordable-headers.41412/page-2" target="_blank" rel="noopener noreferrer" className="font-semibold text-amber-300 underline underline-offset-2">headers shorty vs long tube</a>, <a href="https://www.gmt400.com/threads/more-horsepower-and-torque.8306/" target="_blank" rel="noopener noreferrer" className="font-semibold text-amber-300 underline underline-offset-2">moc TBI 350</a>, <a href="https://www.gmt400.com/threads/whipple-pulley-question.38120/page-2" target="_blank" rel="noopener noreferrer" className="font-semibold text-amber-300 underline underline-offset-2">Whipple ok. 5 psi</a>.</li>
            <li>Motor Trend, głowice Vortec: limit wzniosu seryjnych sprężyn i 8 śrub kolektora — <a href="https://www.motortrend.com/how-to/97458" target="_blank" rel="noopener noreferrer" className="font-semibold text-amber-300 underline underline-offset-2">materiał źródłowy</a>. Rozbieżność limitu wzniosu oznaczona w treści; mierz na swoich głowicach.</li>
            <li>Moce fabryczne L31/L05/L19/L29 z zestawień specyfikacji i dealer books GM otwartych w sesji budowy; warianty rocznikowe mogą się różnić.</li>
            <li>Przepisy PL opisane ogólnie (art. 66 i art. 81 ust. 11 pkt 3 Prawa o ruchu drogowym), bez porady prawnej — formalności potwierdź u diagnosty.</li>
            <li>Grafiki to własne schematy blueprint SVG bez napisów na rysunku; legenda jest w HTML.</li>
          </ul>
        </AccordionSection>
      </div>

      <JsonLd data={jsonLd} />
    </div>
  );
}
