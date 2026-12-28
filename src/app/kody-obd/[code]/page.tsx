import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Breadcrumbs from '../../ui/Breadcrumbs';
import JsonLd from '../../ui/JsonLd';
import { faqPageJsonLd, techArticleJsonLd } from '../../../lib/structured-data';
import { obdMetaDescription } from '../../../lib/meta-description';
import EntryBadges, { type EntryBadge } from '../../ui/EntryBadges';
import { CodeGraphic } from '../../ui/CodeGraphic';
import AffiliateBox from '../../ui/AffiliateBox';
import { Badge } from '../../../components/ui/badge';
import { CopyButton } from '../../../components/ui/copy-button';
import { CODE_FAMILIES } from '@/lib/obd-code-families';
import { findObdCode, getRelatedObdCodes, OBD_CODES } from '@/lib/obd-codes';
import { SYMPTOMS } from '@/lib/diagnosis';
import { guideLinksForCode } from '@/lib/code-guide-links';
import { hasMode06Monitor, mode06MonitorFor } from '@/lib/mode06';

// Strona w pełni statyczna (bez ISR). Nieznany kod spoza listy poniżej to 404.
export const dynamic = 'force-static';
export const revalidate = false;
export const dynamicParams = false;

// Kody linkowane z /diagnoza (SYMPTOM_PARTS), które nie mają karty w OBD_CODES — dalej pokazują stronę „brak karty kodu”.
const LINKED_WITHOUT_CARD = ['P0174', 'P0758'];

const MISSING_CODE_ENTRY: Record<string, string> = {
  P0128: '/baza/kody-p0128-p0449-p0455-p0505-p0562-p0700-p0730-p0751-p1626-czego-nie-ma-w-tabela',
  P0335: '/baza/kody-p0128-p0449-p0455-p0505-p0562-p0700-p0730-p0751-p1626-czego-nie-ma-w-tabela',
  P0442: '/baza/kody-p0440-p0442-p0446-p0452-p1441-uklad-evap-testy-i-progi-gm-mode-6-1999-5-7-l',
};

export function generateStaticParams() {
  const codes = new Set(OBD_CODES.map(({ code }) => code.toLowerCase()));
  // Kody linkowane z kreatora diagnozy (src/lib/diagnosis.ts), również bez karty.
  for (const symptom of SYMPTOMS) for (const cause of symptom.causes) for (const link of cause.links) {
    const match = 'href' in link ? /^\/kody-obd\/([pbcu][0-3][0-9a-f]{3})$/i.exec(link.href) : null;
    if (match) codes.add(match[1].toLowerCase());
  }
  for (const code of LINKED_WITHOUT_CARD) codes.add(code.toLowerCase());
  for (const code of Object.keys(MISSING_CODE_ENTRY)) codes.add(code.toLowerCase());
  return [...codes].map(code => ({ code }));
}

import { buildMetadata } from '@/lib/seo';

export async function generateMetadata({ params }: { params: Promise<{ code: string }> }): Promise<Metadata> {
  const { code } = await params;
  const item = findObdCode(code);
  if (!item) return { title: VALID_CODE.test(code) ? `${code.toUpperCase()} — brak karty kodu` : 'Nie znaleziono kodu OBD', robots: { index: false } };
  const url = `/kody-obd/${item.code.toLowerCase()}`;
  // Meta 130–160 znaków z kodu/tytułu/układu karty; widoczna „Krótka
  // odpowiedź” na stronie (item.description) zostaje bez zmian.
  const description = obdMetaDescription(item);
  return buildMetadata({
    title: `${item.code} — ${item.title}`,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: 'article',
      locale: 'pl_PL',
      url,
      title: `${item.code} — ${item.title} | GMT400`,
      description,
    },
    twitter: {
      card: 'summary',
      title: `${item.code} — ${item.title} | GMT400`,
      description,
    },
  }, { path: url, type: 'article' });
}

const VALID_CODE = /^[pbcu][0-3][0-9a-f]{3}$/i;

