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
  HAMULCE_GRAPHICS,
  HAMULCE_NODES,
  HAMULCE_PARTS,
  HAMULCE_START,
  HAMULCE_TOOLS,
  HAMULCE_VALUES,
} from '../../../lib/hamulce-guide';

export const dynamic = 'force-static';
export const revalidate = false;

import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Hamulce i ABS GMT400 — miękki pedał, odpowietrzanie, kody C0xxx',
  description: 'Hamulce i ABS GMT400: miękki i opadający pedał, kontrolki BRAKE/ABS, ABS bleed, kody C0221–C0288, modulator BPMV, bębny, postojowy. Manual GM 1999.',
  alternates: { canonical: 'https://www.gmt400.pl/poradniki/hamulce-abs' },
  openGraph: {
    type: 'website',
    locale: 'pl_PL',
    siteName: 'GMT400',
    url: 'https://www.gmt400.pl/poradniki/hamulce-abs',
    title: 'Hamulce i ABS GMT400 — przewodnik krok po kroku',
    description: 'Od objawu do rozwiązania: skok pedału 80/110 mm, odpowietrzanie prawy tył–lewy przód, ABS bleed, kody C0xxx, DOT 3.',
  },
}, { path: '/poradniki/hamulce-abs', type: 'article' });

const faqItems = [
  {
    question: 'Dlaczego pedał hamulca jest miękki i ma duży skok?',
    answer: 'Manual sprawdza po kolei okładziny, tarcze, regulację bębnów, wycieki, pompę hamulcową, powietrze w układzie i zanieczyszczenie płynu (tom 1, s. 5-18–5-19). Skok przy sile 455 N ma być maks. 80 mm przy serwie vacuum i 110 mm przy hydroboost (s. 5-17).',
  },
  {
    question: 'Jaka jest kolejność odpowietrzania hamulców GMT400?',
    answer: 'Prawy tył, lewy tył, prawy przód, lewy przód; 15 s przerwy między ruchami pedału, odpowietrzniki 13 N·m. Gdy powietrze jest w modulatorze ABS, najpierw ABS bleed dwuosobowy i Automated Bleed skanerem (tom 1, s. 5-65, 5-251).',
  },
  {
    question: 'Jaki płyn hamulcowy do GMT400?',
    answer: 'DOT 3, fabrycznie Delco Supreme 11 GM 12377967 lub równoważny, tylko nowy z zamkniętego opakowania. Płynu wspomagania nie wolno mieszać z DOT 3 — niszczy uszczelki (tom 1, s. 5-64, 5-82–5-84).',
  },
  {
    question: 'Świeci ABS — czy mogę jeździć i jak odczytać kody?',
    answer: 'Przy usterce ABS jest wyłączony, hamulec zasadniczy zwykle działa, ale naprawę zrób szybko. Kody C0xxx odczytasz i skasujesz tylko skanerem; nie ma flash codes, a odłączenie akumulatora kodów nie kasuje (tom 1, s. 5-176).',
  },
];

