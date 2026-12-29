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
  HVAC_GRAPHICS,
  HVAC_NODES,
  HVAC_PARTS,
  HVAC_START,
  HVAC_TOOLS,
  HVAC_VALUES,
} from '../../../lib/hvac-guide';

export const dynamic = 'force-static';
export const revalidate = false;

import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'HVAC GMT400 — siłowniki klap, nagrzewnica, parownik, dmuchawa',
  description: 'HVAC GMT400: klikanie pod deską, siłowniki klap, powietrze tylko na szybę, brak ogrzewania/klimy, dmuchawa, nagrzewnica, parownik, tylny układ C69.',
  alternates: { canonical: 'https://www.gmt400.pl/poradniki/hvac' },
  openGraph: {
    type: 'website',
    locale: 'pl_PL',
    siteName: 'GMT400',
    url: 'https://www.gmt400.pl/poradniki/hvac',
    title: 'HVAC GMT400 — siłowniki klap, nagrzewnica, parownik | GMT400',
    description: 'Od klikania pod deską do finału: który siłownik, test ogrzewania i klimy, dmuchawa, nagrzewnica i parownik.',
  },
}, { path: '/poradniki/hvac', type: 'article' });

const faqItems = [
  {
    question: 'Klika pod deską — który siłownik wymienić?',
    answer: 'Zlokalizuj dźwięk: przy pedale gazu to tryb, w środku deski temperatura, nad dmuchawą przy schowku recyrkulacja. Klikanie przy zmianie trybu, temperatury albo recyrkulacji zwykle oznacza pękniętą zębatkę siłownika. Przed zakupem odepnij wtyczkę i zmierz zasilanie, żeby nie wymienić panelu w ciemno.',
  },
  {
    question: 'Czy Dorman 604-107 pasuje do wszystkich trzech siłowników?',
    answer: 'Nie zakładaj tego. Katalogi wtórne podają 604-107 dla trybu i temperatury głównie 1995–1999, a relacje właścicieli co do recyrkulacji są sprzeczne: część podaje ten sam numer, część inne, 3-pinowe złącze recirc. Rozstrzyga liczba pinów i kształt złącza starego siłownika.',
  },
  {
    question: 'Czy nagrzewnicę wymienię bez zdejmowania deski?',
    answer: 'Właściciele GMT400 wymieniają ją od dołu po zdjęciu dolnej pokrywy skrzyni, bez pełnego demontażu deski. Procedura GM 1999 odchyla deskę i wyjmuje skrzynię do grodzi, co daje pewniejszy dostęp do uszczelnień. Parownik to inna skala pracy: deska, skrzynia i wcześniejszy odzysk czynnika w serwisie.',
  },
  {
    question: 'Czy mogę sam dobić czynnik klimatyzacji?',
    answer: 'Nie. Odzysk, próba szczelności, próżnia i napełnianie wagą należą do serwisu z uprawnieniami i stacją. Samodzielnie diagnozuj elektrykę, siłowniki, dmuchawę i przepływ powietrza; dobijanie bez znalezienia wycieku nie naprawia układu.',
  },
];

