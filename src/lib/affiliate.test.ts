import { describe, expect, it } from 'vitest';
import {
  affiliateDisclosure,
  amazonHref,
  amazonHrefFromUrl,
  amazonLinkLabel,
  amazonProductHref,
  amazonRel,
  amazonSearchHref,
  amazonTag,
} from './affiliate';

const NO_ENV = {};

describe('affiliate helper — tagi per rynek', () => {
  it('DE bez env: brak tagu i brak parametru tag (produkt i wyszukiwanie)', () => {
    expect(amazonTag('de', NO_ENV)).toBe('');
    expect(amazonProductHref('B000C9SR90', 'de', NO_ENV)).toBe(
      'https://www.amazon.de/dp/B000C9SR90',
    );
    const search = amazonSearchHref('ACDelco GF652', 'de', NO_ENV);
    expect(search).toBe('https://www.amazon.de/s?k=ACDelco%20GF652');
    expect(search).not.toContain('tag=');
    expect(search).not.toContain('-20');
  });

  it('PL bez env: brak tagu', () => {
    expect(amazonTag('pl', NO_ENV)).toBe('');
    expect(amazonHref({ search: 'ACDelco PF52', marketplace: 'pl' }, NO_ENV)).toBe(
      'https://www.amazon.pl/s?k=ACDelco%20PF52',
    );
  });

  it('US bez env: domyślny tag gmt400pl-20', () => {
    expect(amazonTag('us', NO_ENV)).toBe('gmt400pl-20');
    expect(amazonProductHref('B000C9SR90', 'us', NO_ENV)).toBe(
      'https://www.amazon.com/dp/B000C9SR90?tag=gmt400pl-20',
    );
    expect(amazonSearchHref('ACDelco GF652', 'us', NO_ENV)).toContain(
      'tag=gmt400pl-20',
    );
  });

  it('amazonHref domyślnie DE: ASIN → produkt, brak ASIN → wyszukiwanie, oba bez -20', () => {
    expect(amazonHref({ asin: 'B001C6OYF8', search: 'Dorman 604-107' }, NO_ENV)).toBe(
      'https://www.amazon.de/dp/B001C6OYF8',
    );
    expect(amazonHref({ search: 'Dorman 604-107' }, NO_ENV)).toBe(
      'https://www.amazon.de/s?k=Dorman%20604-107',
    );
  });

  it('env nadpisuje tag per rynek; puste env US wyłącza tag', () => {
    const env = {
      NEXT_PUBLIC_AMAZON_DE_TAG: 'gmt400pl-21',
      NEXT_PUBLIC_AMAZON_PL_TAG: 'gmt400pl-22',
      NEXT_PUBLIC_AMAZON_US_TAG: '',
    };
    expect(amazonProductHref('B000C9SR90', 'de', env)).toBe(
      'https://www.amazon.de/dp/B000C9SR90?tag=gmt400pl-21',
    );
    expect(amazonSearchHref('PF52', 'pl', env)).toContain('tag=gmt400pl-22');
    expect(amazonProductHref('B000C9SR90', 'us', env)).toBe(
      'https://www.amazon.com/dp/B000C9SR90',
    );
  });

  it('tag US nigdy nie trafia na DE/PL', () => {
    for (const marketplace of ['de', 'pl'] as const) {
      expect(amazonHref({ asin: 'B000C9SR90', marketplace }, NO_ENV)).not.toContain('-20');
      expect(amazonHref({ search: 'PF52', marketplace }, NO_ENV)).not.toContain('tag=');
    }
  });
});

describe('affiliate helper — rel, etykiety, normalizacja URL', () => {
  it('rel sponsored tylko przy faktycznym tagu', () => {
    expect(amazonRel('de', NO_ENV)).toBe('noopener noreferrer');
    expect(amazonRel('pl', NO_ENV)).toBe('noopener noreferrer');
    expect(amazonRel('us', NO_ENV)).toBe('noopener noreferrer sponsored');
    expect(amazonRel('de', { NEXT_PUBLIC_AMAZON_DE_TAG: 'gmt400pl-21' })).toBe(
      'noopener noreferrer sponsored',
    );
    expect(amazonRel('https://www.amazon.de/dp/B000C9SR90')).toBe('noopener noreferrer');
    expect(amazonRel('https://www.amazon.com/dp/B000C9SR90?tag=gmt400pl-20')).toBe(
      'noopener noreferrer sponsored',
    );
  });

  it('uczciwe etykiety: ASIN vs wyszukiwanie', () => {
    expect(amazonLinkLabel({ asin: 'B000C9SR90' })).toBe('Sprawdź na Amazon');
    expect(amazonLinkLabel({ search: 'ACDelco GF652' })).toBe('Szukaj na Amazon.de');
    expect(amazonLinkLabel({})).toBe('Szukaj na Amazon.de');
    expect(amazonLinkLabel({ search: 'PF52', marketplace: 'pl' })).toBe('Szukaj na Amazon.pl');
  });

  it('amazonHrefFromUrl usuwa stary tag -20 z DE i dokłada US tag na .com', () => {
    expect(
      amazonHrefFromUrl('https://www.amazon.de/dp/B000C9SR90?tag=gmt400pl-20', NO_ENV),
    ).toBe('https://www.amazon.de/dp/B000C9SR90');
    expect(
      amazonHrefFromUrl(
        'https://www.amazon.com/ACDelco-252-611/dp/B000C9IJFM',
        NO_ENV,
      ),
    ).toBe('https://www.amazon.com/dp/B000C9IJFM?tag=gmt400pl-20');
    expect(amazonHrefFromUrl('https://example.com/dp/B000C9SR90', NO_ENV)).toBe(
      'https://example.com/dp/B000C9SR90',
    );
  });

  it('disclosure DE bez tagu nie twierdzi, że link jest afiliacyjny', () => {
    const text = affiliateDisclosure('de', NO_ENV);
    expect(text).toContain('nie są to linki afiliacyjne');
    expect(text).not.toContain('gmt400pl-20');
    expect(affiliateDisclosure('us', NO_ENV)).toContain('tag gmt400pl-20');
  });
});
