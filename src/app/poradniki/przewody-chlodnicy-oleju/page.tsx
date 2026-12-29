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
  OLEJ_GRAPHICS,
  OLEJ_NODES,
  OLEJ_PARTS,
  OLEJ_START,
  OLEJ_TOOLS,
  OLEJ_VALUES,
} from '../../../lib/przewody-oleju-guide';

export const dynamic = 'force-static';
export const revalidate = false;

import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Przewody chłodnicy oleju GMT400 — wycieki, AN/PTFE, delete',
  description: 'Przewody chłodnicy oleju GMT400: plama pod przodem, wycieki na zagniotach, klipsy szybkozłączy, utrata ciśnienia, przewody fabryczne kontra AN/PTFE.',
  alternates: { canonical: 'https://www.gmt400.pl/poradniki/przewody-chlodnicy-oleju' },
  openGraph: {
    type: 'website',
    locale: 'pl_PL',
    siteName: 'GMT400',
    url: 'https://www.gmt400.pl/poradniki/przewody-chlodnicy-oleju',
    title: 'Przewody chłodnicy oleju GMT400 — wycieki, AN/PTFE, delete | GMT400',
    description: 'Od plamy oleju i zerowego ciśnienia do finału: zagnioty, klipsy, przewody fabryczne, AN/PTFE albo świadomy delete z monitoringiem.',
  },
}, { path: '/poradniki/przewody-chlodnicy-oleju', type: 'article' });

const faqItems = [
  {
    question: 'Cieknie na zagniocie przewodu — mogę jeździć i dolewać olej?',
    answer: 'Nie traktuj tego jako drobiazgu. Zagniot guma–metal najpierw się poci, potem kapie, a pęknięty wąż albo klips potrafi opróżnić silnik z oleju w trasie przy zerowym ciśnieniu i ryzyku pożaru na gorącym wydechu. Wymień parę przewodów albo przebuduj układ na AN/PTFE i sprawdź ciśnienie manometrem po naprawie.',
  },
  {
    question: 'Czy mogę usunąć chłodnicę oleju (delete)?',
    answer: 'Tylko przy lekkiej eksploatacji bez holowania i z monitoringiem temperatury oleju. Przy przyczepie, ciężkiej pracy, upale i dieslu 6.5 chłodnica zostaje. Delete podnosi temperaturę oleju pod obciążeniem, a olej syntetyczny nie zastępuje chłodnicy. W 7.4 pamiętaj o fabrycznych korkach bloku i restryktorze złączki, w small blocku gwint korków zweryfikuj na aucie.',
  },
  {
    question: 'AN -6 czy -8 i jakie gwinty do konwersji PTFE?',
    answer: 'Recepty właścicieli są rozjechane: jedni budują -6, inni -8, a gwinty podają jako 3/8 cala NPT przy adapterze i M20x1.5 z o-ringiem przy chłodnicy. Zmierz gwinty i trasę na swoim aucie przed zakupem. Niezależnie od rozmiaru zostaw odcinek elastyczny, bo silnik pracuje na poduszkach, a chłodnica stoi sztywno.',
  },
  {
    question: 'Ciśnienie oleju zniknęło w trasie — co dalej?',
    answer: 'Zgaś silnik od razu i nie odpalaj ponownie, dopóki nie znajdziesz przyczyny. Po ostygnięciu sprawdź bagnet i spód auta, wymień uszkodzony przewód lub klips wraz z parą o tym samym wieku, załóż nowy filtr i uzupełnij olej. Pierwsze odpalenie z manometrem; opiłki w oleju, hałas albo niskie ciśnienie oznaczają diagnozę panewek w warsztacie.',
  },
];

