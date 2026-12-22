import { describe, expect, it } from 'vitest';
import {
  calculateDrac,
  DRAC_TABLE,
  nearestDracStep,
  tireDiameterInches,
  validateDracInput,
  type DracInput,
} from './drac-calculator';

const base: DracInput = {
  hardware: 'external-92-95',
  tireWidthMm: 235,
  tireProfilePct: 75,
  rimInches: 15,
  axleRatio: 3.42,
  pulsesPerRev: 40,
};

describe('kalkulator DRAC/VSSB — przykłady ze źródeł', () => {
  it('forum: 235/75R15 + 3.42 → PPM 95 540, R 0,746406, DIP 1011010', () => {
    const r = calculateDrac(base);
    expect(r.tireDiameterInches).toBeCloseTo(28.878, 2);
    expect(r.inputPpm).toBeCloseTo(95540, -1);
    expect(r.inputRatio).toBeCloseTo(0.746406, 5);
    expect(r.dipBits).toEqual([1, 0, 1, 1, 0, 1, 0]);
    expect(r.tableRatio).toBeCloseTo(0.747559, 6);
    expect(r.errorPct).toBeGreaterThan(0);
    expect(r.errorPct as number).toBeLessThan(0.5);
  });

  it('forum: 275/60R15 + 3.42 → PPM 98 563, R 0,770026, DIP 1010111', () => {
    const r = calculateDrac({ ...base, tireWidthMm: 275, tireProfilePct: 60 });
    expect(r.tireDiameterInches).toBeCloseTo(27.992, 2);
    expect(r.inputPpm).toBeCloseTo(98563, -1);
    expect(r.inputRatio).toBeCloseTo(0.770026, 5);
    expect(r.dipBits).toEqual([1, 0, 1, 0, 1, 1, 1]);
    expect(r.tableRatio).toBeCloseTo(0.773438, 6);
  });

  it('Gears Magazine: obwód 90 cali, 3.73, 40 zębów → divide ratio 26,259, krok 26,172', () => {
    // Opona o obwodzie 90 cali ma średnicę 90/π ≈ 28,648 cala;
    // odtwarzamy ją rozmiarem metrycznym o tej samej średnicy.
    const diameter = 90 / Math.PI;
    const widthForDiameter = ((diameter - 15) * 25.4) / 2 / 0.75;
    const r = calculateDrac({
      ...base,
      tireWidthMm: widthForDiameter,
      axleRatio: 3.73,
    });
    expect(r.inputPpm).toBeCloseTo(105036.8, 0);
    expect(r.divideRatio).toBeCloseTo(26.259, 2);
    // Krok tabeli 0,817671 × 32 = 26,165 ≈ 26,172 z artykułu
    // (artykuł podaje bity w konwencji drugiego banku — odwrócone).
    expect(r.tableRatio).toBeCloseTo(0.817671, 6);
    expect((r.tableRatio as number) * 32).toBeCloseTo(26.172, 1);
    expect(r.dipBits).toEqual([1, 0, 1, 0, 0, 1, 0]);
    expect(r.dipBitsSecondBank).toEqual([0, 1, 0, 1, 1, 0, 1]);
  });

  it('forum: krok o 1,07% wyższym R zawyża wskazanie (znak błędu)', () => {
    const correct = 0.773438;
    const neighbour = 0.781738;
    expect((neighbour / correct - 1) * 100).toBeCloseTo(1.07, 1);
    expect(nearestDracStep(0.781738).bits).toEqual([1, 0, 1, 0, 1, 1, 0]);
  });
});

describe('kalkulator DRAC/VSSB — tryby sprzętu i korekta GPS', () => {
  it('licznik 88–91: PPM i ratio bez bitów DIP, z ostrzeżeniem o innej tabeli', () => {
    const r = calculateDrac({ ...base, hardware: 'cluster-88-91' });
    expect(r.dipBits).toBeNull();
    expect(r.errorPct).toBeNull();
    expect(r.inputPpm).toBeGreaterThan(90000);
    expect(r.warnings.join(' ')).toContain('inną tabelę');
  });

  it('PCM 96+: bez DIP, z informacją o 4000 PPM i kalibracji programowej', () => {
    const r = calculateDrac({ ...base, hardware: 'pcm-96-plus' });
    expect(r.dipBits).toBeNull();
    expect(r.warnings.join(' ')).toContain('4000 PPM');
  });

  it('korekta GPS: wskazanie 110 przy GPS 100 obniża wymagane ratio o ok. 9%', () => {
    const plain = calculateDrac(base);
    const corrected = calculateDrac({ ...base, indicatedSpeed: 110, gpsSpeed: 100 });
    expect(corrected.gpsCorrectedRatio).toBeCloseTo(plain.inputRatio * (100 / 110), 6);
    expect(corrected.dipBits).not.toEqual(plain.dipBits);
  });

  it('drugi bank 94–95 jest odwróceniem pierwszego', () => {
    const r = calculateDrac(base);
    expect(r.dipBitsSecondBank).toEqual((r.dipBits as number[]).map(b => 1 - b));
  });

  it('ratio poza tabelą: skrajny krok i ostrzeżenie', () => {
    const r = calculateDrac({ ...base, tireWidthMm: 355, tireProfilePct: 95, rimInches: 22, axleRatio: 2.5 });
    expect(r.warnings.join(' ')).toContain('poza zakresem tabeli');
    expect(r.dipBits).toEqual([1, 1, 1, 1, 1, 1, 0]);
  });
});

describe('kalkulator DRAC/VSSB — walidacja zakresów', () => {
  it('odrzuca wartości poza zakresem i niepełną parę GPS', () => {
    expect(validateDracInput({ ...base, tireWidthMm: 100 })).not.toEqual([]);
    expect(validateDracInput({ ...base, tireProfilePct: 120 })).not.toEqual([]);
    expect(validateDracInput({ ...base, rimInches: 30 })).not.toEqual([]);
    expect(validateDracInput({ ...base, axleRatio: 9 })).not.toEqual([]);
    expect(validateDracInput({ ...base, pulsesPerRev: 0 })).not.toEqual([]);
    expect(validateDracInput({ ...base, indicatedSpeed: 100 })).not.toEqual([]);
    expect(validateDracInput({ ...base, indicatedSpeed: 5, gpsSpeed: 5 })).not.toEqual([]);
    expect(validateDracInput(base)).toEqual([]);
    expect(() => calculateDrac({ ...base, axleRatio: Number.NaN })).toThrow();
  });

  it('średnica opony: 265/75R16 ≈ 31,65 cala', () => {
    expect(tireDiameterInches(265, 75, 16)).toBeCloseTo(31.65, 1);
  });

  it('tabela jest monotoniczna, bez wiersza 0,877441, pierwszy bit zawsze 1', () => {
    for (let i = 1; i < DRAC_TABLE.length; i += 1) {
      expect(DRAC_TABLE[i][0]).toBeGreaterThan(DRAC_TABLE[i - 1][0]);
    }
    expect(DRAC_TABLE.some(([ratio]) => ratio === 0.877441)).toBe(false);
    expect(DRAC_TABLE.every(([, bits]) => bits.startsWith('1') && bits.length === 7)).toBe(true);
  });
});
