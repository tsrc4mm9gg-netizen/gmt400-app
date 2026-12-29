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
  DRZWI_GRAPHICS,
  DRZWI_NODES,
  DRZWI_PARTS,
  DRZWI_START,
  DRZWI_TOOLS,
  DRZWI_VALUES,
} from '../../../lib/drzwi-guide';

export const dynamic = 'force-static';
export const revalidate = false;

import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Opadające drzwi GMT400 — sworznie, tuleje, rolka, zamek, zawiasy',
  description: 'Opadające drzwi GMT400: test luzu, sworznie i tuleje (Dorman 38416), rolka i sprężyna ogranicznika, zamek, striker, uszczelki, zawiasy. Momenty GM 1999.',
  alternates: { canonical: 'https://www.gmt400.pl/poradniki/drzwi' },
  openGraph: {
    type: 'website',
    locale: 'pl_PL',
    siteName: 'GMT400',
    url: 'https://www.gmt400.pl/poradniki/drzwi',
    title: 'Opadające drzwi GMT400 — sworznie, tuleje, rolka, zamek, zawiasy | GMT400',
    description: 'Od testu luzu za tylną krawędź, przez sworznie i tuleje, do strikera, zamka i zawiasów przykręcanych ze szczelinami z manuala.',
  },
}, { path: '/poradniki/drzwi', type: 'article' });

const faqItems = [
  {
    question: 'Czy same sworznie i tuleje wystarczą, gdy drzwi opadają?',
    answer: 'Tak, jeśli otwory zawiasów są okrągłe. Gdy tuleja zniknęła i sworzeń wyrobił otwór w owal albo wyrobiony jest otwór bez tulei, sam zestaw nie usunie luzu — wtedy tuleja nadwymiarowa, naprawa otworu albo zawiasy przykręcane (tom 4, s. 8-1081–8-1083).',
  },
  {
    question: 'Czy zawiasy drzwi GMT400 da się regulować?',
    answer: 'Fabryczne nie: są spawane do słupka i drzwi i nie mają regulacji (tom 4, s. 8-1122). Regulacja szczelin istnieje dopiero po montażu zawiasów przykręcanych serwisowych; procedura i szczeliny są na s. 8-1072–8-1073, śruby 35 N·m.',
  },
  {
    question: 'Czy striker można przesunąć, żeby drzwi się zamykały?',
    answer: 'Nie. Pozycja strikera nie jest regulowana — zaznacz podkładkę przed demontażem i wróć w to samo miejsce (tom 4, s. 8-1098). Trzaskanie przy zamykaniu lecz luzem zawiasów, nie strikerem. Moment: przód 63 N·m, tył 28 N·m, Torx T47.',
  },
  {
    question: 'Czym smarować zawiasy i wkładkę zamka?',
    answer: 'Sworznie i rolki olejem silnikowym 30, bez smarowania styku rolki z ramieniem ogranicznika (tom 4, s. 8-1100). Wkładkę smarem GM 12345120, ewentualnie olejem 5W-30 albo silikonem GM 1052276; WD-40 i penetranty wypłukują smar z wkładki (s. 8-1096).',
  },
];

