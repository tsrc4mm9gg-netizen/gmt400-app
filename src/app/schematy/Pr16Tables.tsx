'use client';
import Link from 'next/link';
import { useId, useMemo, useState } from 'react';
import { BELT_NOTE, BELT_PULLEY_CODES, BELT_SETS, beltPath, FUSE_AMP_SETS, IGNITION_NOTE, IGNITION_SETS, RELAY_SETS, type BeltPulley } from '@/lib/schematics-pr16';
import { cn } from '@/lib/cn';

const norm = (s: string) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ł/g, 'l');
const btn = (active: boolean) => cn('inline-flex min-h-11 items-center rounded-md border px-3 text-sm font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300',
  active ? 'border-[#ffb340] bg-[#ffb340] text-[#241503]' : 'border-white/15 bg-[#10243e] text-[#f2f6fc] hover:border-white/30');
const inputCls = 'min-h-11 min-w-[220px] flex-1 rounded-md border border-white/15 bg-[#060f1e] px-3 text-base text-white placeholder:text-neutral-400 focus:border-[#ffb340] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300';
const th = 'px-3 py-2.5';
const td = 'px-3 py-2.5';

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

/** Amperaż bezpieczników + przekaźniki — wyłącznie 1996 i 1999 osobno (SM 1996 / SM 1999). */
export function FusesRelays() {
  const [year, setYear] = useState<1996 | 1999>(1999);
  const [query, setQuery] = useState('');
  const id = useId();
  const set = FUSE_AMP_SETS.find(s => s.year === year) ?? FUSE_AMP_SETS[0];
  const relays = RELAY_SETS.find(s => s.year === year) ?? RELAY_SETS[0];
  const q = norm(query);
  const rows = useMemo(() => set.rows.filter(r => norm(`${r.box} ${r.pos} ${r.name} ${r.amps} ${r.note ?? ''}`).includes(q)), [set, q]);
  const relayRows = useMemo(() => relays.rows.filter(r => norm(`${r.name} ${r.location} ${r.fuse}`).includes(q)), [relays, q]);
  return (
    <div data-testid="fuses-relays-table">
      <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:items-center">
        <YearToggle year={year} setYear={setYear} />
        <label htmlFor={id} className="sr-only">Szukaj bezpiecznika lub przekaźnika</label>
        <input id={id} type="search" value={query} onChange={e => setQuery(e.target.value)} placeholder="Szukaj: ECM, 20 A, pompa, klakson…" autoComplete="off" className={inputCls} />
      </div>
      <p className="mt-2 text-sm text-neutral-300" aria-live="polite">
        Amperaż i przekaźniki ściśle dla rocznika <span className="font-mono tabular-nums">{year}</span> — {set.source}. Dla 1995 i 1997–1998 amperażu nie podajemy: brak fabrycznego manuala GM w zbiorze, a wartości różnią się między rocznikami (np. 4WD 25 A w 1996 i 20 A w 1999). Bezpieczników: <span className="font-mono tabular-nums">{rows.length}</span>, przekaźników: <span className="font-mono tabular-nums">{relayRows.length}</span>.
      </p>
      <div className="mt-3 min-w-0 overflow-x-auto rounded-lg border border-white/10">
        <table className="w-full min-w-[560px] text-left text-sm">
          <caption className="sr-only">Amperaż bezpieczników {year}</caption>
          <thead><tr className="bg-[#10243e] text-neutral-100"><th scope="col" className={th}>Skrzynka</th><th scope="col" className={th}>Gniazdo</th><th scope="col" className={th}>Nazwa</th><th scope="col" className={th}>Amperaż</th><th scope="col" className={th}>Uwagi</th></tr></thead>
          <tbody>{rows.map(r => (
            <tr key={`${r.box}-${r.pos}`} className="border-t border-white/10 align-top">
              <td className={`${td} text-neutral-300`}>{r.box}</td>
              <th scope="row" className={`${td} font-mono tabular-nums font-bold text-[#ffb340]`}>{r.pos}</th>
              <td className={`${td} font-mono tabular-nums text-neutral-100`}>{r.name}</td>
              <td className={`${td} font-mono tabular-nums font-semibold text-white`}>{r.amps}</td>
              <td className={`${td} text-neutral-300`}>{r.note ?? '—'}</td>
            </tr>))}</tbody>
        </table>
      </div>
      {rows.length === 0 && <p className="mt-3 text-neutral-200">Brak bezpieczników dla tego wyszukiwania w roczniku {year}.</p>}
      <h3 className="mt-5 text-base font-semibold text-silver-300">Przekaźniki {year}</h3>
      <p className="mt-1 text-sm text-neutral-300">Źródło: {relays.source}.</p>
      <div className="mt-3 min-w-0 overflow-x-auto rounded-lg border border-white/10">
        <table className="w-full min-w-[560px] text-left text-sm">
          <caption className="sr-only">Przekaźniki {year}</caption>
          <thead><tr className="bg-[#10243e] text-neutral-100"><th scope="col" className={th}>Przekaźnik</th><th scope="col" className={th}>Lokalizacja / gniazdo</th><th scope="col" className={th}>Powiązany bezpiecznik</th></tr></thead>
          <tbody>{relayRows.map(r => (
            <tr key={r.name} className="border-t border-white/10 align-top">
              <th scope="row" className={`${td} font-medium text-neutral-100`}>{r.name}</th>
              <td className={`${td} text-neutral-200`}>{r.location}</td>
              <td className={`${td} font-mono tabular-nums text-neutral-100`}>{r.fuse}</td>
            </tr>))}</tbody>
        </table>
      </div>
      {relayRows.length === 0 && <p className="mt-3 text-neutral-200">Brak przekaźników dla tego wyszukiwania w roczniku {year}.</p>}
    </div>
  );
}


