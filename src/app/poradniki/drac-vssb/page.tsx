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
  DRAC_GRAPHICS,
  DRAC_NODES,
  DRAC_PARTS,
  DRAC_START,
  DRAC_TOOLS,
  DRAC_VALUES,
} from '../../../lib/drac-guide';
import DracCalculator from './DracCalculator';

export const dynamic = 'force-static';
export const revalidate = false;

import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Kalibracja prędkościomierza DRAC/VSSB GMT400 + kalkulator DIP',
  description: 'Prędkościomierz kłamie po zmianie opon lub mostu? Kalkulator DIP DRAC/VSSB 1992–1995, licznik 1988–1991, kalibracja PCM 1996+ i drzewko. Wartości z manuali GM.',
  alternates: { canonical: 'https://www.gmt400.pl/poradniki/drac-vssb' },
  openGraph: {
    type: 'website',
    locale: 'pl_PL',
    siteName: 'GMT400',
    url: 'https://www.gmt400.pl/poradniki/drac-vssb',
    title: 'Kalibracja prędkościomierza DRAC/VSSB + kalkulator DIP | GMT400',
    description: 'Opona + przełożenie mostu → ustawienie DIP i procent błędu. Licznik 88–91, moduł 92–95, PCM 96+.',
  },
}, { path: '/poradniki/drac-vssb', type: 'article' });

const faqItems = [
  {
    question: 'Zmieniłem opony i licznik zawyża. Co ustawić?',
    answer: 'Wpisz rozmiar opony i przełożenie mostu do kalkulatora DIP na tej stronie. Dla modułu 1992–1995 dostaniesz ustawienie zworek/DIP i przewidywany błąd; dla licznika 1988–1991 tabela jest inna i kalkulator celowo nie podaje bitów, a 1996+ kalibruje się programowo w PCM.',
  },
  {
    question: 'Czy wymiana czujnika VSS naprawi błędne wskazanie?',
    answer: 'Nie, jeśli wskazanie jest płynne, ale przesunięte procentowo. Czujnik daje typowo 40 impulsów na obrót wału niezależnie od egzemplarza; przesunięcie procentowe to kalibracja (opony/most), a czujnik wymienia się przy braku/skakaniu sygnału i kodach VSS.',
  },
  {
    question: 'Ile impulsów daje czujnik VSS w GMT400?',
    answer: 'Typowo 40 impulsów na obrót wału napędowego (manual GM 1996 Book 2, opis VSS). Czujnik 2WD siedzi na obudowie przedłużenia skrzyni, 4WD na reduktorze. Po swapie skrzyni/reduktora policz zęby pierścienia i wpisz rzeczywistą wartość do kalkulatora.',
  },
  {
    question: 'Dlaczego po ustawieniu z kalkulatora nadal jest 1–2% błędu?',
    answer: 'Kalkulator liczy średnicę z napisu na oponie, a średnica toczenia pod obciążeniem jest zwykle o 1–3% mniejsza; dochodzi tolerancja analogowej wskazówki i wygładzanie GPS. Domknij kalibrację korektą GPS w kalkulatorze albo przesunięciem o jeden krok tabeli.',
  },
];

