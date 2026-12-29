export const DEFAULT_GA_MEASUREMENT_ID: string;
export const GA_CONSENT_STORAGE_KEY: string;
export const GA_CONSENT_MAX_AGE_MS: number;
export const GA_SCRIPT_ID: string;
export const GA_SETTINGS_OPEN_EVENT: string;
export const CLARITY_SCRIPT_ID: string;
export const CLARITY_COOKIE_NAMES: string[];

export type GaConsentChoice = 'granted' | 'rejected';

export interface StoredGaConsent {
  choice: GaConsentChoice;
  ts: number;
}

export interface GaConsentEnableOptions {
  disableFlag?: string;
  testModeFlag?: string;
  nodeEnv?: string;
  isTestEnv?: boolean;
}

export function getGaMeasurementId(envId?: string): string;
export function shouldEnableGaConsent(options?: GaConsentEnableOptions): boolean;
export function getGaDisableFlagName(measurementId?: string): string;
export function getGaCookieNames(measurementId?: string): string[];
export function isConsentExpired(ts: unknown, now?: number): boolean;
export function parseStoredConsent(raw: unknown, now?: number): StoredGaConsent | null;
export function serializeConsent(choice: GaConsentChoice, ts?: number): string;
export function readStoredConsent(storage: Storage | null | undefined, now?: number): StoredGaConsent | null;
export function writeStoredConsent(
  storage: Storage | null | undefined,
  choice: GaConsentChoice,
  ts?: number,
): StoredGaConsent | null;
export function buildCookieDeletionStrings(
  cookieNames?: string[],
  currentPath?: string,
  hostname?: string,
): string[];
export function clearGaCookies(
  measurementId?: string,
  doc?: Document | null,
  loc?: Location | null,
): string[];
export const GA_REDACT_QUERY_KEYS: readonly string[];

export interface RedactUrlOptions {
  preserveSiteSearchParam?: boolean;
}

export function redactUrl(urlString: string, options?: RedactUrlOptions): string;
export function sanitizeGaParams<T extends Record<string, unknown>>(
  params: T,
  redact?: ((url: string, options?: RedactUrlOptions) => string) | null,
  options?: RedactUrlOptions,
): T;
export function activateGoogleAnalytics(options?: {
  measurementId?: string;
  win?: Window | null;
  doc?: Document | null;
  redact?: ((url: string, options?: RedactUrlOptions) => string) | null;
}): boolean;
export function revokeGoogleAnalytics(options?: {
  measurementId?: string;
  storage?: Storage | null;
  win?: Window | null;
  doc?: Document | null;
  loc?: Location | null;
  reloadFn?: false | (() => void);
  now?: number;
}): boolean;
export function getClarityProjectId(envId?: string): string | null;
export function clearClarityCookies(doc?: Document | null, loc?: Location | null): string[];
export function activateMicrosoftClarity(options?: {
  projectId?: string | null;
  win?: Window | null;
  doc?: Document | null;
}): boolean;
export function revokeMicrosoftClarity(options?: {
  win?: Window | null;
  doc?: Document | null;
  loc?: Location | null;
}): string[];
