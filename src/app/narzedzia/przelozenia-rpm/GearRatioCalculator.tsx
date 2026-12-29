'use client';

import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import {
  AXLE_RATIO_PRESETS,
  GEAR_RATIO_EXAMPLE,
  calculateGearRatio,
  parseGearNumber,
} from '../../../lib/gear-ratio';

type Config = { tire: string; transmission: string; axle: string };

const inputClass =
  'mt-1 min-h-11 w-full min-w-0 rounded-md border border-white/20 bg-[#0c1b30] px-3 py-2 text-neutral-100';
const labelClass = 'block text-sm text-neutral-200';
const hintClass = 'mt-1 block text-xs leading-relaxed text-neutral-400';

function ConfigFields({
  id,
  title,
  value,
  onChange,
}: {
  id: string;
  title: string;
  value: Config;
  onChange: (next: Config) => void;
}) {
  const tireInches = parseGearNumber(value.tire);
  return (
    <fieldset className="min-w-0 rounded-lg border border-white/10 bg-[#10243e] p-4">
      <legend className="px-1 text-sm font-semibold text-neutral-100">{title}</legend>
      <div className="grid gap-3">
        <label className={labelClass} htmlFor={`${id}-tire`}>
          Średnica opony, cale
          <input
            id={`${id}-tire`}
            className={inputClass}
            inputMode="decimal"
            value={value.tire}
            onChange={(event) => onChange({ ...value, tire: event.target.value })}
          />
          <span className={hintClass}>
            {Number.isFinite(tireInches) && tireInches > 0
              ? `To ${(tireInches * 25.4).toFixed(0)} mm. Średnicę z rozmiaru opony policzysz w kalkulatorze opon.`
              : 'Średnicę z rozmiaru opony policzysz w kalkulatorze opon.'}
          </span>
        </label>
        <label className={labelClass} htmlFor={`${id}-transmission`}>
          Przełożenie biegu skrzyni
          <input
            id={`${id}-transmission`}
            className={inputClass}
            inputMode="decimal"
            value={value.transmission}
            onChange={(event) => onChange({ ...value, transmission: event.target.value })}
          />
          <span className={hintClass}>Wpisz wartość dla biegu, który sprawdzasz (1,00 = bieg bezpośredni).</span>
        </label>
        <label className={labelClass} htmlFor={`${id}-axle`}>
          Przełożenie mostu
          <input
            id={`${id}-axle`}
            className={inputClass}
            inputMode="decimal"
            value={value.axle}
            onChange={(event) => onChange({ ...value, axle: event.target.value })}
          />
        </label>
        <div className="flex flex-wrap gap-2" aria-label={`Typowe przełożenia mostu GMT400 — ${title}`}>
          {AXLE_RATIO_PRESETS.map((preset) => (
            <button
              key={preset.label}
              type="button"
              className="min-h-11 rounded-md border border-white/20 bg-[#0c1b30] px-3 py-2 text-sm font-semibold text-neutral-100 hover:border-amber-400/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400"
              onClick={() => onChange({ ...value, axle: String(preset.value) })}
            >
              {preset.label}
            </button>
          ))}
        </div>
      </div>
    </fieldset>
  );
}

