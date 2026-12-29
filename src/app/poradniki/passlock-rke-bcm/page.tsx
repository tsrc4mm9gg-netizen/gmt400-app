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
  PASSLOCK_GRAPHICS,
  PASSLOCK_NODES,
  PASSLOCK_PARTS,
  PASSLOCK_START,
  PASSLOCK_TOOLS,
  PASSLOCK_VALUES,
} from '../../../lib/passlock-rke-guide';

export const dynamic = 'force-static';
export const revalidate = false;

import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Passlock + RKE/BCM GMT400 — SECURITY, relearn 3×10, P1626, pilot AU0',
  description: 'Passlock i pilot RKE GMT400: SECURITY, start-and-stall, relearn 3×10 minut, P1626 i B3031/B29xx, cylinder stacyjki, moduł EVO/Passlock, piloty AU0.',
  alternates: { canonical: 'https://www.gmt400.pl/poradniki/passlock-rke-bcm' },
  openGraph: {
    type: 'website',
    locale: 'pl_PL',
    siteName: 'GMT400',
    url: 'https://www.gmt400.pl/poradniki/passlock-rke-bcm',
    title: 'Passlock + RKE/BCM GMT400 — przewodnik krok po kroku',
    description: 'SECURITY, relearn 3 × 10, P1626, cylinder stacyjki i pilot AU0 — legalna diagnostyka bez obchodzenia zabezpieczenia.',
  },
}, { path: '/poradniki/passlock-rke-bcm', type: 'article' });

const faqItems = [
  {
    question: 'Silnik zapala i gaśnie, SECURITY miga. Czy to Passlock?',
    answer: 'Bardzo możliwe: Passlock odcina paliwo, gdy moduł EVO/Passlock nie wyśle ważnego hasła do sterownika silnika. Najpierw obserwuj SECURITY, sprawdź akumulator, masy i bezpieczniki oraz odczytaj kody ze wszystkich modułów (P1626, kody B). Relearn ma sens po wymianie elementu układu, a nie jako pierwsza reakcja na samoistną usterkę.',
  },
  {
    question: 'Jak wykonać relearn Passlock?',
    answer: 'Trzy cykle po 10 minut: próba START, kluczyk wraca do RUN, po 10 minutach SECURITY gaśnie, OFF na 10 sekund i kolejny cykl. Po trzecim cyklu uruchom silnik — kod jest uczony przy tej próbie rozruchu. Akumulator ma wytrzymać ponad 30 minut, więc podłącz prostownik.',
  },
  {
    question: 'Co znaczy kod P1626?',
    answer: 'W GMT400 to utrata komunikacji/hasła VTD: sterownik silnika nie dostał ważnego hasła od modułu Passlock i odciął paliwo. Kod nie mówi, który element wymienić — sprawdza się czujnik, wiązkę kolumny, zasilanie modułu i komunikację Class 2, razem z kodami B.',
  },
  {
    question: 'Czy klucz GMT400 ma chip do zaprogramowania?',
    answer: 'Nie. Passlock obserwuje obrót cylindra stacyjki czujnikiem w kolumnie, a kluczyk jest mechaniczny. Nowy kluczyk sam niczego nie programuje; po wymianie obudowy z czujnikiem, modułu albo sterownika wykonuje się relearn.',
  },
  {
    question: 'Jak zaprogramować pilot AU0?',
    answer: 'Auto musi mieć RPO AU0, a pilot zgodne FCC ID AB01502T. Odbiornik wprowadza się w tryb programowania przez gniazdo DLC (szczegóły na stronie DIY kodowania pilota), zamki cyklują, a każdy pilot programuje się przytrzymaniem LOCK+UNLOCK. Wszystkie piloty programuj w jednej sesji, maksymalnie 4.',
  },
  {
    question: 'Czy w GMT400 jest BCM jak w GMT800?',
    answer: 'Nie w tym sensie: logikę Passlock w GMT400 1998–2000 trzyma moduł EVO/Passlock, paliwo odcina VCM/PCM, a pilot obsługuje osobny odbiornik RKE. Procedur BCM z GMT800 nie przenoś na GMT400.',
  },
];

