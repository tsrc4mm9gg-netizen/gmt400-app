import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Breadcrumbs from '../../ui/Breadcrumbs';
import EntryBadges from '../../ui/EntryBadges';
import FAQ from '../../ui/FAQ';
import { CardFigure, CardLinkList, CardSources, CollapsibleSection, FaultNoteList, FluidValueList, ManualTopicList, SectionHeading, SpecTable, TypographicTile, VerifiedPartsList } from '../../ui/PowertrainSections';
import { PowertrainSchematic, hasSchematic } from '../../ui/PowertrainSchematic';
import {
  GEARBOX_CARDS, engineCardHref, findEngineCard, findGearboxCard, gearboxCardHref, gearboxFigure,
  gearboxSchematics, verifiedParts,
} from '../../../lib/powertrain-cards';
import {
  GEARBOX_EXTRA_LINKS, GEARBOX_FAQ_EXTRA, GEARBOX_FAULT_NOTES, GEARBOX_NOTES, GEARBOX_TORQUE_ROWS,
  enginesForGearbox, gearboxFluidRows, modelsForGearbox,
} from '../../../lib/powertrain-extra';
import { CHECK_NOTE } from '../../../lib/verified-specs';
import { gearboxManualTopics } from '../../../lib/powertrain-manuals';

type Props = { params: Promise<{ slug: string }> };

export const dynamic = 'force-static';
export const revalidate = false;
export const dynamicParams = false;

export function generateStaticParams() {
  return GEARBOX_CARDS.map(card => ({ slug: card.slug }));
}

import { buildMetadata } from '@/lib/seo';
import { gearboxMetaDescription } from '../../../lib/meta-description';

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const card = findGearboxCard((await params).slug);
  if (!card) return { title: 'Nie znaleziono skrzyni', robots: { index: false, follow: false } };
  const title = `Skrzynia ${card.name} (RPO ${card.rpo}) GMT400 ${card.years} — przełożenia, płyn, diagnoza`;
  // Meta 130–160 znaków z pól karty; werdykt i pełny opis płynu na stronie bez zmian.
  const description = gearboxMetaDescription(card);
  return buildMetadata({
    title,
    description,
    alternates: { canonical: `https://www.gmt400.pl${gearboxCardHref(card)}` },
    openGraph: { type: 'article', locale: 'pl_PL', url: gearboxCardHref(card), title, description },
  }, { path: gearboxCardHref(card), type: 'website' });
}

