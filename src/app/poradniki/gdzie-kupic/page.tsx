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
  GDZIE_CHECKED,
  GDZIE_GRAPHICS,
  GDZIE_NODES,
  GDZIE_PARTS,
  GDZIE_SHOPS,
  GDZIE_START,
  GDZIE_TOOLS,
  GDZIE_VALUES,
} from '../../../lib/gdzie-kupic-guide';

export const dynamic = 'force-static';
export const revalidate = false;

import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Gdzie kupić części do GMT400 — Polska, Europa, USA, RockAuto',
  description: 'Zakup części GMT400: numer OE, VIN i RPO, OE kontra zamiennik, sklepy PL/EU/USA (Summit, LMC), status RockAuto, cło/VAT, zwroty, czerwone flagi.',
  alternates: { canonical: 'https://www.gmt400.pl/poradniki/gdzie-kupic' },
  openGraph: {
    type: 'website',
    locale: 'pl_PL',
    siteName: 'GMT400',
    url: 'https://www.gmt400.pl/poradniki/gdzie-kupic',
    title: 'Gdzie kupić części do GMT400 — przewodnik krok po kroku',
    description: 'Od numeru OE do bezpiecznej płatności: PL → EU → USA, RockAuto, zwroty i czerwone flagi.',
  },
}, { path: '/poradniki/gdzie-kupic', type: 'article' });

const faqItems = [
  {
    question: 'Czy RockAuto wysyła do Polski?',
    answer: 'Na 19.12.2026: sprzedaż do UE wstrzymana od 12.08.2026 z powodu rozporządzenia PPWR o opakowaniach; nie znaleźliśmy potwierdzenia wznowienia. Katalog RockAuto nadal pomaga w numerach zamienników, kupuj kanałami PL/EU/USA z tego przewodnika i sprawdź kasę RockAuto przed planowaniem zakupu.',
  },
  {
    question: 'Od czego zacząć zakup części?',
    answer: 'Od numeru OE z katalogu GM dla Twojego VIN/RPO i porównania ze starą częścią (zdjęcia, pomiary, złącza). Dopiero potem sklep: Polska, Europa, USA.',
  },
  {
    question: 'OE, zamiennik czy używana?',
    answer: 'OE/ACDelco przy elektronice, czujnikach i płynach specjalnych; dobry zamiennik w eksploatacji; używana w blacharce i wnętrzu; podzespoły często warto regenerować w Polsce.',
  },
  {
    question: 'Ile kosztuje sprowadzenie części z USA?',
    answer: 'Licz koszt landed: część + wysyłka + cło/VAT + obsługa odprawy. Usługi DDP/landed (np. Summit GDN) pokazują koszt z należnościami przy kasie. To informacja ogólna, nie porada podatkowa — stawki sprawdź w oficjalnych źródłach.',
  },
];