/* ===== Rysunek techniczny CAD / blueprint (DESIGN.md: granat + bursztyn) =====
   Siatka inżynierska, ramka z metryczką, warstwowa geometria kół i kody
   mono zamiast pełnych nazw w kółkach — ostre na 390 px i 1280 px. */

const MONO = 'var(--font-geist-mono), ui-monospace, SFMono-Regular, monospace';
const STEEL = '#9fb6d8';
const INK = '#e8eef7';
const AMBER = '#ffb340';

/** Siatka blueprint: drobna 18 px + główna 90 px, krycie 5–7%. */
function CadGrid({ id, x, y, w, h }: { id: string; x: number; y: number; w: number; h: number }) {
  return (
    <>
      <defs>
        <pattern id={`${id}-s`} width="18" height="18" patternUnits="userSpaceOnUse">
          <path d="M 18 0 L 0 0 0 18" fill="none" stroke={STEEL} strokeOpacity="0.05" strokeWidth="0.6" />
        </pattern>
        <pattern id={`${id}-l`} width="90" height="90" patternUnits="userSpaceOnUse">
          <path d="M 90 0 L 0 0 0 90" fill="none" stroke={STEEL} strokeOpacity="0.07" strokeWidth="0.8" />
        </pattern>
        <radialGradient id={`${id}-steel`} cx="38%" cy="34%" r="80%">
          <stop offset="0%" stopColor="#2a4470" />
          <stop offset="62%" stopColor="#1a2f4d" />
          <stop offset="100%" stopColor="#12233c" />
        </radialGradient>
        <radialGradient id={`${id}-smooth`} cx="38%" cy="34%" r="80%">
          <stop offset="0%" stopColor="#33507c" />
          <stop offset="62%" stopColor="#223a5e" />
          <stop offset="100%" stopColor="#16283f" />
        </radialGradient>
      </defs>
      <rect x={x} y={y} width={w} height={h} fill="#081426" />
      <rect x={x} y={y} width={w} height={h} fill={`url(#${id}-s)`} />
      <rect x={x} y={y} width={w} height={h} fill={`url(#${id}-l)`} />
    </>
  );
}

/** Ramka rysunkowa 1 px + narożne znaczniki CAD. */
function CadFrame({ x, y, w, h }: { x: number; y: number; w: number; h: number }) {
  const c = 15;
  const corners = [
    `M ${x} ${y + c} L ${x} ${y} L ${x + c} ${y}`,
    `M ${x + w - c} ${y} L ${x + w} ${y} L ${x + w} ${y + c}`,
    `M ${x + w} ${y + h - c} L ${x + w} ${y + h} L ${x + w - c} ${y + h}`,
    `M ${x + c} ${y + h} L ${x} ${y + h} L ${x} ${y + h - c}`,
  ];
  return (
    <g fill="none">
      <rect x={x} y={y} width={w} height={h} stroke="rgba(255,255,255,0.22)" strokeWidth="1" />
      {corners.map(d => <path key={d} d={d} stroke={AMBER} strokeWidth="1.6" />)}
    </g>
  );
}