export default async function GearboxCardPage({ params }: Props) {
  const card = findGearboxCard((await params).slug);
  if (!card) notFound();
  const parts = verifiedParts(card.partTokens);
  const figure = gearboxFigure(card);
  const schematics = gearboxSchematics(card);
  const manualTopics = gearboxManualTopics(card.slug);
  const related = card.relatedSlugs
    .map(slug => findGearboxCard(slug))
    .filter((c): c is NonNullable<typeof c> => c !== null);
  const electronic = card.slug === '4l60-e' || card.slug === '4l80-e';
  const faultNotes = GEARBOX_FAULT_NOTES[card.slug] ?? [];
  const fluidRows = gearboxFluidRows(card.slug);
  const torqueRows = GEARBOX_TORQUE_ROWS[card.slug] ?? [];
  const models = modelsForGearbox(card.slug, card.years);
  const pairedEngines = enginesForGearbox(card.slug).flatMap(pairing => {
    const engine = findEngineCard(pairing.slug);
    return engine ? [{ engine, note: pairing.note }] : [];
  });

  const fluidLinks = [
    {
      label: card.kind === 'automat' ? 'Pojemności skrzyń automatycznych' : 'Pojemności skrzyń ręcznych',
      href: card.kind === 'automat' ? '/pojemnosci#automat' : '/pojemnosci#manual',
    },
    { label: 'Momenty dokręcania', href: '/momenty-dokrecania' },
    ...(card.kind === 'automat'
      ? [{ label: 'DIY: wymiana filtra ATF', href: '/diy/wymiana-filtra-atf' }]
      : []),
  ];

  const faqItems = [
    {
      question: `Jak rozpoznać skrzynię ${card.name} w GMT400?`,
      answer: `${card.recognition} Potwierdź kod RPO na naklejce Service Parts Identification w schowku albo dekoderem VIN.`,
    },
    {
      question: `Jaki płyn do skrzyni ${card.name}?`,
      answer: `${card.fluid}. Pojemność sprawdź w tabeli pojemności dla swojego rocznika i wersji — sprawdź w swoim aucie / manualu.`,
    },
    ...(electronic
      ? [{
          question: `Czy ${card.name} ma stałe punkty zmiany biegów?`,
          answer: 'Nie — w GMT400 zmianami steruje PCM na podstawie obciążenia, prędkości i pozycji gazu. Szczegóły i szybką diagnozę opisuje strona punktów zmiany biegów 4L60-E i 4L80-E.',
        }]
      : []),
    ...(GEARBOX_FAQ_EXTRA[card.slug] ?? []),
  ];

  return (
    <div className="mx-auto min-h-screen max-w-5xl bg-transparent px-4 py-6 pb-28 text-white sm:px-5 sm:py-10">
      <Breadcrumbs
        items={[
          { href: '/silniki', label: 'Silniki i skrzynie' },
          { href: '/skrzynie', label: 'Skrzynie biegów' },
          { label: card.name },
        ]}
      />

      <header className="premium-card mt-3 grid gap-5 p-4 sm:p-6 lg:grid-cols-[minmax(0,1fr)_420px]">
        <div>
        <p className="text-xs font-semibold uppercase tracking-widest text-silver-400">Karta skrzyni GMT400</p>
        <h1 className="mt-1 text-3xl font-bold sm:text-4xl">Skrzynia {card.name}</h1>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-neutral-200">
          <span className="font-semibold text-white">Krótka odpowiedź:</span> {card.verdict}
        </p>
        <div className="mt-3">
          <EntryBadges
            label={`Najważniejsze dane skrzyni ${card.name}`}
            badges={[
              { label: `RPO: ${card.rpo}`, tone: 'accent' },
              { label: `Lata: ${card.years}`, tone: 'accent' },
              { label: card.kindLabel },
              { label: card.aka },
            ]}
          />
        </div>
        </div>
        {figure ? (
          <CardFigure figure={figure} />
        ) : hasSchematic(card.slug) ? (
          <PowertrainSchematic slug={card.slug} />
        ) : (
          <TypographicTile icon="gear" big={card.rpo} small={`${card.name} · ${card.years}`} />
        )}
      </header>

      <section aria-labelledby="dane-title" className="rounded-xl border border-white/10 bg-[var(--surface)] mt-8 p-4 sm:p-6">
        <SectionHeading id="dane-title" icon="specs">Dane techniczne i przełożenia</SectionHeading>
        <SpecTable
          caption={`Dane skrzyni ${card.name}: RPO, lata, typ, płyn i przełożenia biegów`}
          rows={[
            ['Skrzynia', `${card.name} (${card.aka})`],
            ['Kod RPO', card.rpo],
            ['Lata produkcji', card.years],
            ['Typ', card.kindLabel],
            ['Płyn / olej', card.fluid],
            ...card.ratios.map(([gear, ratio]): [string, string] => [`Przełożenie: bieg ${gear}`, ratio]),
          ]}
        />
        {card.ratiosNote && <p className="mt-2 text-sm text-neutral-300">{card.ratiosNote}</p>}
        {GEARBOX_NOTES[card.slug] && <p className="mt-2 text-sm text-neutral-300">{GEARBOX_NOTES[card.slug]}</p>}
      </section>

      {manualTopics.length > 0 && (
        <CollapsibleSection id="manuale-title" icon="gear" title="Budowa, rozpoznanie i diagnostyka ze źródeł">
          <p className="mt-1 text-sm text-neutral-300">
            Tematy z manuali GM, przewodnika technicznego 4L80-E i katalogów części (dokument i strona
            przy każdej wartości), własnymi słowami. Dane spoza dokumentów GM są oznaczone jako
            źródło wtórne do weryfikacji.
          </p>
          <ManualTopicList topics={manualTopics} />
        </CollapsibleSection>
      )}

      <section aria-labelledby="modele-title" className="mt-8">
        <SectionHeading id="modele-title" icon="modele">Modele z tą skrzynią</SectionHeading>
        <p className="mt-1 text-sm text-neutral-300">
          Typowe zastosowania wg nadwozia i serii; dostępność zależy od silnika, GVWR i rynku.
          W konkretnym aucie decyduje kod RPO {card.rpo} na naklejce w schowku — po swapach potwierdzaj fizycznie (misa, śruby, złącza).
        </p>
        <ul className="mt-3 grid gap-2 sm:grid-cols-2">
          {models.map(m => (
            <li key={m.body.id}>
              <Link
                href={m.href}
                aria-label={`${m.body.name}, skrzynia ${card.name} w latach ${m.years}`}
                className="flex min-h-11 items-center justify-between gap-3 rounded-xl border border-white/10 bg-neutral-950 px-4 py-3 text-sm text-neutral-100 hover:border-silver-600/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-silver-400"
              >
                <span>
                  <span className="font-medium">{m.body.name}</span>
                  <span className="block text-xs text-neutral-400">ta skrzynia: {m.years} · {m.note}</span>
                </span>
                <span aria-hidden="true" className="text-silver-400">→</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="silniki-title" className="mt-8">
        <SectionHeading id="silniki-title" icon="engine">Silniki parowane z tą skrzynią</SectionHeading>
        <p className="mt-1 text-sm text-neutral-300">
          Typowe parowania fabryczne; nie każda kombinacja występowała w każdym nadwoziu i roczniku.
        </p>
        <ul className="mt-3 grid gap-2 sm:grid-cols-2">
          {pairedEngines.map(({ engine, note }) => (
            <li key={engine.slug}>
              <Link
                href={engineCardHref(engine)}
                aria-label={`Karta silnika ${engine.spec.name}, RPO ${engine.spec.rpo}`}
                className="flex min-h-11 items-center justify-between gap-3 rounded-xl border border-white/10 bg-neutral-950 px-4 py-3 text-sm text-neutral-100 hover:border-silver-600/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-silver-400"
              >
                <span>
                  <span className="font-medium">{engine.spec.name} (RPO {engine.spec.rpo})</span>
                  <span className="block text-xs text-neutral-400">{note}</span>
                </span>
                <span aria-hidden="true" className="text-silver-400">→</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <CollapsibleSection id="usterki-title" icon="usterki" title="Typowe usterki i diagnoza">
        <p className="mt-1 text-sm text-neutral-300">
          Objaw → przyczyna → co sprawdzić. Zacznij od poziomu i koloru płynu oraz kodów błędów —
          dopiero potem podejrzewaj mechanikę skrzyni. Opisy z forum są oznaczone jako doświadczenie użytkowników.
        </p>
        <FaultNoteList notes={faultNotes} />
        <CardLinkList links={[...card.faults, ...(GEARBOX_EXTRA_LINKS[card.slug] ?? [])]} />
      </CollapsibleSection>

      <section aria-labelledby="plyny-title" className="mt-8">
        <SectionHeading id="plyny-title" icon="fluid">Płyn, pojemności i momenty</SectionHeading>
        <p className="mt-1 text-sm text-neutral-300">
          Specyfikacje i pojemności z dokumentów GM (dokument i strona przy wartości).
          Dolewaj stopniowo i sprawdzaj poziom w swoim aucie — pojemności są przybliżone.
        </p>
        <FluidValueList rows={[...fluidRows, ...torqueRows]} />
        <CardLinkList links={fluidLinks} />
      </section>

      <CollapsibleSection id="czesci-title" icon="tools" title="Zweryfikowane części">
        <p className="mt-1 text-sm text-neutral-300">
          Tylko numery ze statusem „potwierdzone” / „poprawione wg źródła” z katalogu części gmt400.pl.
          Zawsze sprawdź po VIN / RPO i roczniku.
        </p>
        <VerifiedPartsList
          parts={parts}
          emptyNote={card.slug === 'nv3500'
            ? 'Brak numerów części NV3500 z katalogów GM 1988–1993: katalogi nie używają nazwy NV3500, a kod RPO MG5 obejmuje wcześniej HM290/Getrag, więc nie da się jednoznacznie przypisać numerów do NV3500. Nie zgadujemy — dobieraj po VIN, roczniku i tabliczce skrzyni.'
            : undefined}
        />
      </CollapsibleSection>

      <section aria-labelledby="schematy-title" className="mt-8">
        <SectionHeading id="schematy-title" icon="schematy">Schematy dla tej skrzyni</SectionHeading>
        {schematics.length ? (
          <CardLinkList links={schematics} />
        ) : (
          <p className="mt-3 text-sm text-neutral-300">
            Brak schematu tej skrzyni w repo — do zweryfikowania. Zobacz wszystkie{' '}
            <Link href="/schematy" className="inline-flex min-h-11 items-center rounded px-1 font-semibold text-silver-300 underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-silver-400">
              schematy GMT400
            </Link>.
          </p>
        )}
      </section>

      <section aria-labelledby="rozpoznanie-title" className="rounded-xl border border-white/10 bg-[var(--surface)] mt-8 p-4 sm:p-6">
        <SectionHeading id="rozpoznanie-title" icon="vin">Jak rozpoznać tę skrzynię</SectionHeading>
        <p className="mt-2 max-w-[68ch] text-sm leading-relaxed text-neutral-200">{card.recognition}</p>
        <p className="mt-2 text-sm leading-relaxed text-neutral-300">
          Kod RPO znajdziesz na naklejce Service Parts Identification w schowku. Znaczenie kodów:{' '}
          <Link href="/narzedzia/rpo" className="inline-flex min-h-11 items-center rounded-md border border-white/15 bg-[var(--surface-strong)] px-3 font-semibold text-neutral-100 hover:border-amber-400/50">dekoder RPO</Link>{' '}
          <Link href="/vin" className="inline-flex min-h-11 items-center rounded-md border border-white/15 bg-[var(--surface-strong)] px-3 font-semibold text-neutral-100 hover:border-amber-400/50">dekoder VIN</Link>
        </p>
        <p className="mt-3 rounded-lg border border-amber-500/40 bg-amber-500/10 p-3 text-sm text-amber-100">⚠ {CHECK_NOTE}</p>
      </section>

      <FAQ items={faqItems} title={`Pytania o skrzynię ${card.name}`} />

      <CardSources sources={card.sources} />

      {related.length > 0 && (
        <section aria-labelledby="powiazane-title" className="mt-8">
          <SectionHeading id="powiazane-title" icon="grid">Powiązane karty skrzyń</SectionHeading>
          <ul className="mt-3 grid gap-3 sm:grid-cols-2">
            {related.map(rel => (
              <li key={rel.slug}>
                <Link
                  href={gearboxCardHref(rel)}
                  aria-label={`Karta skrzyni ${rel.name}, RPO ${rel.rpo}`}
                  className="premium-card block h-full min-h-11 p-4 hover:border-silver-600/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-silver-400"
                >
                  <span className="font-semibold text-white">{rel.name}</span>
                  <span className="mt-2 block">
                    <EntryBadges
                      label={`Dane skrzyni ${rel.name}`}
                      badges={[{ label: `RPO: ${rel.rpo}`, tone: 'accent' }, { label: `Lata: ${rel.years}` }, { label: rel.kindLabel }]}
                    />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-4 flex flex-wrap gap-2">
            <Link href="/silniki" className="inline-flex min-h-11 items-center rounded-md border border-white/15 px-4 text-sm text-neutral-200 hover:border-silver-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-silver-400">
              ← Wszystkie silniki i skrzynie
            </Link>
            <Link href="/skrzynie" className="inline-flex min-h-11 items-center rounded-md border border-white/15 px-4 text-sm text-neutral-200 hover:border-silver-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-silver-400">
              Punkty zmiany biegów 4L60-E i 4L80-E
            </Link>
          </p>
        </section>
      )}
    </div>
  );
}
