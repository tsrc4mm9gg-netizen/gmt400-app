import type { Metadata } from 'next';
import Link from 'next/link';
import AccordionSection from '../../ui/AccordionSection';
import Breadcrumbs from '../../ui/Breadcrumbs';
import EntryBadges from '../../ui/EntryBadges';
import FAQ from '../../ui/FAQ';
import GuideGraphic from '../../ui/GuideGraphic';
import GuideTree from '../../ui/GuideTree';
import JsonLd from '../../ui/JsonLd';
import { partHref, toolHref } from '../../../lib/guide-tree';
import {
  NAPED_GRAPHICS,
  NAPED_NODES,
  NAPED_PARTS,
  NAPED_START,
  NAPED_TOOLS,
  NAPED_VALUES,
} from '../../../lib/naped-guide';

export const dynamic = 'force-static';
export const revalidate = false;

export const metadata: Metadata = {
  title: 'Napęd 4x4 NVG 246 GMT400 — brak napędu, enkoder, AutoTrak II',
  description: 'Drzewko decyzyjne napędu 4x4 NVG 246 (NP8) GMT400: brak napędu na przód, nie przełącza trybów, SERVICE 4WD, AUTO nie koryguje poślizgu, kody C0300–C0387, silnik i enkoder, płyn AutoTrak II 12378396, różnice NVG 241/243. Wartości z manuala GM 1999 tom 1.',
  alternates: { canonical: 'https://www.gmt400.pl/poradniki/naped-4x4' },
  openGraph: {
    type: 'website',
    locale: 'pl_PL',
    siteName: 'GMT400',
    url: 'https://www.gmt400.pl/poradniki/naped-4x4',
    title: 'Napęd 4x4 NVG 246 GMT400 — przewodnik krok po kroku',
    description: 'Od objawu do rozwiązania: test systemowy ATC, kody C03xx, enkoder P/A/B/C, siłownik mostu, płyn 12378396.',
  },
};

const faqItems = [
  {
    question: 'Jaki płyn do skrzynki NVG 246?',
    answer: 'Tylko Automatic Transfer Case Fluid GM 12378396 (AutoTrak II), ok. 2,3 l do dolnej krawędzi korka wlewowego. Dexron III jest do skrzynek 241 i 243, nie do 246 (tom 1, s. 4-213, 4-234, 4-270).',
  },
  {
    question: 'Dlaczego świeci SERVICE 4WD?',
    answer: 'Bieżący kod w TCCM zapala kontrolkę; przy zapłonie RUN ma świecić ok. 2 s i zgasnąć. Odczytaj kody skanerem, napraw, skasuj i zweryfikuj jazdą z próbą AWD (tom 1, s. 4-291–4-293).',
  },
  {
    question: 'AUTO nie zapina przodu na śliskim — co sprawdzić?',
    answer: 'Czy przedni most zgłasza Locked w AUTO, prędkości wałów w 4WD, kody C0374/C0376 i czujników wałów C0300/C0305 oraz poziom i rodzaj płynu. Tabela manuala rozdziela most, mechanikę i TCCM (tom 1, s. 4-342).',
  },
  {
    question: 'Czym różni się NVG 246 od 243 i 241?',
    answer: '241 (NP2) ma dźwignię ręczną, 243 (NP1) przyciski bez AUTO, a 246 (NP8) przyciski z AUTO 4WD i sprzęgło dociskane silnikiem. Płyny: 241/243 Dexron III, 246 tylko 12378396 (tom 1, s. 4-213, 4-234, 4-270).',
  },
];

