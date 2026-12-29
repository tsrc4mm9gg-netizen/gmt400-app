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
  WNETRZE_GRAPHICS,
  WNETRZE_NODES,
  WNETRZE_PARTS,
  WNETRZE_START,
  WNETRZE_TOOLS,
  WNETRZE_VALUES,
} from '../../../lib/wnetrze-guide';

export const dynamic = 'force-static';
export const revalidate = false;

import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Wnętrze GMT400 — pęknięta deska, kolor RPO, fotele, tapicerka',
  description: 'Wnętrze GMT400: pęknięta deska (DashSkin/Coverlay, LMC 39-2442), generacje 88–94/95–96/97–99, poduszka, kolor ze SPID/RPO, fotele, dywan.',
  alternates: { canonical: 'https://www.gmt400.pl/poradniki/wnetrze' },
  openGraph: {
    type: 'website',
    locale: 'pl_PL',
    siteName: 'GMT400',
    url: 'https://www.gmt400.pl/poradniki/wnetrze',
    title: 'Wnętrze GMT400 — pęknięta deska, kolor RPO, fotele, tapicerka | GMT400',
    description: 'Od generacji deski i kodu trim ze SPID do finału: nakładka, wymiana deski z SIR, fotele, panele, podsufitka i dywan.',
  },
}, { path: '/poradniki/wnetrze', type: 'article' });

const faqItems = [
  {
    question: 'Nakładka na deskę czy wymiana całej deski?',
    answer: 'Nakładka formowana (DashSkin/Coverlay) klejona silikonem sprawdza się, gdy podstawa i mocowania deski są całe. Przy kruszeniu plastiku, ubytkach i połamanych mocowaniach zostaje nowa deska LMC 39-2442/39-2443 albo używana z tej samej generacji: 88–94, 95–96 albo 97–99 z poduszką pasażera.',
  },
  {
    question: 'Czy deska 95–96 pasuje do auta 97–99?',
    answer: 'Nie wprost: od 1997 prawa strona deski kryje moduł poduszki pasażera, więc deska i nakładka muszą być w wersji 97–99. Wg planu poradnika LMC 39-2443 to właśnie 97–99; dostępność sprawdzaj na bieżąco.',
  },
  {
    question: 'Jak ustalić kolor wnętrza i co z kodem 52I?',
    answer: 'Kod trim odczytaj z naklejki SPID w schowku i sprawdź w dekoderze RPO. Kod 52I jest niejednoznaczny w źródłach wtórnych (light vs medium neutral), więc oznaczamy go jako niepewny — kolor zamawiaj dopiero po porównaniu próbki na mało wyblakłym elemencie.',
  },
  {
    question: 'Czy przy demontażu deski trzeba wyłączać poduszki?',
    answer: 'Tak. Moduł SDM trzyma energię rezerwową do 10 minut po odłączeniu zasilania. Manual GM 1999 każe wyłączyć SIR procedurą: koła prosto, zapłon OFF, kluczyk wyjęty, bezpiecznik AIR BAG wyjęty i żółte złącza u podstawy kolumny rozpięte (tom 4, s. 9-120). Po montażu kontrolka AIR BAG ma mignąć 7 razy i zgasnąć.',
  },
];

