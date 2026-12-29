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
import { GENERACJE_GRAPHICS, GENERACJE_NODES, GENERACJE_PARTS, GENERACJE_START, GENERACJE_TOOLS, GENERACJE_VALUES } from '../../../lib/generacje-elektryki-guide';

export const dynamic = 'force-static';
export const revalidate = false;

import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Generacje elektryki GMT400 — 1988–1994, 1995 i 1996–2000',
  description: 'Trzy epoki elektryki GMT400: ALDL 12-pin, przejściowy 1995 (16-pin, pin 9), OBD-II J1850 VPW od 1996, TBI kontra Vortec, Passlock, zamienność.',
  alternates: { canonical: 'https://www.gmt400.pl/poradniki/generacje-elektryki' },
  openGraph: { type: 'website', locale: 'pl_PL', siteName: 'GMT400', url: 'https://www.gmt400.pl/poradniki/generacje-elektryki', title: 'Generacje elektryki GMT400 — 1988–1994, 1995 i 1996–2000', description: 'Trzy epoki elektryki GMT400: ALDL 12-pin, przejściowy 1995 (16-pin, pin 9), OBD-II J1850 VPW od 1996, TBI kontra Vortec, Passlock, zamienność.' },
}, { path: '/poradniki/generacje-elektryki', type: 'article' });

const faqItems = [
  { question: 'Czy skaner OBD-II zadziała w roczniku 1995?', answer: 'Zwykle nie: gniazdo jest 16-pinowe, ale dane ALDL 8192 baud idą pinem 9. Potrzebny sprzęt ALDL, nie zwykły OBD-II.' },
  { question: 'Czy deska 1995 pasuje do auta 1994?', answer: 'Fizycznie tak, elektrycznie to projekt z kompletem dawcy: zegary, HVAC, kolumna i wiązka kabiny różnią się między generacjami.' },
  { question: 'Od kiedy jest poduszka pasażera?', answer: 'Od 1997, z modułem SDM i wyłącznikiem; deska 1995–1996 nie zastąpi wersji 1997+.' },
];

