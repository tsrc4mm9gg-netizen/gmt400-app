export const VIN_STRICT_RE: RegExp;
export type VinRedirectTarget =
  | 'cararam'
  | 'google'
  | 'google-images'
  | 'bidfax'
  | 'poctra'
  | 'autoastat';

export const VIN_REDIRECT_TARGETS: Readonly<Record<VinRedirectTarget, string>>;

export function validateStrictVin(rawVin: unknown): string | null;
export function buildVinRedirectHref(target: VinRedirectTarget, vin: string): string;
export function resolveVinRedirectUrl(target: string, rawVin: unknown): string | null;
