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
  TIPS_GRAPHICS,
  TIPS_NODES,
  TIPS_PARTS,
  TIPS_START,
  TIPS_TOOLS,
  TIPS_VALUES,
} from '../../../lib/tips-tricks-guide';

export const dynamic = 'force-static';
export const revalidate = false;

import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Tips & tricks GMT400 — ukryte funkcje, tanie naprawy, co wozić, zima w Polsce',
  description: 'Triki właściciela GMT400: ukryte funkcje kabiny (DOME OVERRIDE, kompas, pilot), tanie naprawy (masy, klemy side-post, kopułka), zestaw, zima, sól.',
  alternates: { canonical: 'https://www.gmt400.pl/poradniki/tips-tricks' },
  openGraph: {
    type: 'website',
    locale: 'pl_PL',
    siteName: 'GMT400',
    url: 'https://www.gmt400.pl/poradniki/tips-tricks',
    title: 'Tips & tricks GMT400 — przewodnik krok po kroku',
    description: 'Od brudnej klemy do zestawu awaryjnego: triki właściciela bez mitów i bez obchodzenia PassLock.',
  },
}, { path: '/poradniki/tips-tricks', type: 'article' });

const faqItems = [
  {
    question: 'Co wozić w GMT400, żeby nie wracać lawetą?',
    answer: 'Moduł ICM z pastą termoprzewodzącą, kopułkę z rotorem, pasek osprzętu, przekaźnik pompy paliwa, bezpieczniki, klucz 5,5 mm, próbnik 12 V, latarkę oraz booster albo przewody rozruchowe. Do tego gaśnica i trójkąt (obowiązkowe w Polsce) oraz zapas z powietrzem i sprawną windą.',
  },
  {
    question: 'Miga SECURITY i silnik gaśnie. Co robić?',
    answer: 'To PassLock odcinający paliwo. Relearn (3 cykle po 10 minut) ma sens po wymianie czujnika, modułu albo sterownika. Gdy nic nie wymieniałeś, najpierw sprawdź akumulator, masy, bezpieczniki i wiązkę przy kolumnie. Obchodzenia zabezpieczenia świadomie nie opisujemy.',
  },
  {
    question: 'Pilot przestał działać po wymianie baterii. Da się to naprawić samemu?',
    answer: 'Tak, to synchronizacja: stań blisko auta i przytrzymaj jednocześnie LOCK i UNLOCK co najmniej 5 sekund, aż zamki „przeskoczą”. Przypisanie nowego pilota albo kasowanie zgubionego to już procedura serwisowa.',
  },
  {
    question: 'Czy grzałkę płynu z USA mogę podłączyć do gniazda w Polsce?',
    answer: 'Nie bezpośrednio. Fabryczna grzałka zakłada gniazdo 110 V, a w Polsce jest 230 V. Zleć elektrykowi sprawdzenie instalacji i ewentualną przeróbkę albo wymianę grzałki na 230 V.',
  },
];