export default function PasslockRkeGuidePage() {
  const nodeCount = Object.keys(PASSLOCK_NODES).length;
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'HowTo', author: { '@type': 'Organization', '@id': 'https://www.gmt400.pl/#organization', name: 'Redakcja GMT400.pl', url: 'https://www.gmt400.pl/o-projekcie' }, publisher: { '@type': 'Organization', '@id': 'https://www.gmt400.pl/#organization', name: 'Redakcja GMT400.pl', url: 'https://www.gmt400.pl/o-projekcie' }, 
    name: 'Passlock + RKE/BCM GMT400',
    description: metadata.description,
    url: 'https://www.gmt400.pl/poradniki/passlock-rke-bcm',
    step: [
      { '@type': 'HowToStep', name: 'Czytaj SECURITY i zasilanie', text: 'Obserwuj kontrolkę SECURITY, sprawdź akumulator, masy i bezpieczniki, odczytaj kody P1626 i B ze wszystkich modułów.' },
      { '@type': 'HowToStep', name: 'Relearn 3 × 10', text: 'Po wymianie elementu układu trzy cykle po 10 minut w RUN z przerwą OFF 10 sekund, rozruch po trzecim cyklu.' },
      { '@type': 'HowToStep', name: 'Pilot AU0', text: 'Potwierdź RPO AU0 i FCC ID, zaprogramuj komplet pilotów w jednej sesji przez DLC.' },
    ],
  };

  return (
    <div className="mx-auto min-h-screen max-w-5xl bg-transparent px-4 py-6 pb-28 text-white sm:px-5 sm:py-10">
      <Breadcrumbs items={[{ label: 'Poradniki', href: '/poradniki' }, { label: 'Passlock + RKE/BCM' }]} />

      <header className="premium-card mt-3 p-4 sm:p-6">
        <p className="text-xs font-semibold uppercase tracking-widest text-silver-400">Przewodnik krok po kroku · drzewko decyzyjne</p>
        <h1 className="mt-1 text-3xl font-bold sm:text-4xl">Passlock + RKE/BCM GMT400 — SECURITY, relearn i pilot AU0</h1>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-neutral-300">Start-and-stall, migająca SECURITY, relearn 3 × 10, kod P1626, cylinder stacyjki i czujnik w kolumnie, moduł EVO/Passlock zamiast BCM z GMT800 oraz programowanie pilotów AU0. Tylko legalna diagnostyka i relearn — bez obchodzenia zabezpieczenia.</p>
        <div className="mt-3">
          <EntryBadges
            label="Zakres przewodnika Passlock RKE BCM"
            badges={[
              { label: `Węzły drzewka: ${nodeCount}`, tone: 'accent' },
              { label: 'Passlock 1998–2000', tone: 'accent' },
              { label: 'Relearn 3 × 10 · P1626 · B3031' },
              { label: 'Pilot AU0 · bez bypassu' },
            ]}
          />
        </div>
        <ul className="mt-4 flex flex-wrap gap-2 text-xs">
          {[
            ['/diy/kodowanie-pilota', 'DIY: kodowanie pilota'],
            ['/porady-wlasciciela', 'Porady właściciela'],
            ['/kody-obd', 'Kody błędów P1626/B3031'],
            ['/poradniki/tips-tricks', 'Przewodnik: Tips & tricks'],
            ['/poradniki/rozruch-ladowanie', 'Przewodnik: rozruch'],
            ['/poradniki/paliwo-csfi', 'Przewodnik: paliwo CSFI'],
            ['/poradniki/pcm-0411', 'Przewodnik: PCM 0411'],
            ['/poradniki/drzwi', 'Przewodnik: drzwi'],
            ['/schematy', 'Bezpieczniki'],
            ['/diagnoza', 'Diagnoza objawów'],
            ['/narzedzia/rpo', 'Dekoder RPO'],
            ['/poradniki/gdzie-kupic', 'Gdzie kupić części'],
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
        <GuideTree nodes={PASSLOCK_NODES} startId={PASSLOCK_START} parts={PASSLOCK_PARTS} tools={PASSLOCK_TOOLS} graphics={PASSLOCK_GRAPHICS} />
      </div>

      <section aria-labelledby="grafiki-passlock" className="mt-10">
        <h2 id="grafiki-passlock" className="text-2xl font-semibold">Passlock i RKE na rysunkach technicznych</h2>
        <p className="mt-1 max-w-prose text-sm text-neutral-300">Cztery plansze blueprint bez napisów na rysunku: kolumna i stacyjka, relearn 3 × 10, pilot RKE oraz moduły i magistrala Class 2. Legenda w HTML pod każdą grafiką.</p>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {Object.values(PASSLOCK_GRAPHICS).map(graphic => (
            <GuideGraphic key={graphic.id} graphic={graphic} />
          ))}
        </div>
      </section>

      <section aria-labelledby="wartosci-passlock" className="mt-10">
        <h2 id="wartosci-passlock" className="text-2xl font-semibold">Wartości i procedury ze źródłami</h2>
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
              {PASSLOCK_VALUES.map(v => (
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

      <section aria-labelledby="czesci-passlock" className="mt-10">
        <h2 id="czesci-passlock" className="text-2xl font-semibold">Części i narzędzia — numery klikalne</h2>
        <p className="mt-1 max-w-prose text-sm text-neutral-300">Kliknij numer części, aby otworzyć wyszukiwanie na Amazonie. Linki do Amazon.de (tag afiliacyjny tylko po ustawieniu go dla rynku DE) — gdy tag jest aktywny, nie płacisz więcej. Konkretnych produktów (ASIN) i cen nie pokazujemy, bo nie zweryfikowaliśmy ich w tej sesji; dobór potwierdź po VIN/RPO, roczniku i numerze na części w aucie.</p>
        <div className="mt-4 rounded-2xl border border-amber-500/30 bg-gradient-to-br from-neutral-900 to-neutral-950 px-4 py-3">
          <ul className="space-y-2.5" data-testid="passlock-parts-all">
            {PASSLOCK_PARTS.map(part => (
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
          <ul className="mt-2 flex flex-wrap gap-2" data-testid="passlock-tools-all">
            {PASSLOCK_TOOLS.map(tool => (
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

      <section aria-labelledby="mapa-drzewka-passlock" className="mt-10">
        <h2 id="mapa-drzewka-passlock" className="text-2xl font-semibold">Mapa drzewka</h2>
        <p className="mt-1 max-w-prose text-sm text-neutral-300">{nodeCount} węzłów: SECURITY i start-and-stall, relearn 3 × 10, cylinder i czujnik, kody P1626 i B, piloty AU0, moduły EVO/RKE, STOP lista oraz plany rozwiązań.</p>
        <ul className="mt-4 grid gap-2 sm:grid-cols-2">
          {Object.values(PASSLOCK_NODES).map(node => (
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
        <AccordionSection title="Częste pytania o Passlock i pilot AU0">
          <FAQ items={faqItems} />
        </AccordionSection>
        <AccordionSection title="Źródła przewodnika">
          <ul className="list-disc space-y-1.5 pl-5 text-sm text-neutral-300">
            <li>Instrukcje GM (Owner’s Manual) przywołane ze stroną: PassLock 1998 s. 2-10 i 2-73, Tahoe/Suburban 1999 s. 2-11; pilot 1997 s. 2-9, 1998 s. 2-7 i 2-9, 1999 s. 2-8 — te same dokumenty, na których stoją Porady właściciela na tej stronie.</li>
            <li>Baza kodów tej strony z manuala GM 1999 C/K Truck: P1626 tom 2 s. 6-1337 (5.0/5.7) i tom 3 (7.4, diesel 6.5); kody Passlock B0688–B3033 tom 4 s. 8-768–8-793, w tym B3031 s. 8-786.</li>
            <li>Strona DIY kodowania pilota na tej witrynie: RPO AU0, FCC ID AB01502T, numer 16245100-29, programowanie przez DLC i pułapki tanich pilotów.</li>
            <li>Forum gmt400.com (opinie właścicieli, streszczone własnymi słowami): <a href="https://www.gmt400.com/threads/start-then-stall.51891/" target="_blank" rel="noopener noreferrer" className="font-semibold text-amber-300 underline underline-offset-2">Passlock auto learn</a>, <a href="https://www.gmt400.com/threads/evo-passlock-issue.78652/" target="_blank" rel="noopener noreferrer" className="font-semibold text-amber-300 underline underline-offset-2">moduł EVO/Passlock i ślady remote start</a>, <a href="https://www.gmt400.com/threads/98-passlock-issue-please-help.74719/" target="_blank" rel="noopener noreferrer" className="font-semibold text-amber-300 underline underline-offset-2">1998: relearn bez końca i różnica modułów 1997/1998</a>.</li>
            <li>Opis układu VTD GMC C Pickup 1998 otwarty w sesji budowy (czujnik Halla osobny od cylindra) — kopia serwisowa osób trzecich, oznaczona w treści jako niepotwierdzenie producenta; niepewności oznaczone wprost jako NIEPEWNOŚĆ.</li>
            <li>Grafiki to własne schematy blueprint SVG bez napisów na rysunku; legenda jest w HTML. Przewodnik celowo nie opisuje obchodzenia zabezpieczenia.</li>
          </ul>
        </AccordionSection>
      </div>

      <JsonLd data={jsonLd} />
    </div>
  );
}
