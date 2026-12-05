import { GMT400_YEAR_RANGE, VEHICLE_CATALOG, type VehicleMake, type VehiclePlatform } from './vehicle-profile';
import type { Facts } from './diagnosis-flow';

/** Krótkie nazwy parametrów adresu rozłączne z pytaniami objawów (diagnosis.ts) oraz `objaw` i `sciezka`. */
export const MANUAL_VEHICLE_PARAMS = {
  model: 'wm',
  year: 'wr',
  drive: 'wn',
  engine: 'ws',
  transmission: 'wt',
  skrzynia: 'wf',
} as const;

export const MANUAL_VEHICLE_STORAGE_KEY = 'gmt400_diagnoza_manual_vehicle_v1';
export const MANUAL_VEHICLE_EVENT = 'gmt400-manual-vehicle-change';
export const MANUAL_OTHER_VALUE = 'inny / nie wiem';

export const KNOWN_MANUAL_ENGINES = [
  'L03', 'L05', 'L19', 'L29', 'L30', 'L31', 'L35', 'L49', 'L56', 'L65', 'LB4', 'LH6', 'LL4',
  MANUAL_OTHER_VALUE,
] as const;

export const KNOWN_MANUAL_TRANSMISSIONS = [
  '4L60-E', '4L60E', '4L80-E', '4L80E', '700R4', 'NV3500', 'NV4500',
  'automatyczna', 'manualna', MANUAL_OTHER_VALUE,
] as const;

export const KNOWN_SKRZYNIA_FACTS = ['automatyczna', 'manualna'] as const;

export type ManualVehicleField = 'model' | 'year' | 'drive' | 'engine' | 'transmission';

export type ManualVehicleState = {
  model?: string;
  year?: string;
  drive?: string;
  engine?: string;
  transmission?: string;
  facts?: Facts;
  /** Pola świadomie wyczyszczone przez użytkownika (na „Wybierz”), aby nie wracały z garażu. */
  cleared?: ManualVehicleField[];
  /** Podpis wersji (`model|rok|napęd|silnik|skrzynia`) potwierdzonej w bieżącej karcie (tylko sessionStorage). */
  confirmed?: string;
};

const CLEARED_FIELDS: ManualVehicleField[] = ['model', 'year', 'drive', 'engine', 'transmission'];
const RESERVED_DIAGNOZA_PARAMS = new Set<string>([
  'objaw',
  'sciezka',
  ...Object.values(MANUAL_VEHICLE_PARAMS),
]);

const ENGINE_SET = new Set<string>(KNOWN_MANUAL_ENGINES);
const TRANSMISSION_SET = new Set<string>(KNOWN_MANUAL_TRANSMISSIONS);
const SKRZYNIA_SET = new Set<string>(KNOWN_SKRZYNIA_FACTS);

export type VehicleCatalog = Record<VehicleMake, Record<VehiclePlatform, string[]>> | Record<string, Record<string, string[]>>;

export function catalogModels(catalog: VehicleCatalog = VEHICLE_CATALOG): string[] {
  const models: string[] = [];
  if (!catalog || typeof catalog !== 'object') return models;
  for (const platforms of Object.values(catalog)) {
    if (!platforms || typeof platforms !== 'object') continue;
    for (const list of Object.values(platforms)) {
      if (!Array.isArray(list)) continue;
      for (const item of list) {
        if (typeof item === 'string' && item && !models.includes(item)) models.push(item);
      }
    }
  }
  return models;
}

function validYear(value: unknown): string | undefined {
  if (typeof value !== 'string') return undefined;
  const trimmed = value.trim();
  if (!/^\d{4}$/.test(trimmed)) return undefined;
  const num = Number(trimmed);
  if (num < GMT400_YEAR_RANGE[0] || num > GMT400_YEAR_RANGE[1]) return undefined;
  return trimmed;
}