function MissingCode({ code, entryHref }: { code: string; entryHref?: string }) {
  // P0335 to wyjątek: ten kod w ogóle nie występuje w benzynowych GMT400,
  // więc nie będzie miał karty — strona wprost mówi, gdzie szukać zamiast niego.
  const isP0335 = code === 'P0335';
  return (
    <div className="mx-auto max-w-3xl px-4 py-8">
      <Breadcrumbs className="mb-4" items={[{ href: '/kody-obd', label: 'Kody OBD' }, { href: `/kody-obd/${code.toLowerCase()}`, label: code }]} />
      <p className="text-sm uppercase tracking-wide text-silver-400">Kod OBD-II</p>
      <h1 className="mt-1 text-3xl font-bold text-white">{code}</h1>
      <section className="mt-6 rounded-lg border border-white/10 bg-[#0c1b30] p-5" data-testid="obd-missing">
        {isP0335 ? (
          <>
            <p className="text-neutral-200">P0335 nie występuje w benzynowych GMT400.</p>
            <p className="mt-2 text-sm text-neutral-400">Usterki czujnika wału korbowego (CKP) zgłasza sterownik jako P0336–P0339. W GMT400 kod P0335 to tylko diesel 6.5.</p>
            <ul className="mt-4 grid gap-2 sm:grid-cols-2">
              {[
                { code: 'P0336', label: 'sygnał poza zakresem' },
                { code: 'P0337', label: 'sygnał za słaby' },
                { code: 'P0338', label: 'sygnał za wysoki' },
                { code: 'P0339', label: 'sygnał przerywany' },
              ].map(item => (
                <li key={item.code} className="rounded-lg border border-white/10 bg-neutral-950/60 p-3">
                  <Link href={`/kody-obd/${item.code.toLowerCase()}`} className="inline-flex min-h-11 items-center font-semibold text-silver-400 underline">{item.code}</Link>
                  <span className="text-sm text-neutral-400"> — {item.label}</span>
                </li>
              ))}
            </ul>
          </>
        ) : (
          <>
            <p className="text-neutral-200">Ten kod nie ma jeszcze osobnej karty w naszej bazie.</p>
            <p className="mt-2 text-sm text-neutral-400">Znaczenie kodu zależy od rocznika, silnika i PCM — sprawdź w swoim aucie / manualu (GM Service Manual, sekcja Diagnostic Trouble Codes).</p>
          </>
        )}
        <div className="mt-4 flex flex-wrap gap-3">
          <Link href={`/szukaj?q=${encodeURIComponent(code)}`} className="inline-flex min-h-11 items-center rounded bg-silver-600 px-4 font-semibold text-neutral-950">Szukaj {code} w bazie</Link>
          <Link href="/kody-obd" className="inline-flex min-h-11 items-center rounded border border-white/20 px-4 text-neutral-100">Lista kodów</Link>
          {entryHref && (
            <Link href={entryHref} className="inline-flex min-h-11 items-center rounded border border-white/20 px-4 text-neutral-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-silver-500">Czytaj wpis w bazie wiedzy</Link>
          )}
        </div>
      </section>
    </div>
  );
}

const severityVisual = {
  critical: { label: 'Waga: wysoka — nie ignoruj', tone: 'danger' },
  warning: { label: 'Waga: średnia — zdiagnozuj', tone: 'warning' },
  info: { label: 'Waga: informacyjna', tone: 'neutral' }
} as const satisfies Record<string, { label: string; tone: EntryBadge['tone'] }>;

