'use client';
import { useId, useMemo, useState } from 'react';
import { FUEL_PUMP_1996, FUEL_PUMP_1999, GROUNDS, PASSLOCK_1999, PIN_SETS, VACUUM_SETS, WIRE_COLORS, WIRE_COLOR_NOTE, type CircuitRow } from '@/lib/schematics-electrical';
import { cn } from '@/lib/cn';
import { BeltDiagram, FusesRelays, IgnitionOrder } from './Pr16Tables';

export type ElectricalKind = 'grounds' | 'pinouts' | 'vacuum' | 'fuel-pump' | 'passlock' | 'fuses-relays' | 'ignition-order' | 'belt';

const norm = (s: string) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ł/g, 'l');
const btn = (active: boolean) => cn('inline-flex min-h-11 items-center rounded-md border px-4 text-sm font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300',
  active ? 'border-[#ffb340] bg-[#ffb340] text-[#241503]' : 'border-white/15 bg-[#10243e] text-[#f2f6fc] hover:border-white/30');
const inputCls = 'min-h-11 min-w-[220px] flex-1 rounded-md border border-white/15 bg-[#060f1e] px-3 text-base text-white placeholder:text-neutral-400 focus:border-[#ffb340] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300';
const selectCls = 'min-h-11 min-w-0 rounded-md border border-white/15 bg-[#060f1e] px-3 text-base text-white focus:border-[#ffb340] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300';

function WireLegend() {
  return (
    <details className="mt-4 min-w-0 rounded-lg border border-white/10 bg-[#0c1b30] p-3" data-testid="wire-legend">
      <summary className="flex min-h-11 cursor-pointer items-center font-semibold text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300">Legenda skrótów kolorów przewodów GM</summary>
      <p className="mt-2 text-sm text-neutral-300">{WIRE_COLOR_NOTE}</p>
      <ul className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
        {WIRE_COLORS.map(c => (
          <li key={c.code} className="flex min-w-0 items-center gap-2 text-sm text-neutral-200">
            <span aria-hidden="true" className="h-4 w-4 shrink-0 rounded-sm border border-white/25" style={{ backgroundColor: c.swatch }} />
            <span className="font-mono tabular-nums font-semibold text-white">{c.code}</span>
            <span className="break-words">{c.pl}</span>
          </li>
        ))}
      </ul>
    </details>
  );
}

function YearToggle({ year, setYear }: { year: 1996 | 1999; setYear: (y: 1996 | 1999) => void }) {
  return (
    <div className="flex flex-wrap gap-2" role="group" aria-label="Rocznik">
      {([1996, 1999] as const).map(y => (
        <button key={y} type="button" aria-pressed={year === y} onClick={() => setYear(y)} className={btn(year === y)}>
          <span className="font-mono tabular-nums">{y}</span>
        </button>
      ))}
    </div>
  );
}

function Grounds() {
  const [year, setYear] = useState<1996 | 1999>(1999);
  const [query, setQuery] = useState('');
  const id = useId();
  const rows = useMemo(() => GROUNDS.filter(g => g.year === year && norm(`${g.code} ${g.engine} ${g.location} ${g.circuits}`).includes(norm(query))), [year, query]);
  return (
    <div data-testid="grounds-table">
      <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:items-center">
        <YearToggle year={year} setYear={setYear} />
        <label htmlFor={id} className="sr-only">Szukaj punktu masy</label>
        <input id={id} type="search" value={query} onChange={e => setQuery(e.target.value)} placeholder="Szukaj: G103, deska, ABS…" autoComplete="off" className={inputCls} />
      </div>
      <p className="mt-2 text-sm text-neutral-300" aria-live="polite">Rocznik <span className="font-mono tabular-nums">{year}</span> — rekordów: <span className="font-mono tabular-nums">{rows.length}</span>. Dane 1996 i 1999 są rozdzielone celowo: obwody i lokalizacje różnią się między rocznikami.</p>
      <div className="mt-3 min-w-0 overflow-x-auto rounded-lg border border-white/10">
        <table className="w-full min-w-[560px] text-left text-sm">
          <thead><tr className="bg-[#10243e] text-neutral-100"><th scope="col" className="px-3 py-2.5">Masa</th><th scope="col" className="px-3 py-2.5">Silnik / wariant</th><th scope="col" className="px-3 py-2.5">Lokalizacja</th><th scope="col" className="px-3 py-2.5">Główne obwody</th></tr></thead>
          <tbody>{rows.map((g, i) => (
            <tr key={`${g.code}-${g.engine}-${i}`} className="border-t border-white/10 align-top">
              <th scope="row" className="px-3 py-2.5 font-mono tabular-nums font-bold text-[#ffb340]">{g.code}</th>
              <td className="px-3 py-2.5 text-neutral-200">{g.engine}</td>
              <td className="px-3 py-2.5 text-neutral-200">{g.location}</td>
              <td className="px-3 py-2.5 text-neutral-300">{g.circuits}<span className="block text-xs text-neutral-400">{g.source}</span></td>
            </tr>))}</tbody>
        </table>
      </div>
      {rows.length === 0 && <p className="mt-3 text-neutral-200">Brak rekordów dla tego wyszukiwania w roczniku {year}.</p>}
    </div>
  );
}

