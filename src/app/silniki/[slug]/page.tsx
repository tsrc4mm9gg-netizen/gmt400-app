import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Breadcrumbs from '../../ui/Breadcrumbs';
import EntryBadges from '../../ui/EntryBadges';
import FAQ from '../../ui/FAQ';
import { CardFigure, CardLinkList, CardSources, CollapsibleSection, FaultNoteList, FluidValueList, ManualTopicList, SectionHeading, SpecTable, TypographicTile, VerifiedPartsList } from '../../ui/PowertrainSections';
import { PowertrainSchematic, hasSchematic } from '../../ui/PowertrainSchematic';
import {
  ENGINE_CARDS, bodyLabel, engineCardHref, engineSources, findEngineCard, findGearboxCard,
  engineFigure, engineSchematics, gearboxCardHref, modelsForEngine, verifiedParts,
} from '../../../lib/powertrain-cards';
import {
  ENGINE_EXTRA_LINKS, ENGINE_FAQ_EXTRA, ENGINE_FAULT_NOTES, ENGINE_GEARBOXES, ENGINE_MODEL_NOTES,
  ENGINE_TORQUE_ROWS, ENGINE_VIN_CHAR, engineFluidRows, engineServiceParts,
} from '../../../lib/powertrain-extra';
import { MECH_EARLY_SOURCE, mechEarlyForRpos } from '../../../lib/engine-mech-early';
import { MECH_SOURCE, mechForRpos } from '../../../lib/engine-mech-1998';
import { CHECK_NOTE } from '../../../lib/verified-specs';
import { engineManualTopics } from '../../../lib/powertrain-manuals';

type Props = { params: Promise<{ slug: string }> };

export const dynamic = 'force-static';
export const revalidate = false;
export const dynamicParams = false;

export function generateStaticParams() {
  return ENGINE_CARDS.map(card => ({ slug: card.slug }));
}

import { buildMetadata } from '@/lib/seo';
import { engineMetaDescription } from '../../../lib/meta-description';

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const card = findEngineCard((await params).slug);
  if (!card) return { title: 'Nie znaleziono silnika', robots: { index: false, follow: false } };
  const title = `Silnik ${card.spec.name} (RPO ${card.spec.rpo}) GMT400 ${card.spec.years} — moc, modele, usterki, części`;
  // Meta 130–160 znaków z pól karty; werdykt na stronie zostaje bez zmian.
  const description = engineMetaDescription(card);
  return buildMetadata({
    title,
    description,
    alternates: { canonical: `https://www.gmt400.pl${engineCardHref(card)}` },
    openGraph: { type: 'article', locale: 'pl_PL', url: engineCardHref(card), title, description },
  }, { path: engineCardHref(card), type: 'website' });
}

