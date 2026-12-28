import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumbs from '../ui/Breadcrumbs';
import {
  AFFILIATE_DISCLOSURE,
  CHECKLIST_SHORTCUT,
  COFFEE,
  PROJECT_RULES,
  PROJECT_TILES,
} from '@/lib/o-projekcie';

import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'O projekcie GMT400.pl — wsparcie, afiliacja i checklista',
  description:
    'Czym jest GMT400.pl, jak powstaje polska baza wiedzy o Tahoe, Suburban i Silverado 1988–2000, jak możesz wesprzeć projekt, jawne zasady linków afiliacyjnych Amazon oraz skrót do checklisty kupującego.',
  alternates: { canonical: 'https://www.gmt400.pl/o-projekcie' },
  openGraph: {
    type: 'website',
    locale: 'pl_PL',
    siteName: 'GMT400',
    url: 'https://www.gmt400.pl/o-projekcie',
    title: 'O projekcie GMT400.pl',
    description:
      'Polska baza wiedzy o GMT400: jak powstaje, jak ją wesprzeć i jak działają linki afiliacyjne.',
  },
}, { path: '/o-projekcie', type: 'website' });

const tileLinkClass =
  'block min-h-11 rounded-2xl border border-white/10 bg-neutral-950/40 p-4 transition-colors motion-reduce:transition-none hover:border-amber-500/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400';

export default function OProjekciePage() {
  return (
    <div className="mx-auto w-full max-w-5xl px-4 py-6 pb-28 text-white sm:py-10">
      <Breadcrumbs className="mb-2" items={[{ label: 'O projekcie' }]} />

      <header className="premium-card p-5 sm:p-6">
        <p className="text-xs font-semibold tracking-[0.18em] text-amber-400 uppercase">
          GMT400.pl
        </p>
        <h1 className="mt-2 text-3xl font-bold text-white">O projekcie</h1>
        <p className="mt-2 max-w-3xl leading-7 text-neutral-300">
          GMT400.pl to polska baza wiedzy o Chevroletach i GMC z platformy GMT400
          (1988–2000): Tahoe, Suburban, Silverado, Sierra, Yukon i Blazer. Zbieramy
          usterki, procedury DIY, kody błędów, dekoder VIN/RPO i przewodniki decyzyjne
          w jednym miejscu — po polsku i z myślą o właścicielu, który sam diagnozuje
          i naprawia auto.
        </p>
        <p className="mt-2 max-w-3xl leading-7 text-neutral-300">
          Strona jest darmowa. Poniżej wprost: jak możesz ją wesprzeć, jak działają
          linki afiliacyjne i gdzie jest skrót do checklisty kupującego.
        </p>
      </header>

      <section aria-labelledby="o-projekcie-co-tu" className="mt-4">
        <h2 id="o-projekcie-co-tu" className="text-xl font-bold text-silver-300">
          Co tu znajdziesz
        </h2>
        <ul className="mt-3 grid gap-3 sm:grid-cols-2">
          {PROJECT_TILES.map(tile => (
            <li key={tile.href}>
              <Link href={tile.href} className={tileLinkClass}>
                <span className="font-semibold text-white">{tile.title}</span>
                <span className="mt-1 block text-sm leading-6 text-neutral-300">
                  {tile.text}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="o-projekcie-wsparcie" className="mt-8">
        <h2 id="o-projekcie-wsparcie" className="text-xl font-bold text-silver-300">
          Jak wesprzeć projekt
        </h2>
        <div className="mt-3 grid gap-3 lg:grid-cols-3">
          <article
            className="premium-card p-5"
            data-testid="coffee-support"
            aria-labelledby="o-projekcie-kawa"
          >
            <p className="inline-flex rounded-full border border-amber-500/60 px-2.5 py-1 text-xs font-semibold text-amber-300">
              {COFFEE.badge}
            </p>
            <h3 id="o-projekcie-kawa" className="mt-3 text-lg font-bold text-white">
              {COFFEE.title}
            </h3>
            <p className="mt-2 text-sm leading-6 text-neutral-300">
              {COFFEE.text}
            </p>
            <a
              href={COFFEE.href}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-full border border-amber-500/60 bg-amber-600 px-4 py-2 text-sm font-semibold text-white transition-colors motion-reduce:transition-none hover:bg-amber-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="h-4 w-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M18 8h1a4 4 0 0 1 0 8h-1" />
                <path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z" />
                <line x1="6" y1="1" x2="6" y2="4" />
                <line x1="10" y1="1" x2="10" y2="4" />
                <line x1="14" y1="1" x2="14" y2="4" />
              </svg>
              {COFFEE.label}
            </a>
          </article>

          <article
            className="premium-card p-5"
            data-testid="affiliate-disclosure"
            aria-labelledby="o-projekcie-afiliacja"
          >
            <h3 id="o-projekcie-afiliacja" className="text-lg font-bold text-white">
              {AFFILIATE_DISCLOSURE.title}
            </h3>
            {AFFILIATE_DISCLOSURE.paragraphs.map(paragraph => (
              <p key={paragraph} className="mt-2 text-sm leading-6 text-neutral-300">
                {paragraph}
              </p>
            ))}
            <ul className="mt-3 space-y-1">
              {AFFILIATE_DISCLOSURE.links.map(link => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-flex min-h-11 items-center rounded px-1 font-medium text-amber-300 underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </article>

          <article
            className="premium-card p-5"
            data-testid="checklist-shortcut"
            aria-labelledby="o-projekcie-checklista"
          >
            <h3 id="o-projekcie-checklista" className="text-lg font-bold text-white">
              {CHECKLIST_SHORTCUT.title}
            </h3>
            <p className="mt-2 text-sm leading-6 text-neutral-300">
              {CHECKLIST_SHORTCUT.text}
            </p>
            <Link
              href={CHECKLIST_SHORTCUT.href}
              className="mt-4 inline-flex min-h-11 items-center rounded-full border border-amber-500/60 bg-amber-600 px-4 py-2 text-sm font-semibold text-white transition-colors motion-reduce:transition-none hover:bg-amber-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300"
            >
              {CHECKLIST_SHORTCUT.label}
            </Link>
          </article>
        </div>
      </section>

      <section
        aria-labelledby="o-projekcie-zasady"
        className="premium-paper mt-8 rounded-3xl p-5 text-sm sm:p-6"
      >
        <h2 id="o-projekcie-zasady" className="text-xl font-bold">
          Zasady projektu
        </h2>
        <ul className="mt-3 list-inside list-disc space-y-2 leading-6 text-neutral-300 marker:text-[#b96f04]">
          {PROJECT_RULES.map(rule => (
            <li key={rule}>{rule}</li>
          ))}
        </ul>
        <p className="mt-4 leading-6 text-neutral-300">
          Masz pytanie, poprawkę albo pomysł na przewodnik?{' '}
          <Link
            href="/kontakt"
            className="paper-link inline-flex min-h-11 items-center rounded-full px-3 font-semibold underline-offset-4 hover:underline"
          >
            Napisz przez stronę Kontakt
          </Link>
        </p>
      </section>
    </div>
  );
}
