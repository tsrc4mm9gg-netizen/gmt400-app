'use client';

import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react';
import Link from 'next/link';
import { useStoredVehicleProfile } from '../../lib/vehicle-profile-store';
import { EMPTY_VEHICLE_PROFILE, VEHICLE_CATALOG, type VehicleProfile } from '../../lib/vehicle-profile';
import { collectExclusions, flowHasVersionIndependent, matchVehicle, nodeAvailability, replayPath, resolveFact, visibleSafety, visibleStop, type Facts, type Flow, type FlowRequirement } from '../../lib/diagnosis-flow';
import {
  buildDiagnozaUrl,
  hasUrlVehicleParams,
  isManualVehicleConfirmed,
  mergeUrlManualVehicle,
  parseManualVehicle,
  parseStoredManualVehicle,
  readFlowPathFromSearch,
  readStoredManualVehicle,
  readStoredManualVehicleRaw,
  subscribeManualVehicle,
  vehicleSignature,
  writeStoredManualVehicle,
  type ManualVehicleField,
  type ManualVehicleState,
} from '../../lib/diagnosis-manual-vehicle';

const OUTCOME_LABEL: Record<string, string> = {
  obserwacja: 'Obserwacja',
  'nieprawidłowy-wynik-testu': 'Nieprawidłowy wynik testu',
  'wskazanie-przyczyny': 'Wskazanie przyczyny',
  'konieczny-kolejny-test': 'Konieczny kolejny test',
  nierozstrzygnięte: 'Nierozstrzygnięte',
};
const COVERAGE_LABEL = {
  pasuje: 'Ścieżka pasuje do tej wersji auta.',
  częściowo: 'Ścieżka pasuje częściowo. Brakujące dane:',
  brak: 'Brak ścieżki dla tej wersji auta.',
} as const;
const UNAVAILABLE_TEXT = {
  'brak-wersji': 'Ten krok wymaga potwierdzonej wersji auta.',
  'brak-pasującego-źródła': 'Brak pasującego źródła dla tej wersji auta. To sprawdzenie nie jest dostępne.',
  'brak-danych-wersji': 'Brakuje danych o wersji auta potrzebnych do tego kroku. Uzupełnij wersję auta.',
  'źródło-bez-ustalonej-stosowalności': 'Brak udokumentowanego dopasowania źródła do tej wersji auta. To sprawdzenie nie jest dostępne.',
  'źródło-dla-innej-wersji': 'Źródło tego kroku dotyczy innej wersji auta niż wybrana. To sprawdzenie nie jest dostępne.',
} as const;
const answerBtn = 'flex min-h-14 w-full items-center justify-between gap-3 rounded-2xl border border-white/20 bg-neutral-950 px-4 py-3 text-left text-sm font-semibold text-white transition hover:border-silver-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-silver-500';
const btn = 'min-h-11 min-w-11 rounded-full border border-white/20 bg-neutral-950 px-4 py-2 text-left text-sm font-semibold text-white transition hover:border-silver-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-silver-500 disabled:cursor-not-allowed disabled:opacity-50';
const select = 'min-h-11 w-full rounded-xl border border-white/20 bg-neutral-950 px-3 text-sm text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-silver-500';

type Override = Partial<Pick<VehicleProfile, 'model' | 'year' | 'drive' | 'engine' | 'transmission'>>;
type Mode = 'wybór' | 'z-wersją' | 'bez-wersji';

const ALL_MODELS = [...new Set(Object.values(VEHICLE_CATALOG).flatMap(platforms => Object.values(platforms).flat()))];
const YEARS = Array.from({ length: 13 }, (_, i) => String(1988 + i));
const OTHER = 'inny / nie wiem';

const summary = (p: VehicleProfile) => [p.brand, p.model, p.year, p.engine, p.drive, p.transmission].filter(Boolean).join(' · ');

function readPending(): string[] {
  if (typeof window === 'undefined') return [];
  return readFlowPathFromSearch(window.location.search);
}
function writeFlowUrl(flowPath: string[], manualVehicle?: ManualVehicleState | null) {
  window.history.replaceState(
    null,
    '',
    buildDiagnozaUrl({
      flowPath,
      manualVehicle,
      preserveFromSearch: window.location.search,
    }),
  );
}

/**
 * Prowadzenie krok po kroku według ścieżki z rejestru. Logika przejść i bramek jest w src/lib/diagnosis-flow.ts.
 * Bez potwierdzonej wersji auta działają tylko kroki jawnie oznaczone jako niezależne od wersji.
 */
