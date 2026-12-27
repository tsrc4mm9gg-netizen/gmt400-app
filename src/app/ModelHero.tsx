'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useModelSelection, type Filters } from './ModelSelectionContext';
import { BODY_STYLES, bodyYears, yearOptions } from '../lib/body-styles';
import { bodyImage } from '../lib/model-images';

// Linia podłogi (dół opon) jako ułamek wysokości zdjęcia — do odbicia na podłodze studia.
const FLOOR: Record<string, number> = { 'tahoe-4d': 0.76, 'tahoe-2d': 0.755, suburban: 0.742, yukon: 0.75, 'ck-reg': 0.82, 'ck-ext': 0.795, k1500: 0.755, sierra: 0.728, dually: 0.733 };
// Zdjęcia 3:2 w ramce 16:9 (object-cover) tracą ~8% góry i dołu.
const floorPercent = (id: string) => `${((((FLOOR[id] ?? 0.75) - 0.0809) / 0.8382) * 100).toFixed(1)}%`;

const ENGINES = [
  { value: '4.3', label: '4.3 V6' },
  { value: '5.0', label: '5.0 V8' },
  { value: '5.7', label: '5.7 V8' },
  { value: '7.4', label: '7.4 V8' },
  { value: '6.2', label: '6.2 diesel' },
  { value: '6.5', label: '6.5 diesel' },
];

