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
  SWIATLA_GRAPHICS,
  SWIATLA_NODES,
  SWIATLA_PARTS,
  SWIATLA_START,
  SWIATLA_TOOLS,
  SWIATLA_VALUES,
} from '../../../lib/swiatla-4hi-guide';

export const dynamic = 'force-static';
export const revalidate = false;

import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Światła 4-Hi GMT400 — mijania z drogowymi, wiązka przekaźnikowa',
  description: 'Światła 4-Hi GMT400: przekaźnik 30/87/86/85 albo wiązka 2 przekaźników, masy G112/G113, żarówki HB4/9006 i HB3/9005, DRL, ustawianie świateł.',
  alternates: { canonical: 'https://www.gmt400.pl/poradniki/swiatla-4hi' },
  openGraph: {
    type: 'website',
    locale: 'pl_PL',
    siteName: 'GMT400',
    url: 'https://www.gmt400.pl/poradniki/swiatla-4hi',
    title: 'Światła 4-Hi GMT400 — mijania z drogowymi, wiązka przekaźnikowa | GMT400',
    description: 'Od pomiaru napięcia i kolorów przewodów TAN/LT GRN do finału: prosty 4-Hi, pełna wiązka, test przełączania i ustawienie lamp.',
  },
}, { path: '/poradniki/swiatla-4hi', type: 'article' });

const faqItems = [
  {
    question: 'Czy 4-Hi jest legalne w Polsce?',
    answer: 'To informacja ogólna, nie porada prawna. Prawo o ruchu drogowym dopuszcza używanie drogowych łącznie z mijania na nieoświetlonej drodze, o ile nie oślepiasz innych, a warunki techniczne opisują połączenia elektryczne świateł. Osobne ryzyko to homologacja lamp i źródeł światła (znak E), ustawienie lamp i ocena diagnosty na badaniu technicznym. Modyfikację robisz na własną odpowiedzialność; wyłącznik odcinający pozwala szybko wrócić do fabrycznej logiki.',
  },
  {
    question: 'Jeden przekaźnik czy pełna wiązka?',
    answer: 'Jeden przekaźnik dokłada mijania przy drogowych i to wystarcza, gdy napięcie na żarówkach jest dobre. Pełna wiązka (2 przekaźniki, grube przewody z akumulatora) dodatkowo odciąża wyłącznik świateł z bezpiecznikiem 17 A i zmniejsza spadek napięcia na co dzień. Decyduje pomiar napięcia na świecącej żarówce.',
  },
  {
    question: 'Czy mogę włożyć żarówkę 9005 w mijania 9006?',
    answer: 'Nie jako zamiennik 1:1. HB3/9005 ma 65 W i inny trzonek (P20d) niż HB4/9006 55 W (P22d); po piłowaniu wypustki żarnik nie stoi w ognisku odbłyśnika, rośnie olśnienie i ciepło w lampie projektowanej na 55 W. 4-Hi daje dodatkowe światło bez przeciążania lampy mijania.',
  },
  {
    question: 'Czy 4-Hi działa z DRL i przeciwmgłowymi?',
    answer: 'Tak, jeśli wpinasz się przy reflektorze na przewodach tuż przy lampach i potwierdzisz je pomiarem. DRL (mijania dzienne) działa jak fabrycznie, a przeciwmgłowe nadal gasną po włączeniu drogowych. Po montażu wykonaj pełny test przełączania z przewodnika.',
  },
];

