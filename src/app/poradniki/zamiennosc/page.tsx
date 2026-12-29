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
  ZAMIENNOSC_GRAPHICS,
  ZAMIENNOSC_NODES,
  ZAMIENNOSC_PARTS,
  ZAMIENNOSC_START,
  ZAMIENNOSC_TOOLS,
  ZAMIENNOSC_VALUES,
} from '../../../lib/zamiennosc-guide';

export const dynamic = 'force-static';
export const revalidate = false;

import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Zamienność części GMT400 między rocznikami — czy pasuje?',
  description: 'Zamienność części GMT400 1988–2000: VIN i SPID/RPO dawcy/biorcy, numery OE, supersesje, TBI kontra Vortec, 1995, skrzynie, NP241/243/246, hamulce JB/JD.',
  alternates: { canonical: 'https://www.gmt400.pl/poradniki/zamiennosc' },
  openGraph: {
    type: 'website',
    locale: 'pl_PL',
    siteName: 'GMT400',
    url: 'https://www.gmt400.pl/poradniki/zamiennosc',
    title: 'Zamienność części GMT400 — przewodnik krok po kroku',
    description: 'Od pytania „czy pasuje?” przez VIN, SPID i numer OE do werdyktu: pasuje, z przeróbką, nie pasuje albo zweryfikuj numer.',
  },
}, { path: '/poradniki/zamiennosc', type: 'article' });

const faqItems = [
  {
    question: 'Czy część z 1994 pasuje do 1996?',
    answer: 'Blacha zewnętrzna często tak, wnętrze nie (granica 1995), a silnik, wiązka i PCM nie wprost (TBI vs Vortec, granica 1996). Rozstrzygają numer OE i kody RPO obu aut, nie sam rocznik.',
  },
  {
    question: 'Dlaczego 1995 to rok przejściowy?',
    answer: '1995 ma nową deskę jak 1996+, ale silnik TBI jak 1994, a skrzynia 4L60-E i NV4500 są w tym roku samodzielne. Części z 1995 weryfikuj po VIN, SPID i numerze, nie po podobieństwie.',
  },
  {
    question: 'Jak sprawdzić dawcę bez oglądania auta?',
    answer: 'Poproś o VIN (poz. 10 rocznik, 5 napęd, 6 seria, 8 silnik), zdjęcie naklejki SPID z kodami RPO, numer OE z części i zdjęcia złączy z miarką. Brak tych danych to werdykt „zweryfikuj numer”.',
  },
  {
    question: 'Czy koła z K1500 pasują do C1500?',
    answer: 'Zwykle nie: K1500 ma rozstaw 6×139,7, a lekki C1500 2WD 5×127. Cięższy C1500 i lekki 2500 mają 6 śrub, ciężki 2500/3500 ma 8×165,1. Policz szpilki na piaście i zmierz rozstaw.',
  },
];

