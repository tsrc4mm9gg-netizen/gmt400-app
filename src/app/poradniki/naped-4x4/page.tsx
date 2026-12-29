import type { Metadata } from 'next';
import Link from 'next/link';
import AccordionSection from '../../ui/AccordionSection';
import Breadcrumbs from '../../ui/Breadcrumbs';
import EntryBadges from '../../ui/EntryBadges';
import FAQ from '../../ui/FAQ';
import GuideGraphic from '../../ui/GuideGraphic';
import GuideTree from '../../ui/GuideTree';
import JsonLd from '../../ui/JsonLd';
import { WorkshopNotice } from '../../../components/ui/workshop-notice';
import { amazonLinkLabel, amazonRel } from '../../../lib/affiliate';
import { partHref, toolHref } from '../../../lib/guide-tree';
import {
  NAPED_GRAPHICS,
  NAPED_NODES,
  NAPED_PARTS,
  NAPED_START,
  NAPED_TOOLS,
  NAPED_VALUES,
} from '../../../lib/naped-guide';

export const dynamic = 'force-static';
export const revalidate = false;

import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Napęd 4x4 NVG 246 GMT400 — brak napędu, enkoder, AutoTrak II',
  description: 'Napęd 4x4 NVG 246 (NP8) GMT400: brak napędu na przód, SERVICE 4WD, AUTO bez korekcji poślizgu, kody C0300–C0387, silnik i enkoder, płyn AutoTrak II 12378396.',
  alternates: { canonical: 'https://www.gmt400.pl/poradniki/naped-4x4' },
  openGraph: {
    type: 'website',
    locale: 'pl_PL',
    siteName: 'GMT400',
    url: 'https://www.gmt400.pl/poradniki/naped-4x4',
    title: 'Napęd 4x4 NVG 246 GMT400 — przewodnik krok po kroku',
    description: 'Od objawu do rozwiązania: test systemowy ATC, kody C03xx, enkoder P/A/B/C, siłownik mostu, płyn 12378396.',
  },
}, { path: '/poradniki/naped-4x4', type: 'article' });

const faqItems = [
  {
    question: 'Jaki płyn do skrzynki NVG 246?',
    answer: 'Tylko Automatic Transfer Case Fluid GM 12378396 (AutoTrak II), ok. 2,3 l do dolnej krawędzi korka wlewowego. Dexron III jest do skrzynek 241 i 243, nie do 246 (tom 1, s. 4-213, 4-234, 4-270).',
  },
  {
    question: 'Dlaczego świeci SERVICE 4WD?',
    answer: 'Bieżący kod w TCCM zapala kontrolkę; przy zapłonie RUN ma świecić ok. 2 s i zgasnąć. Odczytaj kody skanerem, napraw, skasuj i zweryfikuj jazdą z próbą AWD (tom 1, s. 4-291–4-293).',
  },
  {
    question: 'AUTO nie zapina przodu na śliskim — co sprawdzić?',
    answer: 'Czy przedni most zgłasza Locked w AUTO, prędkości wałów w 4WD, kody C0374/C0376 i czujników wałów C0300/C0305 oraz poziom i rodzaj płynu. Tabela manuala rozdziela most, mechanikę i TCCM (tom 1, s. 4-342).',
  },
  {
    question: 'Czym różni się NVG 246 od 243 i 241?',
    answer: '241 (NP2) ma dźwignię ręczną, 243 (NP1) przyciski bez AUTO, a 246 (NP8) przyciski z AUTO 4WD i sprzęgło dociskane silnikiem. Płyny: 241/243 Dexron III, 246 tylko 12378396 (tom 1, s. 4-213, 4-234, 4-270).',
  },
];

