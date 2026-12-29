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
  LS_CHECKED,
  LS_FORUM_URL,
  LS_GRAPHICS,
  LS_NODES,
  LS_PARTS,
  LS_START,
  LS_TOOLS,
  LS_VALUES,
} from '../../../lib/ls-swap-guide';

export const dynamic = 'force-static';
export const revalidate = false;

import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'LS swap w GMT400 — 4.8/5.3/6.0, skrzynia, wiązka, koszty i formalności',
  description: 'LS swap w GMT400 1988–2000: dawca 4.8/5.3/6.0, skrzynia 4L60-E/4L80-E/manual, mocowania, miska, wiązka/PCM, zegary, paliwo 58 psi, formalności PL.',
  alternates: { canonical: 'https://www.gmt400.pl/poradniki/ls-swap' },
  openGraph: {
    type: 'website',
    locale: 'pl_PL',
    siteName: 'GMT400',
    url: 'https://www.gmt400.pl/poradniki/ls-swap',
    title: 'LS swap w GMT400 — przewodnik krok po kroku',
    description: 'Od decyzji i budżetu, przez dawcę 5.3/6.0 i skrzynię, do pierwszego startu i formalności w Polsce.',
  },
}, { path: '/poradniki/ls-swap', type: 'article' });

const faqItems = [
  {
    question: 'Który silnik LS wybrać do GMT400?',
    answer: 'Dla większości kompletne 5.3 Gen III truck (LM7/L59, 270–295 KM zależnie od rocznika) jest złotym środkiem. 6.0 LQ4/LQ9 ma sens do ciężkiego auta i holowania, ale częściej wymaga 4L80-E i większego budżetu. 4.8 LR4 tylko, gdy kompletny dawca jest wyraźnie tańszy, a cel to sprawne daily.',
  },
  {
    question: 'Czy mogę zostawić fabryczną skrzynię 4L60-E?',
    answer: 'Zależy od rocznika. Według zestawienia GAINS (za PSI) tylko 4L60-E od 1996 współpracują elektronicznie ze sterownikami Gen III, a skrzynie LS od 1999 skręcają się najprościej. Starsza skrzynia po Vortecu wymaga właściwego flexplate i spaceru oraz sprawdzenia konwertera.',
  },
  {
    question: 'Ile kosztuje LS swap?',
    answer: 'Amerykański kosztorys kompletnego swapu ze skrzynią i napędem podaje 5 000–15 000 USD, większość buildów hobbystycznych 8 000–12 000 USD. Po kursie NBP 4,1542 zł z 23.12.2026 to ok. 20 800–62 300 zł, bez transportu do Polski, cła, VAT, polskiej robocizny i formalności. To przedział orientacyjny, nie oferta.',
  },
  {
    question: 'Czy LS swap trzeba zgłaszać w Polsce?',
    answer: 'Wymiana silnika na jednostkę o innej pojemności lub mocy zmienia dane w dowodzie rejestracyjnym. Ogólna ścieżka to dodatkowe badanie techniczne po zmianach konstrukcyjnych, zgłoszenie staroście do 30 dni i nowy dowód. To informacja ogólna, nie porada prawna — konkrety potwierdź na stacji kontroli pojazdów przed zakupem dawcy.',
  },
];