export default function FlowRunner({ flow }: { flow: Flow }) {
  return <FlowRunnerInner key={flow.id} flow={flow} />;
}

const MANUAL_FIELDS: ManualVehicleField[] = ['model', 'year', 'drive', 'engine', 'transmission'];

function FlowRunnerInner({ flow }: { flow: Flow }) {
  const garage = useStoredVehicleProfile();
  const storedRaw = useSyncExternalStore(subscribeManualVehicle, readStoredManualVehicleRaw, () => null);
  const manualState = useMemo<ManualVehicleState>(() => parseStoredManualVehicle(storedRaw), [storedRaw]);
  const override = useMemo<Override>(() => {
    const out: Override = {};
    for (const key of MANUAL_FIELDS) {
      if (manualState[key] !== undefined) out[key] = manualState[key] as never;
      else if (manualState.cleared?.includes(key)) out[key] = '' as never;
    }
    return out;
  }, [manualState]);
  const facts = useMemo<Facts>(() => manualState.facts ?? {}, [manualState.facts]);

  const profile = useMemo<VehicleProfile | null>(() => {
    const merged = { ...EMPTY_VEHICLE_PROFILE, ...(garage ?? {}), ...override };
    return merged.model ? merged : null;
  }, [garage, override]);
  const signature = vehicleSignature(profile);
  const isConfirmedMatch = Boolean(
    isManualVehicleConfirmed(manualState, profile) && matchVehicle(profile, flow).status === 'pasuje',
  );

  const [mode, setMode] = useState<Mode>(() => (isConfirmedMatch ? 'z-wersją' : 'wybór'));
  const [answers, setAnswers] = useState<string[]>(() => (isConfirmedMatch ? readPending() : []));
  const pending = useRef<string[]>(isConfirmedMatch ? [] : readPending());
  const headingRef = useRef<HTMLHeadingElement>(null);

  // Przy bezpośrednim montażu z adresem z parametrami wersji zsynchronizuj sesję bez nadpisania potwierdzenia tej samej wersji.
  useEffect(() => {
    const fromUrl = parseManualVehicle(window.location.search);
    const stored = readStoredManualVehicle();
    if (hasUrlVehicleParams(fromUrl)) {
      const merged = mergeUrlManualVehicle(fromUrl, stored);
      if (JSON.stringify(merged) !== JSON.stringify(stored)) {
        writeStoredManualVehicle(merged);
      }
    } else if (hasUrlVehicleParams(stored)) {
      writeFlowUrl(readPending(), stored);
    }
  }, []);

  const firstSignature = useRef(signature);
  const modeRef = useRef(mode);
  useEffect(() => {
    modeRef.current = mode;
  }, [mode]);

  // Zmiana wersji auta po potwierdzeniu unieważnia potwierdzenie, odpowiedzi, dane i wnioski.
  useEffect(() => {
    if (signature === firstSignature.current) return;
    firstSignature.current = signature;
    if (modeRef.current !== 'wybór') {
      const current = readStoredManualVehicle();
      const nextState: ManualVehicleState = { ...current };
      delete nextState.confirmed;
      delete nextState.facts;
      writeStoredManualVehicle(nextState);
      setMode('wybór');
      setAnswers([]);
      writeFlowUrl([], nextState);
    }
  }, [signature]);

  const activeProfile = mode === 'z-wersją' ? profile : null;
  const coverage = useMemo(() => matchVehicle(profile, flow), [profile, flow]);
  const replay = useMemo(() => replayPath(flow, activeProfile, facts, answers), [flow, activeProfile, facts, answers]);
  const exclusions = useMemo(() => collectExclusions(flow, replay.path), [flow, replay.path]);
  const node = flow.nodes[replay.currentId];
  const availability = node && mode !== 'wybór' && !replay.stopped ? nodeAvailability(node, activeProfile, facts, flow) : null;

  useEffect(() => {
    if (mode !== 'wybór') writeFlowUrl(replay.path.map(s => s.answerId), manualState);
  }, [mode, replay.path, manualState]);
  useEffect(() => { if (mode !== 'wybór') headingRef.current?.focus({ preventScroll: true }); }, [mode, replay.currentId, replay.stopped]);

  useEffect(() => {
    const onPopState = () => {
      const nextPath = readPending();
      if (modeRef.current === 'wybór') pending.current = nextPath;
      else setAnswers(nextPath);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  if (!node) return null;

  const start = (next: Mode) => {
    const current = readStoredManualVehicle();
    const nextState: ManualVehicleState = { ...current };
    if (next === 'z-wersją' && signature) {
      nextState.confirmed = signature;
    } else {
      delete nextState.confirmed;
      delete nextState.facts;
    }
    writeStoredManualVehicle(nextState);
    setMode(next);
    setAnswers(pending.current);
    pending.current = [];
  };
  const backToVersion = () => {
    const current = readStoredManualVehicle();
    const nextState: ManualVehicleState = { ...current };
    delete nextState.confirmed;
    delete nextState.facts;
    pending.current = [];
    setMode('wybór');
    setAnswers([]);
    writeStoredManualVehicle(nextState);
    writeFlowUrl([], nextState);
  };
  const updateField = (key: ManualVehicleField, value: string) => {
    const current = readStoredManualVehicle();
    const cleared = new Set<ManualVehicleField>(current.cleared ?? []);
    const nextState: ManualVehicleState = { ...current };
    delete nextState.confirmed;
    delete nextState.facts;
    if (value) {
      nextState[key] = value;
      cleared.delete(key);
    } else {
      delete nextState[key];
      if (garage && garage[key]) cleared.add(key); else cleared.delete(key);
    }
    if (cleared.size > 0) nextState.cleared = [...cleared]; else delete nextState.cleared;
    pending.current = [];
    writeStoredManualVehicle(nextState);
    writeFlowUrl([], nextState);
  };
  const updateFact = (key: string, value: string) => {
    const current = readStoredManualVehicle();
    const nextFacts: Facts = { ...(current.facts ?? {}), [key]: value };
    const nextState: ManualVehicleState = { ...current, facts: nextFacts };
    writeStoredManualVehicle(nextState);

    const splitIdx = replay.path.findIndex(step => {
      const stepNode = flow.nodes[step.nodeId];
      return stepNode && stepNode.kind !== 'result' && stepNode.requires?.some(r => r.key === key);
    });
    if (splitIdx !== -1 && facts[key] !== value) {
      const truncated = replay.path.slice(0, splitIdx).map(s => s.answerId);
      setAnswers(truncated);
      writeFlowUrl(truncated, nextState);
      return;
    }
    writeFlowUrl(mode !== 'wybór' ? replay.path.map(s => s.answerId) : [], nextState);
  };
  const choose = (answerId: string) => setAnswers([...replay.path.map(s => s.answerId), answerId]);
  const back = () => setAnswers(replay.path.slice(0, -1).map(s => s.answerId));

  if (mode === 'wybór') {
    const engines = [...new Set(flow.scope.flatMap(s => s.engines ?? []))];
    const transmissions = [...new Set(flow.scope.flatMap(s => s.transmissions ?? []))];
    const ENGINE_LABEL: Record<string, string> = { L31: 'L31 (Vortec 5.7, 8. znak VIN: R)' };
    const field = (key: keyof Override, label: string, options: string[], withOther = false, labels: Record<string, string> = {}) => (
      <label className="block text-sm text-neutral-200" key={key}>
        <span className="mb-1 block font-semibold text-white">{label}</span>
        <select className={select} data-testid={`flow-field-${key}`} value={profile ? (profile[key] as string) : ''} onChange={e => updateField(key, e.target.value)}>
          <option value="">Wybierz</option>
          {options.map(o => <option key={o} value={o}>{labels[o] ?? o}</option>)}
          {withOther && <option value={OTHER}>Inny / nie wiem</option>}
        </select>
      </label>
    );
    const source = !profile ? 'Nie ustawiono auta w garażu. Wybierz wersję ręcznie.' : Object.keys(override).length ? 'Wersja wybrana ręcznie. To nie jest weryfikacja auta.' : 'Dane z garażu, do potwierdzenia. To nie jest weryfikacja auta.';
    return (
      <section aria-label="Potwierdź auto" data-testid="flow-confirm" className="mt-4 rounded-3xl border border-white/15 bg-neutral-900 p-4 pb-28">
        <p className="!m-0 text-[11px] font-semibold uppercase tracking-[0.18em] text-silver-300">Ścieżka krok po kroku · etap 1</p>
        <h2 ref={headingRef} tabIndex={-1} className="!m-0 mt-1 text-lg font-bold text-white">Potwierdź auto</h2>
        <p className="mt-2 text-sm text-neutral-200" data-testid="flow-vehicle">{profile ? summary(profile) : 'Brak wybranej wersji auta.'}</p>
        <p className="mt-1 text-xs text-neutral-400">{source}</p>
        <div className="mt-3 grid gap-3">
          {field('model', 'Model', ALL_MODELS)}
          {field('year', 'Rok', YEARS)}
          {field('drive', 'Napęd', ['2WD', '4WD'])}
          {engines.length > 0 && field('engine', 'Silnik', engines, true, ENGINE_LABEL)}
          {engines.length > 0 && <p className="-mt-1 text-xs text-neutral-400" data-testid="flow-engine-hint">Ścieżka dotyczy silnika 5.7 Vortec oznaczonego L31. Jeśli w Twoim VIN-ie 8. znak to R, wybierz L31.</p>}
          {transmissions.length > 0 && field('transmission', 'Skrzynia', transmissions, true)}
        </div>
        <p className="mt-3 text-sm font-semibold text-white" data-testid="flow-coverage">
          {!profile ? 'Wybierz wersję auta, aby sprawdzić dopasowanie ścieżki.' : <>{COVERAGE_LABEL[coverage.status]} {coverage.status === 'częściowo' && coverage.missing.join(', ')}</>}
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          {profile && coverage.status === 'pasuje' && <button type="button" className={btn} data-testid="flow-confirm-yes" onClick={() => start('z-wersją')}>Potwierdzam wersję auta, dalej</button>}
          {coverage.status !== 'pasuje' && flowHasVersionIndependent(flow) && <button type="button" className={btn} data-testid="flow-version-free" onClick={() => start('bez-wersji')}>Tylko obserwacje niezależne od wersji</button>}
          <Link href="/moj-samochod" className={`${btn} inline-flex items-center`}>Ustaw auto w profilu</Link>
        </div>
      </section>
    );
  }

  const safety = visibleSafety(node);
  const stopText = replay.stopped ? visibleStop(node) : null;
  const unavailable = availability && !availability.available ? availability : null;
  const activeReqs: FlowRequirement[] = [];
  if (mode === 'z-wersją') {
    const seenReq = new Set<string>();
    for (const n of [...replay.path.map(s => flow.nodes[s.nodeId]), node]) {
      if (!n || n.kind === 'result' || !n.requires?.length) continue;
      for (const req of n.requires) {
        if (!seenReq.has(req.key) && facts[req.key]) {
          seenReq.add(req.key);
          activeReqs.push(req);
        }
      }
    }
  }

  return (
    <section aria-label={flow.title} data-testid="flow-step" className="mt-4 rounded-3xl border border-white/15 bg-neutral-900 p-4 pb-28">
      <p className="!m-0 text-[11px] font-semibold uppercase tracking-[0.18em] text-silver-300" data-testid="flow-step-number">Ścieżka krok po kroku · krok {replay.path.length + 1}</p>
      {replay.path.length > 0 && (
        <nav aria-label="Przebieg ścieżki" className="mt-2" data-testid="flow-trail">
          <ol className="flex flex-wrap items-center gap-x-1.5 gap-y-1 text-xs text-neutral-400">
            {replay.path.map((step, i) => (
              <li key={`${step.nodeId}-${i}`} className="flex items-center gap-1.5">
                <span className="rounded-full border border-white/15 px-2 py-0.5">{i + 1}. {flow.nodes[step.nodeId]?.title ?? step.nodeId}</span>
                <span aria-hidden="true">→</span>
              </li>
            ))}
            <li aria-current="step" className="rounded-full border border-silver-500/60 bg-white/5 px-2 py-0.5 font-semibold text-silver-200">{replay.path.length + 1}. {node.title}</li>
          </ol>
        </nav>
      )}
      <h2 ref={headingRef} tabIndex={-1} className="!m-0 mt-2 text-lg font-bold text-white" data-testid="flow-title">
        {replay.stopped ? 'Zatrzymaj się na tym kroku' : unavailable ? (unavailable.reason === 'brak-danych' ? 'Potrzebna dana do kroku' : 'Krok niedostępny') : node.title}
      </h2>
      <p className="mt-1 text-xs text-neutral-400" data-testid="flow-mode">{mode === 'bez-wersji' ? 'Bez potwierdzonej wersji: tylko obserwacje niezależne od wersji.' : `Wersja: ${profile ? summary(profile) : ''}`}</p>
      {mode === 'z-wersją' && Object.keys(override).length > 0 && (
        <p className="mt-1 text-xs text-neutral-400" data-testid="flow-manual-note">
          Wersja wybrana ręcznie, to nie jest weryfikacja auta.
        </p>
      )}
      {activeReqs.length > 0 && (
        <div className="mt-2 space-y-2">
          {activeReqs.map(req => (
            <div key={req.key} role="group" aria-label={req.label} className="flex flex-wrap items-center gap-2 text-xs text-neutral-300" data-testid={`flow-fact-${req.key}`}>
              <span>{req.label}</span>
              {req.options.map(o => {
                const active = facts[req.key] === o.id;
                return (
                  <button
                    key={o.id}
                    type="button"
                    aria-pressed={active}
                    data-testid={`flow-fact-${req.key}-${o.id}`}
                    onClick={() => updateFact(req.key, o.id)}
                    className={`min-h-11 rounded-full border px-3 py-1 font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-silver-500 ${active ? 'border-silver-400 bg-silver-400 text-neutral-950' : 'border-white/20 bg-neutral-950 text-neutral-100 hover:border-silver-500'}`}
                  >
                    {o.label}
                  </button>
                );
              })}
            </div>
          ))}
        </div>
      )}
      {exclusions.length > 0 && <p className="mt-2 text-sm text-neutral-200" data-testid="flow-excluded">Co już wykluczono: {exclusions.join(', ')}</p>}
      {replay.stopped ? (
        <div data-testid="flow-stop" className="mt-3 rounded-2xl border border-amber-500/40 bg-amber-500/10 p-3 text-sm text-amber-100">
          {stopText ?? 'Dalsze kroki tej ścieżki są zatrzymane.'}
        </div>
      ) : unavailable ? (
        <div data-testid="flow-unavailable" className="mt-3 space-y-3">
          {unavailable.reason === 'brak-danych' ? (
            unavailable.missing.map(req => (
              <div key={req.key} role="group" aria-label={req.label}>
                <p className="!m-0 text-sm font-bold text-white">{req.label}</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {req.options.map(o => (
                    <button key={o.id} type="button" className={btn} aria-pressed={facts[req.key] === o.id} onClick={() => updateFact(req.key, o.id)}>{o.label}</button>
                  ))}
                </div>
              </div>
            ))
          ) : (
            <>
              <p className="text-sm text-neutral-200">{UNAVAILABLE_TEXT[unavailable.reason]}{unavailable.missingVersion.length > 0 && ` (${unavailable.missingVersion.join(', ')})`}</p>
              {(unavailable.reason === 'brak-wersji' || unavailable.reason === 'brak-danych-wersji') && <button type="button" className={btn} data-testid="flow-to-version" onClick={backToVersion}>Wybierz wersję auta</button>}
            </>
          )}
        </div>
      ) : (
        <>
          <p className="mt-2 text-sm text-neutral-200">{node.text}</p>
          {safety && <p className="mt-3 rounded-2xl border border-amber-500/40 bg-amber-500/10 p-3 text-sm text-amber-100" data-testid="flow-safety">{safety}</p>}
          {node.kind === 'result' ? (
            <div data-testid="flow-result" className="mt-3 space-y-2 text-sm text-neutral-200">
              <p className="!m-0 font-bold text-white">{OUTCOME_LABEL[node.outcome]}</p>
              {node.excluded.length > 0 && <p className="!m-0">Wykluczono: {node.excluded.join(', ')}</p>}
              {node.notChecked.length > 0 && <p className="!m-0">Nie sprawdzono: {node.notChecked.join(', ')}</p>}
            </div>
          ) : (
            <div className="mt-3 grid gap-2 sm:grid-cols-2" role="group" aria-label="Wybierz odpowiedź">
              {node.answers.map(a => <button key={a.id} type="button" className={answerBtn} data-testid={`flow-answer-${a.id}`} onClick={() => choose(a.id)}><span>{a.label}</span><span aria-hidden="true" className="shrink-0 text-silver-300">→</span></button>)}
            </div>
          )}
          {(node.details || node.sources.length > 0) && (
            <details className="mt-3 text-xs text-neutral-400" data-testid="flow-details">
              <summary className="flex min-h-11 cursor-pointer items-center font-semibold text-neutral-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-silver-500">Szczegóły i źródło</summary>
              {node.details && <p className="mt-2 !mb-0">{node.details}</p>}
              {node.sources.length > 0 && (
                <ul className="mt-2 list-none space-y-1 !p-0" data-testid="flow-sources">
                  {node.sources.map(s => <li key={s.url}>Źródło: {s.label} ({s.kind}, stosowalność {s.applicability})</li>)}
                </ul>
              )}
            </details>
          )}
        </>
      )}
      <div className="mt-3 flex flex-wrap gap-2">
        {replay.path.length > 0 && <button type="button" className={btn} onClick={back} data-testid="flow-back" aria-label="Wróć do poprzedniego kroku ścieżki">← Wstecz (poprzedni krok)</button>}
        <button type="button" className={btn} onClick={backToVersion} data-testid="flow-change-version">Zmień wersję auta</button>
      </div>
    </section>
  );
}

export { resolveFact };
