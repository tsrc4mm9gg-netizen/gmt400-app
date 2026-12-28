'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import GuideGraphic from './GuideGraphic';
import {
  partHref,
  toolHref,
  type GuideGraphic as GuideGraphicData,
  type GuideNode,
  type GuidePart,
  type GuideTool,
} from '@/lib/guide-tree';
import { AFFILIATE_DISCLOSURE, amazonLinkLabel, amazonRel } from '@/lib/affiliate';

type Props = {
  nodes: Record<string, GuideNode>;
  startId: string;
  parts: GuidePart[];
  tools: GuideTool[];
  graphics: Record<string, GuideGraphicData>;
};

const KIND_LABEL: Record<GuideNode['kind'], string> = {
  start: 'Start — objaw',
  question: 'Pytanie',
  check: 'Sprawdzenie',
  solution: 'Rozwiązanie',
  info: 'Objaw',
};

const tileBtn =
  'flex min-h-14 w-full items-center justify-between gap-3 rounded-lg border border-white/10 bg-[var(--surface-strong)] px-4 py-3 text-left transition hover:border-amber-400/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400';
const chip =
  'inline-flex min-h-11 items-center gap-1 rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-semibold text-neutral-200 transition hover:border-amber-400/60 hover:text-amber-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400';
const partChip =
  'inline-flex min-h-11 items-center gap-1 rounded-lg border border-amber-500/40 bg-amber-600/10 px-3 py-1.5 text-xs font-semibold text-amber-300 transition hover:border-amber-400 hover:bg-amber-600/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400';

// Deep-link ?krok=<id węzła>: karty kodów i inne strony linkują wprost do
// kroku drzewka. Ścieżkę odtwarzamy BFS-em od startu po odpowiedziach.
function findPath(nodes: Record<string, GuideNode>, startId: string, targetId: string): string[] | null {
  if (!nodes[targetId]) return null;
  if (targetId === startId) return [startId];
  const queue: string[][] = [[startId]];
  const seen = new Set([startId]);
  while (queue.length) {
    const current = queue.shift()!;
    for (const answer of nodes[current[current.length - 1]]?.answers ?? []) {
      if (seen.has(answer.next) || !nodes[answer.next]) continue;
      const nextPath = [...current, answer.next];
      if (answer.next === targetId) return nextPath;
      seen.add(answer.next);
      queue.push(nextPath);
    }
  }
  // Węzeł istnieje, ale nieosiągalny ze startu — pokaż go samego, z powrotem do startu.
  return [startId, targetId];
}

/**
 * Drzewko decyzyjne przewodnika: kafelki objawów, kroki pomiarowe, liście
 * rozwiązań z częściami (linki afiliacyjne) i linkami wewnętrznymi.
 * Wzorzec dla kolejnych drzewek — dane w src/lib/*-guide.ts.
 */