export default async function EngineCardPage({ params }: Props) {
  const card = findEngineCard((await params).slug);
  if (!card) notFound();
  const { spec } = card;
  const mech = mechForRpos([spec.rpo]);
  const mechEarly = mechEarlyForRpos([spec.rpo]);
  const faultNotes = ENGINE_FAULT_NOTES[card.slug] ?? [];
  const fluidRows = engineFluidRows(card.slug);
  const torqueRows = ENGINE_TORQUE_ROWS[card.slug] ?? [];
  const serviceParts = engineServiceParts(card.slug);
  const pairedGearboxes = (ENGINE_GEARBOXES[card.slug] ?? []).flatMap(pairing => {
    const gearbox = findGearboxCard(pairing.slug);
    return gearbox ? [{ gearbox, note: pairing.note }] : [];
  });
  const models = modelsForEngine(card);
  const parts = verifiedParts(card.partTokens);
  const figure = engineFigure(card);
  const schematics = engineSchematics(card);
  const manualTopics = engineManualTopics(card.slug);
  const related = card.relatedSlugs
    .map(slug => findEngineCard(slug))
    .filter((c): c is NonNullable<typeof c> => c !== null);

  const fluidLinks = [
    { label: 'Pojemność oleju silnikowego', href: '/pojemnosci#olej', hint: 'ile oleju z filtrem dla tego silnika' },
    { label: 'Pojemność układu chłodzenia', href: '/pojemnosci#chlodzenie' },
    { label: 'Momenty dokręcania', href: '/momenty-dokrecania' },
    ...(card.fuel === 'benzyna' ? [{ label: 'Świece zapłonowe i przerwa', href: '/swiece' }] : []),
  ];

  const faqItems = [
    {
      question: `Jak rozpoznać silnik ${spec.name} w GMT400?`,
      answer: `${card.recognition} Potwierdź kod RPO na naklejce Service Parts Identification w schowku albo dekoderem VIN.`,
    },
    {
      question: `Jaką moc ma ${spec.name} (RPO ${spec.rpo})?`,
      answer: `${spec.output}, lata ${spec.years}.${spec.note ? ` ${spec.note}.` : ''} Wartość zależy od rocznika i wersji — sprawdź w swoim aucie / manualu.`,
    },
    {
      question: `W jakich modelach występował ${spec.name}?`,
      answer: models.length
        ? models.map(m => `${m.body.name} (${m.years})`).join(', ') + '. Dostępność zależy od serii (1500/2500/3500), GVWR i rynku.'
        : 'Do zweryfikowania — potwierdź kodem RPO z naklejki w schowku.',
    },
    ...(ENGINE_FAQ_EXTRA[card.slug] ?? []),
  ];

  return (
    <div className="mx-auto min-h-screen max-w-5xl bg-transparent px-4 py-6 pb-28 text-white sm:px-5 sm:py-10">
      <Breadcrumbs items={[{ href: '/silniki', label: 'Silniki i skrzynie' }, { label: spec.name }]} />

      <header className="premium-card mt-3 grid gap-5 p-4 sm:p-6 lg:grid-cols-[minmax(0,1fr)_420px]">
        <div>
        <p className="text-xs font-semibold uppercase tracking-widest text-silver-400">Karta silnika GMT400</p>
        <h1 className="mt-1 text-3xl font-bold sm:text-4xl">Silnik {spec.name}</h1>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-neutral-200">
          <span className="font-semibold text-white">Krótka odpowiedź:</span> {card.verdict}
        </p>
        <div className="mt-3">
          <EntryBadges
            label={`Najważniejsze dane silnika ${spec.name}`}
            badges={[
              { label: `RPO: ${spec.rpo}`, tone: 'accent' },
              { label: `Lata: ${spec.years}`, tone: 'accent' },
              { label: spec.output },
              { label: card.fuelLabel },
              { label: card.feed },
            ]}
          />
        </div>
        </div>
        {figure ? (
          <CardFigure figure={figure} />
        ) : hasSchematic(card.slug) ? (
          <PowertrainSchematic slug={card.slug} />
        ) : (
          <TypographicTile icon="engine" big={spec.rpo} small={`${spec.name} · ${spec.years}`} />
        )}
      </header>

      <section aria-labelledby="dane-title" className="rounded-xl border border-white/10 bg-[var(--surface)] mt-8 p-4 sm:p-6">
        <SectionHeading id="dane-title" icon="specs">Dane techniczne</SectionHeading>
        <SpecTable
          caption={`Dane techniczne silnika ${spec.name}: RPO, lata, moc, paliwo i zasilanie`}
          rows={[
            ['Silnik', spec.name],
            ['Kod RPO', spec.rpo],
            ['8. znak VIN', ENGINE_VIN_CHAR[card.slug] ?? 'do zweryfikowania'],
            ['Lata produkcji', spec.years],
            ['Moc / moment', spec.output],
            ['Paliwo', card.fuelLabel],
            ['Zasilanie', card.feed],
            ...(spec.note ? [['Uwaga', spec.note] as [string, string]] : []),
          ]}
        />
        {mech.length > 0 && (
          <div className="mt-5" data-testid="engine-mech">
            <h2 className="text-lg font-semibold">Dane mechaniczne (instrukcja GM 1998)</h2>
            <p className="mt-1 text-sm text-neutral-300">
              Wybrane dane ogólne z tabel „Engine Mechanical Specifications” dla rocznika 1998 —
              w innych latach mogą się różnić.
            </p>
            <div className="mt-3 space-y-2">
              {mech.map(m => (
                <details key={m.rpo} className="rounded-xl border border-white/10 bg-neutral-950">
                  <summary className="flex min-h-11 cursor-pointer items-center justify-between gap-3 rounded-xl px-4 py-2 font-medium text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-silver-400">
                    {m.title}<span className="text-xs font-normal text-neutral-500">{m.pages}</span>
                  </summary>
                  <dl className="grid gap-x-4 gap-y-1 border-t border-white/10 px-4 py-3 text-sm sm:grid-cols-[minmax(0,14rem)_1fr]">
                    {m.rows.map(([k, v]) => (
                      <div key={k} className="contents">
                        <dt className="text-neutral-400">{k}</dt>
                        <dd className="mb-1 text-neutral-100">{v}</dd>
                      </div>
                    ))}
                  </dl>
                  {m.note && <p className="border-t border-white/10 px-4 py-2 text-xs text-neutral-400">{m.note}</p>}
                </details>
              ))}
            </div>
            <p className="mt-2 text-xs text-neutral-400">Źródło: {MECH_SOURCE} (strony przy silniku).</p>
          </div>
        )}
        {mechEarly.length > 0 && (
          <div className="mt-5" data-testid="engine-mech-early">
            <h2 className="text-lg font-semibold">Dane mechaniczne (manuale GM 1988 / 1994)</h2>
            <p className="mt-1 text-sm text-neutral-300">
              Wybrane dane ogólne z tabel „Engine Specifications” — w innych latach mogą się różnić.
            </p>
            <div className="mt-3 space-y-2">
              {mechEarly.map(m => (
                <details key={m.rpo} className="rounded-xl border border-white/10 bg-neutral-950">
                  <summary className="flex min-h-11 cursor-pointer items-center justify-between gap-3 rounded-xl px-4 py-2 font-medium text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-silver-400">
                    {m.title}<span className="text-xs font-normal text-neutral-500">{m.pages}</span>
                  </summary>
                  <dl className="grid gap-x-4 gap-y-1 border-t border-white/10 px-4 py-3 text-sm sm:grid-cols-[minmax(0,14rem)_1fr]">
                    {m.rows.map(([k, v]) => (
                      <div key={k} className="contents">
                        <dt className="text-neutral-400">{k}</dt>
                        <dd className="mb-1 text-neutral-100">{v}</dd>
                      </div>
                    ))}
                  </dl>
                  {m.note && <p className="border-t border-white/10 px-4 py-2 text-xs text-neutral-400">{m.note}</p>}
                </details>
              ))}
            </div>
            <p className="mt-2 text-xs text-neutral-400">Źródło: {MECH_EARLY_SOURCE}.</p>
          </div>
        )}
      </section>

      {manualTopics.length > 0 && (
        <CollapsibleSection id="manuale-title" icon="specs" title="Budowa, dane i diagnostyka z manuali GM">
          <p className="mt-1 text-sm text-neutral-300">
            Tematy z manuali i katalogów GM (dokument i strona przy każdej wartości), własnymi słowami —
            bez kopii tabel ani skanów. Błędy druku manuali i źródła wtórne są oznaczone wprost.
          </p>
          <ManualTopicList topics={manualTopics} />
        </CollapsibleSection>
      )}

      <section aria-labelledby="modele-title" className="mt-8">
        <SectionHeading id="modele-title" icon="modele">Modele z tym silnikiem</SectionHeading>
        <p className="mt-1 text-sm text-neutral-300">
          Typowe opcje wg nadwozia; dostępność zależy od serii (1500/2500/3500), GVWR i rynku.
        </p>
        {models.length ? (
          <ul className="mt-3 grid gap-2 sm:grid-cols-2">
            {models.map(m => (
              <li key={m.body.id}>
                <Link
                  href={m.href}
                  aria-label={`${m.body.name}, silnik ${spec.name} w latach ${m.years}`}
                  className="flex min-h-11 items-center justify-between gap-3 rounded-xl border border-white/10 bg-neutral-950 px-4 py-3 text-sm text-neutral-100 hover:border-silver-600/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-silver-400"
                >
                  <span>
                    <span className="font-medium">{bodyLabel(m)}</span>
                    <span className="block text-xs text-neutral-400">ten silnik: {m.years}</span>
                  </span>
                  <span aria-hidden="true" className="text-silver-400">→</span>
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-3 text-sm text-neutral-300">Do zweryfikowania — potwierdź kodem RPO z naklejki w schowku.</p>
        )}
        {ENGINE_MODEL_NOTES[card.slug] && (
          <p className="mt-3 text-sm leading-relaxed text-neutral-300">{ENGINE_MODEL_NOTES[card.slug]}</p>
        )}
      </section>

      <section aria-labelledby="skrzynie-title" className="mt-8">
        <SectionHeading id="skrzynie-title" icon="gear">Skrzynie parowane z tym silnikiem</SectionHeading>
        <p className="mt-1 text-sm text-neutral-300">
          Typowe zastosowania fabryczne zależnie od serii (1500/2500/3500), GVWR i rocznika — w konkretnym aucie decyduje kod RPO skrzyni na naklejce w schowku.
        </p>
        <ul className="mt-3 grid gap-2 sm:grid-cols-2">
          {pairedGearboxes.map(({ gearbox, note }) => (
            <li key={gearbox.slug}>
              <Link
                href={gearboxCardHref(gearbox)}
                aria-label={`Karta skrzyni ${gearbox.name}, RPO ${gearbox.rpo}`}
                className="flex min-h-11 items-center justify-between gap-3 rounded-xl border border-white/10 bg-neutral-950 px-4 py-3 text-sm text-neutral-100 hover:border-silver-600/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-silver-400"
              >
                <span>
                  <span className="font-medium">{gearbox.name} (RPO {gearbox.rpo})</span>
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
          Objaw → przyczyna → co sprawdzić. Opisy z forum gmt400.com są oznaczone jako doświadczenie
          użytkowników, nie źródło GM; wartości liczbowe weryfikuj w manualu swojego rocznika.
        </p>
        <FaultNoteList notes={faultNotes} />
        <CardLinkList links={[...card.faults, ...(ENGINE_EXTRA_LINKS[card.slug] ?? [])]} />
      </CollapsibleSection>

      <section aria-labelledby="plyny-title" className="mt-8">
        <SectionHeading id="plyny-title" icon="fluid">Płyny, pojemności i momenty</SectionHeading>
        <p className="mt-1 text-sm text-neutral-300">
          Wartości z dokumentów GM (dokument i strona przy każdej wartości). Pojemności są przybliżone —
          po wymianie zawsze sprawdź bagnetem / poziomem w swoim aucie.
        </p>
        <FluidValueList rows={[...fluidRows, ...torqueRows]} />
        <CardLinkList links={fluidLinks} />
      </section>

      <CollapsibleSection id="czesci-title" icon="tools" title="Zweryfikowane części">
        <p className="mt-1 text-sm text-neutral-300">
          Tylko numery ze statusem „potwierdzone” / „poprawione wg źródła” z katalogu części gmt400.pl.
          Zawsze sprawdź po VIN / RPO i roczniku.
        </p>
        <VerifiedPartsList parts={parts} />
        {serviceParts.length > 0 && (
          <>
            <h2 className="mt-5 text-lg font-semibold">Części eksploatacyjne wg GM</h2>
            <p className="mt-1 text-sm text-neutral-300">Numery AC z tabel instrukcji GM dla tego silnika (filtr oleju/powietrza/paliwa, świece, PCV) — sprawdź rocznik i wariant.</p>
            <FluidValueList rows={serviceParts} />
          </>
        )}
      </CollapsibleSection>

      <section aria-labelledby="schematy-title" className="mt-8">
        <SectionHeading id="schematy-title" icon="schematy">Schematy dla tego silnika</SectionHeading>
        <CardLinkList links={schematics} />
      </section>

      <section aria-labelledby="rozpoznanie-title" className="rounded-xl border border-white/10 bg-[var(--surface)] mt-8 p-4 sm:p-6">
        <SectionHeading id="rozpoznanie-title" icon="vin">Jak rozpoznać ten silnik</SectionHeading>
        <p className="mt-2 max-w-[68ch] text-sm leading-relaxed text-neutral-200">{card.recognition}</p>
        <p className="mt-2 text-sm leading-relaxed text-neutral-300">
          Kod RPO znajdziesz na naklejce Service Parts Identification w schowku. Znaczenie kodów:{' '}
          <Link href="/narzedzia/rpo" className="inline-flex min-h-11 items-center rounded-md border border-white/15 bg-[var(--surface-strong)] px-3 font-semibold text-neutral-100 hover:border-amber-400/50">dekoder RPO</Link>{' '}
          <Link href="/vin" className="inline-flex min-h-11 items-center rounded-md border border-white/15 bg-[var(--surface-strong)] px-3 font-semibold text-neutral-100 hover:border-amber-400/50">dekoder VIN</Link>
        </p>
        <p className="mt-3 rounded-lg border border-amber-500/40 bg-amber-500/10 p-3 text-sm text-amber-100">⚠ {CHECK_NOTE}</p>
      </section>

      <FAQ items={faqItems} title={`Pytania o silnik ${spec.name}`} />

      <CardSources sources={engineSources(card)} />

      {related.length > 0 && (
        <section aria-labelledby="powiazane-title" className="mt-8">
          <SectionHeading id="powiazane-title" icon="grid">Powiązane karty silników</SectionHeading>
          <ul className="mt-3 grid gap-3 sm:grid-cols-2">
            {related.map(rel => (
              <li key={rel.slug}>
                <Link
                  href={engineCardHref(rel)}
                  aria-label={`Karta silnika ${rel.spec.name}, RPO ${rel.spec.rpo}`}
                  className="premium-card block h-full min-h-11 p-4 hover:border-silver-600/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-silver-400"
                >
                  <span className="font-semibold text-white">{rel.spec.name}</span>
                  <span className="mt-2 block">
                    <EntryBadges
                      label={`Dane silnika ${rel.spec.name}`}
                      badges={[{ label: `RPO: ${rel.spec.rpo}`, tone: 'accent' }, { label: `Lata: ${rel.spec.years}` }, { label: rel.spec.output }]}
                    />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-4">
            <Link href="/silniki" className="inline-flex min-h-11 items-center rounded-md border border-white/15 px-4 text-sm text-neutral-200 hover:border-silver-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-silver-400">
              ← Wszystkie silniki i skrzynie
            </Link>
          </p>
        </section>
      )}
    </div>
  );
}