/** Metryczka górna: tytuł widoku + orientacja (bez zgadywania strony auta). */
function CadTitle({ x, y, w, title, right, sub }: { x: number; y: number; w: number; title: string; right: string; sub: string }) {
  return (
    <g fontFamily={MONO}>
      <rect x={x} y={y} width={w} height="44" fill="#0c1b30" stroke="rgba(255,255,255,0.16)" strokeWidth="1" />
      <line x1={x} y1={y + 26} x2={x + w} y2={y + 26} stroke="rgba(255,255,255,0.12)" strokeWidth="1" />
      <text x={x + 10} y={y + 18} fill={INK} fontSize="11.5" fontWeight="700" letterSpacing="1.6">{title}</text>
      <text x={x + w - 10} y={y + 18} textAnchor="end" fill={AMBER} fontSize="10" fontWeight="700" letterSpacing="1">{right}</text>
      <text x={x + 10} y={y + 38} fill={STEEL} fontSize="8.6" letterSpacing="0.8">{sub}</text>
    </g>
  );
}

/** Krzyż osiowy koła (linie osi wystające poza obwód). */
function AxisCross({ x, y, r }: { x: number; y: number; r: number }) {
  const e = r + 7;
  return (
    <g stroke={STEEL} strokeOpacity="0.5" strokeWidth="0.7" strokeDasharray="6 3 1.5 3">
      <line x1={x - e} y1={y} x2={x + e} y2={y} />
      <line x1={x} y1={y - e} x2={x} y2={y + e} />
    </g>
  );
}

const hexPoints = (x: number, y: number, r: number) =>
  Array.from({ length: 6 }, (_, i) => {
    const a = (Math.PI / 3) * i + Math.PI / 6;
    return `${(x + r * Math.cos(a)).toFixed(1)},${(y + r * Math.sin(a)).toFixed(1)}`;
  }).join(' ');

/**
 * Koło pasowe warstwowo: kołnierz, wgłębienie bieżni, pierścienie rowków
 * albo gładka obręcz z podwójnym obramowaniem łożyska, piasta, otwory,
 * śruba centralna (sześciokąt) i krzyż osiowy. Kod mono na tabliczce
 * przy osi — pełna nazwa tylko w tabeli oznaczeń pod rysunkiem.
 */