export default function NapedGuidePage() {
  const nodeCount = Object.keys(NAPED_NODES).length;
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name: 'Diagnostyka napędu 4x4 NVG 246 GMT400',
    description: metadata.description,
    url: 'https://www.gmt400.pl/poradniki/naped-4x4',
    step: [
      { '@type': 'HowToStep', name: 'Wybierz objaw', text: 'Brak napędu na przód, brak przełączania, SERVICE 4WD, AUTO bez korekcji poślizgu, hałas/wyciek albo brak 4LO.' },
      { '@type': 'HowToStep', name: 'Wykonaj testy z manuala', text: 'Identyfikacja NP8, test systemowy ATC, kody C03xx, enkoder P/A/B/C, czujniki wałów, siłownik mostu, płyn i dane poślizgu.' },
      { '@type': 'HowToStep', name: 'Napraw wskazane źródło', text: 'Silnik/enkoder, płyn, siłownik, czujnik wału, przełącznik, TCCM, uszczelniacze albo mechanika; potem weryfikacja jazdą próbną.' },
    ],
  };

  return (
    <div className="mx-auto min-h-screen max-w-5xl bg-transparent px-4 py-6 pb-28 text-white sm:px-5 sm:py-10">
      <Breadcrumbs items={[{ label: 'Przewodniki', href: '/poradniki' }, { label: 'Napęd 4x4 NVG 246' }]} />

      <header className="premium-card mt-3 p-4 sm:p-6">
        <p className="text-xs font-semibold uppercase tracking-widest text-silver-400">Przewodnik krok po kroku · drzewko decyzyjne</p>
        <h1 className="mt-1 text-3xl font-bold sm:text-4xl">Napęd 4x4 NVG 246 — od objawu do rozwiązania</h1>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-neutral-300">Brak napędu na przód, przyciski migają, świeci SERVICE 4WD albo AUTO nie reaguje na poślizg? Wybierz kafelek objawu i idź procedurą manuala GM — identyfikacją skrzynki, testem systemowym, kodami C03xx i danymi skanera — do rozwiązania. Zakres główny: NVG 246 NP8 z trybem AUTO; różnice względem ręcznej 241 i elektrycznej 243 mają osobny węzeł.</p>
        <div className="mt-3">
          <EntryBadges
            label="Zakres przewodnika Napęd 4x4 NVG 246"
            badges={[
              { label: `Węzły drzewka: ${nodeCount}`, tone: 'accent' },
              { label: 'NVG 246 · RPO NP8 · AUTO 4WD', tone: 'accent' },
              { label: 'Płyn 12378396 · 2,3 l' },
              { label: 'Źródła: manual GM 1999 tom 1' },
            ]}
          />
        </div>
        <ul className="mt-4 flex flex-wrap gap-2 text-xs">
          {[
            ['/poradniki/naped-4x4-np241-np243', 'Przewodnik: NP241/NP243 przed 246'],
            ['/poradniki/hamulce-abs', 'Przewodnik: hamulce i ABS'],
            ['/poradniki/zamiennosc', 'Przewodnik: zamienność części'],
            ['/poradniki/gdzie-kupic', 'Przewodnik: gdzie kupić części'],
            ['/poradniki/felgi-opony', 'Przewodnik: felgi i opony'],
            ['/poradniki/skrzynia-4l60e', 'Przewodnik: skrzynia 4L60-E'],
            ['/skrzynie/4l60-e', 'Karta skrzyni 4L60-E'],
            ['/skrzynie/4l80-e', 'Karta skrzyni 4L80-E'],
            ['/poradniki/rozruch-ladowanie', 'Przewodnik: rozruch i ładowanie'],
            ['/diagnoza', 'Diagnoza objawów'],
            ['/kody-obd', 'Kody OBD i C03xx'],
            ['/narzedzia/rpo', 'Dekoder RPO (NP8/NP1/NP2)'],
            ['/diy/wymiana-czujnika-vss', 'DIY: wymiana czujnika VSS'],
            ['/momenty-dokrecania', 'Momenty dokręcania'],
            ['/pojemnosci', 'Pojemności i płyny'],
            ['/schematy', 'Schematy i bezpieczniki'],
          ].map(([href, label]) => (
            <li key={href}>
              <Link href={href} className="inline-flex min-h-11 items-center rounded-full border border-white/15 bg-white/5 px-3 py-1.5 font-semibold text-neutral-200 transition hover:border-amber-400/60 hover:text-amber-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400">
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </header>

      <div className="mt-6">
        <GuideTree nodes={NAPED_NODES} startId={NAPED_START} parts={NAPED_PARTS} tools={NAPED_TOOLS} graphics={NAPED_GRAPHICS} />
      </div>

      <section aria-labelledby="grafiki-naped-4x4" className="mt-10">
        <h2 id="grafiki-naped-4x4" className="text-2xl font-semibold">Napęd 4x4 na rysunkach technicznych</h2>
        <p className="mt-1 max-w-prose text-sm text-neutral-300">Pięć plansz blueprint: układ napędu z przednim mostem i TCCM, przekrój skrzynki ze sprzęgłem i łańcuchem, silnik z enkoderem P/A/B/C, zasada AUTO i poślizgu wałów oraz porównanie 241/243/246. To schematy poglądowe, nie zdjęcia — legenda pod każdą grafiką.</p>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {Object.values(NAPED_GRAPHICS).map(graphic => (
            <GuideGraphic key={graphic.id} graphic={graphic} />
          ))}
        </div>
      </section>

      <section aria-labelledby="wartosci-naped-4x4" className="mt-10">
        <h2 id="wartosci-naped-4x4" className="text-2xl font-semibold">Wartości zweryfikowane w manualu GM 1999</h2>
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
              {NAPED_VALUES.map(v => (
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
          Pełne tabele: <Link href="/momenty-dokrecania" className="font-semibold text-amber-300 underline underline-offset-2">momenty dokręcania</Link>,{' '}
          <Link href="/pojemnosci" className="font-semibold text-amber-300 underline underline-offset-2">pojemności i płyny</Link>.
        </p>
      </section>

      <section aria-labelledby="czesci-naped-4x4" className="mt-10">
        <h2 id="czesci-naped-4x4" className="text-2xl font-semibold">Części i narzędzia — numery klikalne</h2>
        <p className="mt-1 max-w-prose text-sm text-neutral-300">Kliknij numer części, aby otworzyć wyszukiwanie na Amazonie. Linki afiliacyjne (tag gmt400pl-20) — nie płacisz więcej. Cen i konkretnych produktów (ASIN) nie pokazujemy, bo nie udało się ich zweryfikować w tej sesji; numery płynów pochodzą z manuala, pozostałe części dobieraj po RPO NP8 i VIN.</p>
        <div className="mt-4 rounded-2xl border border-amber-500/30 bg-gradient-to-br from-neutral-900 to-neutral-950 px-4 py-3">
          <ul className="space-y-2.5" data-testid="naped-4x4-parts-all">
            {NAPED_PARTS.map(part => (
              <li key={part.id} className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-neutral-300">
                <a
                  href={partHref(part)}
                  target="_blank"
                  rel="noopener noreferrer sponsored"
                  className="inline-flex min-h-11 items-center gap-1 rounded-lg border border-amber-500/40 bg-amber-600/10 px-3 py-1.5 text-xs font-semibold text-amber-300 transition hover:border-amber-400 hover:bg-amber-600/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400"
                >
                  {part.number} <span aria-hidden="true" className="opacity-60">↗</span>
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
          <ul className="mt-2 flex flex-wrap gap-2" data-testid="naped-4x4-tools-all">
            {NAPED_TOOLS.map(tool => (
              <li key={tool.name}>
                <a
                  href={toolHref(tool)}
                  target="_blank"
                  rel="noopener noreferrer sponsored"
                  title={tool.note}
                  className="inline-flex min-h-11 items-center gap-1 rounded-lg border border-amber-500/40 bg-amber-600/10 px-3 py-1.5 text-xs font-semibold text-amber-300 transition hover:border-amber-400 hover:bg-amber-600/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400"
                >
                  {tool.name} <span aria-hidden="true" className="opacity-60">↗</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="mapa-drzewka-naped-4x4" className="mt-10">
        <h2 id="mapa-drzewka-naped-4x4" className="text-2xl font-semibold">Mapa drzewka</h2>
        <p className="mt-1 max-w-prose text-sm text-neutral-300">{nodeCount} węzłów: wejście od objawu, gałęzie braku napędu, przełączania, kontrolki SERVICE, AUTO i poślizgu, hałasu/wycieku oraz 4LO, testy identyfikacji, systemowy, mapy kodów, enkodera, czujników wałów, siłownika mostu, przełącznika, płynu, poślizgu, mechaniki, zasilania i różnic 241/243/246 oraz liście rozwiązań od silnika enkodera po weryfikację.</p>
        <ul className="mt-4 grid gap-2 sm:grid-cols-2">
          {Object.values(NAPED_NODES).map(node => (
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
        <AccordionSection title="Częste pytania o napęd 4x4 NVG 246">
          <FAQ items={faqItems} />
        </AccordionSection>
        <AccordionSection title="Źródła przewodnika">
          <ul className="list-disc space-y-1.5 pl-5 text-sm text-neutral-300">
            <li>Manual serwisowy GM 1999 C/K Truck, tom 1 (GMT/99-CK-1), rozdział Driveline/Axle — NVG 241 s. 4-213, NVG 243 s. 4-234, lampki i złącze 243 s. 4-255, NVG 246: specyfikacje i płyn s. 4-270, dane skanera s. 4-271–4-272, komponenty i masy s. 4-278–4-283, złącza silnika s. 4-289, złącza i usterki przerywane s. 4-290, test systemowy i kody s. 4-291–4-293, C0374/C0376 s. 4-326–4-327, przedni most s. 4-334–4-339, przełącznik i lampki s. 4-340–4-348, brak korekcji poślizgu s. 4-342, kontrolka SERVICE s. 4-349–4-352, mechanika s. 4-353, wymiana płynu s. 4-354, silnik/enkoder s. 4-361–4-362, przełącznik s. 4-362, opis działania s. 4-365.</li>
            <li>Rozbieżności manuala oznaczone w treści: korki skrzynki 20 N·m w tabeli s. 4-270 i 47 N·m w procedurze s. 4-354; śruby silnika/enkodera 37 N·m w tabeli i 25 N·m w procedurze s. 4-361.</li>
            <li>Części dobierane po RPO NP8 i numerach płynów z manuala (12378396 dla 246, 12346143 dla 241/243); konkretne numery katalogowe zamienników do zweryfikowania po VIN — bez wymyślonych numerów.</li>
            <li>Uwagi eksploatacyjne (4HI na suchym asfalcie, holowanie w neutral, różne obwody opon przy C0376) oznaczone jako zasady do potwierdzenia w instrukcji obsługi i pomiarem.</li>
          </ul>
        </AccordionSection>
      </div>

      <JsonLd data={jsonLd} />
    </div>
  );
}
