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
  TEMPOMAT_GRAPHICS,
  TEMPOMAT_NODES,
  TEMPOMAT_PARTS,
  TEMPOMAT_START,
  TEMPOMAT_TOOLS,
  TEMPOMAT_VALUES,
} from '../../../lib/tempomat-guide';

export const dynamic = 'force-static';
export const revalidate = false;

import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Tempomat GMT400 — nie włącza się, wypada, manetka i włącznik stopu',
  description: 'Tempomat GMT400 (K34): moduł stepper/linka (benzyna), PCM (diesel 6.5), manetka, przewody, włącznik stopu, VSS 4000 PPM, kody P0567/P0568/P0571.',
  alternates: { canonical: 'https://www.gmt400.pl/poradniki/tempomat' },
  openGraph: {
    type: 'website', locale: 'pl_PL', siteName: 'GMT400',
    url: 'https://www.gmt400.pl/poradniki/tempomat',
    title: 'Tempomat GMT400 — przewodnik krok po kroku',
    description: 'Od objawu do pomiaru: hamulec i manetka najpierw, moduł na końcu. Benzyna stepper + linka, diesel 6.5 przez PCM.',
  },
}, { path: '/poradniki/tempomat', type: 'article' });

const faqItems = [
  { question: 'Dlaczego tempomat GMT400 się nie włącza?', answer: 'Najpierw warunki: powyżej 40 km/h, hamulec naciśnięty raz po zapłonie, suwak ON i SET przytrzymany ok. 2 s. Potem bezpieczniki CRUISE/BRAKE/STOP-HAZ, włącznik stopu (kontakt tempomatu może być martwy mimo działających świateł stop), przewody manetki (do ok. 1994 najczęstsza przyczyna) i sygnał VSS. Moduł stepper wymienia się na końcu, po udowodnieniu wejść.' },
  { question: 'Światła stop działają — czy włącznik stopu jest dobry?', answer: 'Nie musi. Włącznik ma dwa niezależne kontakty: jeden do świateł stop i kontroli (obwód 17), drugi normalnie zamknięty do zwalniania tempomatu i TCC (obwód 420). Jeden może działać, a drugi być martwy — mierz oba przy pedale puszczonym i naciśniętym.' },
  { question: 'Od jakiej prędkości działa tempomat GMT400?', answer: 'Nie załączy się poniżej 40 km/h (25 mph). Tap-up/tap-down zmienia zadaną o 1,6 km/h na krótkie naciśnięcie. Diesel rozłącza tempomat przy spadku do 20 mph i blokuje go m.in. na 4LO oraz przy kodach APP.' },
  { question: 'Czy diesel 6.5 ma moduł tempomatu i linkę?', answer: 'Diesel 6.5 DS4 nie ma modułu stepper ani linki przepustnicy — manetka idzie do PCM, a prędkość trzyma pompa wtryskowa. Szukaj kodów P0567 (RESUME), P0568 (SET) i P0571 (włącznik hamulca). Wczesny diesel 6.2 miał osobny moduł.' },
  { question: 'Tempomat nie rozłącza się hamulcem — co robić?', answer: 'Wyłącz go suwakiem OFF i nie używaj do naprawy. Szukaj zwarcia do napięcia obwodu 420/379 albo zakleszczonego włącznika stopu/sprzęgła: po naciśnięciu hamulca napięcie na obwodzie 420 ma zniknąć, a na obwodzie 17 się pojawić.' },
];

