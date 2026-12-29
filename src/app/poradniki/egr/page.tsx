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
  EGR_GRAPHICS,
  EGR_NODES,
  EGR_PARTS,
  EGR_START,
  EGR_TOOLS,
  EGR_VALUES,
} from '../../../lib/egr-guide';

export const dynamic = 'force-static';
export const revalidate = false;

import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'EGR Vortec — P0401, P0404, czyszczenie, wymiana i delete',
  description:
    'EGR Vortec 5.0 L30 / 5.7 L31 / 7.4 L29 (1996–2000): kody P0401, P0404, P0405, P1404, test skanerem, czyszczenie, wymiana 10→25 N·m, delete i prawo PL/UE.',
  alternates: { canonical: 'https://www.gmt400.pl/poradniki/egr' },
  openGraph: {
    type: 'website',
    locale: 'pl_PL',
    siteName: 'GMT400',
    url: 'https://www.gmt400.pl/poradniki/egr',
    title: 'EGR Vortec — przewodnik krok po kroku',
    description: 'Od kodu P0401 do rozwiązania: test przepływu, czyszczenie kanałów, wymiana zaworu, delete bez ściemy.',
  },
}, { path: '/poradniki/egr', type: 'article' });

const faqItems = [
  {
    question: 'Co oznacza kod P0401 w Vortec 5.7?',
    answer:
      'Komputer przy hamowaniu otwiera zawór EGR i patrzy na czujnik MAP: ciśnienie w kolektorze ma wzrosnąć. Za mały wzrost przez ponad 2 s ustawia P0401 (manual GM 1999 tom 2, s. 6-1169–6-1170). Najczęściej winny jest nagar zwężający kanały, nie martwy zawór.',
  },
  {
    question: 'Czy zawór EGR można wyczyścić zamiast wymieniać?',
    answer:
      'Kanały i gniazdo tak — manual prowadzi od kontroli zwężenia przez czyszczenie do testu (tom 2, s. 6-1171). Zaworu liniowego nie wolno moczyć w rozpuszczalniku (element elektryczny, s. 6-1510), a jeśli nagar nie pozwala iglicy uszczelnić gniazda, zawór się wymienia.',
  },
  {
    question: 'Jakim momentem dokręca się zawór EGR?',
    answer:
      'Śruby kołnierza etapami: 10 N·m, potem finalnie 25 N·m — dla 5.0/5.7 (tom 2, s. 6-1511) i 7.4 (tom 3, s. 6-2526). Zawsze nowa uszczelka i ta sama pozycja zaworu (nie obracaj o 180°).',
  },
  {
    question: 'Czy delete EGR jest legalny w Polsce?',
    answer:
      'Na drodze publicznej nie: pojazd ma nie emitować ponad limity (Prawo o ruchu drogowym art. 66), a brak fabrycznego urządzenia ograniczania emisji to usterka istotna na badaniu technicznym. Pełny delete (zaślepki + program) opisujemy tylko dla pojazdów poza drogą publiczną, z konsekwencjami wprost.',
  },
];

