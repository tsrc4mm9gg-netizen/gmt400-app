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
  ZBIORNIK_POMPA_GRAPHICS,
  ZBIORNIK_POMPA_NODES,
  ZBIORNIK_POMPA_PARTS,
  ZBIORNIK_POMPA_START,
  ZBIORNIK_POMPA_TOOLS,
  ZBIORNIK_POMPA_VALUES,
} from '../../../lib/zbiornik-pompa-guide';

export const dynamic = 'force-static';
export const revalidate = false;

import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Zbiornik i pompa paliwa GMT400 — moduł, sender, wskazówka P0461–P0463',
  description: 'Zbiornik paliwa GMT400: moduł pompy/sender, wskazówka i kody P0461–P0463, wycieki przy baku, szyjka wlewu, pasy 13 N·m, opuszczanie baku.',
  alternates: { canonical: 'https://www.gmt400.pl/poradniki/zbiornik-pompa-paliwa' },
  openGraph: {
    type: 'website', locale: 'pl_PL', siteName: 'GMT400',
    url: 'https://www.gmt400.pl/poradniki/zbiornik-pompa-paliwa',
    title: 'Zbiornik i pompa paliwa GMT400 — przewodnik krok po kroku',
    description: 'Od objawu przy baku do planu: sender i wskazówka, moduł pompy, wlew, przewody, pasy i bezpieczeństwo paliwa.',
  },
}, { path: '/poradniki/zbiornik-pompa-paliwa', type: 'article' });

const faqItems = [
  { question: 'Wskazówka paliwa stoi na FULL albo EMPTY — co najpierw?', answer: 'Nie ufaj samej wskazówce: manual GM ostrzega, że licznik może domyślnie pokazywać EMPTY albo FULL. Odczytaj kody P0461–P0463 i napięcie czujnika poziomu skanerem (ok. 5 V ze sterownika), sprawdź masę i złącze przy baku, a dopiero potem sender.' },
  { question: 'Pompy nie słychać po włączeniu zapłonu — czy na pewno jest martwa?', answer: 'Nie. Dobijanie trwa ok. 2 s, a cisza może oznaczać bezpiecznik, przekaźnik, zasilanie albo masę przy baku. Zmierz napięcie i masę na złączu modułu pod obciążeniem, zanim opuścisz bak.' },
  { question: 'Bak opuszczać czy podnosić pakę?', answer: 'Manual GM każe opuszczać bak — to droga dla każdego nadwozia. W pickupie właściciele z forum gmt400.com unoszą lub odjeżdżają paką, co daje dostęp od góry, ale wymaga sprawnych śrub paki i solidnego zablokowania. SUV i Suburban: tylko opuszczanie baku.' },
  { question: 'Jaki moment dokręcania pasów zbiornika?', answer: '13 N·m (115 lb in) wg manuala GM 1999, śruby mocujące zawsze nowe, dokręcanie etapami i naprzemiennie. Nierówne dociągnięcie wygina dno baku i wskazówka pokazuje paliwo, gdy bak jest pusty.' },
  { question: 'Czy mogę wymienić sam wkład pompy zamiast całego modułu?', answer: 'NIEPEWNOŚĆ: forum gmt400.com sprzecza się, czy moduł jednoczęściowy wszedł od 1996, czy od 1998+. W manualu 1999 moduł serwisuje się jako komplet, osobno tylko sitko, czujnik poziomu i FTP. Zweryfikuj budowę zespołu po VIN i oględzinach przed zamówieniem.' },
  { question: 'Jak bezpiecznie pracować przy baku?', answer: 'Odłącz ujemną klemę akumulatora, żadnych iskier ani otwartego ognia, gaśnica proszkowa klasy B pod ręką, paliwo tylko do zatwierdzonego pojemnika. Układ trzyma ciśnienie po wyłączeniu silnika — odciąż je manometrem z zaworem spustowym przed rozpięciem przewodów.' },
];