export default function LsSwapGuidePage() {
  const nodeCount = Object.keys(LS_NODES).length;
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'HowTo', author: { '@type': 'Organization', '@id': 'https://www.gmt400.pl/#organization', name: 'Redakcja GMT400.pl', url: 'https://www.gmt400.pl/o-projekcie' }, publisher: { '@type': 'Organization', '@id': 'https://www.gmt400.pl/#organization', name: 'Redakcja GMT400.pl', url: 'https://www.gmt400.pl/o-projekcie' }, 
    name: 'LS swap w GMT400 — planowanie i wykonanie',
    description: metadata.description,
    url: 'https://www.gmt400.pl/poradniki/ls-swap',
    step: [
      { '@type': 'HowToStep', name: 'Cel, budżet i formalności', text: 'Ustal cel, budżet całkowity pozycjami i ścieżkę badania technicznego w Polsce przed zakupem dawcy.' },
      { '@type': 'HowToStep', name: 'Dawca i skrzynia', text: 'Kompletny silnik 4.8/5.3/6.0 z wiązką i PCM tej samej generacji oraz skrzynia z właściwym flexplate i spacerem.' },
      { '@type': 'HowToStep', name: 'Montaż i odbiór', text: 'Pozycja silnika, paliwo 58 psi, chłodzenie ze steam portem, zegary, pierwszy start, jazda próbna i wpis w dowodzie.' },
    ],
  };

  return (
    <div className="mx-auto min-h-screen max-w-5xl bg-transparent px-4 py-6 pb-28 text-white sm:px-5 sm:py-10">
      <Breadcrumbs items={[{ label: 'Przewodniki', href: '/poradniki' }, { label: 'LS swap' }]} />

      <header className="premium-card mt-3 p-4 sm:p-6">
        <p className="text-xs font-semibold uppercase tracking-widest text-silver-400">Przewodnik krok po kroku · drzewko decyzyjne</p>
        <h1 className="mt-1 text-3xl font-bold sm:text-4xl">LS swap w GMT400 — od decyzji do legalnego auta</h1>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-neutral-300">Wstawiasz 4.8, 5.3 albo 6.0 LS w miejsce TBI/Vorteca? Wybierz kafelek i idź od celu, budżetu i formalności, przez dawcę, skrzynię, mocowania i wiązkę, do paliwa 58 psi, chłodzenia, zegarów i pierwszego startu. Niepewności oznaczamy wprost: bez manuala dawcy nie publikujemy pinoutu, a koszty są przedziałami orientacyjnymi. Źródła sprawdzone {LS_CHECKED}.</p>
        <div className="mt-3">
          <EntryBadges
            label="Zakres przewodnika LS swap"
            badges={[
              { label: `Węzły drzewka: ${nodeCount}`, tone: 'accent' },
              { label: '4.8 / 5.3 / 6.0 · Gen III/IV', tone: 'accent' },
              { label: 'Paliwo ok. 58 psi' },
              { label: 'Koszty USD i PLN · formalności PL' },
            ]}
          />
        </div>
        <ul className="mt-4 flex flex-wrap gap-2 text-xs">
          {[
            ['/silniki', 'Karty silników'],
            ['/skrzynie', 'Karty skrzyń'],
            ['/poradniki/skrzynia-4l60e', 'Przewodnik: skrzynia 4L60-E'],
            ['/poradniki/pcm-0411', 'Przewodnik: swap PCM 0411'],
            ['/poradniki/paliwo-csfi', 'Przewodnik: paliwo CSFI'],
            ['/poradniki/chlodzenie', 'Przewodnik: chłodzenie'],
            ['/poradniki/drac-vssb', 'Przewodnik: DRAC/VSSB'],
            ['/poradniki/gdzie-kupic', 'Przewodnik: gdzie kupić'],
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
        <GuideTree nodes={LS_NODES} startId={LS_START} parts={LS_PARTS} tools={LS_TOOLS} graphics={LS_GRAPHICS} />
      </div>

      <section aria-labelledby="grafiki-ls-swap" className="mt-10">
        <h2 id="grafiki-ls-swap" className="text-2xl font-semibold">LS swap na rysunkach technicznych</h2>
        <p className="mt-1 max-w-prose text-sm text-neutral-300">Cztery plansze blueprint bez napisów na rysunku: silnik na adapterach mocowań, obieg paliwa 58 psi, mapa wiązki PCM i zegarów oraz linia napędu z wałem. Legenda w HTML pod każdą grafiką.</p>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {Object.values(LS_GRAPHICS).map(graphic => (
            <GuideGraphic key={graphic.id} graphic={graphic} />
          ))}
        </div>
      </section>

      <section aria-labelledby="wartosci-ls-swap" className="mt-10">
        <h2 id="wartosci-ls-swap" className="text-2xl font-semibold">Wartości, koszty i niepewności — ze źródłami</h2>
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
              {LS_VALUES.map(v => (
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
          Powiązane: <Link href="/poradniki/pcm-0411" className="font-semibold text-amber-300 underline underline-offset-2">swap PCM 0411</Link>,{' '}
          <Link href="/poradniki/paliwo-csfi" className="font-semibold text-amber-300 underline underline-offset-2">paliwo CSFI</Link>,{' '}
          <Link href="/poradniki/chlodzenie" className="font-semibold text-amber-300 underline underline-offset-2">chłodzenie</Link>,{' '}
          <Link href="/poradniki/gdzie-kupic" className="font-semibold text-amber-300 underline underline-offset-2">gdzie kupić części</Link>.
        </p>
      </section>

      <section aria-labelledby="czesci-ls-swap" className="mt-10">
        <h2 id="czesci-ls-swap" className="text-2xl font-semibold">Części i narzędzia — numery klikalne</h2>
        <p className="mt-1 max-w-prose text-sm text-neutral-300">Kliknij numer części, aby otworzyć wyszukiwanie na Amazonie. Linki do Amazon.de (tag afiliacyjny tylko po ustawieniu go dla rynku DE) — gdy tag jest aktywny, nie płacisz więcej. Konkretnych produktów (ASIN) i cen nie pokazujemy, bo nie udało się ich zweryfikować w tej sesji; numery pochodzą z wątku forum i zestawienia GAINS, więc przed zakupem potwierdź dopasowanie do rocznika, napędu i osprzętu.</p>
        <div className="mt-4 rounded-2xl border border-amber-500/30 bg-gradient-to-br from-neutral-900 to-neutral-950 px-4 py-3">
          <ul className="space-y-2.5" data-testid="ls-swap-parts-all">
            {LS_PARTS.map(part => (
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
          <ul className="mt-2 flex flex-wrap gap-2" data-testid="ls-swap-tools-all">
            {LS_TOOLS.map(tool => (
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

      <section aria-labelledby="mapa-drzewka-ls-swap" className="mt-10">
        <h2 id="mapa-drzewka-ls-swap" className="text-2xl font-semibold">Mapa drzewka</h2>
        <p className="mt-1 max-w-prose text-sm text-neutral-300">{nodeCount} węzłów: decyzja i alternatywy, wybór silnika i skrzyni, mechanika, elektryka, paliwo, chłodzenie, wydech, klima, koszty i formalności, testy identyfikacji dawcy, flexplate, pozycji, wiązki, zegarów i układów oraz liście przykładowych zestawów 5.3, 6.0+4L80-E, 4.8/Gen IV, alternatywy Vortec i finałów montażu, startu i odbioru.</p>
        <ul className="mt-4 grid gap-2 sm:grid-cols-2">
          {Object.values(LS_NODES).map(node => (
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
        <AccordionSection title="Częste pytania o LS swap">
          <FAQ items={faqItems} />
        </AccordionSection>
        <AccordionSection title="Źródła przewodnika">
          <ul className="list-disc space-y-1.5 pl-5 text-sm text-neutral-300">
            <li>Manual GM 1999 C/K Truck, tom 2 (GMT/99-CK-2), s. 6-941–6-942: ciśnienie paliwa Vortec 5.0/5.7 415–455 kPa (60–66 psi) przy pracującej pompie.</li>
            <li>Forum gmt400.com (praktyka właścicieli, streszczona własnymi słowami, bez kopiowania tekstu i zdjęć): <a href={LS_FORUM_URL} target="_blank" rel="noopener noreferrer" className="font-semibold text-amber-300 underline underline-offset-2">wątek o LS swapie w GMT400</a> — mocowania, miski, skrzynie, paliwo, klima, wydech, zegary.</li>
            <li><a href="https://gainsecu.com/learn/swaps/ls-swap-chevrolet-obs" target="_blank" rel="noopener noreferrer" className="font-semibold text-amber-300 underline underline-offset-2">GAINS, OBS LS Swap</a> — zestawienie ze źródłami cząstkowymi: mocowania Dirty Dingo, roczniki skrzyń, paliwo ok. 58 psi, sygnał prędkości, AFM, generacje 24x/58x.</li>
            <li><a href="https://www.jegs.com/tech-articles/complete-ls-engine-specs-differences-guide" target="_blank" rel="noopener noreferrer" className="font-semibold text-amber-300 underline underline-offset-2">JEGS, LS engine specs</a> — moce fabryczne LR4, LM7, L59, LQ4, LQ9 i wariantów Gen IV.</li>
            <li><a href="https://nashvilleperformance.com/article/cost-breakdown-how-much-does-a-complete-chevy-ls-swap-build-including-transmission-and-drivetrain-cost/" target="_blank" rel="noopener noreferrer" className="font-semibold text-amber-300 underline underline-offset-2">Nashville Performance, kosztorys LS swapu</a> — przedziały USD; przeliczenie kursem NBP tabeli A nr 249/A/NBP/2026 z 23.12.2026 (1 USD = 4,1542 zł), bez transportu, cła i VAT w Polsce.</li>
            <li><a href="https://adrenalinemotorsport.pl/tuning/body-kit-stylizacja/badanie-techniczne-po-zmianach-konstrukcyjnych" target="_blank" rel="noopener noreferrer" className="font-semibold text-amber-300 underline underline-offset-2">Badanie po zmianach konstrukcyjnych</a> (stan 20.12.2026) — art. 81 ust. 11 pkt 3, art. 78 ust. 2 pkt 2, dokumenty i opłaty SKP. Informacja ogólna, nie porada prawna.</li>
            <li>Niepewności oznaczone w treści: brak manuala GM dawcy w sesji (pinoutu nie publikujemy), rozbieżny opis kierunku regulacji mocowań między źródłami, ceny polskich dawców niezweryfikowane, ASIN niezweryfikowane.</li>
            <li>Grafiki to własne schematy blueprint SVG bez napisów na rysunku; legenda jest w HTML.</li>
          </ul>
        </AccordionSection>
      </div>

      <JsonLd data={jsonLd} />
    </div>
  );
}
