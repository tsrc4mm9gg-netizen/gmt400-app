/**
 * Kalkulator kalibracji DRAC/VSSB GMT400 (własna implementacja).
 *
 * Wzór zweryfikowany na przykładach otwartych w sesji 22.12.2026:
 * - forum gmt400.com, wątek kalkulatora DRAC/VSSB: 235/75R15 + 3.42
 *   daje PPM 95 540, R 0,746406 i najbliższe ustawienie 1011010
 *   (R tabeli 0,747559); 275/60R15 + 3.42 daje PPM 98 563,
 *   R 0,770026 i ustawienie 1010111 (R tabeli 0,773438).
 * - Gears Magazine „Taking a Bite Out of the Drac": obwód 90 cali,
 *   przełożenie 3.73, 40 zębów daje 105 036,8 PPM i „divide ratio"
 *   26,259 (= PPM/4000 = R×32); najbliższy krok tabeli to 26,172,
 *   czyli R ok. 0,8177 — w naszej tabeli 0,817671 (1010010).
 *   Uwaga: artykuł podaje bity w konwencji odwrotnej (drugi bank
 *   1994–1995 jest odwróceniem pierwszego), co treść przewodnika
 *   wyjaśnia wprost.
 *
 * Tabela kroków (ratio -> 7 bitów) to dane kalibracyjne modułu
 * zewnętrznego 1992–1995 opublikowane m.in. na stronie Harris Tuning
 * podlinkowanej z wątku forum; kod i opisy są własne. Wiersz
 * 0,877441 z samymi jedynkami wypada poza monotoniczną kolejnością
 * tabeli źródłowej (prawdopodobna literówka źródła), więc celowo go
 * nie ma — kalkulator nigdy go nie wybierze. Dla licznika 1988–1991
 * tabela jest INNA (forum, wątek o liczniku 88–91) i nie została
 * zweryfikowana, dlatego kalkulator nie podaje dla niego bitów DIP.
 */

export type DracHardware = 'cluster-88-91' | 'external-92-95' | 'pcm-96-plus';

export type DracInput = {
  hardware: DracHardware;
  /** Szerokość opony w mm, np. 235. */
  tireWidthMm: number;
  /** Profil opony w %, np. 75. */
  tireProfilePct: number;
  /** Średnica felgi w calach, np. 15. */
  rimInches: number;
  /** Przełożenie tylnego mostu, np. 3.42. */
  axleRatio: number;
  /** Impulsy czujnika VSS na obrót wału napędowego (typowo 40). */
  pulsesPerRev: number;
  /** Opcjonalna korekta z jazdy: prędkość wskazywana... */
  indicatedSpeed?: number;
  /** ...i prędkość z GPS przy tym samym wskazaniu (te same jednostki). */
  gpsSpeed?: number;
};

export type DracResult = {
  tireDiameterInches: number;
  tireCircumferenceInches: number;
  wheelRevPerMile: number;
  driveshaftRevPerMile: number;
  /** Impulsy VSS na milę przed modułem. */
  inputPpm: number;
  /** R = PPM / 128000 (input ratio). */
  inputRatio: number;
  /** Divide ratio = PPM / 4000 = R × 32. */
  divideRatio: number;
  /** Bity DIP 1–7 pierwszego banku; null, gdy tabela nie dotyczy sprzętu. */
  dipBits: number[] | null;
  /** Bity drugiego banku 1994–1995 (odwrócenie pierwszego). */
  dipBitsSecondBank: number[] | null;
  /** Ratio wybranego kroku tabeli; null jak wyżej. */
  tableRatio: number | null;
  /**
   * Przewidywany błąd wskazania po ustawieniu wybranego kroku, w %.
   * Dodatni = prędkościomierz zawyża. Znak zweryfikowany przykładem
   * z forum: krok o ok. 1,07% wyższym R dawał ok. +0,6 mph przy 60 mph.
   */
  errorPct: number | null;
  /** Ratio po korekcie GPS, jeśli podano parę prędkości. */
  gpsCorrectedRatio: number | null;
  warnings: string[];
};