function PulleyDrawing({ p, code, seqNo, gridId }: { p: BeltPulley; code: string; seqNo: number; gridId: string }) {
  const { x, y, r } = p;
  const ticks = Array.from({ length: 28 }, (_, i) => (2 * Math.PI * i) / 28);
  const holes = Array.from({ length: p.smooth ? 3 : 4 }, (_, i) => (2 * Math.PI * i) / (p.smooth ? 3 : 4) + 0.4);
  const plateW = code.length * 7.6 + 12;
  const badgeX = x - r * 0.74 - 9;
  const badgeY = y - r * 0.74 - 7;
  // Ramię napinacza: oś obrotu w stronę środka rysunku.
  const dx = 200 - x, dy = 215 - y, dist = Math.hypot(dx, dy) || 1;
  const pivot = { x: x + (dx / dist) * (r + 13), y: y + (dy / dist) * (r + 13) };
  return (
    <g>
      {p.id === 'napinacz' && (
        <g>
          <line x1={pivot.x} y1={pivot.y} x2={x} y2={y} stroke="#0a1830" strokeWidth="17" strokeLinecap="round" />
          <line x1={pivot.x} y1={pivot.y} x2={x} y2={y} stroke="#1e3454" strokeWidth="13" strokeLinecap="round" />
          <line x1={pivot.x} y1={pivot.y} x2={x} y2={y} stroke="rgba(255,255,255,0.20)" strokeWidth="1" strokeDasharray="4 3" />
          <circle cx={pivot.x} cy={pivot.y} r="7" fill="#0c1b30" stroke={STEEL} strokeWidth="1.4" />
          <circle cx={pivot.x} cy={pivot.y} r="2.4" fill={STEEL} />
          {/* Luzowanie: obrót ramienia przeciwnie do wskazówek zegara (SM 1999) */}
          <path d={`M ${x + r + 13} ${y + 4} A ${r + 13} ${r + 13} 0 0 0 ${x + 4} ${y - r - 13}`}
            fill="none" stroke={STEEL} strokeWidth="1.3" strokeDasharray="3.5 2.5" />
          <polygon points={`${x + 4},${y - r - 18} ${x - 1},${y - r - 9} ${x + 9},${y - r - 10}`} fill={STEEL} />
        </g>
      )}
      <AxisCross x={x} y={y} r={r} />
      {/* kołnierz zewnętrzny */}
      <circle cx={x} cy={y} r={r} fill={`url(#${gridId}-${p.smooth ? 'smooth' : 'steel'})`}
        stroke={p.smooth ? STEEL : '#c7d6ea'} strokeWidth="1.7" />
      {p.smooth ? (
        <>
          {/* gładka obręcz: podwójne obramowanie łożyska */}
          <circle cx={x} cy={y} r={r * 0.90} fill="none" stroke={STEEL} strokeOpacity="0.75" strokeWidth="1.2" />
          <circle cx={x} cy={y} r={r * 0.80} fill="#13263f" stroke="rgba(255,255,255,0.16)" strokeWidth="1" />
          <circle cx={x} cy={y} r={r * 0.46} fill="none" stroke={STEEL} strokeOpacity="0.8" strokeWidth="1.3" />
          <circle cx={x} cy={y} r={r * 0.38} fill="#1a2f4d" stroke="rgba(255,255,255,0.20)" strokeWidth="1" />
        </>
      ) : (
        <>
          {/* nacięcia kołnierza + wgłębienie bieżni + pierścienie rowków */}
          {ticks.map(a => (
            <line key={a} x1={x + r * 0.93 * Math.cos(a)} y1={y + r * 0.93 * Math.sin(a)}
              x2={x + r * Math.cos(a)} y2={y + r * Math.sin(a)} stroke="rgba(255,255,255,0.28)" strokeWidth="1" />
          ))}
          <circle cx={x} cy={y} r={r * 0.86} fill="#0a1830" stroke="rgba(255,255,255,0.20)" strokeWidth="1" />
          {[0.79, 0.72, 0.65].map(f => (
            <circle key={f} cx={x} cy={y} r={r * f} fill="none" stroke={STEEL} strokeOpacity="0.38" strokeWidth="1" />
          ))}
          <circle cx={x} cy={y} r={r * 0.54} fill="#13263f" stroke="rgba(255,255,255,0.18)" strokeWidth="1" />
        </>
      )}
      {/* otwory montażowe + piasta + śruba centralna */}
      {holes.map(a => (
        <circle key={a} cx={x + r * 0.42 * Math.cos(a)} cy={y + r * 0.42 * Math.sin(a)} r={Math.max(2, r * 0.065)}
          fill="#060f1e" stroke="rgba(255,255,255,0.35)" strokeWidth="0.8" />
      ))}
      <circle cx={x} cy={y} r={r * 0.27} fill="#1e3454" stroke="rgba(255,255,255,0.30)" strokeWidth="1" />
      <polygon points={hexPoints(x, y, Math.max(4.5, r * 0.15))} fill="#0c1b30" stroke={STEEL} strokeWidth="1.1" />
      <circle cx={x} cy={y} r="1.6" fill={AMBER} />
      {/* tabliczka z kodem przy osi */}
      <rect x={x - plateW / 2} y={y + r * 0.34} width={plateW} height="16" rx="2"
        fill="#060f1e" stroke={p.smooth ? STEEL : 'rgba(255,255,255,0.45)'} strokeWidth="1" />
      <text x={x} y={y + r * 0.34 + 11.5} textAnchor="middle" fill={INK} fontFamily={MONO}
        fontSize="10.5" fontWeight="700" letterSpacing="1">{code}</text>
      {/* numer w kolejności prowadzenia */}
      <rect x={badgeX} y={badgeY} width="19" height="14" rx="2" fill={AMBER} />
      <text x={badgeX + 9.5} y={badgeY + 10.5} textAnchor="middle" fill="#241503" fontFamily={MONO}
        fontSize="9" fontWeight="700">{String(seqNo).padStart(2, '0')}</text>
    </g>
  );
}

