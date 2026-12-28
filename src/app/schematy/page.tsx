import Link from 'next/link';
import { PowertrainCardLinks } from '../ui/PowertrainSections';
import { SCHEMATICS } from '@/lib/schematics';
import SchematicViewer from './SchematicViewer';
import { PR17_DIAGRAMS } from './Pr17Diagrams';
import { PR18_DIAGRAMS } from './Pr18Diagrams';
import SchematicPhotos from './SchematicPhotos';
import FuseTable from './FuseTable';
import ElectricalTables from './ElectricalTables';
import Breadcrumbs from '../ui/Breadcrumbs';
import FAQ from '../ui/FAQ';
import PartLink from '../ui/PartLink';
import AffiliateBox from '../ui/AffiliateBox';
import EntryBadges from '../ui/EntryBadges';

import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'Schematy',
  description: 'Schematy GMT400: ALDL, OBD-II, mapa mas, pinouty VCM, podciśnienia, pompa paliwa, Passlock, bezpieczniki i przekaźniki 1996/1999, kolejność zapłonu, pasek wielorowkowy, chłodzenie i ABS.',
  alternates: { canonical: 'https://www.gmt400.pl/schematy' },
}, { path: '/schematy', type: 'website' });

const titleOf = (id: string) => SCHEMATICS.find(item => item.id === id)?.title ?? id;

const TIPS = [
  { title: 'Przed pracą', tip: 'Sprawdź, czy schemat pasuje do Twojego rocznika. GMT400 ma wiele wariantów — zawsze weryfikuj w swoim aucie.' },
  { title: 'Podczas pracy', tip: 'Odłącz akumulator przed pracami elektrycznymi. Oznacz przewody przed odłączeniem. Nie polegaj tylko na kolorach — sprawdzaj numery.' },
  { title: 'Po pracy', tip: 'Sprawdź wszystkie połączenia. Przetestuj układ przed złożeniem. Sprawdź bezpieczniki.' },
];

const faqItems = [
  {
    question: 'Gdzie znajdę schemat bezpieczników GMT400?',
    answer: 'Schemat bezpieczników jest na tej stronie (sekcja „Bezpieczniki”). Lokalizacja skrzynek: pod maską (silnik) i pod deską rozdzielczą (kabina). Numery bezpieczników mogą się różnić między rocznikami — sprawdź w swoim aucie.',
  },
  {
    question: 'Jak odczytać kody OBD w starszych GMT400?',
    answer: 'W modelach 1988–1995 (OBD-I) użyj złącza ALDL 12-pin. Zewrzyj piny A–B i odczytaj migającą lampkę Check Engine. Kod 12 oznacza tryb diagnostyczny. Schemat pinów jest na tej stronie.',
  },
  {
    question: 'Czy schematy pasują do wszystkich GMT400?',
    answer: 'Schematy są poglądowe i obejmują typowe konfiguracje. GMT400 ma wiele wariantów (silniki, skrzynie, wyposażenie). Zawsze sprawdzaj w swoim aucie lub manualu serwisowym przed pracą.',
  },
  {
    question: 'Gdzie kupić bezpieczniki do GMT400?',
    answer: 'Bezpieczniki są standardowe (ATO/ATC). Można kupić zestawy na Amazonie lub w sklepach motoryzacyjnych. Sprawdź wartość (ampery) na pokrywie skrzynki lub w instrukcji.',
  },
];

