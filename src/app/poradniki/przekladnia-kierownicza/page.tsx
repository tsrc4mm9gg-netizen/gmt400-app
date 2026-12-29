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
  PRZEKLADNIA_GRAPHICS,
  PRZEKLADNIA_NODES,
  PRZEKLADNIA_PARTS,
  PRZEKLADNIA_START,
  PRZEKLADNIA_TOOLS,
  PRZEKLADNIA_VALUES,
} from '../../../lib/przekladnia-guide';

export const dynamic = 'force-static';
export const revalidate = false;

import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Przekładnia kierownicza i wspomaganie GMT400 — pompa, EVO, hydroboost, płyn 9985010',
  description: 'Wspomaganie GMT400: ciężki skręt, wycie pompy, wyciek/piana, test 1350–1450 psi, próżnia 68 kPa, EVO, hydroboost, Saginaw, płyn GM 9985010.',
  alternates: { canonical: 'https://www.gmt400.pl/poradniki/przekladnia-kierownicza' },
  openGraph: {
    type: 'website', locale: 'pl_PL', siteName: 'GMT400',
    url: 'https://www.gmt400.pl/poradniki/przekladnia-kierownicza',
    title: 'Przekładnia kierownicza i wspomaganie GMT400 — przewodnik krok po kroku',
    description: 'Od objawu do naprawy: poziom płynu, pasek, wyciek, test ciśnienia pompa kontra przekładnia, EVO i hydroboost, regulacja preloadów.',
  },
}, { path: '/poradniki/przekladnia-kierownicza', type: 'article' });

const faqItems = [
  { question: 'Jaki płyn do wspomagania GMT400?', answer: 'Manual GM 1999 podaje płyn GM 1052884/1050017 lub odpowiednik; specyfikacja to GM 9985010. RAVENOL PSF-Y deklaruje na karcie producenta m.in. GM 9985010, 1050017 i 89020661 — to deklaracja producenta płynu, więc kupuj płyn z wprost wymienioną specyfikacją 9985010, a nie ATF „bo podobny”. Zły płyn wg manuala niszczy węże i uszczelki.' },
  { question: 'Pompa wyje — wymieniać pompę?', answer: 'Nie od razu. Najpierw poziom płynu, piana (powietrze) i pasek: niski poziom i zasysane powietrze to najczęstsza przyczyna wycia i jęku. Syk przy skręcie na postoju i przy oporze manual uznaje za normalny dla zaworu wspomagania. Dopiero test ciśnienia (pompa 1350–1450 psi) rozstrzyga pompę kontra przekładnię.' },
  { question: 'Ciężko się kręci na postoju, w trasie lżej — co to?', answer: 'W autach z EVO (ok. 1997+) podejrzany jest czujnik prędkości kierownicy w kolumnie, moduł EVO/Passlock albo solenoid na pompie — diagnoza skanerem (DTC, bezpieczniki 21 i 4, sygnał czujnika 0,2–4,9 V). Bez EVO: poziom płynu, pasek, potem test ciśnienia; pomoc obrotów silnika wskazuje słabą pompę albo zacinający się zawór przepływu.' },
  { question: 'Czy regulować przekładnię śrubą na górze?', answer: 'Manual każe regulować przekładnię zdjętą z auta, na stole, z pomiarem momentu: najpierw preload łożyska śruby (0,7–1,7 N·m), potem over-center (+0,7–1,1 N·m) w środku zakresu. Kręcenie śrubą over-center na aucie forum opisuje jako ostateczność — za ciasny środek daje brak powrotu kierownicy i szybkie zużycie. Najpierw wyklucz rag joint i drążki w przewodniku luzu.' },
  { question: 'Piana w zbiorniku i ubywa płynu — od czego zacząć?', answer: 'Piana to powietrze zasysane przez nieszczelność (opaski i o-ringi powrotu, złącza, uszczelnienie pompy) albo za niski poziom. Umyj i osusz układ, uzupełnij płyn, z pomocnikiem skręcaj bez trzymania oporu i znajdź dokładne miejsce wycieku. Potem odpowietrzanie próżnią do 68 kPa wg manuala i kontrola po ok. 16 km.' },
  { question: 'Czym różni się hydroboost?', answer: 'W hydroboost ta sama pompa wspomagania zasila też wzmacniacz hamulca, więc awaria pompy, niski poziom albo powietrze dają jednocześnie ciężką kierownicę i twardy pedał hamulca. Pompa, zbiornik i przewody mają osobne warianty hydroboost — dobór części musi to uwzględniać.' },
];

