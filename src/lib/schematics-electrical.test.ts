import { describe, expect, it } from 'vitest';
import { FUEL_PUMP_1996, FUEL_PUMP_1999, GROUNDS, PASSLOCK_1999, PIN_SETS, VACUUM_SETS, WIRE_COLORS } from './schematics-electrical';
import { SCHEMATICS } from './schematics';

describe('etap 14: schematy elektryczne i podciśnieniowe', () => {
  it('masy 1996 i 1999 są rozdzielone i kompletne wg manuali', () => {
    expect(GROUNDS.filter(g => g.year === 1996)).toHaveLength(19);
    expect(GROUNDS.filter(g => g.year === 1999)).toHaveLength(22);
    expect(GROUNDS.some(g => g.year === 1999 && g.code === 'G202')).toBe(true);
    expect(GROUNDS.some(g => g.year === 1996 && g.code === 'G202')).toBe(false);
  });
  it('pinouty: 3 zestawy po 120 pinów, C1–C3 po 32, C4 24', () => {
    expect(PIN_SETS).toHaveLength(3);
    for (const set of PIN_SETS) {
      expect(set.pins).toHaveLength(120);
      for (const c of ['C1', 'C2', 'C3']) expect(set.pins.filter(p => p.connector === c)).toHaveLength(32);
      expect(set.pins.filter(p => p.connector === 'C4')).toHaveLength(24);
    }
    expect(PIN_SETS.map(s => `${s.year} ${s.engine}`)).toEqual(['1999 5.0 / 5.7 Vortec', '1999 7.4 Vortec L29', '1996 benzyna 5.0 / 5.7 / 7.4 (przypisy obejmują też 4.3)']);
  });
  it('podciśnienia: 4.3/5.7 rozdzielone od 7.4, 5 wariantów po 7 połączeń', () => {
    expect(VACUUM_SETS).toHaveLength(5);
    for (const s of VACUUM_SETS) expect(s.rows).toHaveLength(7);
    expect(VACUUM_SETS.filter(s => s.engine.includes('7.4'))).toHaveLength(2);
  });
  it('pompa paliwa: backup olejowy tylko 1996, kolory/CKT tylko 1999', () => {
    expect(FUEL_PUMP_1996.some(r => r.element.includes('backup'))).toBe(true);
    expect(FUEL_PUMP_1999.some(r => r.detail.includes('NIE ma funkcji backup'))).toBe(true);
    expect(FUEL_PUMP_1999.some(r => r.detail.includes('CKT 120'))).toBe(true);
    expect(FUEL_PUMP_1996.filter(r => !r.element.includes('Kolory')).some(r => r.detail.includes('CKT 120'))).toBe(false);
  });
  it('Passlock 1999 i legenda kolorów', () => {
    expect(PASSLOCK_1999.length).toBeGreaterThanOrEqual(10);
    expect(WIRE_COLORS.map(c => c.code)).toContain('DK BLU');
    expect(WIRE_COLORS).toHaveLength(16);
  });
  it('nowe pozycje są w indeksie schematów (21 razem)', () => {
    expect(SCHEMATICS).toHaveLength(21);
    for (const id of ['masy-1996-1999', 'pinouty-vcm', 'podcisnienia-vortec', 'obwod-pompy-paliwa', 'passlock-1999', 'kolejnosc-zaplonu', 'pasek-wielorowkowy']) {
      expect(SCHEMATICS.some(s => s.id === id && s.electrical)).toBe(true);
    }
  });
});