export default function GearRatioCalculator() {
  const initial: Config = {
    tire: String(GEAR_RATIO_EXAMPLE.tireDiameterInches),
    transmission: String(GEAR_RATIO_EXAMPLE.transmissionRatio),
    axle: String(GEAR_RATIO_EXAMPLE.axleRatio),
  };
  const [state, setState] = useState({ rpm: String(GEAR_RATIO_EXAMPLE.engineRpm), a: initial, b: { ...initial } });
  const { rpm, a, b } = state;
  const setRpm = (rpm: string) => setState((current) => ({ ...current, rpm }));
  const setA = (a: Config) => setState((current) => ({ ...current, a }));
  const setB = (b: Config) => setState((current) => ({ ...current, b }));
  const [copied, setCopied] = useState(false);

  // Parametry z linku (?rpm=&aTire=&aTrans=&aAxle=&bTire=&bTrans=&bAxle=).
  // Canonical strony wskazuje czysty adres bez parametrów (metadane w page.tsx).
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (![...params.keys()].length) return;
    const pick = (key: string, fallback: string) => params.get(key) ?? fallback;
    // Jednorazowa synchronizacja z URL (system zewnętrzny) po hydracji —
    // inicjalizator useState z window dałby mismatch SSR/klient (jak GuideTree).
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setState((current) => ({
      rpm: pick('rpm', current.rpm),
      a: { tire: pick('aTire', current.a.tire), transmission: pick('aTrans', current.a.transmission), axle: pick('aAxle', current.a.axle) },
      b: { tire: pick('bTire', current.b.tire), transmission: pick('bTrans', current.b.transmission), axle: pick('bAxle', current.b.axle) },
    }));
  }, []);

  const resultA = useMemo(
    () =>
      calculateGearRatio({
        tireDiameterInches: parseGearNumber(a.tire),
        engineRpm: parseGearNumber(rpm),
        transmissionRatio: parseGearNumber(a.transmission),
        axleRatio: parseGearNumber(a.axle),
      }),
    [a, rpm],
  );
  const resultB = useMemo(
    () =>
      calculateGearRatio({
        tireDiameterInches: parseGearNumber(b.tire),
        engineRpm: parseGearNumber(rpm),
        transmissionRatio: parseGearNumber(b.transmission),
        axleRatio: parseGearNumber(b.axle),
      }),
    [b, rpm],
  );

  const invalid = !resultA || !resultB;
  const diffPercent =
    resultA && resultB && resultA.speedKmh > 0
      ? ((resultB.speedKmh - resultA.speedKmh) / resultA.speedKmh) * 100
      : null;

  async function copyLink() {
    const params = new URLSearchParams({
      rpm,
      aTire: a.tire,
      aTrans: a.transmission,
      aAxle: a.axle,
      bTire: b.tire,
      bTrans: b.transmission,
      bAxle: b.axle,
    });
    const url = `${window.location.origin}/narzedzia/przelozenia-rpm?${params.toString()}`;
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
    } catch {
      window.prompt('Skopiuj link do tej konfiguracji:', url);
    }
  }

  return (
    <div>
      <label className={labelClass} htmlFor="gear-rpm">
        Obroty silnika, obr./min (RPM)
        <input
          id="gear-rpm"
          className={`${inputClass} sm:max-w-xs`}
          inputMode="numeric"
          value={rpm}
          onChange={(event) => setRpm(event.target.value)}
        />
        <span className={hintClass}>Te same obroty dla obu konfiguracji — porównujesz prędkość przy zmianie opony, biegu lub mostu.</span>
      </label>

      <div className="mt-4 grid gap-4 md:grid-cols-2">
        <ConfigFields id="gear-a" title="Konfiguracja A — obecna" value={a} onChange={setA} />
        <ConfigFields id="gear-b" title="Konfiguracja B — po zmianie" value={b} onChange={setB} />
      </div>

      {invalid ? (
        <p className="mt-4 rounded-md border border-amber-500/30 bg-amber-600/10 p-3 text-sm text-amber-100" role="status">
          Uzupełnij wszystkie pola dodatnimi liczbami — obroty, średnicę opony, przełożenie biegu i przełożenie mostu.
        </p>
      ) : (
        <div className="mt-4 rounded-lg border border-white/10 bg-[#10243e] p-4" role="status" aria-live="polite">
          <h2 className="text-base font-semibold text-neutral-100">Prędkość przy {rpm} obr./min</h2>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            {[
              ['Konfiguracja A', resultA],
              ['Konfiguracja B', resultB],
            ].map(([label, result]) => (
              <div key={label as string} className="min-w-0 rounded-lg border border-white/10 bg-[#0c1b30] p-3">
                <p className="text-xs text-neutral-400">{label as string}</p>
                <p className="tech-num mt-1 text-2xl font-semibold text-neutral-50">
                  {(result as NonNullable<typeof resultA>).speedKmh.toFixed(1)} km/h
                </p>
                <p className="tech-num text-sm text-neutral-400">
                  {(result as NonNullable<typeof resultA>).speedMph.toFixed(1)} mph
                </p>
              </div>
            ))}
          </div>
          {diffPercent !== null && Math.abs(diffPercent) >= 0.05 ? (
            <p className="mt-3 text-sm text-neutral-200">
              Konfiguracja B jedzie przy tych obrotach{' '}
              <strong className="tech-num">
                {diffPercent > 0 ? '+' : ''}
                {diffPercent.toFixed(1)}%
              </strong>{' '}
              {diffPercent > 0 ? 'szybciej' : 'wolniej'} niż A.
            </p>
          ) : (
            <p className="mt-3 text-sm text-neutral-300">Obie konfiguracje dają tę samą prędkość — zmień jedno z pól w konfiguracji B, aby zobaczyć różnicę.</p>
          )}
          <p className="mt-2 text-xs leading-relaxed text-neutral-400">{resultA.note}</p>
        </div>
      )}

      <div className="mt-4 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={copyLink}
          className="min-h-11 rounded-md border border-white/20 bg-[#10243e] px-4 py-2 text-sm font-semibold text-neutral-100 hover:border-amber-400/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400"
        >
          {copied ? 'Link skopiowany' : 'Kopiuj link z parametrami'}
        </button>
        <Link
          href="/narzedzia/kalkulatory"
          className="inline-flex min-h-11 items-center rounded-md border border-white/20 bg-[#10243e] px-4 py-2 text-sm font-semibold text-neutral-100 hover:border-amber-400/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400"
        >
          Kalkulator opon — średnica koła
        </Link>
        <Link
          href="/poradniki/drac-vssb#kalkulator-dip"
          className="inline-flex min-h-11 items-center rounded-md border border-white/20 bg-[#10243e] px-4 py-2 text-sm font-semibold text-neutral-100 hover:border-amber-400/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400"
        >
          DRAC DIP — kalibracja prędkościomierza
        </Link>
      </div>
    </div>
  );
}
