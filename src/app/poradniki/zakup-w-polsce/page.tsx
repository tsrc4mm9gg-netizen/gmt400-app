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
  ZAKUP_GRAPHICS,
  ZAKUP_NODES,
  ZAKUP_PARTS,
  ZAKUP_START,
  ZAKUP_TOOLS,
  ZAKUP_VALUES,
} from '../../../lib/zakup-guide';

export const dynamic = 'force-static';
export const revalidate = false;

import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: "Zakup GMT400 w Polsce — budżet, oględziny, PCC, rejestracja, akcyza",
  description: 'Zakup GMT400 w Polsce: auto zarejestrowane, sprowadzenie z UE/USA, budżet, Historia Pojazdu, oględziny korozji/mechaniki, PCC-3, akcyza 18,6%.',
  alternates: { canonical: 'https://www.gmt400.pl/poradniki/zakup-w-polsce' },
  openGraph: {
    type: 'website',
    locale: 'pl_PL',
    siteName: 'GMT400',
    url: 'https://www.gmt400.pl/poradniki/zakup-w-polsce',
    title: "Zakup GMT400 w Polsce — przewodnik krok po kroku",
    description: "Od ścieżki zakupu i budżetu całkowitego po PCC, rejestrację i akcyzę. Formalności ogólnie, ze źródłami.",
  },
}, { path: '/poradniki/zakup-w-polsce', type: 'article' });

const faqItems = [
  {
    question: "Ile mam czasu na formalności po zakupie GMT400 w Polsce?",
    answer: "Zasadniczo: PCC-3 i podatek PCC w 14 dni od umowy, gdy podatek jest należny, oraz wniosek o rejestrację w 30 dni od nabycia. OC musi zachować ciągłość — brak polisy kupujesz najpóźniej w dniu nabycia. To informacja ogólna, nie porada prawna.",
  },
  {
    question: "Czy przy sprowadzeniu GMT400 płacę akcyzę?",
    answer: "Przy pierwszej rejestracji w Polsce samochodu osobowego z silnikiem powyżej 2000 cm³ stawka akcyzy to 18,6% podstawy opodatkowania — praktycznie każdy GMT400. Z UE składasz deklarację AKC-US, przy imporcie spoza UE akcyza jest rozliczana w odprawie. Potwierdź aktualne zasady przed zakupem.",
  },
  {
    question: "Co sprawdzić przed wyjazdem na oględziny?",
    answer: "Poproś o numer rejestracyjny, VIN i datę pierwszej rejestracji i sprawdź Historię Pojazdu w CEPiK. Odmowa podania VIN to czerwona flaga.",
  },
  {
    question: "Czy cena ogłoszenia to koszt zakupu?",
    answer: "Nie. Dolicz PCC albo akcyzę, przy imporcie VAT i ewentualne cło, transport, rejestrację, badanie, opony i pakiet startowy serwisu oraz rezerwę na pierwszą niespodziankę.",
  },
];