function validDrive(value: unknown): string | undefined {
  if (typeof value !== 'string') return undefined;
  const trimmed = value.trim();
  return trimmed === '2WD' || trimmed === '4WD' ? trimmed : undefined;
}

function validModel(value: unknown, modelSet: Set<string>): string | undefined {
  if (typeof value !== 'string') return undefined;
  const trimmed = value.trim();
  return modelSet.has(trimmed) ? trimmed : undefined;
}

function validEngine(value: unknown): string | undefined {
  if (typeof value !== 'string') return undefined;
  const trimmed = value.trim();
  return ENGINE_SET.has(trimmed) ? trimmed : undefined;
}

function validTransmission(value: unknown): string | undefined {
  if (typeof value !== 'string') return undefined;
  const trimmed = value.trim();
  return TRANSMISSION_SET.has(trimmed) ? trimmed : undefined;
}

function validSkrzyniaFact(value: unknown): string | undefined {
  if (typeof value !== 'string') return undefined;
  const trimmed = value.trim();
  return SKRZYNIA_SET.has(trimmed) ? trimmed : undefined;
}

const CONFIRMED_PART_SAFE = /^[A-Za-z0-9 ./-]{0,40}$/;

function validConfirmedSignature(value: unknown, modelSet: Set<string>): string | undefined {
  if (typeof value !== 'string') return undefined;
  if (value.length === 0 || value.length > 180) return undefined;
  if (/[\r\n\0<>]/.test(value)) return undefined;
  const parts = value.split('|');
  if (parts.length !== 5) return undefined;
  const [model, year, drive, engine, transmission] = parts;
  if (!model || !modelSet.has(model)) return undefined;
  if (year !== '' && !validYear(year)) return undefined;
  if (drive !== '' && !validDrive(drive)) return undefined;
  if (!CONFIRMED_PART_SAFE.test(engine)) return undefined;
  if (!CONFIRMED_PART_SAFE.test(transmission)) return undefined;
  return value;
}

/** Buduje kanoniczny podpis wersji auta (`model|rok|napęd|silnik|skrzynia`). */
export function vehicleSignature(
  profile: { model?: string; year?: string; drive?: string; engine?: string; transmission?: string } | null | undefined,
): string {
  if (!profile?.model) return '';
  return [
    profile.model ?? '',
    profile.year ?? '',
    profile.drive ?? '',
    profile.engine ?? '',
    profile.transmission ?? '',
  ].join('|');
}

export function isManualVehicleConfirmed(
  state: ManualVehicleState | null | undefined,
  profile: { model?: string; year?: string; drive?: string; engine?: string; transmission?: string } | null | undefined,
): boolean {
  const sig = vehicleSignature(profile);
  return Boolean(sig && state?.confirmed && state.confirmed === sig);
}

export function sameManualVehicleFields(a: ManualVehicleState | null | undefined, b: ManualVehicleState | null | undefined): boolean {
  return (
    (a?.model ?? '') === (b?.model ?? '') &&
    (a?.year ?? '') === (b?.year ?? '') &&
    (a?.drive ?? '') === (b?.drive ?? '') &&
    (a?.engine ?? '') === (b?.engine ?? '') &&
    (a?.transmission ?? '') === (b?.transmission ?? '')
  );
}

/** Scala parametry wersji z adresu z zapisem sesyjnym: zachowuje potwierdzenie tylko przy tych samych polach wersji. */
export function mergeUrlManualVehicle(urlState: ManualVehicleState, storedState: ManualVehicleState): ManualVehicleState {
  if (!hasUrlVehicleParams(urlState)) return storedState;
  if (!sameManualVehicleFields(urlState, storedState)) {
    return urlState;
  }
  const merged: ManualVehicleState = { ...urlState };
  if (storedState.confirmed) merged.confirmed = storedState.confirmed;
  if (!merged.facts && storedState.facts) merged.facts = storedState.facts;
  return merged;
}

