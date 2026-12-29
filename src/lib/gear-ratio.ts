/**
 * Współdzielony helper kalkulatora przełożeń/RPM.
 * Kontrakt 1:1 z istniejącym API `/api/calculators?tool=gear-ratio`:
 * wejście tireDiameterInches/engineRpm/transmissionRatio/axleRatio (wszystkie > 0),
 * wyjście speedMph/speedKmh zaokrąglone do 0,1. Wzór przeniesiony bez zmian
 * z route.ts, żeby API i UI nie kopiowały obliczeń w dwóch miejscach.
 */

export type GearRatioInput = {
  tireDiameterInches: number;
  engineRpm: number;
  transmissionRatio: number;
  axleRatio: number;
};

export type GearRatioResult = {
  input: GearRatioInput;
  speedMph: number;
  speedKmh: number;
  note: string;
};

export const GEAR_RATIO_NOTE =
  'Obliczenie teoretyczne bez poślizgu konwertera i rzeczywistej średnicy opony pod obciążeniem.';

export const GEAR_RATIO_ERROR =
  'Podaj dodatnie wartości: tireDiameterInches, engineRpm, transmissionRatio, axleRatio.';

/** Przykład z istniejącego API (examples.gearRatio) — wartości startowe UI. */
export const GEAR_RATIO_EXAMPLE: GearRatioInput = {
  tireDiameterInches: 31.6,
  engineRpm: 2000,
  transmissionRatio: 1,
  axleRatio: 3.73,
};

/**
 * Presety przełożenia mostu wyłącznie z danych już obecnych w repo
 * (strona /narzedzia/kalkulatory: „Typowe GMT400: 3.42 (GU6), 3.73 (GT4), 4.10 (GT5)”).
 * Przełożeń skrzyni nie presetujemy — w API/repo ich nie ma, pole jest edytowalne.
 */
export const AXLE_RATIO_PRESETS = [
  { value: 3.42, label: '3.42 (GU6)' },
  { value: 3.73, label: '3.73 (GT4)' },
  { value: 4.1, label: '4.10 (GT5)' },
] as const;

export function isValidGearRatioInput(input: GearRatioInput): boolean {
  return [input.tireDiameterInches, input.engineRpm, input.transmissionRatio, input.axleRatio]
    .every((value) => Number.isFinite(value) && value > 0);
}

export function calculateGearRatio(input: GearRatioInput): GearRatioResult | null {
  if (!isValidGearRatioInput(input)) return null;
  const speedMph = (input.engineRpm * input.tireDiameterInches) / (input.transmissionRatio * input.axleRatio * 336.13);
  if (!Number.isFinite(speedMph)) return null;
  return {
    input,
    speedMph: Number(speedMph.toFixed(1)),
    speedKmh: Number((speedMph * 1.609344).toFixed(1)),
    note: GEAR_RATIO_NOTE,
  };
}

const numeric = /^[+-]?(?:\d+(?:[.,]\d*)?|[.,]\d+)(?:e[+-]?\d+)?$/i;

/** Parsowanie pola formularza tak jak API: przecinek dziesiętny dozwolony. */
export function parseGearNumber(text: string): number {
  const trimmed = text.trim();
  return numeric.test(trimmed) ? Number(trimmed.replace(',', '.')) : NaN;
}
