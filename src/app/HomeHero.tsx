'use client';

import { useId, useState } from 'react';
import ModelHero from './ModelHero';
import CategoryGrid from './CategoryGrid';
import HomeSearch from './HomeSearch';
import HomeStart from './HomeStart';
import HomeIntro from './HomeIntro';
import HomeGuides from './HomeGuides';
import HomeQuickLinks from './HomeQuickLinks';
import HomeBuyerGuide from './HomeBuyerGuide';
import OwnerEssentials from './OwnerEssentials';
import HomeProblems from './HomeProblems';
import { useModelSelection } from './ModelSelectionContext';
import { findBody } from '../lib/body-styles';
import RecentlyViewed from './RecentlyViewed';
import HomeTorque from './HomeTorque';
import HomeFAQ from './HomeFAQ';
import AffiliateBox from './ui/AffiliateBox';
import SearchWithSuggestions from './ui/SearchWithSuggestions';

function AccordionSection({ title, children }: { title: string; children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  const triggerId = `${id}-trigger`;
  const panelId = `${id}-panel`;
  return (
    <div className="premium-card mx-4 mb-3">
      <h2 className="m-0 text-base">
        <button
          id={triggerId}
          type="button"
          onClick={() => setOpen(value => !value)}
          aria-expanded={open}
          aria-controls={panelId}
          className="flex min-h-11 w-full items-center justify-between gap-3 rounded-xl px-4 py-3 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-silver-400"
        >
          <span className="font-medium text-silver-200">{title}</span>
          <svg aria-hidden="true" focusable="false" className={`h-5 w-5 shrink-0 text-neutral-400 transition-transform motion-reduce:transition-none ${open ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </button>
      </h2>
      <div id={panelId} aria-labelledby={triggerId} hidden={!open} className="border-t border-white/10 px-4 py-3">
        {open ? children : null}
      </div>
    </div>
  );
}

/**
 * Jasna sekcja „paper” z własną treścią (komponenty akordeonów są projektowane
 * na ciemne tło, więc ich nie przenosimy na jasne). Kroki i linki tylko z tego,
 * co strona główna już oferuje: diagnoza, karuzela modeli, dekoder VIN.
 */
function HomeHowTo() {
  const steps = [
    {
      title: 'Zacznij od objawu',
      text: 'Wybierz symptom, a diagnoza pokaże możliwe przyczyny i kolejne kroki.',
      label: 'Diagnoza objawów',
      href: '/diagnoza',
    },
    {
      title: 'Wybierz model',
      text: 'Wybór nadwozia zawęża usterki, DIY i kody do Twojego auta.',
      label: 'Zobacz modele',
      href: '/modele',
    },
    {
      title: 'Sprawdź VIN i kody RPO',
      text: 'Dekoder VIN i kody wyposażenia pomagają potwierdzić, co fabrycznie ma Twoje auto.',
      label: 'Sprawdź VIN',
      href: '/vin',
    },
  ];
  return (
    <section aria-labelledby="home-howto-title" className="premium-paper mx-4 mb-3 rounded-[24px] px-5 py-5 sm:px-6">
      <h2 id="home-howto-title" className="text-xl font-extrabold tracking-tight" style={{ margin: 0 }}>
        Jak korzystać z encyklopedii
      </h2>
      <ol className="mt-4 grid list-none gap-4 p-0 sm:grid-cols-3 sm:gap-5" style={{ margin: 0 }}>
        {steps.map((step, i) => (
          <li key={step.href + step.title} className="flex flex-col">
            <span aria-hidden="true" className="text-3xl font-extrabold tracking-tight text-[#b96f04]">{i + 1}</span>
            <h3 className="mt-1 text-base font-bold" style={{ margin: '0.25rem 0 0' }}>{step.title}</h3>
            <p className="mt-1 flex-1 text-sm leading-snug text-[#33475e]" style={{ margin: '0.25rem 0 0' }}>{step.text}</p>
            <a href={step.href} className="paper-link mt-3 inline-flex min-h-11 items-center self-start rounded-full px-4 text-sm font-bold no-underline transition">
              {step.label} <span aria-hidden="true" className="ml-1">→</span>
            </a>
          </li>
        ))}
      </ol>
    </section>
  );
}

export default function HomeHero({ obdCount }: { obdCount: number }) {
  const { bodyId, filters, clearSelection, setSelection } = useModelSelection();
  const body = findBody(bodyId);

  return (
    <div className="mx-auto w-full max-w-3xl pb-28">
      <HomeIntro obdCount={obdCount} />
      <SearchWithSuggestions />
      <ModelHero />
      {body && (
        <div data-testid="active-filters" role="region" aria-label="Aktywne filtry" className="mx-4 mb-3 rounded-lg border border-silver-600/30 bg-silver-950/30 px-3 py-2 text-sm text-neutral-300">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-neutral-400">Filtr:</span>
            <span className="inline-flex min-h-9 items-center rounded-full bg-silver-600 px-3 font-semibold text-neutral-950">{body.name}</span>
            {(['year', 'engine', 'drivetrain'] as const).map(key => filters[key] && (
              <button
                key={key}
                type="button"
                onClick={() => setSelection({ bodyId, filters: { ...filters, [key]: undefined } })}
                aria-label={`Usuń filtr ${key === 'year' ? 'rocznik' : key === 'engine' ? 'silnik' : 'napęd'}: ${filters[key]}`}
                className="inline-flex min-h-9 items-center gap-1 rounded-full border border-white/20 bg-white/5 px-3 text-white hover:border-silver-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-silver-500"
              >
                {key === 'drivetrain' ? filters[key]!.toUpperCase() : filters[key]} <span aria-hidden="true" className="text-silver-300">×</span>
              </button>
            ))}
            <button type="button" onClick={clearSelection} className="ml-auto inline-flex min-h-11 items-center px-2 text-sm font-semibold text-silver-300 underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-silver-500">Wyczyść</button>
          </div>
        </div>
      )}

      <RecentlyViewed />

      <HomeHowTo />

      <HomeGuides obdCount={obdCount} />

      <AccordionSection title="Najczęstsze problemy">
        <HomeProblems />
      </AccordionSection>

      <AccordionSection title="Dane serwisowe">
        <HomeTorque />
        <HomeStart />
      </AccordionSection>

      <AccordionSection title="Poradniki PL">
        <OwnerEssentials />
        <HomeBuyerGuide />
      </AccordionSection>

      <AccordionSection title="Więcej">
        <CategoryGrid />
        <HomeQuickLinks />
        <HomeSearch />
        <HomeFAQ />
      </AccordionSection>

      <div className="mx-4 mt-4">
        <AffiliateBox
          title="Popularne części i narzędzia"
          items={[
            { name: 'ACDelco PF52 — filtr oleju', search: 'ACDelco PF52' },
            { name: 'Skaner OBD2', search: 'OBD2 scanner' },
            { name: 'Klucz dynamometryczny', search: 'torque wrench' },
            { name: 'MANNOL Dexron III ATF', search: 'MANNOL Dexron III ATF' },
          ]}
        />
      </div>

      <div className="mx-4 my-6 rounded-xl border border-amber-500/50 bg-amber-950/40 px-4 py-4 text-center">
        <p className="text-sm text-neutral-300">
          Podoba Ci się GMT400.pl?
        </p>
        <a
          href="https://www.buymeacoffee.com/gmt400"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-2 inline-flex items-center gap-2 rounded-full border border-amber-500/60 bg-amber-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-amber-500 hover:border-amber-400"
        >
          <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 8h1a4 4 0 0 1 0 8h-1" /><path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z" /><line x1="6" y1="1" x2="6" y2="4" /><line x1="10" y1="1" x2="10" y2="4" /><line x1="14" y1="1" x2="14" y2="4" /></svg>
          Postaw kawę
        </a>
        <p className="mt-2 text-xs text-neutral-500">Pomaga utrzymać stronę</p>
      </div>
    </div>
  );
}