/** Legenda symboli na dole ramki rysunku paska. */
function BeltLegend({ x, y, gridId }: { x: number; y: number; gridId: string }) {
  return (
    <g fontFamily={MONO} fontSize="8.6" letterSpacing="0.6">
      <line x1={x} y1={y - 8} x2={x + 388} y2={y - 8} stroke="rgba(255,255,255,0.14)" strokeWidth="1" />
      <circle cx={x + 16} cy={y + 8} r="10" fill={`url(#${gridId}-steel)`} stroke="#c7d6ea" strokeWidth="1.3" />
      <circle cx={x + 16} cy={y + 8} r="6.5" fill="none" stroke={STEEL} strokeOpacity="0.5" />
      <circle cx={x + 16} cy={y + 8} r="2" fill={STEEL} />
      <text x={x + 32} y={y + 11.5} fill={INK}>ROWKOWANE</text>
      <circle cx={x + 112} cy={y + 8} r="10" fill={`url(#${gridId}-smooth)`} stroke={STEEL} strokeWidth="1.3" />
      <circle cx={x + 112} cy={y + 8} r="6.5" fill="none" stroke={STEEL} strokeOpacity="0.8" />
      <circle cx={x + 112} cy={y + 8} r="2" fill={STEEL} />
      <text x={x + 128} y={y + 11.5} fill={INK}>GŁADKIE [gł]</text>
      <polygon points={`${x + 224},${y + 8} ${x + 212},${y + 3.5} ${x + 212},${y + 12.5}`} fill={AMBER} />
      <text x={x + 230} y={y + 11.5} fill={INK}>BIEG PASKA</text>
      <text x={x + 378} y={y + 11.5} textAnchor="end" fill={STEEL}>TEN CCW</text>
    </g>
  );
}