// Szybkie skróty pod karuzelą — VIN pierwszy, żeby karta dekodera była nad zgięciem na telefonie.
const QUICK_ACTIONS = [
  { href: '/vin', icon: 'M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm12 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 20h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z', label: 'VIN', desc: 'Dekoder VIN' },
  { href: '/diagnoza', icon: 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z', label: 'Diagnoza', desc: 'Sprawdź objawy' },
  { href: '/diy', icon: 'M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z M15 12a3 3 0 11-6 0 3 3 0 016 0z', label: 'DIY', desc: 'Naprawy krok po kroku' },
  { href: '/narzedzia/rpo', icon: 'M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z', label: 'Kody RPO', desc: 'Rozkoduj naklejkę' },
  { href: '/dla-wlasciciela', icon: 'M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253', label: 'Poradniki', desc: 'LPG, import, światła' },
  { href: '/moj-samochod', icon: 'M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z', label: 'Mój samochód', desc: 'Przeglądy, VIN' },
];

const selectClass = 'min-h-12 w-full rounded-xl border border-white/15 bg-neutral-900 px-2 text-base text-white focus:border-silver-500 focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-silver-400';

export default function ModelHero() {
  const { bodyId, filters: ctxFilters, setSelection } = useModelSelection();
  const ctxIndex = BODY_STYLES.findIndex(b => b.id === bodyId);
  const [index, setIndex] = useState(ctxIndex >= 0 ? ctxIndex : 0);
  // Ref, nie stan: touchend musi widzieć start gestu nawet przed kolejnym renderem.
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const [imageLoaded, setImageLoaded] = useState(false);
  const [showFilters, setShowFilters] = useState(false);

  // Wybór zapisany w sesji (np. po powrocie z podstrony) wczytuje się po montażu.
  useEffect(() => {
    if (ctxIndex >= 0) setIndex(ctxIndex);
  }, [ctxIndex]);

  const body = BODY_STYLES[index];
  const filters: Filters = bodyId === body.id ? ctxFilters : {};
  const hasFilters = Boolean(filters.year || filters.engine || filters.drivetrain);
  const badge = filters.year || bodyYears(body);

  const go = (nextIndex: number) => {
    setIndex(nextIndex);
    setShowFilters(false);
    setSelection({ bodyId: BODY_STYLES[nextIndex].id, filters: {} });
  };
  const next = () => go((index + 1) % BODY_STYLES.length);
  const prev = () => go((index - 1 + BODY_STYLES.length) % BODY_STYLES.length);

  const handleTouchStart = (e: React.TouchEvent) => { touchStart.current = e.touches.length === 1 ? { x: e.touches[0].clientX, y: e.touches[0].clientY } : null; };
  const handleTouchEnd = (e: React.TouchEvent) => {
    const start = touchStart.current;
    touchStart.current = null;
    if (!start || !e.changedTouches.length) return;
    const dx = start.x - e.changedTouches[0].clientX;
    const dy = start.y - e.changedTouches[0].clientY;
    // Tylko wyraźnie poziomy gest — przewijanie strony w pionie nie zmienia modelu.
    if (Math.abs(dx) < 50 || Math.abs(dx) < Math.abs(dy) * 1.5) return;
    if (dx > 0) next(); else prev();
  };
  const handleKey = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); next(); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); prev(); }
  };
  useEffect(() => { setImageLoaded(false); }, [body.image]);

  const updateFilter = (key: keyof Filters, value: string) => {
    setSelection({ bodyId: body.id, filters: { ...filters, [key]: value || undefined } });
  };

  return (
    <section className="w-full pt-2 pb-2" aria-label="Wybór modelu">
      <div className="mb-2">
        <h2 className="text-lg font-bold text-white" style={{ margin: 0, fontSize: '1.125rem' }}>Wybierz model</h2>
        <p className="hidden text-xs text-neutral-400 sm:block" style={{ margin: 0, maxWidth: 'none' }}>Przesuń lub użyj strzałek — zawęża usterki, DIY i kody.</p>
      </div>

      <div
        className="relative overflow-hidden rounded-3xl border border-white/20 bg-neutral-950 shadow-2xl"
        role="group"
        aria-roledescription="karuzela"
        aria-label={`Model ${index + 1} z ${BODY_STYLES.length}: ${body.name}`}
        data-testid="model-carousel"
        style={{ touchAction: 'pan-y' }}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        onTouchCancel={() => { touchStart.current = null; }}
        onKeyDown={handleKey}
      >
        <div className="studio relative aspect-[16/9] w-full" style={{ ['--floor' as string]: floorPercent(body.id) }}>
          {!imageLoaded && <div aria-hidden="true" className="absolute inset-0 animate-pulse bg-neutral-800" />}
          <div className="studio-reflection studio-slide" aria-hidden="true" key={`r-${body.image}`}>
            <Image src={bodyImage(body)} alt="" aria-hidden="true" fill sizes="(max-width: 768px) 100vw, 768px" loading="lazy" className="object-cover" />
          </div>
          <Image
            key={body.image}
            onLoad={() => setImageLoaded(true)}
            src={bodyImage(body)}
            alt={`${body.name} (${bodyYears(body)}), widok z boku`}
            fill
            sizes="(max-width: 768px) 100vw, 768px"
            className="studio-slide object-cover"
            priority={index === 0}
          />
        </div>

        {/* Sterowanie poza zdjęciem: strzałki po bokach nazwy modelu, kropki pod nią — nic nie zasłania auta. */}
        <div className="border-t border-white/10 bg-neutral-950 px-2 pb-0.5 pt-2.5 text-white">
          <div className="grid grid-cols-[2.75rem_minmax(0,1fr)_2.75rem] items-center gap-2">
            <button type="button" onClick={prev} className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/25 bg-neutral-900 text-2xl leading-none text-white hover:border-silver-500 hover:bg-neutral-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-silver-500" aria-label="Poprzedni model" data-testid="carousel-prev">‹</button>
            {/* Stała wysokość podpisu: miejsce na nazwę + odznakę + dopisek modelu w 2 linijkach, żeby karuzela nie skakała między slajdami. */}
            <div className="min-h-[5.5rem] min-w-0 text-center">
              <h3 className="truncate text-xl font-bold sm:text-2xl" style={{ margin: 0 }}>{body.name}</h3>
              <p className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-sm text-neutral-300" style={{ margin: '0.25rem 0 0', maxWidth: 'none' }}>
                <span data-testid="year-badge" aria-live="polite" className="rounded-full border border-silver-600/50 bg-silver-600/15 px-2.5 py-0.5 font-semibold text-silver-200">{badge}</span>
                {filters.engine && <span className="rounded-full border border-white/25 bg-white/5 px-2.5 py-0.5 text-white">{ENGINES.find(e => e.value === filters.engine)?.label ?? filters.engine}</span>}
                {filters.drivetrain && <span className="rounded-full border border-white/25 bg-white/5 px-2.5 py-0.5 text-white">{filters.drivetrain.toUpperCase()}</span>}
              </p>
              {body.note && <p className="text-xs text-neutral-400" style={{ margin: '0.25rem 0 0', maxWidth: 'none' }}>{body.note}</p>}
            </div>
            <button type="button" onClick={next} className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/25 bg-neutral-900 text-2xl leading-none text-white hover:border-silver-500 hover:bg-neutral-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-silver-500" aria-label="Następny model" data-testid="carousel-next">›</button>
          </div>
          <div className="flex justify-center" data-testid="carousel-dots">
            {BODY_STYLES.map((b, i) => (
              <button
                key={b.id}
                type="button"
                onClick={() => go(i)}
                className="flex h-11 min-w-11 items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-silver-400"
                aria-label={b.name}
                aria-current={i === index ? 'true' : undefined}
              >
                <span className={`block h-1.5 rounded-full transition-all ${i === index ? 'w-5 bg-white' : 'w-1.5 bg-white/40'}`} />
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Szybkie skróty tuż pod karuzelą (VIN pierwszy): na telefonie karta VIN jest nad zgięciem. */}
      <div className="mb-4 grid grid-cols-2 gap-2 sm:grid-cols-3">
        {QUICK_ACTIONS.map(action => (
          <Link
            key={action.href}
            href={action.href}
            data-testid={action.href === '/diagnoza' ? 'home-diagnoza' : undefined}
            className="flex min-h-11 flex-col items-center rounded-2xl border border-white/10 bg-neutral-900 p-4 text-center hover:border-silver-500/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-silver-400"
          >
            <svg aria-hidden="true" focusable="false" className="mb-2 h-6 w-6 text-silver-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={action.icon} />
            </svg>
            <span className="font-medium text-silver-200">{action.label}</span>
            <span className="mt-1 text-xs text-neutral-400">{action.desc}</span>
          </Link>
        ))}
      </div>

      <div aria-label="Wszystkie modele" className="mb-4 grid grid-cols-3 gap-2">
        {BODY_STYLES.map((b, i) => (
          <button key={b.id} type="button" onClick={() => go(i)} aria-pressed={i === index} aria-label={b.name}
            className={'min-h-11 overflow-hidden rounded-xl border text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-silver-400 ' + (i === index ? 'border-silver-400 bg-silver-950/40' : 'border-white/10 bg-neutral-900 hover:border-silver-500/50')}>
            <span className="relative block aspect-[16/9] w-full">
              <Image src={bodyImage(b)} alt={`${b.name} (${bodyYears(b)}), widok z boku`} fill sizes="(max-width: 768px) 33vw, 256px" className="object-cover" loading="lazy" />
            </span>
            <span className="block truncate px-2 pt-1.5 text-xs font-semibold text-neutral-100">{b.name}</span><span className="block px-2 pb-2 pt-1"><span className="inline-flex rounded-full border border-silver-600/40 bg-silver-600/10 px-2 py-0.5 text-[11px] font-medium text-silver-300">{bodyYears(b)}</span></span>
          </button>
        ))}
      </div>

      <Link
        href={`/modele/${body.id}`}
        className="mt-1 flex min-h-12 w-full items-center justify-center gap-2 rounded-full px-4 py-2 text-center border border-silver-600/50 bg-silver-600/10 text-sm font-semibold text-white hover:bg-silver-600/25 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-silver-400"
      >
        Strona modelu: {body.name} — lata, silniki, usterki, DIY <span aria-hidden="true" className="text-silver-300">→</span>
      </Link>

      <button
        type="button"
        onClick={() => setShowFilters(!showFilters)}
        aria-expanded={showFilters}
        className="mt-3 min-h-12 w-full rounded-full border border-white/15 bg-neutral-900 text-sm font-medium text-white hover:border-silver-600/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-silver-400"
      >
        {showFilters ? 'Ukryj doprecyzowanie' : 'Doprecyzuj: rocznik, silnik, napęd'}
      </button>

      {showFilters && (
        <div className="mt-3 space-y-2">
          <div className="grid grid-cols-3 gap-2">
            <label className="sr-only" htmlFor="hero-year">Rocznik</label>
            <select id="hero-year" value={filters.year || ''} onChange={(e) => updateFilter('year', e.target.value)} className={selectClass}>
              <option value="">Rocznik</option>
              {yearOptions(body).map(y => <option key={y} value={y}>{y}</option>)}
            </select>
            <label className="sr-only" htmlFor="hero-engine">Silnik</label>
            <select id="hero-engine" value={filters.engine || ''} onChange={(e) => updateFilter('engine', e.target.value)} className={selectClass}>
              <option value="">Silnik</option>
              {ENGINES.map(e => <option key={e.value} value={e.value}>{e.label}</option>)}
            </select>
            <label className="sr-only" htmlFor="hero-drive">Napęd</label>
            <select id="hero-drive" value={filters.drivetrain || ''} onChange={(e) => updateFilter('drivetrain', e.target.value)} className={selectClass}>
              <option value="">Napęd</option>
              <option value="2wd">2WD</option>
              <option value="4wd">4WD</option>
            </select>
          </div>
          <p className="text-xs text-neutral-400">Wybór zawęża DIY, usterki i kody do tego modelu. Sprawdź w swoim aucie / manualu — GMT400 ma wiele wariantów (rocznik, GVWR, silnik, skrzynia, RPO).</p>
          {hasFilters && (
            <button
              type="button"
              onClick={() => setSelection({ bodyId: body.id, filters: {} })}
              className="min-h-11 w-full rounded-full border border-silver-600/40 bg-silver-950/40 text-sm text-silver-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-silver-400"
            >
              Wyczyść doprecyzowanie
            </button>
          )}
        </div>
      )}
    </section>
  );
}