function readRawParam(source: Record<string, unknown>, shortKey: string, longKey: string): unknown {
  const vShort = Object.prototype.hasOwnProperty.call(source, shortKey) ? source[shortKey] : undefined;
  if (Array.isArray(vShort)) return vShort[0];
  if (vShort !== undefined) return vShort;
  const vLong = Object.prototype.hasOwnProperty.call(source, longKey) ? source[longKey] : undefined;
  return Array.isArray(vLong) ? vLong[0] : vLong;
}

function normalizeManualVehicle(
  state: ManualVehicleState | null | undefined,
  catalog: VehicleCatalog = VEHICLE_CATALOG,
): ManualVehicleState {
  if (!state || typeof state !== 'object') return {};
  const modelSet = new Set(catalogModels(catalog));
  const out: ManualVehicleState = {};
  const model = validModel(state.model, modelSet);
  const year = validYear(state.year);
  const drive = validDrive(state.drive);
  const engine = validEngine(state.engine);
  const transmission = validTransmission(state.transmission);
  const skrzynia = validSkrzyniaFact(state.facts?.skrzynia);
  const confirmed = validConfirmedSignature(state.confirmed, modelSet);

  if (model) out.model = model;
  if (year) out.year = year;
  if (drive) out.drive = drive;
  if (engine) out.engine = engine;
  if (transmission) out.transmission = transmission;
  if (skrzynia) out.facts = { skrzynia };
  if (confirmed) out.confirmed = confirmed;
  if (Array.isArray(state.cleared)) {
    const cleared = [...new Set(state.cleared.filter((f): f is ManualVehicleField => CLEARED_FIELDS.includes(f) && out[f] === undefined))];
    if (cleared.length) out.cleared = cleared;
  }
  return out;
}

/**
 * Odczytuje i waliduje ręcznie wybraną wersję auta oraz fakt `skrzynia` z adresu (`URLSearchParams` / query string)
 * albo obiektu. Nieznane lub niedozwolone wartości są bezpiecznie ignorowane.
 */
export function parseManualVehicle(input: unknown, catalog: VehicleCatalog = VEHICLE_CATALOG): ManualVehicleState {
  try {
    if (!input) return {};
    if (typeof input === 'string') {
      const cleaned = input.startsWith('?') ? input.slice(1) : input;
      return parseManualVehicle(new URLSearchParams(cleaned), catalog);
    }
    if (input instanceof URLSearchParams) {
      const obj: Record<string, string> = {};
      for (const key of Object.values(MANUAL_VEHICLE_PARAMS)) {
        const val = input.get(key);
        if (val !== null) obj[key] = val;
      }
      return parseManualVehicle(obj, catalog);
    }
    if (typeof input !== 'object' || Array.isArray(input)) return {};
    const rec = input as Record<string, unknown>;
    const rawFacts = Object.prototype.hasOwnProperty.call(rec, 'facts') ? rec.facts : undefined;
    const factSkrzynia =
      rawFacts && typeof rawFacts === 'object' && !Array.isArray(rawFacts)
        ? (rawFacts as Record<string, unknown>).skrzynia
        : undefined;
    const rawSkrzynia = readRawParam(rec, MANUAL_VEHICLE_PARAMS.skrzynia, 'skrzynia') ?? factSkrzynia;
    const rawConfirmed = Object.prototype.hasOwnProperty.call(rec, 'confirmed') ? rec.confirmed : undefined;

    return normalizeManualVehicle(
      {
        model: readRawParam(rec, MANUAL_VEHICLE_PARAMS.model, 'model') as string | undefined,
        year: readRawParam(rec, MANUAL_VEHICLE_PARAMS.year, 'year') as string | undefined,
        drive: readRawParam(rec, MANUAL_VEHICLE_PARAMS.drive, 'drive') as string | undefined,
        engine: readRawParam(rec, MANUAL_VEHICLE_PARAMS.engine, 'engine') as string | undefined,
        transmission: readRawParam(rec, MANUAL_VEHICLE_PARAMS.transmission, 'transmission') as string | undefined,
        facts: typeof rawSkrzynia === 'string' ? { skrzynia: rawSkrzynia } : undefined,
        cleared: Array.isArray(rec.cleared) ? (rec.cleared as ManualVehicleField[]) : undefined,
        confirmed: rawConfirmed as string | undefined,
      },
      catalog,
    );
  } catch {
    return {};
  }
}

