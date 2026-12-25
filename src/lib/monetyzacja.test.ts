import { describe, expect, it } from 'vitest';
import { CHECKLIST_PDF, CHECKLIST_SECTIONS, isValidEmail, NEWSLETTER, PAID_PACK } from './monetyzacja';

describe('monetyzacja nieagresywna — checklista i newsletter', () => {
  it('checklista: darmowy PDF i dwie kompletne sekcje', () => {
    expect(CHECKLIST_PDF.href).toBe('/checklista-gmt400.pdf');
    expect(CHECKLIST_SECTIONS).toHaveLength(2);
    for (const section of CHECKLIST_SECTIONS) {
      expect(section.items.length).toBeGreaterThanOrEqual(10);
    }
    const text = JSON.stringify(CHECKLIST_SECTIONS);
    expect(text).toContain('4L60-E');
    expect(text).toContain('DOT-3');
  });

  it('płatny pakiet tylko przygotowany: bez linku płatności', () => {
    expect(PAID_PACK.badge).toBe('Wkrótce');
    expect(PAID_PACK.priceNote).toContain('nic nie płacisz');
    expect(JSON.stringify(PAID_PACK)).not.toMatch(/https?:\/\//);
  });

  it('newsletter: zapisy nieaktywne, RODO wprost', () => {
    expect(NEWSLETTER.signupActive).toBe(false);
    expect(NEWSLETTER.rodo).toContain('nie zbiera ani nie wysyła');
    expect(NEWSLETTER.frequency).toContain('miesiącu');
  });

  it('walidacja e-maila', () => {
    expect(isValidEmail('pawel@example.pl')).toBe(true);
    expect(isValidEmail('nie-email')).toBe(false);
    expect(isValidEmail('a@b')).toBe(false);
  });
});
