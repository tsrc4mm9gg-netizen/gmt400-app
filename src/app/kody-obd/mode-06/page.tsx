import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumbs from '../../ui/Breadcrumbs';
import AccordionSection from '../../ui/AccordionSection';
import FAQ from '../../ui/FAQ';
import { MODE06_CODES_1999_L31, MODE06_MONITORS, MODE06_SOURCE } from '@/lib/mode06';
import { findObdCode } from '@/lib/obd-codes';

export const dynamic = 'force-static';
export const revalidate = false;

import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Mode $06 GMT400 — progi monitorów OBD-II (1999 5.7 L31)',
  description:
    'Mode $06 i progi monitorów GM GMT400: kiedy PCM uznaje test za niezaliczony (MAF, MAP, O2, EGR, katalizator, EVAP, misfire), typ DTC A/B, dokument 1999 5.7 L31.',
  alternates: { canonical: 'https://www.gmt400.pl/kody-obd/mode-06' },
  openGraph: {
    type: 'website',
    locale: 'pl_PL',
    siteName: 'GMT400',
    url: 'https://www.gmt400.pl/kody-obd/mode-06',
    title: 'Mode $06 GMT400 — progi monitorów OBD-II',
    description: 'Kryteria monitorów GM 1999 5.7 L31: progi, typ DTC A/B, lista kodów.',
  },
}, { path: '/kody-obd/mode-06', type: 'website' });

const faqItems = [
  {
    question: 'Czym Mode $06 różni się od zwykłych kodów błędów?',
    answer:
      'Kod DTC mówi, że monitor już uznał test za niezaliczony. Mode $06 (wyniki testów monitorów pokładowych) pokazuje sam wynik pomiaru monitora wraz z progiem zaliczenia — widać więc, jak blisko granicy jest np. katalizator albo sonda, zanim zapali się Check Engine.',
  },
  {
    question: 'Co oznacza typ DTC A i B?',
    answer:
      'Typ A: kontrolka MIL zapala się od razu po pierwszym tripie z niezaliczonym testem. Typ B: MIL dopiero po dwóch kolejnych tripach z tym samym błędem; po pierwszym zostaje kod oczekujący (pending). Część kodów EVAP w dokumencie GM jest typem A zachowującym się jak B.',
  },
  {
    question: 'Czy progi z tej strony pasują do mojego rocznika i silnika?',
    answer:
      'Tabela jest streszczeniem dokumentu GM dla 1999 5.7 L31 Light-Duty. GM wydawało osobne dokumenty „Mode 6” dla roczników 1996–1999 i silników 4.3, 5.0, 5.7, 7.4 oraz diesla 6.5 — progi i warunki włączenia testu mogą się różnić. Traktuj wartości jako punkt odniesienia i sprawdzaj dokument dla swojego auta.',
  },
  {
    question: 'Dlaczego monitor nie chce się wykonać (not ready)?',
    answer:
      'Każdy monitor ma warunki włączenia: np. test EVAP wymaga zimnego startu i poziomu paliwa 12,5–87,5%, a test katalizatora okresu biegu jałowego bez aktywnych kodów towarzyszących. Aktywny inny kod (np. misfire albo sonda) zwykle blokuje monitor — najpierw usuń przyczynę kodów, potem wykonaj jazdę spełniającą warunki.',
  },
];

