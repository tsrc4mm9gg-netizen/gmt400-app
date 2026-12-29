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
  KIEROWNICA_GRAPHICS,
  KIEROWNICA_NODES,
  KIEROWNICA_PARTS,
  KIEROWNICA_START,
  KIEROWNICA_TOOLS,
  KIEROWNICA_VALUES,
} from '../../../lib/kierownica-guide';

export const dynamic = 'force-static';
export const revalidate = false;

import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Luz w układzie kierowniczym i przednim zawieszeniu GMT400',
  description: 'Luz kierownicy GMT400 1988–2000: test dry park, pitman/idler (limit 2 mm), końcówki drążków, sworznie (3,18 mm), rag joint, przekładnia, geometria.',
  alternates: { canonical: 'https://www.gmt400.pl/poradniki/kierownica-zawieszenie' },
  openGraph: {
    type: 'website',
    locale: 'pl_PL',
    siteName: 'GMT400',
    url: 'https://www.gmt400.pl/poradniki/kierownica-zawieszenie',
    title: 'Luz w kierownicy i zawieszeniu GMT400 — przewodnik krok po kroku',
    description: 'Auto pływa po drodze? Test dry park, pitman/idler, drążki, sworznie, rag joint, przekładnia i geometria — od objawu do naprawy.',
  },
}, { path: '/poradniki/kierownica-zawieszenie', type: 'article' });

const faqItems = [
  {
    question: 'Ile luzu na kierownicy to norma w GMT400?',
    answer: 'Mały sprężysty ruch to praca zaworu wspomagania, ale wyraźny martwy zakres i ciągłe korekty na prostej to zużycie. Manual daje limity dla połączeń: idler max 2 mm, sworznie max 3,18 mm. Zacznij od testu dry park, nie od wymiany przekładni.',
  },
  {
    question: 'Czy idler z luzem zawsze jest do wymiany?',
    answer: 'Nie na podstawie „szarpania” kołem — idler ma ruch konstrukcyjny. Manual każe mierzyć czujnikiem przy sile 110 N·m (25 lb ft): powyżej 2 mm wymiana, zwykle ze wspornikiem.',
  },
  {
    question: 'Czy po wymianie końcówek drążków trzeba robić geometrię?',
    answer: 'Tak. Zmierzona długość zespołu pozwala tylko dojechać do warsztatu. Toe, a po sworzniach/wahaczach też camber i caster, ustaw na geometrii z wydrukiem; wartości z manuala są w przewodniku.',
  },
  {
    question: 'Wymieniłem wszystko, a luz został — co dalej?',
    answer: 'Sprawdź rag joint i wałek (częsty pomijany winowajca), dokręcenie pitmana 250 N·m i dopiero potem przekładnię. Regenerowane przekładnie ze sklepów forum ocenia jako loterię — kupuj z prawem zwrotu i sprawdź luz przed montażem.',
  },
];

