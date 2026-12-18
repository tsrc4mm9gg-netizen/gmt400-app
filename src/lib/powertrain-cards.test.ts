import { describe, expect, it } from 'vitest';
import {
  ENGINE_CARDS, GEARBOX_CARDS, engineCardForRpo, engineFigure, engineSchematics,
  gearboxFigure, gearboxSchematics, modelsForEngine, verifiedParts,
} from './powertrain-cards';
import { ENGINES } from './verified-specs';
import {
  ENGINE_FAULT_NOTES, ENGINE_GEARBOXES, GEARBOX_FAULT_NOTES, engineFluidRows, engineServiceParts,
  enginesForGearbox, gearboxFluidRows, modelsForGearbox,
} from './powertrain-extra';
import { CAPACITY_GROUPS } from './gm-capacities';
import { SEARCH_PAGES } from './search-index';
import { mechEarlyForRpos } from './engine-mech-early';
import { ENGINE_MANUAL_TOPICS, GEARBOX_MANUAL_TOPICS } from './powertrain-manuals';
import { PARTS } from './parts-catalog';

describe('karty silników', () => {
  it('11 kart, po jednej dla każdego silnika z ENGINES, unikalne slugi', () => {
    expect(ENGINE_CARDS).toHaveLength(11);
    expect(ENGINE_CARDS.map(c => c.spec)).toEqual(ENGINES);
    expect(new Set(ENGINE_CARDS.map(c => c.slug)).size).toBe(11);
    for (const card of ENGINE_CARDS) {
      expect(card.slug).toMatch(/^[a-z0-9-]+$/);
      expect(card.verdict.length).toBeGreaterThan(30);
      expect(card.faults.length).toBeGreaterThanOrEqual(3);
      expect(card.relatedSlugs.length).toBeGreaterThanOrEqual(2);
    }
  });

  it('8 benzyn i 3 diesle; zasilanie TBI / Vortec / diesel', () => {
    expect(ENGINE_CARDS.filter(c => c.fuel === 'benzyna')).toHaveLength(8);
    expect(ENGINE_CARDS.filter(c => c.fuel === 'diesel')).toHaveLength(3);
    expect(ENGINE_CARDS.find(c => c.slug === '5-7-vortec-l31')?.feed).toContain('CSFI');
    expect(ENGINE_CARDS.find(c => c.slug === '5-7-v8-tbi-l05')?.feed).toContain('TBI');
  });

  it('modele odwrócone z model-engines: L31 w Tahoe 4-drzwi, 6.5 TD nie', () => {
    const l31 = ENGINE_CARDS.find(c => c.slug === '5-7-vortec-l31')!;
    expect(modelsForEngine(l31).map(m => m.body.id)).toContain('tahoe-4d');
    const td = ENGINE_CARDS.find(c => c.slug === '6-5-turbodiesel-l56-l65')!;
    const tdModels = modelsForEngine(td).map(m => m.body.id);
    expect(tdModels).toContain('tahoe-2d');
    expect(tdModels).not.toContain('tahoe-4d');
  });

  it('części tylko potwierdzone/poprawione; brak = pusta lista (do zweryfikowania)', () => {
    for (const card of [...ENGINE_CARDS, ...GEARBOX_CARDS]) {
      for (const part of verifiedParts(card.partTokens)) {
        expect(part.status).not.toBe('niezweryfikowane');
      }
    }
    const l31 = ENGINE_CARDS.find(c => c.slug === '5-7-vortec-l31')!;
    expect(verifiedParts(l31.partTokens).map(p => p.oem)).toContain('AC Delco 41-932');
    const lh6 = ENGINE_CARDS.find(c => c.slug === '6-2-diesel-lh6-ll4')!;
    // Numery z katalogów części GM 1988–1993 (LH6/LL4) podpięte do karty.
    expect(verifiedParts(lh6.partTokens).length).toBeGreaterThanOrEqual(20);
    expect(engineServiceParts(lh6.slug).length).toBeGreaterThan(0);
    const l31parts = verifiedParts(l31.partTokens).map(p => p.oem);
    for (const token of ['GF626', 'A1300C', '131-113', '213-4581', 'AFS105']) {
      expect(l31parts.some(oem => oem.includes(token))).toBe(true);
    }
    for (const slug of ['7-4-v8-tbi-l19', '7-4-vortec-l29']) {
      const card = ENGINE_CARDS.find(c => c.slug === slug)!;
      expect(verifiedParts(card.partTokens).map(p => p.oem)).toContain('AC Delco PF52');
    }
  });

  it('grafika tylko z licencją i podpisem; Vortec benzyna = brak (kafelek typograficzny)', () => {
    for (const card of ENGINE_CARDS) {
      const figure = engineFigure(card);
      if (figure) {
        expect(figure.credit?.author).toBeTruthy();
        expect(figure.credit?.licence).toBeTruthy();
        expect(figure.caption.length).toBeGreaterThan(30);
      }
    }
    expect(engineFigure(ENGINE_CARDS.find(c => c.slug === '5-7-vortec-l31')!)).toBeNull();
    expect(engineFigure(ENGINE_CARDS.find(c => c.slug === '6-5-turbodiesel-l56-l65')!)).not.toBeNull();
    expect(engineSchematics(ENGINE_CARDS.find(c => c.slug === '5-7-vortec-l31')!).map(l => l.href))
      .toContain('/schematy#vortec-intake-gaskets');
  });

  it('engineCardForRpo dopasowuje też zapis z GVWR', () => {
    expect(engineCardForRpo('L31')?.slug).toBe('5-7-vortec-l31');
    expect(engineCardForRpo('L56 (GVWR < 3856 kg / 8500 lb) / L65 (> 3856 kg)')?.slug)
      .toBe('6-5-turbodiesel-l56-l65');
    expect(engineCardForRpo('XXX')).toBeNull();
  });
});