export default function Swiatla4HiGuidePage() {
  const nodeCount = Object.keys(SWIATLA_NODES).length;
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'HowTo', author: { '@type': 'Organization', '@id': 'https://www.gmt400.pl/#organization', name: 'Redakcja GMT400.pl', url: 'https://www.gmt400.pl/o-projekcie' }, publisher: { '@type': 'Organization', '@id': 'https://www.gmt400.pl/#organization', name: 'Redakcja GMT400.pl', url: 'https://www.gmt400.pl/o-projekcie' }, 
    name: 'Światła 4-Hi GMT400: mijania razem z drogowymi',
    description: metadata.description,
    url: 'https://www.gmt400.pl/poradniki/swiatla-4hi',
    step: [
      { '@type': 'HowToStep', name: 'Sprawdź reflektory i napięcie', text: 'Quad/composite HB4+HB3, pomiar napięcia na żarówce, masy G112/G113, kolory TAN (obwód 12) i jasnozielony (obwód 11).' },
      { '@type': 'HowToStep', name: 'Zamontuj przekaźnik lub wiązkę', text: 'Pin 30 z akumulatora przez bezpiecznik 15 A, pin 87 na mijania, pin 86 z drogowych, pin 85 masa; albo pełna wiązka 2 przekaźników.' },
      { '@type': 'HowToStep', name: 'Przetestuj i ustaw światła', text: 'Test mijania/drogowe/DRL/przeciwmgłowe, ustawienie na ekranie 7,62 m w tolerancji 101,6 mm, potwierdzenie na ławie diagnostycznej.' },
    ],
  };

  return (
    <div className="mx-auto min-h-screen max-w-5xl bg-transparent px-4 py-6 pb-28 text-white sm:px-5 sm:py-10">
      <Breadcrumbs items={[{ label: 'Przewodniki', href: '/poradniki' }, { label: 'Światła 4-Hi' }]} />

      <header className="premium-card mt-3 p-4 sm:p-6">
        <p className="text-xs font-semibold uppercase tracking-widest text-silver-400">Przewodnik krok po kroku · drzewko decyzyjne</p>
        <h1 className="mt-1 text-3xl font-bold sm:text-4xl">Światła 4-Hi — mijania razem z drogowymi krok po kroku</h1>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-neutral-300">Fabrycznie drogowe gaszą mijania. Wybierz kafelek i idź od pomiaru napięcia, mas G112/G113 i kolorów przewodów (tan = mijania, jasnozielony = drogowe), przez jeden przekaźnik albo pełną wiązkę, do testu przełączania i ustawienia lamp. Zastrzeżenie o homologacji i przeglądzie w Polsce jest w drzewku, nie w przypisie.</p>
        <div className="mt-3">
          <EntryBadges
            label="Zakres przewodnika Światła 4-Hi"
            badges={[
              { label: `Węzły drzewka: ${nodeCount}`, tone: 'accent' },
              { label: 'Obwód 12 tan · obwód 11 jasnozielony', tone: 'accent' },
              { label: 'HB4/9006 55 W · HB3/9005 65 W' },
              { label: 'Źródła: manual GM 1999 tom 4 + forum' },
            ]}
          />
        </div>
        <ul className="mt-4 flex flex-wrap gap-2 text-xs">
          {[
            ['/dla-wlasciciela/swiatla-eu', 'Światła europejskie i badanie'],
            ['/dla-wlasciciela/import', 'Import i badanie techniczne'],
            ['/poradniki/rozruch-ladowanie', 'Przewodnik: rozruch i ładowanie'],
            ['/poradniki/gdzie-kupic', 'Przewodnik: gdzie kupić części'],
            ['/poradniki/zamiennosc', 'Przewodnik: zamienność części'],
            ['/diagnoza', 'Diagnoza objawów'],
            ['/usterki', 'Baza usterek'],
            ['/modele', 'Modele GMT400'],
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
        <GuideTree nodes={SWIATLA_NODES} startId={SWIATLA_START} parts={SWIATLA_PARTS} tools={SWIATLA_TOOLS} graphics={SWIATLA_GRAPHICS} />
      </div>

      <section aria-labelledby="grafiki-swiatla" className="mt-10">
        <h2 id="grafiki-swiatla" className="text-2xl font-semibold">Światła 4-Hi na rysunkach technicznych</h2>
        <p className="mt-1 max-w-prose text-sm text-neutral-300">Cztery plansze blueprint bez napisów na rysunku: prosty schemat jednego przekaźnika, pełna wiązka dwóch przekaźników, przód auta z poczwórnymi reflektorami oraz ustawianie metodą ekranu. Legenda w HTML pod każdą grafiką.</p>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {Object.values(SWIATLA_GRAPHICS).map(graphic => (
            <GuideGraphic key={graphic.id} graphic={graphic} />
          ))}
        </div>
      </section>

      <section aria-labelledby="wartosci-swiatla" className="mt-10">
        <h2 id="wartosci-swiatla" className="text-2xl font-semibold">Wartości i obwody z manuala GM 1999 tom 4</h2>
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
              {SWIATLA_VALUES.map(v => (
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

      <section aria-labelledby="czesci-swiatla" className="mt-10">
        <h2 id="czesci-swiatla" className="text-2xl font-semibold">Części i narzędzia — numery klikalne</h2>
        <p className="mt-1 max-w-prose text-sm text-neutral-300">Kliknij numer części, aby otworzyć wyszukiwanie na Amazonie. Linki do Amazon.de (tag afiliacyjny tylko po ustawieniu go dla rynku DE) — gdy tag jest aktywny, nie płacisz więcej. Cen i konkretnych produktów (ASIN) nie pokazujemy, bo nie udało się ich zweryfikować w tej sesji; dobór bezpiecznika i przewodu jest obliczeniem warsztatowym z przewodnika.</p>
        <div className="mt-4 rounded-2xl border border-amber-500/30 bg-gradient-to-br from-neutral-900 to-neutral-950 px-4 py-3">
          <ul className="space-y-2.5" data-testid="swiatla-parts-all">
            {SWIATLA_PARTS.map(part => (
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
          <ul className="mt-2 flex flex-wrap gap-2" data-testid="swiatla-tools-all">
            {SWIATLA_TOOLS.map(tool => (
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

      <section aria-labelledby="mapa-drzewka-swiatla" className="mt-10">
        <h2 id="mapa-drzewka-swiatla" className="text-2xl font-semibold">Mapa drzewka</h2>
        <p className="mt-1 max-w-prose text-sm text-neutral-300">{nodeCount} węzłów: wybór wariantu, przepisy w Polsce, diagnoza słabych świateł, żarówki i LED/HID, DRL i przeciwmgłowe, sprawdzenia reflektorów, napięcia, kolorów, mas, złączy, obciążenia, DRL, ustawienia i testu końcowego oraz liście rozwiązań.</p>
        <ul className="mt-4 grid gap-2 sm:grid-cols-2">
          {Object.values(SWIATLA_NODES).map(node => (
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
        <AccordionSection title="Częste pytania o światła 4-Hi">
          <FAQ items={faqItems} />
        </AccordionSection>
        <AccordionSection title="Źródła przewodnika">
          <ul className="list-disc space-y-1.5 pl-5 text-sm text-neutral-300">
            <li>Manual serwisowy GM 1999 C/K Truck, tom 4, Lighting Systems: żarówki HB3/HB4 i H6054 s. 8-45–8-46, schematy Cell 100/101/102 s. 8-48–8-54, Headlight/DRL System Check s. 8-133, wymiana żarówek s. 8-182–8-184, ustawianie s. 8-185–8-187, opis obwodów s. 8-215–8-218 (obwody 10/11/12/42, bezpiecznik 17 A, masy G112/G113, DRL, Twilight Sentinel, przeciwmgłowe).</li>
            <li>Forum gmt400.com (opis właściciela, streszczony własnymi słowami, bez kopiowania tekstu i zdjęć): <a href="https://www.gmt400.com/threads/4-hi-headlight-mod.122/" target="_blank" rel="noopener noreferrer" className="font-semibold text-amber-300 underline underline-offset-2">4 Hi Headlight Mod</a> — jeden przekaźnik, piny 85/86/87/30, przewód 16 AWG, bezpiecznik na przewodzie, wpięcie przy reflektorze pasażera.</li>
            <li>Piny przekaźnika DIN 72552 (85/86 cewka, 30 zasilanie, 87 wyjście) i równoważność HB3=9005 oraz HB4=9006: źródła wtórne otwarte w sesji, m.in. <a href="https://jlcpcb.com/blog/relay-pinout-guide" target="_blank" rel="noopener noreferrer" className="font-semibold text-amber-300 underline underline-offset-2">przewodnik pinów przekaźnika</a> i <a href="https://ledlights.org/guides/h11-vs-9005-vs-9006/" target="_blank" rel="noopener noreferrer" className="font-semibold text-amber-300 underline underline-offset-2">porównanie 9005/9006</a>.</li>
            <li>Przepisy PL (informacja ogólna, nie porada prawna): Prawo o ruchu drogowym art. 51, rozporządzenie o warunkach technicznych pojazdów (t.j. Dz.U. 2024 poz. 502) § 10 i załącznik nr 6; streszczenia wtórne otwarte w sesji, m.in. <a href="https://adrenalinemotorsport.pl/adrenalina/off-road/lightbar-4x4-homologacja-i-montaz" target="_blank" rel="noopener noreferrer" className="font-semibold text-amber-300 underline underline-offset-2">homologacja dodatkowych świateł drogowych</a> i <a href="https://noweopony.pl/artykuly/swiatla-mijania-drogowe-i-dzienne/kiedy-uzywac-swiatel-drogowych" target="_blank" rel="noopener noreferrer" className="font-semibold text-amber-300 underline underline-offset-2">kiedy używać świateł drogowych</a>. Decydują aktualne przepisy i diagnosta.</li>
            <li>Obliczenia własne oznaczone w treści: prądy ok. 8,6 A (mijania), 10,2 A (drogowe) i 18,8 A (razem) z mocy żarówek przy 12,8 V; dobór bezpiecznika 15 A i przewodu 14 AWG to dobór warsztatowy, nie wartość z manuala.</li>
            <li>Grafiki to własne schematy blueprint SVG bez napisów na rysunku; legenda jest w HTML. Narzędzie generowania obrazów nie było użyte.</li>
          </ul>
        </AccordionSection>
      </div>

      <JsonLd data={jsonLd} />
    </div>
  );
}
