import type { ReactNode } from 'react';

/**
 * Etap 17 — wspólna rama rysunku CAD / blueprint dla schematów.
 * Wizualnie identyczna ze standardem PR16 (Pr16Tables.tsx): siatka
 * blueprint 18/90 px o kryciu 5–7%, ramka 1 px z bursztynowymi
 * narożnikami, metryczka u góry, legenda symboli na dole, kody mono.
 * Zaprojektowana tak, by PR18 obsłużył pozostałe schematy bez zmian
 * w tym pliku: rysunek dostaje obszar roboczy x 6..394, y 58..(h-42),
 * a pełne opisy idą do tabeli pod rysunkiem (prop `table`).
 * Paleta DESIGN.md: tło #060f1e, powierzchnie #0c1b30/#10243e,
 * bursztyn #ffb340 tylko dla kluczowych linii i aktywnych elementów.
 */

export const CAD_MONO = 'var(--font-geist-mono), ui-monospace, SFMono-Regular, monospace';
export const CAD_STEEL = '#9fb6d8';
export const CAD_INK = '#e8eef7';
export const CAD_AMBER = '#ffb340';
export const CAD_SURFACE = '#10243e';
export const CAD_BG = '#081426';
export const CAD_GROUND = '#7ee2a8';

export type CadLegendItem = {
  /** Symbol w legendzie: linia bursztynowa / stalowa / przerywana / masa / prostokąt. */
  swatch: 'amber' | 'steel' | 'dashed' | 'ground' | 'box' | 'empty';
  label: string;
};

/** Siatka blueprint: drobna 18 px + główna 90 px, krycie 5–7% (jak PR16). */
export function CadGrid({ id, x, y, w, h }: { id: string; x: number; y: number; w: number; h: number }) {
  return (
    <>
      <defs>
        <pattern id={`${id}-s`} width="18" height="18" patternUnits="userSpaceOnUse">
          <path d="M 18 0 L 0 0 0 18" fill="none" stroke={CAD_STEEL} strokeOpacity="0.05" strokeWidth="0.6" />
        </pattern>
        <pattern id={`${id}-l`} width="90" height="90" patternUnits="userSpaceOnUse">
          <path d="M 90 0 L 0 0 0 90" fill="none" stroke={CAD_STEEL} strokeOpacity="0.07" strokeWidth="0.8" />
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
      <rect x={x} y={y} width={w} height={h} fill={CAD_BG} />
      <rect x={x} y={y} width={w} height={h} fill={`url(#${id}-s)`} />
      <rect x={x} y={y} width={w} height={h} fill={`url(#${id}-l)`} />
    </>
  );
}

/** Ramka rysunkowa 1 px + bursztynowe znaczniki narożne CAD (jak PR16). */
export function CadFrameCorners({ x, y, w, h }: { x: number; y: number; w: number; h: number }) {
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
      {corners.map(d => <path key={d} d={d} stroke={CAD_AMBER} strokeWidth="1.6" />)}
    </g>
  );
}

/** Metryczka górna: tytuł widoku, roczniki/zakres po prawej, orientacja i źródło GM pod spodem. */
export function CadTitleBlock({ x, y, w, title, right, sub }: { x: number; y: number; w: number; title: string; right: string; sub: string }) {
  return (
    <g fontFamily={CAD_MONO}>
      <rect x={x} y={y} width={w} height="44" fill="#0c1b30" stroke="rgba(255,255,255,0.16)" strokeWidth="1" />
      <line x1={x} y1={y + 26} x2={x + w} y2={y + 26} stroke="rgba(255,255,255,0.12)" strokeWidth="1" />
      <text x={x + 10} y={y + 18} fill={CAD_INK} fontSize="11.5" fontWeight="700" letterSpacing="1.4">{title}</text>
      <text x={x + w - 10} y={y + 18} textAnchor="end" fill={CAD_AMBER} fontSize="10" fontWeight="700" letterSpacing="0.8">{right}</text>
      <text x={x + 10} y={y + 38} fill={CAD_STEEL} fontSize="8.6" letterSpacing="0.6">{sub}</text>
    </g>
  );
}

function LegendSwatch({ kind, x, y }: { kind: CadLegendItem['swatch']; x: number; y: number }) {
  if (kind === 'box') return <rect x={x} y={y - 6} width="16" height="12" rx="2" fill={CAD_SURFACE} stroke={CAD_STEEL} strokeWidth="1.2" />;
  if (kind === 'empty') return <rect x={x} y={y - 6} width="16" height="12" rx="2" fill="none" stroke={CAD_STEEL} strokeOpacity="0.55" strokeDasharray="3 2.5" />;
  const stroke = kind === 'amber' ? CAD_AMBER : kind === 'ground' ? CAD_GROUND : CAD_STEEL;
  return <line x1={x} y1={y} x2={x + 16} y2={y} stroke={stroke} strokeWidth={kind === 'amber' ? 2.6 : 1.6} strokeDasharray={kind === 'dashed' ? '4 3' : undefined} />;
}