export default function ZakupGuidePage() {
  const nodeCount = Object.keys(ZAKUP_NODES).length;
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'HowTo', author: { '@type': 'Organization', '@id': 'https://www.gmt400.pl/#organization', name: 'Redakcja GMT400.pl', url: 'https://www.gmt400.pl/o-projekcie' }, publisher: { '@type': 'Organization', '@id': 'https://www.gmt400.pl/#organization', name: 'Redakcja GMT400.pl', url: 'https://www.gmt400.pl/o-projekcie' }, 
    name: "Zakup GMT400 w Polsce — bez drogich niespodzianek",
    description: metadata.description,
    url: 'https://www.gmt400.pl/poradniki/zakup-w-polsce',
    step: [
      { '@type': 'HowToStep', name: "Ścieżka i budżet całkowity", text: "Polska, UE, USA czy projekt; podatki, transport, pakiet startowy i rezerwa przed oględzinami." },
      { '@type': 'HowToStep', name: "Dokumenty i oględziny", text: "Historia Pojazdu, zgodność VIN i SPID, korozja ramy i progów, zimny rozruch, skrzynia, 4x4, hamulce, skaner." },
      { '@type': 'HowToStep', name: "Umowa i formalności", text: "Umowa z VIN i wadami, OC bez przerwy, PCC-3 w 14 dni gdy należny, wniosek o rejestrację w 30 dni." },
    ],
  };

  return (
    <div className="mx-auto min-h-screen max-w-5xl bg-transparent px-4 py-6 pb-28 text-white sm:px-5 sm:py-10">
      <Breadcrumbs items={[{ label: 'Poradniki', href: '/poradniki' }, { label: "Zakup GMT400 w Polsce" }]} />

      <header className="premium-card mt-3 p-4 sm:p-6">
        <p className="text-xs font-semibold uppercase tracking-widest text-silver-400">Przewodnik krok po kroku · drzewko decyzyjne</p>
        <h1 className="mt-1 text-3xl font-bold sm:text-4xl">Zakup GMT400 w Polsce — bez drogich niespodzianek</h1>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-neutral-300">Auto zarejestrowane w Polsce, sprowadzenie z UE, import z USA czy projekt: najpierw ścieżka i budżet całkowity, potem dokumenty, oględziny i formalności. Formalności opisujemy ogólnie i ze źródłami z 25.12.2026 — to informacja ogólna, nie porada prawna ani podatkowa.</p>
        <div className="mt-3">
          <EntryBadges
            label="Zakres przewodnika zakupu GMT400 w Polsce"
            badges={[
              { label: `Węzły drzewka: ${nodeCount}`, tone: 'accent' },
              { label: "1988–2000", tone: 'accent' },
              { label: "PCC 14 dni · rejestracja 30 dni", tone: 'accent' },
              { label: "Akcyza 18,6% ogólnie" },
            ]}
          />
        </div>
        <ul className="mt-4 flex flex-wrap gap-2 text-xs">
          {[
            ['/poradnik-kupujacego', 'Poradnik kupującego'],
            ['/poradniki/skaner-diagnostyczny', 'Przewodnik: skaner'],
            ['/vin', 'Dekoder VIN'],
            ['/narzedzia/rpo', 'Dekoder RPO'],
            ['/poradniki/korozja-progow', 'Korozja progów'],
            ['/poradniki/hamulce-abs', 'Hamulce i ABS'],
            ['/poradniki/skrzynia-4l60e', 'Skrzynia 4L60-E'],
            ['/poradniki/naped-4x4', 'Napęd 4x4'],
            ['/poradniki/gdzie-kupic', 'Gdzie kupić części'],
            ['/poradniki/zamiennosc', 'Zamienność części'],
            ['/poradniki/swiatla-4hi', 'Światła i homologacja'],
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
        <GuideTree nodes={ZAKUP_NODES} startId={ZAKUP_START} parts={ZAKUP_PARTS} tools={ZAKUP_TOOLS} graphics={ZAKUP_GRAPHICS} />
      </div>

      <section aria-labelledby="grafiki-zakup-w-polsce" className="mt-10">
        <h2 id="grafiki-zakup-w-polsce" className="text-2xl font-semibold">Zakup na rysunkach technicznych</h2>
        <p className="mt-1 max-w-prose text-sm text-neutral-300">Cztery plansze blueprint bez napisów na rysunku: oględziny nadwozia i ramy, dokumenty i VIN, budżet całkowity oraz oś czasu formalności. Legenda w HTML pod każdą grafiką.</p>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {Object.values(ZAKUP_GRAPHICS).map(graphic => (
            <GuideGraphic key={graphic.id} graphic={graphic} />
          ))}
        </div>
      </section>

      <section aria-labelledby="wartosci-zakup-w-polsce" className="mt-10">
        <h2 id="wartosci-zakup-w-polsce" className="text-2xl font-semibold">Wartości i zasady ze źródłami</h2>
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
              {ZAKUP_VALUES.map(v => (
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

      <section aria-labelledby="czesci-zakup-w-polsce" className="mt-10">
        <h2 id="czesci-zakup-w-polsce" className="text-2xl font-semibold">Sprzęt na oględziny — nazwy klikalne</h2>
        <p className="mt-1 max-w-prose text-sm text-neutral-300">Kliknij nazwę, aby otworzyć wyszukiwanie na Amazonie. Linki do Amazon.de (tag afiliacyjny tylko po ustawieniu go dla rynku DE) — gdy tag jest aktywny, nie płacisz więcej. Konkretnych produktów (ASIN) i cen nie pokazujemy, bo nie zweryfikowaliśmy ich w tej sesji.</p>
        <div className="mt-4 rounded-2xl border border-amber-500/30 bg-gradient-to-br from-neutral-900 to-neutral-950 px-4 py-3">
          <ul className="space-y-2.5" data-testid="zakup-w-polsce-parts-all">
            {ZAKUP_PARTS.map(part => (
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
          <ul className="mt-2 flex flex-wrap gap-2" data-testid="zakup-w-polsce-tools-all">
            {ZAKUP_TOOLS.map(tool => (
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

      <section aria-labelledby="mapa-drzewka-zakup-w-polsce" className="mt-10">
        <h2 id="mapa-drzewka-zakup-w-polsce" className="text-2xl font-semibold">Mapa drzewka</h2>
        <p className="mt-1 max-w-prose text-sm text-neutral-300">{nodeCount} węzłów: ścieżki zakupu, budżet, dokumenty, oględziny, formalności ogólnie i plany krok po kroku.</p>
        <ul className="mt-4 grid gap-2 sm:grid-cols-2">
          {Object.values(ZAKUP_NODES).map(node => (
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
        <AccordionSection title="Częste pytania o zakup GMT400 w Polsce">
          <FAQ items={faqItems} />
        </AccordionSection>
        <AccordionSection title="Źródła przewodnika">
          <ul className="list-disc space-y-1.5 pl-5 text-sm text-neutral-300">
            <li>gov.pl / Ministerstwo Infrastruktury, „Rejestracja pojazdów” oraz art. 73aa i 140mb Prawa o ruchu drogowym (wniosek w 30 dni, kary 500/1 000 zł, zgłoszenie zbycia 250 zł), otwarte w sesji 25.12.2026.</li>
            <li>Ustawa o podatku od czynności cywilnoprawnych i omówienia PCC-3 otwarte w sesji 25.12.2026: 2% wartości rynkowej, 14 dni, próg zwolnienia rzeczy ruchomych 3 000 zł od 3.11.2026 według przywołanej nowelizacji.</li>
            <li>Ustawa o podatku akcyzowym art. 105 i formularz AKC-US: 18,6% powyżej 2000 cm³, deklaracja do 14 dni od powstania obowiązku, nie później niż w dniu rejestracji.</li>
            <li>Omówienia importu aut z USA otwarte w sesji 25.12.2026: VAT 23% przy odprawie w Polsce, akcyza 18,6%, cło zależne od kraju produkcji i daty odprawy — stawkę potwierdź w TARIC/agencji celnej.</li>
            <li>Art. 31 ustawy o ubezpieczeniach obowiązkowych: polisa OC przechodzi na nabywcę i nie odnawia się automatycznie; usługa Historia Pojazdu gov.pl/CEPiK ma charakter informacyjny.</li>
            <li>Formalności opisane ogólnie — informacja ogólna, nie porada prawna ani podatkowa. Przed transakcją potwierdź aktualne przepisy i stawki.</li>
            <li>Grafiki to własne schematy blueprint SVG bez napisów na rysunku; legenda jest w HTML.</li>
          </ul>
        </AccordionSection>
      </div>

      <JsonLd data={jsonLd} />
    </div>
  );
}
