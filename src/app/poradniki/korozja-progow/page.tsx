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
  KOROZJA_GRAPHICS,
  KOROZJA_NODES,
  KOROZJA_PARTS,
  KOROZJA_START,
  KOROZJA_TOOLS,
  KOROZJA_VALUES,
} from '../../../lib/korozja-guide';

export const dynamic = 'force-static';
export const revalidate = false;

import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Korozja progów i narożników kabiny GMT400 — ocena, naprawa, zabezpieczenie',
  description: 'Korozja GMT400: bąble pod lakierem, dziura w progu, miękki narożnik, woda w kabinie, ocena przed zakupem, panele Sherman/OER, wosk, dreny.',
  alternates: { canonical: 'https://www.gmt400.pl/poradniki/korozja-progow' },
  openGraph: {
    type: 'website',
    locale: 'pl_PL',
    siteName: 'GMT400',
    url: 'https://www.gmt400.pl/poradniki/korozja-progow',
    title: 'Korozja progów i narożników kabiny GMT400 | GMT400',
    description: 'Od bąbla pod lakierem do finału: inspekcja kamerą, wstawka czy cały panel, spawanie, lakier i wosk do profili.',
  },
}, { path: '/poradniki/korozja-progow', type: 'article' });

const faqItems = [
  {
    question: 'Mały bąbel na narożniku — czy to tylko lakier?',
    answer: 'Zwykle nie. Narożniki i progi GMT400 gniją od środka zamkniętego profilu, więc bąbel pod lakierem oznacza zazwyczaj większy ubytek wewnątrz. Sprawdź kamerą inspekcyjną przez dren i delikatnym naciskiem, zanim cokolwiek zaszpachlujesz.',
  },
  {
    question: 'Czy nakładka slip-on na próg wystarczy?',
    answer: 'Tylko na zdrowy lub lokalnie naprawiony profil. Nakładka na perforowaną blachę zamyka wilgoć w środku i przyspiesza gnicie, a przy perforacji progu wewnętrznego nie przywraca sztywności. Właściwa naprawa to wycięcie rdzy i panel typ fabryczny albo wstawka.',
  },
  {
    question: 'Czy wypełnić próg pianką montażową, żeby nie gnił?',
    answer: 'Nie. Pianka w profilu trzyma wilgoć przy blasze i blokuje dreny, a GM wymaga otwartych otworów drenażowych po każdej konserwacji (manual 1999 tom 4, s. 8-1420). Zamiast pianki: czysty, suchy profil i wosk lub środek penetrujący aplikowany sondą.',
  },
  {
    question: 'Ile kosztuje naprawa progów w Polsce?',
    answer: 'Nie podajemy kwoty, bo nie zweryfikowaliśmy jej w tej sesji, a zakres zależy od stanu progu wewnętrznego, podłogi i mocowań. Zrób zdjęcia i inspekcję kamerą, a wycenę weź od blacharza po oględzinach — kwoty z forów nie są źródłem.',
  },
];