export default function HvacGuidePage() {
  const nodeCount = Object.keys(HVAC_NODES).length;
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'HowTo', author: { '@type': 'Organization', '@id': 'https://www.gmt400.pl/#organization', name: 'Redakcja GMT400.pl', url: 'https://www.gmt400.pl/o-projekcie' }, publisher: { '@type': 'Organization', '@id': 'https://www.gmt400.pl/#organization', name: 'Redakcja GMT400.pl', url: 'https://www.gmt400.pl/o-projekcie' }, 
    name: 'Diagnostyka HVAC GMT400: siłowniki klap, nagrzewnica, parownik',
    description: metadata.description,
    url: 'https://www.gmt400.pl/poradniki/hvac',
    step: [
      { '@type': 'HowToStep', name: 'Nazwij objaw', text: 'Klikanie, rozkład powietrza, brak ciepła, brak zimna, słaby nawiew albo zapach.' },
      { '@type': 'HowToStep', name: 'Zmierz przed wymianą', text: 'Wskaźnik siłownika i napięcia, węże nagrzewnicy, temperatura nawiewu, cykle sprężarki, biegi dmuchawy.' },
      { '@type': 'HowToStep', name: 'Napraw i przetestuj', text: 'Siłownik z samopozycjonowaniem, nagrzewnica z odpowietrzeniem, obieg klimy tylko w serwisie.' },
    ],
  };

  return (
    <div className="mx-auto min-h-screen max-w-5xl bg-transparent px-4 py-6 pb-28 text-white sm:px-5 sm:py-10">
      <Breadcrumbs items={[{ label: 'Przewodniki', href: '/poradniki' }, { label: 'HVAC' }]} />

      <header className="premium-card mt-3 p-4 sm:p-6">
        <p className="text-xs font-semibold uppercase tracking-widest text-silver-400">Przewodnik krok po kroku · drzewko decyzyjne</p>
        <h1 className="mt-1 text-3xl font-bold sm:text-4xl">HVAC — siłowniki klap, nagrzewnica i parownik krok po kroku</h1>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-neutral-300">Klika pod deską, powietrze leci tylko na szybę, nie grzeje, nie chłodzi albo dmuchawa działa tylko na najwyższym biegu? Wybierz kafelek i idź od objawu przez pomiary do konkretnego siłownika, nagrzewnicy, parownika albo rezystora. Czynnik chłodniczy zostaje dla serwisu z uprawnieniami.</p>
        <div className="mt-3">
          <EntryBadges
            label="Zakres przewodnika HVAC"
            badges={[
              { label: `Węzły drzewka: ${nodeCount}`, tone: 'accent' },
              { label: 'Tryb · temperatura · recyrkulacja', tone: 'accent' },
              { label: 'Nagrzewnica · parownik · dmuchawa' },
              { label: 'Źródła: manual GM 1999 tom 1 + forum' },
            ]}
          />
        </div>
        <ul className="mt-4 flex flex-wrap gap-2 text-xs">
          {[
            ['/poradniki/chlodzenie', 'Przewodnik: chłodzenie silnika'],
            ['/poradniki/wnetrze', 'Przewodnik: wnętrze i deska'],
            ['/diy/wymiana-silnika-dmuchawy', 'DIY: wymiana silnika dmuchawy'],
            ['/poradniki/zamiennosc', 'Przewodnik: zamienność części'],
            ['/poradniki/gdzie-kupic', 'Przewodnik: gdzie kupić części'],
            ['/diagnoza', 'Diagnoza objawów'],
            ['/usterki', 'Baza usterek'],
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
        <GuideTree nodes={HVAC_NODES} startId={HVAC_START} parts={HVAC_PARTS} tools={HVAC_TOOLS} graphics={HVAC_GRAPHICS} />
      </div>

      <section aria-labelledby="grafiki-hvac" className="mt-10">
        <h2 id="grafiki-hvac" className="text-2xl font-semibold">HVAC na rysunkach technicznych</h2>
        <p className="mt-1 max-w-prose text-sm text-neutral-300">Cztery plansze blueprint bez napisów na rysunku: skrzynia HVAC z dmuchawą i rdzeniami, mapa trzech siłowników pod deską, obieg klimatyzacji CCOT oraz nagrzewnica i parownik w widoku rozstrzelonym. Legenda w HTML pod każdą grafiką.</p>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {Object.values(HVAC_GRAPHICS).map(graphic => (
            <GuideGraphic key={graphic.id} graphic={graphic} />
          ))}
        </div>
      </section>

      <section aria-labelledby="wartosci-hvac" className="mt-10">
        <h2 id="wartosci-hvac" className="text-2xl font-semibold">Wartości i momenty z manuala GM 1999 tom 1</h2>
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
              {HVAC_VALUES.map(v => (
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
          Pełna tabela: <Link href="/momenty-dokrecania" className="font-semibold text-amber-300 underline underline-offset-2">momenty dokręcania</Link>
          {' · '}<Link href="/pojemnosci" className="font-semibold text-amber-300 underline underline-offset-2">pojemności i płyny</Link>.
        </p>
      </section>

      <section aria-labelledby="czesci-hvac" className="mt-10">
        <h2 id="czesci-hvac" className="text-2xl font-semibold">Części i narzędzia — numery klikalne</h2>
        <p className="mt-1 max-w-prose text-sm text-neutral-300">Kliknij numer części, aby otworzyć produkt albo wyszukiwanie na Amazonie. Linki do Amazon.de (tag afiliacyjny tylko po ustawieniu go dla rynku DE) — gdy tag jest aktywny, nie płacisz więcej, prowizja wspiera gmt400.pl. Cen nie pokazujemy. Konkretny produkt (ASIN) tylko dla siłownika Dorman 604-107; pozostałe numery wymagają potwierdzenia rocznika, pozycji i złącza.</p>
        <div className="mt-4 rounded-2xl border border-amber-500/30 bg-gradient-to-br from-neutral-900 to-neutral-950 px-4 py-3">
          <ul className="space-y-2.5" data-testid="hvac-parts-all">
            {HVAC_PARTS.map(part => (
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
          <ul className="mt-2 flex flex-wrap gap-2" data-testid="hvac-tools-all">
            {HVAC_TOOLS.map(tool => (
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

      <section aria-labelledby="mapa-drzewka-hvac" className="mt-10">
        <h2 id="mapa-drzewka-hvac" className="text-2xl font-semibold">Mapa drzewka</h2>
        <p className="mt-1 max-w-prose text-sm text-neutral-300">{nodeCount} węzłów: klikanie i trzy siłowniki, rozkład powietrza, ogrzewanie, klimatyzacja, dmuchawa, zapach; testy siłowników, ogrzewania, klimy, parownika, dmuchawy, przepływu, tylnego układu i bezpieczeństwa oraz liście rozwiązań.</p>
        <ul className="mt-4 grid gap-2 sm:grid-cols-2">
          {Object.values(HVAC_NODES).map(node => (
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
        <AccordionSection title="Częste pytania o HVAC">
          <FAQ items={faqItems} />
        </AccordionSection>
        <AccordionSection title="Źródła przewodnika">
          <ul className="list-disc space-y-1.5 pl-5 text-sm text-neutral-300">
            <li>Manual serwisowy GM 1999 C/K Truck, tom 1, rozdział 1 HVAC: specyfikacje s. 1-5 i 1-71, lokalizacje s. 1-84–1-85, diagnostyka s. 1-19–1-34 i 1-104–1-143, naprawy s. 1-51–1-52 i 1-179–1-190, opis s. 1-69–1-70 i 1-206–1-215.</li>
            <li>Forum gmt400.com (doświadczenie właścicieli, streszczone własnymi słowami): <a href="https://www.gmt400.com/threads/blend-door-actuator.53046/page-2" target="_blank" rel="noopener noreferrer" className="font-semibold text-amber-300 underline underline-offset-2">siłownik klapy temperatury i piny recirc</a>, <a href="https://www.gmt400.com/threads/ac-vent-actuators-mode-issue.63354/post-1490206" target="_blank" rel="noopener noreferrer" className="font-semibold text-amber-300 underline underline-offset-2">klikanie trzech siłowników</a>, <a href="https://www.gmt400.com/threads/recirc-door-and-probably-other-blend-door-issues.50224/" target="_blank" rel="noopener noreferrer" className="font-semibold text-amber-300 underline underline-offset-2">klapa recyrkulacji</a>, <a href="https://www.gmt400.com/threads/pulling-the-dash.42304/" target="_blank" rel="noopener noreferrer" className="font-semibold text-amber-300 underline underline-offset-2">deska a parownik i nagrzewnica</a> oraz <a href="https://www.gmt400.com/threads/brief-write-up-about-removing-dash-heater-box.62179/" target="_blank" rel="noopener noreferrer" className="font-semibold text-amber-300 underline underline-offset-2">skrzynia ogrzewania i brudny parownik</a>.</li>
            <li>Numery części z katalogów wtórnych otwartych 22.12.2026: Dorman 604-107 (tryb/temperatura 95–99), ACDelco 15-60059 i GM 15-6794 jako przykłady rdzeni, Dorman 973-402 / GM 15039098 jako rezystor przedni 95–99. Dopasowanie zawsze potwierdź rocznikiem, pozycją i złączem.</li>
            <li>Niepewności oznaczone w treści: czy 604-107 obejmuje recyrkulację, dokładny rocznik ręcznego przycisku recirc oraz czynnik w autach po konwersji R-12/R-134a.</li>
            <li>Grafiki to własne schematy blueprint SVG bez napisów na rysunku; legenda jest w HTML. Narzędzie generowania obrazów nie było użyte.</li>
          </ul>
        </AccordionSection>
      </div>

      <JsonLd data={jsonLd} />
    </div>
  );
}
