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
  EVAP_WYDECH_GRAPHICS,
  EVAP_WYDECH_NODES,
  EVAP_WYDECH_PARTS,
  EVAP_WYDECH_START,
  EVAP_WYDECH_TOOLS,
  EVAP_WYDECH_VALUES,
} from '../../../lib/evap-wydech-guide';

export const dynamic = 'force-static';
export const revalidate = false;

import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'EVAP, wydech, katalizator i sondy GMT400 — P0440–P0446, P0420',
  description: 'Drzewko decyzyjne EVAP i wydechu: P0440, P0442, P0446 i P1441, P0420 i katalizator, sondy O2 Bank/Sensor, urwane śruby kolektora 5.7 Vortec.',
  alternates: { canonical: 'https://www.gmt400.pl/poradniki/evap-wydech' },
  openGraph: {
    type: 'website', locale: 'pl_PL', siteName: 'GMT400',
    url: 'https://www.gmt400.pl/poradniki/evap-wydech',
    title: 'EVAP, wydech i katalizator GMT400 — przewodnik krok po kroku',
    description: 'Od kodu do przyczyny: test szczelności EVAP, przebiegi sond, nieszczelność kolektora i katalizator bez wymiany na ślepo.',
  },
}, { path: '/poradniki/evap-wydech', type: 'article' });

const faqItems = [
  { question: 'P0440, P0442 czy P0446 — czym się różnią?', answer: 'P0440 to duża nieszczelność EVAP (układ nie osiąga podciśnienia), P0442 mała nieszczelność (podciśnienie zanika za szybko), a P0446 ograniczenie po stronie vent (vent zamknięty, zatkany wąż lub kanister). P1441 oznacza przepływ purge bez komendy, czyli nieszczelny zawór purge.' },
  { question: 'Czy P0420 zawsze oznacza wymianę katalizatora?', answer: 'Nie. Najpierw usuń misfire, błędne korekty paliwowe, nieszczelność wydechu przed sondą (np. urwaną śrubę kolektora) i sprawdź przebiegi sond. Katalizator wymieniaj, gdy tylna sonda naśladuje przednią przy sprawnych sondach i szczelnym wydechu.' },
  { question: 'Ile sond O2 ma GMT400 1996–1999 V8?', answer: 'Cztery: Bank 1 (strona kierowcy) i Bank 2 (pasażer), w każdym Sensor 1 przed katalizatorem i Sensor 2 za nim. Starsze 1988–1995 mają zwykle 1–2 sondy przed katalizatorem.' },
  { question: 'Tykanie kolektora na zimno — co to?', answer: 'Najczęściej urwana skrajna śruba kolektora wydechowego 5.7 Vortec, zwłaszcza tylna po stronie kierowcy. Na zimno szczelina tyka, po rozgrzaniu metal domyka wyciek. Tykanie rosnące na ciepło kieruj na popychacze.' },
  { question: 'Jaki moment dokręcania śrub kolektora 5.7?', answer: 'NIEPEWNOŚĆ: wtórne zestawienia podają sprzeczne wartości. Potwierdź moment w manualu GM dla swojego rocznika i silnika przed montażem; dokręcaj od środka na zewnątrz, etapami, na zimno.' },
];

