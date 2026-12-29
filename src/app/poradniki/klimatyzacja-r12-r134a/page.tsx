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
  KLIMA_R12_GRAPHICS,
  KLIMA_R12_NODES,
  KLIMA_R12_PARTS,
  KLIMA_R12_START,
  KLIMA_R12_TOOLS,
  KLIMA_R12_VALUES,
} from '../../../lib/klimatyzacja-r12-guide';

export const dynamic = 'force-static';
export const revalidate = false;

import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Klimatyzacja GMT400 retrofit R12→R134a — olej, akumulator, orifice, masa czynnika',
  description: 'Konwersja klimatyzacji GMT400 z R12 na R134a: rozpoznanie po roczniku/portach, odzysk w serwisie, olej ester/PAG, oringi HNBR, próżnia, napełnienie 80–90%.',
  alternates: { canonical: 'https://www.gmt400.pl/poradniki/klimatyzacja-r12-r134a' },
  openGraph: {
    type: 'website', locale: 'pl_PL', siteName: 'GMT400',
    url: 'https://www.gmt400.pl/poradniki/klimatyzacja-r12-r134a',
    title: 'Klimatyzacja GMT400: retrofit R12→R134a krok po kroku',
    description: 'Nie same adaptery: odzysk, olej, akumulator, orifice, oringi HNBR, próżnia i napełnienie wagą. Klapy i dmuchawa w przewodniku HVAC.',
  },
}, { path: '/poradniki/klimatyzacja-r12-r134a', type: 'article' });

const faqItems = [
  { question: 'Czy mogę po prostu założyć adaptery i dobić R134a do układu R12?', answer: 'Nie. Mieszanie R12 z R134a grozi wysokimi ciśnieniami i awarią sprężarki, a olej mineralny nie krąży z R134a, więc sprężarka zostałaby bez smarowania. Porządny retrofit to odzysk R12 przez uprawniony serwis, wymiana akumulatora i rurki rozprężnej, oringi HNBR, olej ester albo PAG, porty na stałe, próżnia i napełnienie wagą.' },
  { question: 'Ile R134a wchodzi po konwersji z R12?', answer: 'Reguła warsztatowa to ok. 80–90% masy R12 z etykiety auta, zaczynając od dolnej granicy i korygując po teście wydajności z termometrem w nawiewie. To nie jest fabryczna specyfikacja GM dla Twojego auta — fabryczne masy 1999 (C60 0,91–1,02 kg, C69 1,81 kg) dotyczą układu fabrycznego R134a.' },
  { question: 'Olej ester czy PAG przy retrofitcie?', answer: 'Ester (POE) toleruje resztki oleju mineralnego i jest typowym wyborem retrofitowym. PAG wymaga czystego układu i zgodności z producentem sprężarki; forum podaje PAG 150 w konwersjach GMT400, ale część sprężarek zamiennych wymaga PAG 46 — rozstrzyga instrukcja konkretnej sprężarki. Typ i ilość oleju zapisz na etykiecie retrofit.' },
  { question: 'Które roczniki GMT400 mają fabrycznie R12, a które R134a?', answer: 'Zwykle 1988–1993 R12, 1994 to rok zmiany na R134a (stara deska, nowy czynnik), 1995 i nowsze R134a. Po 30 latach rozstrzygają etykieta pod maską i kształt portów serwisowych, a przy adapterach bez etykiety retrofit — identyfikator czynnika w serwisie.' },
  { question: 'Dlaczego po konwersji klima słabo chłodzi na postoju?', answer: 'Najczęściej przepływ powietrza przez skraplacz: słabe sprzęgło wentylatora, brud między skraplaczem a chłodnicą, zagięte lamele albo brak osłony wentylatora. R134a w starym skraplaczu jest na to wrażliwszy niż R12. Dopiero potem sprawdzaj masę czynnika wagą, rurkę rozprężną i sprężarkę.' },
  { question: 'Czy mogę sam odzyskać czynnik i napełnić układ w Polsce?', answer: 'Odzysk i napełnianie to praca dla osoby z odpowiednim zaświadczeniem szkolenia i sprzętem do odzysku — ogólnie według ustawy z 15 maja 2015 r. o substancjach zubożających warstwę ozonową i F-gazach. To informacja ogólna, nie porada prawna. Sam możesz rozpoznać etykiety i porty, zmierzyć temperaturę nawiewu i sprawdzić elektrykę sprzęgła.' },
];