export default function PrzekladniaGuidePage() {
  const nodeCount = Object.keys(PRZEKLADNIA_NODES).length;
  const jsonLd = {
    '@context': 'https://schema.org', '@type': 'HowTo', author: { '@type': 'Organization', '@id': 'https://www.gmt400.pl/#organization', name: 'Redakcja GMT400.pl', url: 'https://www.gmt400.pl/o-projekcie' }, publisher: { '@type': 'Organization', '@id': 'https://www.gmt400.pl/#organization', name: 'Redakcja GMT400.pl', url: 'https://www.gmt400.pl/o-projekcie' }, 
    name: 'Przekładnia kierownicza i wspomaganie GMT400',
    description: metadata.description,
    url: 'https://www.gmt400.pl/poradniki/przekladnia-kierownicza',
    step: [
      { '@type': 'HowToStep', name: 'Poziom, płyn, pasek', text: 'Poziom FULL COLD/FULL HOT, płyn o specyfikacji GM 9985010, stan paska i koła pompy.' },
      { '@type': 'HowToStep', name: 'Wyciek i odpowietrzenie', text: 'Umyj i osusz układ, lokalizuj wyciek z pomocnikiem, odpowietrz próżnią do 68 kPa.' },
      { '@type': 'HowToStep', name: 'Test ciśnienia', text: 'Płyn 65–77 °C, pompa 1350–1450 psi; na skręcie ciśnienie ma dojść do maks. pompy, inaczej przekładnia cieknie wewnątrz.' },
      { '@type': 'HowToStep', name: 'Naprawa i kontrola', text: 'Pompa, przekładnia, przewody, EVO albo hydroboost; zalanie, odpowietrzenie i kontrola po ok. 16 km.' },
    ],
  };
  return (
    <div className="mx-auto min-h-screen max-w-5xl bg-transparent px-4 py-6 pb-28 text-white sm:px-5 sm:py-10">
      <Breadcrumbs items={[{ label: 'Poradniki', href: '/poradniki' }, { label: 'Przekładnia i wspomaganie' }]} />
      <header className="premium-card mt-3 p-4 sm:p-6">
        <p className="text-xs font-semibold uppercase tracking-widest text-silver-400">Przewodnik krok po kroku · drzewko decyzyjne</p>
        <h1 className="mt-1 text-3xl font-bold sm:text-4xl">Przekładnia kierownicza i wspomaganie GMT400 — pompa, EVO i płyn bez zgadywania</h1>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-neutral-300">Ciężko się kręci, pompa wyje, ubywa płynu albo w zbiorniku jest piana? Idź od objawu: poziom i rodzaj płynu (GM 9985010), pasek, lokalizacja wycieku, odpowietrzanie, test ciśnienia rozstrzygający pompę kontra przekładnię, EVO i hydroboost, aż do regulacji przekładni Saginaw na stole. Luz mechaniczny drążków i sworzni ma osobny przewodnik — tu hydraulika i wnętrze przekładni. ⚠️ Nie jeździj z pustym zbiornikiem: pompa na sucho niszczy się i zanieczyszcza cały układ.</p>
        <div className="mt-3">
          <EntryBadges label="Zakres przewodnika przekładni i wspomagania" badges={[
            { label: `Węzły drzewka: ${nodeCount}`, tone: 'accent' },
            { label: 'GM 9985010 · 1350–1450 psi', tone: 'accent' },
            { label: 'EVO · hydroboost · Saginaw 700/708' },
            { label: 'Źródła: manual GM 1999, Ravenol, forum' },
          ]} />
        </div>
        <ul className="mt-4 flex flex-wrap gap-2 text-xs">
          {[
            ['/poradniki/kierownica-zawieszenie', 'Przewodnik: luz kierownicy i zawieszenie'],
            ['/poradniki/zawieszenie-geometria', 'Przewodnik: zawieszenie i geometria'],
            ['/poradniki/hamulce-abs', 'Przewodnik: hamulce i ABS'],
            ['/poradniki/passlock-rke-bcm', 'Przewodnik: Passlock + RKE/BCM'],
            ['/poradniki/skaner-diagnostyczny', 'Przewodnik: skaner diagnostyczny'],
            ['/poradniki/gdzie-kupic', 'Gdzie kupić części'],
            ['/diagnoza', 'Diagnoza objawów'],
            ['/pojemnosci', 'Pojemności i płyny'],
            ['/momenty-dokrecania', 'Momenty dokręcania'],
            ['/narzedzia/rpo', 'Dekoder RPO'],
          ].map(([href, label]) => (
            <li key={href}>
              <Link href={href} className="inline-flex min-h-11 items-center rounded-md border border-white/15 bg-white/5 px-3 py-1.5 font-semibold text-neutral-200 transition hover:border-amber-400/60 hover:text-amber-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400">{label}</Link>
            </li>
          ))}
        </ul>
      </header>

      <div className="mt-6">
        <GuideTree nodes={PRZEKLADNIA_NODES} startId={PRZEKLADNIA_START} parts={PRZEKLADNIA_PARTS} tools={PRZEKLADNIA_TOOLS} graphics={PRZEKLADNIA_GRAPHICS} />
      </div>

      <section aria-labelledby="grafiki-przekladnia" className="mt-10">
        <h2 id="grafiki-przekladnia" className="text-2xl font-semibold">Układ wspomagania na rysunkach technicznych</h2>
        <p className="mt-1 max-w-prose text-sm text-neutral-300">Cztery plansze blueprint bez napisów na rysunku: cały układ hydrauliczny, wnętrze przekładni z kulkami obiegowymi, test ciśnienia z manometrem oraz odpowietrzanie próżnią. Legenda w HTML pod każdą grafiką.</p>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {Object.values(PRZEKLADNIA_GRAPHICS).map(graphic => (<GuideGraphic key={graphic.id} graphic={graphic} />))}
        </div>
      </section>

      <section aria-labelledby="wartosci-przekladnia" className="mt-10">
        <h2 id="wartosci-przekladnia" className="text-2xl font-semibold">Wartości i procedury ze źródłami</h2>
        <div className="mt-4 overflow-x-auto rounded-2xl border border-white/10 bg-neutral-900">
          <table className="w-full min-w-[460px] text-left text-sm">
            <thead><tr className="border-b border-white/10 bg-white/5 text-xs uppercase tracking-wide text-neutral-400">
              <th scope="col" className="px-4 py-2.5">Parametr</th><th scope="col" className="px-4 py-2.5">Wartość</th><th scope="col" className="px-4 py-2.5">Źródło</th>
            </tr></thead>
            <tbody>
              {PRZEKLADNIA_VALUES.map(v => (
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
          Wartości z manuala GM 1999 tom 1 — dla innego rocznika potwierdź w manualu swojego auta. Rozbieżności w manualu (nakrętka pitmana, złącza przewodów) oznaczone w tabeli jako NIEPEWNOŚĆ. Zobacz też{' '}
          <Link href="/momenty-dokrecania" className="font-semibold text-amber-300 underline underline-offset-2">momenty dokręcania</Link> i{' '}
          <Link href="/pojemnosci" className="font-semibold text-amber-300 underline underline-offset-2">pojemności i płyny</Link>.
        </p>
      </section>

      <section aria-labelledby="czesci-przekladnia" className="mt-10">
        <h2 id="czesci-przekladnia" className="text-2xl font-semibold">Części i narzędzia — numery klikalne</h2>
        <p className="mt-1 max-w-prose text-sm text-neutral-300">Kliknij numer/nazwę części, aby otworzyć wyszukiwanie na Amazonie. Linki do Amazon.de (tag afiliacyjny tylko po ustawieniu go dla rynku DE) — gdy tag jest aktywny, nie płacisz więcej. Konkretnych produktów (ASIN) i cen nie pokazujemy, bo nie zweryfikowaliśmy ich w tej sesji; dobór potwierdź po silniku, roczniku, EVO, hydroboost i VIN.</p>
        <div className="mt-4 rounded-2xl border border-amber-500/30 bg-gradient-to-br from-neutral-900 to-neutral-950 px-4 py-3">
          <ul className="space-y-2.5" data-testid="przekladnia-parts-all">
            {PRZEKLADNIA_PARTS.map(part => (
              <li key={part.id} className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-neutral-300">
                <a href={partHref(part)} target="_blank" rel={amazonRel('de')} className="inline-flex min-h-11 items-center gap-1 rounded-lg border border-amber-500/40 bg-amber-600/10 px-3 py-1.5 text-xs font-semibold text-amber-300 transition hover:border-amber-400 hover:bg-amber-600/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400">{part.number} <span className="font-normal opacity-70">{amazonLinkLabel(part)}</span> <span aria-hidden="true" className="opacity-60">↗</span></a>
                <span>{part.name} — {part.fitment}{part.note ? <span className="block text-xs text-neutral-400">{part.note}</span> : null}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="mt-4">
          <h3 className="text-lg font-semibold">Narzędzia</h3>
          <ul className="mt-2 flex flex-wrap gap-2" data-testid="przekladnia-tools-all">
            {PRZEKLADNIA_TOOLS.map(tool => (
              <li key={tool.name}>
                <a href={toolHref(tool)} target="_blank" rel={amazonRel('de')} title={tool.note} className="inline-flex min-h-11 items-center gap-1 rounded-lg border border-amber-500/40 bg-amber-600/10 px-3 py-1.5 text-xs font-semibold text-amber-300 transition hover:border-amber-400 hover:bg-amber-600/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400">{tool.name} <span className="font-normal opacity-70">{amazonLinkLabel({ search: tool.search })}</span> <span aria-hidden="true" className="opacity-60">↗</span></a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="mapa-drzewka-przekladnia" className="mt-10">
        <h2 id="mapa-drzewka-przekladnia" className="text-2xl font-semibold">Mapa drzewka</h2>
        <p className="mt-1 max-w-prose text-sm text-neutral-300">{nodeCount} węzłów: objawy (ciężki skręt, hałas, wyciek i piana, ściąganie, luz przekładni), kontrole (płyn, pasek, wyciek, odpowietrzanie, test ciśnienia, EVO, hydroboost, regulacja, przewody), plany napraw oraz budowa, płyn i dobór części.</p>
        <ul className="mt-4 grid gap-2 sm:grid-cols-2">
          {Object.values(PRZEKLADNIA_NODES).map(node => (
            <li key={node.id} className="rounded-xl border border-white/10 bg-neutral-900 px-4 py-3">
              <p className="m-0 text-sm font-semibold text-neutral-100"><span className="mr-2 font-mono text-xs text-amber-300">{node.id}</span>{node.title}</p>
              <p className="mt-1 text-xs leading-relaxed text-neutral-400">{node.short}</p>
            </li>
          ))}
        </ul>
      </section>

      <div className="mt-10">
        <AccordionSection title="Częste pytania o przekładnię i wspomaganie GMT400"><FAQ items={faqItems} /></AccordionSection>
        <AccordionSection title="Źródła przewodnika">
          <ul className="list-disc space-y-1.5 pl-5 text-sm text-neutral-300">
            <li>Manual serwisowy GM 1999 C/K Truck tom 1 (otwarty w sesji 25.12.2026): specyfikacje i momenty s. 2-7, diagnostyka i test ciśnienia s. 2-12–2-18, wymiana pompy s. 2-19–2-24, zbiornik s. 2-24–2-29, poziom płynu s. 2-30, odpowietrzanie i płukanie s. 2-31–2-35, przewody i chłodnica s. 2-36–2-48, wymiana i regulacje przekładni s. 2-49–2-65, opis układu s. 2-66, EVO s. 2-244–2-276, płyn 1052884/1050017 w Maintenance. Opis własnymi słowami, bez kopiowania tablic.</li>
            <li>Karta produktu <a href="https://ravenol.de/en/product/getriebeoel/getriebeoel-fur-automatikgetriebe/ravenol-psf-y-fluid" target="_blank" rel="noopener noreferrer" className="font-semibold text-amber-300 underline underline-offset-2">RAVENOL PSF-Y Fluid (ravenol.de)</a> otwarta w sesji: producent deklaruje m.in. GM 9985010, GM 1050017, GM 89020661 (nr art. 1211123). Deklaracja producenta płynu, nie GM.</li>
            <li>Forum gmt400.com (własnymi słowami, opinie oznaczone): <a href="https://www.gmt400.com/threads/finally-bypassed-my-power-steering-evo.71690/post-1486434" target="_blank" rel="noopener noreferrer" className="font-semibold text-amber-300 underline underline-offset-2">Finally bypassed my power steering EVO</a> (zestaw 19168825, odczucia po obejściu), <a href="https://www.gmt400.com/threads/steering-gear.51804/" target="_blank" rel="noopener noreferrer" className="font-semibold text-amber-300 underline underline-offset-2">Steering gear</a> (dwie regulacje, regulacja na aucie, kulki dwóch rozmiarów).</li>
            <li>Rozbieżności w manualu 1999 oznaczone NIEPEWNOŚCIĄ: nakrętka wału pitmana 285 N·m w tabeli s. 2-7 (przewodnik luzu podaje 250 N·m z innego miejsca) oraz złącza przewodów 33/28 N·m w tabeli kontra 27–28 N·m w procedurach. Zweryfikuj dla swojego rocznika. Grafiki to własne schematy blueprint SVG bez napisów; legenda jest w HTML.</li>
          </ul>
        </AccordionSection>
      </div>
      <JsonLd data={jsonLd} />
    </div>
  );
}