export default function ZbiornikPompaGuidePage() {
  const nodeCount = Object.keys(ZBIORNIK_POMPA_NODES).length;
  const jsonLd = {
    '@context': 'https://schema.org', '@type': 'HowTo', author: { '@type': 'Organization', '@id': 'https://www.gmt400.pl/#organization', name: 'Redakcja GMT400.pl', url: 'https://www.gmt400.pl/o-projekcie' }, publisher: { '@type': 'Organization', '@id': 'https://www.gmt400.pl/#organization', name: 'Redakcja GMT400.pl', url: 'https://www.gmt400.pl/o-projekcie' }, 
    name: 'Zbiornik i pompa paliwa GMT400',
    description: metadata.description,
    url: 'https://www.gmt400.pl/poradniki/zbiornik-pompa-paliwa',
    step: [
      { '@type': 'HowToStep', name: 'Objaw przy baku', text: 'Wskazówka i kody P0461–P0463, cisza pompy, wyciek, brud w baku albo planowana wymiana modułu.' },
      { '@type': 'HowToStep', name: 'Pomiary bez opuszczania baku', text: 'Napięcie sendera ok. 5 V, masa i złącze przy baku, zasilanie pompy pod obciążeniem.' },
      { '@type': 'HowToStep', name: 'Bezpieczeństwo paliwa', text: 'Odłącz akumulator, brak iskier, gaśnica klasy B, odciążenie ciśnienia, zatwierdzony pojemnik.' },
      { '@type': 'HowToStep', name: 'Naprawa i weryfikacja', text: 'Moduł po VIN, nowa uszczelka i sitko, pasy 13 N·m, kontrola szczelności ON 2 s / OFF 10 s / ON.' },
    ],
  };
  return (
    <div className="mx-auto min-h-screen max-w-5xl bg-transparent px-4 py-6 pb-28 text-white sm:px-5 sm:py-10">
      <Breadcrumbs items={[{ label: 'Poradniki', href: '/poradniki' }, { label: 'Zbiornik i pompa paliwa' }]} />
      <header className="premium-card mt-3 p-4 sm:p-6">
        <p className="text-xs font-semibold uppercase tracking-widest text-silver-400">Przewodnik krok po kroku · drzewko decyzyjne</p>
        <h1 className="mt-1 text-3xl font-bold sm:text-4xl">Zbiornik i pompa paliwa GMT400 — bak, moduł i wskazówka bez zgadywania</h1>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-neutral-300">Wskazówka paliwa kłamie, pompy nie słychać, przy baku pachnie benzyną albo planujesz wymianę modułu? Idź od objawu: sender i kody P0461–P0463, zasilanie i masa przy baku, wlew i przewody, pasy oraz dostęp — opuszczanie baku albo paka w pickupie. Ciśnienie i wtryski prowadzą przewodniki CSFI i TBI, tu jest strona zbiornika.</p>
        <div className="mt-3">
          <EntryBadges label="Zakres przewodnika zbiornika i pompy paliwa" badges={[
            { label: `Węzły drzewka: ${nodeCount}`, tone: 'accent' },
            { label: 'P0461–P0463 · sender', tone: 'accent' },
            { label: 'Bak 98–166,6 l wg nadwozia' },
            { label: 'Pasy 13 N·m · gaśnica klasy B' },
          ]} />
        </div>
        <ul className="mt-4 flex flex-wrap gap-2 text-xs">
          {[
            ['/poradniki/paliwo-csfi', 'Przewodnik: paliwo CSFI'],
            ['/poradniki/tbi', 'Przewodnik: TBI'],
            ['/poradniki/evap-wydech', 'Przewodnik: EVAP i wydech'],
            ['/kody-obd/p0461', 'Karta kodu P0461'],
            ['/kody-obd/p0463', 'Karta kodu P0463'],
            ['/diy/wymiana-pompy-paliwa', 'DIY: wymiana pompy paliwa'],
            ['/poradniki/elektryka-masy', 'Przewodnik: elektryka i masy'],
            ['/poradniki/gdzie-kupic', 'Gdzie kupić części'],
            ['/diagnoza', 'Diagnoza objawów'],
            ['/narzedzia/rpo', 'Dekoder RPO'],
          ].map(([href, label]) => (
            <li key={href}>
              <Link href={href} className="inline-flex min-h-11 items-center rounded-md border border-white/15 bg-white/5 px-3 py-1.5 font-semibold text-neutral-200 transition hover:border-amber-400/60 hover:text-amber-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400">{label}</Link>
            </li>
          ))}
        </ul>
      </header>

      <div className="mt-6">
        <GuideTree nodes={ZBIORNIK_POMPA_NODES} startId={ZBIORNIK_POMPA_START} parts={ZBIORNIK_POMPA_PARTS} tools={ZBIORNIK_POMPA_TOOLS} graphics={ZBIORNIK_POMPA_GRAPHICS} />
      </div>

      <section aria-labelledby="grafiki-zbiornik-pompa" className="mt-10">
        <h2 id="grafiki-zbiornik-pompa" className="text-2xl font-semibold">Zbiornik i pompa na rysunkach technicznych</h2>
        <p className="mt-1 max-w-prose text-sm text-neutral-300">Cztery plansze blueprint bez napisów na rysunku: bak z modułem, dostęp (bak albo paka), obwód sendera oraz wlew i przewody. Legenda w HTML pod każdą grafiką.</p>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {Object.values(ZBIORNIK_POMPA_GRAPHICS).map(graphic => (<GuideGraphic key={graphic.id} graphic={graphic} />))}
        </div>
      </section>

      <section aria-labelledby="wartosci-zbiornik-pompa" className="mt-10">
        <h2 id="wartosci-zbiornik-pompa" className="text-2xl font-semibold">Wartości i procedury ze źródłami</h2>
        <div className="mt-4 overflow-x-auto rounded-2xl border border-white/10 bg-neutral-900">
          <table className="w-full min-w-[460px] text-left text-sm">
            <thead><tr className="border-b border-white/10 bg-white/5 text-xs uppercase tracking-wide text-neutral-400">
              <th scope="col" className="px-4 py-2.5">Parametr</th><th scope="col" className="px-4 py-2.5">Wartość</th><th scope="col" className="px-4 py-2.5">Źródło</th>
            </tr></thead>
            <tbody>
              {ZBIORNIK_POMPA_VALUES.map(v => (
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

      <section aria-labelledby="czesci-zbiornik-pompa" className="mt-10">
        <h2 id="czesci-zbiornik-pompa" className="text-2xl font-semibold">Części i narzędzia — numery klikalne</h2>
        <p className="mt-1 max-w-prose text-sm text-neutral-300">Kliknij nazwę części, aby otworzyć wyszukiwanie na Amazonie. Linki do Amazon.de (tag afiliacyjny tylko po ustawieniu go dla rynku DE) — gdy tag jest aktywny, nie płacisz więcej. Konkretnych produktów (ASIN) i cen nie pokazujemy, bo nie zweryfikowaliśmy ich w tej sesji; dobór potwierdź po nadwoziu, pojemności baku, roczniku i VIN.</p>
        <div className="mt-4 rounded-2xl border border-amber-500/30 bg-gradient-to-br from-neutral-900 to-neutral-950 px-4 py-3">
          <ul className="space-y-2.5" data-testid="zbiornik-pompa-parts-all">
            {ZBIORNIK_POMPA_PARTS.map(part => (
              <li key={part.id} className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-neutral-300">
                <a href={partHref(part)} target="_blank" rel={amazonRel('de')} className="inline-flex min-h-11 items-center gap-1 rounded-lg border border-amber-500/40 bg-amber-600/10 px-3 py-1.5 text-xs font-semibold text-amber-300 transition hover:border-amber-400 hover:bg-amber-600/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400">{part.number} <span className="font-normal opacity-70">{amazonLinkLabel(part)}</span> <span aria-hidden="true" className="opacity-60">↗</span></a>
                <span>{part.name} — {part.fitment}{part.note ? <span className="block text-xs text-neutral-400">{part.note}</span> : null}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="mt-4">
          <h3 className="text-lg font-semibold">Narzędzia</h3>
          <ul className="mt-2 flex flex-wrap gap-2" data-testid="zbiornik-pompa-tools-all">
            {ZBIORNIK_POMPA_TOOLS.map(tool => (
              <li key={tool.name}>
                <a href={toolHref(tool)} target="_blank" rel={amazonRel('de')} title={tool.note} className="inline-flex min-h-11 items-center gap-1 rounded-lg border border-amber-500/40 bg-amber-600/10 px-3 py-1.5 text-xs font-semibold text-amber-300 transition hover:border-amber-400 hover:bg-amber-600/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400">{tool.name} <span className="font-normal opacity-70">{amazonLinkLabel({ search: tool.search })}</span> <span aria-hidden="true" className="opacity-60">↗</span></a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="mapa-drzewka-zbiornik-pompa" className="mt-10">
        <h2 id="mapa-drzewka-zbiornik-pompa" className="text-2xl font-semibold">Mapa drzewka</h2>
        <p className="mt-1 max-w-prose text-sm text-neutral-300">{nodeCount} węzłów: wskazówka i kody poziomu, cisza pompy, wycieki, dobór modułu, dostęp do baku, czyszczenie, przewody, dwa zbiorniki, bezpieczeństwo, plany napraw oraz mity i Polska.</p>
        <ul className="mt-4 grid gap-2 sm:grid-cols-2">
          {Object.values(ZBIORNIK_POMPA_NODES).map(node => (
            <li key={node.id} className="rounded-xl border border-white/10 bg-neutral-900 px-4 py-3">
              <p className="m-0 text-sm font-semibold text-neutral-100"><span className="mr-2 font-mono text-xs text-amber-300">{node.id}</span>{node.title}</p>
              <p className="mt-1 text-xs leading-relaxed text-neutral-400">{node.short}</p>
            </li>
          ))}
        </ul>
      </section>

      <div className="mt-10">
        <AccordionSection title="Częste pytania o zbiornik i pompę paliwa GMT400"><FAQ items={faqItems} /></AccordionSection>
        <AccordionSection title="Źródła przewodnika">
          <ul className="list-disc space-y-1.5 pl-5 text-sm text-neutral-300">
            <li>Manual GM 1999 C/K Truck, tom 1 (GMT/99-CK-1), s. 0-43 — pojemności zbiorników; tom 2 (GMT/99-CK-2), rozdz. 6 — P0461–P0463 (s. 6-1224–6-1238), odciążenie ciśnienia (6-1428), złącza szybkie (6-1429–6-1433), spuszczanie i wymiana baku (6-1437–6-1464), sender (6-1473–6-1474), czyszczenie układu (6-1484), opis układu zasilania (6-1548–6-1550). Otwarte w sesji 25.12.2026, opis własnymi słowami.</li>
            <li>Forum gmt400.com (praktyka właścicieli, własnymi słowami): <a href="https://www.gmt400.com/threads/98-gmc-sierra-fuel-pump-replacement.18022/" target="_blank" rel="noopener noreferrer" className="font-semibold text-amber-300 underline underline-offset-2">98 GMC Sierra Fuel Pump Replacement — bak albo paka, masa na ramie, rok modułu jednoczęściowego sporny</a>.</li>
            <li>NIEPEWNOŚĆ oznaczona w treści: rok przejścia na moduł jednoczęściowy (1996 albo 1998+ wg forum) oraz zakres rezystancji sendera poza procedurą dual-tank.</li>
            <li>Grafiki to własne schematy blueprint SVG bez napisów na rysunku; legenda jest w HTML.</li>
          </ul>
        </AccordionSection>
      </div>
      <JsonLd data={jsonLd} />
    </div>
  );
}