export default function PrzewodyOlejuGuidePage() {
  const nodeCount = Object.keys(OLEJ_NODES).length;
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'HowTo', author: { '@type': 'Organization', '@id': 'https://www.gmt400.pl/#organization', name: 'Redakcja GMT400.pl', url: 'https://www.gmt400.pl/o-projekcie' }, publisher: { '@type': 'Organization', '@id': 'https://www.gmt400.pl/#organization', name: 'Redakcja GMT400.pl', url: 'https://www.gmt400.pl/o-projekcie' }, 
    name: 'Diagnostyka przewodów chłodnicy oleju GMT400: wycieki, AN/PTFE, delete',
    description: metadata.description,
    url: 'https://www.gmt400.pl/poradniki/przewody-chlodnicy-oleju',
    step: [
      { '@type': 'HowToStep', name: 'Zabezpiecz silnik', text: 'Zero ciśnienia, dym albo strumień oleju: gaś silnik, nie odpalaj, laweta zamiast jazdy.' },
      { '@type': 'HowToStep', name: 'Zlokalizuj wyciek', text: 'Umyj silnik, przejedź, papier pod autem i 15 minut; rozdziel zagniot, klips, adapter, filtr i miskę.' },
      { '@type': 'HowToStep', name: 'Napraw i zmierz ciśnienie', text: 'Przewody fabryczne, AN/PTFE albo świadomy delete; potem manometr na ciepłym silniku i suchy spód po jeździe próbnej.' },
    ],
  };

  return (
    <div className="mx-auto min-h-screen max-w-5xl bg-transparent px-4 py-6 pb-28 text-white sm:px-5 sm:py-10">
      <Breadcrumbs items={[{ label: 'Przewodniki', href: '/poradniki' }, { label: 'Przewody chłodnicy oleju' }]} />

      <header className="premium-card mt-3 p-4 sm:p-6">
        <p className="text-xs font-semibold uppercase tracking-widest text-silver-400">Przewodnik krok po kroku · drzewko decyzyjne</p>
        <h1 className="mt-1 text-3xl font-bold sm:text-4xl">Przewody chłodnicy oleju — wycieki, AN/PTFE i delete krok po kroku</h1>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-neutral-300">Plama oleju pod przodem, wilgotny zagniot, cieknące szybkozłącze albo ciśnienie, które zniknęło w trasie? Wybierz kafelek i idź od objawu przez lokalizację wycieku do przewodów fabrycznych, przebudowy AN/PTFE albo świadomego delete. Zero ciśnienia oleju oznacza stop i lawetę, nie jazdę do domu.</p>
        <div className="mt-3">
          <EntryBadges
            label="Zakres przewodnika przewodów chłodnicy oleju"
            badges={[
              { label: `Węzły drzewka: ${nodeCount}`, tone: 'accent' },
              { label: 'Zagnioty · klipsy · adapter', tone: 'accent' },
              { label: 'OEM · AN/PTFE · delete' },
              { label: 'Źródła: manual GM 1999 tom 2 + forum' },
            ]}
          />
        </div>
        <ul className="mt-4 flex flex-wrap gap-2 text-xs">
          {[
            ['/poradniki/chlodzenie', 'Przewodnik: chłodzenie silnika'],
            ['/poradniki/skrzynia-4l60e', 'Przewodnik: skrzynia 4L60-E'],
            ['/diy/wymiana-oleju-silnikowego', 'DIY: wymiana oleju silnikowego'],
            ['/poradniki/zamiennosc', 'Przewodnik: zamienność części'],
            ['/poradniki/gdzie-kupic', 'Przewodnik: gdzie kupić części'],
            ['/holowanie', 'Holowanie przyczepy'],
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
        <GuideTree nodes={OLEJ_NODES} startId={OLEJ_START} parts={OLEJ_PARTS} tools={OLEJ_TOOLS} graphics={OLEJ_GRAPHICS} />
      </div>

      <section aria-labelledby="grafiki-olej" className="mt-10">
        <h2 id="grafiki-olej" className="text-2xl font-semibold">Chłodnica oleju na rysunkach technicznych</h2>
        <p className="mt-1 max-w-prose text-sm text-neutral-300">Cztery plansze blueprint bez napisów na rysunku: obieg adapter–przewody–chłodnica, przekrój zagniotu guma–metal, szybkozłącze z klipsem w widoku rozstrzelonym oraz trzy warianty naprawy OEM, AN/PTFE i delete. Legenda w HTML pod każdą grafiką.</p>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {Object.values(OLEJ_GRAPHICS).map(graphic => (
            <GuideGraphic key={graphic.id} graphic={graphic} />
          ))}
        </div>
      </section>

      <section aria-labelledby="wartosci-olej" className="mt-10">
        <h2 id="wartosci-olej" className="text-2xl font-semibold">Wartości i momenty z manuala GM 1999</h2>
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
              {OLEJ_VALUES.map(v => (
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

      <section aria-labelledby="czesci-olej" className="mt-10">
        <h2 id="czesci-olej" className="text-2xl font-semibold">Części i narzędzia — numery klikalne</h2>
        <p className="mt-1 max-w-prose text-sm text-neutral-300">Kliknij numer części, aby otworzyć wyszukiwanie na Amazonie. Linki do Amazon.de (tag afiliacyjny tylko po ustawieniu go dla rynku DE) — gdy tag jest aktywny, nie płacisz więcej. Cen i konkretnych produktów (ASIN) nie pokazujemy, bo nie udało się ich zweryfikować w tej sesji; numery przykładowe wymagają potwierdzenia silnika, pozycji i gwintu.</p>
        <div className="mt-4 rounded-2xl border border-amber-500/30 bg-gradient-to-br from-neutral-900 to-neutral-950 px-4 py-3">
          <ul className="space-y-2.5" data-testid="olej-parts-all">
            {OLEJ_PARTS.map(part => (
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
          <ul className="mt-2 flex flex-wrap gap-2" data-testid="olej-tools-all">
            {OLEJ_TOOLS.map(tool => (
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

      <section aria-labelledby="mapa-drzewka-olej" className="mt-10">
        <h2 id="mapa-drzewka-olej" className="text-2xl font-semibold">Mapa drzewka</h2>
        <p className="mt-1 max-w-prose text-sm text-neutral-300">{nodeCount} węzłów: plama i ubytek oleju, nagła utrata ciśnienia, zagnioty, szybkozłącza i adapter, decyzja OEM/AN/delete oraz kontrola po naprawie; testy lokalizacji, zagniotu, klipsa, wymiany fabrycznej, AN/PTFE, delete, bezpieczeństwa, ciśnienia, chłodnicy, doboru części i jakości zamienników oraz liście rozwiązań.</p>
        <ul className="mt-4 grid gap-2 sm:grid-cols-2">
          {Object.values(OLEJ_NODES).map(node => (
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
        <AccordionSection title="Częste pytania o przewody chłodnicy oleju">
          <FAQ items={faqItems} />
        </AccordionSection>
        <AccordionSection title="Źródła przewodnika">
          <ul className="list-disc space-y-1.5 pl-5 text-sm text-neutral-300">
            <li>Manual serwisowy GM 1999 C/K Truck, tom 2: wymiana przewodów chłodnicy oleju s. 6-693–6-699, adapter filtra 5.0/5.7 s. 6-83–6-84, 6-114 i 6-199, diagnostyka ciśnienia i wycieków s. 6-35–6-37, smarowanie 5.0/5.7 s. 6-221–6-222, smarowanie i zawór obejścia chłodnicy 6.5 s. 6-430–6-431, złączki 6.5 s. 6-397, porty 7.4 s. 6-554 i 6-617; tom 1: pojemności s. 0-43.</li>
            <li>Forum gmt400.com (doświadczenie właścicieli, streszczone własnymi słowami): <a href="https://www.gmt400.com/threads/oil-cooler-lines.60859/" target="_blank" rel="noopener noreferrer" className="font-semibold text-amber-300 underline underline-offset-2">zagnioty, PTFE i odcinek elastyczny</a>, <a href="https://www.gmt400.com/threads/oil-lines.44328/page-2" target="_blank" rel="noopener noreferrer" className="font-semibold text-amber-300 underline underline-offset-2">przewody AN, restryktor 7.4 i holowanie</a>, <a href="https://www.gmt400.com/threads/delete-oil-cooler-lines.27927/page-2" target="_blank" rel="noopener noreferrer" className="font-semibold text-amber-300 underline underline-offset-2">delete chłodnicy i korki</a> oraz <a href="https://www.gmt400.com/threads/bad-day.72181/" target="_blank" rel="noopener noreferrer" className="font-semibold text-amber-300 underline underline-offset-2">nagła utrata ciśnienia przez pęknięty klips</a>.</li>
            <li>Numery części z katalogów wtórnych otwartych 22.12.2026: dolny przewód Sunsong 5801010 / Dorman 625-123 dla części aplikacji 1996–2000, złączki Dorman 800-705 i 800-701. Dopasowanie zawsze potwierdź silnikiem, pozycją i gwintem.</li>
            <li>Niepewności oznaczone w treści: gwinty i rozmiar konwersji AN (-6 albo -8, 3/8 NPT, M20x1.5 z o-ringiem) oraz trwałość konkretnych zamienników. Delete nie ma w manualu progu temperatury oleju — dlatego przewodnik wymaga wskaźnika temperatury zamiast zgadywania.</li>
            <li>Grafiki to własne schematy blueprint SVG bez napisów na rysunku; legenda jest w HTML. Narzędzie generowania obrazów nie było użyte.</li>
          </ul>
        </AccordionSection>
      </div>

      <JsonLd data={jsonLd} />
    </div>
  );
}
