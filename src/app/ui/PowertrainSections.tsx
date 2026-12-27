import Link from 'next/link';
import Image from 'next/image';
import type { ReactNode } from 'react';
import { IconTile, type CategoryIconName } from './CategoryIcon';
import type { MediaFigure } from '../../lib/powertrain-cards';
import PartLink from './PartLink';
import { STATUS_LABEL, type Part } from '../../lib/parts-catalog';
import type { CardLink, CardSource } from '../../lib/powertrain-cards';

/** Lista linków do istniejących tras (diagnoza, kody, DIY) — cele dotykowe min. 44 px. */
export function CardLinkList({ links }: { links: CardLink[] }) {
  return (
    <ul className="mt-3 grid gap-2 sm:grid-cols-2">
      {links.map(link => (
        <li key={link.href + link.label}>
          <Link
            href={link.href}
            className="flex min-h-11 items-center justify-between gap-3 rounded-xl border border-white/10 bg-neutral-950 px-4 py-3 text-sm text-neutral-100 hover:border-silver-600/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-silver-400"
          >
            <span>
              <span className="font-medium">{link.label}</span>
              {link.hint && <span className="block text-xs text-neutral-400">{link.hint}</span>}
            </span>
            <span aria-hidden="true" className="text-silver-400">→</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

/** Zweryfikowane części z katalogu (status potwierdzone/poprawione) z linkiem PartLink. */
export function VerifiedPartsList({ parts, emptyNote }: { parts: Part[]; emptyNote?: string }) {
  if (!parts.length) {
    return (
      <p className="mt-3 text-sm text-neutral-300">
        {emptyNote ?? 'Brak zweryfikowanych numerów części dla tej karty w katalogu gmt400.pl — do zweryfikowania po VIN / RPO.'}
      </p>
    );
  }
  return (
    <ul className="mt-3 grid gap-2 lg:grid-cols-2">
      {parts.map(part => {
        const token = part.oem.split(' ').pop() ?? part.oem;
        return (
          <li key={part.oem + part.nazwa} className="rounded-xl border border-white/10 bg-neutral-950 px-4 py-3 text-sm">
            <span className="font-medium text-neutral-100">{part.nazwa}: </span>
            <PartLink partNumber={token} />
            <span className="ml-2 text-xs text-silver-300">{STATUS_LABEL[part.status]}</span>
            <span className="mt-1 block text-xs leading-relaxed text-neutral-400">{part.model}. {part.opis}</span>
          </li>
        );
      })}
    </ul>
  );
}

/** Źródła karty; kopie osób trzecich są opisane wprost w etykiecie. */
export function CardSources({ sources }: { sources: CardSource[] }) {
  return (
    <p className="mt-3 text-xs leading-relaxed text-neutral-400">
      Źródła:{' '}
      {sources.map((source, i) => (
        <span key={source.label}>
          {i > 0 && ' · '}
          {source.url ? (
            <a
              href={source.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center rounded px-1 font-medium text-silver-300 underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-silver-400"
            >
              {source.label}
            </a>
          ) : (
            source.label
          )}
        </span>
      ))}
    </p>
  );
}

/** Tabela danych technicznych (ciemna powierzchnia wg DESIGN.md). */
export function SpecTable({ caption, rows }: { caption: string; rows: [string, string][] }) {
  return (
    <div className="mt-3 overflow-x-auto rounded-lg border border-white/10 bg-[var(--surface-strong)]">
      <table className="w-full text-left text-sm">
        <caption className="sr-only">{caption}</caption>
        <tbody>
          {rows.map(([key, value]) => (
            <tr key={key} className="border-t border-white/10 align-top first:border-t-0">
              <th scope="row" className="w-2/5 break-words p-2.5 font-semibold text-neutral-200 sm:p-3">{key}</th>
              <td className="tech-num break-words p-2.5 text-neutral-100 sm:p-3">{value}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}


/** Nagłówek sekcji tematycznej karty z ikoną kategorii. */
export function SectionHeading({ id, icon, children }: { id: string; icon: CategoryIconName; children: ReactNode }) {
  return (
    <h2 id={id} className="flex items-center gap-3 text-2xl font-semibold">
      <IconTile name={icon} />
      {children}
    </h2>
  );
}

/**
 * Grafika karty z istniejących zasobów repo: podpis poglądowy + autor, licencja
 * i źródło widoczne przy zdjęciu (zasada z entry-media.ts / topic-photos.ts).
 */
export function CardFigure({ figure }: { figure: MediaFigure }) {
  return (
    <figure className="overflow-hidden rounded-2xl border border-white/10 bg-neutral-950">
      <Image
        src={figure.src}
        alt={figure.alt}
        width={figure.width}
        height={figure.height}
        sizes="(max-width: 640px) 100vw, 480px"
        className="aspect-[4/3] h-auto w-full object-cover"
      />
      <figcaption className="px-4 py-3 text-xs leading-relaxed text-neutral-400">
        {figure.caption}
        {figure.credit && (
          <span className="mt-1 block">
            Autor: {figure.credit.author} · Licencja:{' '}
            {figure.credit.licenceUrl ? (
              <a href={figure.credit.licenceUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center rounded px-1 font-medium text-silver-300 underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-silver-400">
                {figure.credit.licence}
              </a>
            ) : (
              figure.credit.licence
            )}{' '}
            · Źródło:{' '}
            <a href={figure.credit.sourceUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center rounded px-1 font-medium text-silver-300 underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-silver-400">
              {figure.credit.sourceLabel}
            </a>
          </span>
        )}
        {figure.basis && <span className="mt-1 block">Podstawa rysunku: {figure.basis}</span>}
      </figcaption>
    </figure>
  );
}

/**
 * Kafelek typograficzny zamiast zdjęcia, gdy w repo brak grafiki o potwierdzonej
 * licencji dla tej karty — duża typografia RPO + ikona, bez wymyślonego zdjęcia.
 */
export function TypographicTile({ icon, big, small }: { icon: CategoryIconName; big: string; small: string }) {
  return (
    <div
      data-testid="typographic-tile"
      className="flex aspect-[4/3] w-full flex-col items-center justify-center gap-2 rounded-lg border border-white/10 bg-[#0c1b30] p-6 text-center"
    >
      <IconTile name={icon} />
      <span className="tech-num break-words font-mono text-4xl font-bold tracking-tight text-white tabular-nums sm:text-5xl">{big}</span>
      <span className="text-sm text-neutral-300">{small}</span>
      <span className="tech-num font-mono text-[11px] font-bold tracking-[0.18em] text-[#a9bcd4]">KARTA TECHNICZNA GMT400</span>
    </div>
  );
}

/**
 * Sekcja tematyczna zwijana (details/summary): treść jest w HTML od razu,
 * właściciel karty może ją zwinąć. Domyślnie otwarta — kompletność na wierzchu.
 */
export function CollapsibleSection({
  id, icon, title, children,
}: { id: string; icon: CategoryIconName; title: string; children: ReactNode }) {
  return (
    <section aria-labelledby={id} className="mt-8">
      <details open className="premium-card p-4 sm:p-5">
        <summary className="flex min-h-11 cursor-pointer list-none items-center gap-3 rounded-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-silver-400 [&::-webkit-details-marker]:hidden">
          <IconTile name={icon} />
          <h2 id={id} className="text-2xl font-semibold">{title}</h2>
          <span aria-hidden="true" className="ml-auto text-silver-400">▾</span>
        </summary>
        <div className="mt-2">{children}</div>
      </details>
    </section>
  );
}

import type { FaultNote, FluidRow } from '../../lib/powertrain-extra';

/** Typowe usterki z opisem objaw → przyczyna → co sprawdzić + link i źródło. */
export function FaultNoteList({ notes }: { notes: FaultNote[] }) {
  return (
    <ul className="mt-3 grid gap-3 lg:grid-cols-2">
      {notes.map(note => (
        <li key={note.title} className="rounded-2xl border border-white/10 bg-neutral-950 p-4 text-sm leading-relaxed">
          <h3 className="font-semibold text-white">{note.title}</h3>
          <p className="mt-2 text-neutral-300"><span className="font-medium text-silver-300">Objaw:</span> {note.symptom}</p>
          <p className="mt-1 text-neutral-300"><span className="font-medium text-silver-300">Przyczyna:</span> {note.cause}</p>
          <p className="mt-1 text-neutral-300"><span className="font-medium text-silver-300">Co sprawdzić:</span> {note.check}</p>
          <p className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1">
            <Link href={note.href} className="inline-flex min-h-11 items-center rounded-md border border-white/15 px-3 font-medium text-neutral-100 hover:border-silver-600/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-silver-400">
              {note.hrefLabel} →
            </Link>
            {note.sourceUrl ? (
              <a href={note.sourceUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center rounded px-1 text-xs text-neutral-400 underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-silver-400">
                {note.sourceLabel}
              </a>
            ) : (
              <span className="text-xs text-neutral-500">{note.sourceLabel}</span>
            )}
          </p>
        </li>
      ))}
    </ul>
  );
}

/** Wartości płynów/pojemności/momentów na karcie, każda ze źródłem (dokument + strona). */
export function FluidValueList({ rows }: { rows: FluidRow[] }) {
  if (!rows.length) return null;
  return (
    <div className="mt-3 overflow-x-auto rounded-2xl border border-white/10 bg-neutral-950">
      <table className="w-full text-left text-sm">
        <tbody>
          {rows.map(row => (
            <tr key={row.label + row.value} className="border-t border-white/10 align-top first:border-t-0">
              <th scope="row" className="w-2/5 break-words p-3 font-medium text-neutral-300">{row.label}</th>
              <td className="break-words p-3 text-neutral-100">
                {row.value}
                <span className="mt-1 block text-xs text-neutral-500">Źródło: {row.source}</span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** Linki zwrotne do kart silników i skrzyń (diagnoza, pojemności, świece, schematy, DIY, usterki). */
export function PowertrainCardLinks() {
  const links: CardLink[] = [
    { label: 'Karty silników GMT400', href: '/silniki', hint: 'LB4, L35, L03, L30, L05, L31, L19, L29, diesle 6.2/6.5' },
    { label: 'Karta 5.7 Vortec L31', href: '/silniki/5-7-vortec-l31', hint: 'najpopularniejszy silnik GMT400' },
    { label: 'Karta 6.5 turbodiesel L56/L65', href: '/silniki/6-5-turbodiesel-l56-l65', hint: 'PMD, płyny, usterki' },
    { label: 'Karty skrzyń biegów', href: '/silniki#skrzynie-title', hint: 'TH400, 700R4, 4L60-E, 4L80-E, SM465, NV3500, NV4500' },
    { label: 'Karta 4L60-E', href: '/skrzynie/4l60-e', hint: 'przełożenia, płyn, typowe usterki' },
    { label: 'Karta NV4500', href: '/skrzynie/nv4500', hint: 'tylko Syntorq LT — jaki płyn i ile' },
  ];
  return (
    <section aria-labelledby="karty-silnikow-title" className="mt-8">
      <SectionHeading id="karty-silnikow-title" icon="engine">Karty silników i skrzyń</SectionHeading>
      <p className="mt-1 text-sm text-neutral-300">
        Dane, modele, parowanie silnik↔skrzynia, płyny, typowe usterki i zweryfikowane części per silnik i skrzynia.
      </p>
      <CardLinkList links={links} />
    </section>
  );
}

import type { ManualTopic } from '../../lib/powertrain-manuals';

/**
 * Tematy z manuali/katalogów GM: osobne kafelki tematyczne z tabelami i listami,
 * każda wartość ze źródłem (dokument i strona). Źródła wtórne są oznaczone w treści.
 */
export function ManualTopicList({ topics }: { topics: ManualTopic[] }) {
  if (!topics.length) return null;
  return (
    <div data-testid="manual-topics" className="mt-3 grid items-start gap-3 lg:grid-cols-2">
      {topics.map(topic => (
        <details key={topic.id} open className="rounded-2xl border border-white/10 bg-neutral-950">
          <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 rounded-2xl px-4 py-3 font-semibold text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-silver-400 [&::-webkit-details-marker]:hidden">
            {topic.title}
            <span aria-hidden="true" className="text-silver-400">▾</span>
          </summary>
          <div className="border-t border-white/10 px-4 py-3 text-sm leading-relaxed">
            {topic.intro && <p className="text-neutral-300">{topic.intro}</p>}
            {topic.rows && topic.rows.length > 0 && (
              <div className="mt-2 overflow-x-auto rounded-xl border border-white/10">
                <table className="w-full text-left text-sm">
                  <tbody>
                    {topic.rows.map(row => (
                      <tr key={row.label + row.value} className="border-t border-white/10 align-top first:border-t-0">
                        <th scope="row" className="w-2/5 break-words p-3 font-medium text-neutral-300">{row.label}</th>
                        <td className="break-words p-3 text-neutral-100">
                          {row.value}
                          <span className="mt-1 block text-xs text-neutral-500">Źródło: {row.source}</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
            {topic.bullets && topic.bullets.length > 0 && (
              <ul className="mt-2 list-disc space-y-2 pl-5 text-neutral-300">
                {topic.bullets.map(bullet => (
                  <li key={bullet.text}>
                    {bullet.text}
                    <span className="mt-0.5 block text-xs text-neutral-500">Źródło: {bullet.source}</span>
                  </li>
                ))}
              </ul>
            )}
            {topic.note && <p className="mt-2 text-neutral-400">{topic.note}</p>}
          </div>
        </details>
      ))}
    </div>
  );
}