export default function GdzieKupicGuidePage() {
  const nodeCount = Object.keys(GDZIE_NODES).length;
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'HowTo', author: { '@type': 'Organization', '@id': 'https://www.gmt400.pl/#organization', name: 'Redakcja GMT400.pl', url: 'https://www.gmt400.pl/o-projekcie' }, publisher: { '@type': 'Organization', '@id': 'https://www.gmt400.pl/#organization', name: 'Redakcja GMT400.pl', url: 'https://www.gmt400.pl/o-projekcie' }, 
    name: 'Gdzie kupić części do GMT400 w Polsce, Europie i USA',
    description: metadata.description,
    url: 'https://www.gmt400.pl/poradniki/gdzie-kupic',
    step: [
      { '@type': 'HowToStep', name: 'Ustal numer OE', text: 'Katalog GM po VIN/RPO, supersesja numeru, porównanie ze starą częścią.' },
      { '@type': 'HowToStep', name: 'Wybierz ścieżkę PL/EU/USA', text: 'Sklepy w Polsce, Europie i USA; status RockAuto; koszt landed przy imporcie.' },
      { '@type': 'HowToStep', name: 'Sprawdź przed płatnością', text: 'Dopasowanie, koszt całkowity, zwrot i czerwone flagi sprzedawcy.' },
    ],
  };

  return (
    <div className="mx-auto min-h-screen max-w-5xl bg-transparent px-4 py-6 pb-28 text-white sm:px-5 sm:py-10">
      <Breadcrumbs items={[{ label: 'Przewodniki', href: '/poradniki' }, { label: 'Gdzie kupić części' }]} />

      <header className="premium-card mt-3 p-4 sm:p-6">
        <p className="text-xs font-semibold uppercase tracking-widest text-silver-400">Przewodnik krok po kroku · drzewko decyzyjne</p>
        <h1 className="mt-1 text-3xl font-bold sm:text-4xl">Gdzie kupić części do GMT400 — PL, EU, USA</h1>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-neutral-300">Najpierw numer OE i weryfikacja dopasowania po VIN/RPO, potem decyzja OE, zamiennik czy używana, dopiero potem sklep: Polska, Europa, USA. W środku status RockAuto po wstrzymaniu sprzedaży do UE, wysyłka i odprawa ogólnie, zwroty oraz czerwone flagi sprzedawcy. Sklepy sprawdzone {GDZIE_CHECKED}; cen nie pokazujemy, bo zmieniają się szybciej niż przewodnik.</p>
        <div className="mt-3">
          <EntryBadges
            label="Zakres przewodnika Gdzie kupić części"
            badges={[
              { label: `Węzły drzewka: ${nodeCount}`, tone: 'accent' },
              { label: 'PL · EU · USA', tone: 'accent' },
              { label: `Sklepy sprawdzone ${GDZIE_CHECKED}` },
              { label: 'RockAuto: UE wstrzymana od 12.08.2026' },
            ]}
          />
        </div>
        <ul className="mt-4 flex flex-wrap gap-2 text-xs">
          {[
            ['/narzedzia/czy-ta-czesc-pasuje', 'Czy ta część pasuje?'],
            ['/narzedzia/rpo', 'Dekoder RPO'],
            ['/vin', 'Dekoder VIN'],
            ['/poradniki/zaplon', 'Przewodnik: zapłon'],
            ['/poradniki/paliwo-csfi', 'Przewodnik: paliwo CSFI'],
            ['/poradniki/chlodzenie', 'Przewodnik: chłodzenie'],
            ['/poradniki/przewody-chlodnicy-oleju', 'Przewodnik: przewody chłodnicy oleju'],
            ['/poradniki/hamulce-abs', 'Przewodnik: hamulce i ABS'],
            ['/poradniki/naped-4x4', 'Przewodnik: napęd 4x4'],
            ['/poradniki/skrzynia-4l60e', 'Przewodnik: skrzynia 4L60-E'],
            ['/silniki', 'Karty silników'],
            ['/skrzynie', 'Karty skrzyń'],
            ['/kody-obd', 'Kody OBD'],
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
        <GuideTree nodes={GDZIE_NODES} startId={GDZIE_START} parts={GDZIE_PARTS} tools={GDZIE_TOOLS} graphics={GDZIE_GRAPHICS} />
      </div>

      <section aria-labelledby="czesci-gdzie-kupic" className="mt-10">
        <h2 id="czesci-gdzie-kupic" className="text-2xl font-semibold">Przykładowe numery części — klikalne</h2>
        <p className="mt-1 max-w-prose text-sm text-neutral-300">Kliknij numer, aby otworzyć wyszukiwanie na Amazonie. Linki do Amazon.de (tag afiliacyjny tylko po ustawieniu go dla rynku DE) — gdy tag jest aktywny, nie płacisz więcej. To przykłady numerów z przewodników, nie lista zakupów dla każdego auta: dopasowanie potwierdź po VIN/RPO.</p>
        <div className="mt-4 rounded-2xl border border-amber-500/30 bg-gradient-to-br from-neutral-900 to-neutral-950 px-4 py-3">
          <ul className="space-y-2.5" data-testid="gdzie-kupic-parts-all">
            {GDZIE_PARTS.map(part => (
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
          <h3 className="text-lg font-semibold">Narzędzia do weryfikacji</h3>
          <ul className="mt-2 flex flex-wrap gap-2" data-testid="gdzie-kupic-tools-all">
            {GDZIE_TOOLS.map(tool => (
              <li key={tool.name}>
                <a href={toolHref(tool)} target="_blank" rel={amazonRel('de')} title={tool.note} className="inline-flex min-h-11 items-center gap-1 rounded-lg border border-amber-500/40 bg-amber-600/10 px-3 py-1.5 text-xs font-semibold text-amber-300 transition hover:border-amber-400 hover:bg-amber-600/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400">
                  {tool.name} <span className="font-normal opacity-70">{amazonLinkLabel({ search: tool.search })}</span> <span aria-hidden="true" className="opacity-60">↗</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="sklepy-gdzie-kupic" className="mt-10">
        <h2 id="sklepy-gdzie-kupic" className="text-2xl font-semibold">Sklepy zweryfikowane {GDZIE_CHECKED}</h2>
        <p className="mt-1 max-w-prose text-sm text-neutral-300">Tylko strony otwarte w sesji przygotowania przewodnika. Nazwy i miasta podajemy informacyjnie, celowo bez linków — klikalne na tej stronie są numery części z linkami afiliacyjnymi powyżej. Dostępność, wysyłkę do Polski i warunki zwrotu potwierdź przy kasie albo mailem z numerem OE i VIN. Bez Allegro/OLX i grup FB na razie — wrócimy do nich osobno.</p>
        <div className="mt-4 grid gap-4 md:grid-cols-3">
          {(['PL', 'EU', 'USA'] as const).map(region => (
            <div key={region} className="rounded-2xl border border-white/10 bg-neutral-900 p-4">
              <h3 className="text-lg font-semibold">{region === 'PL' ? 'Polska' : region === 'EU' ? 'Europa' : 'USA'}</h3>
              <ul className="mt-3 space-y-3" data-testid={`gdzie-kupic-shops-${region.toLowerCase()}`}>
                {GDZIE_SHOPS.filter(s => s.region === region).map(shop => (
                  <li key={shop.name} className="text-sm text-neutral-300">
                    <span className="font-semibold text-neutral-100">{shop.name}</span>
                    <span className="block text-xs leading-relaxed text-neutral-400">{shop.note}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="mt-3 rounded-2xl border border-amber-500/30 bg-amber-600/10 px-4 py-3 text-sm text-neutral-200">
          <strong className="text-amber-200">RockAuto:</strong> sprzedaż do UE wstrzymana od 12.08.2026 (PPWR); na {GDZIE_CHECKED} brak potwierdzenia wznowienia. Status niezweryfikowany co do wznowienia — sprawdź kasę dla adresu w PL przed planowaniem zakupu.
        </p>
      </section>

      <section aria-labelledby="grafiki-gdzie-kupic" className="mt-10">
        <h2 id="grafiki-gdzie-kupic" className="text-2xl font-semibold">Zakup części na rysunkach technicznych</h2>
        <p className="mt-1 max-w-prose text-sm text-neutral-300">Cztery plansze blueprint: ścieżka PL/EU/USA, weryfikacja numeru OE, etapy paczki i odprawy oraz czerwone flagi sprzedawcy. To schematy poglądowe, nie zdjęcia — legenda pod każdą grafiką.</p>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {Object.values(GDZIE_GRAPHICS).map(graphic => (
            <GuideGraphic key={graphic.id} graphic={graphic} />
          ))}
        </div>
      </section>

      <section aria-labelledby="wartosci-gdzie-kupic" className="mt-10">
        <h2 id="wartosci-gdzie-kupic" className="text-2xl font-semibold">Stan zweryfikowany {GDZIE_CHECKED}</h2>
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
              {GDZIE_VALUES.map(v => (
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

      <section aria-labelledby="mapa-drzewka-gdzie-kupic" className="mt-10">
        <h2 id="mapa-drzewka-gdzie-kupic" className="text-2xl font-semibold">Mapa drzewka</h2>
        <p className="mt-1 max-w-prose text-sm text-neutral-300">{nodeCount} węzłów: start od sytuacji, numer OE i weryfikacja, decyzja OE/zamiennik/używana, sklepy PL/EU/USA, RockAuto, wysyłka i odprawa, Amazon, zwroty, czerwone flagi oraz liście zakupu w PL/EU/USA, przez pośrednika, regeneracji, używanej, NOS, eksploatacji, checklisty i złej części.</p>
        <ul className="mt-4 grid gap-2 sm:grid-cols-2">
          {Object.values(GDZIE_NODES).map(node => (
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
        <AccordionSection title="Częste pytania o zakup części">
          <FAQ items={faqItems} />
        </AccordionSection>
        <AccordionSection title="Źródła przewodnika">
          <ul className="list-disc space-y-1.5 pl-5 text-sm text-neutral-300">
            <li>Sklepy PL otwarte {GDZIE_CHECKED}: partusa.pl, usauta.pl, amerpolczesci.pl, czesci-usa.com.pl.</li>
            <li>Sklepy EU otwarte {GDZIE_CHECKED}: us-partscenter.de, american-parts.eu/de, AUTODOC.pl (katalog).</li>
            <li>Sklepy USA otwarte {GDZIE_CHECKED}: Summit Racing Help (wysyłka do Europy), LMC Truck katalog 1988–98, GM Parts Direct katalog OE; Chevrolet support (VIN/numer części).</li>
            <li>RockAuto: komunikat o wstrzymaniu sprzedaży do UE i Irlandii Północnej od 12.08.2026 (PPWR) cytowany publicznie oraz informacja US-Partscenter; wznowienia nie potwierdzono na {GDZIE_CHECKED}.</li>
            <li>Forum gmt400.com (publiczne wątki zakupowe, streszczenie własne): lista części zawieszenia/kierownicy, lampy/grill 97, hydrobooster.</li>
            <li>Numery przykładowe z przewodników gmt400.pl opartych na manualach GM: AC 41-932, GF652/GF626, 131-113, GM 12378396.</li>
            <li>Cło/VAT: wyłącznie zasady ogólne, nie porada podatkowa; stawki sprawdź w oficjalnych źródłach.</li>
          </ul>
        </AccordionSection>
      </div>

      <JsonLd data={jsonLd} />
    </div>
  );
}
