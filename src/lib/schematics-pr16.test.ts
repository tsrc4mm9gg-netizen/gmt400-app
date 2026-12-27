import { describe, expect, it } from 'vitest';
import { BELT_PULLEY_CODES, BELT_SETS, beltPath, FUSE_AMP_SETS, IGNITION_SETS, RELAY_SETS } from './schematics-pr16';
import { SCHEMATICS } from './schematics';

describe('etap 16: bezpieczniki, przekaźniki, zapłon, pasek', () => {
  it('amperaż tylko 1996 i 1999 osobno, z różnicami rocznikowymi', () => {
    expect(FUSE_AMP_SETS.map(s => s.year)).toEqual([1996, 1999]);
    const amps = (year: number, pos: string) =>
      FUSE_AMP_SETS.find(s => s.year === year)?.rows.find(r => r.pos === pos)?.amps;
    expect(amps(1996, '24')).toBe('25 A');
    expect(amps(1999, '24')).toBe('20 A');
    expect(amps(1996, 'M2-N2')).toBe('30 A MAXI');
    expect(amps(1999, 'M2-N2')).toBe('50 A MAXI');
    // sprzeczność SM99 oznaczona wprost, bez zgadywania
    expect(amps(1999, '19')).toBe('NIEPEWNE');
    // FUEL SOL / GLOW PLUG tylko 1996 — w SM99 ich nie ma
    expect(FUSE_AMP_SETS[0].rows.some(r => r.name === 'FUSE SOL')).toBe(true);
    expect(FUSE_AMP_SETS[1].rows.some(r => r.name.includes('FUEL SOL') || r.name.includes('GLOW'))).toBe(false);
    for (const set of FUSE_AMP_SETS) {
      expect(set.rows.length).toBeGreaterThanOrEqual(46);
      expect(set.source).toContain(set.year === 1996 ? 'SM 1996' : 'SM 1999');
    }
  });

  it('przekaźniki 1996 z niepewnymi gniazdami, 1999 z wnękami', () => {
    expect(RELAY_SETS.map(s => s.year)).toEqual([1996, 1999]);
    expect(RELAY_SETS[0].rows.some(r => r.location.includes('NIEPEWNE'))).toBe(true);
    expect(RELAY_SETS[1].rows.find(r => r.name.includes('Fuel Pump'))?.location).toContain('B1/B2/B3');
    expect(RELAY_SETS[1].rows.find(r => r.name.includes('Fuel Pump'))?.fuse).toContain('ECM-B 20 A');
  });

  it('kolejność zapłonu wg silników, bez mapy wieżyczek', () => {
    const byEngine = Object.fromEntries(IGNITION_SETS.map(s => [s.engine, s.order]));
    expect(byEngine['4.3 V6 L35']).toBe('1-6-5-4-3-2');
    expect(byEngine['5.0 V8 L30 / 5.7 V8 L31']).toBe('1-8-4-3-6-5-7-2');
    expect(byEngine['7.4 V8 L29']).toBe('1-8-4-3-6-5-7-2');
    expect(byEngine['6.5 TD L56/L65 (diesel)']).toBe('1-8-7-2-6-5-4-3');
  });

  it('pasek: sekwencje kompletne, każde koło z sekwencji istnieje', () => {
    expect(BELT_SETS).toHaveLength(6);
    for (const set of BELT_SETS) {
      const ids = new Set(set.pulleys.map(p => p.id));
      for (const id of set.sequence) expect(ids.has(id), `${set.id}:${id}`).toBe(true);
      expect(set.sequence[0]).toBe('wal');
      expect(set.pulleys.some(p => p.smooth)).toBe(true);
    }
    // K19 tylko 1996
    expect(BELT_SETS.find(s => s.id === 'bb-k19')?.label).toContain('1996');
  });

  it('pasek: ścieżka po stycznych — łuk opasania na każde koło, bez grazingu i pełnego obrotu', () => {
    for (const set of BELT_SETS) {
      const { d, sweeps } = beltPath(set);
      // jeden łuk A na każde koło sekwencji, odcinki L między punktami styczności
      expect(d.match(/ A /g), set.id).toHaveLength(set.sequence.length);
      expect(d.match(/ L /g), set.id).toHaveLength(set.sequence.length);
      for (const { id, deg } of sweeps) {
        expect(deg, `${set.id}:${id}`).toBeGreaterThanOrEqual(35);
        expect(deg, `${set.id}:${id}`).toBeLessThanOrEqual(260);
      }
    }
  });

  it('pasek CAD: kody kół kompletne, 3 groty kierunku biegu', () => {
    for (const set of BELT_SETS) {
      for (const p of set.pulleys) expect(BELT_PULLEY_CODES[p.id], `${set.id}:${p.id}`).toBeTruthy();
      expect(beltPath(set).arrows, set.id).toHaveLength(3);
    }
  });

  it('pozycje w indeksie schematów (21 razem)', () => {
    expect(SCHEMATICS).toHaveLength(21);
    expect(SCHEMATICS.find(s => s.id === 'fuse-locations')?.electrical).toBe('fuses-relays');
    expect(SCHEMATICS.find(s => s.id === 'kolejnosc-zaplonu')?.electrical).toBe('ignition-order');
    expect(SCHEMATICS.find(s => s.id === 'pasek-wielorowkowy')?.electrical).toBe('belt');
  });
});
