import Link from 'next/link';
import { PowertrainCardLinks } from '../ui/PowertrainSections';
import Breadcrumbs from '../ui/Breadcrumbs';
import AffiliateBox from '../ui/AffiliateBox';
import PartLink from '../ui/PartLink';
import FAQ from '../ui/FAQ';
import AccordionSection from '../ui/AccordionSection';
import {
  CAPACITY_DOUBTS, CAPACITY_GROUPS, FLUID_SPECS, GM_DOCS, SERVICE_PARTS, WHEEL_NUT_TORQUE, type Cite,
} from '@/lib/gm-capacities';

import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'Pojemności i płyny GMT400 1988–1999 — z dokumentów GM',
  description: 'Pojemności układu chłodzenia, oleju, zbiorników, skrzyń, skrzyń rozdzielczych, mostów i klimatyzacji GMT400 1988–1999 oraz specyfikacje płynów i numery filtrów — z instrukcji GM, z podaniem strony.',
  alternates: { canonical: 'https://www.gmt400.pl/pojemnosci' },
}, { path: '/pojemnosci', type: 'website' });

const AFFILIATE_TAG = 'gmt400pl-20';

function amazonSearch(query: string) {
  return `https://www.amazon.de/s?k=${encodeURIComponent(query)}&tag=${AFFILIATE_TAG}`;
}

function Sources({ src, dark = false }: { src: Cite[]; dark?: boolean }) {
  return (
    <span className={`text-xs ${dark ? 'text-neutral-400' : 'text-neutral-400'}`}>
      {src.map((s, i) => (
        <span key={s.doc + s.page} title={GM_DOCS[s.doc]}>{i > 0 ? '; ' : ''}{s.doc} {s.page}</span>
      ))}
    </span>
  );
}

const th = 'p-2 text-left font-medium text-silver-400';
const thPaper = 'p-2.5 text-left font-semibold text-[#ffd98a] sm:p-3';
const tdPaper = 'p-2.5 align-top text-neutral-200 sm:p-3';
const td = 'p-2 align-top';

function extractPartNumber(part: string): string | null {
  const match = part.match(/\b(PF-?\d+|A\d+C|GF-?\d+|TP-?\d+|CV-?\d+C|RC-?\d+|41-\d+|CR\d+TS|\d{8})\b/i);
  return match ? match[1] : null;
}

const TIPS = [
  { title: 'Przed wymianą', tip: 'Sprawdź pojemność w tabeli dla swojego silnika. Przygotuj odpowiednią ilość płynu. Rozgrzej silnik przed wymianą oleju.' },
  { title: 'Podczas wymiany', tip: 'Nie przepełniaj — lepiej dolać później. Sprawdź poziom bagnetem na płaskim podłożu. Użyj odpowiedniego płynu (specyfikacja w tabeli).' },
  { title: 'Po wymianie', tip: 'Sprawdź poziom po przejechaniu kilku km. Sprawdź, czy nie ma wycieków. Zanotuj, co wymieniłeś i kiedy.' },
];

const FLUID_PRODUCTS = [
  { name: 'MANNOL Dexron III ATF', search: 'MANNOL Dexron III ATF', note: 'Do skrzyń 4L60-E, 4L80-E' },
  { name: 'Olej 5W-30', search: '5W-30 engine oil', note: 'Silniki benzynowe' },
  { name: 'Olej 10W-30', search: '10W-30 engine oil', note: 'Silniki benzynowe (cieplejszy klimat)' },
  { name: 'Olej 15W-40', search: '15W-40 diesel oil', note: 'Diesel 6.5 TD' },
  { name: 'DEX-COOL płyn chłodniczy', search: 'DEX-COOL coolant', note: 'Vortec 1996+' },
  { name: 'Płyn chłodniczy zielony', search: 'green coolant antifreeze', note: 'TBI 1988–1995' },
  { name: 'Płyn hamulcowy DOT3', search: 'DOT3 brake fluid', note: 'Wszystkie GMT400' },
  { name: 'Płyn wspomagania', search: 'power steering fluid', note: 'Układ wspomagania' },
  { name: 'Olej przekładniowy 75W-90', search: '75W-90 gear oil', note: 'Mosty, skrzynia rozdzielcza' },
];