export default function TempomatGuidePage() {
  const nodeCount = Object.keys(TEMPOMAT_NODES).length;
  const jsonLd = {
    '@context': 'https://schema.org', '@type': 'HowTo', author: { '@type': 'Organization', '@id': 'https://www.gmt400.pl/#organization', name: 'Redakcja GMT400.pl', url: 'https://www.gmt400.pl/o-projekcie' }, publisher: { '@type': 'Organization', '@id': 'https://www.gmt400.pl/#organization', name: 'Redakcja GMT400.pl', url: 'https://www.gmt400.pl/o-projekcie' }, 
    name: 'Tempomat GMT400',
    description: metadata.description,
    url: 'https://www.gmt400.pl/poradniki/tempomat',
    step: [
      { '@type': 'HowToStep', name: 'Warunki i test drogowy', text: 'Powyżej 40 km/h, hamulec raz po zapłonie, SET 2 s; potem RESUME, COAST, hamulec, tap-up/down.' },
      { '@type': 'HowToStep', name: 'Bezpieczniki i zasilanie', text: 'CRUISE 10 A, BRAKE 10 A, STOP/HAZ 20 A (1999); zasilanie i masa modułu próbnikiem.' },
      { '@type': 'HowToStep', name: 'Hamulec i manetka', text: 'Obwody 420 i 17 włącznika stopu oraz sygnały manetki ON 397, SET 84, RESUME 87.' },
      { '@type': 'HowToStep', name: 'VSS, linka, moduł', text: 'Sygnał 4000 PPM, luz linki 0,0–1,0 mm, moduł stepper dopiero na końcu.' },
    ],
  };
  return (
    <div className="mx-auto min-h-screen max-w-5xl bg-transparent px-4 py-6 pb-28 text-white sm:px-5 sm:py-10">
      <Breadcrumbs items={[{ label: 'Poradniki', href: '/poradniki' }, { label: 'Tempomat' }]} />
      <header className="premium-card mt-3 p-4 sm:p-6">
        <p className="text-xs font-semibold uppercase tracking-widest text-silver-400">Przewodnik krok po kroku · drzewko decyzyjne</p>
        <h1 className="mt-1 text-3xl font-bold sm:text-4xl">Tempomat GMT400 — nie włącza się, wypada, nie trzyma prędkości</h1>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-neutral-300">Fabryczny tempomat K34 bez zgadywania części: w benzynie moduł ze silnikiem krokowym nawija linkę przepustnicy, w dieslu 6.5 DS4 steruje PCM. Idź od objawu przez test drogowy GM, bezpieczniki, włącznik stopu o dwóch kontaktach i manetkę z łamiącymi się przewodami — moduł wymienia się na końcu, po udowodnieniu wejść.</p>
        <div className="mt-3">
          <EntryBadges label="Zakres przewodnika tempomatu" badges={[
            { label: `Węzły drzewka: ${nodeCount}`, tone: 'accent' },
            { label: 'K34 · stepper + linka / PCM', tone: 'accent' },
            { label: 'Załączenie >40 km/h' },
            { label: 'VSS 4000 PPM' },
          ]} />
        </div>
        <ul className="mt-4 flex flex-wrap gap-2 text-xs">
          {[
            ['/poradniki/elektryka-masy', 'Przewodnik: elektryka i masy'],
            ['/poradniki/diesel-65', 'Przewodnik: diesel 6.5'],
            ['/poradniki/drac-vssb', 'Przewodnik: DRAC/VSSB'],
            ['/poradniki/historia-wersje-konwersje', 'Przewodnik: historia i konwersje'],
            ['/poradniki/wycieraczki', 'Przewodnik: wycieraczki'],
            ['/schematy', 'Bezpieczniki'],
            ['/kody-obd', 'Kody OBD'],
            ['/kody-obd/p0571', 'Kod P0571'],
            ['/diy/wymiana-wlacznika-stop', 'DIY: włącznik stopu'],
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
        <GuideTree nodes={TEMPOMAT_NODES} startId={TEMPOMAT_START} parts={TEMPOMAT_PARTS} tools={TEMPOMAT_TOOLS} graphics={TEMPOMAT_GRAPHICS} />
      </div>

      <section aria-labelledby="grafiki-tempomat" className="mt-10">
        <h2 id="grafiki-tempomat" className="text-2xl font-semibold">Tempomat na rysunkach technicznych</h2>
        <p className="mt-1 max-w-prose text-sm text-neutral-300">Cztery plansze blueprint bez napisów na rysunku: układ stepper z linką, manetka i przewody, włącznik stopu oraz regulacja linki. Legenda w HTML pod każdą grafiką.</p>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {Object.values(TEMPOMAT_GRAPHICS).map(graphic => (<GuideGraphic key={graphic.id} graphic={graphic} />))}
        </div>
      </section>

      <section aria-labelledby="wartosci-tempomat" className="mt-10">
        <h2 id="wartosci-tempomat" className="text-2xl font-semibold">Wartości i procedury ze źródłami</h2>
        <div className="mt-4 overflow-x-auto rounded-2xl border border-white/10 bg-neutral-900">
          <table className="w-full min-w-[460px] text-left text-sm">
            <thead><tr className="border-b border-white/10 bg-white/5 text-xs uppercase tracking-wide text-neutral-400">
              <th scope="col" className="px-4 py-2.5">Parametr</th><th scope="col" className="px-4 py-2.5">Wartość</th><th scope="col" className="px-4 py-2.5">Źródło</th>
            </tr></thead>
            <tbody>
              {TEMPOMAT_VALUES.map(v => (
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

      <section aria-labelledby="czesci-tempomat" className="mt-10">
        <h2 id="czesci-tempomat" className="text-2xl font-semibold">Części i narzędzia — numery klikalne</h2>
        <p className="mt-1 max-w-prose text-sm text-neutral-300">Kliknij numer części, aby otworzyć wyszukiwanie na Amazonie. Linki do Amazon.de (tag afiliacyjny tylko po ustawieniu go dla rynku DE) — gdy tag jest aktywny, nie płacisz więcej. Konkretnych produktów (ASIN) i cen nie pokazujemy, bo nie zweryfikowaliśmy ich w tej sesji; numery GM pochodzą z katalogu 1988–1991 i manualu 1999, dobór potwierdź po roczniku, silniku i RPO K34.</p>
        <div className="mt-4 rounded-2xl border border-amber-500/30 bg-gradient-to-br from-neutral-900 to-neutral-950 px-4 py-3">
          <ul className="space-y-2.5" data-testid="tempomat-parts-all">
            {TEMPOMAT_PARTS.map(part => (
              <li key={part.id} className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-neutral-300">
                <a href={partHref(part)} target="_blank" rel={amazonRel('de')} className="inline-flex min-h-11 items-center gap-1 rounded-lg border border-amber-500/40 bg-amber-600/10 px-3 py-1.5 text-xs font-semibold text-amber-300 transition hover:border-amber-400 hover:bg-amber-600/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400">{part.number} <span className="font-normal opacity-70">{amazonLinkLabel(part)}</span> <span aria-hidden="true" className="opacity-60">↗</span></a>
                <span>{part.name} — {part.fitment}{part.note ? <span className="block text-xs text-neutral-400">{part.note}</span> : null}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="mt-4">
          <h3 className="text-lg font-semibold">Narzędzia</h3>
          <ul className="mt-2 flex flex-wrap gap-2" data-testid="tempomat-tools-all">
            {TEMPOMAT_TOOLS.map(tool => (
              <li key={tool.name}>
                <a href={toolHref(tool)} target="_blank" rel={amazonRel('de')} title={tool.note} className="inline-flex min-h-11 items-center gap-1 rounded-lg border border-amber-500/40 bg-amber-600/10 px-3 py-1.5 text-xs font-semibold text-amber-300 transition hover:border-amber-400 hover:bg-amber-600/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400">{tool.name} <span className="font-normal opacity-70">{amazonLinkLabel({ search: tool.search })}</span> <span aria-hidden="true" className="opacity-60">↗</span></a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="mapa-drzewka-tempomat" className="mt-10">
        <h2 id="mapa-drzewka-tempomat" className="text-2xl font-semibold">Mapa drzewka</h2>
        <p className="mt-1 max-w-prose text-sm text-neutral-300">{nodeCount} węzłów: nie włącza się, wypada, nie trzyma prędkości, RESUME, brak rozłączenia hamulcem, diesel i kody, dokładka K34, przerywanie, obsługa, testy pomiarowe oraz plany napraw.</p>
        <ul className="mt-4 grid gap-2 sm:grid-cols-2">
          {Object.values(TEMPOMAT_NODES).map(node => (
            <li key={node.id} className="rounded-xl border border-white/10 bg-neutral-900 px-4 py-3">
              <p className="m-0 text-sm font-semibold text-neutral-100"><span className="mr-2 font-mono text-xs text-amber-300">{node.id}</span>{node.title}</p>
              <p className="mt-1 text-xs leading-relaxed text-neutral-400">{node.short}</p>
            </li>
          ))}
        </ul>
      </section>

      <div className="mt-10">
        <AccordionSection title="Częste pytania o tempomat GMT400"><FAQ items={faqItems} /></AccordionSection>
        <AccordionSection title="Źródła przewodnika">
          <ul className="list-disc space-y-1.5 pl-5 text-sm text-neutral-300">
            <li>GM 1999 C/K Truck Service Manual, tom 4, Cruise Control s. 8-814–8-841: opis układu benzyna/diesel, piny modułu, system check, diagnostyka próbnikiem, linka i regulacja luzu, moment 5 N·m; skrzynka bezpieczników IP s. 8-449. Opis własnymi słowami, bez kopiowania tabel.</li>
            <li>GM 1999, tom 3, diesel 6.5: kody P0567/P0568/P0571 (s. 6-1782–6-1787) i Cruise Control Diagnosis (s. 6-1844) z warunkami blokady PCM.</li>
            <li>GM 1996 C/K Truck Service Manual, ks. 2: tabela objawów tempomatu (wypadanie, falowanie, utrata na podjazdach) i testy próbnikiem — streszczone własnymi słowami.</li>
            <li>Katalog części GM Light Trucks 1988–1991, grupy 3.880–3.887: RPO K34 oraz numery modułu 25074400/25074415, linki 15622323/15607070/15622324 i włącznika 14094368.</li>
            <li>Forum gmt400.com (opinie właścicieli, streszczone własnymi słowami): <a href="https://www.gmt400.com/threads/cruise-control-test.29042/" target="_blank" rel="noopener noreferrer" className="font-semibold text-amber-300 underline underline-offset-2">test tempomatu, kontakty włącznika hamulca i regulacja 1988–1993</a>, <a href="https://www.gmt400.com/threads/cruise-not-working-in-my-truck.23455/" target="_blank" rel="noopener noreferrer" className="font-semibold text-amber-300 underline underline-offset-2">manetka jako najczęstsza przyczyna w starszych rocznikach</a>, <a href="https://www.gmt400.com/threads/cruise-control-multifunction-turn-signal-stalk-lever.42220/" target="_blank" rel="noopener noreferrer" className="font-semibold text-amber-300 underline underline-offset-2">wymiana manetki i połamane przewody</a>.</li>
            <li>Grafiki to własne schematy blueprint SVG bez napisów na rysunku; legenda jest w HTML.</li>
          </ul>
        </AccordionSection>
      </div>
      <JsonLd data={jsonLd} />
    </div>
  );
}
