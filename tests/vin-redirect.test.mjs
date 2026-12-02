import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  VIN_REDIRECT_TARGETS,
  buildVinRedirectHref,
  resolveVinRedirectUrl,
  validateStrictVin,
} from '../src/lib/vin-redirect.mjs';
import { vinHistoryLinks } from '../src/lib/vin-decode.mjs';

const VALID_TEST_VIN = '1HGCM82633A004352';

describe('vin-redirect — walidacja VIN i biała lista hostów', () => {
  it('akceptuje poprawny 17-znakowy VIN i normalizuje wielkość liter', () => {
    assert.equal(validateStrictVin(VALID_TEST_VIN), VALID_TEST_VIN);
    assert.equal(validateStrictVin(' 1hgcm82633a004352 '), VALID_TEST_VIN);
    assert.equal(
      resolveVinRedirectUrl('cararam', VALID_TEST_VIN),
      `https://cararam.com/en/vin/${VALID_TEST_VIN}`,
    );
  });

  it('odrzuca nieprawidłowy VIN oraz VIN zawierający I, O lub Q', () => {
    for (const bad of [
      '',
      null,
      undefined,
      '1HGCM82633A00435', // 16 znaków
      '1HGCM82633A0043529', // 18 znaków
      '1HGCM82633A00435-', // niedozwolony znak
      '1HGCM82633I004352', // zawiera I
      '1HGCM82633O004352', // zawiera O
      '1HGCM82633Q004352', // zawiera Q
      '1HGCM82633A004352/evil', // próba wstrzyknięcia ścieżki
    ]) {
      assert.equal(validateStrictVin(bad), null, String(bad));
      assert.equal(resolveVinRedirectUrl('cararam', bad), null, String(bad));
    }
  });

  it('buduje adresy przekierowania dla linków z VIN i utrzymuje stałą białą listę hostów', () => {
    assert.equal(
      buildVinRedirectHref('cararam', VALID_TEST_VIN),
      `/przekieruj/cararam?vin=${VALID_TEST_VIN}`,
    );

    const links = vinHistoryLinks(VALID_TEST_VIN);
    const cararam = links.find((l) => l.id === 'cararam');
    assert.equal(cararam?.href, `/przekieruj/cararam?vin=${VALID_TEST_VIN}`);

    for (const target of Object.keys(VIN_REDIRECT_TARGETS)) {
      const resolved = resolveVinRedirectUrl(target, VALID_TEST_VIN);
      assert.ok(resolved, target);
      const parsed = new URL(resolved);
      assert.equal(parsed.protocol, 'https:');
      assert.equal(parsed.hostname, VIN_REDIRECT_TARGETS[target]);
      assert.ok(resolved.includes(VALID_TEST_VIN));
    }
  });

  it('odrzuca nieznany cel oraz ignoruje wstrzyknięty host spoza białej listy', () => {
    assert.equal(resolveVinRedirectUrl('evil.com', VALID_TEST_VIN), null);
    assert.equal(resolveVinRedirectUrl('', VALID_TEST_VIN), null);
    assert.equal(resolveVinRedirectUrl('../admin', VALID_TEST_VIN), null);

    // Symulacja zapytania z wstrzykniętymi parametrami host/url/redirect:
    const reqUrl = new URL(
      `https://www.gmt400.pl/przekieruj/cararam?vin=${VALID_TEST_VIN}&host=evil.com&url=https://evil.org&next=//evil.net`,
    );
    const resolved = resolveVinRedirectUrl('cararam', reqUrl.searchParams.get('vin'));
    assert.equal(resolved, `https://cararam.com/en/vin/${VALID_TEST_VIN}`);
    assert.equal(resolved.includes('evil'), false);
  });

  it('route handler zwraca 302 bez open redirect, z wymaganymi nagłówkami, a robots blokuje /przekieruj/', () => {
    const routeSrc = fs.readFileSync(
      path.resolve('src/app/przekieruj/[target]/route.ts'),
      'utf8',
    );
    assert.match(routeSrc, /status:\s*302/);
    assert.match(routeSrc, /status:\s*400/);
    assert.match(routeSrc, /'Referrer-Policy':\s*'no-referrer'/);
    assert.match(routeSrc, /'Cache-Control':\s*'no-store'/);
    assert.match(routeSrc, /'X-Robots-Tag':\s*'noindex'/);

    const robotsSrc = fs.readFileSync(path.resolve('src/app/robots.ts'), 'utf8');
    assert.match(robotsSrc, /\/przekieruj\//);

    const sitemapSrc = fs.readFileSync(path.resolve('src/app/sitemap.ts'), 'utf8');
    assert.doesNotMatch(sitemapSrc, /\/przekieruj\//);
  });
});