/** Zapisuje zwalidowane pola wersji auta i faktu `skrzynia` do `URLSearchParams`. */
export function serializeManualVehicle(
  state: ManualVehicleState | null | undefined,
  catalog: VehicleCatalog = VEHICLE_CATALOG,
): URLSearchParams {
  const clean = normalizeManualVehicle(state, catalog);
  const params = new URLSearchParams();
  if (clean.model) params.set(MANUAL_VEHICLE_PARAMS.model, clean.model);
  if (clean.year) params.set(MANUAL_VEHICLE_PARAMS.year, clean.year);
  if (clean.drive) params.set(MANUAL_VEHICLE_PARAMS.drive, clean.drive);
  if (clean.engine) params.set(MANUAL_VEHICLE_PARAMS.engine, clean.engine);
  if (clean.transmission) params.set(MANUAL_VEHICLE_PARAMS.transmission, clean.transmission);
  if (clean.facts?.skrzynia) params.set(MANUAL_VEHICLE_PARAMS.skrzynia, clean.facts.skrzynia);
  return params;
}

export function hasManualVehicle(state: ManualVehicleState | null | undefined): boolean {
  if (!state) return false;
  return Boolean(
    state.model ||
    state.year ||
    state.drive ||
    state.engine ||
    state.transmission ||
    state.facts?.skrzynia ||
    state.cleared?.length ||
    state.confirmed,
  );
}

export function hasUrlVehicleParams(state: ManualVehicleState | null | undefined): boolean {
  if (!state) return false;
  return Boolean(
    state.model ||
    state.year ||
    state.drive ||
    state.engine ||
    state.transmission ||
    state.facts?.skrzynia,
  );
}

export function readFlowPathFromSearch(search: string | URLSearchParams): string[] {
  try {
    const params = search instanceof URLSearchParams ? search : new URLSearchParams(search.startsWith('?') ? search.slice(1) : search);
    const raw = params.get('sciezka');
    return raw ? raw.split(',').filter(Boolean) : [];
  } catch {
    return [];
  }
}

/**
 * Wspólna funkcja budująca adres `/diagnoza` używana przez `DiagnozaTool` i `FlowRunner`,
 * żeby objaw, odpowiedzi, `sciezka` oraz parametry wersji auta nigdy się nawzajem nie kasowały.
 */
export function buildDiagnozaUrl(
  options: {
    path?: string;
    symptomId?: string | null;
    answers?: Record<string, string | undefined>;
    flowPath?: string[] | null;
    manualVehicle?: ManualVehicleState | null;
    preserveFromSearch?: string | URLSearchParams;
  },
  catalog: VehicleCatalog = VEHICLE_CATALOG,
): string {
  const basePath = options.path ?? '/diagnoza';
  const existing =
    options.preserveFromSearch instanceof URLSearchParams
      ? options.preserveFromSearch
      : new URLSearchParams((options.preserveFromSearch ?? '').replace(/^\?/, ''));

  const out = new URLSearchParams();

  const symptomId = options.symptomId === undefined ? existing.get('objaw') : options.symptomId;
  if (symptomId) {
    out.set('objaw', symptomId);
    if (options.answers === undefined) {
      for (const [k, v] of existing.entries()) {
        if (!RESERVED_DIAGNOZA_PARAMS.has(k) && v) out.set(k, v);
      }
    } else {
      for (const [k, v] of Object.entries(options.answers)) {
        if (!RESERVED_DIAGNOZA_PARAMS.has(k) && v) out.set(k, v);
      }
    }
  }

  const flowPath = options.flowPath === undefined ? readFlowPathFromSearch(existing) : options.flowPath ?? [];
  if (flowPath.length > 0 && symptomId) {
    out.set('sciezka', flowPath.join(','));
  }

  const vehicle = options.manualVehicle === undefined ? parseManualVehicle(existing, catalog) : options.manualVehicle;
  for (const [k, v] of serializeManualVehicle(vehicle, catalog).entries()) {
    out.set(k, v);
  }

  const query = out.toString();
  return query ? `${basePath}?${query}` : basePath;
}