export default function EgrGuidePage() {
  const nodeCount = Object.keys(EGR_NODES).length;
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'HowTo', author: { '@type': 'Organization', '@id': 'https://www.gmt400.pl/#organization', name: 'Redakcja GMT400.pl', url: 'https://www.gmt400.pl/o-projekcie' }, publisher: { '@type': 'Organization', '@id': 'https://www.gmt400.pl/#organization', name: 'Redakcja GMT400.pl', url: 'https://www.gmt400.pl/o-projekcie' }, 
    name: 'Diagnostyka, czyszczenie i wymiana zaworu EGR Vortec',
    description: metadata.description,
    url: 'https://www.gmt400.pl/poradniki/egr',
    step: [
      { '@type': 'HowToStep', name: 'Wybierz objaw lub kod', text: 'P0401, P0404, P0405, P1404, nierówny bieg jałowy albo pytanie o delete.' },
      { '@type': 'HowToStep', name: 'Wykonaj test przepływu', text: 'Powyżej 1500 obr/min wymuś skanerem EGR na 100% — obroty mają spaść.' },
      { '@type': 'HowToStep', name: 'Napraw wskazane źródło', text: 'Czyszczenie kanałów, wymiana zaworu 10→25 N·m, elektryka albo MAP; potem kasowanie, relearn iglicy i test drogowy.' },
    ],
  };

  return (
    <div className="mx-auto min-h-screen max-w-5xl bg-transparent px-4 py-6 pb-28 text-white sm:px-5 sm:py-10">
      <Breadcrumbs items={[{ label: 'Przewodniki', href: '/poradniki' }, { label: 'EGR Vortec' }]} />

      <header className="premium-card mt-3 p-4 sm:p-6">
        <p className="text-xs font-semibold uppercase tracking-widest text-silver-400">Przewodnik krok po kroku · drzewko decyzyjne</p>
        <h1 className="mt-1 text-3xl font-bold sm:text-4xl">EGR Vortec — od kodu P0401 do rozwiązania</h1>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-neutral-300">
          Świeci Check Engine z P0401/P0404/P1404, silnik nierówno pracuje na biegu jałowym, gaśnie albo
          stuka pod obciążeniem? Wybierz kafelek objawu i idź testami — wymuszeniem zaworu skanerem,
          położeniem zadanym kontra rzeczywistym, pomiarami elektrycznymi i inspekcją kanałów — do
          rozwiązania. Zakres główny: zawór liniowy Vortec 5.0 L30, 5.7 L31 i 7.4 L29 1996–2000;
          diesel 6.5 i starsze TBI mają inny układ i osobny węzeł. Delete omawiamy uczciwie: opinia,
          prawo PL/UE i pełna instrukcja tylko poza drogą publiczną.
        </p>
        <div className="mt-3">
          <EntryBadges
            label="Zakres przewodnika EGR"
            badges={[
              { label: `Węzły drzewka: ${nodeCount}`, tone: 'accent' },
              { label: 'Silniki: L30 / L31 / L29 (+ L35, 6.5, TBI)', tone: 'accent' },
              { label: 'Lata: 1996–2000' },
              { label: 'Źródła: manual GM 1999 tom 2–3' },
            ]}
          />
        </div>
        <ul className="mt-4 flex flex-wrap gap-2 text-xs">
          {[
            ['/silniki/5-7-vortec-l31', 'Karta silnika L31'],
            ['/silniki/7-4-vortec-l29', 'Karta silnika L29'],
            ['/kody-obd/p0401', 'Kod P0401'],
            ['/kody-obd/p0404', 'Kod P0404'],
            ['/kody-obd/p1404', 'Kod P1404'],
            ['/poradniki/zaplon', 'Przewodnik: zapłon'],
            ['/poradniki/paliwo-csfi', 'Przewodnik: paliwo CSFI'],
            ['/poradniki/uszczelki-kolektora', 'Przewodnik: uszczelki kolektora'],
            ['/diagnoza', 'Diagnoza objawów'],
            ['/diy/wymiana-zaworu-egr', 'DIY: wymiana zaworu EGR'],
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
        <GuideTree nodes={EGR_NODES} startId={EGR_START} parts={EGR_PARTS} tools={EGR_TOOLS} graphics={EGR_GRAPHICS} />
      </div>

      <section aria-labelledby="grafiki-egr" className="mt-10">
        <h2 id="grafiki-egr" className="text-2xl font-semibold">Układ EGR na rysunkach technicznych</h2>
        <p className="mt-1 max-w-prose text-sm text-neutral-300">
          Cztery plansze blueprint: układ EGR w całości, przekrój zaworu liniowego z nagarem, test
          przepływu skanerem oraz czyszczenie kanałów. To schematy poglądowe, nie zdjęcia — legenda pod każdą grafiką.
        </p>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {Object.values(EGR_GRAPHICS).map(graphic => (
            <GuideGraphic key={graphic.id} graphic={graphic} />
          ))}
        </div>
      </section>

      <section aria-labelledby="wartosci-egr" className="mt-10">
        <h2 id="wartosci-egr" className="text-2xl font-semibold">Wartości zweryfikowane w manualu GM 1999</h2>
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
              {EGR_VALUES.map(v => (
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

      <section aria-labelledby="czesci-egr" className="mt-10">
        <h2 id="czesci-egr" className="text-2xl font-semibold">Części i narzędzia — numery klikalne</h2>
        <p className="mt-1 max-w-prose text-sm text-neutral-300">
          Kliknij numer części, aby otworzyć wyszukiwanie na Amazonie. Linki do Amazon.de (tag afiliacyjny tylko po ustawieniu go dla rynku DE) —
          nie płacisz więcej. Cen i konkretnych produktów (ASIN) nie pokazujemy, bo nie udało się ich
          zweryfikować w tej sesji; numery zaworów pochodzą z katalogów zamienników i wymagają weryfikacji po VIN.
        </p>
        <div className="mt-4 rounded-2xl border border-amber-500/30 bg-gradient-to-br from-neutral-900 to-neutral-950 px-4 py-3">
          <ul className="space-y-2.5" data-testid="egr-parts-all">
            {EGR_PARTS.map(part => (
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
          <ul className="mt-2 flex flex-wrap gap-2" data-testid="egr-tools-all">
            {EGR_TOOLS.map(tool => (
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

      <section aria-labelledby="mapa-drzewka-egr" className="mt-10">
        <h2 id="mapa-drzewka-egr" className="text-2xl font-semibold">Mapa drzewka</h2>
        <p className="mt-1 max-w-prose text-sm text-neutral-300">
          {nodeCount} węzłów: wejście od kodu lub objawu, gałęzie testów przepływu, położenia iglicy
          i elektryki, obie szkoły czyszczenie/wymiana oraz liście rozwiązań od kanałów po delete
          poza drogą publiczną.
        </p>
        <ul className="mt-4 grid gap-2 sm:grid-cols-2">
          {Object.values(EGR_NODES).map(node => (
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
        <AccordionSection title="Częste pytania o EGR">
          <FAQ items={faqItems} />
        </AccordionSection>
        <AccordionSection title="Źródła przewodnika">
          <ul className="list-disc space-y-1.5 pl-5 text-sm text-neutral-300">
            <li>Manual serwisowy GM 1999 C/K Truck, tom 2 (GMT/99-CK-2) — P0401 s. 6-1169–6-1171, P0404 s. 6-1172, P0405 s. 6-1177, P1404 s. 6-1316, wymiana zaworu i rury s. 6-1510–6-1513.</li>
            <li>Manual serwisowy GM 1999 C/K Truck, tom 3 (GMT/99-CK-3) — P0401 dla 7.4 s. 6-2204, wymiana zaworu L29 s. 6-2526, czyszczenie układu s. 6-2527, rura L29 s. 6-2528, diesel P0400 s. 6-1765, zawór diesla s. 6-1924–6-1925.</li>
            <li>Numery części zamiennych (ACDelco 214-1080, 214-2278, zestaw 214-5073, Standard EGV589, Delphi EG10026) pochodzą z katalogów zamienników otwartych w tej sesji, nie z manuala GM — oznaczone „zweryfikuj po VIN”, bo katalogi podają kilka równoległych numerów.</li>
            <li>Prawo: Prawo o ruchu drogowym art. 66 i 132 oraz dyrektywa 2014/45/UE o badaniach technicznych — streszczenie własne, nie porada prawna.</li>
            <li>4.3 L35: brak rozdziału mechaniki w manualu 1999 C/K — momenty tego silnika do zweryfikowania, nie zgadywane.</li>
          </ul>
        </AccordionSection>
      </div>

      <JsonLd data={jsonLd} />
    </div>
  );
}