export default function NapedGuidePage() {
  const nodeCount = Object.keys(NAPED_NODES).length;
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'HowTo', author: { '@type': 'Organization', '@id': 'https://www.gmt400.pl/#organization', name: 'Redakcja GMT400.pl', url: 'https://www.gmt400.pl/o-projekcie' }, publisher: { '@type': 'Organization', '@id': 'https://www.gmt400.pl/#organization', name: 'Redakcja GMT400.pl', url: 'https://www.gmt400.pl/o-projekcie' }, 
    name: 'Diagnostyka napędu 4x4 NVG 246 GMT400',
    description: metadata.description,
    url: 'https://www.gmt400.pl/poradniki/naped-4x4',
    step: [
      { '@type': 'HowToStep', name: 'Wybierz objaw', text: 'Brak napędu na przód, brak przełączania, SERVICE 4WD, AUTO bez korekcji poślizgu, hałas/wyciek albo brak 4LO.' },
      { '@type': 'HowToStep', name: 'Wykonaj testy z manuala', text: 'Identyfikacja NP8, test systemowy ATC, kody C03xx, enkoder P/A/B/C, czujniki wałów, siłownik mostu, płyn i dane poślizgu.' },
      { '@type': 'HowToStep', name: 'Napraw wskazane źródło', text: 'Silnik/enkoder, płyn, siłownik, czujnik wału, przełącznik, TCCM, uszczelniacze albo mechanika; potem weryfikacja jazdą próbną.' },
    ],
  };

  return (
    <div className="mx-auto min-h-screen max-w-5xl bg-transparent px-4 py-6 pb-28 text-white sm:px-5 sm:py-10">
      <Breadcrumbs items={[{ label: 'Przewodniki', href: '/poradniki' }, { label: 'Napęd 4x4 NVG 246' }]} />

      <header className="premium-card mt-3 p-4 sm:p-6">
        <p className="text-xs font-semibold uppercase tracking-widest text-silver-400">Przewodnik krok po kroku · drzewko decyzyjne</p>
        <h1 className="mt-1 text-3xl font-bold sm:text-4xl">Napęd 4x4 NVG 246 — od objawu do rozwiązania</h1>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-neutral-300">Brak napędu na przód, przyciski migają, świeci SERVICE 4WD albo AUTO nie reaguje na poślizg? Wybierz kafelek objawu i idź procedurą manuala GM — identyfikacją skrzynki, testem systemowym, kodami C03xx i danymi skanera — do rozwiązania. Zakres główny: NVG 246 NP8 z trybem AUTO; różnice względem ręcznej 241 i elektrycznej 243 mają osobny węzeł.</p>
        <div className="mt-3">
          <EntryBadges
            label="Zakres przewodnika Napęd 4x4 NVG 246"
            badges={[
              { label: `Węzły drzewka: ${nodeCount}`, tone: 'accent' },
              { label: 'NVG 246 · RPO NP8 · AUTO 4WD', tone: 'accent' },
              { label: 'Płyn 12378396 · 2,3 l' },
              { label: 'Źródła: manual GM 1999 tom 1' },
            ]}
          />
        </div>
        <ul className="mt-4 flex flex-wrap gap-2 text-xs">
          {[
            ['/poradniki/naped-4x4-np241-np243', 'Przewodnik: NP241/NP243 przed 246'],
            ['/poradniki/hamulce-abs', 'Przewodnik: hamulce i ABS'],
            ['/poradniki/zamiennosc', 'Przewodnik: zamienność części'],
            ['/poradniki/gdzie-kupic', 'Przewodnik: gdzie kupić części'],
            ['/poradniki/felgi-opony', 'Przewodnik: felgi i opony'],
            ['/poradniki/skrzynia-4l60e', 'Przewodnik: skrzynia 4L60-E'],
            ['/skrzynie/4l60-e', 'Karta skrzyni 4L60-E'],
            ['/skrzynie/4l80-e', 'Karta skrzyni 4L80-E'],
            ['/poradniki/rozruch-ladowanie', 'Przewodnik: rozruch i ładowanie'],
            ['/diagnoza', 'Diagnoza objawów'],
            ['/kody-obd', 'Kody OBD i C03xx'],
            ['/narzedzia/rpo', 'Dekoder RPO (NP8/NP1/NP2)'],
            ['/diy/wymiana-czujnika-vss', 'DIY: wymiana czujnika VSS'],
            ['/momenty-dokrecania', 'Momenty dokręcania'],
            ['/pojemnosci', 'Pojemności i płyny'],
            ['/schematy', 'Schematy i bezpieczniki'],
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
        <GuideTree nodes={NAPED_NODES} startId={NAPED_START} parts={NAPED_PARTS} tools={NAPED_TOOLS} graphics={NAPED_GRAPHICS} />
      </div>


      <section aria-labelledby="np246-wystepowanie" className="mt-10" data-testid="np246-uzupelnienie">
        <h2 id="np246-wystepowanie" className="text-2xl font-semibold">NP246 (AutoTrac) — występowanie, płyn i obudowa</h2>
        <div className="mt-4 space-y-4 rounded-xl border border-white/10 bg-[#0c1b30] p-4 text-sm leading-relaxed text-neutral-300 sm:p-5">
          <p><strong className="text-neutral-100">Gdzie występował.</strong> NVG 246 oznaczony kodem RPO <span className="tech-num">NP8</span> z trybem AUTO występuje w GMT400 od 1998 roku (materiały serwisu; manual GM 1999 tom 1, rozdział Transfer Case – NVG 246-NP8, s. 4-270–4-366). Przycisk AUTO na desce odróżnia go od NP243 (przyciski bez AUTO) i NP241 (dźwignia). Dokładnej listy nadwozi manual nie podaje — rozstrzyga kod NP8 na naklejce SPID i tabliczka reduktora.</p>
          <p><strong className="text-neutral-100">Tryby.</strong> 2HI, Auto 4WD, 4HI i 4LO; w AUTO moduł TCCM dozuje docisk sprzęgła wielopłytkowego na podstawie różnicy prędkości wałów przedniego i tylnego (s. 4-326–4-327, 4-365).</p>
          <p><strong className="text-neutral-100">Płyn — tylko Automatic Transfer Case Fluid GM <span className="tech-num">12378396</span>, ok. 2,3 l.</strong> Manual rozróżnia wprost: skrzynki ręczne Dexron III, automatyczna NVG 246 wyłącznie płyn 12378396 (tom 1, s. 0-44, 4-270). Dexron III nie jest zamiennikiem — sprzęgło AUTO pracuje na charakterystyce tarcia tego płynu; mechanizmu chemicznego manual nie opisuje, więc nie zgadujemy zamienników. Korki tylko aluminiowe i bez udaru: stalowy korek niszczy magnezową obudowę korozją (s. 4-354).</p>
          <p><strong className="text-neutral-100">Obudowa magnezowa.</strong> Manual GM 1999 ostrzega przed stalowymi korkami w magnezowej obudowie (korozja, s. 4-354). Warsztatowy temat przetarcia obudowy przez pompę oleju (pump rub) opisuje osobny blok praktyki warsztatowej na dole tego przewodnika.</p>
          <p><strong className="text-neutral-100">TCCM.</strong> Moduł pod deską rozdzielczą, mocowany dwiema śrubami do wspornika na wzmocnieniu deski, moment 8 N·m; kalibracja jest powiązana z VIN — przełożenie mostu, skrzynia, opony i silnik (s. 4-363, 4-365).</p>
          <p>Porównanie reduktorów: <Link href="/poradniki/naped-4x4-np241-np243" className="font-semibold text-amber-300 underline underline-offset-2">NP241/NP243 przed 246</Link>; generacje sterowania 4WD: <Link href="/poradniki/generacje-elektryki" className="font-semibold text-amber-300 underline underline-offset-2">generacje elektryki 1988–2000</Link>.</p>
        </div>
      </section>

      <section aria-labelledby="grafiki-naped-4x4" className="mt-10">
        <h2 id="grafiki-naped-4x4" className="text-2xl font-semibold">Napęd 4x4 na rysunkach technicznych</h2>
        <p className="mt-1 max-w-prose text-sm text-neutral-300">Pięć plansz blueprint: układ napędu z przednim mostem i TCCM, przekrój skrzynki ze sprzęgłem i łańcuchem, silnik z enkoderem P/A/B/C, zasada AUTO i poślizgu wałów oraz porównanie 241/243/246. To schematy poglądowe, nie zdjęcia — legenda pod każdą grafiką.</p>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {Object.values(NAPED_GRAPHICS).map(graphic => (
            <GuideGraphic key={graphic.id} graphic={graphic} />
          ))}
        </div>
      </section>

      <section aria-labelledby="wartosci-naped-4x4" className="mt-10">
        <h2 id="wartosci-naped-4x4" className="text-2xl font-semibold">Wartości zweryfikowane w manualu GM 1999</h2>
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
              {NAPED_VALUES.map(v => (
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

      <section aria-labelledby="czesci-naped-4x4" className="mt-10">
        <h2 id="czesci-naped-4x4" className="text-2xl font-semibold">Części i narzędzia — numery klikalne</h2>
        <p className="mt-1 max-w-prose text-sm text-neutral-300">Kliknij numer części, aby otworzyć wyszukiwanie na Amazonie. Linki do Amazon.de (tag afiliacyjny tylko po ustawieniu go dla rynku DE) — gdy tag jest aktywny, nie płacisz więcej. Cen i konkretnych produktów (ASIN) nie pokazujemy, bo nie udało się ich zweryfikować w tej sesji; numery płynów pochodzą z manuala, pozostałe części dobieraj po RPO NP8 i VIN.</p>
        <div className="mt-4 rounded-2xl border border-amber-500/30 bg-gradient-to-br from-neutral-900 to-neutral-950 px-4 py-3">
          <ul className="space-y-2.5" data-testid="naped-4x4-parts-all">
            {NAPED_PARTS.map(part => (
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
          <ul className="mt-2 flex flex-wrap gap-2" data-testid="naped-4x4-tools-all">
            {NAPED_TOOLS.map(tool => (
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

      <section aria-labelledby="mapa-drzewka-naped-4x4" className="mt-10">
        <h2 id="mapa-drzewka-naped-4x4" className="text-2xl font-semibold">Mapa drzewka</h2>
        <p className="mt-1 max-w-prose text-sm text-neutral-300">{nodeCount} węzłów: wejście od objawu, gałęzie braku napędu, przełączania, kontrolki SERVICE, AUTO i poślizgu, hałasu/wycieku oraz 4LO, testy identyfikacji, systemowy, mapy kodów, enkodera, czujników wałów, siłownika mostu, przełącznika, płynu, poślizgu, mechaniki, zasilania i różnic 241/243/246 oraz liście rozwiązań od silnika enkodera po weryfikację.</p>
        <ul className="mt-4 grid gap-2 sm:grid-cols-2">
          {Object.values(NAPED_NODES).map(node => (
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


      <section aria-labelledby="np246-pump-rub" className="mt-10" data-testid="np246-pump-rub">
        <h2 id="np246-pump-rub" className="text-2xl font-semibold">NP246: przetarcie obudowy przez pompę oleju (pump rub)</h2>
        <WorkshopNotice className="mt-4">
          <p className="m-0">W manualu GM 1999 nie ma opisu pump rub — jedyna uwaga o magnezowej obudowie dotyczy korozji od stalowych korków. Poniższy mechanizm znamy z praktyki warsztatowej przy reduktorach tej rodziny; dla GMT400 1998–2000 oznaczamy go jako doświadczenie eksploatacyjne, nie procedurę producenta.</p>
        </WorkshopNotice>
        <div className="mt-4 space-y-4 rounded-lg border border-white/10 bg-[#0c1b30] p-4 text-sm leading-relaxed text-neutral-300 sm:p-5">
          <p><strong className="text-neutral-100">Mechanizm.</strong> Pompa oleju reduktora jest ustalana wypustami w magnezowej tylnej połowie obudowy. Z czasem wypusty zużywają się i pompa zaczyna pracować w gnieździe, przecierając ściankę obudowy aż do mikropęknięć i wycieku. To zużycie mechaniczne, nie wada płynu — ale jazda na niskim poziomie płynu przyspiesza każdy problem reduktora.</p>
          <p><strong className="text-neutral-100">Objawy.</strong> Pocenie się albo wyciek niebieskiego płynu AutoTrak II z górnej części tylnej obudowy, ubytek płynu bez śladu na uszczelniaczach wałów i korkach oraz mokry nalot, który wraca po umyciu obudowy. Ubytek płynu bez widocznego wycieku traktuj jako powód do oględzin tylnej połówki, nie do dolewania w nieskończoność.</p>
          <p><strong className="text-neutral-100">Profilaktyka.</strong> Przy każdym serwisie kontroluj poziom płynu i tylną obudowę. Gdy reduktor jest rozbierany z innego powodu, obejrzyj wypusty ustalające pompę i gniazdo w obudowie pod kątem wyrobienia; warsztaty stosują wzmocnienia ustalenia pompy przy remoncie. Numerów części zamiennych tu nie podajemy — dobór wymaga weryfikacji po numerze reduktora i roczniku, a obudowa przetarta na wylot zwykle kwalifikuje się do wymiany albo regeneracji u specjalisty.</p>
        </div>
      </section>

      <div className="mt-10">
        <AccordionSection title="Częste pytania o napęd 4x4 NVG 246">
          <FAQ items={faqItems} />
        </AccordionSection>
        <AccordionSection title="Źródła przewodnika">
          <ul className="list-disc space-y-1.5 pl-5 text-sm text-neutral-300">
            <li>Manual serwisowy GM 1999 C/K Truck, tom 1 (GMT/99-CK-1), rozdział Driveline/Axle — NVG 241 s. 4-213, NVG 243 s. 4-234, lampki i złącze 243 s. 4-255, NVG 246: specyfikacje i płyn s. 4-270, dane skanera s. 4-271–4-272, komponenty i masy s. 4-278–4-283, złącza silnika s. 4-289, złącza i usterki przerywane s. 4-290, test systemowy i kody s. 4-291–4-293, C0374/C0376 s. 4-326–4-327, przedni most s. 4-334–4-339, przełącznik i lampki s. 4-340–4-348, brak korekcji poślizgu s. 4-342, kontrolka SERVICE s. 4-349–4-352, mechanika s. 4-353, wymiana płynu s. 4-354, silnik/enkoder s. 4-361–4-362, przełącznik s. 4-362, opis działania s. 4-365.</li>
            <li>Rozbieżności manuala oznaczone w treści: korki skrzynki 20 N·m w tabeli s. 4-270 i 47 N·m w procedurze s. 4-354; śruby silnika/enkodera 37 N·m w tabeli i 25 N·m w procedurze s. 4-361.</li>
            <li>Części dobierane po RPO NP8 i numerach płynów z manuala (12378396 dla 246, 12346143 dla 241/243); konkretne numery katalogowe zamienników do zweryfikowania po VIN — bez wymyślonych numerów.</li>
            <li>Uwagi eksploatacyjne (4HI na suchym asfalcie, holowanie w neutral, różne obwody opon przy C0376) oznaczone jako zasady do potwierdzenia w instrukcji obsługi i pomiarem.</li>
          </ul>
        </AccordionSection>
      </div>

      <JsonLd data={jsonLd} />
    </div>
  );
}