export default function SchematyPage() {
  return (
    <div className="mx-auto w-full min-w-0 max-w-5xl px-4 py-6 text-white sm:py-10">
      <Breadcrumbs className="mb-2" items={[{ label: 'Schematy' }]} />
      <h1 className="text-3xl font-bold text-silver-400">Schematy — GMT400</h1>
      <p className="mt-2 text-neutral-300">Własne, uproszczone schematy i pinouty. Bez skanów FSM ani materiałów © GM. Przy części schematów są prawdziwe zdjęcia z Wikimedia Commons (autor i licencja pod zdjęciem). Każdy rysunek ma podany model i lata — <strong className="text-white">sprawdź w swoim aucie / manualu</strong>, bo GMT400 ma wiele wariantów.</p>

      <section aria-labelledby="schematy-wskazowki" className="premium-paper mt-6 p-4 sm:p-6">
        <h2 id="schematy-wskazowki" className="text-xl font-semibold">Wskazówki pracy ze schematami</h2>
        <div className="mt-3 grid gap-3 sm:grid-cols-3">
          {TIPS.map(item => (
            <div key={item.title} className="min-w-0 rounded-lg border border-white/10 bg-[#10243e] p-4">
              <h3 className="font-semibold text-neutral-100">{item.title}</h3>
              <p className="mt-1 text-sm text-neutral-300">{item.tip}</p>
            </div>
          ))}
        </div>
      </section>

      <nav aria-label="Spis schematów" className="premium-card mt-5 min-w-0 p-4 sm:p-5">
        <h2 className="text-base font-semibold text-silver-300">Spis schematów ({SCHEMATICS.length})</h2>
        <ul className="mt-3 flex flex-wrap gap-2">
          {SCHEMATICS.map(item => (
            <li key={item.id} className="min-w-0 max-w-full">
              <a href={`#${item.id}`} className="inline-flex min-h-11 max-w-full items-center break-words rounded-md border border-white/10 bg-[#10243e] px-3 py-2 text-sm text-neutral-200 hover:border-silver-600 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-silver-400">{item.title}</a>
            </li>
          ))}
        </ul>
      </nav>
      {SCHEMATICS.map(item => (
        <section key={item.id} id={item.id} data-testid="schematic-card" className="premium-card mt-8 min-w-0 scroll-mt-24 p-4 sm:p-6">
          <h2 className="text-xl font-semibold text-silver-300">{item.title}</h2>
          <p className="mt-1 text-sm text-neutral-300">Zakres: {item.scope}</p>
          <div className="mt-3">
            <EntryBadges label={`Informacje o schemacie: ${item.title}`} badges={[
              ...(item.diagram || item.extraDiagrams?.length ? [{ label: 'Rysunek poglądowy', tone: 'accent' as const }] : []),
              ...(item.fuseTable ? [{ label: 'Tabela bezpieczników — wyszukiwarka' }] : []),
              ...(item.photos?.length ? [{ label: 'Zdjęcie z prawdziwego auta' }] : []),
              { label: '⚠ Sprawdź w swoim aucie / manualu', tone: 'warning' as const },
            ]} />
          </div>
          {[item.diagram, ...(item.extraDiagrams ?? [])].filter(d => d !== undefined).map(d => {
            const CadDiagram = PR17_DIAGRAMS[d.src] ?? PR18_DIAGRAMS[d.src];
            return (
            <figure key={d.src} className="mt-4">
              <div className="mb-2">
                <EntryBadges label={`Model i lata rysunku: ${item.title}`} badges={[{ label: `Model i lata: ${d.models}`, tone: 'accent' }]} />
              </div>
              {CadDiagram ? <CadDiagram /> : <SchematicViewer src={d.src} alt={d.alt} width={d.width} height={d.height} title={item.extraDiagrams?.length ? `${item.title} — ${d.models}` : item.title} />}
              <figcaption className="mt-2 text-sm text-neutral-300">{CadDiagram ? 'Rysunek techniczny CAD — kody na rysunku, pełne opisy w tabeli pod nim. Rysunek poglądowy — nie zastępuje FSM.' : 'Stuknij schemat, aby otworzyć go na pełnym ekranie i powiększyć dwoma palcami. Rysunek poglądowy — nie zastępuje FSM.'}</figcaption>
            </figure>
            );
          })}
          {item.fuseTable && <FuseTable />}
          {item.electrical && <ElectricalTables kind={item.electrical} />}
          {item.photos && item.photos.length > 0 && <SchematicPhotos photos={item.photos} title={item.title} />}
          <p className="mt-3 text-neutral-200">{item.description}</p>
          <div className="mt-4 min-w-0 overflow-x-auto rounded-lg border border-white/10">
            <table className="w-full min-w-[320px] text-left text-sm">
              <caption className="sr-only">{item.title}</caption>
              <thead>
                <tr className="bg-white/5 text-silver-200">
                  <th scope="col" className="px-3 py-2.5 pr-4">Element / pin</th>
                  <th scope="col" className="px-3 py-2.5">Opis</th>
                </tr>
              </thead>
              <tbody>
                {item.rows.map(row => (
                  <tr key={row.label} className="border-t border-white/10 align-top">
                    <th scope="row" className="break-words px-3 py-2.5 pr-4 font-medium text-neutral-100">{row.label}</th>
                    <td className="break-words px-3 py-2.5 text-neutral-200">{row.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {item.related && item.related.length > 0 && (
            <div className="mt-4 flex flex-wrap items-center gap-2">
              <span className="text-sm text-neutral-300">Zobacz też:</span>
              {item.related.map(id => <a key={id} href={`#${id}`} className="inline-flex min-h-11 max-w-full items-center break-words rounded-md border border-white/10 bg-[#10243e] px-3 py-2 text-sm text-silver-300 hover:border-silver-600 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-silver-400">{titleOf(id)}</a>)}
            </div>
          )}
          <div data-testid="schematic-source" className="premium-paper mt-4 min-w-0 p-4">
            <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-neutral-300">
              <span className="font-semibold text-neutral-100">Źródło:</span>
              <a className="paper-link inline-flex min-h-11 max-w-full items-center break-words rounded-md px-3 py-2 font-medium underline" href={item.source} target="_blank" rel="noopener noreferrer">{item.sourceTitle}</a>
            </p>
            <p className="mt-1 text-sm text-neutral-300">{item.note}</p>
          </div>
        </section>
      ))}

      <section aria-labelledby="schematy-powiazane" className="premium-card mt-8 min-w-0 p-4 sm:p-6">
        <h2 id="schematy-powiazane" className="text-xl font-semibold text-silver-300">Powiązane przewodniki i narzędzia</h2>
        <ul className="mt-3 grid gap-2 sm:grid-cols-2">
          {[
            ['/poradniki/zaplon', 'Zapłon Vortec — przewodnik'],
            ['/swiece', 'Przerwa świec zapłonowych'],
            ['/kody-obd', 'Kody OBD'],
            ['/poradniki/elektryka-masy', 'Elektryka i masy'],
            ['/poradniki/generacje-elektryki', 'Generacje elektryki'],
            ['/poradniki/pcm-0411', 'Swap PCM 0411'],
            ['/poradniki/chlodzenie', 'Chłodzenie i przegrzewanie'],
            ['/diagnoza/pasek-osprzetu', 'Pasek osprzętu — diagnoza'],
            ['/poradniki/hamulce-abs', 'Hamulce i ABS'],
            ['/poradniki/skrzynia-4l60e', 'Skrzynia 4L60-E'],
            ['/poradniki/paliwo-csfi', 'Paliwo CSFI'],
            ['/poradniki/naped-4x4', 'Napęd 4x4 NVG 246 / NP246'],
          ].map(([href, label]) => (
            <li key={href}><Link href={href} className="inline-flex min-h-11 max-w-full items-center break-words rounded-md border border-white/10 bg-[#10243e] px-3 py-2 text-sm text-silver-300 hover:border-silver-600 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-silver-400">{label}</Link></li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="schematy-czesci" className="premium-card mt-8 min-w-0 p-4 sm:p-6">
        <h2 id="schematy-czesci" className="text-xl font-semibold text-silver-300">Przydatne części</h2>
        <ul className="mt-3 grid gap-2 text-neutral-200 sm:grid-cols-2">
          <li className="flex min-h-11 flex-wrap items-center gap-2">Filtr paliwa: <PartLink partNumber="GF652" className="min-h-11 px-3" /></li>
          <li className="flex min-h-11 flex-wrap items-center gap-2">Pompa paliwa: <PartLink partNumber="EP381" className="min-h-11 px-3" /></li>
          <li className="flex min-h-11 flex-wrap items-center gap-2">Termostat: <PartLink partNumber="131-113" className="min-h-11 px-3" /></li>
          <li className="flex min-h-11 flex-wrap items-center gap-2">Pompa wody: <PartLink partNumber="252-711" className="min-h-11 px-3" /></li>
        </ul>
      </section>

      <AffiliateBox
        title="Przydatne przy diagnostyce"
        items={[
          { name: 'Skaner OBD2', search: 'OBD2 scanner' },
          { name: 'Zestaw bezpieczników', search: 'ATO fuse kit' },
          { name: 'Multimetr', search: 'multimeter' },
        ]}
      />

      <PowertrainCardLinks />

      <FAQ items={faqItems} />
      <p className="mt-8 text-sm text-neutral-400">Schematy dla konkretnego nadwozia znajdziesz też na <Link href="/modele" className="inline-flex min-h-11 items-center text-silver-400 underline">stronach modeli</Link>.</p>
    </div>
  );
}