export default function DracGuidePage() {
  const nodeCount = Object.keys(DRAC_NODES).length;
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'HowTo', author: { '@type': 'Organization', '@id': 'https://www.gmt400.pl/#organization', name: 'Redakcja GMT400.pl', url: 'https://www.gmt400.pl/o-projekcie' }, publisher: { '@type': 'Organization', '@id': 'https://www.gmt400.pl/#organization', name: 'Redakcja GMT400.pl', url: 'https://www.gmt400.pl/o-projekcie' }, 
    name: 'Kalibracja prędkościomierza GMT400: DRAC/VSSB, licznik 88–91, PCM 96+',
    description: metadata.description,
    url: 'https://www.gmt400.pl/poradniki/drac-vssb',
    step: [
      { '@type': 'HowToStep', name: 'Zmierz błąd', text: 'Porównaj wskazanie z GPS na płaskim odcinku przy stałej prędkości.' },
      { '@type': 'HowToStep', name: 'Policz ustawienie', text: 'Rozmiar opony, przełożenie mostu i impulsy VSS w kalkulatorze DIP.' },
      { '@type': 'HowToStep', name: 'Ustaw i zweryfikuj', text: 'Zworki/DIP modułu, tabela licznika albo kalibracja PCM, potem ponowny pomiar GPS.' },
    ],
  };

  return (
    <div className="mx-auto min-h-screen max-w-5xl bg-transparent px-4 py-6 pb-28 text-white sm:px-5 sm:py-10">
      <Breadcrumbs items={[{ label: 'Przewodniki', href: '/poradniki' }, { label: 'DRAC/VSSB' }]} />

      <header className="premium-card mt-3 p-4 sm:p-6">
        <p className="text-xs font-semibold uppercase tracking-widest text-silver-400">Przewodnik krok po kroku · drzewko decyzyjne · kalkulator DIP</p>
        <h1 className="mt-1 text-3xl font-bold sm:text-4xl">Kalibracja prędkościomierza DRAC/VSSB — kalkulator DIP krok po kroku</h1>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-neutral-300">Po zmianie opon albo przełożenia mostu licznik zawyża lub zaniża? Wpisz rozmiar opony i przełożenie do kalkulatora, ustaw zworki/DIP modułu 1992–1995 i zweryfikuj z GPS. Licznik 1988–1991 ma inną tabelę, a 1996+ kalibruje się w PCM — drzewko poniżej prowadzi od objawu do właściwej drogi. Dobór felg i opon oraz rozpoznanie tylnego mostu/G80 to osobne materiały (w przygotowaniu); tutaj tylko kalibrujemy wskazanie.</p>
        <div className="mt-3">
          <EntryBadges
            label="Zakres przewodnika DRAC/VSSB"
            badges={[
              { label: `Węzły drzewka: ${nodeCount}`, tone: 'accent' },
              { label: 'Kalkulator DIP 1992–1995', tone: 'accent' },
              { label: 'Licznik 88–91 · moduł 92–95 · PCM 96+' },
              { label: 'Źródła: manuale GM 1996/1999 + forum' },
            ]}
          />
        </div>
        <ul className="mt-4 flex flex-wrap gap-2 text-xs">
          {[
            ['#kalkulator-dip', 'Kalkulator DIP'],
            ['/narzedzia/kalkulatory', 'Kalkulator opon'],
            ['/narzedzia/przelozenia-rpm', 'Kalkulator przełożeń i RPM'],
            ['/narzedzia/rpo', 'Dekoder kodów RPO (przełożenie mostu)'],
            ['/poradniki/skrzynia-4l60e', 'Przewodnik: skrzynia 4L60-E'],
            ['/poradniki/naped-4x4', 'Przewodnik: napęd 4x4'],
            ['/poradniki/hamulce-abs', 'Przewodnik: hamulce i ABS'],
            ['/poradniki/zamiennosc', 'Przewodnik: zamienność części'],
            ['/poradniki/gdzie-kupic', 'Przewodnik: gdzie kupić części'],
            ['/diy/wymiana-czujnika-vss', 'DIY: wymiana czujnika VSS'],
            ['/kody-obd/p0500', 'Kod P0500 — obwód VSS'],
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

      <section aria-labelledby="kalkulator-dip" className="mt-8">
        <h2 id="kalkulator-dip" className="scroll-mt-24 text-2xl font-semibold">Kalkulator DIP DRAC/VSSB</h2>
        <p className="mt-1 max-w-prose text-sm text-neutral-300">Rozmiar opony, przełożenie mostu i impulsy czujnika (typowo 40) → PPM, ratio i ustawienie DIP 1–7 z przewidywanym błędem. Opcjonalna korekta GPS domyka kalibrację do zmierzonego błędu. Dla licznika 1988–1991 i PCM 1996+ kalkulator podaje PPM/ratio bez bitów, bo ich kalibracja działa inaczej.</p>
        <div className="mt-4">
          <DracCalculator />
        </div>
      </section>

      <div className="mt-8">
        <GuideTree nodes={DRAC_NODES} startId={DRAC_START} parts={DRAC_PARTS} tools={DRAC_TOOLS} graphics={DRAC_GRAPHICS} />
      </div>

      <section aria-labelledby="grafiki-drac" className="mt-10">
        <h2 id="grafiki-drac" className="text-2xl font-semibold">DRAC/VSSB na rysunkach technicznych</h2>
        <p className="mt-1 max-w-prose text-sm text-neutral-300">Cztery plansze blueprint bez napisów na rysunku: tor sygnału VSS, moduł z bankami zworek, licznik 1988–1991 z bezpiecznikami kalibracyjnymi oraz pomiar obwodu toczenia i weryfikacja GPS. Legenda w HTML pod każdą grafiką.</p>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {Object.values(DRAC_GRAPHICS).map(graphic => (
            <GuideGraphic key={graphic.id} graphic={graphic} />
          ))}
        </div>
      </section>

      <section aria-labelledby="wartosci-drac" className="mt-10">
        <h2 id="wartosci-drac" className="text-2xl font-semibold">Wartości i przykłady ze źródeł</h2>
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
              {DRAC_VALUES.map(v => (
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

      <section aria-labelledby="czesci-drac" className="mt-10">
        <h2 id="czesci-drac" className="text-2xl font-semibold">Części i narzędzia — numery klikalne</h2>
        <p className="mt-1 max-w-prose text-sm text-neutral-300">Kliknij numer części, aby otworzyć wyszukiwanie na Amazonie. Linki do Amazon.de (tag afiliacyjny tylko po ustawieniu go dla rynku DE) — gdy tag jest aktywny, nie płacisz więcej. Cen i konkretnych produktów (ASIN) nie pokazujemy, bo nie udało się ich zweryfikować w tej sesji; numery modułów to przykłady z forum i wymagają potwierdzenia pinów oraz złączy.</p>
        <div className="mt-4 rounded-2xl border border-amber-500/30 bg-gradient-to-br from-neutral-900 to-neutral-950 px-4 py-3">
          <ul className="space-y-2.5" data-testid="drac-parts-all">
            {DRAC_PARTS.map(part => (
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
          <ul className="mt-2 flex flex-wrap gap-2" data-testid="drac-tools-all">
            {DRAC_TOOLS.map(tool => (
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

      <section aria-labelledby="mapa-drzewka-drac" className="mt-10">
        <h2 id="mapa-drzewka-drac" className="text-2xl font-semibold">Mapa drzewka</h2>
        <p className="mt-1 max-w-prose text-sm text-neutral-300">{nodeCount} węzłów: objawy po zmianie opon/mostu, martwy/skaczący licznik, błąd GPS, identyfikacja rocznika, swap skrzyni, ABS/tempomat i licznik z dawcy; testy pomiaru, danych, kalkulatora, czujnika, modułu, licznika i PCM oraz liście rozwiązań.</p>
        <ul className="mt-4 grid gap-2 sm:grid-cols-2">
          {Object.values(DRAC_NODES).map(node => (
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
        <AccordionSection title="Częste pytania o kalibrację prędkościomierza">
          <FAQ items={faqItems} />
        </AccordionSection>
        <AccordionSection title="Źródła przewodnika">
          <ul className="list-disc space-y-1.5 pl-5 text-sm text-neutral-300">
            <li>Manual GM 1996 C/K Truck Book 2, opis VSS w rozdziale skrzyni automatycznej (PDF s. 1479): rezystancja 1260–1540 Ω, sygnał AC, VSSB do PCM ok. 2002 PPM i 40 impulsów na obrót wału, czujnik 2WD na obudowie przedłużenia skrzyni, kody 024/072.</li>
            <li>Manual GM 1999 C/K Truck tom 4, s. 8-839: benzyna — VCM przelicza VSS na 4000 PPM; diesel — osobny bufor VSS daje 4000 PPM do PCM i licznika.</li>
            <li>Forum gmt400.com (doświadczenie właścicieli, streszczone własnymi słowami): <a href="https://www.gmt400.com/threads/gm-drac-vssb-dip-calculator-1988-1995-utility.75611/" target="_blank" rel="noopener noreferrer" className="font-semibold text-amber-300 underline underline-offset-2">kalkulator DRAC/VSSB i przykłady liczbowe</a>, <a href="https://www.gmt400.com/threads/recalibrating-1988-1991-speedometer-dash-cluster.62022/" target="_blank" rel="noopener noreferrer" className="font-semibold text-amber-300 underline underline-offset-2">licznik 1988–1991 i bezpieczniki</a> oraz <a href="https://www.gmt400.com/threads/1995-speedometer-reading-fast.46100/" target="_blank" rel="noopener noreferrer" className="font-semibold text-amber-300 underline underline-offset-2">1995 zawyża: moduł, banki i DIP 6-pozycyjny</a>.</li>
            <li>Wzór i kroki tabeli modułu zewnętrznego zweryfikowane na przykładach: Gears Magazine <a href="https://gearsmagazine.com/magazine/taking-a-bite-out-of-the-drac/" target="_blank" rel="noopener noreferrer" className="font-semibold text-amber-300 underline underline-offset-2">„Taking a Bite Out of the Drac"</a> oraz <a href="https://harristuning.com/Tbi/vssb-drac-calibration/" target="_blank" rel="noopener noreferrer" className="font-semibold text-amber-300 underline underline-offset-2">Harris Tuning — kalibracja VSSB/DRAC</a> (link z wątku forum). Kod kalkulatora jest własny; wiersz tabeli 0,877441 pominięty jako literówka źródła.</li>
            <li>Niepewności oznaczone w treści: pełna tabela licznika 88–91 niezweryfikowana, „niektóre 1991" z modułem zewnętrznym, pinout modułu per rocznik, kalibracja bufora diesla 1999, wyjście ABS 128 000 PPM ze źródeł wtórnych.</li>
            <li>Grafiki to własne schematy blueprint SVG bez napisów na rysunku; legenda jest w HTML.</li>
          </ul>
        </AccordionSection>
      </div>

      <JsonLd data={jsonLd} />
    </div>
  );
}