export default function TipsTricksGuidePage() {
  const nodeCount = Object.keys(TIPS_NODES).length;
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'HowTo', author: { '@type': 'Organization', '@id': 'https://www.gmt400.pl/#organization', name: 'Redakcja GMT400.pl', url: 'https://www.gmt400.pl/o-projekcie' }, publisher: { '@type': 'Organization', '@id': 'https://www.gmt400.pl/#organization', name: 'Redakcja GMT400.pl', url: 'https://www.gmt400.pl/o-projekcie' }, 
    name: 'Tips & tricks GMT400',
    description: metadata.description,
    url: 'https://www.gmt400.pl/poradniki/tips-tricks',
    step: [
      { '@type': 'HowToStep', name: 'Tanie naprawy najpierw', text: 'Klemy i masy, bezpieczniki ECM-B, kopułka i moduł ICM, filtr paliwa — przed wymianą drogich części.' },
      { '@type': 'HowToStep', name: 'Zestaw do wożenia', text: 'ICM z pastą, kopułka z rotorem, pasek, przekaźnik, klucz 5,5 mm, booster, gaśnica i trójkąt.' },
      { '@type': 'HowToStep', name: 'PassLock relearn', text: 'Trzy cykle po 10 minut z zapłonem w RUN i 10 sekund OFF między cyklami, tylko po wymianie elementów systemu.' },
    ],
  };

  return (
    <div className="mx-auto min-h-screen max-w-5xl bg-transparent px-4 py-6 pb-28 text-white sm:px-5 sm:py-10">
      <Breadcrumbs items={[{ label: 'Przewodniki', href: '/poradniki' }, { label: 'Tips & tricks' }]} />

      <header className="premium-card mt-3 p-4 sm:p-6">
        <p className="text-xs font-semibold uppercase tracking-widest text-silver-400">Przewodnik krok po kroku · drzewko decyzyjne</p>
        <h1 className="mt-1 text-3xl font-bold sm:text-4xl">Tips &amp; tricks GMT400 — triki właściciela bez mitów</h1>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-neutral-300">Ukryte funkcje kabiny, tanie naprawy najpierw, zestaw do wożenia, zima i sól w Polsce, zamienniki bez wtopy oraz PassLock wyłącznie jako relearn i diagnostyka. Wybierz kafelek i idź od drobiazgu do rozwiązania — szczegółowe procedury są w Poradach właściciela i przewodnikach tematycznych, do których odsyłamy.</p>
        <div className="mt-3">
          <EntryBadges
            label="Zakres przewodnika Tips & tricks"
            badges={[
              { label: `Węzły drzewka: ${nodeCount}`, tone: 'accent' },
              { label: '1988–2000', tone: 'accent' },
              { label: 'PassLock: relearn, bez obchodzenia' },
              { label: 'Zima i przepisy PL' },
            ]}
          />
        </div>
        <ul className="mt-4 flex flex-wrap gap-2 text-xs">
          {[
            ['/porady-wlasciciela', 'Porady właściciela'],
            ['/poradniki/zaplon', 'Przewodnik: zapłon'],
            ['/poradniki/rozruch-ladowanie', 'Przewodnik: rozruch'],
            ['/poradniki/paliwo-csfi', 'Przewodnik: paliwo CSFI'],
            ['/poradniki/zamiennosc', 'Przewodnik: zamienność'],
            ['/poradniki/gdzie-kupic', 'Gdzie kupić części'],
            ['/poradniki/korozja-progow', 'Przewodnik: korozja progów'],
            ['/poradniki/felgi-opony', 'Przewodnik: felgi i opony'],
            ['/schematy', 'Bezpieczniki'],
            ['/kody-obd', 'Kody błędów'],
            ['/diagnoza', 'Diagnoza objawów'],
            ['/narzedzia/rpo', 'Dekoder RPO'],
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
        <GuideTree nodes={TIPS_NODES} startId={TIPS_START} parts={TIPS_PARTS} tools={TIPS_TOOLS} graphics={TIPS_GRAPHICS} />
      </div>

      <section aria-labelledby="grafiki-tips-tricks" className="mt-10">
        <h2 id="grafiki-tips-tricks" className="text-2xl font-semibold">Tips &amp; tricks na rysunkach technicznych</h2>
        <p className="mt-1 max-w-prose text-sm text-neutral-300">Cztery plansze blueprint bez napisów na rysunku: zestaw awaryjny, masy i klemy side-post, ukryte funkcje kabiny oraz zima w Polsce. Legenda w HTML pod każdą grafiką.</p>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {Object.values(TIPS_GRAPHICS).map(graphic => (
            <GuideGraphic key={graphic.id} graphic={graphic} />
          ))}
        </div>
      </section>

      <section aria-labelledby="wartosci-tips-tricks" className="mt-10">
        <h2 id="wartosci-tips-tricks" className="text-2xl font-semibold">Wartości i procedury ze źródłami</h2>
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
              {TIPS_VALUES.map(v => (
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

      <section aria-labelledby="czesci-tips-tricks" className="mt-10">
        <h2 id="czesci-tips-tricks" className="text-2xl font-semibold">Części i narzędzia — numery klikalne</h2>
        <p className="mt-1 max-w-prose text-sm text-neutral-300">Kliknij numer części, aby otworzyć wyszukiwanie na Amazonie. Linki do Amazon.de (tag afiliacyjny tylko po ustawieniu go dla rynku DE) — gdy tag jest aktywny, nie płacisz więcej. Konkretnych produktów (ASIN) i cen nie pokazujemy, bo nie zweryfikowaliśmy ich w tej sesji; dobór potwierdź po VIN/RPO, roczniku i silniku.</p>
        <div className="mt-4 rounded-2xl border border-amber-500/30 bg-gradient-to-br from-neutral-900 to-neutral-950 px-4 py-3">
          <ul className="space-y-2.5" data-testid="tips-tricks-parts-all">
            {TIPS_PARTS.map(part => (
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
          <ul className="mt-2 flex flex-wrap gap-2" data-testid="tips-tricks-tools-all">
            {TIPS_TOOLS.map(tool => (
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

      <section aria-labelledby="mapa-drzewka-tips-tricks" className="mt-10">
        <h2 id="mapa-drzewka-tips-tricks" className="text-2xl font-semibold">Mapa drzewka</h2>
        <p className="mt-1 max-w-prose text-sm text-neutral-300">{nodeCount} węzłów: ukryte funkcje, tanie naprawy, zestaw do wożenia, zima w Polsce, PassLock relearn i diagnostyka, zamienniki, mity oraz plany rozwiązań.</p>
        <ul className="mt-4 grid gap-2 sm:grid-cols-2">
          {Object.values(TIPS_NODES).map(node => (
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
        <AccordionSection title="Częste pytania o tips & tricks GMT400">
          <FAQ items={faqItems} />
        </AccordionSection>
        <AccordionSection title="Źródła przewodnika">
          <ul className="list-disc space-y-1.5 pl-5 text-sm text-neutral-300">
            <li>Instrukcje GM (Owner’s Manual) przywołane ze stroną: pilot 1997 s. 2-9, 1998 s. 2-7 i 2-9, 1999 s. 2-8; PassLock 1998 s. 2-10 i 2-73, 1999 s. 2-11; grzałka 1995 s. 2-18, 1998 s. 2-14; skrzynka bezpieczników 1996 s. 6-71–6-72, 1998 s. 6-74–6-75, 1999 s. 6-64; zima 1998 s. 4-36–4-37 — te same dokumenty, na których stoją Porady właściciela na tej stronie.</li>
            <li>Owner’s Manual Chevrolet Tahoe/Suburban 1999 s. 2-42–2-45 (DOME OVERRIDE, oświetlenie wnętrza) i GMC Suburban 1999 s. 2-49–2-50 (kompas i kalibracja CAL), otwarte w sesji budowy.</li>
            <li>Manual serwisowy GM 1999 C/K Truck tom 1, s. 0-46: świece L31 ACDelco 41-932, przerwa 1,52 mm.</li>
            <li>Forum gmt400.com (opinie właścicieli, streszczone własnymi słowami): <a href="https://www.gmt400.com/threads/roadside-repair-kit.51287/" target="_blank" rel="noopener noreferrer" className="font-semibold text-amber-300 underline underline-offset-2">zestaw awaryjny i klucz 5,5 mm</a>, <a href="https://www.gmt400.com/threads/ground-strap-location.57606/page-2" target="_blank" rel="noopener noreferrer" className="font-semibold text-amber-300 underline underline-offset-2">masy i klemy side-post</a>, <a href="https://www.gmt400.com/threads/start-then-stall.51891/" target="_blank" rel="noopener noreferrer" className="font-semibold text-amber-300 underline underline-offset-2">PassLock auto learn</a>.</li>
            <li>Przepisy PL opisane ogólnie: rozporządzenie w sprawie warunków technicznych pojazdów § 11 ust. 1 pkt 13–14 (gaśnica i trójkąt) — informacja ogólna, nie porada prawna.</li>
            <li>Grafiki to własne schematy blueprint SVG bez napisów na rysunku; legenda jest w HTML.</li>
          </ul>
        </AccordionSection>
      </div>

      <JsonLd data={jsonLd} />
    </div>
  );
}