function Pinouts() {
  const [setId, setSetId] = useState(PIN_SETS[0].id);
  const [connector, setConnector] = useState('');
  const [query, setQuery] = useState('');
  const id = useId();
  const set = PIN_SETS.find(s => s.id === setId) ?? PIN_SETS[0];
  const rows = useMemo(() => set.pins.filter(p => (!connector || p.connector === connector) && norm(`${p.connector} ${p.pin} ${p.color} ${p.circuit} ${p.funcPl} ${p.funcEn}`).includes(norm(query))), [set, connector, query]);
  return (
    <div data-testid="pinout-table">
      <WireLegend />
      <div className="mt-4 flex flex-col flex-wrap gap-2 lg:flex-row lg:items-center">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Zestaw pinoutu: rocznik i silnik">
          {PIN_SETS.map(s => (
            <button key={s.id} type="button" aria-pressed={setId === s.id} onClick={() => setSetId(s.id)} className={btn(setId === s.id)}>
              <span className="font-mono tabular-nums">{s.year}</span>&nbsp;{s.engine}
            </button>
          ))}
        </div>
        <label className="flex min-h-11 items-center gap-2 text-sm text-neutral-200">Złącze
          <select value={connector} onChange={e => setConnector(e.target.value)} aria-label="Złącze VCM" className={selectCls}>
            <option value="">C1–C4</option>{['C1', 'C2', 'C3', 'C4'].map(c => <option key={c} value={c}>{c}</option>)}
          </select>
        </label>
        <label htmlFor={id} className="sr-only">Szukaj pinu VCM</label>
        <input id={id} type="search" value={query} onChange={e => setQuery(e.target.value)} placeholder="Szukaj: pin, kolor, obwód, funkcja…" autoComplete="off" className={inputCls} />
      </div>
      <p className="mt-2 text-sm text-neutral-300" aria-live="polite">Metryczka: rocznik <span className="font-mono tabular-nums">{set.year}</span>, silnik {set.engine}, {set.controller}. Źródło: {set.source}. Pinów: <span className="font-mono tabular-nums">{rows.length}</span> / 120.</p>
      <div className="mt-3 min-w-0 overflow-x-auto rounded-lg border border-white/10">
        <table className="w-full min-w-[620px] text-left text-sm">
          <thead><tr className="bg-[#10243e] text-neutral-100"><th scope="col" className="px-3 py-2.5">Złącze–pin</th><th scope="col" className="px-3 py-2.5">Kolor przewodu</th><th scope="col" className="px-3 py-2.5">Obwód</th><th scope="col" className="px-3 py-2.5">Funkcja</th></tr></thead>
          <tbody>{rows.map(p => (
            <tr key={`${p.connector}-${p.pin}`} className="border-t border-white/10 align-top">
              <th scope="row" className="px-3 py-2 font-mono tabular-nums font-bold text-[#ffb340]">{p.connector}-{p.pin}</th>
              <td className="px-3 py-2 font-mono tabular-nums text-neutral-100">{p.color}</td>
              <td className="px-3 py-2 font-mono tabular-nums text-neutral-100">{p.circuit}</td>
              <td className="px-3 py-2 text-neutral-200">{p.funcPl}<span className="block text-xs text-neutral-400">{p.funcEn}</span></td>
            </tr>))}</tbody>
        </table>
      </div>
      {rows.length === 0 && <p className="mt-3 text-neutral-200">Brak pinów dla tego wyszukiwania w zestawie {set.year} {set.engine}.</p>}
    </div>
  );
}

