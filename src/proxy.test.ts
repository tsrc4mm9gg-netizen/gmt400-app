import { describe, expect, it } from 'vitest';
import { NextRequest } from 'next/server';
import { proxy } from './proxy';

function request(path: string) {
  return new NextRequest(new URL(path, 'https://www.gmt400.pl'));
}

describe('proxy: przekierowanie kodów OBD wielkimi literami', () => {
  it('przekierowuje /kody-obd/P0300 na /kody-obd/p0300 (308)', () => {
    const response = proxy(request('/kody-obd/P0300'));
    expect(response.status).toBe(308);
    expect(response.headers.get('location')).toBe(
      'https://www.gmt400.pl/kody-obd/p0300',
    );
  });

  it('zachowuje parametry zapytania', () => {
    const response = proxy(request('/kody-obd/C0265?utm=x'));
    expect(response.headers.get('location')).toBe(
      'https://www.gmt400.pl/kody-obd/c0265?utm=x',
    );
  });

  it('nie rusza adresu małymi literami', () => {
    const response = proxy(request('/kody-obd/p0300'));
    expect(response.headers.get('location')).toBeNull();
  });

  it('nie rusza listy kodów ani OBD-I', () => {
    expect(proxy(request('/kody-obd')).headers.get('location')).toBeNull();
    expect(proxy(request('/kody-obd/obd1')).headers.get('location')).toBeNull();
  });
});