/** Legenda symboli na dole ramki — krótkie etykiety mono, maks. 4 pozycje w rzędzie. */
export function CadLegend({ x, y, w, items }: { x: number; y: number; w: number; items: CadLegendItem[] }) {
  const rows: CadLegendItem[][] = [];
  for (let i = 0; i < items.length; i += 3) rows.push(items.slice(i, i + 3));
  return (
    <g fontFamily={CAD_MONO} fontSize="8.6" letterSpacing="0.5">
      <line x1={x} y1={y - 8} x2={x + w} y2={y - 8} stroke="rgba(255,255,255,0.14)" strokeWidth="1" />
      {rows.map((row, r) => row.map((item, i) => {
        const cx = x + 10 + i * ((w - 16) / 3);
        const cy = y + 8 + r * 17;
        return (
          <g key={`${r}-${item.label}`}>
            <LegendSwatch kind={item.swatch} x={cx} y={cy - 3} />
            <text x={cx + 21} y={cy} fill={CAD_INK}>{item.label}</text>
          </g>
        );
      }))}
    </g>
  );
}

export type CadDiagramFrameProps = {
  /** Unikalny prefiks id gradientów/siatki (bez spacji). */
  id: string;
  testId: string;
  title: string;
  right: string;
  sub: string;
  /** Wysokość viewBox (szerokość stała 400, jak rysunki PR16). */
  height: number;
  ariaLabel: string;
  legend: CadLegendItem[];
  caption?: ReactNode;
  /** Tabela oznaczeń pod rysunkiem: kod na rysunku = pełny opis. */
  table?: ReactNode;
  children: ReactNode;
};

/**
 * Cały rysunek CAD: figura + SVG (siatka, metryczka, treść, legenda, ramka)
 * + tabela oznaczeń i podpis pod rysunkiem. Treść rysuje się w obszarze
 * x 14..386, y 62..(height-52) — metryczka i legenda mają swoje pasy.
 */
export default function CadDiagramFrame({ id, testId, title, right, sub, height, ariaLabel, legend, caption, table, children }: CadDiagramFrameProps) {
  const legendRows = Math.ceil(legend.length / 3);
  const legendY = height - 14 - legendRows * 17;
  return (
    <figure data-testid={testId} className="min-w-0 overflow-hidden rounded-lg border border-white/10 bg-[#0c1b30] p-2 sm:p-3">
      <svg viewBox={`0 0 400 ${height}`} role="img" aria-label={ariaLabel} className="mx-auto block h-auto w-full max-w-[560px]">
        <CadGrid id={id} x={6} y={6} w={388} h={height - 12} />
        <CadTitleBlock x={6} y={6} w={388} title={title} right={right} sub={sub} />
        {children}
        <CadLegend x={6} y={legendY} w={388} items={legend} />
        <CadFrameCorners x={6} y={6} w={388} h={height - 12} />
      </svg>
      {table}
      {caption && <figcaption className="px-1 pb-1 pt-3 text-sm text-neutral-300">{caption}</figcaption>}
    </figure>
  );
}

/** Tabela oznaczeń pod rysunkiem: kod mono = pełna nazwa/opis (styl PR16). */
export function CadCodeTable({ heading, rows }: { heading: string; rows: { code: string; label: string; note?: string }[] }) {
  return (
    <div className="px-1 pt-3">
      <h3 className="text-sm font-semibold text-silver-300">{heading}</h3>
      <ol className="mt-2 grid gap-x-5 gap-y-1.5 sm:grid-cols-2">
        {rows.map(r => (
          <li key={r.code} className="flex items-baseline gap-2 border-b border-white/[0.07] pb-1.5 text-sm">
            <span className="min-w-14 shrink-0 font-mono font-bold tabular-nums tracking-wide text-[#ffb340]">{r.code}</span>
            <span className="min-w-0 text-neutral-100">{r.label}</span>
            {r.note && <span className="ml-auto shrink-0 text-right font-mono text-xs tabular-nums text-neutral-400">{r.note}</span>}
          </li>
        ))}
      </ol>
    </div>
  );
}

/** Krótki tekst mono na rysunku (kody, nie zdania). */
export function CadText({ x, y, children, size = 9.5, fill = CAD_INK, anchor = 'middle', weight = 700, spacing = 0.6 }: {
  x: number; y: number; children: ReactNode; size?: number; fill?: string;
  anchor?: 'start' | 'middle' | 'end'; weight?: number; spacing?: number;
}) {
  return (
    <text x={x} y={y} textAnchor={anchor} fill={fill} fontFamily={CAD_MONO} fontSize={size} fontWeight={weight} letterSpacing={spacing}>
      {children}
    </text>
  );
}