export default function WnetrzeGuidePage() {
  const nodeCount = Object.keys(WNETRZE_NODES).length;
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'HowTo', author: { '@type': 'Organization', '@id': 'https://www.gmt400.pl/#organization', name: 'Redakcja GMT400.pl', url: 'https://www.gmt400.pl/o-projekcie' }, publisher: { '@type': 'Organization', '@id': 'https://www.gmt400.pl/#organization', name: 'Redakcja GMT400.pl', url: 'https://www.gmt400.pl/o-projekcie' }, 
    name: 'Naprawa wnętrza GMT400: deska, fotele, tapicerka',
    description: metadata.description,
    url: 'https://www.gmt400.pl/poradniki/wnetrze',
    step: [
      { '@type': 'HowToStep', name: 'Ustal generację i kolor', text: 'Generacja deski 88–94/95–96/97–99 oraz kod trim ze SPID w schowku; 52I tylko z próbką.' },
      { '@type': 'HowToStep', name: 'Wybierz zakres naprawy', text: 'Nakładka, naprawa miejscowa, nowa deska LMC albo używana; fotele, panele, podsufitka i dywan wg objawów.' },
      { '@type': 'HowToStep', name: 'Zamontuj z momentami GM', text: 'SIR wyłączony procedurą, śruby deski 2/20 N·m, fotele i pasy 55 N·m, kontrolka AIR BAG miga 7 razy i gaśnie.' },
    ],
  };

  return (
    <div className="mx-auto min-h-screen max-w-5xl bg-transparent px-4 py-6 pb-28 text-white sm:px-5 sm:py-10">
      <Breadcrumbs items={[{ label: 'Przewodniki', href: '/poradniki' }, { label: 'Wnętrze' }]} />

      <header className="premium-card mt-3 p-4 sm:p-6">
        <p className="text-xs font-semibold uppercase tracking-widest text-silver-400">Przewodnik krok po kroku · drzewko decyzyjne</p>
        <h1 className="mt-1 text-3xl font-bold sm:text-4xl">Wnętrze — deska, fotele i tapicerka krok po kroku</h1>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-neutral-300">Pęknięta deska, nieznany kolor wnętrza, zapadnięty fotel, opadająca podsufitka albo skrzypienia? Wybierz kafelek i idź od generacji deski i kodu trim ze SPID, przez demontaż z bezpieczeństwem SIR, do finału z momentami z manuala. Kod 52I oznaczamy jako niepewny.</p>
        <div className="mt-3">
          <EntryBadges
            label="Zakres przewodnika Wnętrze"
            badges={[
              { label: `Węzły drzewka: ${nodeCount}`, tone: 'accent' },
              { label: 'Deska 88–94 · 95–96 · 97–99', tone: 'accent' },
              { label: 'Fotele i pasy 55 N·m · SIR 9-120' },
              { label: 'Źródła: manual GM 1999 tom 4 + forum' },
            ]}
          />
        </div>
        <ul className="mt-4 flex flex-wrap gap-2 text-xs">
          {[
            ['/narzedzia/rpo', 'Dekoder RPO'],
            ['/modele', 'Modele GMT400'],
            ['/kody-obd', 'Kody błędów (SIR: kody B)'],
            ['/poradniki/rozruch-ladowanie', 'Przewodnik: rozruch i ładowanie'],
            ['/poradniki/hvac', 'Przewodnik: HVAC'],
            ['/poradniki/drzwi', 'Przewodnik: opadające drzwi'],
            ['/poradniki/wycieraczki', 'Przewodnik: wycieraczki (manetka)'],
            ['/poradniki/korozja-progow', 'Przewodnik: korozja progów'],
            ['/poradniki/zamiennosc', 'Przewodnik: zamienność części'],
            ['/momenty-dokrecania', 'Momenty dokręcania'],
            ['/diagnoza', 'Diagnoza objawów'],
            ['/usterki', 'Baza usterek'],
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
        <GuideTree nodes={WNETRZE_NODES} startId={WNETRZE_START} parts={WNETRZE_PARTS} tools={WNETRZE_TOOLS} graphics={WNETRZE_GRAPHICS} />
      </div>

      <section aria-labelledby="grafiki-wnetrze" className="mt-10">
        <h2 id="grafiki-wnetrze" className="text-2xl font-semibold">Wnętrze na rysunkach technicznych</h2>
        <p className="mt-1 max-w-prose text-sm text-neutral-300">Cztery plansze blueprint bez napisów na rysunku: deska w widoku rozstrzelonym, przekrój fotela, panel drzwi z folią wodną oraz podsufitka i dywan w przekroju kabiny. Legenda w HTML pod każdą grafiką.</p>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {Object.values(WNETRZE_GRAPHICS).map(graphic => (
            <GuideGraphic key={graphic.id} graphic={graphic} />
          ))}
        </div>
      </section>

      <section aria-labelledby="wartosci-wnetrze" className="mt-10">
        <h2 id="wartosci-wnetrze" className="text-2xl font-semibold">Wartości i momenty z manuala GM 1999 tom 4</h2>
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
              {WNETRZE_VALUES.map(v => (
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
          Pełna tabela: <Link href="/momenty-dokrecania" className="font-semibold text-amber-300 underline underline-offset-2">momenty dokręcania</Link>.
        </p>
      </section>

      <section aria-labelledby="czesci-wnetrze" className="mt-10">
        <h2 id="czesci-wnetrze" className="text-2xl font-semibold">Części i narzędzia — numery klikalne</h2>
        <p className="mt-1 max-w-prose text-sm text-neutral-300">Kliknij numer części, aby otworzyć wyszukiwanie na Amazonie. Linki do Amazon.de (tag afiliacyjny tylko po ustawieniu go dla rynku DE) — gdy tag jest aktywny, nie płacisz więcej. Cen i konkretnych produktów (ASIN) nie pokazujemy, bo nie udało się ich zweryfikować w tej sesji; numery LMC 39-2442/39-2443 pochodzą z planu poradnika i wymagają potwierdzenia generacji oraz dostępności.</p>
        <div className="mt-4 rounded-2xl border border-amber-500/30 bg-gradient-to-br from-neutral-900 to-neutral-950 px-4 py-3">
          <ul className="space-y-2.5" data-testid="wnetrze-parts-all">
            {WNETRZE_PARTS.map(part => (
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
          <ul className="mt-2 flex flex-wrap gap-2" data-testid="wnetrze-tools-all">
            {WNETRZE_TOOLS.map(tool => (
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

      <section aria-labelledby="mapa-drzewka-wnetrze" className="mt-10">
        <h2 id="mapa-drzewka-wnetrze" className="text-2xl font-semibold">Mapa drzewka</h2>
        <p className="mt-1 max-w-prose text-sm text-neutral-300">{nodeCount} węzłów: deska i jej generacje, kolor ze SPID, fotele, panele, podsufitka, dywan, wilgoć, skrzypienia i czyszczenie; testy generacji, uszkodzenia, demontażu z SIR, SPID, pianki, elektryki, panelu, podsufitki, dywanu, wilgoci, skrzypień i czyszczenia oraz liście rozwiązań.</p>
        <ul className="mt-4 grid gap-2 sm:grid-cols-2">
          {Object.values(WNETRZE_NODES).map(node => (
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
        <AccordionSection title="Częste pytania o wnętrze">
          <FAQ items={faqItems} />
        </AccordionSection>
        <AccordionSection title="Źródła przewodnika">
          <ul className="list-disc space-y-1.5 pl-5 text-sm text-neutral-300">
            <li>Manual serwisowy GM 1999 C/K Truck, tom 4: deska IP Carrier s. 8-686–8-693, obracanie deski s. 8-683–8-685, SIR s. 9-120–9-121 i 9-151–9-153, panel drzwi i folia wodna s. 8-1068–8-1072, fotele s. 8-1135, 8-1159–8-1167, 8-1174–8-1185, dywan s. 8-1287–8-1291, podsufitka s. 8-1294–8-1297, czyszczenie s. 8-1326–8-1328, skrzypienia s. 8-892, pasy s. 9-3.</li>
            <li>Plan poradników GMT400 sekcja 8: cztery opcje deski, numery LMC 39-2442/39-2443 (39-2443 dla 97–99, 9.11.2026 niedostępna), marki Coverlay/DashSkin i Coverking/CalTrend, kod 52I do weryfikacji.</li>
            <li>Prasa i producenci (streszczone własnymi słowami): <a href="https://pistonspr.com/news/story/why-every-obs-dash-cracks-the-gmt400-dashboard-problem" target="_blank" rel="noopener noreferrer" className="font-semibold text-amber-300 underline underline-offset-2">Pistons News o pękaniu desek GMT400</a> oraz <a href="https://dashskin.com/blogs/news/how-to-install-a-dashskin-on-your-95-96-chevy-and-gm-trucks-and-suvs" target="_blank" rel="noopener noreferrer" className="font-semibold text-amber-300 underline underline-offset-2">instrukcja DashSkin 95–96</a>.</li>
            <li>Forum gmt400.com (opinie właścicieli, streszczone własnymi słowami): <a href="https://www.gmt400.com/threads/dash-replacement.17137/" target="_blank" rel="noopener noreferrer" className="font-semibold text-amber-300 underline underline-offset-2">wymiana deski 95+ i różnica 97+ z poduszką</a>.</li>
            <li>Niepewności oznaczone w treści: kod koloru 52I (light vs medium neutral), dostępność deski LMC 39-2443 oraz konfiguracja poduszki pasażera w ciężkich wersjach — rozstrzyga próbka, katalog i wyposażenie konkretnego auta.</li>
            <li>Grafiki to własne schematy blueprint SVG bez napisów na rysunku; legenda jest w HTML. Narzędzie generowania obrazów nie było użyte.</li>
          </ul>
        </AccordionSection>
      </div>

      <JsonLd data={jsonLd} />
    </div>
  );
}
