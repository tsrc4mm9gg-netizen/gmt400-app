'use client';

import { useMemo, useState } from 'react';
import {
  calculateDrac,
  validateDracInput,
  type DracHardware,
  type DracInput,
} from '../../../lib/drac-calculator';

const inputCls =
  'min-h-11 w-full rounded-lg border border-white/15 bg-neutral-950 px-3 py-2 text-base text-neutral-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400';
const labelCls = 'block text-xs font-semibold uppercase tracking-wide text-neutral-400';

function num(value: string): number {
  return Number(value.replace(',', '.'));
}

function fmt(value: number, digits = 2): string {
  return value.toLocaleString('pl-PL', {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  });
}

export default function DracCalculator() {
  const [hardware, setHardware] = useState<DracHardware>('external-92-95');
  const [width, setWidth] = useState('235');
  const [profile, setProfile] = useState('75');
  const [rim, setRim] = useState('15');
  const [axle, setAxle] = useState('3,42');
  const [pulses, setPulses] = useState('40');
  const [indicated, setIndicated] = useState('');
  const [gps, setGps] = useState('');

  const input: DracInput = {
    hardware,
    tireWidthMm: num(width),
    tireProfilePct: num(profile),
    rimInches: num(rim),
    axleRatio: num(axle),
    pulsesPerRev: num(pulses),
    ...(indicated.trim() ? { indicatedSpeed: num(indicated) } : {}),
    ...(gps.trim() ? { gpsSpeed: num(gps) } : {}),
  };
  const errors = validateDracInput(input);
  const result = useMemo(() => {
    try {
      return calculateDrac(input);
    } catch {
      return null;
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hardware, width, profile, rim, axle, pulses, indicated, gps]);

  return (
    <div className="rounded-2xl border border-amber-500/30 bg-gradient-to-br from-neutral-900 to-neutral-950 p-4 sm:p-5" data-testid="drac-calculator">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label htmlFor="drac-hardware" className={labelCls}>Sprzęt kalibracji (rocznik)</label>
          <select
            id="drac-hardware"
            data-testid="drac-hardware"
            className={inputCls}
            value={hardware}
            onChange={e => setHardware(e.target.value as DracHardware)}
          >
            <option value="external-92-95">1992–1995: moduł DRAC/VSSB (DIP)</option>
            <option value="cluster-88-91">1988–1991: licznik (inna tabela, bez DIP)</option>
            <option value="pcm-96-plus">1996+: PCM/VCM (kalibracja programowa)</option>
          </select>
        </div>
        <div>
          <label htmlFor="drac-width" className={labelCls}>Szerokość opony [mm]</label>
          <input id="drac-width" data-testid="drac-width" className={inputCls} inputMode="numeric" value={width} onChange={e => setWidth(e.target.value)} />
        </div>
        <div>
          <label htmlFor="drac-profile" className={labelCls}>Profil opony [%]</label>
          <input id="drac-profile" data-testid="drac-profile" className={inputCls} inputMode="numeric" value={profile} onChange={e => setProfile(e.target.value)} />
        </div>
        <div>
          <label htmlFor="drac-rim" className={labelCls}>Felga [cale]</label>
          <input id="drac-rim" data-testid="drac-rim" className={inputCls} inputMode="decimal" value={rim} onChange={e => setRim(e.target.value)} />
        </div>
        <div>
          <label htmlFor="drac-axle" className={labelCls}>Przełożenie mostu</label>
          <input id="drac-axle" data-testid="drac-axle" className={inputCls} inputMode="decimal" value={axle} onChange={e => setAxle(e.target.value)} />
        </div>
        <div>
          <label htmlFor="drac-pulses" className={labelCls}>Impulsy VSS / obrót wału</label>
          <input id="drac-pulses" data-testid="drac-pulses" className={inputCls} inputMode="numeric" value={pulses} onChange={e => setPulses(e.target.value)} />
          <p className="mt-1 text-xs text-neutral-400">Typowo 40 (2WD skrzynia, 4WD reduktor). Inna wartość tylko po policzeniu zębów pierścienia.</p>
        </div>
        <div>
          <span className={labelCls}>Korekta GPS (opcjonalnie)</span>
          <div className="flex gap-2">
            <input aria-label="Prędkość wskazywana" data-testid="drac-indicated" className={inputCls} inputMode="decimal" placeholder="licznik" value={indicated} onChange={e => setIndicated(e.target.value)} />
            <input aria-label="Prędkość z GPS" data-testid="drac-gps" className={inputCls} inputMode="decimal" placeholder="GPS" value={gps} onChange={e => setGps(e.target.value)} />
          </div>
          <p className="mt-1 text-xs text-neutral-400">Para z jazdy: wskazanie i GPS w tych samych jednostkach.</p>
        </div>
      </div>

      {errors.length > 0 ? (
        <div className="mt-4 rounded-xl border border-red-500/40 bg-red-950/40 px-4 py-3 text-sm text-red-200" data-testid="drac-errors" role="alert">
          <p className="font-semibold">Popraw dane:</p>
          <ul className="mt-1 list-disc pl-5">
            {errors.map(error => <li key={error}>{error}</li>)}
          </ul>
        </div>
      ) : result ? (
        <div className="mt-4" data-testid="drac-result">
          <dl className="grid gap-2 text-sm sm:grid-cols-2">
            <div className="rounded-xl border border-white/10 bg-neutral-900 px-4 py-3">
              <dt className="text-xs uppercase tracking-wide text-neutral-400">Średnica / obwód opony</dt>
              <dd className="mt-1 font-semibold text-neutral-100">{fmt(result.tireDiameterInches)} cala / {fmt(result.tireCircumferenceInches)} cala</dd>
            </div>
            <div className="rounded-xl border border-white/10 bg-neutral-900 px-4 py-3">
              <dt className="text-xs uppercase tracking-wide text-neutral-400">PPM wejściowe / ratio R</dt>
              <dd className="mt-1 font-semibold text-neutral-100" data-testid="drac-ppm">
                {fmt(result.inputPpm, 0)} PPM · R {fmt(result.inputRatio, 4)}
              </dd>
            </div>
          </dl>

          {result.dipBits ? (
            <div className="mt-3 rounded-xl border border-amber-500/40 bg-amber-600/10 px-4 py-3">
              <p className="text-sm font-semibold text-amber-200">
                Ustawienie DIP 1–7: <span className="font-mono text-lg" data-testid="drac-dip">{result.dipBits.join('')}</span>
                {' '}(1 = ON/zworka, 0 = OFF/brak)
              </p>
              <div className="mt-2 flex flex-wrap gap-1.5" aria-hidden="true">
                {result.dipBits.map((bit, i) => (
                  <span key={i} className={`flex h-11 w-9 flex-col items-center justify-center rounded-md border text-xs font-bold ${bit ? 'border-amber-400 bg-amber-500 text-neutral-950' : 'border-white/20 bg-neutral-950 text-neutral-400'}`}>
                    {i + 1}<span>{bit ? 'ON' : 'OFF'}</span>
                  </span>
                ))}
              </div>
              <p className="mt-2 text-sm text-neutral-300">
                Drugi bank 1994–1995 (odwrócony):{' '}
                <span className="font-mono font-semibold" data-testid="drac-dip-bank2">{result.dipBitsSecondBank?.join('')}</span>
                {' · '}krok tabeli R {fmt(result.tableRatio as number, 4)}
                {' · '}przewidywany błąd wskazania{' '}
                <span data-testid="drac-error-pct">{(result.errorPct as number) >= 0 ? '+' : ''}{fmt(result.errorPct as number)}%</span>
                {' '}({(result.errorPct as number) >= 0 ? 'zawyża' : 'zaniża'})
              </p>
            </div>
          ) : (
            <p className="mt-3 rounded-xl border border-white/15 bg-neutral-900 px-4 py-3 text-sm text-neutral-200" data-testid="drac-no-dip">
              Dla tego sprzętu kalkulator nie podaje bitów DIP — użyj PPM i ratio powyżej według opisu w przewodniku.
            </p>
          )}

          <ul className="mt-3 list-disc space-y-1 pl-5 text-xs leading-relaxed text-neutral-400">
            {result.warnings.map(warning => <li key={warning}>{warning}</li>)}
          </ul>
        </div>
      ) : null}
    </div>
  );
}