const faqItems = [
  {
    question: 'Ile oleju potrzebuje silnik GMT400?',
    answer: 'Zależy od silnika: 4.3 V6 ~4.5L, 5.0/5.7 V8 ~5L, 7.4 V8 ~6L. Dokładne wartości są w tabelach powyżej. Zawsze sprawdzaj poziom bagnetem po wymianie.',
  },
  {
    question: 'Jaki olej do GMT400?',
    answer: 'GM zaleca olej spełniający specyfikację API. Dla silników benzynowych: 5W-30 lub 10W-30. Dla diesla 6.5: 15W-40. Sprawdź specyfikację w tabeli płynów.',
  },
  {
    question: 'Jaki płyn do skrzyni 4L60-E?',
    answer: 'Dexron III (lub nowszy Dexron VI). Pojemność ~10-12L przy pełnej wymianie, ~4-5L przy wymianie filtra. Użyj MANNOL Dexron III lub oryginalnego GM.',
  },
  {
    question: 'Jak często wymieniać płyny?',
    answer: 'Olej: co 5000-10000 km. ATF: co 50000-80000 km. Płyn chłodniczy: co 2-3 lata. Płyn hamulcowy: co 2 lata. Sprawdź harmonogram przeglądów.',
  },
];

export default function PojemnosciPage() {
  return (
    <div className="mx-auto w-full max-w-5xl px-4 py-6 pb-28 text-white sm:py-10">
      <Breadcrumbs className="mb-2" items={[{ label: 'Mój samochód', href: '/moj-samochod' }, { label: 'Pojemności i płyny' }]} />
      <h1 className="text-3xl font-bold text-silver-400">Pojemności i płyny (1988–1999)</h1>
      <p className="mt-2 text-neutral-300">
        Wartości wyłącznie z instrukcji serwisowych, naprawczych i instrukcji obsługi GM, z numerem strony pliku PDF.
        GM podaje je jako przybliżone — po wymianie zawsze sprawdź poziom (bagnet, korek wlewu, zbiornik wyrównawczy).
        Gdy dokumenty się różnią, wartości nie podajemy — trafia na listę rozbieżności na dole strony. Sprawdź w swoim aucie.
        Momenty dokręcania śrub i korków: <Link href="/momenty-dokrecania" className="text-silver-300 underline">Momenty dokręcania</Link>.
      </p>

      <div className="mt-6">
        <AccordionSection title="Wskazówki wymiany płynów" defaultOpen>
          <div className="space-y-3">
            {TIPS.map(item => (
              <div key={item.title} className="rounded-2xl border border-white/10 bg-neutral-950 p-3">
                <h3 className="font-semibold text-silver-200">{item.title}</h3>
                <p className="mt-1 text-sm text-neutral-300">{item.tip}</p>
              </div>
            ))}
          </div>
        </AccordionSection>
      </div>

      <nav aria-label="Spis treści" className="mt-4 flex flex-wrap gap-2 text-sm">
        {CAPACITY_GROUPS.map(g => (
          <a key={g.id} href={`#${g.id}`} className="inline-flex min-h-11 items-center rounded-full border border-white/10 px-4 py-1 text-neutral-300 hover:border-silver-400/50 hover:text-white">{g.title}</a>
        ))}
        <a href="#plyny" className="inline-flex min-h-11 items-center rounded-full border border-white/10 px-4 py-1 text-neutral-300 hover:border-silver-400/50 hover:text-white">Specyfikacje płynów</a>
        <a href="#czesci" className="inline-flex min-h-11 items-center rounded-full border border-white/10 px-4 py-1 text-neutral-300 hover:border-silver-400/50 hover:text-white">Filtry i części</a>
        <a href="#rozbieznosci" className="inline-flex min-h-11 items-center rounded-full border border-white/10 px-4 py-1 text-neutral-300 hover:border-silver-400/50 hover:text-white">Rozbieżności</a>
      </nav>

      {CAPACITY_GROUPS.map(g => (
        <section key={g.id} id={g.id} className="premium-paper mt-8 scroll-mt-20 rounded-3xl p-4 sm:p-6">
          <h2 className="text-xl font-semibold">{g.title}</h2>
          {g.intro && <p className="mt-1 text-sm text-neutral-300">{g.intro}</p>}
          <div className="mt-3 overflow-x-auto rounded-lg border border-white/10 bg-[#0c1b30]">
            <table className="w-full min-w-[560px] text-left text-sm">
              <caption className="sr-only">{g.title}: pozycja, wariant, lata, pojemność i źródło</caption>
              <thead className="bg-[#0e2138]"><tr><th scope="col" className={thPaper}>Pozycja</th><th scope="col" className={thPaper}>Wariant</th><th scope="col" className={thPaper}>Lata</th><th scope="col" className={thPaper}>Pojemność</th><th scope="col" className={thPaper}>Źródło</th></tr></thead>
              <tbody>
                {g.rows.map(r => (
                  <tr key={r.item + r.variant + r.years} className="border-t border-white/10">
                    <th scope="row" className={`${tdPaper} break-words font-semibold`}>{r.item}</th>
                    <td className={`${tdPaper} break-words`}>{r.variant}</td>
                    <td className={`${tdPaper} whitespace-nowrap`}>{r.years}</td>
                    <td className={`${tdPaper} whitespace-nowrap font-semibold`}>{r.value}{r.note && <span className="block whitespace-normal text-xs font-normal text-neutral-400">{r.note}</span>}</td>
                    <td className={tdPaper}><Sources src={r.src} dark /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      ))}

      <section id="plyny" className="mt-8 scroll-mt-20">
        <div className="premium-paper rounded-3xl p-4 sm:p-6">
        <h2 className="text-xl font-semibold">Specyfikacje płynów i smarów</h2>
        <p className="mt-1 text-sm text-neutral-300">Numery GM to oryginalne opakowania z epoki — dziś kupisz odpowiednik o tej samej specyfikacji. <strong>Kliknij nazwę, aby wyszukać na Amazonie.</strong></p>
        <div className="mt-3 overflow-x-auto rounded-lg border border-white/10 bg-[#0c1b30]">
          <table className="w-full min-w-[520px] text-left text-sm">
            <caption className="sr-only">Specyfikacje płynów i smarów: układ, lata, specyfikacja i źródło</caption>
            <thead className="bg-[#0e2138]"><tr><th scope="col" className={thPaper}>Układ</th><th scope="col" className={thPaper}>Lata</th><th scope="col" className={thPaper}>Specyfikacja</th><th scope="col" className={thPaper}>Źródło</th></tr></thead>
            <tbody>
              {FLUID_SPECS.map(r => (
                <tr key={r.item + r.years} className="border-t border-white/10">
                  <th scope="row" className={`${tdPaper} break-words font-semibold`}>{r.item}</th>
                  <td className={`${tdPaper} whitespace-nowrap`}>{r.years}</td>
                  <td className={`${tdPaper} break-words`}>{r.spec}</td>
                  <td className={tdPaper}><Sources src={r.src} dark /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        </div>
        <div className="mt-4">
          <AccordionSection title="Gdzie kupić płyny" defaultOpen>
            <ul className="space-y-2">
              {FLUID_PRODUCTS.map(item => (
                <li key={item.name} className="flex items-center justify-between rounded-lg border border-white/10 bg-neutral-800 px-3 py-2">
                  <a
                    href={amazonSearch(item.search)}
                    target="_blank"
                    rel="noopener noreferrer sponsored"
                    className="inline-flex min-h-11 items-center gap-1 font-medium text-amber-400 hover:text-amber-300 hover:underline"
                  >
                    {item.name} <span className="text-xs opacity-50">↗</span>
                  </a>
                  <span className="text-xs text-neutral-400">{item.note}</span>
                </li>
              ))}
            </ul>
          </AccordionSection>
        </div>
      </section>

      <section id="czesci" className="mt-8 scroll-mt-20">
        <h2 className="text-xl font-semibold text-silver-300">Filtry i części eksploatacyjne</h2>
        <p className="mt-1 text-sm text-neutral-400">Numery AC Delco / GM z tabel „Maintenance Items” i „Normal Maintenance Replacement Parts”. Litery w nawiasach to kod silnika (8. znak VIN). <strong>Kliknij numer, aby wyszukać na Amazonie.</strong></p>
        <div className="premium-card mt-3 overflow-x-auto">
          <table className="w-full min-w-[560px] text-left text-sm">
            <caption className="sr-only">Filtry i części eksploatacyjne: część, silnik, lata, numer i źródło</caption>
            <thead><tr className="border-b border-white/10"><th scope="col" className={th}>Część</th><th scope="col" className={th}>Silnik</th><th scope="col" className={th}>Lata</th><th scope="col" className={th}>Numer</th><th scope="col" className={th}>Źródło</th></tr></thead>
            <tbody className="text-neutral-300">
              {SERVICE_PARTS.map(r => {
                const partNum = extractPartNumber(r.part);
                return (
                  <tr key={r.item + r.variant + r.years} className="border-b border-white/5">
                    <th scope="row" className={`${td} break-words font-medium text-white`}>{r.item}</th>
                    <td className={`${td} break-words`}>{r.variant}</td>
                    <td className={`${td} whitespace-nowrap`}>{r.years}</td>
                    <td className={td}>
                      {partNum ? <PartLink partNumber={partNum} /> : r.part}
                      {partNum && r.part.includes('(') && <span className="text-neutral-500"> {r.part.match(/\([^)]+\)/)?.[0]}</span>}
                    </td>
                    <td className={td}><Sources src={r.src} /></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <div className="mt-4">
          <AccordionSection title="Gdzie kupić filtry">
            <AffiliateBox
              title=""
              items={[
                { name: 'ACDelco PF52 — filtr oleju', search: 'ACDelco PF52' },
                { name: 'Filtr powietrza A1300C', search: 'ACDelco A1300C' },
                { name: 'Filtr paliwa GF652', search: 'ACDelco GF652' },
                { name: 'Filtr ATF TF289', search: 'ACDelco TF289' },
              ]}
            />
          </AccordionSection>
        </div>
        <p className="mt-3 text-sm text-neutral-400">Nakrętki kół ({WHEEL_NUT_TORQUE.variant}, {WHEEL_NUT_TORQUE.years}): <strong className="text-white">{WHEEL_NUT_TORQUE.value}</strong> <Sources src={WHEEL_NUT_TORQUE.src} />.</p>
      </section>

      <section id="rozbieznosci" className="premium-card mt-8 scroll-mt-20 p-4 sm:p-5">
        <h2 className="text-xl font-semibold text-silver-300">Rozbieżności między dokumentami (nie publikujemy tych wartości)</h2>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-neutral-300">
          {CAPACITY_DOUBTS.map(d => <li key={d}>{d}</li>)}
        </ul>
      </section>

      <section className="mt-8">
        <h2 className="text-lg font-semibold text-silver-300">Dokumenty</h2>
        <ul className="mt-2 space-y-1 text-xs text-neutral-500">
          {Object.entries(GM_DOCS).map(([k, v]) => <li key={k}><strong className="text-neutral-400">{k}</strong> — {v}</li>)}
        </ul>
        <p className="mt-3 text-sm text-neutral-400">Interwały wymian znajdziesz w <Link href="/przeglady" className="text-silver-300 underline">harmonogramie przeglądów</Link>.</p>
        <p className="mt-2 text-sm text-neutral-300" data-testid="fuel-filter-advice"><span className="font-medium text-white">Filtr paliwa — ogólna rada:</span> wymieniaj co 48 000 km. Dokumenty GM różnią się: podręcznik 1989–1994 (harmonogram II) podaje 96 000 km, instrukcja 1995 — 48 000 km; krótszy interwał jest bezpieczniejszy.</p>
      </section>

      <PowertrainCardLinks />

      <div className="mt-6">
        <AccordionSection title="Częste pytania">
          <FAQ items={faqItems} />
        </AccordionSection>
      </div>
    </div>
  );
}