export const DRAC_LIMITS = {
  tireWidthMm: { min: 195, max: 355, label: 'Szerokość opony 195–355 mm' },
  tireProfilePct: { min: 30, max: 95, label: 'Profil opony 30–95 %' },
  rimInches: { min: 14, max: 22, label: 'Felga 14–22 cale' },
  axleRatio: { min: 2.5, max: 5.5, label: 'Przełożenie mostu 2,50–5,50' },
  pulsesPerRev: { min: 1, max: 100, label: 'Impulsy VSS na obrót wału 1–100 (typowo 40)' },
  speed: { min: 10, max: 200, label: 'Prędkości do korekty GPS 10–200 (te same jednostki)' },
} as const;

/** Kroki tabeli modułu zewnętrznego 1992–1995: [ratio, bity 1–7]. */
export const DRAC_TABLE: ReadonlyArray<readonly [number, string]> = [
  [0.5, '1111110'], [0.505958, '1111101'], [0.51123, '1111100'],
  [0.51709, '1111011'], [0.522949, '1111010'], [0.528809, '1111001'],
  [0.534668, '1111000'], [0.540527, '1110111'], [0.546875, '1110110'],
  [0.552734, '1110101'], [0.559082, '1110100'], [0.56543, '1110011'],
  [0.571777, '1110010'], [0.578125, '1110001'], [0.584473, '1110000'],
  [0.591309, '1101111'], [0.598145, '1101110'], [0.604492, '1101101'],
  [0.611328, '1101100'], [0.618164, '1101011'], [0.625448, '1101010'],
  [0.632324, '1101001'], [0.639648, '1101000'], [0.646484, '1100111'],
  [0.653809, '1100110'], [0.661133, '1100101'], [0.668457, '1100100'],
  [0.67627, '1100011'], [0.683594, '1100010'], [0.691406, '1100001'],
  [0.699219, '1100000'], [0.707031, '1011111'], [0.714844, '1011110'],
  [0.723145, '1011101'], [0.731446, '1011100'], [0.739258, '1011011'],
  [0.747559, '1011010'], [0.756348, '1011001'], [0.764548, '1011000'],
  [0.773438, '1010111'], [0.781738, '1010110'], [0.790527, '1010101'],
  [0.799805, '1010100'], [0.808594, '1010011'], [0.817671, '1010010'],
  [0.827148, '1010001'], [0.836426, '1010000'], [0.845703, '1001111'],
  [0.85498, '1001110'], [0.864746, '1001101'], [0.874512, '1001100'],
  [0.884277, '1001011'], [0.894043, '1001010'], [0.904297, '1001001'],
  [0.914551, '1001000'], [0.924805, '1000111'], [0.935059, '1000110'],
  [0.945801, '1000101'], [0.956055, '1000100'], [0.966797, '1000011'],
  [0.978027, '1000010'], [0.98877, '1000001'],
];

export function tireDiameterInches(widthMm: number, profilePct: number, rimInches: number): number {
  return rimInches + (2 * widthMm * (profilePct / 100)) / 25.4;
}

export function nearestDracStep(ratio: number): { ratio: number; bits: number[] } {
  let best = DRAC_TABLE[0];
  for (const row of DRAC_TABLE) {
    if (Math.abs(row[0] - ratio) < Math.abs(best[0] - ratio)) best = row;
  }
  return { ratio: best[0], bits: best[1].split('').map(Number) };
}

export function validateDracInput(input: DracInput): string[] {
  const errors: string[] = [];
  const check = (value: number, limit: { min: number; max: number; label: string }) => {
    if (!Number.isFinite(value) || value < limit.min || value > limit.max) errors.push(limit.label);
  };
  check(input.tireWidthMm, DRAC_LIMITS.tireWidthMm);
  check(input.tireProfilePct, DRAC_LIMITS.tireProfilePct);
  check(input.rimInches, DRAC_LIMITS.rimInches);
  check(input.axleRatio, DRAC_LIMITS.axleRatio);
  check(input.pulsesPerRev, DRAC_LIMITS.pulsesPerRev);
  const hasIndicated = input.indicatedSpeed !== undefined;
  const hasGps = input.gpsSpeed !== undefined;
  if (hasIndicated !== hasGps) {
    errors.push('Korekta GPS wymaga obu prędkości: wskazywanej i z GPS');
  } else if (hasIndicated && hasGps) {
    check(input.indicatedSpeed as number, DRAC_LIMITS.speed);
    check(input.gpsSpeed as number, DRAC_LIMITS.speed);
  }
  return errors;
}