export default function KorozjaGuidePage() {
  const nodeCount = Object.keys(KOROZJA_NODES).length;
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'HowTo', author: { '@type': 'Organization', '@id': 'https://www.gmt400.pl/#organization', name: 'Redakcja GMT400.pl', url: 'https://www.gmt400.pl/o-projekcie' }, publisher: { '@type': 'Organization', '@id': 'https://www.gmt400.pl/#organization', name: 'Redakcja GMT400.pl', url: 'https://www.gmt400.pl/o-projekcie' }, 
    name: 'Korozja progów i narożników kabiny GMT400: ocena, naprawa, zabezpieczenie',
    description: metadata.description,
    url: 'https://www.gmt400.pl/poradniki/korozja-progow',
    step: [
      { '@type': 'HowToStep', name: 'Nazwij objaw', text: 'Bąble, dziura w progu, miękki narożnik, woda w kabinie, ocena przed zakupem albo zabezpieczenie na zimę.' },
      { '@type': 'HowToStep', name: 'Oceń skalę i źródło wody', text: 'Kamera przez dreny, opukiwanie, miernik lakieru, test wodny, ocena progu wewnętrznego i mocowań.' },
      { '@type': 'HowToStep', name: 'Napraw i zabezpiecz', text: 'Wstawka albo panel spawany punktowo, podkład, masa na złącza, lakier, wosk do profili i drożne dreny.' },
    ],
  };

  return (
    <div className="mx-auto min-h-screen max-w-5xl bg-transparent px-4 py-6 pb-28 text-white sm:px-5 sm:py-10">
      <Breadcrumbs items={[{ label: 'Przewodniki', href: '/poradniki' }, { label: 'Korozja progów' }]} />

      <header className="premium-card mt-3 p-4 sm:p-6">
        <p className="text-xs font-semibold uppercase tracking-widest text-silver-400">Przewodnik krok po kroku · drzewko decyzyjne</p>
        <h1 className="mt-1 text-3xl font-bold sm:text-4xl">Korozja progów i narożników kabiny krok po kroku</h1>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-neutral-300">Bąble pod lakierem, miękki próg, dziura w narożniku albo woda w kabinie? Wybierz kafelek i idź od objawu przez inspekcję kamerą i ocenę konstrukcji do wstawki, wymiany panelu albo zabezpieczenia na polską zimę. Bez pianki w profilach i bez nakładek na zgniłą blachę.</p>
        <div className="mt-3">
          <EntryBadges
            label="Zakres przewodnika korozji progów"
            badges={[
              { label: `Węzły drzewka: ${nodeCount}`, tone: 'accent' },
              { label: 'Progi · narożniki · dreny', tone: 'accent' },
              { label: 'Spawanie · lakier · wosk do profili' },
              { label: 'Źródła: manual GM 1999 tom 4 + forum' },
            ]}
          />
        </div>
        <ul className="mt-4 flex flex-wrap gap-2 text-xs">
          {[
            ['/poradnik-kupujacego', 'Poradnik kupującego'],
            ['/poradniki/wnetrze', 'Przewodnik: wnętrze i deska'],
            ['/poradniki/hvac', 'Przewodnik: HVAC'],
            ['/poradniki/zamiennosc', 'Przewodnik: zamienność części'],
            ['/poradniki/gdzie-kupic', 'Przewodnik: gdzie kupić części'],
            ['/diagnoza', 'Diagnoza objawów'],
            ['/usterki', 'Baza usterek'],
            ['/modele', 'Modele GMT400'],
            ['/vin', 'Dekoder VIN i RPO'],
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
        <GuideTree nodes={KOROZJA_NODES} startId={KOROZJA_START} parts={KOROZJA_PARTS} tools={KOROZJA_TOOLS} graphics={KOROZJA_GRAPHICS} />
      </div>

      <section aria-labelledby="grafiki-korozja" className="mt-10">
        <h2 id="grafiki-korozja" className="text-2xl font-semibold">Korozja na rysunkach technicznych</h2>
        <p className="mt-1 max-w-prose text-sm text-neutral-300">Cztery plansze blueprint bez napisów na rysunku: mapa inspekcji boku nadwozia, przekrój progu z drenami, przekrój narożnika kabiny oraz warstwy zabezpieczenia po naprawie. Legenda w HTML pod każdą grafiką.</p>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {Object.values(KOROZJA_GRAPHICS).map(graphic => (
            <GuideGraphic key={graphic.id} graphic={graphic} />
          ))}
        </div>
      </section>

      <section aria-labelledby="wartosci-korozja" className="mt-10">
        <h2 id="wartosci-korozja" className="text-2xl font-semibold">Zasady i wartości z manuala GM 1999 tom 4</h2>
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
              {KOROZJA_VALUES.map(v => (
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
          Powiązane: <Link href="/poradnik-kupujacego" className="font-semibold text-amber-300 underline underline-offset-2">poradnik kupującego</Link>
          {' · '}<Link href="/usterki" className="font-semibold text-amber-300 underline underline-offset-2">baza usterek</Link>.
        </p>
      </section>

      <section aria-labelledby="czesci-korozja" className="mt-10">
        <h2 id="czesci-korozja" className="text-2xl font-semibold">Panele i materiały — numery klikalne</h2>
        <p className="mt-1 max-w-prose text-sm text-neutral-300">Kliknij numer, aby otworzyć wyszukiwanie na Amazonie. Linki do Amazon.de (tag afiliacyjny tylko po ustawieniu go dla rynku DE) — gdy tag jest aktywny, nie płacisz więcej. Cen i konkretnych produktów (ASIN) nie pokazujemy, bo nie udało się ich zweryfikować w tej sesji; panel dobieraj do wariantu nadwozia i strony, nie tylko rocznika.</p>
        <div className="mt-4 rounded-2xl border border-amber-500/30 bg-gradient-to-br from-neutral-900 to-neutral-950 px-4 py-3">
          <ul className="space-y-2.5" data-testid="korozja-parts-all">
            {KOROZJA_PARTS.map(part => (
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
          <ul className="mt-2 flex flex-wrap gap-2" data-testid="korozja-tools-all">
            {KOROZJA_TOOLS.map(tool => (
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

      <section aria-labelledby="mapa-drzewka-korozja" className="mt-10">
        <h2 id="mapa-drzewka-korozja" className="text-2xl font-semibold">Mapa drzewka</h2>
        <p className="mt-1 max-w-prose text-sm text-neutral-300">{nodeCount} węzłów: bąble, próg, narożnik, woda w kabinie, zakup i zima; inspekcja, skala, konstrukcja, źródło wody, bezpieczeństwo, cięcie, spawanie, wariant bez spawarki, wykończenie, wosk, konserwacja i checklista oraz liście rozwiązań.</p>
        <ul className="mt-4 grid gap-2 sm:grid-cols-2">
          {Object.values(KOROZJA_NODES).map(node => (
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
        <AccordionSection title="Częste pytania o korozję progów">
          <FAQ items={faqItems} />
        </AccordionSection>
        <AccordionSection title="Źródła przewodnika">
          <ul className="list-disc space-y-1.5 pl-5 text-sm text-neutral-300">
            <li>Manual serwisowy GM 1999 C/K Truck, tom 4, rozdział 8: test wodny s. 8-885–8-887, zabezpieczenie antykorozyjne s. 8-1420–8-1422 (blacha cynkowana, podkład na goły metal, masa na złącza, środek penetrujący GM 12346225, drożne dreny, pianka 152,4 mm od ognia).</li>
            <li>Forum gmt400.com (doświadczenie właścicieli, streszczone własnymi słowami): <a href="https://www.gmt400.com/threads/cab-corners-fu3k.53276/" target="_blank" rel="noopener noreferrer" className="font-semibold text-amber-300 underline underline-offset-2">narożniki, bąble i klej wygłuszenia</a>, <a href="https://www.gmt400.com/threads/cadb-corners-and-rockers.59989/" target="_blank" rel="noopener noreferrer" className="font-semibold text-amber-300 underline underline-offset-2">gnicie od środka i inhibitory</a> oraz <a href="https://www.gmt400.com/threads/cost-to-fix.5795/page-2" target="_blank" rel="noopener noreferrer" className="font-semibold text-amber-300 underline underline-offset-2">wariant bez spawania i jego granice</a>.</li>
            <li>Numery paneli z katalogów wtórnych otwartych 22.12.2026: Sherman 900-03L/R i 900-02L/R (progi), OER T70203/T70204, T70625/T70626, T70770, T70824/T70825 (narożniki), OER T71125–T71128 (mocowania kabiny), Classic Parts 44-4651/44-4652 (próg wewnętrzny, przykład). Dopasowanie zawsze potwierdź wariantem nadwozia i stroną.</li>
            <li>Niepewności oznaczone w treści: koszt naprawy w Polsce nie został zweryfikowany w sesji i nie jest podawany; drut 0.023&quot; to praktyka właścicieli, nie specyfikacja GM.</li>
            <li>Grafiki to własne schematy blueprint SVG bez napisów na rysunku; legenda jest w HTML. Narzędzie generowania obrazów nie było użyte.</li>
          </ul>
        </AccordionSection>
      </div>

      <JsonLd data={jsonLd} />
    </div>
  );
}