export default function KierownicaGuidePage() {
  const nodeCount = Object.keys(KIEROWNICA_NODES).length;
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'HowTo', author: { '@type': 'Organization', '@id': 'https://www.gmt400.pl/#organization', name: 'Redakcja GMT400.pl', url: 'https://www.gmt400.pl/o-projekcie' }, publisher: { '@type': 'Organization', '@id': 'https://www.gmt400.pl/#organization', name: 'Redakcja GMT400.pl', url: 'https://www.gmt400.pl/o-projekcie' }, 
    name: 'Luz w układzie kierowniczym i przednim zawieszeniu GMT400',
    description: metadata.description,
    url: 'https://www.gmt400.pl/poradniki/kierownica-zawieszenie',
    step: [
      { '@type': 'HowToStep', name: 'Test dry park', text: 'Koła na ziemi, pomocnik kołysze kierownicą w zakresie luzu, obserwuj połączenia od wałka do zwrotnic.' },
      { '@type': 'HowToStep', name: 'Pomiar luzów granicznych', text: 'Idler max 2 mm, sworznie max 3,18 mm — czujnik zegarkowy wg manuala GM 1999.' },
      { '@type': 'HowToStep', name: 'Wymiana i geometria', text: 'Nowe nakrętki, momenty z manuala (pitman 250 N·m), potem geometria caster, camber, toe.' },
    ],
  };

  return (
    <div className="mx-auto min-h-screen max-w-5xl bg-transparent px-4 py-6 pb-28 text-white sm:px-5 sm:py-10">
      <Breadcrumbs items={[{ label: 'Przewodniki', href: '/poradniki' }, { label: 'Kierownica i zawieszenie' }]} />

      <header className="premium-card mt-3 p-4 sm:p-6">
        <p className="text-xs font-semibold uppercase tracking-widest text-silver-400">Przewodnik krok po kroku · drzewko decyzyjne</p>
        <h1 className="mt-1 text-3xl font-bold sm:text-4xl">Luz w układzie kierowniczym i przednim zawieszeniu</h1>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-neutral-300">Auto pływa po drodze, kierownica ma martwy ruch, ściąga albo stuka? Wybierz objaw i przejdź diagnozę: test dry park, pitman i idler, końcówki drążków, sworznie wahaczy, rag joint, przekładnia, aż do geometrii po naprawie. ⚠️ Duży luz to zagrożenie — nie jeździj normalnie, najpierw diagnoza.</p>
        <div className="mt-3">
          <EntryBadges
            label="Zakres przewodnika Kierownica i zawieszenie"
            badges={[
              { label: `Węzły drzewka: ${nodeCount}`, tone: 'accent' },
              { label: '1988–2000 · C/K 2WD i 4WD', tone: 'accent' },
              { label: 'Dry park · limity 2 mm / 3,18 mm' },
              { label: 'Źródła: manual GM 1999, forum' },
            ]}
          />
        </div>
        <ul className="mt-4 flex flex-wrap gap-2 text-xs">
          {[
            ['/diagnoza', 'Diagnoza objawów'],
            ['/poradniki/zawieszenie-geometria', 'Przewodnik: zawieszenie i geometria'],
            ['/poradniki/hamulce-abs', 'Przewodnik: hamulce i ABS'],
            ['/poradniki/naped-4x4', 'Przewodnik: napęd 4x4'],
            ['/poradniki/zamiennosc', 'Przewodnik: zamienność części'],
            ['/poradniki/gdzie-kupic', 'Przewodnik: gdzie kupić części'],
            ['/momenty-dokrecania', 'Momenty dokręcania'],
            ['/pojemnosci', 'Pojemności i płyny'],
            ['/vin', 'Dekoder VIN'],
            ['/narzedzia/rpo', 'Dekoder RPO / SPID'],
            ['/modele', 'Modele GMT400'],
            ['/silniki', 'Karty silników'],
            ['/skrzynie', 'Karty skrzyń'],
            ['/kody-obd', 'Kody OBD'],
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
        <GuideTree nodes={KIEROWNICA_NODES} startId={KIEROWNICA_START} parts={KIEROWNICA_PARTS} tools={KIEROWNICA_TOOLS} graphics={KIEROWNICA_GRAPHICS} />
      </div>

      <section aria-labelledby="grafiki-kierownica" className="mt-10">
        <h2 id="grafiki-kierownica" className="text-2xl font-semibold">Układ kierowniczy na rysunkach technicznych</h2>
        <p className="mt-1 max-w-prose text-sm text-neutral-300">Cztery plansze blueprint: budowa układu, test dry park, sworznie i wahacze oraz geometria kół. To schematy poglądowe bez napisów — legenda pod każdą grafiką.</p>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {Object.values(KIEROWNICA_GRAPHICS).map(graphic => (
            <GuideGraphic key={graphic.id} graphic={graphic} />
          ))}
        </div>
      </section>

      <section aria-labelledby="wartosci-kierownica" className="mt-10">
        <h2 id="wartosci-kierownica" className="text-2xl font-semibold">Luzy graniczne, momenty i geometria ze źródeł</h2>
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
              {KIEROWNICA_VALUES.map(v => (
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
          Wartości z manuala GM 1999 tom 1 — dla innego rocznika potwierdź w manualu swojego auta. Zobacz też{' '}
          <Link href="/momenty-dokrecania" className="font-semibold text-amber-300 underline underline-offset-2">momenty dokręcania</Link>,{' '}
          <Link href="/diagnoza" className="font-semibold text-amber-300 underline underline-offset-2">diagnozę objawów</Link> i{' '}
          <Link href="/poradniki/zamiennosc" className="font-semibold text-amber-300 underline underline-offset-2">zamienność części</Link>.
        </p>
      </section>

      <section aria-labelledby="czesci-kierownica" className="mt-10">
        <h2 id="czesci-kierownica" className="text-2xl font-semibold">Części i narzędzia</h2>
        <p className="mt-1 max-w-prose text-sm text-neutral-300">Linki do Amazon.de (tag afiliacyjny tylko po ustawieniu go dla rynku DE) — gdy tag jest aktywny, nie płacisz więcej. Cen nie pokazujemy. Konkretny produkt (ASIN) tylko dla amortyzatora skrętu Rancho RS77401 z rejestru kanonicznego; pozostałe linki prowadzą do wyszukiwania po numerze/nazwie. Numery Mevotech/Moog/Rancho/Bilstein pochodzą z wątków forum — dopasowanie zawsze potwierdź po VIN, GVW, liczbie śrub koła i typie wahacza.</p>
        <div className="mt-4 rounded-2xl border border-amber-500/30 bg-gradient-to-br from-neutral-900 to-neutral-950 px-4 py-3">
          <ul className="space-y-2.5" data-testid="kierownica-parts-all">
            {KIEROWNICA_PARTS.map(part => (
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
          <ul className="mt-2 flex flex-wrap gap-2" data-testid="kierownica-tools-all">
            {KIEROWNICA_TOOLS.map(tool => (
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

      <section aria-labelledby="mapa-drzewka-kierownica" className="mt-10">
        <h2 id="mapa-drzewka-kierownica" className="text-2xl font-semibold">Mapa drzewka</h2>
        <p className="mt-1 max-w-prose text-sm text-neutral-300">{nodeCount} węzłów: objawy (luz, ściąganie, stukanie, zużycie opon, drgania), test dry park i kontrole pitmana/idlera, końcówek, sworzni, tulei, wałka, przekładni i łożysk, naprawy per element, geometria, remont całego przodu oraz budowa i dobór części.</p>
        <ul className="mt-4 grid gap-2 sm:grid-cols-2">
          {Object.values(KIEROWNICA_NODES).map(node => (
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
        <AccordionSection title="Częste pytania o luz kierownicy">
          <FAQ items={faqItems} />
        </AccordionSection>
        <AccordionSection title="Źródła przewodnika">
          <ul className="list-disc space-y-1.5 pl-5 text-sm text-neutral-300">
            <li>Manual serwisowy GM 1999 C/K Truck tom 1 (GMT/99-CK-1): momenty i inspekcja układu s. 2-68–2-70, wymiana drążków/idlera/relay rod/pitmana s. 2-70–2-82, opis układu s. 2-83, diagnostyka zawieszenia s. 3-3–3-18, geometria s. 3-19–3-30, momenty zawieszenia s. 3-31, pomiar sworzni s. 3-36–3-37, wymiana sworzni i wahaczy s. 3-44–3-62.</li>
            <li>Forum gmt400.com (streszczone własnymi słowami, bez kopiowania tekstu i zdjęć): <a href="https://www.gmt400.com/threads/help-figuring-out-steering-play.54337/" target="_blank" rel="noopener noreferrer" className="font-semibold text-amber-300 underline underline-offset-2">Help figuring out steering play</a>, <a href="https://www.gmt400.com/threads/steering-slack.38811/" target="_blank" rel="noopener noreferrer" className="font-semibold text-amber-300 underline underline-offset-2">Steering slack</a>, <a href="https://www.gmt400.com/threads/how-do-i-rebuild-the-front-end-order-of-operation.42886/" target="_blank" rel="noopener noreferrer" className="font-semibold text-amber-300 underline underline-offset-2">How do I rebuild the front end?</a></li>
            <li>Forum gmt400.com cd.: <a href="https://www.gmt400.com/threads/my-first-suspension-rebuild-have-questions.60748/" target="_blank" rel="noopener noreferrer" className="font-semibold text-amber-300 underline underline-offset-2">My first suspension rebuild</a> (warianty sworzni, tuleje poliuretanowe, kolejność prac), <a href="https://www.gmt400.com/threads/front-end-rebuild.65781/post-1411727" target="_blank" rel="noopener noreferrer" className="font-semibold text-amber-300 underline underline-offset-2">Front end rebuild</a> (numery Mevotech TTX, Moog K201426, dampery Rancho/Bilstein).</li>
            <li>Opinie forum oznaczone w treści jako opinie: jakość regenerowanych przekładni, swap wałka Jeep XJ i eliminatory rag joint, marki części. Modyfikacje układu kierowniczego wykonujesz na własną odpowiedzialność.</li>
            <li>Rozbieżność w manualu 1999: nakrętka wewnętrznej końcówki do relay rod — tabela s. 2-68 podaje 47 N·m, procedura s. 2-71 podaje 62 N·m. Oznaczone w tabeli wartości; zweryfikuj dla swojego rocznika.</li>
          </ul>
        </AccordionSection>
      </div>

      <JsonLd data={jsonLd} />
    </div>
  );
}