describe('karty skrzyń', () => {
  it('8 skrzyń: 4 automaty i 4 manuale, unikalne slugi, przełożenia i źródła', () => {
    expect(GEARBOX_CARDS).toHaveLength(8);
    expect(GEARBOX_CARDS.filter(c => c.kind === 'automat')).toHaveLength(4);
    expect(GEARBOX_CARDS.filter(c => c.kind === 'manual')).toHaveLength(4);
    expect(new Set(GEARBOX_CARDS.map(c => c.slug)).size).toBe(8);
    for (const card of GEARBOX_CARDS) {
      expect(card.ratios.length).toBeGreaterThanOrEqual(4);
      expect(card.sources.length).toBeGreaterThanOrEqual(2);
      expect(card.fluid.length).toBeGreaterThan(5);
    }
  });

  it('zweryfikowane przełożenia i płyny; braki oznaczone „do zweryfikowania”', () => {
    const by = (slug: string) => GEARBOX_CARDS.find(c => c.slug === slug)!;
    expect(by('4l60-e').ratios).toContainEqual(['1', '3,059']);
    expect(by('4l80-e').ratios).toContainEqual(['Wsteczny', '2,077']);
    expect(by('sm465').ratios).toContainEqual(['1 (pełzający)', '6,55']);
    expect(by('hm290-5lm60').fluid).toContain('1052931');
    expect(by('nv3500').fluid).toContain('12377916');
    expect(by('nv4500').fluid).toContain('12346190');
    expect(by('nv4500').fluid).toContain('Syntorq LT');
    expect(by('th400-3l80').fluid).toContain('Dexron II');
    expect(by('700r4-4l60').fluid).toContain('Dexron II');
    expect(by('sm465').fluid).toContain('80W-90');
    expect(by('nv4500').ratiosNote).toContain('źródłem wtórnym');
    expect(by('nv4500').fluid).toContain('75W-90');
    expect(by('nv3500').rpo).toContain('M50');
    expect(by('nv3500').fluid).toContain('2,0 l');
    expect(by('nv3500').fluid).toContain('1,98 l');
  });

  it('automaty elektroniczne linkują kody P0700/P0740/P0751 i punkty zmiany', () => {
    for (const slug of ['4l60-e', '4l80-e']) {
      const hrefs = GEARBOX_CARDS.find(c => c.slug === slug)!.faults.map(l => l.href);
      expect(hrefs).toContain('/kody-obd/p0700');
      expect(hrefs).toContain('/kody-obd/p0740');
      expect(hrefs).toContain('/kody-obd/p0751');
      expect(hrefs).toContain('/skrzynie');
      expect(hrefs).toContain('/diagnoza?objaw=skrzynia');
    }
  });

  it('grafika: przekrój 4L80 i K2500 z NV4500; reszta kafelek typograficzny', () => {
    expect(gearboxFigure(GEARBOX_CARDS.find(c => c.slug === '4l80-e')!)?.credit?.licence).toContain('CC BY-SA');
    expect(gearboxFigure(GEARBOX_CARDS.find(c => c.slug === 'nv4500')!)).not.toBeNull();
    expect(gearboxFigure(GEARBOX_CARDS.find(c => c.slug === 'sm465')!)).toBeNull();
    expect(gearboxSchematics(GEARBOX_CARDS.find(c => c.slug === '4l60-e')!).map(l => l.href))
      .toContain('/schematy#4l60e-atf-filter');
    expect(gearboxSchematics(GEARBOX_CARDS.find(c => c.slug === 'sm465')!)).toEqual([]);
  });
});