/** Kolejność zapłonu i numeracja cylindrów — rysunek CAD ze źródeł SM 1996/SM 1999. */
export function IgnitionOrder() {
  const [engine, setEngine] = useState(IGNITION_SETS[1].engine);
  const set = IGNITION_SETS.find(s => s.engine === engine) ?? IGNITION_SETS[0];
  const left = set.leftBank.split(' · ');
  const right = set.rightBank.split(' · ');
  const rawId = useId().replace(/[^a-zA-Z0-9]/g, '');
  const gridId = `ign${rawId}`;
  const rows = Math.max(left.length, right.length);
  const top = 78;
  const step = 54;
  const blockH = rows * step + 26;
  const height = top + blockH + 46;
  const cyl = (n: string, cx: number, cy: number) => (
    <g key={`${cx}-${n}`}>
      <circle cx={cx} cy={cy} r="21" fill={`url(#${gridId}-steel)`} stroke="#c7d6ea" strokeWidth="1.5" />
      <circle cx={cx} cy={cy} r="15.5" fill="#0a1830" stroke="rgba(255,255,255,0.22)" strokeWidth="1" />
      <circle cx={cx} cy={cy} r="11" fill="none" stroke={STEEL} strokeOpacity="0.45" strokeWidth="1" />
      <text x={cx} y={cy + 5} textAnchor="middle" fill={INK} fontFamily={MONO} fontSize="15" fontWeight="700">{n}</text>
    </g>
  );
  return (
    <div data-testid="ignition-order-table">
      <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Silnik">
        {IGNITION_SETS.map(s => (
          <button key={s.engine} type="button" aria-pressed={engine === s.engine} onClick={() => setEngine(s.engine)} className={btn(engine === s.engine)}>{s.engine}</button>
        ))}
      </div>
      <p className="mt-3 text-sm text-neutral-300">
        Kolejność zapłonu{set.engine.includes('diesel') ? ' (wtrysku)' : ''}:{' '}
        <strong className="font-mono text-lg tabular-nums text-[#ffb340]">{set.order}</strong>
      </p>
      <figure className="mt-3 min-w-0 overflow-hidden rounded-lg border border-white/10 bg-[#0c1b30] p-2 sm:p-3">
        <svg viewBox={`0 0 400 ${height}`} role="img"
          aria-label={`Numeracja cylindrów ${set.engine}: bank lewy ${set.leftBank}, bank prawy ${set.rightBank}, przód silnika u góry rysunku`}
          className="mx-auto block h-auto w-full max-w-[520px]">
          <CadGrid id={gridId} x={6} y={6} w={388} h={height - 12} />
          <CadTitle x={6} y={6} w={388} title="NUMERACJA CYLINDRÓW" right={set.engine.toUpperCase()}
            sub="PRZÓD U GÓRY · BANK 1-3-5-7 PO PRAWEJ RĘCE PATRZĄCEGO" />
          {/* blok silnika: głowice LH/RH + dolina */}
          <g>
            <polygon points={`86,${top} 186,${top + 14} 186,${top + blockH - 14} 86,${top + blockH}`}
              fill="#10243e" fillOpacity="0.85" stroke="rgba(255,255,255,0.28)" strokeWidth="1.2" />
            <polygon points={`314,${top} 214,${top + 14} 214,${top + blockH - 14} 314,${top + blockH}`}
              fill="#10243e" fillOpacity="0.85" stroke="rgba(255,255,255,0.28)" strokeWidth="1.2" />
            <rect x="186" y={top + 14} width="28" height={blockH - 28} fill="#0a1830" stroke="rgba(255,255,255,0.16)" strokeWidth="1" />
            <line x1="200" y1={top - 8} x2="200" y2={top + blockH + 8} stroke={STEEL} strokeOpacity="0.45"
              strokeWidth="0.8" strokeDasharray="7 3 1.5 3" />
            <polygon points={`200,${top - 16} 194,${top - 5} 206,${top - 5}`} fill={AMBER} />
            <text x="136" y={top - 6} textAnchor="middle" fill={STEEL} fontFamily={MONO} fontSize="9.5" fontWeight="700" letterSpacing="1">BANK LEWY LH</text>
            <text x="264" y={top - 6} textAnchor="middle" fill={STEEL} fontFamily={MONO} fontSize="9.5" fontWeight="700" letterSpacing="1">BANK PRAWY RH</text>
            {left.map((n, i) => cyl(n, 136, top + 40 + i * step))}
            {right.map((n, i) => cyl(n, 264, top + 40 + i * step))}
            <text x="200" y={top + blockH + 24} textAnchor="middle" fill={STEEL} fontFamily={MONO} fontSize="8.6" letterSpacing="0.8">
              NUMERACJA OD PRZODU DO TYŁU · NIEPARZYSTE LH / PARZYSTE RH
            </text>
          </g>
          <CadFrame x={6} y={6} w={388} h={height - 12} />
        </svg>
        <figcaption className="px-1 pb-1 pt-2 text-sm text-neutral-300">
          Kolejność zapłonu{set.engine.includes('diesel') ? ' (wtrysku)' : ''}{' '}
          <span className="font-mono tabular-nums text-neutral-100">{set.order}</span> — {set.note}
        </figcaption>
      </figure>
      <p className="mt-3 text-sm text-neutral-300">{IGNITION_NOTE}</p>
      <p className="mt-2 text-sm text-neutral-300">Źródło: {set.source}. Zobacz też <Link href="/swiece" className="inline-flex min-h-11 items-center font-semibold text-silver-300 underline">świece zapłonowe</Link> i <a href="#ignition-hei-vortec" className="inline-flex min-h-11 items-center font-semibold text-silver-300 underline">schemat zapłonu HEI / Enhanced</a>.</p>
    </div>
  );
}

/**
 * Pasek wielorowkowy — rysunek CAD wg podpisanych rysunków SM 1996 Fig. 40–42
 * (topologia zgodna z SM 1999). Orientacja jak na rysunku GM: manuale nie
 * oznaczają strony auta, więc metryczka tego nie twierdzi — zero lustra.
 */
