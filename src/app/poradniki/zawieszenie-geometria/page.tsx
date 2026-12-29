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
  ZAWIESZENIE_GRAPHICS,
  ZAWIESZENIE_NODES,
  ZAWIESZENIE_PARTS,
  ZAWIESZENIE_START,
  ZAWIESZENIE_TOOLS,
  ZAWIESZENIE_VALUES,
} from '../../../lib/zawieszenie-guide';

export const dynamic = 'force-static';
export const revalidate = false;

import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Zawieszenie i geometria GMT400 — torsion crank, lift IFS, lowering, SAS',
  description: 'Zawieszenie GMT400: torsion crank, wysokość Z, lift IFS 4–6 cali, body lift, lowering 2WD/4x4, SAS, geometria caster/camber/toe, formalności PL.',
  alternates: { canonical: 'https://www.gmt400.pl/poradniki/zawieszenie-geometria' },
  openGraph: {
    type: 'website',
    locale: 'pl_PL',
    siteName: 'GMT400',
    url: 'https://www.gmt400.pl/poradniki/zawieszenie-geometria',
    title: 'Zawieszenie i geometria GMT400 — przewodnik krok po kroku',
    description: 'Od cranku drążków po SAS: wysokość, kąty półosi i geometria bez mitów.',
  },
}, { path: '/poradniki/zawieszenie-geometria', type: 'article' });

const faqItems = [
  { question: 'Ile mogę dokręcić drążki skrętne (torsion crank)?', answer: 'Wyrównanie przodu o ok. 1–2 cale to zakres, który właściciele uznają za rozsądny. Powyżej znika skok odbicia (droop), rosną kąty półosi i sworzni, a geometria ucieka. Klucze leveling nie zmieniają tych granic — zmieniają tylko punkt startu regulacji.' },
  { question: 'Lift IFS czy SAS pod 35 cali?', answer: 'Kompletny lift IFS 4–6 cali z diff drop zwykle wystarcza pod ok. 35 cali przy jeździe mieszanej. SAS ma sens przy większych oponach i ciężkim terenie, ale to przebudowa mostu, kierowania, hamulców, wałów i formalności w Polsce.' },
  { question: 'Czy po cranku albo lowering potrzebna jest geometria?', answer: 'Tak. Każda zmiana wysokości zmienia camber, caster i toe. Ustawiaj do wartości fabrycznych dla swojej wersji C/K i GVW, na docelowej wysokości, z wydrukiem przed/po.' },
  { question: '4/6 lowering: czy C-notch jest konieczny?', answer: 'Przy flip kicie i ok. 6 calach obniżenia tyłu tak — most potrzebuje miejsca w ramie. Łagodniejsze 2/4 na wieszakach i jarzmach robi się bez cięcia ramy.' },
];