describe('uzupełnienia po audycie kompletności', () => {
  it('parowanie silnik↔skrzynia na wszystkich 19 kartach, spójne w obie strony', () => {
    for (const card of ENGINE_CARDS) {
      expect(ENGINE_GEARBOXES[card.slug]?.length).toBeGreaterThanOrEqual(2);
      for (const pairing of ENGINE_GEARBOXES[card.slug]) {
        expect(GEARBOX_CARDS.some(g => g.slug === pairing.slug)).toBe(true);
        expect(enginesForGearbox(pairing.slug).map(e => e.slug)).toContain(card.slug);
      }
    }
    for (const card of GEARBOX_CARDS) {
      expect(enginesForGearbox(card.slug).length).toBeGreaterThanOrEqual(2);
      expect(modelsForGearbox(card.slug, card.years).length).toBeGreaterThanOrEqual(3);
    }
  });

  it('typowe usterki z opisem objaw/przyczyna/co sprawdzić na każdej karcie', () => {
    for (const card of ENGINE_CARDS) {
      const notes = ENGINE_FAULT_NOTES[card.slug] ?? [];
      expect(notes.length).toBeGreaterThanOrEqual(3);
      for (const note of notes) {
        expect(note.symptom.length).toBeGreaterThan(20);
        expect(note.cause.length).toBeGreaterThan(20);
        expect(note.check.length).toBeGreaterThan(20);
        expect(note.href.startsWith('/')).toBe(true);
      }
    }
    for (const card of GEARBOX_CARDS) {
      expect((GEARBOX_FAULT_NOTES[card.slug] ?? []).length).toBeGreaterThanOrEqual(2);
    }
    expect(ENGINE_FAULT_NOTES['6-5-turbodiesel-l56-l65'].map(n => n.title).join(' ')).toContain('PMD');
    expect(GEARBOX_FAULT_NOTES['4l60-e'].map(n => n.title).join(' ')).toContain('Sunshell');
  });

  it('płyny i pojemności jako wartości na każdej karcie, ze źródłem', () => {
    for (const card of ENGINE_CARDS) {
      const rows = engineFluidRows(card.slug);
      expect(rows.length).toBeGreaterThanOrEqual(2);
      for (const row of rows) expect(row.source).toContain('GM');
    }
    for (const card of GEARBOX_CARDS) {
      expect(gearboxFluidRows(card.slug).length).toBeGreaterThanOrEqual(2);
    }
    const nv3500 = gearboxFluidRows('nv3500').map(r => r.value).join(' ');
    expect(nv3500).toContain('1,98 l');
  });

  it('wiersz L49 6.5 NA istnieje w pojemnościach (olej i chłodzenie)', () => {
    for (const groupId of ['olej', 'chlodzenie']) {
      const group = CAPACITY_GROUPS.find(g => g.id === groupId)!;
      expect(group.rows.some(r => r.item.includes('L49'))).toBe(true);
    }
    expect(engineFluidRows('6-5-diesel-l49').length).toBeGreaterThanOrEqual(2);
  });

  it('dane mechaniczne starszych TBI i diesli z manuali 1988/1994', () => {
    for (const rpo of ['LB4', 'L03', 'L05', 'L19', 'LH6', 'L49']) {
      expect(mechEarlyForRpos([rpo]).length).toBe(1);
    }
  });

  it('karty w indeksie wyszukiwania', () => {
    // buildSearchIndex dokłada SEARCH_PAGES do indeksu; testujemy listę źródłową
    // (pełny indeks wymaga danych Notion/OBD poza zakresem testu jednostkowego).
    const urls = SEARCH_PAGES.map(d => d.u);
    expect(urls).toContain('/silniki');
    expect(urls).toContain('/silniki/5-7-vortec-l31');
    expect(urls).toContain('/skrzynie/nv4500');
    expect(urls.filter(u => u.startsWith('/silniki/')).length).toBe(11);
    expect(urls.filter(u => u.startsWith('/skrzynie/')).length).toBe(8);
  });

  it('źródła skrzyń mają URL-e, nie same etykiety', () => {
    for (const card of GEARBOX_CARDS) {
      expect(card.sources.filter(src => src.url).length).toBeGreaterThanOrEqual(2);
    }
  });
});