export default async function ObdCodePage({ params }: { params: Promise<{ code: string }> }) {
  const { code } = await params;
  const item = findObdCode(code);
  if (!item) {
    if (!VALID_CODE.test(code)) notFound();
    return <MissingCode code={code.toUpperCase()} entryHref={MISSING_CODE_ENTRY[code.toUpperCase()]} />;
  }
  const relatedCodes = getRelatedObdCodes(item.code, 3);
  const guideLinks = guideLinksForCode(item.code);
  const mode06 = mode06MonitorFor(item.code);
  const severity = severityVisual[item.severity];
  // Odznaki tylko z istniejących pól danych (severity, systems, compatibility).
  // Karta kodu nie ma pól trudności/czasu ani źródła/weryfikacji — nie dopowiadamy ich.
  const compatibility = item.compatibility;
  const badges: EntryBadge[] = [
    { label: severity.label, tone: severity.tone, testId: 'obd-badge-severity' },
    ...(item.systems.length ? [{ label: `Układ: ${item.systems.join(', ')}`, testId: 'obd-badge-systems' }] : []),
    ...(compatibility?.years ? [{ label: compatibility.years[0] === compatibility.years[1] ? `Lata: ${compatibility.years[0]}` : `Lata: ${compatibility.years[0]}–${compatibility.years[1]}`, testId: 'obd-badge-years' }] : []),
    ...(compatibility?.engines?.length ? [{ label: `Silnik: ${compatibility.engines.join(', ')}`, testId: 'obd-badge-engines' }] : []),
    ...(compatibility?.drivetrains?.length ? [{ label: `Napęd: ${compatibility.drivetrains.join(', ')}`, testId: 'obd-badge-drivetrains' }] : []),
  ];

  // JSON-LD wyłącznie z pól karty widocznych na tej stronie:
  // opis („Krótka odpowiedź”), objawy, przyczyny i kolejność diagnostyki.
  const faqItems = [
    { question: `Co oznacza kod ${item.code} w GMT400?`, answer: item.description },
    ...(item.symptoms?.length
      ? [{ question: `Jakie objawy daje kod ${item.code}?`, answer: `${item.symptoms.join('; ')}.` }]
      : []),
    { question: `Jakie są typowe przyczyny kodu ${item.code}?`, answer: `${item.commonCauses.join('; ')}.` },
    {
      question: `W jakiej kolejności diagnozować kod ${item.code}?`,
      answer: item.diagnosticSteps.map((step, index) => `${index + 1}. ${step}`).join(' '),
    },
  ];
  return (
    <div className="mx-auto max-w-3xl px-4 py-8">
      <JsonLd data={techArticleJsonLd({
        headline: `${item.code} — ${item.title}`,
        description: item.description,
        url: `/kody-obd/${item.code.toLowerCase()}`,
        keywords: [item.code, ...item.systems, 'GMT400'],
      })} />
      <JsonLd data={faqPageJsonLd(faqItems)} />
      <Breadcrumbs className="mb-4" items={[{ href: '/kody-obd', label: 'Kody OBD' }, { href: `/kody-obd/${item.code.toLowerCase()}`, label: item.code }]} />
      <header>
        <p className="text-sm uppercase tracking-wide text-silver-400">Kod OBD-II</p>
        <div className="mt-1 flex flex-wrap items-center gap-3"><h1 className="text-3xl font-bold text-white"><Badge variant="accent" className="tech-num mr-2 align-middle text-xl font-bold">{item.code}</Badge>— {item.title}</h1><CopyButton text={item.code} label="Kopiuj kod" /></div>
        <section className="mt-4 rounded-lg border border-white/10 bg-[#0c1b30] p-5" data-testid="obd-verdict" aria-label="Krótka odpowiedź">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-silver-400">Krótka odpowiedź</h2>
          <p className="mt-2 text-lg leading-relaxed text-neutral-100">{item.description}</p>
        </section>
        <div className="mt-4">
          <EntryBadges badges={badges} testId="obd-badges" label="Informacje o kodzie" />
        </div>
        {item.titleEn && <p className="mt-3 text-sm text-neutral-400">Tytuł procedury GM (EN): <span lang="en">{item.titleEn}</span></p>}
      </header>
      <div className="mt-6"><CodeGraphic code={item.code} familyId={item.familyId} /></div>
      {item.applies && item.applies.length > 0 && (
        <section className="mt-8">
          <h2 className="text-xl text-silver-400">Gdzie występuje</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-neutral-300">{item.applies.map(a => <li key={a}>{a}</li>)}</ul>
        </section>
      )}
      {item.symptoms && item.symptoms.length > 0 && (
        <section className="mt-8">
          <h2 className="text-xl text-silver-400">Typowe objawy</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-neutral-300">{item.symptoms.map(a => <li key={a}>{a}</li>)}</ul>
        </section>
      )}
      <section className="mt-8">
        <h2 className="text-xl text-silver-400">Typowe przyczyny</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-neutral-300">{item.commonCauses.map(cause => <li key={cause}>{cause}</li>)}</ul>
      </section>
      <section className="mt-8">
        <h2 className="text-xl text-silver-400">Kolejność diagnostyki</h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-neutral-300">{item.diagnosticSteps.map(step => <li key={step}>{step}</li>)}</ol>
      </section>
      {relatedCodes.length > 0 && (
        <section className="mt-8">
          <h2 className="text-xl text-silver-400">Powiązane kody</h2>
          <ul className="mt-3 grid gap-3 sm:grid-cols-2">
            {relatedCodes.map(related => (
              <li key={related.code} className="rounded-lg border border-white/10 bg-[#0c1b30] p-4">
                <Link href={`/kody-obd/${related.code.toLowerCase()}`} aria-label={`Kod ${related.code}`} className="inline-flex min-h-11 items-center"><Badge variant="accent" className="tech-num font-bold">{related.code}</Badge></Link>
                <p className="mt-1 text-sm text-neutral-300">{related.title}</p>
              </li>
            ))}
          </ul>
        </section>
      )}
      <section className="mt-8 rounded-lg border border-white/10 bg-[#0c1b30] p-4">
        <h2 className="text-lg text-silver-400">Powiązane materiały</h2>
        <p className="mt-2 text-neutral-300">Wyszukaj powiązane poradniki i usterki:</p>
        <Link href={`/szukaj?q=${encodeURIComponent(item.relatedSearch)}`} className="mt-2 inline-block min-h-11 rounded bg-silver-600 px-4 py-3 font-semibold text-neutral-950">Szukaj: {item.relatedSearch}</Link>
      </section>
      {item.familyId && CODE_FAMILIES[item.familyId] && (
        <section className="mt-8">
          <h2 className="text-xl text-silver-400">Powiązane karty i poradniki</h2>
          <ul className="mt-3 grid gap-3 sm:grid-cols-2">
            {CODE_FAMILIES[item.familyId].links.map(link => (
              <li key={link.href} className="rounded-lg border border-white/10 bg-[#0c1b30] p-4">
                <Link href={link.href} className="inline-flex min-h-11 items-center font-semibold text-silver-400 underline">{link.label}</Link>
              </li>
            ))}
          </ul>
        </section>
      )}
      {guideLinks.length > 0 && (
        <section className="mt-8" data-testid="obd-guide-links">
          <h2 className="text-xl text-silver-400">Przewodnik krok po kroku dla tego kodu</h2>
          <ul className="mt-3 grid gap-3 sm:grid-cols-2">
            {guideLinks.map(link => (
              <li key={link.href} className="rounded-lg border border-white/10 bg-[#0c1b30] p-4">
                <Link href={link.href} className="inline-flex min-h-11 items-center font-semibold text-amber-200 underline">{link.label}</Link>
              </li>
            ))}
          </ul>
        </section>
      )}
      {(mode06 || hasMode06Monitor(item.code)) && (
        <section className="mt-8 rounded-lg border border-white/10 bg-[#0c1b30] p-4" data-testid="obd-mode06">
          <h2 className="text-lg text-silver-400">Mode $06 — próg monitora (1999 5.7 L31)</h2>
          {mode06 ? (
            <p className="mt-2 text-neutral-300">
              {mode06.monitor}: {mode06.threshold}. Typ DTC: <strong className="text-amber-200">{mode06.milType}</strong>
              {mode06.milType === 'B' ? ' (MIL po dwóch kolejnych tripach z błędem)' : mode06.milType === 'A' ? ' (MIL po pierwszym tripie z błędem)' : ' (zależy od poziomu: emisja B, katalizator A)'}.
            </p>
          ) : (
            <p className="mt-2 text-neutral-300">Ten kod ma monitor w dokumencie GM Mode 6 dla 1999 5.7 L31 — próg i warunki testu są w dokumencie dla Twojego rocznika/silnika.</p>
          )}
          <Link href="/kody-obd/mode-06" className="mt-2 inline-flex min-h-11 items-center text-silver-400 underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-silver-500">
            Wszystkie progi Mode $06 →
          </Link>
        </section>
      )}
      {(item.sources?.length || item.notes?.length) ? (
        <section className="mt-8 rounded-lg border border-white/10 bg-[#0c1b30] p-4" data-testid="obd-sources">
          <h2 className="text-lg text-silver-400">Źródła</h2>
          {item.sources && <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-neutral-300">{item.sources.map(src => <li key={src}>{src}</li>)}</ul>}
          {item.notes && item.notes.map(note => <p key={note} className="mt-2 text-sm text-neutral-400">{note}</p>)}
        </section>
      ) : null}
      <AffiliateBox
        title="Narzędzia do diagnostyki tego kodu"
        items={[
          { name: 'Skaner OBD2 Bluetooth', search: 'OBD2 scanner Bluetooth' },
          { name: 'Multimetr', search: 'digital multimeter' },
        ]}
      />
      <p className="mt-8 text-sm text-neutral-400">Kod OBD wskazuje obszar problemu, ale nie zastępuje diagnostyki. Nie wymieniaj części wyłącznie na podstawie kodu — potwierdź przyczynę pomiarami.</p>
      <nav aria-label="Nawigacja na końcu strony" className="mt-8">
        <Link href="/kody-obd" className="inline-flex min-h-11 items-center text-silver-400 underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-silver-500">← Wszystkie kody OBD</Link>
      </nav>
    </div>
  );
}