export default function KlimatyzacjaR12GuidePage() {
  const nodeCount = Object.keys(KLIMA_R12_NODES).length;
  const jsonLd = {
    '@context': 'https://schema.org', '@type': 'HowTo', author: { '@type': 'Organization', '@id': 'https://www.gmt400.pl/#organization', name: 'Redakcja GMT400.pl', url: 'https://www.gmt400.pl/o-projekcie' }, publisher: { '@type': 'Organization', '@id': 'https://www.gmt400.pl/#organization', name: 'Redakcja GMT400.pl', url: 'https://www.gmt400.pl/o-projekcie' }, 
    name: 'Klimatyzacja GMT400 retrofit R12→R134a',
    description: metadata.description,
    url: 'https://www.gmt400.pl/poradniki/klimatyzacja-r12-r134a',
    step: [
      { '@type': 'HowToStep', name: 'Rozpoznanie układu', text: 'Rocznik, etykieta z masą R12, kształt portów, RPO C60/C69; przy wątpliwości identyfikator czynnika.' },
      { '@type': 'HowToStep', name: 'Odzysk przez uprawniony serwis', text: 'Odzysk R12 do butli, oględziny oleju i sitka rurki rozprężnej.' },
      { '@type': 'HowToStep', name: 'Części i olej', text: 'Akumulator, rurka rozprężna, oringi HNBR, olej ester albo PAG, porty R134a i etykieta retrofit.' },
      { '@type': 'HowToStep', name: 'Próżnia i napełnienie wagą', text: 'Próżnia z obserwacją szczelności, napełnienie ok. 80–90% masy R12, test wydajności z termometrem.' },
    ],
  };
  return (
    <div className="mx-auto min-h-screen max-w-5xl bg-transparent px-4 py-6 pb-28 text-white sm:px-5 sm:py-10">
      <Breadcrumbs items={[{ label: 'Poradniki', href: '/poradniki' }, { label: 'Klimatyzacja R12→R134a' }]} />
      <header className="premium-card mt-3 p-4 sm:p-6">
        <p className="text-xs font-semibold uppercase tracking-widest text-silver-400">Przewodnik krok po kroku · drzewko decyzyjne</p>
        <h1 className="mt-1 text-3xl font-bold sm:text-4xl">Klimatyzacja GMT400 — retrofit R12→R134a bez zgadywania</h1>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-neutral-300">Konwersja czynnika w autach fabrycznie na R12 (zwykle 1988–1993) i diagnostyka układu już po konwersji: rozpoznanie po etykiecie i portach, odzysk tylko przez uprawniony serwis, olej ester/PAG zamiast mineralnego, akumulator, rurka rozprężna, oringi HNBR, próżnia i napełnienie wagą. Klapy, dmuchawę i nagrzewnicę opisuje osobny przewodnik HVAC.</p>
        <div className="mt-3">
          <EntryBadges label="Zakres przewodnika klimatyzacji R12 R134a" badges={[
            { label: `Węzły drzewka: ${nodeCount}`, tone: 'accent' },
            { label: 'R12 1988–1993 · zmiana 1994', tone: 'accent' },
            { label: 'Masa R134a: 80–90% R12' },
            { label: 'Odzysk: tylko uprawniony serwis' },
          ]} />
        </div>
        <ul className="mt-4 flex flex-wrap gap-2 text-xs">
          {[
            ['/poradniki/hvac', 'Przewodnik: HVAC'],
            ['/poradniki/chlodzenie', 'Przewodnik: chłodzenie silnika'],
            ['/katalog-czesci', 'Katalog części'],
            ['/kody-obd', 'Kody OBD'],
            ['/diagnoza', 'Diagnoza objawów'],
            ['/poradniki/gdzie-kupic', 'Gdzie kupić części'],
            ['/poradniki/zamiennosc', 'Przewodnik: zamienność części'],
            ['/poradniki/elektryka-masy', 'Przewodnik: elektryka i masy'],
            ['/poradniki/zakup-w-polsce', 'Przewodnik: zakup w Polsce'],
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
        <GuideTree nodes={KLIMA_R12_NODES} startId={KLIMA_R12_START} parts={KLIMA_R12_PARTS} tools={KLIMA_R12_TOOLS} graphics={KLIMA_R12_GRAPHICS} />
      </div>

      <section aria-labelledby="grafiki-klima-r12" className="mt-10">
        <h2 id="grafiki-klima-r12" className="text-2xl font-semibold">Retrofit na rysunkach technicznych</h2>
        <p className="mt-1 max-w-prose text-sm text-neutral-300">Cztery plansze blueprint bez napisów na rysunku: obieg CCOT, porty i etykieta, olej z akumulatorem i rurką rozprężną oraz próżnia z napełnianiem wagą. Legenda w HTML pod każdą grafiką.</p>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {Object.values(KLIMA_R12_GRAPHICS).map(graphic => (<GuideGraphic key={graphic.id} graphic={graphic} />))}
        </div>
      </section>

      <section aria-labelledby="wartosci-klima-r12" className="mt-10">
        <h2 id="wartosci-klima-r12" className="text-2xl font-semibold">Wartości i procedury ze źródłami</h2>
        <div className="mt-4 overflow-x-auto rounded-2xl border border-white/10 bg-neutral-900">
          <table className="w-full min-w-[460px] text-left text-sm">
            <thead><tr className="border-b border-white/10 bg-white/5 text-xs uppercase tracking-wide text-neutral-400">
              <th scope="col" className="px-4 py-2.5">Parametr</th><th scope="col" className="px-4 py-2.5">Wartość</th><th scope="col" className="px-4 py-2.5">Źródło</th>
            </tr></thead>
            <tbody>
              {KLIMA_R12_VALUES.map(v => (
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

      <section aria-labelledby="czesci-klima-r12" className="mt-10">
        <h2 id="czesci-klima-r12" className="text-2xl font-semibold">Części i narzędzia — numery klikalne</h2>
        <p className="mt-1 max-w-prose text-sm text-neutral-300">Kliknij numer części, aby otworzyć wyszukiwanie na Amazonie. Linki do Amazon.de (tag afiliacyjny tylko po ustawieniu go dla rynku DE) — gdy tag jest aktywny, nie płacisz więcej. Konkretnych produktów (ASIN) i cen nie pokazujemy, bo nie zweryfikowaliśmy ich w tej sesji; numery GM pochodzą z katalogu 1992–1993, dobór potwierdź po roczniku, nadwoziu i RPO C60/C69.</p>
        <div className="mt-4 rounded-2xl border border-amber-500/30 bg-gradient-to-br from-neutral-900 to-neutral-950 px-4 py-3">
          <ul className="space-y-2.5" data-testid="klima-r12-parts-all">
            {KLIMA_R12_PARTS.map(part => (
              <li key={part.id} className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-neutral-300">
                <a href={partHref(part)} target="_blank" rel={amazonRel('de')} className="inline-flex min-h-11 items-center gap-1 rounded-lg border border-amber-500/40 bg-amber-600/10 px-3 py-1.5 text-xs font-semibold text-amber-300 transition hover:border-amber-400 hover:bg-amber-600/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400">{part.number} <span className="font-normal opacity-70">{amazonLinkLabel(part)}</span> <span aria-hidden="true" className="opacity-60">↗</span></a>
                <span>{part.name} — {part.fitment}{part.note ? <span className="block text-xs text-neutral-400">{part.note}</span> : null}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="mt-4">
          <h3 className="text-lg font-semibold">Narzędzia</h3>
          <ul className="mt-2 flex flex-wrap gap-2" data-testid="klima-r12-tools-all">
            {KLIMA_R12_TOOLS.map(tool => (
              <li key={tool.name}>
                <a href={toolHref(tool)} target="_blank" rel={amazonRel('de')} title={tool.note} className="inline-flex min-h-11 items-center gap-1 rounded-lg border border-amber-500/40 bg-amber-600/10 px-3 py-1.5 text-xs font-semibold text-amber-300 transition hover:border-amber-400 hover:bg-amber-600/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400">{tool.name} <span className="font-normal opacity-70">{amazonLinkLabel({ search: tool.search })}</span> <span aria-hidden="true" className="opacity-60">↗</span></a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="mapa-drzewka-klima-r12" className="mt-10">
        <h2 id="mapa-drzewka-klima-r12" className="text-2xl font-semibold">Mapa drzewka</h2>
        <p className="mt-1 max-w-prose text-sm text-neutral-300">{nodeCount} węzłów: rozpoznanie, plan retrofit, słabe chłodzenie, black death, wycieki, nieznana zawartość, tylna klima C69, prawo i odzysk, olej, części, płukanie, sprężarka, skraplacz, próżnia, napełnianie, elektryka sprzęgła oraz plany napraw.</p>
        <ul className="mt-4 grid gap-2 sm:grid-cols-2">
          {Object.values(KLIMA_R12_NODES).map(node => (
            <li key={node.id} className="rounded-xl border border-white/10 bg-neutral-900 px-4 py-3">
              <p className="m-0 text-sm font-semibold text-neutral-100"><span className="mr-2 font-mono text-xs text-amber-300">{node.id}</span>{node.title}</p>
              <p className="mt-1 text-xs leading-relaxed text-neutral-400">{node.short}</p>
            </li>
          ))}
        </ul>
      </section>

      <div className="mt-10">
        <AccordionSection title="Częste pytania o retrofit R12→R134a"><FAQ items={faqItems} /></AccordionSection>
        <AccordionSection title="Źródła przewodnika">
          <ul className="list-disc space-y-1.5 pl-5 text-sm text-neutral-300">
            <li>Manual serwisowy GM 1999 C/K Truck, tom 1, rozdział 1 HVAC: specyfikacje i pojemności s. 1-71, test wydajności s. 1-125, test szczelności s. 1-126–1-127, diagnostyka CCOT s. 1-127–1-129, odzysk/próżnia/napełnianie s. 1-144–1-146, opis układu i obsługa R134a s. 1-206–1-212. Opis własnymi słowami, bez kopiowania tabel.</li>
            <li>Katalog części GM Light Trucks 1992–1993, grupy 9.170–9.213: sprężarka, wyłącznik HP 2724335, porty serwisowe, skraplacz, akumulator 2724689/2724691/2724690, rurka rozprężna 3096068 i zawór TXV tyłu 52460954.</li>
            <li>Biuletyn GM 331226 ze stycznia 1994 o retrofitach R12→R134a (kopia wtórna, streszczona własnymi słowami): R134a jedynym aprobowanym zamiennikiem po pełnej procedurze, zakaz mieszania, resztkowe R12 poniżej 2% wg SAE J1661, wkłady osuszacza do 1992 i od 1993, brak aprobaty GM dla płukania układu.</li>
            <li>Forum gmt400.com (opinie właścicieli, streszczone własnymi słowami): <a href="https://www.gmt400.com/threads/best-approach-for-fixing-inop-r12-a-c-system.68041/post-1422178" target="_blank" rel="noopener noreferrer" className="font-semibold text-amber-300 underline underline-offset-2">martwy układ R12 w 1993, wyłącznik HP i płukanie</a>, <a href="https://www.gmt400.com/threads/r134a-conversion-questions.46110/" target="_blank" rel="noopener noreferrer" className="font-semibold text-amber-300 underline underline-offset-2">konwersja 1992, części z 1994 i olej ester/PAG</a>, <a href="https://www.gmt400.com/threads/a-c-compressor-leak.62627/" target="_blank" rel="noopener noreferrer" className="font-semibold text-amber-300 underline underline-offset-2">R4 do 1995, HT6 od 1996 i zmiana czynnika w 1994</a>.</li>
            <li>Prawo ogólnie, nie porada prawna: ustawa z 15 maja 2015 r. o substancjach zubożających warstwę ozonową oraz o niektórych fluorowanych gazach cieplarnianych (m.in. art. 10 i 37) oraz materiały UDT o zaświadczeniu szkolenia do odzysku z klimatyzacji niektórych pojazdów silnikowych.</li>
            <li>Grafiki to własne schematy blueprint SVG bez napisów na rysunku; legenda jest w HTML.</li>
          </ul>
        </AccordionSection>
      </div>
      <JsonLd data={jsonLd} />
    </div>
  );
}
