export const VIN_STRICT_RE = /^[A-HJ-NPR-Z0-9]{17}$/;

const REDIRECT_BUILDERS = {
  cararam: {
    hostname: 'cararam.com',
    buildUrl: (vin) => `https://cararam.com/en/vin/${vin}`,
  },
  google: {
    hostname: 'www.google.com',
    buildUrl: (vin) => `https://www.google.com/search?q=${encodeURIComponent(`"${vin}"`)}`,
  },
  'google-images': {
    hostname: 'www.google.com',
    buildUrl: (vin) => `https://www.google.com/search?tbm=isch&q=${encodeURIComponent(`"${vin}"`)}`,
  },
  bidfax: {
    hostname: 'www.google.com',
    buildUrl: (vin) => `https://www.google.com/search?q=${encodeURIComponent(`site:bidfax.info "${vin}"`)}`,
  },
  poctra: {
    hostname: 'www.google.com',
    buildUrl: (vin) => `https://www.google.com/search?q=${encodeURIComponent(`site:poctra.com "${vin}"`)}`,
  },
  autoastat: {
    hostname: 'www.google.com',
    buildUrl: (vin) => `https://www.google.com/search?q=${encodeURIComponent(`site:autoastat.com "${vin}"`)}`,
  },
};

export const VIN_REDIRECT_TARGETS = Object.freeze(
  Object.fromEntries(
    Object.entries(REDIRECT_BUILDERS).map(([key, cfg]) => [key, cfg.hostname]),
  ),
);

export function validateStrictVin(rawVin) {
  if (typeof rawVin !== 'string') return null;
  const candidate = rawVin.trim().toUpperCase();
  if (!VIN_STRICT_RE.test(candidate)) return null;
  return candidate;
}

export function buildVinRedirectHref(target, vin) {
  if (typeof target !== 'string' || !Object.hasOwn(REDIRECT_BUILDERS, target)) {
    throw new Error(`Nieznany cel przekierowania VIN: ${String(target)}`);
  }
  const normalized = typeof vin === 'string' ? vin.trim().toUpperCase() : '';
  return `/przekieruj/${target}?vin=${encodeURIComponent(normalized)}`;
}

export function resolveVinRedirectUrl(target, rawVin) {
  if (typeof target !== 'string' || !Object.hasOwn(REDIRECT_BUILDERS, target)) {
    return null;
  }
  const validVin = validateStrictVin(rawVin);
  if (!validVin) return null;

  const entry = REDIRECT_BUILDERS[target];
  const candidateUrl = entry.buildUrl(validVin);
  try {
    const parsed = new URL(candidateUrl);
    if (parsed.protocol !== 'https:' || parsed.hostname !== entry.hostname) {
      return null;
    }
    return parsed.toString();
  } catch {
    return null;
  }
}
