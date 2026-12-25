import { describe, expect, it } from 'vitest';
import { MANUAL_CODE_TITLES, polishCodeTitle } from './dtc-titles';
import { OBD_CODES, findObdCode } from './obd-codes';
import { CODE_GUIDE_LINKS, guideLinksForCode } from './code-guide-links';
import { MODE06_CODES_1999_L31, MODE06_MONITORS, hasMode06Monitor, mode06MonitorFor } from './mode06';

describe('polskie tytuły kodów DTC', () => {
  it('top 40 ma tytuły ręczne i wszystkie istnieją w bazie', () => {
    expect(Object.keys(MANUAL_CODE_TITLES)).toHaveLength(40);
    for (const [code, title] of Object.entries(MANUAL_CODE_TITLES)) {
      expect(findObdCode(code)?.title, code).toBe(title);
    }
  });

  it('żaden tytuł nie jest dawną sałatką słowną ani nie ma angielskich resztek', () => {
    const englishLeftovers =
      /\b(Circuit|Sensor|System|Control|Switch|Valve|Missing|Erratic|Electrical|Performance|Malfunction|Voltage|Frequency|Heater|Response|Activity|Stuck|Flow|Leak|Module|Memory|Lamp|Relay|Brake|Steering|Security|Deployment|Resistance|Temperature|Pressure|Position|Throttle|Engine|Fuel|Transmission|Gear|Ratio|Shift|Solenoid|Ignition|Coil|Cylinder|Misfire|Detected|Lean|Rich|Tank|Level|Idle|Cruise|Clutch|Glow|Timing|Injection|Boost|Feedback|Calibration|Slipping|Undefined|Loss|Communication|Serial|Theft|Deterrent|Learn|Reference)\b/;
    for (const card of OBD_CODES) {
      expect(card.title.length, card.code).toBeGreaterThan(8);
      // Nazwy kontrolek („Check Engine”, „Service Throttle Soon”) to nie resztki tłumaczenia.
      expect(card.title.replace('(Check Engine)', '').replace(/„[^”]*”/g, ''), card.code).not.toMatch(englishLeftovers);
      expect(card.title, card.code).not.toContain('  ');
      expect(card.title, card.code).not.toContain('— —');
      expect(card.title, card.code).not.toMatch(/obwód (wysoki|niski|przerwa)$/);
    }
  });

  it('tłumacz programowy radzi sobie z typowymi końcówkami GM', () => {
    expect(polishCodeTitle('HO2S Circuit Low Voltage Bank 1 Sensor 2')).toContain('bank 1, czujnik 2');
    expect(polishCodeTitle('Passenger Deployment Loop Short to GND')).toBe(
      'Obwód odpalania poduszki pasażera — zwarcie do masy',
    );
    expect(polishCodeTitle('prawe przednie Wheel Speed Signal Missing')).toContain('brak sygnału');
    expect(polishCodeTitle('If the low IAT sensor voltage reading is')).toContain('ucięty w źródle');
  });
});

describe('Mode $06 (dokument GM 1999 5.7 L31 z Dysku)', () => {
  it('lista kodów dokumentu: 82, bez duplikatów, wszystkie mają karty', () => {
    expect(MODE06_CODES_1999_L31).toHaveLength(82);
    expect(new Set(MODE06_CODES_1999_L31).size).toBe(82);
    for (const code of MODE06_CODES_1999_L31) {
      expect(findObdCode(code), code).toBeDefined();
      expect(hasMode06Monitor(code), code).toBe(true);
    }
  });

  it('tabela progów: kody z dokumentu, próg i typ MIL', () => {
    expect(MODE06_MONITORS.length).toBeGreaterThanOrEqual(35);
    for (const monitor of MODE06_MONITORS) {
      expect(MODE06_CODES_1999_L31, monitor.code).toContain(monitor.code);
      expect(monitor.threshold.length, monitor.code).toBeGreaterThan(15);
      expect(['A', 'B', 'A/B'], monitor.code).toContain(monitor.milType);
    }
    expect(mode06MonitorFor('P0171')?.threshold).toContain('1,20');
    expect(mode06MonitorFor('P1345')?.threshold).toContain('±26°');
    expect(mode06MonitorFor('P0300')?.milType).toBe('A/B');
  });
});

describe('linki ?krok= z kart kodów do przewodników', () => {
  it('każdy link prowadzi do kroku przewodnika, maks. 3 na kod', () => {
    const codes = Object.keys(CODE_GUIDE_LINKS);
    expect(codes.length).toBeGreaterThanOrEqual(80);
    for (const [code, links] of Object.entries(CODE_GUIDE_LINKS)) {
      expect(links.length, code).toBeLessThanOrEqual(3);
      for (const link of links) {
        expect(link.href, code).toMatch(/^\/poradniki\/[a-z0-9-]+\?krok=[A-Za-z0-9_-]+$/);
        expect(link.label, code).toContain('krok:');
      }
    }
  });

  it('kluczowe kody linkują do właściwych przewodników', () => {
    expect(guideLinksForCode('P0300').some(l => l.href.startsWith('/poradniki/zaplon?krok='))).toBe(true);
    expect(guideLinksForCode('P0401').some(l => l.href.startsWith('/poradniki/egr?krok='))).toBe(true);
    expect(guideLinksForCode('P1870').some(l => l.href.startsWith('/poradniki/skrzynia-4l60e?krok='))).toBe(true);
    expect(guideLinksForCode('P9999')).toEqual([]);
  });
});