export default function Mode06Page() {
  return (
    <div className="mx-auto w-full min-w-0 max-w-5xl px-4 py-8 pb-28">
      <Breadcrumbs className="mb-2" items={[{ href: '/kody-obd', label: 'Kody OBD' }, { label: 'Mode $06' }]} />
      <header className="mb-6">
        <p className="text-sm uppercase tracking-wide text-silver-400">Diagnostyka OBD-II</p>
        <h1 className="mt-1 text-3xl font-bold text-white">Mode $06 — progi monitorów GMT400</h1>
        <p className="mt-3 max-w-2xl text-neutral-300">
          Skaner pokazuje kod dopiero, gdy monitor PCM uzna test za niezaliczony. Dokumenty GM „Engine Diagnostic
          Parameters” (Mode 6) mówią, jaki dokładnie próg o tym decyduje: napięcie czujnika, liczbę nieudanych
          próbek, czas i warunki włączenia testu. Poniżej streszczenie własnymi słowami dokumentu dla{' '}
          <strong className="text-neutral-100">1999 5.7 L31 Light-Duty</strong> — najczęstszych monitorów silnika.
        </p>
      </header>

      <AccordionSection title="Jak czytać Mode $06" defaultOpen>
        <ul className="list-disc space-y-2 pl-5 text-neutral-300">
          <li>
            <strong className="text-neutral-100">Wynik vs próg:</strong> skaner z obsługą Mode $06 pokazuje wynik
            testu monitora i granicę zaliczenia. Wynik tuż przy granicy = układ na granicy sprawności, nawet bez kodu.
          </li>
          <li>
            <strong className="text-neutral-100">Typ A / B:</strong> A zapala MIL po pierwszym niezaliczonym tripie,
            B po dwóch kolejnych. Dlatego kod „pending” bez kontrolki to zwykle typ B po pierwszym tripie.
          </li>
          <li>
            <strong className="text-neutral-100">Warunki włączenia:</strong> monitor nie wykona się przy aktywnym
            kodzie towarzyszącym (np. katalizator czeka na czyste sondy, EGR i korekty paliwowe) ani poza oknem
            temperatury, obrotów i poziomu paliwa z dokumentu GM.
          </li>
          <li>
            <strong className="text-neutral-100">Nie wymieniaj części pod próg:</strong> próg mówi, kiedy PCM zgłasza
            kod, a nie która część jest uszkodzona. Diagnozę potwierdź pomiarami z karty kodu.
          </li>
        </ul>
      </AccordionSection>

      <section className="mt-8 min-w-0 max-w-full" data-testid="mode06-table">
        <h2 className="text-xl text-silver-400">Progi kluczowych monitorów — 1999 5.7 L31 LD</h2>
        <div className="mt-4 max-w-full overflow-x-auto rounded-2xl border border-white/10">
          <table className="w-full min-w-[640px] text-left text-sm">
            <caption className="px-4 py-2 text-left font-semibold text-neutral-100">
              Kryteria niezaliczenia testu wg dokumentu GM (streszczenie)
            </caption>
            <thead>
              <tr className="border-y border-white/10 bg-white/5 text-xs uppercase tracking-wide text-neutral-400">
                <th scope="col" className="px-4 py-2">Kod</th>
                <th scope="col" className="px-4 py-2">Monitor</th>
                <th scope="col" className="px-4 py-2">Próg niezaliczenia</th>
                <th scope="col" className="px-4 py-2">Typ</th>
              </tr>
            </thead>
            <tbody>
              {MODE06_MONITORS.map(m => (
                <tr key={m.code} className="border-b border-white/5 last:border-0">
                  <th scope="row" className="px-4 py-2 font-semibold">
                    <Link href={`/kody-obd/${m.code.toLowerCase()}`} className="inline-flex min-h-11 items-center text-silver-400 underline">
                      {m.code}
                    </Link>
                  </th>
                  <td className="px-4 py-2 text-neutral-200">{m.monitor}</td>
                  <td className="break-words px-4 py-2 text-neutral-300">{m.threshold}</td>
                  <td className="px-4 py-2 font-semibold text-amber-200">{m.milType}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <AccordionSection title={`Wszystkie kody z monitorami w dokumencie (${MODE06_CODES_1999_L31.length})`}>
        <p className="mb-3 text-sm text-neutral-400">
          Pełny zestaw kodów silnika z dokumentu 1999 5.7 L31 LD — kliknij kod, aby przejść do jego karty.
        </p>
        <ul className="flex flex-wrap gap-2">
          {MODE06_CODES_1999_L31.map(code => (
            <li key={code}>
              <Link
                href={`/kody-obd/${code.toLowerCase()}`}
                title={findObdCode(code)?.title}
                className="inline-flex min-h-11 items-center rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-semibold text-neutral-200 transition hover:border-amber-400/60 hover:text-amber-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400"
              >
                {code}
              </Link>
            </li>
          ))}
        </ul>
      </AccordionSection>

      <section className="mt-8 rounded-xl border border-white/10 bg-neutral-900/60 p-4" data-testid="mode06-source">
        <h2 className="text-lg text-silver-400">Źródło</h2>
        <p className="mt-2 break-words text-sm text-neutral-300">{MODE06_SOURCE}</p>
        <p className="mt-2 text-sm text-neutral-400">
          Wartości streszczone własnymi słowami; pełne warunki włączenia testów (temperatury, obroty, kody blokujące)
          są w dokumencie GM dla konkretnego rocznika i silnika.
        </p>
      </section>

      <AccordionSection title="Częste pytania">
        <FAQ items={faqItems} />
      </AccordionSection>

      <nav aria-label="Nawigacja na końcu strony" className="mt-8">
        <Link href="/kody-obd" className="inline-flex min-h-11 items-center text-silver-400 underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-silver-500">
          ← Wszystkie kody OBD
        </Link>
      </nav>
    </div>
  );
}