export default function ZamiennoscGuidePage() {
  const nodeCount = Object.keys(ZAMIENNOSC_NODES).length;
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'HowTo', author: { '@type': 'Organization', '@id': 'https://www.gmt400.pl/#organization', name: 'Redakcja GMT400.pl', url: 'https://www.gmt400.pl/o-projekcie' }, publisher: { '@type': 'Organization', '@id': 'https://www.gmt400.pl/#organization', name: 'Redakcja GMT400.pl', url: 'https://www.gmt400.pl/o-projekcie' }, 
    name: 'Zamienność części GMT400 między rocznikami i modelami',
    description: metadata.description,
    url: 'https://www.gmt400.pl/poradniki/zamiennosc',
    step: [
      { '@type': 'HowToStep', name: 'Ustal dawcę i biorcę', text: 'VIN poz. 5–10 i naklejka SPID z kodami RPO obu aut.' },
      { '@type': 'HowToStep', name: 'Porównaj numer OE', text: 'Wiersz katalogu GM: zakres lat, seria, kod opcji i numer; supersesja tylko udokumentowana.' },
      { '@type': 'HowToStep', name: 'Wydaj werdykt', text: 'Pasuje, pasuje z przeróbką (komplet dawcy), nie pasuje albo zweryfikuj numer.' },
    ],
  };

  return (
    <div className="mx-auto min-h-screen max-w-5xl bg-transparent px-4 py-6 pb-28 text-white sm:px-5 sm:py-10">
      <Breadcrumbs items={[{ label: 'Przewodniki', href: '/poradniki' }, { label: 'Zamienność części' }]} />

      <header className="premium-card mt-3 p-4 sm:p-6">
        <p className="text-xs font-semibold uppercase tracking-widest text-silver-400">Przewodnik krok po kroku · drzewko decyzyjne</p>
        <h1 className="mt-1 text-3xl font-bold sm:text-4xl">Zamienność części — czy pasuje między rocznikami?</h1>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-neutral-300">Część z innego rocznika, modelu albo dawcy z ogłoszenia? Wybierz kafelek i przejdź weryfikację: VIN i SPID/RPO dawcy i biorcy, numer OE i supersesje, granice epok 1988–94 / 1995 / 1996–00, aż do werdyktu — pasuje, pasuje z przeróbką, nie pasuje albo zweryfikuj numer.</p>
        <div className="mt-3">
          <EntryBadges
            label="Zakres przewodnika Zamienność części"
            badges={[
              { label: `Węzły drzewka: ${nodeCount}`, tone: 'accent' },
              { label: '1988–2000 · TBI / 1995 / Vortec', tone: 'accent' },
              { label: 'VIN · SPID/RPO · numer OE' },
              { label: 'Źródła: katalogi GM, manuale, forum' },
            ]}
          />
        </div>
        <ul className="mt-4 flex flex-wrap gap-2 text-xs">
          {[
            ['/narzedzia/czy-ta-czesc-pasuje', 'Narzędzie: czy ta część pasuje?'],
            ['/vin', 'Dekoder VIN'],
            ['/narzedzia/rpo', 'Dekoder RPO / SPID'],
            ['/modele', 'Modele GMT400'],
            ['/silniki', 'Karty silników'],
            ['/skrzynie', 'Karty skrzyń'],
            ['/poradniki/skrzynia-4l60e', 'Przewodnik: skrzynia 4L60-E'],
            ['/poradniki/pcm-0411', 'Przewodnik: swap PCM 0411'],
            ['/poradniki/naped-4x4', 'Przewodnik: napęd 4x4'],
            ['/poradniki/hamulce-abs', 'Przewodnik: hamulce i ABS'],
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
        <GuideTree nodes={ZAMIENNOSC_NODES} startId={ZAMIENNOSC_START} parts={ZAMIENNOSC_PARTS} tools={ZAMIENNOSC_TOOLS} graphics={ZAMIENNOSC_GRAPHICS} />
      </div>

      <section aria-labelledby="grafiki-zamiennosc" className="mt-10">
        <h2 id="grafiki-zamiennosc" className="text-2xl font-semibold">Zamienność na rysunkach technicznych</h2>
        <p className="mt-1 max-w-prose text-sm text-neutral-300">Cztery plansze blueprint: oś czasu roczników 1988–2000, komory TBI vs Vortec, porównanie skrzyń i reduktora oraz identyfikacja po VIN i naklejce SPID. To schematy poglądowe bez napisów — legenda pod każdą grafiką.</p>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {Object.values(ZAMIENNOSC_GRAPHICS).map(graphic => (
            <GuideGraphic key={graphic.id} graphic={graphic} />
          ))}
        </div>
      </section>

      <section aria-labelledby="wartosci-zamiennosc" className="mt-10">
        <h2 id="wartosci-zamiennosc" className="text-2xl font-semibold">Kryteria i wartości ze źródeł</h2>
        <div className="mt-4 overflow-x-auto rounded-2xl border border-white/10 bg-neutral-900">
          <table className="w-full min-w-[460px] text-left text-sm">
            <thead>
              <tr className="border-b border-white/10 bg-white/5 text-xs uppercase tracking-wide text-neutral-400">
                <th scope="col" className="px-4 py-2.5">Kryterium</th>
                <th scope="col" className="px-4 py-2.5">Wartość / zasada</th>
                <th scope="col" className="px-4 py-2.5">Źródło</th>
              </tr>
            </thead>
            <tbody>
              {ZAMIENNOSC_VALUES.map(v => (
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
          Szybki werdykt dla typowych kombinacji: <Link href="/narzedzia/czy-ta-czesc-pasuje" className="font-semibold text-amber-300 underline underline-offset-2">narzędzie „czy ta część pasuje?”</Link>,{' '}
          <Link href="/vin" className="font-semibold text-amber-300 underline underline-offset-2">dekoder VIN</Link>,{' '}
          <Link href="/narzedzia/rpo" className="font-semibold text-amber-300 underline underline-offset-2">dekoder RPO</Link>.
        </p>
      </section>

      <section aria-labelledby="czesci-zamiennosc" className="mt-10">
        <h2 id="czesci-zamiennosc" className="text-2xl font-semibold">Przykłady numerów i narzędzia weryfikacji</h2>
        <p className="mt-1 max-w-prose text-sm text-neutral-300">To przewodnik wiedzy, nie zakupowy: afiliacja jest ograniczona do narzędzi pomiarowych i katalogów oraz przykładowych numerów OE z katalogu GM. Linki do Amazon.de (tag afiliacyjny tylko po ustawieniu go dla rynku DE) — gdy tag jest aktywny, nie płacisz więcej. Bez wymyślonych ASIN i cen; część zawsze dobieraj po numerze OE i RPO.</p>
        <div className="mt-4 rounded-2xl border border-amber-500/30 bg-gradient-to-br from-neutral-900 to-neutral-950 px-4 py-3">
          <ul className="space-y-2.5" data-testid="zamiennosc-parts-all">
            {ZAMIENNOSC_PARTS.map(part => (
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
          <ul className="mt-2 flex flex-wrap gap-2" data-testid="zamiennosc-tools-all">
            {ZAMIENNOSC_TOOLS.map(tool => (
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

      <section aria-labelledby="mapa-drzewka-zamiennosc" className="mt-10">
        <h2 id="mapa-drzewka-zamiennosc" className="text-2xl font-semibold">Mapa drzewka</h2>
        <p className="mt-1 max-w-prose text-sm text-neutral-300">{nodeCount} węzłów: identyfikacja dawcy i biorcy, numery OE i granice epok, gałęzie silnika, skrzyń, reduktora, mostów, hamulców, zawieszenia, blach, wnętrza, elektryki, kół i macierzy napęd/seria/SUV, kroki weryfikacji VIN/SPID/katalogu/pomiaru/sprzedawcy oraz liście werdyktów.</p>
        <ul className="mt-4 grid gap-2 sm:grid-cols-2">
          {Object.values(ZAMIENNOSC_NODES).map(node => (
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
        <AccordionSection title="Częste pytania o zamienność części">
          <FAQ items={faqItems} />
        </AccordionSection>
        <AccordionSection title="Źródła przewodnika">
          <ul className="list-disc space-y-1.5 pl-5 text-sm text-neutral-300">
            <li>Katalog części GM 1988–1991 CK Light Truck (52C, luty 1991): Introduction, General Information (grupy, RPO w opisach), tabele VIN poz. 5–10 i kodów silników.</li>
            <li>Katalog części GM 1992–1993 CK Light Truck (53C, kwiecień 1993): Introduction (prime group), tabele VIN poz. 8 i 10, wpisy przykładowe 3701679 i 14060682 (PDF s. 59, 78).</li>
            <li>Manual serwisowy GM 1999 C/K Truck tom 1: wstęp CAUTION (ten sam numer części albo równoważny), reduktory i płyny s. 4-213, 4-234, 4-270, test systemowy s. 4-291–4-293, C0376 s. 4-326–4-327; manuale 1996 ks. 1 i 1997 tom 1 (zasada numeru części).</li>
            <li>Baza reguł gmt400.pl /narzedzia/czy-ta-czesc-pasuje (paczka 5 encyklopedii, wpisy 01–05): macierz nadwozia, 4L60-E, reduktorów i osi, platforma 1999–2000, luki oznaczone jako brak danych.</li>
            <li>Forum gmt400.com (streszczone własnymi słowami): różnice 700R4/4L60/4L60-E wg lat, zamienność 4L60-E, swap manuala 1995 (NV3500/NV4500), long-block Vortec pod TBI, wymiana deski 1995+, hamulce JB/JD, historia GMT400.</li>
            <li>Zakresy i wartości bez potwierdzenia w powyższych źródłach oznaczone w treści jako „do zweryfikowania” albo „opinia forum” — m.in. rozstawy kół, PCM 96–97 vs 98–00, zakresy lat osi przednich IFS.</li>
          </ul>
        </AccordionSection>
      </div>

      <JsonLd data={jsonLd} />
    </div>
  );
}
