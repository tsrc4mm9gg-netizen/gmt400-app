import { describe, expect, it } from 'vitest';
import { OBD_CODES, findObdCode } from './obd-codes';
import { DTC_ENTRIES } from './dtc-entries';
import { CODE_FAMILIES } from './obd-code-families';
import { OBD1_GROUPS } from './obd1-codes';

describe('kody błędów z manuali GM', () => {
  it('ma komplet kodów DTC 1999 i tylko starszych, bez duplikatów', () => {
    expect(DTC_ENTRIES.length).toBe(296);
    expect(new Set(OBD_CODES.map(c => c.code)).size).toBe(OBD_CODES.length);
    expect(OBD_CODES.length).toBe(298); // + P0455 i P0700 (kody ogólne bez procedury GM 1999)
  });

  it('każda karta z manuala ma źródło, zastosowania i grafikę rodziny', () => {
    for (const entry of DTC_ENTRIES) {
      const card = findObdCode(entry.code);
      expect(card, entry.code).toBeDefined();
      expect(card!.sources?.length, entry.code).toBeGreaterThan(0);
      expect(card!.applies?.length, entry.code).toBeGreaterThan(0);
      expect(CODE_FAMILIES[card!.familyId!], entry.code).toBeDefined();
      expect(card!.symptoms?.length, entry.code).toBeGreaterThan(0);
      expect(card!.diagnosticSteps.length, entry.code).toBeGreaterThan(0);
    }
  });

  it('obejmuje systemy spoza silnika: skrzynia, ABS, poduszki, napęd, Passlock', () => {
    const systems = new Set(OBD_CODES.flatMap(c => c.systems));
    for (const s of ['Skrzynia 4L60-E', 'Skrzynia 4L80-E', 'ABS', 'Poduszki powietrzne SIR', 'Skrzynia rozdzielcza NVG 246', 'Immobilizer Passlock', 'Diesel 6.5']) {
      expect(systems.has(s), s).toBe(true);
    }
    expect(findObdCode('P1870')).toBeDefined();
    expect(findObdCode('C0265')).toBeDefined();
    expect(findObdCode('B1021')).toBeDefined();
  });

  it('OBD-I ma listy ABS i wczesnej 4L80-E', () => {
    const ids = OBD1_GROUPS.map(g => g.id);
    expect(ids).toContain('abs-rwal');
    expect(ids).toContain('abs-4wal-94-95');
    expect(ids).toContain('skrzynia-4l80e-1991');
  });
});