export default function ZawieszenieGuidePage() {
  const nodeCount = Object.keys(ZAWIESZENIE_NODES).length;
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'HowTo', author: { '@type': 'Organization', '@id': 'https://www.gmt400.pl/#organization', name: 'Redakcja GMT400.pl', url: 'https://www.gmt400.pl/o-projekcie' }, publisher: { '@type': 'Organization', '@id': 'https://www.gmt400.pl/#organization', name: 'Redakcja GMT400.pl', url: 'https://www.gmt400.pl/o-projekcie' }, 
    name: 'Zawieszenie i geometria GMT400',
    description: metadata.description,
    url: 'https://www.gmt400.pl/poradniki/zawieszenie-geometria',
    step: [
      { '@type': 'HowToStep', name: 'Rozpoznaj auto i cel', text: 'Napęd C/K, seria, GVW, obecna wysokość i docelowa opona wybierają między crankiem, liftem IFS, lowering a SAS.' },
      { '@type': 'HowToStep', name: 'Rebuild przed modyfikacją', text: 'Sworznie, tuleje, drążki, pitman i idler bez luzów; dopiero potem zmiana wysokości.' },
      { '@type': 'HowToStep', name: 'Geometria i kontrola', text: 'Caster, camber, toe do wartości manuala GM, wydruk przed/po, kontrola przewodów przy zwisie i dokręceń.' },
    ],
  };

  return (
    <div className="mx-auto min-h-screen max-w-5xl bg-transparent px-4 py-6 pb-28 text-white sm:px-5 sm:py-10">
      <Breadcrumbs items={[{ label: 'Poradniki', href: '/poradniki' }, { label: 'Zawieszenie i geometria' }]} />

      <header className="premium-card mt-3 p-4 sm:p-6">
        <p className="text-xs font-semibold uppercase tracking-widest text-silver-400">Przewodnik krok po kroku · drzewko decyzyjne</p>
        <h1 className="mt-1 text-3xl font-bold sm:text-4xl">Zawieszenie i geometria GMT400 — crank, lift, lowering, SAS</h1>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-neutral-300">Torsion crank i wysokość Z, lift IFS z diff drop, body lift, lowering 2WD i 4x4, SAS na sztywnym moście, rebuild IFS oraz geometria caster/camber/toe z manuala GM. Wybierz kafelek: od celu i opony do planu z kontrolą i formalnościami w Polsce. Luzy i stukanie diagnozuj w przewodniku Kierownica i zawieszenie.</p>
        <div className="mt-3">
          <EntryBadges
            label="Zakres przewodnika Zawieszenie i geometria"
            badges={[
              { label: `Węzły drzewka: ${nodeCount}`, tone: 'accent' },
              { label: '1988–2000', tone: 'accent' },
              { label: 'Crank · lift IFS · lowering · SAS' },
              { label: 'Geometria z manuala GM · PL' },
            ]}
          />
        </div>
        <ul className="mt-4 flex flex-wrap gap-2 text-xs">
          {[
            ['/poradniki/kierownica-zawieszenie', 'Kierownica i zawieszenie'],
            ['/poradniki/felgi-opony', 'Felgi i opony'],
            ['/poradniki/naped-4x4', 'Napęd 4x4'],
            ['/poradniki/tylny-most', 'Tylny most i G80'],
            ['/poradniki/hamulce-abs', 'Hamulce i ABS'],
            ['/poradniki/drac-vssb', 'DRAC/VSSB'],
            ['/poradniki/zamiennosc', 'Zamienność części'],
            ['/poradniki/gdzie-kupic', 'Gdzie kupić części'],
            ['/poradniki/korozja-progow', 'Korozja progów i ramy'],
            ['/momenty-dokrecania', 'Momenty dokręcania'],
            ['/diagnoza', 'Diagnoza objawów'],
            ['/narzedzia/rpo', 'Dekoder RPO'],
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
        <GuideTree nodes={ZAWIESZENIE_NODES} startId={ZAWIESZENIE_START} parts={ZAWIESZENIE_PARTS} tools={ZAWIESZENIE_TOOLS} graphics={ZAWIESZENIE_GRAPHICS} />
      </div>

      <section aria-labelledby="grafiki-zawieszenie" className="mt-10">
        <h2 id="grafiki-zawieszenie" className="text-2xl font-semibold">Zawieszenie na rysunkach technicznych</h2>
        <p className="mt-1 max-w-prose text-sm text-neutral-300">Cztery plansze blueprint bez napisów na rysunku: torsion crank, lift IFS z diff drop, lowering flip + C-notch oraz SAS z geometrią mostu. Legenda w HTML pod każdą grafiką.</p>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {Object.values(ZAWIESZENIE_GRAPHICS).map(graphic => (
            <GuideGraphic key={graphic.id} graphic={graphic} />
          ))}
        </div>
      </section>

      <section aria-labelledby="wartosci-zawieszenie" className="mt-10">
        <h2 id="wartosci-zawieszenie" className="text-2xl font-semibold">Wartości i procedury ze źródłami</h2>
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
              {ZAWIESZENIE_VALUES.map(v => (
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

      <section aria-labelledby="czesci-zawieszenie" className="mt-10">
        <h2 id="czesci-zawieszenie" className="text-2xl font-semibold">Części i narzędzia — numery klikalne</h2>
        <p className="mt-1 max-w-prose text-sm text-neutral-300">Kliknij numer części, aby otworzyć wyszukiwanie na Amazonie. Linki do Amazon.de (tag afiliacyjny tylko po ustawieniu go dla rynku DE) — gdy tag jest aktywny, nie płacisz więcej. Konkretnych produktów (ASIN) i cen nie pokazujemy, bo nie zweryfikowaliśmy ich w tej sesji; dobór potwierdź po VIN/RPO, napędzie, serii i GVW.</p>
        <div className="mt-4 rounded-2xl border border-amber-500/30 bg-gradient-to-br from-neutral-900 to-neutral-950 px-4 py-3">
          <ul className="space-y-2.5" data-testid="zawieszenie-parts-all">
            {ZAWIESZENIE_PARTS.map(part => (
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
          <ul className="mt-2 flex flex-wrap gap-2" data-testid="zawieszenie-tools-all">
            {ZAWIESZENIE_TOOLS.map(tool => (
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

      <section aria-labelledby="mapa-drzewka-zawieszenie" className="mt-10">
        <h2 id="mapa-drzewka-zawieszenie" className="text-2xl font-semibold">Mapa drzewka</h2>
        <p className="mt-1 max-w-prose text-sm text-neutral-300">{nodeCount} węzłów: rozpoznanie auta, torsion crank, lift IFS, body lift, lowering 2WD/4x4, SAS, rebuild IFS, geometria, plany rozwiązań, formalności w Polsce i mity.</p>
        <ul className="mt-4 grid gap-2 sm:grid-cols-2">
          {Object.values(ZAWIESZENIE_NODES).map(node => (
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
        <AccordionSection title="Częste pytania o zawieszenie GMT400">
          <FAQ items={faqItems} />
        </AccordionSection>
        <AccordionSection title="Źródła przewodnika">
          <ul className="list-disc space-y-1.5 pl-5 text-sm text-neutral-300">
            <li>Manual serwisowy GM 1999 C/K Truck tom 1: geometria s. 3-19–3-30, zawieszenie przednie s. 3-31–3-86, sworznie s. 3-36–3-37 — te same strony, na których stoi przewodnik Kierownica i zawieszenie.</li>
            <li>Instrukcja Skyjacker C4626K/C4636K (1988+ Full-Size 4WD) i instrukcja body lift Summit SUM-7811300 (1995–1998), otwarte w sesji budowy: wsporniki dyferencjału, poprzeczki drążków, luz odbojnika, przedłużka wałka kierowniczego.</li>
            <li>Forum gmt400.com (opinie i doświadczenia właścicieli, streszczone własnymi słowami): <a href="https://www.gmt400.com/threads/leveling-kit.71119/" target="_blank" rel="noopener noreferrer" className="font-semibold text-amber-300 underline underline-offset-2">leveling kit / crank</a>, <a href="https://www.gmt400.com/threads/4x4-lowering-faq.75486/" target="_blank" rel="noopener noreferrer" className="font-semibold text-amber-300 underline underline-offset-2">4x4 lowering FAQ</a>, <a href="https://www.gmt400.com/threads/solid-axle-conversion-tech.7718/" target="_blank" rel="noopener noreferrer" className="font-semibold text-amber-300 underline underline-offset-2">Solid Axle Conversion Tech</a>.</li>
            <li>Przewodnik lowering 1988–98 C1500 otwarty w sesji (streszczenie ofert producentów): <a href="https://truesuspension.com/obs-lowering-kit-1988-98-chevy-c1500-guide" target="_blank" rel="noopener noreferrer" className="font-semibold text-amber-300 underline underline-offset-2">kombinacje 2/4 i 4/6, zwrotnice, flip i C-notch</a>.</li>
            <li>Wysokość Z: kopia procedury osoby trzeciej otwarta w sesji (ok. 6 mm na obrót śruby) oznaczona w przewodniku jako NIEPEWNOŚĆ — to nie potwierdzenie producenta; docelową wartość bierz z manuala swojego rocznika.</li>
            <li>Przepisy PL opisane ogólnie (art. 81 ust. 11 pkt 3 Prawa o ruchu drogowym wg omówienia otwartego w sesji) — informacja ogólna, nie porada prawna.</li>
            <li>Grafiki to własne schematy blueprint SVG bez napisów na rysunku; legenda jest w HTML.</li>
          </ul>
        </AccordionSection>
      </div>

      <JsonLd data={jsonLd} />
    </div>
  );
}