function Vacuum() {
  const [setId, setSetId] = useState(VACUUM_SETS[2].id);
  const set = VACUUM_SETS.find(s => s.id === setId) ?? VACUUM_SETS[0];
  return (
    <div data-testid="vacuum-table">
      <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Wariant podciśnień: rocznik i silnik">
        {VACUUM_SETS.map(s => (
          <button key={s.id} type="button" aria-pressed={setId === s.id} onClick={() => setSetId(s.id)} className={btn(setId === s.id)}>
            <span className="font-mono tabular-nums">{s.year}</span>&nbsp;{s.engine}
          </button>
        ))}
      </div>
      <p className="mt-2 text-sm text-neutral-300">Źródło: {set.source}. Tabela połączeń z rysunku routingu GM — bez rysunku SVG, bo rysunki GM nie są w skali i nie numerują portów kolektora (nie zgadujemy układu króćców).</p>
      <div className="mt-3 min-w-0 overflow-x-auto rounded-lg border border-white/10">
        <table className="w-full min-w-[520px] text-left text-sm">
          <thead><tr className="bg-[#10243e] text-neutral-100"><th scope="col" className="px-3 py-2.5">Źródło podciśnienia / początek</th><th scope="col" className="px-3 py-2.5">Odbiornik</th><th scope="col" className="px-3 py-2.5">Króciec / uwagi</th></tr></thead>
          <tbody>{set.rows.map((r, i) => (
            <tr key={i} className="border-t border-white/10 align-top">
              <td className="px-3 py-2.5 text-neutral-100">{r.from}</td>
              <td className="px-3 py-2.5 text-neutral-100">{r.to}</td>
              <td className="px-3 py-2.5 text-neutral-300">{r.note || '—'}</td>
            </tr>))}</tbody>
        </table>
      </div>
    </div>
  );
}

function CircuitTable({ rows, testId }: { rows: CircuitRow[]; testId: string }) {
  return (
    <div className="mt-3 min-w-0 overflow-x-auto rounded-lg border border-white/10" data-testid={testId}>
      <table className="w-full min-w-[480px] text-left text-sm">
        <thead><tr className="bg-[#10243e] text-neutral-100"><th scope="col" className="px-3 py-2.5">Element obwodu</th><th scope="col" className="px-3 py-2.5">Połączenie / dane GM</th></tr></thead>
        <tbody>{rows.map(r => (
          <tr key={r.element} className="border-t border-white/10 align-top">
            <th scope="row" className="px-3 py-2.5 font-medium text-neutral-100">{r.element}</th>
            <td className="px-3 py-2.5 font-mono text-[13px] tabular-nums text-neutral-200">{r.detail}</td>
          </tr>))}</tbody>
      </table>
    </div>
  );
}

function FuelPump() {
  const [year, setYear] = useState<1996 | 1999>(1999);
  return (
    <div data-testid="fuel-pump-table">
      <WireLegend />
      <div className="mt-4"><YearToggle year={year} setYear={setYear} /></div>
      <p className="mt-2 text-sm text-neutral-300">{year === 1999
        ? 'Pełna tabela z kolorami i numerami obwodów jest ściśle 1999 (schemat SM 1999 6-866 dla 5.0/5.7 i 6-1970 dla 7.4).'
        : '1996 zweryfikowane osobno w SM 1996: wspólne są ECM B 20 A / CKT 440, sterowanie VCM C4-1 / CKT 465 i prime 2 s, a czujnik ciśnienia oleju jako backup występuje tylko w 1996. Kolorów i CKT zasilania/mas nie podajemy — brak schematu 8A w posiadanym Book 2.'}</p>
      <CircuitTable rows={year === 1999 ? FUEL_PUMP_1999 : FUEL_PUMP_1996} testId={`fuel-pump-${year}`} />
    </div>
  );
}

function Passlock() {
  return (
    <div data-testid="passlock-table">
      <WireLegend />
      <p className="mt-2 text-sm text-neutral-300">Zakres ściśle 1999 (SM 1999 Vol. 4, Theft Deterrent 8-754+, schemat Cell 133 na 8-757). Passlock w GMT400 blokuje wtryskiwacze przez VCM, nie rozrusznik.</p>
      <CircuitTable rows={PASSLOCK_1999} testId="passlock-1999" />
    </div>
  );
}

export default function ElectricalTables({ kind }: { kind: ElectricalKind }) {
  if (kind === 'grounds') return <Grounds />;
  if (kind === 'pinouts') return <Pinouts />;
  if (kind === 'vacuum') return <Vacuum />;
  if (kind === 'fuel-pump') return <FuelPump />;
  if (kind === 'fuses-relays') return <FusesRelays />;
  if (kind === 'ignition-order') return <IgnitionOrder />;
  if (kind === 'belt') return <BeltDiagram />;
  return <Passlock />;
}