export function calculateDrac(input: DracInput): DracResult {
  const errors = validateDracInput(input);
  if (errors.length) throw new Error(errors.join('; '));

  const diameter = tireDiameterInches(input.tireWidthMm, input.tireProfilePct, input.rimInches);
  const circumference = Math.PI * diameter;
  const wheelRevPerMile = 63360 / circumference;
  const driveshaftRevPerMile = wheelRevPerMile * input.axleRatio;
  const inputPpm = driveshaftRevPerMile * input.pulsesPerRev;
  const inputRatio = inputPpm / 128000;

  const warnings: string[] = [];
  let effectiveRatio = inputRatio;
  let gpsCorrectedRatio: number | null = null;
  if (input.indicatedSpeed !== undefined && input.gpsSpeed !== undefined) {
    // Wskazanie za wysokie (indicated > gps) wymaga proporcjonalnie
    // niższego ratio modułu i odwrotnie.
    gpsCorrectedRatio = inputRatio * (input.gpsSpeed / input.indicatedSpeed);
    effectiveRatio = gpsCorrectedRatio;
    warnings.push(
      'Korekta GPS zastosowana: ustawienie dobrane do zmierzonego błędu, nie do samego rozmiaru opony. GPS telefonu wygładza odczyt — mierz na płaskim odcinku przy stałej prędkości.',
    );
  }

  let dipBits: number[] | null = null;
  let dipBitsSecondBank: number[] | null = null;
  let tableRatio: number | null = null;
  let errorPct: number | null = null;

  if (input.hardware === 'external-92-95') {
    const step = nearestDracStep(effectiveRatio);
    dipBits = step.bits;
    dipBitsSecondBank = step.bits.map(b => (b === 1 ? 0 : 1));
    tableRatio = step.ratio;
    errorPct = (step.ratio / effectiveRatio - 1) * 100;
    if (effectiveRatio < DRAC_TABLE[0][0] || effectiveRatio > DRAC_TABLE[DRAC_TABLE.length - 1][0]) {
      warnings.push(
        'Wymagane ratio jest poza zakresem tabeli modułu (0,500–0,989): wybrano skrajny krok, błąd będzie duży. Sprawdź dane albo rozważ inny czujnik/moduł kalibracyjny.',
      );
    }
  } else if (input.hardware === 'cluster-88-91') {
    warnings.push(
      'Licznik 1988–1991 ma inną tabelę ustawień niż moduł 1992–1995 (forum gmt400.com). Kalkulator podaje PPM i ratio, ale celowo nie podaje bitów DIP — użyj tabeli GM dla licznika albo dobierz najbliższy rozmiar opony z tej tabeli.',
    );
  } else {
    warnings.push(
      '1996+ nie ma zworek DIP: kalibrację zmienia się w PCM/VCM (benzyna) programowo. PPM wejściowe z kalkulatora to wartość, którą kalibracja musi uwzględnić; wyjście do licznika/tempomatu to 4000 PPM (manual GM 1999 tom 4, s. 8-839). Diesel 1999 nadal ma osobny bufor VSS.',
    );
  }

  if (input.pulsesPerRev !== 40) {
    warnings.push(
      'Typowy czujnik GMT400 daje 40 impulsów na obrót wału (manual GM 1996 Book 2, opis VSS: sygnał 40 PPR). Inna wartość tylko po policzeniu zębów pierścienia czujnika.',
    );
  }
  warnings.push(
    'Średnica z napisu na oponie jest większa niż średnica toczenia pod obciążeniem (ciśnienie, marka, zużycie: zwykle 1–3%). Dlatego po ustawieniu zweryfikuj wskazanie z GPS i w razie potrzeby przesuń o jeden krok tabeli.',
  );

  return {
    tireDiameterInches: diameter,
    tireCircumferenceInches: circumference,
    wheelRevPerMile,
    driveshaftRevPerMile,
    inputPpm,
    inputRatio,
    divideRatio: inputPpm / 4000,
    dipBits,
    dipBitsSecondBank,
    tableRatio,
    errorPct,
    gpsCorrectedRatio,
    warnings,
  };
}