export function BeltDiagram() {
  const [setId, setSetId] = useState(BELT_SETS[0].id);
  const set = BELT_SETS.find(s => s.id === setId) ?? BELT_SETS[0];
  const byId = new Map(set.pulleys.map(p => [p.id, p]));
  const rawId = useId().replace(/[^a-zA-Z0-9]/g, '');
  const gridId = `belt${rawId}`;
  const codeOf = (p: BeltPulley) =>
    set.id === 'small-noac' && p.id === 'ac' ? 'IDL2' : (BELT_PULLEY_CODES[p.id] ?? p.id.toUpperCase());
  const ordered = set.sequence.map(id => byId.get(id)).filter((p): p is BeltPulley => Boolean(p));
  const sequenceLine = [...ordered, ordered[0]].map(p => p.label).join(' → ');
  const { d, arrows } = beltPath(set);
  const height = 500;
  return (
    <div data-testid="belt-diagram">
      <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Wariant paska: silnik i wyposażenie">
        {BELT_SETS.map(s => (
          <button key={s.id} type="button" aria-pressed={setId === s.id} onClick={() => setSetId(s.id)} className={btn(setId === s.id)}>{s.label}</button>
        ))}
      </div>
      <figure className="mt-3 min-w-0 overflow-hidden rounded-lg border border-white/10 bg-[#0c1b30] p-2 sm:p-3">
        <svg viewBox={`0 0 400 ${height}`} role="img"
          aria-label={`Prowadzenie paska wielorowkowego: ${set.label}. Kolejność: ${sequenceLine}. Koła [gł] pracują gładką stroną paska.`}
          className="mx-auto block h-auto w-full max-w-[540px]">
          <CadGrid id={gridId} x={6} y={6} w={388} h={height - 12} />
          <CadTitle x={6} y={6} w={388} title="WIDOK OD PRZODU SILNIKA" right="PASEK WIELOROWKOWY"
            sub="UKŁAD WG RYS. GM · ALT PO LEWEJ · STRONA AUTA: BRAK OZN." />
          <g transform="translate(0 52)">
            {/* pasek dwuwarstwowo: ciemny kontur + linia bursztynowa + krawędź */}
            <path d={d} fill="none" stroke="#040a14" strokeWidth="10" strokeLinejoin="round" />
            <path d={d} fill="none" stroke={AMBER} strokeWidth="6" strokeLinejoin="round" />
            <path d={d} fill="none" stroke="#ffe1ae" strokeOpacity="0.55" strokeWidth="1.1" strokeLinejoin="round" />
            {ordered.map((p, i) => (
              <PulleyDrawing key={p.id} p={p} code={codeOf(p)} seqNo={i + 1} gridId={gridId} />
            ))}
            {/* groty kierunku biegu paska na odcinkach prostych */}
            {arrows.map((a, i) => (
              <polygon key={i} points="7,0 -5,-4.6 -5,4.6" fill="#060f1e" stroke={AMBER} strokeWidth="1.2"
                transform={`translate(${a.x} ${a.y}) rotate(${a.angle})`} />
            ))}
          </g>
          <BeltLegend x={6} y={height - 30} gridId={gridId} />
          <CadFrame x={6} y={6} w={388} h={height - 12} />
        </svg>
        {/* tabela oznaczeń: kod na rysunku = pełna nazwa + typ + kolejność */}
        <div className="px-1 pt-3">
          <h3 className="text-sm font-semibold text-silver-300">Oznaczenia kół (kolejność prowadzenia)</h3>
          <ol className="mt-2 grid gap-x-5 gap-y-1.5 sm:grid-cols-2">
            {ordered.map((p, i) => (
              <li key={p.id} className="flex items-baseline gap-2 border-b border-white/[0.07] pb-1.5 text-sm">
                <span className="font-mono tabular-nums font-bold text-[#ffb340]">{String(i + 1).padStart(2, '0')}</span>
                <span className="min-w-12 font-mono font-bold tracking-wide text-white">{codeOf(p)}</span>
                <span className="text-neutral-100">{p.label.replace(' [gł]', '')}</span>
                <span className="ml-auto text-right text-xs text-neutral-400">{p.smooth ? 'gładkie [gł]' : 'rowkowane'}</span>
              </li>
            ))}
          </ol>
        </div>
        <p className="px-1 pt-3 text-sm text-neutral-100">
          <span className="font-semibold text-silver-300">Kolejność prowadzenia:</span> {sequenceLine}. Koła bez oznaczenia pracują stroną rowkowaną, [gł] — gładką (grzbietem paska).
        </p>
        <figcaption className="px-1 pb-1 pt-1 text-sm text-neutral-300">
          {set.note} Luzowanie napinacza: obrót ramienia przeciwnie do ruchu wskazówek zegara (SM 1999: 5.0/5.7 s. 6-47, 7.4 s. 6-463, 6.5 s. 6-253). Źródło: {set.source}.
        </figcaption>
      </figure>
      <p className="mt-2 text-sm text-neutral-300">{BELT_NOTE}</p>
    </div>
  );
}