export default function EvapWydechGuidePage() {
  const nodeCount = Object.keys(EVAP_WYDECH_NODES).length;
  const jsonLd = {
    '@context': 'https://schema.org', '@type': 'HowTo', author: { '@type': 'Organization', '@id': 'https://www.gmt400.pl/#organization', name: 'Redakcja GMT400.pl', url: 'https://www.gmt400.pl/o-projekcie' }, publisher: { '@type': 'Organization', '@id': 'https://www.gmt400.pl/#organization', name: 'Redakcja GMT400.pl', url: 'https://www.gmt400.pl/o-projekcie' }, 
    name: 'EVAP, wydech, katalizator i sondy GMT400',
    description: metadata.description,
    url: 'https://www.gmt400.pl/poradniki/evap-wydech',
    step: [
      { '@type': 'HowToStep', name: 'Kod i freeze frame', text: 'Rozróżnij P0440/P0442/P0446/P1441 albo P0420; zapisz kody towarzyszące.' },
      { '@type': 'HowToStep', name: 'Szczelność najpierw', text: 'Korek, przewody EVAP, kolektor i flansze wydechu przed wymianą części.' },
      { '@type': 'HowToStep', name: 'Pomiary', text: 'FTP i komendy purge/vent, test dymem; przebiegi sond Sensor 1 vs Sensor 2.' },
      { '@type': 'HowToStep', name: 'Naprawa i weryfikacja', text: 'Część direct-fit po VIN, potem cykl jazdy do ukończenia monitorów.' },
    ],
  };
  return (
    <div className="mx-auto min-h-screen max-w-5xl bg-transparent px-4 py-6 pb-28 text-white sm:px-5 sm:py-10">
      <Breadcrumbs items={[{ label: 'Poradniki', href: '/poradniki' }, { label: 'EVAP i wydech' }]} />
      <header className="premium-card mt-3 p-4 sm:p-6">
        <p className="text-xs font-semibold uppercase tracking-widest text-silver-400">Przewodnik krok po kroku · drzewko decyzyjne</p>
        <h1 className="mt-1 text-3xl font-bold sm:text-4xl">EVAP, wydech, katalizator i sondy GMT400 — bez wymiany na ślepo</h1>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-neutral-300">Świeci MIL z P0440–P0446 albo P0420, czuć paliwo, kolektor tyka na zimno? Idź od objawu: test szczelności EVAP, zawory purge/vent i FTP, przebiegi sond, katalizator oraz urwane śruby kolektora 5.7 Vortec. Część kupujemy po pomiarze, nie przed.</p>
        <div className="mt-3">
          <EntryBadges label="Zakres przewodnika EVAP i wydechu" badges={[
            { label: `Węzły drzewka: ${nodeCount}`, tone: 'accent' },
            { label: 'P0440–P0446 · P0420', tone: 'accent' },
            { label: 'EVAP 1996–2000 / TBI wcześniej' },
            { label: '4 sondy V8 1996–1999' },
          ]} />
        </div>
        <ul className="mt-4 flex flex-wrap gap-2 text-xs">
          {[
            ['/kody-obd/p0440', 'Karta kodu P0440'],
            ['/kody-obd/p0420', 'Karta kodu P0420'],
            ['/kody-obd', 'Kody OBD'],
            ['/poradniki/egr', 'Przewodnik: EGR'],
            ['/poradniki/paliwo-csfi', 'Przewodnik: paliwo CSFI'],
            ['/poradniki/zaplon', 'Przewodnik: zapłon'],
            ['/poradniki/uszczelki-kolektora', 'Przewodnik: uszczelki kolektora'],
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
        <GuideTree nodes={EVAP_WYDECH_NODES} startId={EVAP_WYDECH_START} parts={EVAP_WYDECH_PARTS} tools={EVAP_WYDECH_TOOLS} graphics={EVAP_WYDECH_GRAPHICS} />
      </div>

      <section aria-labelledby="grafiki-evap-wydech" className="mt-10">
        <h2 id="grafiki-evap-wydech" className="text-2xl font-semibold">EVAP i wydech na rysunkach technicznych</h2>
        <p className="mt-1 max-w-prose text-sm text-neutral-300">Cztery plansze blueprint bez napisów na rysunku: układ EVAP, wydech z sondami, kolektor z urwaną śrubą i przebiegi sond O2. Legenda w HTML pod każdą grafiką.</p>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {Object.values(EVAP_WYDECH_GRAPHICS).map(graphic => (<GuideGraphic key={graphic.id} graphic={graphic} />))}
        </div>
      </section>

      <section aria-labelledby="wartosci-evap-wydech" className="mt-10">
        <h2 id="wartosci-evap-wydech" className="text-2xl font-semibold">Wartości i procedury ze źródłami</h2>
        <div className="mt-4 overflow-x-auto rounded-2xl border border-white/10 bg-neutral-900">
          <table className="w-full min-w-[460px] text-left text-sm">
            <thead><tr className="border-b border-white/10 bg-white/5 text-xs uppercase tracking-wide text-neutral-400">
              <th scope="col" className="px-4 py-2.5">Parametr</th><th scope="col" className="px-4 py-2.5">Wartość</th><th scope="col" className="px-4 py-2.5">Źródło</th>
            </tr></thead>
            <tbody>
              {EVAP_WYDECH_VALUES.map(v => (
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

      <section aria-labelledby="czesci-evap-wydech" className="mt-10">
        <h2 id="czesci-evap-wydech" className="text-2xl font-semibold">Części i narzędzia — numery klikalne</h2>
        <p className="mt-1 max-w-prose text-sm text-neutral-300">Kliknij nazwę części, aby otworzyć wyszukiwanie na Amazonie. Linki do Amazon.de (tag afiliacyjny tylko po ustawieniu go dla rynku DE) — gdy tag jest aktywny, nie płacisz więcej. Konkretnych produktów (ASIN) i cen nie pokazujemy, bo nie zweryfikowaliśmy ich w tej sesji; dobór potwierdź po roczniku, silniku, GVW i VIN.</p>
        <div className="mt-4 rounded-2xl border border-amber-500/30 bg-gradient-to-br from-neutral-900 to-neutral-950 px-4 py-3">
          <ul className="space-y-2.5" data-testid="evap-wydech-parts-all">
            {EVAP_WYDECH_PARTS.map(part => (
              <li key={part.id} className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-neutral-300">
                <a href={partHref(part)} target="_blank" rel={amazonRel('de')} className="inline-flex min-h-11 items-center gap-1 rounded-lg border border-amber-500/40 bg-amber-600/10 px-3 py-1.5 text-xs font-semibold text-amber-300 transition hover:border-amber-400 hover:bg-amber-600/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400">{part.number} <span className="font-normal opacity-70">{amazonLinkLabel(part)}</span> <span aria-hidden="true" className="opacity-60">↗</span></a>
                <span>{part.name} — {part.fitment}{part.note ? <span className="block text-xs text-neutral-400">{part.note}</span> : null}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="mt-4">
          <h3 className="text-lg font-semibold">Narzędzia</h3>
          <ul className="mt-2 flex flex-wrap gap-2" data-testid="evap-wydech-tools-all">
            {EVAP_WYDECH_TOOLS.map(tool => (
              <li key={tool.name}>
                <a href={toolHref(tool)} target="_blank" rel={amazonRel('de')} title={tool.note} className="inline-flex min-h-11 items-center gap-1 rounded-lg border border-amber-500/40 bg-amber-600/10 px-3 py-1.5 text-xs font-semibold text-amber-300 transition hover:border-amber-400 hover:bg-amber-600/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400">{tool.name} <span className="font-normal opacity-70">{amazonLinkLabel({ search: tool.search })}</span> <span aria-hidden="true" className="opacity-60">↗</span></a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="mapa-drzewka-evap-wydech" className="mt-10">
        <h2 id="mapa-drzewka-evap-wydech" className="text-2xl font-semibold">Mapa drzewka</h2>
        <p className="mt-1 max-w-prose text-sm text-neutral-300">{nodeCount} węzłów: kody EVAP, zapach i tankowanie, P0420, tykanie kolektora, sondy, zapchany katalizator, pomiary, plany napraw oraz mity i Polska.</p>
        <ul className="mt-4 grid gap-2 sm:grid-cols-2">
          {Object.values(EVAP_WYDECH_NODES).map(node => (
            <li key={node.id} className="rounded-xl border border-white/10 bg-neutral-900 px-4 py-3">
              <p className="m-0 text-sm font-semibold text-neutral-100"><span className="mr-2 font-mono text-xs text-amber-300">{node.id}</span>{node.title}</p>
              <p className="mt-1 text-xs leading-relaxed text-neutral-400">{node.short}</p>
            </li>
          ))}
        </ul>
      </section>

      <div className="mt-10">
        <AccordionSection title="Częste pytania o EVAP, katalizator i sondy GMT400"><FAQ items={faqItems} /></AccordionSection>
        <AccordionSection title="Źródła przewodnika">
          <ul className="list-disc space-y-1.5 pl-5 text-sm text-neutral-300">
            <li>GM TSB 00-06-04-011A (otwarte w sesji 25.12.2026): <a href="http://downloads.innova.com/tsb-files/68000/824194.pdf" target="_blank" rel="noopener noreferrer" className="font-semibold text-amber-300 underline underline-offset-2">P0440, P0441, P0442, P0446 — enhanced EVAP 1996–2002, warunki i przebieg testu</a>.</li>
            <li>Karty kodów w bazie gmt400.pl wg GM 1999 C/K Service Manual: P0420, P0440, P0442, P0446, P1441 (tom 2/3, strony przy kartach kodów).</li>
            <li>Materiały otwarte w tej samej sesji: sondy GMT400 1996–1999 (4 sztuki, Bank 1 = kierowca, AFS105/AFS106 z NIEPEWNOŚCIĄ pozycji), zasada monitora katalizatora, tykanie i urwane śruby kolektora 5.7 (moment — NIEPEWNOŚĆ, źródła wtórne sprzeczne). Opis własnymi słowami.</li>
            <li>Grafiki to własne schematy blueprint SVG bez napisów na rysunku; legenda jest w HTML.</li>
          </ul>
        </AccordionSection>
      </div>
      <JsonLd data={jsonLd} />
    </div>
  );
}