export default function DrzwiGuidePage() {
  const nodeCount = Object.keys(DRZWI_NODES).length;
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'HowTo', author: { '@type': 'Organization', '@id': 'https://www.gmt400.pl/#organization', name: 'Redakcja GMT400.pl', url: 'https://www.gmt400.pl/o-projekcie' }, publisher: { '@type': 'Organization', '@id': 'https://www.gmt400.pl/#organization', name: 'Redakcja GMT400.pl', url: 'https://www.gmt400.pl/o-projekcie' }, 
    name: 'Naprawa opadających drzwi GMT400: sworznie, tuleje, zamek, zawiasy',
    description: metadata.description,
    url: 'https://www.gmt400.pl/poradniki/drzwi',
    step: [
      { '@type': 'HowToStep', name: 'Zrób test luzu', text: 'Unieś otwarte drzwi za tylną krawędź i obserwuj zawiasy; porównaj szczeliny i obejrzyj striker.' },
      { '@type': 'HowToStep', name: 'Wymień sworznie i tuleje', text: 'Podeprzyj drzwi, ściśnij sprężynę kompresorem J 36604, wymień sworznie i tuleje, nowe zabezpieczenia, olej silnikowy.' },
      { '@type': 'HowToStep', name: 'Dokończ zamek i szczeliny', text: 'Striker przód 63 N·m, tył 28 N·m, Torx T47; szczeliny przy zawiasach przykręcanych wg manuala, śruby 35 N·m.' },
    ],
  };

  return (
    <div className="mx-auto min-h-screen max-w-5xl bg-transparent px-4 py-6 pb-28 text-white sm:px-5 sm:py-10">
      <Breadcrumbs items={[{ label: 'Przewodniki', href: '/poradniki' }, { label: 'Opadające drzwi' }]} />

      <header className="premium-card mt-3 p-4 sm:p-6">
        <p className="text-xs font-semibold uppercase tracking-widest text-silver-400">Przewodnik krok po kroku · drzewko decyzyjne</p>
        <h1 className="mt-1 text-3xl font-bold sm:text-4xl">Opadające drzwi — sworznie, tuleje i zawiasy krok po kroku</h1>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-neutral-300">Drzwi opadają, trzeba trzaskać, grzechoczą na nierównościach albo nie trzymają pozycji otwarcia? Wybierz kafelek i idź od testu luzu, przez sworznie i tuleje, rolkę i sprężynę, do zamka, strikera i zawiasów spawanych. Zawiasy fabryczne są spawane i nie mają regulacji — najpierw usuń zużycie, potem oceniaj szczeliny.</p>
        <div className="mt-3">
          <EntryBadges
            label="Zakres przewodnika Opadające drzwi"
            badges={[
              { label: `Węzły drzewka: ${nodeCount}`, tone: 'accent' },
              { label: 'Sworznie · tuleje · rolka · sprężyna', tone: 'accent' },
              { label: 'Striker 63/28 N·m · zawias 35 N·m' },
              { label: 'Źródła: manual GM 1999 tom 4 + forum' },
            ]}
          />
        </div>
        <ul className="mt-4 flex flex-wrap gap-2 text-xs">
          {[
            ['/poradniki/wnetrze', 'Przewodnik: wnętrze i panele drzwi'],
            ['/poradniki/zamiennosc', 'Przewodnik: zamienność części'],
            ['/poradniki/gdzie-kupic', 'Przewodnik: gdzie kupić części'],
            ['/momenty-dokrecania', 'Momenty dokręcania'],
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
        <GuideTree nodes={DRZWI_NODES} startId={DRZWI_START} parts={DRZWI_PARTS} tools={DRZWI_TOOLS} graphics={DRZWI_GRAPHICS} />
      </div>

      <section aria-labelledby="grafiki-drzwi" className="mt-10">
        <h2 id="grafiki-drzwi" className="text-2xl font-semibold">Drzwi na rysunkach technicznych</h2>
        <p className="mt-1 max-w-prose text-sm text-neutral-300">Cztery plansze blueprint bez napisów na rysunku: zawias ze sworzniem i sprężyną, drzwi ze szczelinami, zamek ze strikerem oraz klamka z cięgnami. Legenda w HTML pod każdą grafiką.</p>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {Object.values(DRZWI_GRAPHICS).map(graphic => (
            <GuideGraphic key={graphic.id} graphic={graphic} />
          ))}
        </div>
      </section>

      <section aria-labelledby="wartosci-drzwi" className="mt-10">
        <h2 id="wartosci-drzwi" className="text-2xl font-semibold">Wartości i momenty z manuala GM 1999 tom 4</h2>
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
              {DRZWI_VALUES.map(v => (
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

      <section aria-labelledby="czesci-drzwi" className="mt-10">
        <h2 id="czesci-drzwi" className="text-2xl font-semibold">Części i narzędzia — numery klikalne</h2>
        <p className="mt-1 max-w-prose text-sm text-neutral-300">Kliknij numer części, aby otworzyć produkt albo wyszukiwanie na Amazonie. Linki do Amazon.de (tag afiliacyjny tylko po ustawieniu go dla rynku DE) — gdy tag jest aktywny, nie płacisz więcej, prowizja wspiera gmt400.pl. Cen nie pokazujemy. Konkretny produkt (ASIN) tylko dla zestawu Dorman 38416; numery LMC pochodzą z katalogu 1988–98 i dla 1999–2000 wymagają potwierdzenia.</p>
        <div className="mt-4 rounded-2xl border border-amber-500/30 bg-gradient-to-br from-neutral-900 to-neutral-950 px-4 py-3">
          <ul className="space-y-2.5" data-testid="drzwi-parts-all">
            {DRZWI_PARTS.map(part => (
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
          <ul className="mt-2 flex flex-wrap gap-2" data-testid="drzwi-tools-all">
            {DRZWI_TOOLS.map(tool => (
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

      <section aria-labelledby="mapa-drzewka-drzwi" className="mt-10">
        <h2 id="mapa-drzewka-drzwi" className="text-2xl font-semibold">Mapa drzewka</h2>
        <p className="mt-1 max-w-prose text-sm text-neutral-300">{nodeCount} węzłów: opadanie, grzechotanie, pozycje otwarcia, klamka i zamek, szczeliny i uszczelki, tylne drzwi i konserwacja; testy luzu, otworów, zawiasów, zamka, rolki, klamek, szczelin i uszczelek oraz liście rozwiązań od zestawu sworzni po zawiasy przykręcane.</p>
        <ul className="mt-4 grid gap-2 sm:grid-cols-2">
          {Object.values(DRZWI_NODES).map(node => (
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
        <AccordionSection title="Częste pytania o opadające drzwi">
          <FAQ items={faqItems} />
        </AccordionSection>
        <AccordionSection title="Źródła przewodnika">
          <ul className="list-disc space-y-1.5 pl-5 text-sm text-neutral-300">
            <li>Manual serwisowy GM 1999 C/K Truck, tom 4, sekcja Doors: momenty s. 8-1001, regulacja i szczeliny s. 8-1072–8-1073, demontaż drzwi s. 8-1073–8-1078, zawiasy s. 8-1079–8-1086, ogranicznik s. 8-1086, klamki s. 8-1087–8-1092, zamek s. 8-1092–8-1095, wkładka s. 8-1095–8-1096, striker s. 8-1098–8-1099, smarowanie s. 8-1100, uszczelki s. 8-1113–8-1118, opis zawiasów spawanych s. 8-1122, narzędzia s. 8-1126.</li>
            <li>Katalog LMC Truck, Door Components 1988–98, strona 51 (numery zawiasów, sprężyny, zestawu sworzni, zamka, strikera, klamek i uszczelek): <a href="https://media.lmctruck.com/pdf/CD/0051.pdf" target="_blank" rel="noopener noreferrer" className="font-semibold text-amber-300 underline underline-offset-2">media.lmctruck.com/pdf/CD/0051.pdf</a>.</li>
            <li>GM Genuine Parts: tuleja 16632192, wymiary i zastosowania: <a href="https://parts.chevrolet.com/product/gm-genuine-parts-side-door-hinge-bushing-16632192" target="_blank" rel="noopener noreferrer" className="font-semibold text-amber-300 underline underline-offset-2">parts.chevrolet.com</a>.</li>
            <li>Forum gmt400.com (opinie właścicieli, streszczone własnymi słowami): <a href="https://www.gmt400.com/threads/door-handle-and-door-pin-replacement.123/" target="_blank" rel="noopener noreferrer" className="font-semibold text-amber-300 underline underline-offset-2">klamka i sworznie</a>, <a href="https://www.gmt400.com/threads/hinge-assembly-replacement.30507/" target="_blank" rel="noopener noreferrer" className="font-semibold text-amber-300 underline underline-offset-2">wymiana zawiasów</a>, <a href="https://www.gmt400.com/threads/doors-rattle-when-hitting-bumps-in-road.33346/" target="_blank" rel="noopener noreferrer" className="font-semibold text-amber-300 underline underline-offset-2">grzechotanie drzwi</a>.</li>
            <li>Niepewności oznaczone w treści: numery LMC dla 1999–2000, zamiennik strikera Dorman 38428 (gwint/długość do potwierdzenia) oraz zestawy Cunningham bez numeru katalogowego w otwartym źródle.</li>
            <li>Grafiki to własne schematy blueprint SVG bez napisów na rysunku; legenda jest w HTML. Narzędzie generowania obrazów nie było użyte.</li>
          </ul>
        </AccordionSection>
      </div>

      <JsonLd data={jsonLd} />
    </div>
  );
}