export default function HamulceGuidePage() {
  const nodeCount = Object.keys(HAMULCE_NODES).length;
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'HowTo', author: { '@type': 'Organization', '@id': 'https://www.gmt400.pl/#organization', name: 'Redakcja GMT400.pl', url: 'https://www.gmt400.pl/o-projekcie' }, publisher: { '@type': 'Organization', '@id': 'https://www.gmt400.pl/#organization', name: 'Redakcja GMT400.pl', url: 'https://www.gmt400.pl/o-projekcie' }, 
    name: 'Diagnostyka hamulców i ABS GMT400',
    description: metadata.description,
    url: 'https://www.gmt400.pl/poradniki/hamulce-abs',
    step: [
      { '@type': 'HowToStep', name: 'Wybierz objaw', text: 'Miękki pedał, opadanie pedału, kontrolki BRAKE/ABS, twardy pedał, ściąganie albo postojowy.' },
      { '@type': 'HowToStep', name: 'Wykonaj pomiary z manuala', text: 'Skok pedału przy 455 N, oględziny wycieków, odpowietrzanie i ABS bleed, kody C0xxx skanerem, rezystancja czujników kół.' },
      { '@type': 'HowToStep', name: 'Napraw wskazane źródło', text: 'Płyn, pompa, przewody, zaciski i bębny, czujnik, EBCM/BPMV, serwo albo linki; potem weryfikacja próbą drogową.' },
    ],
  };

  return (
    <div className="mx-auto min-h-screen max-w-5xl bg-transparent px-4 py-6 pb-28 text-white sm:px-5 sm:py-10">
      <Breadcrumbs items={[{ label: 'Przewodniki', href: '/poradniki' }, { label: 'Hamulce i ABS' }]} />

      <header className="premium-card mt-3 p-4 sm:p-6">
        <p className="text-xs font-semibold uppercase tracking-widest text-silver-400">Przewodnik krok po kroku · drzewko decyzyjne</p>
        <h1 className="mt-1 text-3xl font-bold sm:text-4xl">Hamulce i ABS — od objawu do rozwiązania</h1>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-neutral-300">Miękki pedał, pedał opada pod naciskiem, świeci BRAKE albo ABS, ściąga przy hamowaniu albo postojowy nie trzyma? Wybierz kafelek objawu i idź pomiarami z manuala GM — skokiem pedału, oględzinami wycieków, odpowietrzaniem i kodami C0xxx — do rozwiązania. Zakres: ABS 4WAL trzyczujnikowy, tarcze przód, bębny lub tarcze tył, serwo vacuum (JB) albo hydroboost (JD). Treść ogólna dla modelu, nie diagnoza konkretnego auta.</p>
        <div className="mt-3">
          <EntryBadges
            label="Zakres przewodnika Hamulce i ABS"
            badges={[
              { label: `Węzły drzewka: ${nodeCount}`, tone: 'accent' },
              { label: 'ABS 4WAL · 3 czujniki', tone: 'accent' },
              { label: 'DOT 3 GM 12377967 · układy JB/JD' },
              { label: 'Źródła: manual GM 1999 tom 1' },
            ]}
          />
        </div>
        <ul className="mt-4 flex flex-wrap gap-2 text-xs">
          {[
            ['/poradniki/naped-4x4', 'Przewodnik: napęd 4x4 NVG 246'],
            ['/poradniki/wnetrze', 'Przewodnik: wnętrze'],
            ['/poradniki/zamiennosc', 'Przewodnik: zamienność części'],
            ['/poradniki/felgi-opony', 'Przewodnik: felgi i opony'],
            ['/poradniki/skrzynia-4l60e', 'Przewodnik: skrzynia 4L60-E'],
            ['/poradniki/rozruch-ladowanie', 'Przewodnik: rozruch i ładowanie'],
            ['/poradniki/zaplon', 'Przewodnik: zapłon'],
            ['/poradniki/paliwo-csfi', 'Przewodnik: paliwo CSFI'],
            ['/diagnoza', 'Diagnoza objawów'],
            ['/kody-obd', 'Kody OBD i C0xxx'],
            ['/diy/odpowietrzanie-hamulcow', 'DIY: odpowietrzanie hamulców'],
            ['/diy/wymiana-klockow-hamulcowych', 'DIY: wymiana klocków'],
            ['/diy/wymiana-czujnika-abs', 'DIY: wymiana czujnika ABS'],
            ['/momenty-dokrecania', 'Momenty dokręcania'],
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
        <GuideTree nodes={HAMULCE_NODES} startId={HAMULCE_START} parts={HAMULCE_PARTS} tools={HAMULCE_TOOLS} graphics={HAMULCE_GRAPHICS} />
      </div>

      <section aria-labelledby="grafiki-hamulce-abs" className="mt-10">
        <h2 id="grafiki-hamulce-abs" className="text-2xl font-semibold">Hamulce i ABS na rysunkach technicznych</h2>
        <p className="mt-1 max-w-prose text-sm text-neutral-300">Pięć plansz blueprint: układ hamulcowy z serwem i EHCU, modulator BPMV z trzema kanałami, kolejność odpowietrzania, czujnik prędkości koła oraz bęben z hamulcem postojowym. To schematy poglądowe, nie zdjęcia — legenda pod każdą grafiką.</p>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {Object.values(HAMULCE_GRAPHICS).map(graphic => (
            <GuideGraphic key={graphic.id} graphic={graphic} />
          ))}
        </div>
      </section>

      <section aria-labelledby="wartosci-hamulce-abs" className="mt-10">
        <h2 id="wartosci-hamulce-abs" className="text-2xl font-semibold">Wartości zweryfikowane w manualu GM 1999</h2>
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
              {HAMULCE_VALUES.map(v => (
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

      <section aria-labelledby="czesci-hamulce-abs" className="mt-10">
        <h2 id="czesci-hamulce-abs" className="text-2xl font-semibold">Części i narzędzia — numery klikalne</h2>
        <p className="mt-1 max-w-prose text-sm text-neutral-300">Kliknij numer części, aby otworzyć produkt albo wyszukiwanie na Amazonie. Linki do Amazon.de (tag afiliacyjny tylko po ustawieniu go dla rynku DE) — gdy tag jest aktywny, nie płacisz więcej, prowizja wspiera gmt400.pl. Cen nie pokazujemy. Konkretny produkt (ASIN) podajemy tylko dla pompy ACDelco 18M1492 i tylko dla wariantu vacuum JB5/JB6; pozostałe części dobieraj po układzie JB/JD, RPO i VIN.</p>
        <div className="mt-4 rounded-2xl border border-amber-500/30 bg-gradient-to-br from-neutral-900 to-neutral-950 px-4 py-3">
          <ul className="space-y-2.5" data-testid="hamulce-abs-parts-all">
            {HAMULCE_PARTS.map(part => (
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
          <ul className="mt-2 flex flex-wrap gap-2" data-testid="hamulce-abs-tools-all">
            {HAMULCE_TOOLS.map(tool => (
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

      <section aria-labelledby="mapa-drzewka-hamulce-abs" className="mt-10">
        <h2 id="mapa-drzewka-hamulce-abs" className="text-2xl font-semibold">Mapa drzewka</h2>
        <p className="mt-1 max-w-prose text-sm text-neutral-300">{nodeCount} węzłów: wejście od objawu, gałęzie miękkiego i opadającego pedału, kontrolek, twardego pedału, ściągania i postojowego, testy skoku, pompy, wycieków, odpowietrzania ręcznego, ciśnieniowego i ABS bleed, kody czujników i modulatora, wspomaganie, bębny i regulacja postojowego oraz liście rozwiązań od płynu po weryfikację bezpieczeństwa.</p>
        <ul className="mt-4 grid gap-2 sm:grid-cols-2">
          {Object.values(HAMULCE_NODES).map(node => (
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
        <AccordionSection title="Częste pytania o hamulce i ABS">
          <FAQ items={faqItems} />
        </AccordionSection>
        <AccordionSection title="Źródła przewodnika">
          <ul className="list-disc space-y-1.5 pl-5 text-sm text-neutral-300">
            <li>Manual serwisowy GM 1999 C/K Truck, tom 1 (GMT/99-CK-1), rozdział Brakes — układy JB/JD i momenty s. 5-5, kontrola wstępna s. 5-13, kontrolka BRAKE s. 5-14, skok pedału i wycieki s. 5-17, tabele objawów s. 5-18–5-22, diagnostyka pompy i przewodów s. 5-46, bench bleeding s. 5-57, przewody s. 5-61, odpowietrzanie s. 5-64–5-67, opis pompy/zaworu/płynu/serw s. 5-82–5-84, bębny s. 5-141, postojowy s. 5-160–5-163, ABS: momenty s. 5-164, autodiagnostyka s. 5-176, test systemowy s. 5-181–5-183, czujniki s. 5-184–5-185, ABS bleed s. 5-251, EBCM/BPMV s. 5-252–5-254, opis ABS s. 5-267–5-269.</li>
            <li>Rozbieżność manuala oznaczona w treści: adaptery rurek BPMV 31 N·m w tabeli s. 5-164, ale 30 N·m w procedurze s. 5-254.</li>
            <li>Części dobierane po układzie JB/JD i parametrach z manuala (płyn DOT 3 GM 12377967, rozmiary tarcz i bębnów); konkretne numery katalogowe zamienników do zweryfikowania po VIN — bez wymyślonych numerów.</li>
            <li>Uwagi warsztatowe (pompowanie pedału jako wskazówka powietrza, spuchnięty wąż jako zawór zwrotny) oznaczone w treści jako hipotezy do potwierdzenia pomiarem.</li>
          </ul>
        </AccordionSection>
      </div>

      <JsonLd data={jsonLd} />
    </div>
  );
}