describe('uzupełnienia z manuali i katalogów GM (2026-12-18)', () => {
  it('części z katalogów GM: TH400/SM465/HM290/NV4500/4L80-E/LH6-LL4, NV3500 jawny brak', () => {
    const counts: Record<string, number> = {
      'th400-3l80': 26, sm465: 18, 'hm290-5lm60': 20, nv4500: 16, '4l80-e': 25,
    };
    for (const [slug, min] of Object.entries(counts)) {
      const card = GEARBOX_CARDS.find(c => c.slug === slug)!;
      expect(verifiedParts(card.partTokens).length).toBeGreaterThanOrEqual(min);
    }
    const nv3500 = GEARBOX_CARDS.find(c => c.slug === 'nv3500')!;
    expect(nv3500.partTokens).toEqual([]);
    expect(verifiedParts(nv3500.partTokens)).toEqual([]);
    const catalogParts = PARTS.filter(p => p.opis.includes('Katalog części GM Light Trucks'));
    expect(catalogParts.length).toBeGreaterThanOrEqual(117);
    for (const part of catalogParts) {
      expect(part.status).toBe('potwierdzone');
      expect(part.opis).toContain('s. PDF');
      expect(part.model).toMatch(/RPO|LH6|LL4/);
    }
  });

  it('tematy manuali per karta, każda wartość ze źródłem', () => {
    for (const slug of ['4-3-vortec-l35', '5-0-vortec-l30', '5-7-vortec-l31', '7-4-vortec-l29', '6-2-diesel-lh6-ll4', '6-5-turbodiesel-l56-l65']) {
      expect(ENGINE_MANUAL_TOPICS[slug]?.length).toBeGreaterThanOrEqual(3);
    }
    for (const slug of ['th400-3l80', '700r4-4l60', '4l60-e', '4l80-e', 'sm465', 'hm290-5lm60', 'nv3500', 'nv4500']) {
      expect(GEARBOX_MANUAL_TOPICS[slug]?.length).toBeGreaterThanOrEqual(1);
    }
    expect(GEARBOX_MANUAL_TOPICS['4l80-e'].length).toBeGreaterThanOrEqual(7);
    for (const topics of [...Object.values(ENGINE_MANUAL_TOPICS), ...Object.values(GEARBOX_MANUAL_TOPICS)]) {
      for (const topic of topics) {
        for (const row of topic.rows ?? []) expect(row.source.length).toBeGreaterThan(10);
        for (const bullet of topic.bullets ?? []) expect(bullet.source.length).toBeGreaterThan(10);
      }
    }
  });

  it('korekty: błędy druku, różnice rocznikowe, brak L35/NV3500 w 1999, wsteczny NV4500 wtórny', () => {
    const text = (topics: typeof ENGINE_MANUAL_TOPICS[string]) => JSON.stringify(topics);
    expect(text(ENGINE_MANUAL_TOPICS['5-7-vortec-l31'])).toContain('TP-1006');
    expect(text(ENGINE_MANUAL_TOPICS['5-7-vortec-l31'])).toContain('błąd druku');
    expect(text(ENGINE_MANUAL_TOPICS['7-4-vortec-l29'])).toContain('0,8890');
    expect(text(ENGINE_MANUAL_TOPICS['6-5-turbodiesel-l56-l65'])).toContain('7,6 l');
    expect(text(ENGINE_MANUAL_TOPICS['6-5-turbodiesel-l56-l65'])).toContain('20,2:1');
    expect(text(ENGINE_MANUAL_TOPICS['4-3-vortec-l35'])).toContain('nie ma sekcji silnika L35');
    expect(text(GEARBOX_MANUAL_TOPICS.nv3500)).toContain('M50');
    expect(text(GEARBOX_MANUAL_TOPICS.nv3500)).toContain('nie da się jednoznacznie przypisać');
    expect(text(GEARBOX_MANUAL_TOPICS.nv4500)).toContain('Manuale serwisowe GM 1996–1999 przełożeń NV4500 nie podają');
    expect(text(GEARBOX_MANUAL_TOPICS.nv4500)).toContain('wsteczny 6,34');
    expect(text(GEARBOX_MANUAL_TOPICS['4l80-e'])).toContain('failsafe');
    expect(text(ENGINE_MANUAL_TOPICS['6-2-diesel-lh6-ll4'])).toContain('LH6 ma EGR');
  });
});