// ===== Warstwa pamięci sesji (sessionStorage + bezpieczny fallback w pamięci karty) =====

let memoryRaw: string | null = null;
let memoryActive = false;

export function readStoredManualVehicleRaw(): string | null {
  if (memoryActive) return memoryRaw;
  if (typeof window === 'undefined') return null;
  try {
    return window.sessionStorage.getItem(MANUAL_VEHICLE_STORAGE_KEY);
  } catch {
    return memoryRaw;
  }
}

export function parseStoredManualVehicle(raw: string | null, catalog: VehicleCatalog = VEHICLE_CATALOG): ManualVehicleState {
  if (!raw || raw.length > 4096) return {};
  try {
    const parsed: unknown = JSON.parse(raw);
    return parseManualVehicle(parsed, catalog);
  } catch {
    return {};
  }
}

export function readStoredManualVehicle(catalog: VehicleCatalog = VEHICLE_CATALOG): ManualVehicleState {
  return parseStoredManualVehicle(readStoredManualVehicleRaw(), catalog);
}

const notifyManualVehicle = () => {
  if (typeof window === 'undefined') return;
  try {
    window.dispatchEvent(new Event(MANUAL_VEHICLE_EVENT));
  } catch {
    /* brak window */
  }
};

export function writeStoredManualVehicle(state: ManualVehicleState, catalog: VehicleCatalog = VEHICLE_CATALOG): boolean {
  const clean = normalizeManualVehicle(state, catalog);
  if (!hasManualVehicle(clean)) return clearStoredManualVehicle();
  const raw = JSON.stringify(clean);
  if (typeof window === 'undefined') {
    memoryActive = true;
    memoryRaw = raw;
    return false;
  }
  let persisted = true;
  try {
    window.sessionStorage.setItem(MANUAL_VEHICLE_STORAGE_KEY, raw);
    memoryActive = false;
    memoryRaw = raw;
  } catch {
    persisted = false;
    memoryActive = true;
    memoryRaw = raw;
  }
  notifyManualVehicle();
  return persisted;
}

export function clearStoredManualVehicle(): boolean {
  if (typeof window === 'undefined') {
    memoryActive = false;
    memoryRaw = null;
    return true;
  }
  let ok = true;
  try {
    window.sessionStorage.removeItem(MANUAL_VEHICLE_STORAGE_KEY);
    memoryActive = false;
    memoryRaw = null;
  } catch {
    ok = false;
    memoryActive = true;
    memoryRaw = null;
  }
  notifyManualVehicle();
  return ok;
}

export function subscribeManualVehicle(callback: () => void): () => void {
  if (typeof window === 'undefined') return () => {};
  const onStorage = (event: StorageEvent) => {
    try {
      if (event.storageArea === window.sessionStorage && (event.key === MANUAL_VEHICLE_STORAGE_KEY || event.key === null)) {
        callback();
      }
    } catch {
      if (event.key === MANUAL_VEHICLE_STORAGE_KEY || event.key === null) callback();
    }
  };
  window.addEventListener('storage', onStorage);
  window.addEventListener(MANUAL_VEHICLE_EVENT, callback);
  return () => {
    window.removeEventListener('storage', onStorage);
    window.removeEventListener(MANUAL_VEHICLE_EVENT, callback);
  };
}

export function resetManualVehicleMemoryForTests(): void {
  memoryActive = false;
  memoryRaw = null;
}