export default function GuideTree({ nodes, startId, parts, tools, graphics }: Props) {
  const [path, setPath] = useState<string[]>([startId]);

  useEffect(() => {
    const krok = new URLSearchParams(window.location.search).get('krok');
    if (!krok) return;
    const deepPath = findPath(nodes, startId, krok);
    // Jednorazowa synchronizacja z URL (system zewnętrzny) po hydracji —
    // inicjalizator useState z window dałby mismatch SSR/klient.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (deepPath) setPath(deepPath);
    // Tylko przy wejściu na stronę — dalszą nawigację prowadzi użytkownik.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const syncUrl = (nextPath: string[]) => {
    const url = new URL(window.location.href);
    const current = nextPath[nextPath.length - 1];
    if (current && current !== startId) url.searchParams.set('krok', current);
    else url.searchParams.delete('krok');
    window.history.replaceState(null, '', url);
  };
  const applyPath = (nextPath: string[]) => {
    setPath(nextPath);
    syncUrl(nextPath);
  };
  const headingRef = useRef<HTMLHeadingElement>(null);
  const partById = useMemo(() => new Map(parts.map(p => [p.id, p])), [parts]);
  const toolByName = useMemo(() => new Map(tools.map(t => [t.name, t])), [tools]);
  const node = nodes[path[path.length - 1]] ?? nodes[startId];

  const go = (next: string) => {
    applyPath([...path, next]);
    requestAnimationFrame(() => headingRef.current?.focus({ preventScroll: false }));
  };
  const back = () => applyPath(path.length > 1 ? path.slice(0, -1) : path);
  const restart = () => applyPath([startId]);

  const nodeParts = (node.partIds ?? []).map(id => partById.get(id)).filter((p): p is GuidePart => Boolean(p));
  const nodeTools = (node.toolNames ?? []).map(name => toolByName.get(name)).filter((t): t is GuideTool => Boolean(t));
  const graphic = node.graphic ? graphics[node.graphic] : undefined;

  return (
    <section aria-label="Drzewko decyzyjne przewodnika" data-testid="guide-tree" className="rounded-xl border border-white/10 bg-[var(--surface)] p-4 sm:p-6">
      {path.length > 1 && (
        <nav aria-label="Przebieg drzewka" className="mb-4" data-testid="guide-trail">
          <ol className="flex flex-wrap items-center gap-x-1.5 gap-y-1.5 text-xs text-neutral-400">
            {path.map((id, i) => (
              <li key={`${id}-${i}`} className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => applyPath(path.slice(0, i + 1))}
                  aria-current={i === path.length - 1 ? 'step' : undefined}
                  className={`min-h-11 rounded-md border px-3 py-1 transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400 ${i === path.length - 1 ? 'border-amber-400/60 bg-amber-600/10 font-semibold text-amber-200' : 'border-white/15 hover:border-amber-400/50'}`}
                >
                  {i + 1}. {nodes[id]?.title ?? id}
                </button>
                {i < path.length - 1 && <span aria-hidden="true">→</span>}
              </li>
            ))}
          </ol>
        </nav>
      )}

      <p className="!m-0 text-[11px] font-semibold uppercase tracking-[0.18em] text-amber-300" data-testid="guide-node-kind">
        {KIND_LABEL[node.kind]}{node.level ? ` · poziom: ${node.level}` : ''} · krok {path.length}
      </p>
      <h2 ref={headingRef} tabIndex={-1} className="!m-0 mt-1 text-xl font-bold text-white focus:outline-none" data-testid="guide-node-title">
        {node.title}
      </h2>
      <p className="mt-2 max-w-prose text-sm leading-relaxed text-neutral-300">{node.short}</p>

      {graphic && (
        <div className="mt-4">
          <GuideGraphic graphic={graphic} />
        </div>
      )}

      <div className="mt-4 space-y-3">
        {node.sections.map(section => (
          <details key={section.heading} className="rounded-lg border border-white/10 bg-neutral-950/60 px-4 py-2" open={node.kind === 'solution'}>
            <summary className="flex min-h-11 cursor-pointer items-center font-semibold text-neutral-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400">
              {section.heading}
            </summary>
            <div className="space-y-2 pb-3 text-sm leading-relaxed text-neutral-300">
              {section.body?.map(p => <p key={p} className="!m-0">{p}</p>)}
              {section.bullets && (
                <ul className="list-disc space-y-1.5 pl-5">
                  {section.bullets.map(b => <li key={b}>{b}</li>)}
                </ul>
              )}
              {section.steps && (
                <ol className="list-decimal space-y-1.5 pl-5">
                  {section.steps.map(s => <li key={s}>{s}</li>)}
                </ol>
              )}
            </div>
          </details>
        ))}
      </div>

      {node.values && node.values.length > 0 && (
        <div className="mt-4 overflow-x-auto rounded-lg border border-white/10">
          <table className="w-full min-w-[430px] text-left text-sm">
            <caption className="px-4 py-2 text-left font-semibold text-neutral-100">Wartości zweryfikowane</caption>
            <thead>
              <tr className="border-y border-white/10 bg-white/5 text-xs uppercase tracking-wide text-neutral-400">
                <th scope="col" className="px-4 py-2">Parametr</th>
                <th scope="col" className="px-4 py-2">Wartość</th>
                <th scope="col" className="px-4 py-2">Źródło</th>
              </tr>
            </thead>
            <tbody>
              {node.values.map(v => (
                <tr key={v.label} className="border-b border-white/5 last:border-0">
                  <th scope="row" className="px-4 py-2 font-medium text-neutral-200">{v.label}</th>
                  <td className="px-4 py-2 font-semibold text-amber-200">{v.value}</td>
                  <td className="px-4 py-2 text-xs text-neutral-400">{v.source}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {nodeParts.length > 0 && (
        <div className="mt-4 rounded-lg border border-amber-500/30 bg-[var(--surface-strong)] px-4 py-3" data-testid="guide-parts">
          <p className="!m-0 text-xs font-semibold uppercase tracking-wide text-amber-400">Części do tego kroku — kliknij numer</p>
          <ul className="mt-2.5 space-y-2">
            {nodeParts.map(part => (
              <li key={part.id} className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-neutral-300">
                <a href={partHref(part)} target="_blank" rel={amazonRel('de')} className={partChip} data-testid={`guide-part-${part.id}`}>
                  {part.number} <span className="font-normal opacity-70">{amazonLinkLabel(part)}</span> <span aria-hidden="true" className="opacity-60">↗</span>
                </a>
                <span>
                  {part.name}{part.gmNumber ? ` (GM ${part.gmNumber})` : ''} — {part.fitment}
                  {part.note ? <span className="block text-xs text-neutral-400">{part.note}</span> : null}
                </span>
              </li>
            ))}
          </ul>
          <p className="mt-2 text-[11px] leading-4 text-neutral-400">
            {AFFILIATE_DISCLOSURE}
          </p>
        </div>
      )}

      {nodeTools.length > 0 && (
        <div className="mt-4" data-testid="guide-tools">
          <p className="!m-0 text-xs font-semibold uppercase tracking-wide text-neutral-400">Narzędzia do tego kroku</p>
          <ul className="mt-2 flex flex-wrap gap-2">
            {nodeTools.map(tool => (
              <li key={tool.name}>
                <a href={toolHref(tool)} target="_blank" rel={amazonRel('de')} className={partChip} title={tool.note}>
                  {tool.name} <span className="font-normal opacity-70">{amazonLinkLabel({ search: tool.search })}</span> <span aria-hidden="true" className="opacity-60">↗</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}

      {(node.codes?.length || node.links?.length) && (
        <div className="mt-4" data-testid="guide-links">
          <p className="!m-0 text-xs font-semibold uppercase tracking-wide text-neutral-400">Powiązane na gmt400.pl</p>
          <ul className="mt-2 flex flex-wrap gap-2">
            {node.codes?.map(code => (
              <li key={code}>
                <Link href={`/kody-obd/${code.toLowerCase()}`} className={chip}>Kod {code}</Link>
              </li>
            ))}
            {node.links?.map(link => (
              <li key={link.href}>
                <Link href={link.href} className={chip}>{link.label}</Link>
              </li>
            ))}
          </ul>
        </div>
      )}

      {node.answers.length > 0 && (
        <div className="mt-5 grid gap-2 sm:grid-cols-2" role="group" aria-label="Wybierz odpowiedź" data-testid="guide-answers">
          {node.answers.map(answer => (
            <button key={`${answer.next}-${answer.label}`} type="button" className={tileBtn} data-testid={`guide-answer-${answer.next}`} onClick={() => go(answer.next)}>
              <span>
                <span className="block text-sm font-semibold text-white">{answer.label}</span>
                {answer.note && <span className="mt-0.5 block text-xs text-neutral-400">{answer.note}</span>}
              </span>
              <span aria-hidden="true" className="shrink-0 text-amber-300">→</span>
            </button>
          ))}
        </div>
      )}

      <details className="mt-4 text-xs text-neutral-400" data-testid="guide-sources">
        <summary className="flex min-h-11 cursor-pointer items-center font-semibold text-neutral-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400">
          Źródła tego kroku
        </summary>
        <ul className="mt-1 list-disc space-y-1 pl-5">
          {node.sources.map(s => <li key={s}>{s}</li>)}
        </ul>
      </details>

      <div className="mt-3 flex flex-wrap gap-2">
        {path.length > 1 && (
          <button type="button" className={chip} onClick={back} data-testid="guide-back">← Wstecz</button>
        )}
        {path.length > 1 && (
          <button type="button" className={chip} onClick={restart} data-testid="guide-restart">Od początku drzewka</button>
        )}
      </div>
    </section>
  );
}