export default function Page() {
  const nodeCount = Object.keys(GENERACJE_NODES).length;
  const jsonLd = { '@context': 'https://schema.org', '@type': 'HowTo', author: { '@type': 'Organization', '@id': 'https://www.gmt400.pl/#organization', name: 'Redakcja GMT400.pl', url: 'https://www.gmt400.pl/o-projekcie' }, publisher: { '@type': 'Organization', '@id': 'https://www.gmt400.pl/#organization', name: 'Redakcja GMT400.pl', url: 'https://www.gmt400.pl/o-projekcie' },  name: 'Generacje elektryki GMT400 — 1988–1994, 1995 i 1996–2000', description: metadata.description, url: 'https://www.gmt400.pl/poradniki/generacje-elektryki', step: [{ '@type': 'HowToStep', name: 'Wybierz temat lub objaw', text: 'Diagnostyka, deska, silnik albo pułapki części.' }, { '@type': 'HowToStep', name: 'Wykonaj testy ze źródeł GM', text: 'Porównaj złącza, sterownik, deskę i układ zasilania z tabelą.' }, { '@type': 'HowToStep', name: 'Napraw wskazane źródło', text: 'Kupuj po VIN, RPO i numerze OE; przy 1995 porównaj złącza fizycznie.' }] };
  return (
    <div className="mx-auto min-h-screen max-w-5xl bg-transparent px-4 py-6 pb-28 text-white sm:px-5 sm:py-10">
      <Breadcrumbs items={[{ label: 'Przewodniki', href: '/poradniki' }, { label: 'Generacje elektryki' }]} />
      <header className="premium-card mt-3 p-4 sm:p-6">
        <p className="text-xs font-semibold uppercase tracking-widest text-silver-400">Przewodnik krok po kroku · drzewko decyzyjne</p>
        <h1 className="mt-1 text-3xl font-bold sm:text-4xl">Generacje elektryki GMT400 — dlaczego 1995 jest hybrydą</h1>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-neutral-300">Dwie twarde granice dzielą GMT400 na trzy epoki: 1994/1995 zmienia deskę i wnętrze, 1995/1996 silnik, sterownik i diagnostykę. Rocznik 1995 łączy nową deskę ze starym TBI i przejściowym złączem — tu dowiesz się, co pasuje, a co kończy się drogą pomyłką.</p>
        <div className="mt-3"><EntryBadges label="Zakres przewodnika Generacje elektryki" badges={[{ label: `Węzły drzewka: ${nodeCount}`, tone: 'accent' }, { label: '1988–1994 · 1995 · 1996–2000', tone: 'accent' }, { label: 'ALDL · pin 9 · OBD-II VPW' }, { label: 'Tabela porównawcza 3 okresów' }]} /></div>
        <ul className="mt-4 flex flex-wrap gap-2 text-xs">
          {[['/poradniki/skaner-diagnostyczny', 'Przewodnik skanera'], ['/poradniki/zamiennosc', 'Zamienność części'], ['/poradniki/konwersje-grille-deska', 'Konwersje grille i deski'], ['/poradniki/tbi', 'Przewodnik TBI'], ['/schematy#masy-1996-1999', 'Mapa mas 1996/1999'], ['/schematy#pinouty-vcm', 'Pinouty VCM C1–C4'], ['/schematy#podcisnienia-vortec', 'Podciśnienia Vortec'], ['/schematy', 'Schematy i bezpieczniki'], ['/vin', 'Dekoder VIN'], ['/narzedzia/rpo', 'Kody RPO']].map(([href, label]) => (<li key={href}><Link href={href} className="inline-flex min-h-11 items-center rounded-md border border-white/15 bg-white/5 px-3 py-1.5 font-semibold text-neutral-200 transition hover:border-amber-400/60 hover:text-amber-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400">{label}</Link></li>))}
        </ul>
      </header>
      <div className="mt-6"><GuideTree nodes={GENERACJE_NODES} startId={GENERACJE_START} parts={GENERACJE_PARTS} tools={GENERACJE_TOOLS} graphics={GENERACJE_GRAPHICS} /></div>
      
      <section aria-labelledby="tabela-generacji" className="mt-10" data-testid="generacje-tabela">
        <h2 id="tabela-generacji" className="text-2xl font-semibold">Tabela porównawcza: 1988–1994 | 1995 | 1996–2000</h2>
        <div className="mt-4 overflow-x-auto rounded-xl border border-white/10 bg-[#0c1b30]">
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead><tr className="border-b border-white/10 bg-white/5 text-xs uppercase tracking-wide text-neutral-400"><th scope="col" className="px-4 py-2.5">Obszar</th><th scope="col" className="tech-num px-4 py-2.5">1988–1994</th><th scope="col" className="tech-num px-4 py-2.5">1995 przejściowy</th><th scope="col" className="tech-num px-4 py-2.5">1996–2000</th></tr></thead>
            <tbody>
              {[
                ['Diagnostyka', 'ALDL 12-pin, kody błyskowe A–B', 'Gniazdo 16-pin, dane ALDL 8192 baud na pinie 9', 'OBD-II J1850 VPW, pin 2, 10,4 kbit/s'],
                ['Sterownik silnika', 'ECM z PROM', 'ECM/PROM mimo nowej deski', 'VCM „Black Box”, złącza C1–C4'],
                ['Zasilanie benzyna', 'TBI, 9–13 psi', 'TBI, 9–13 psi', 'Vortec CSFI 60–66 psi; 7.4 SFI 56–62 psi'],
                ['Zapłon', 'HEI-EST, kąt bazowy regulowany', 'HEI-EST jak TBI', 'Enhanced: CKP/CMP, ICM, cam retard 0° ± 2°'],
                ['Deska i HVAC', 'Kanciasta, głośniki 4×6″ w desce', 'Zaokrąglona, HVAC 3 pokrętła, głośniki 6,5″ w drzwiach', 'Deska 1995+; od 1997 prawa strona pod poduszkę pasażera'],
                ['Bezpieczniki kabiny', '5 rzędów, wyłączniki termiczne 30 A', 'Gniazda 1–24 + wyłączniki A i B', '1–24 + A/B; pod maską Underhood Center opisany od 1996'],
                ['Sterowanie 4WD', 'Dźwignia NP241', 'Dźwignia NP241', 'Przyciski NP243 od 1996; AUTO NVG 246 od 1998'],
                ['Poduszka powietrzna', 'Brak', 'Kierowca', 'Kierowca; pasażer od 1997 (SDM)'],
                ['Immobilizer', 'Brak', 'Brak', 'Passlock 1998–2000, klucz bez chipa'],
              ].map(([area, a, b, c]) => (<tr key={area} className="border-b border-white/5 last:border-0"><th scope="row" className="px-4 py-2.5 font-medium text-neutral-200">{area}</th><td className="px-4 py-2.5 text-neutral-300">{a}</td><td className="px-4 py-2.5 font-semibold text-amber-200">{b}</td><td className="px-4 py-2.5 text-neutral-300">{c}</td></tr>))}
            </tbody>
          </table>
        </div>
        <p className="mt-2 text-xs text-neutral-400">Fakty o latach 1988–1995 pochodzą z przewodników i schematów serwisu (manual GM tego okresu nie ma w zbiorze); 1996–2000 zweryfikowane w manualach GM 1996/1997/1999.</p>
      </section>

      <section aria-labelledby="grafiki-generacje-elektryki" className="mt-10">
        <h2 id="grafiki-generacje-elektryki" className="text-2xl font-semibold">Rysunki techniczne</h2>
        <p className="mt-1 max-w-prose text-sm text-neutral-300">Plansze blueprint w stylu serwisu; to schematy poglądowe, nie zdjęcia — legenda pod każdą grafiką.</p>
        <div className="mt-4 grid gap-4 md:grid-cols-2">{Object.values(GENERACJE_GRAPHICS).map(g => <GuideGraphic key={g.id} graphic={g} />)}</div>
      </section>
      <section aria-labelledby="wartosci-generacje-elektryki" className="mt-10">
        <h2 id="wartosci-generacje-elektryki" className="text-2xl font-semibold">Wartości zweryfikowane ze źródłami</h2>
        <div className="mt-4 overflow-x-auto rounded-xl border border-white/10 bg-[#0c1b30]">
          <table className="w-full min-w-[460px] text-left text-sm">
            <thead><tr className="border-b border-white/10 bg-white/5 text-xs uppercase tracking-wide text-neutral-400"><th scope="col" className="px-4 py-2.5">Parametr</th><th scope="col" className="px-4 py-2.5">Wartość</th><th scope="col" className="px-4 py-2.5">Źródło</th></tr></thead>
            <tbody>{GENERACJE_VALUES.map(v => (<tr key={v.label} className="border-b border-white/5 last:border-0"><th scope="row" className="px-4 py-2.5 font-medium text-neutral-200">{v.label}</th><td className="tech-num px-4 py-2.5 font-semibold text-amber-200">{v.value}</td><td className="px-4 py-2.5 text-xs text-neutral-400">{v.source}</td></tr>))}</tbody>
          </table>
        </div>
      </section>
      <section aria-labelledby="czesci-generacje-elektryki" className="mt-10">
        <h2 id="czesci-generacje-elektryki" className="text-2xl font-semibold">Części i narzędzia — numery klikalne</h2>
        <p className="mt-1 max-w-prose text-sm text-neutral-300">Linki do Amazon.de (tag afiliacyjny tylko po ustawieniu go dla rynku DE) do wyszukiwania na Amazonie; konkretnych produktów i cen nie pokazujemy bez weryfikacji. Dobór potwierdź po VIN i roczniku.</p>
        <ul className="mt-4 space-y-2.5" data-testid="generacje-elektryki-parts-all">
          {GENERACJE_PARTS.map(part => (<li key={part.id} className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-neutral-300"><a href={partHref(part)} target="_blank" rel={amazonRel('de')} className="inline-flex min-h-11 items-center gap-1 rounded-md border border-amber-500/40 bg-amber-600/10 px-3 py-1.5 text-xs font-semibold text-amber-300">{part.number} <span className="font-normal opacity-70">{amazonLinkLabel(part)}</span> <span aria-hidden="true" className="opacity-60">↗</span></a><span>{part.name} — {part.fitment}{part.note ? <span className="block text-xs text-neutral-400">{part.note}</span> : null}</span></li>))}
        </ul>
        <ul className="mt-4 flex flex-wrap gap-2" data-testid="generacje-elektryki-tools-all">
          {GENERACJE_TOOLS.map(tool => (<li key={tool.name}><a href={toolHref(tool)} target="_blank" rel={amazonRel('de')} title={tool.note} className="inline-flex min-h-11 items-center gap-1 rounded-md border border-amber-500/40 bg-amber-600/10 px-3 py-1.5 text-xs font-semibold text-amber-300">{tool.name} <span className="font-normal opacity-70">{amazonLinkLabel({ search: tool.search })}</span> <span aria-hidden="true" className="opacity-60">↗</span></a></li>))}
        </ul>
      </section>
      <section aria-labelledby="mapa-generacje-elektryki" className="mt-10">
        <h2 id="mapa-generacje-elektryki" className="text-2xl font-semibold">Mapa drzewka</h2>
        <ul className="mt-4 grid gap-2 sm:grid-cols-2">{Object.values(GENERACJE_NODES).map(n => (<li key={n.id} className="rounded-xl border border-white/10 bg-[#0c1b30] px-4 py-3"><p className="m-0 text-sm font-semibold text-neutral-100"><span className="tech-num mr-2 text-xs text-amber-300">{n.id}</span>{n.title}</p><p className="mt-1 text-xs leading-relaxed text-neutral-400">{n.short}</p></li>))}</ul>
      </section>
      <div className="mt-10">
        <AccordionSection title="Częste pytania"><FAQ items={faqItems} /></AccordionSection>
        <AccordionSection title="Źródła przewodnika"><ul className="list-disc space-y-1.5 pl-5 text-sm text-neutral-300"><li>Przewodniki serwisu: skaner diagnostyczny, TBI, historia i wersje, konwersje grille i deski, zamienność, elektryka i masy, Passlock, schematy i rozpiski bezpieczników.</li><li>Manuale GM 1996/1997/1999: OBD-II i Class 2, VCM, CSFI/SFI, SIR 1996 kontra 1997, elektroniczne sterowanie reduktora 1996, NVG 246 (tom 1, s. 4-270).</li><li>Manuala 1988–1995 nie ma w zbiorze — fakty o tym okresie oznaczono jako materiały serwisu; numerów ECM 7747/7427 nie publikujemy bez źródła.</li></ul></AccordionSection>
      </div>
      <JsonLd data={jsonLd} />
    </div>
  );
}
