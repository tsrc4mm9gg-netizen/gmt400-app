import { describe, expect, it } from 'vitest';
import { CHECKLIST_PDF, CHECKLIST_SECTIONS, getNewsletterSignupAction, isValidEmail, NEWSLETTER } from './monetyzacja';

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


  it('newsletter: Buttondown, aktywacja zmienną właściciela, RODO wprost', () => {
    expect(NEWSLETTER.provider).toBe('Buttondown');
    expect(NEWSLETTER.usernameEnv).toBe('NEXT_PUBLIC_BUTTONDOWN_USERNAME');
    expect(NEWSLETTER.rodo).toContain('Buttondown');
    expect(NEWSLETTER.rodo).toContain('double opt-in');
    expect(NEWSLETTER.frequency).toContain('miesiącu');
    // Bez nazwy newslettera zapisy są nieaktywne (null = formularz nic nie wysyła).
    expect(getNewsletterSignupAction(undefined)).toBeNull();
    expect(getNewsletterSignupAction('')).toBeNull();
    expect(getNewsletterSignupAction('zła nazwa!')).toBeNull();
    expect(getNewsletterSignupAction('gmt400pl')).toBe(
      'https://buttondown.com/api/emails/embed-subscribe/gmt400pl',
    );
  });

  it('walidacja e-maila', () => {
    expect(isValidEmail('pawel@example.pl')).toBe(true);
    expect(isValidEmail('nie-email')).toBe(false);
    expect(isValidEmail('a@b')).toBe(false);
  });
});
