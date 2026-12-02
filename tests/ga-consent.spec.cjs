/* eslint-disable @typescript-eslint/no-require-imports */
const fs = require('node:fs');
const path = require('node:path');
const { test, expect } = require('@playwright/test');
const { hydrated } = require('./helpers/hydration.cjs');

const MEASUREMENT_ID = 'G-JCYS68EBHD';
const STORAGE_KEY = 'gmt400-consent-v1';
const DISABLE_MODE = process.env.GA_EXPECT_DISABLED === '1';
const SCREENSHOT_DIR = process.env.GA_SCREENSHOT_DIR || '';

async function attachGuardsAndMocks(context, page) {
  const consoleErrors = [];
  const pageErrors = [];
  const failedResponses = [];
  const gaRequests = [];
  const vercelRequests = [];

  page.on('console', (msg) => {
    if (msg.type() === 'error') consoleErrors.push(msg.text());
  });
  page.on('pageerror', (err) => pageErrors.push(err.message));
  page.on('response', (res) => {
    if (res.status() >= 400) {
      failedResponses.push(`${res.status()} ${res.url()}`);
    }
  });

  // Mockujemy wyłącznie zewnętrzne domeny Google Analytics oraz skrypty Vercel niedostępne lokalnie poza hostingiem Vercel.
  await context.route(
    /^https:\/\/(www\.)?(googletagmanager\.com|google-analytics\.com|analytics\.google\.com)\//,
    async (route) => {
      const url = route.request().url();
      gaRequests.push(url);
      if (url.includes('/gtag/js')) {
        await route.fulfill({
          status: 200,
          contentType: 'application/javascript; charset=utf-8',
          body: 'window.__mockGtagJsLoaded = (window.__mockGtagJsLoaded || 0) + 1;',
        });
        return;
      }
      await route.fulfill({ status: 204, body: '' });
    },
  );

  await context.route(/\/_vercel\/(insights|speed-insights)\//, async (route) => {
    vercelRequests.push(route.request().url());
    await route.fulfill({
      status: 200,
      contentType: 'application/javascript; charset=utf-8',
      body: '/* local test mock for Vercel Web Analytics */',
    });
  });

  return {
    gaRequests,
    vercelRequests,
    assertClean() {
      expect(consoleErrors, 'Błędy konsoli').toEqual([]);
      expect(pageErrors, 'Wyjątki pageerror').toEqual([]);
      expect(failedResponses, 'Odpowiedzi HTTP >= 400').toEqual([]);
    },
  };
}

function boxesOverlap(a, b) {
  if (!a || !b) return false;
  return !(a.right <= b.left || a.left >= b.right || a.bottom <= b.top || a.top >= b.bottom);
}

test.describe('GA4 Basic Consent Mode i Polityka prywatności', () => {
  test.skip(DISABLE_MODE, 'Tryb wyłączonej analityki sprawdzany w osobnym teście poniżej');

  test('7(a) przed zgodą brak GA/cookies, baner niemodalny nie blokuje strony, a "Odrzucam" trwa przez reload', async ({
    context,
    page,
  }) => {
    const guards = await attachGuardsAndMocks(context, page);
    await page.goto('/');

    const banner = page.getByTestId('ga-consent-banner');
    await expect(banner).toBeVisible();
    await expect(banner).not.toHaveAttribute('aria-modal', 'true');
    await hydrated(page.getByTestId('ga-consent-reject'));

    expect(guards.gaRequests).toEqual([]);
    expect(await page.locator('#ga4-gtag-script').count()).toBe(0);
    expect(await page.evaluate(() => typeof window.gtag)).toBe('undefined');
    const cookiesBefore = await context.cookies();
    expect(cookiesBefore.filter((c) => c.name.startsWith('_ga'))).toEqual([]);

    // Baner nie blokuje witryny — można kliknąć link w treści strony przy otwartym banerze.
    const privacyLinkInFooter = page.locator('footer a[href="/polityka-prywatnosci"]');
    await expect(privacyLinkInFooter).toBeVisible();
    const vinLink = page.locator('main a[href="/vin"]').first();
    await hydrated(vinLink);
    await vinLink.click();
    await expect(page).toHaveURL(/\/vin/, { timeout: 15000 });
    await expect(banner).toBeVisible();

    await page.getByTestId('ga-consent-reject').click();
    await expect(banner).toBeHidden();
    expect(guards.gaRequests).toEqual([]);

    const saved = await page.evaluate((key) => JSON.parse(localStorage.getItem(key) || 'null'), STORAGE_KEY);
    expect(saved?.choice).toBe('rejected');
    expect(typeof saved?.ts).toBe('number');

    await page.reload();
    await hydrated(page.getByTestId('cookie-settings-button'));
    await expect(banner).toBeHidden();
    expect(guards.gaRequests).toEqual([]);
    expect(await page.locator('#ga4-gtag-script').count()).toBe(0);

    guards.assertClean();
  });

  test('7(b)+7(c) akceptacja inicjuje Basic Consent Mode (Arguments, default->update, ga-disable=false), ładuje gtag raz i zachowuje Vercel', async ({
    context,
    page,
  }) => {
    const guards = await attachGuardsAndMocks(context, page);
    await page.goto('/');

    const acceptBtn = page.getByTestId('ga-consent-accept');
    await expect(acceptBtn).toBeVisible();
    await hydrated(acceptBtn);

    await acceptBtn.click();
    await expect(page.getByTestId('ga-consent-banner')).toBeHidden();

    await expect.poll(() => guards.gaRequests.length).toBe(1);
    expect(guards.gaRequests[0]).toBe(
      `https://www.googletagmanager.com/gtag/js?id=${MEASUREMENT_ID}`,
    );
    expect(await page.locator('#ga4-gtag-script').count()).toBe(1);
    await expect.poll(() => page.evaluate(() => window.__mockGtagJsLoaded || 0)).toBe(1);

    const inspectState = await page.evaluate((id) => {
      const dl = window.dataLayer || [];
      return {
        gaDisable: window[`ga-disable-${id}`],
        mockLoaded: window.__mockGtagJsLoaded || 0,
        consentValue: JSON.parse(localStorage.getItem('gmt400-consent-v1') || 'null'),
        allArguments: dl.every(
          (entry) => !Array.isArray(entry) && Object.prototype.toString.call(entry) === '[object Arguments]',
        ),
        entries: dl.map((entry) => Array.from(entry)),
      };
    }, MEASUREMENT_ID);

    expect(inspectState.consentValue?.choice).toBe('granted');
    expect(inspectState.gaDisable).toBe(false);
    expect(inspectState.mockLoaded).toBe(1);
    expect(inspectState.allArguments).toBe(true);
    expect(inspectState.entries[0]).toEqual([
      'consent',
      'default',
      {
        ad_storage: 'denied',
        ad_user_data: 'denied',
        ad_personalization: 'denied',
        analytics_storage: 'denied',
      },
    ]);
    expect(inspectState.entries[1]).toEqual(['consent', 'update', { analytics_storage: 'granted' }]);
    expect(inspectState.entries[2][0]).toBe('js');
    expect(inspectState.entries[3][0]).toBe('config');
    expect(inspectState.entries[3][1]).toBe(MEASUREMENT_ID);
    expect(inspectState.entries[3][2]).toEqual(
      expect.objectContaining({
        allow_google_signals: false,
        allow_ad_personalization_signals: false,
      }),
    );
    expect(inspectState.entries[3][2].page_location).toBeTruthy();
    expect(
      inspectState.entries.some((e) => e[0] === 'event' && e[1] === 'page_view'),
    ).toBe(false);

    // Weryfikacja redakcji SPA przy przejściu na /vin?vin=... (dane syntetyczne)
    await page.evaluate(() => {
      window.history.pushState({}, '', '/vin?vin=TEST00000000000X&email=user@example.test');
    });
    const spaEntries = await page.evaluate(() => (window.dataLayer || []).map((entry) => Array.from(entry)));
    const spaConfigs = spaEntries.filter((e) => e[0] === 'config' && e[2]?.update === true);
    expect(spaConfigs.length).toBeGreaterThanOrEqual(1);
    const lastSpaConfig = spaConfigs.at(-1)[2];
    expect(lastSpaConfig.send_page_view).toBe(false);
    expect(lastSpaConfig.page_location).not.toContain('TEST00000000000X');
    expect(lastSpaConfig.page_location).not.toContain('user@example.test');
    expect(decodeURIComponent(lastSpaConfig.page_location)).toContain('(redacted)');

    // 7(c): po odświeżeniu baner nie wraca, gtag ładuje się dokładnie raz, a Vercel nadal działa.
    await page.reload();
    await hydrated(page.getByTestId('cookie-settings-button'));
    await expect(page.getByTestId('ga-consent-banner')).toBeHidden();
    await expect.poll(() => page.locator('#ga4-gtag-script').count()).toBe(1);
    await expect.poll(() => guards.gaRequests.length).toBe(2);
    expect(
      guards.vercelRequests.some((url) => url.includes('/_vercel/insights/script.js')),
    ).toBe(true);

    guards.assertClean();
  });

  test('7(d) wygasły wpis gmt400-consent-v1 (starszy niż 12 miesięcy) ponownie pokazuje baner bez ładowania GA', async ({
    context,
    page,
  }) => {
    const guards = await attachGuardsAndMocks(context, page);
    const expiredTs = Date.now() - 366 * 24 * 60 * 60 * 1000;
    await page.addInitScript(
      ({ key, ts }) => {
        localStorage.setItem(key, JSON.stringify({ choice: 'granted', ts }));
      },
      { key: STORAGE_KEY, ts: expiredTs },
    );

    await page.goto('/');
    await hydrated(page.getByTestId('ga-consent-accept'));
    await expect(page.getByTestId('ga-consent-banner')).toBeVisible();
    expect(guards.gaRequests).toEqual([]);
    expect(await page.locator('#ga4-gtag-script').count()).toBe(0);

    guards.assertClean();
  });

  test('7(e)+7(f) wycofanie zgody czyści tylko _ga* i przeładowuje, a ponowna zgoda przywraca GA bez duplikatów', async ({
    context,
    page,
  }) => {
    const guards = await attachGuardsAndMocks(context, page);
    await page.goto('/');

    await hydrated(page.getByTestId('ga-consent-accept'));
    await page.getByTestId('ga-consent-accept').click();
    await expect.poll(() => guards.gaRequests.length).toBe(1);

    // Symulujemy cookies GA4, inne ciasteczko serwisu oraz zapisany profil auta w localStorage.
    await page.evaluate(() => {
      document.cookie = '_ga=GA1.1.123456.7890; path=/';
      document.cookie = '_ga_JCYS68EBHD=GS1.1.123456; path=/';
      document.cookie = 'gmt400_other=preserve_me; path=/';
      localStorage.setItem('gmt400-vehicle-profile', '{"year":1999,"engine":"5.7"}');
    });

    const settingsBtn = page.getByTestId('cookie-settings-button');
    await settingsBtn.scrollIntoViewIfNeeded();
    await settingsBtn.click();

    const panel = page.getByTestId('ga-settings-panel');
    await expect(panel).toBeVisible();

    await Promise.all([
      page.waitForNavigation({ waitUntil: 'load' }),
      page.getByTestId('ga-settings-revoke').click(),
    ]);

    await hydrated(page.getByTestId('cookie-settings-button'));
    expect(await page.locator('#ga4-gtag-script').count()).toBe(0);
    expect(guards.gaRequests.length).toBe(1);

    const afterRevoke = await page.evaluate(() => ({
      consent: JSON.parse(localStorage.getItem('gmt400-consent-v1') || 'null'),
      profile: localStorage.getItem('gmt400-vehicle-profile'),
      cookies: document.cookie,
    }));
    expect(afterRevoke.consent?.choice).toBe('rejected');
    expect(afterRevoke.profile).toBe('{"year":1999,"engine":"5.7"}');
    expect(afterRevoke.cookies).not.toContain('_ga=');
    expect(afterRevoke.cookies).not.toContain('_ga_JCYS68EBHD=');
    expect(afterRevoke.cookies).toContain('gmt400_other=preserve_me');

    // 7(f): ponowne wyrażenie zgody po wycofaniu ładuje gtag raz, bez duplikatów.
    await page.getByTestId('cookie-settings-button').click();
    await expect(panel).toBeVisible();
    await page.getByTestId('ga-settings-accept').click();
    await expect(panel).toBeHidden();
    await expect.poll(() => guards.gaRequests.length).toBe(2);
    expect(await page.locator('#ga4-gtag-script').count()).toBe(1);

    const afterReaccept = await page.evaluate((id) => {
      const dl = window.dataLayer || [];
      return {
        gaDisable: window[`ga-disable-${id}`],
        configCount: dl.filter((entry) => entry[0] === 'config').length,
      };
    }, MEASUREMENT_ID);
    expect(afterReaccept.gaDisable).toBe(false);
    expect(afterReaccept.configCount).toBe(1);

    guards.assertClean();
  });

  test('7(g) strona /polityka-prywatnosci i stopka zawierają komplet sekcji oraz działające ustawienia cookies', async ({
    context,
    page,
  }) => {
    const guards = await attachGuardsAndMocks(context, page);
    await page.goto('/');
    await hydrated(page.getByTestId('ga-consent-reject'));
    await page.getByTestId('ga-consent-reject').click();
    await hydrated(page.getByTestId('cookie-settings-button'));

    const footerPrivacy = page.locator('footer a[href="/polityka-prywatnosci"]');
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await footerPrivacy.scrollIntoViewIfNeeded();
    await expect(footerPrivacy).toHaveText('Polityka prywatności');
    await footerPrivacy.click();
    await expect(page).toHaveURL(/\/polityka-prywatnosci/, { timeout: 15000 });
    await hydrated(page.locator('main button[data-testid="cookie-settings-button"]'));

    await expect(page.getByRole('heading', { level: 1, name: 'Polityka prywatności' })).toBeVisible();
    for (let i = 1; i <= 9; i += 1) {
      await expect(page.getByRole('heading', { level: 2, name: new RegExp(`^${i}\\.`) })).toBeVisible();
    }
    const bodyText = await page.locator('main').innerText();
    expect(bodyText).toContain('Paweł Krajewski');
    expect(bodyText).toContain('kontakt@gmt400.pl');
    expect(bodyText).toContain('_ga_JCYS68EBHD');
    expect(bodyText).toContain('Vercel Web Analytics');
    expect(bodyText).toContain('2 miesiące');
    expect(bodyText).toContain('14 miesięcy');
    expect(bodyText).not.toContain('Google LLC');
    expect(bodyText).not.toContain('Google Ireland Limited');

    // Escape zamyka panel ustawień i zwraca fokus do przycisku otwierającego.
    const policyCookieBtn = page.locator('main button[data-testid="cookie-settings-button"]');
    await policyCookieBtn.click();
    await expect(page.getByTestId('ga-settings-panel')).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page.getByTestId('ga-settings-panel')).toBeHidden();
    await expect(policyCookieBtn).toBeFocused();

    guards.assertClean();
  });

  test('7(h) layout na telefonie 390px i desktopie nie zasłania nawigacji, ma równe przyciski i czyste zrzuty strony głównej', async ({
    browser,
    context,
    page,
  }, testInfo) => {
    const guards = await attachGuardsAndMocks(context, page);
    const isMobile = testInfo.project.name.includes('mobile');

    async function measureLayoutOnRoute(targetPage, routePath, doScroll) {
      const response = await targetPage.goto(routePath);
      expect(response?.status()).toBe(200);
      const banner = targetPage.getByTestId('ga-consent-banner');
      await expect(banner).toBeVisible();
      await hydrated(targetPage.getByTestId('ga-consent-accept'));

      if (isMobile && doScroll) {
        await targetPage.evaluate(() => window.scrollTo(0, 900));
        await targetPage.mouse.wheel(0, -120);
        await targetPage.waitForTimeout(250);
      }

      const layoutCheck = await targetPage.evaluate(() => {
        const vpW = window.innerWidth;
        const vpH = window.innerHeight;
        const overflowX = document.documentElement.scrollWidth > document.documentElement.clientWidth;

        function rectObj(el) {
          if (!el) return null;
          const style = window.getComputedStyle(el);
          if (style.display === 'none' || style.visibility === 'hidden' || Number(style.opacity) === 0) {
            return null;
          }
          const r = el.getBoundingClientRect();
          if (r.width === 0 || r.height === 0) return null;
          return { left: r.left, top: r.top, right: r.right, bottom: r.bottom, width: r.width, height: r.height };
        }

        return {
          vpW,
          vpH,
          overflowX,
          banner: rectObj(document.querySelector('[data-testid="ga-consent-banner"]')),
          rejectBtn: rectObj(document.querySelector('[data-testid="ga-consent-reject"]')),
          acceptBtn: rectObj(document.querySelector('[data-testid="ga-consent-accept"]')),
          header: rectObj(document.querySelector('header')),
          tabbar: rectObj(document.querySelector('[data-testid="mobile-tabbar"]')),
          toolsLauncher: rectObj(document.querySelector('a[aria-label="Narzędzia"][href="/narzedzia"]')),
          backToTop: rectObj(document.querySelector('[data-testid="back-to-top"]')),
        };
      });

      expect(layoutCheck.overflowX).toBe(false);
      expect(layoutCheck.banner).not.toBeNull();
      expect(layoutCheck.banner.left).toBeGreaterThanOrEqual(0);
      expect(layoutCheck.banner.right).toBeLessThanOrEqual(layoutCheck.vpW);
      expect(layoutCheck.banner.top).toBeGreaterThanOrEqual(0);
      expect(layoutCheck.banner.bottom).toBeLessThanOrEqual(layoutCheck.vpH);
      expect(boxesOverlap(layoutCheck.banner, layoutCheck.header)).toBe(false);

      // Przyciski Odrzucam i Akceptuję mają równą wielkość i cel dotyku >= 44 px (mobile i desktop).
      expect(layoutCheck.rejectBtn).not.toBeNull();
      expect(layoutCheck.acceptBtn).not.toBeNull();
      expect(layoutCheck.rejectBtn.height).toBeGreaterThanOrEqual(44);
      expect(layoutCheck.acceptBtn.height).toBeGreaterThanOrEqual(44);
      expect(Math.abs(layoutCheck.rejectBtn.height - layoutCheck.acceptBtn.height)).toBeLessThanOrEqual(1);
      expect(Math.abs(layoutCheck.rejectBtn.width - layoutCheck.acceptBtn.width)).toBeLessThanOrEqual(2);

      if (isMobile) {
        expect(layoutCheck.tabbar).not.toBeNull();
        expect(boxesOverlap(layoutCheck.banner, layoutCheck.tabbar)).toBe(false);
        if (layoutCheck.toolsLauncher) {
          expect(boxesOverlap(layoutCheck.banner, layoutCheck.toolsLauncher)).toBe(false);
        }
        if (doScroll) {
          expect(layoutCheck.toolsLauncher).not.toBeNull();
          expect(layoutCheck.backToTop).not.toBeNull();
          expect(boxesOverlap(layoutCheck.banner, layoutCheck.backToTop)).toBe(false);
        }
      } else {
        expect(layoutCheck.banner.bottom).toBeGreaterThanOrEqual(layoutCheck.vpH - 24);
      }

      return layoutCheck;
    }

    // 1. Pomiar na stronie głównej '/'
    const homeMetrics = await measureLayoutOnRoute(page, '/', false);
    const coveredOnHome = await page.evaluate(() => {
      const bannerEl = document.querySelector('[data-testid="ga-consent-banner"]');
      if (!bannerEl) return [];
      const b = bannerEl.getBoundingClientRect();
      const hits = [];
      const seen = new Set();
      const prevVis = bannerEl.style.visibility;
      bannerEl.style.visibility = 'hidden';
      try {
        for (const xFrac of [0.2, 0.5, 0.8]) {
          for (const yFrac of [0.2, 0.5, 0.8]) {
            const x = b.left + b.width * xFrac;
            const y = b.top + b.height * yFrac;
            for (const el of document.elementsFromPoint(x, y)) {
              const tag = el.tagName.toLowerCase();
              if (tag === 'html' || tag === 'body' || tag === 'main') continue;
              const label =
                el.getAttribute('aria-label') ||
                el.getAttribute('data-testid') ||
                (el.innerText || '').trim().replace(/\s+/g, ' ').slice(0, 60) ||
                `${tag}${el.className && typeof el.className === 'string' ? '.' + el.className.split(/\s+/).slice(0, 2).join('.') : ''}`;
              const key = `${tag}:${label}`;
              if (!seen.has(key)) {
                seen.add(key);
                hits.push(key);
              }
            }
          }
        }
      } finally {
        bannerEl.style.visibility = prevVis;
      }
      return hits.slice(0, 15);
    });
    console.log(
      `[BANNER_METRIC route=/ project=${testInfo.project.name}] banner=${JSON.stringify(homeMetrics.banner)} reject=${JSON.stringify(homeMetrics.rejectBtn)} accept=${JSON.stringify(homeMetrics.acceptBtn)} covered=${JSON.stringify(coveredOnHome)}`,
    );

    if (isMobile) {
      // Czysty zrzut zwykłego viewportu 390x844 (bez nakładek dev) zapisany do test-results/ga-banner-390.png
      const banner390Path = path.resolve(process.cwd(), 'test-results/ga-banner-390.png');
      fs.mkdirSync(path.dirname(banner390Path), { recursive: true });
      await page.addStyleTag({ content: 'nextjs-portal { display: none !important; }' });
      await page.screenshot({ path: banner390Path });
    }

    if (SCREENSHOT_DIR && isMobile) {
      // Czyste zrzuty strony głównej w żądanych skalach DSF 2 i DSF 3:
      const ctx2 = await browser.newContext({
        viewport: { width: 390, height: 844 },
        deviceScaleFactor: 2,
      });
      const p2 = await ctx2.newPage();
      await attachGuardsAndMocks(ctx2, p2);
      await p2.goto('/');
      await expect(p2.getByTestId('ga-consent-banner')).toBeVisible();
      await hydrated(p2.getByTestId('ga-consent-accept'));
      await p2.screenshot({ path: path.join(SCREENSHOT_DIR, 'ga-home-mobile-full.png') });

      // Zrzut ustawień cookies otwartych na stronie głównej:
      await p2.getByTestId('ga-consent-reject').click();
      await expect(p2.getByTestId('ga-consent-banner')).toBeHidden();
      const homeFooterBtn = p2.locator('footer button[data-testid="cookie-settings-button"]');
      await homeFooterBtn.scrollIntoViewIfNeeded();
      await homeFooterBtn.click();
      await expect(p2.getByTestId('ga-settings-panel')).toBeVisible();
      await p2.screenshot({ path: path.join(SCREENSHOT_DIR, 'ga-home-mobile-settings.png') });
      await ctx2.close();

      // DSF 3: dolne 340 px CSS
      const ctx3 = await browser.newContext({
        viewport: { width: 390, height: 844 },
        deviceScaleFactor: 3,
      });
      const p3 = await ctx3.newPage();
      await attachGuardsAndMocks(ctx3, p3);
      await p3.goto('/');
      await expect(p3.getByTestId('ga-consent-banner')).toBeVisible();
      await hydrated(p3.getByTestId('ga-consent-accept'));
      await p3.screenshot({
        path: path.join(SCREENSHOT_DIR, 'ga-home-mobile-bottom.png'),
        clip: { x: 0, y: 844 - 340, width: 390, height: 340 },
      });
      await ctx3.close();
    }

    if (SCREENSHOT_DIR && !isMobile) {
      await page.screenshot({
        path: path.join(SCREENSHOT_DIR, 'ga-home-desktop-bottom.png'),
        clip: { x: 0, y: 800 - 220, width: 1280, height: 220 },
      });
    }

    // 2. Pomiar na '/polityka-prywatnosci' (MobileTabBar + ToolsLauncher + BackToTop po przewinięciu)
    const policyMetrics = await measureLayoutOnRoute(page, '/polityka-prywatnosci', true);
    console.log(
      `[BANNER_METRIC route=/polityka-prywatnosci project=${testInfo.project.name}] banner=${JSON.stringify(policyMetrics.banner)}`,
    );

    if (SCREENSHOT_DIR) {
      const suffix = isMobile ? 'mobile-390' : 'desktop-1280';
      await page.screenshot({ path: path.join(SCREENSHOT_DIR, `ga-banner-${suffix}.png`) });
    }

    // Zamykamy baner odrzuceniem i otwieramy panel ustawień z przycisku w stopce, aby ocenić jego układ.
    await page.getByTestId('ga-consent-reject').click();
    await expect(page.getByTestId('ga-consent-banner')).toBeHidden();
    const footerBtn = page.locator('footer button[data-testid="cookie-settings-button"]');
    await footerBtn.scrollIntoViewIfNeeded();
    await footerBtn.click();

    const panel = page.getByTestId('ga-settings-panel');
    await expect(panel).toBeVisible();
    const panelOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
    );
    expect(panelOverflow).toBe(false);

    if (SCREENSHOT_DIR) {
      const suffix = isMobile ? 'mobile-390' : 'desktop-1280';
      await page.screenshot({ path: path.join(SCREENSHOT_DIR, `ga-settings-${suffix}.png`) });
    }

    guards.assertClean();
  });

  test('7(i) link cararam i inne linki VIN idą przez /przekieruj (302 bez open redirect), bez VIN w ruchu GA', async ({
    context,
    page,
  }, testInfo) => {
    const TEST_VIN = '1HGCM82633A004352';
    const guards = await attachGuardsAndMocks(context, page);
    const observedExternal = [];
    const networkOrder = [];
    const isMobile = testInfo.project.name.includes('mobile');

    await context.route(/^https:\/\/(cararam\.com|www\.google\.com)\//, async (route) => {
      await route.abort();
    });

    await context.route(/\/api\/vin-hits/, async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({ counts: {}, notes: {}, scope: null }),
      });
    });

    // Weryfikacja bezpośr. trasy /przekieruj: 302 z ignorowaniem wstrzykniętego hosta oraz 400 przy złych VIN.
    const goodRes = await page.request.get(
      `/przekieruj/cararam?vin=${TEST_VIN}&host=evil.com&url=https://evil.org`,
      { maxRedirects: 0 },
    );
    expect(goodRes.status()).toBe(302);
    expect(goodRes.headers().location).toBe(`https://cararam.com/en/vin/${TEST_VIN}`);
    expect(goodRes.headers()['referrer-policy']).toBe('no-referrer');
    expect(goodRes.headers()['cache-control']).toBe('no-store');
    expect(goodRes.headers()['x-robots-tag']).toBe('noindex');

    for (const badPath of [
      `/przekieruj/cararam?vin=1HGCM82633I004352`,
      `/przekieruj/cararam?vin=1HGCM82633O004352`,
      `/przekieruj/cararam?vin=1HGCM82633Q004352`,
      `/przekieruj/cararam?vin=BAD`,
      `/przekieruj/evil.com?vin=${TEST_VIN}`,
    ]) {
      const badRes = await page.request.get(badPath, { maxRedirects: 0 });
      expect(badRes.status()).toBe(400);
    }

    const robotsTxt = await (await page.request.get('/robots.txt')).text();
    expect(robotsTxt).toMatch(/Disallow: \/przekieruj\//);

    // Otwieramy /vin, akceptujemy GA (mock gtag/js) i dekodujemy fikcyjny VIN.
    await page.goto('/vin');
    await hydrated(page.getByTestId('ga-consent-accept'));
    await page.getByTestId('ga-consent-accept').click();
    await expect.poll(() => guards.gaRequests.length).toBe(1);

    const decoder = page.getByTestId('vin-decoder');
    await hydrated(decoder.getByRole('button', { name: 'DEKODUJ VIN' }));
    await decoder.getByRole('textbox', { name: 'Numer VIN do dekodowania' }).fill(TEST_VIN);
    await decoder.getByRole('button', { name: 'DEKODUJ VIN' }).click();

    const hist = decoder.getByTestId('vin-history');
    await expect(hist).toBeVisible();
    await hist.locator('summary').first().click();

    const cararamLink = hist.getByRole('link', { name: /cararam\.com/ });
    await expect(cararamLink).toBeVisible();
    await expect(cararamLink).toHaveAttribute('href', `/przekieruj/cararam?vin=${TEST_VIN}`);
    await expect(cararamLink).toHaveAttribute('target', '_blank');
    await expect(cararamLink).toHaveAttribute('rel', /noreferrer/);

    for (const target of ['google', 'google-images', 'bidfax', 'poctra', 'autoastat']) {
      await expect(hist.locator(`a[href="/przekieruj/${target}?vin=${TEST_VIN}"]`)).toHaveCount(1);
    }

    await cararamLink.evaluate((el) => el.scrollIntoView({ block: 'center', behavior: 'instant' }));

    if (isMobile) {
      await page.addStyleTag({ content: 'nextjs-portal { display: none !important; }' });
      const shotPath = path.resolve(process.cwd(), 'test-results/vin-cararam-redirect.png');
      fs.mkdirSync(path.dirname(shotPath), { recursive: true });
      await page.screenshot({ path: shotPath });
    }

    const onContextRequest = (req) => {
      const url = req.url();
      if (url.startsWith('https://cararam.com/') || url.startsWith('https://www.google.com/')) {
        observedExternal.push({
          url,
          redirectedFromUrl: req.redirectedFrom()?.url() || null,
        });
        networkOrder.push(`external:${url}`);
      }
    };
    const onContextResponse = (res) => {
      if (res.url().includes('/przekieruj/')) {
        networkOrder.push(`redirect:${res.status()}:${res.url()}`);
      }
    };
    context.on('request', onContextRequest);
    context.on('response', onContextResponse);

    // Kliknięcie linku otwiera nową kartę; przekierowanie 302 idzie do cararam.com po odpowiedzi serwera.
    const [popup] = await Promise.all([
      context.waitForEvent('page'),
      cararamLink.click(),
    ]);
    await expect.poll(() => observedExternal.length, { timeout: 10000 }).toBeGreaterThanOrEqual(1);
    context.off('request', onContextRequest);
    context.off('response', onContextResponse);

    expect(observedExternal[0].url).toBe(`https://cararam.com/en/vin/${TEST_VIN}`);
    expect(observedExternal[0].redirectedFromUrl).toMatch(
      new RegExp(`\\/przekieruj\\/cararam\\?vin=${TEST_VIN}$`),
    );
    expect(networkOrder[0]).toMatch(new RegExp(`^redirect:302:.*\\/przekieruj\\/cararam\\?vin=${TEST_VIN}$`));
    expect(networkOrder[1]).toBe(`external:https://cararam.com/en/vin/${TEST_VIN}`);
    await popup.close();

    // Żadne żądanie do GA ani wpis w dataLayer nie zawiera fikcyjnego VIN.
    expect(guards.gaRequests.some((u) => u.includes(TEST_VIN))).toBe(false);
    const dlText = await page.evaluate(() =>
      JSON.stringify((window.dataLayer || []).map((entry) => Array.from(entry))),
    );
    expect(dlText).not.toContain(TEST_VIN);
  });
});

test.describe('4(c) Rzeczywisty tag gtag.js i przechwytywanie /g/collect', () => {
  test.skip(process.env.GA_REAL_GTAG !== '1', 'Uruchamiane jawnie z GA_REAL_GTAG=1 (wymaga sieci dla gtag/js)');

  test('ładuje prawdziwy gtag.js, blokuje /g/collect i weryfikuje brak PII w parametrach', async ({
    context,
    page,
  }) => {
    const collectRequests = [];
    let gtagScriptFailed = null;
    let gtagStatus = null;

    await context.route(
      /^https:\/\/(www\.)?(google-analytics\.com|analytics\.google\.com|stats\.g\.doubleclick\.net)\//,
      async (route) => {
        const req = route.request();
        collectRequests.push({
          url: req.url(),
          method: req.method(),
          postData: req.postData() || '',
        });
        await route.fulfill({ status: 204, body: '' });
      },
    );

    await context.route(/\/_vercel\/(insights|speed-insights)\//, async (route) => {
      await route.fulfill({ status: 200, contentType: 'application/javascript', body: '' });
    });

    page.on('response', (res) => {
      if (res.url().includes('googletagmanager.com/gtag/js')) {
        gtagStatus = res.status();
      }
    });
    page.on('requestfailed', (req) => {
      if (req.url().includes('googletagmanager.com/gtag/js')) {
        gtagScriptFailed = req.failure()?.errorText || 'requestfailed';
      }
    });

    // Odmowa: zero żądań zbierających
    await page.goto('/');
    await hydrated(page.getByTestId('ga-consent-reject'));
    await page.getByTestId('ga-consent-reject').click();
    expect(collectRequests).toEqual([]);

    // Otwórz ustawienia w stopce i zaakceptuj
    const settingsBtn = page.locator('footer [data-testid="cookie-settings-button"]');
    await settingsBtn.scrollIntoViewIfNeeded();
    await settingsBtn.click();
    await page.getByTestId('ga-settings-accept').click();
    await page.waitForTimeout(2000);
    if (gtagScriptFailed || gtagStatus !== 200) {
      throw new Error(
        `NIEZWERYFIKOWANY: sieć nie pozwala pobrać gtag/js (status=${String(gtagStatus)}, error=${String(gtagScriptFailed)})`,
      );
    }

    // Nawigacja SPA formularzem VIN na stronie głównej z syntetycznym VIN:
    const vinInput = page.locator('#home-vin-input');
    await vinInput.scrollIntoViewIfNeeded();
    await vinInput.fill('TEST00000000000X');
    await page.getByTestId('home-vin-cta').click();
    await expect(page).toHaveURL(/\/vin\?vin=TEST00000000000X/, { timeout: 15000 });
    await page.waitForTimeout(1500);

    // Nawigacja z e-mailem w parametrze:
    await page.goto('/kontakt?email=user@example.test');
    await page.waitForTimeout(1500);

    // Nawigacja na /szukaj?q=olej do skrzyni:
    await page.goto('/szukaj?q=olej%20do%20skrzyni');
    await page.waitForTimeout(1500);

    expect(collectRequests.length).toBeGreaterThan(0);
    const observedEvents = [];
    for (const r of collectRequests) {
      const combined = `${r.url}\n${r.postData}`;
      const params = new URL(r.url).searchParams;
      if (params.get('en')) observedEvents.push(params.get('en'));
      expect(combined).not.toContain('TEST00000000000X');
      expect(combined).not.toContain('user@example.test');
    }
    const serialized = collectRequests.map((r) => `${r.url}\n${r.postData}`).join('\n');
    expect(serialized).toContain('olej');
    console.log(
      `[REAL_GTAG_CAPTURE] requests=${collectRequests.length} events=${JSON.stringify(observedEvents)}`,
    );
  });
});

test.describe('Wyłączenie analityki przez konfigurację', () => {
  test.skip(!DISABLE_MODE, 'Uruchamiane dla builda z NEXT_PUBLIC_DISABLE_ANALYTICS=1 lub bez GA_TEST_MODE');

  test('przy wyłączonej analityce brak banera, brak GA i brak przycisku ustawień w stopce', async ({
    context,
    page,
  }) => {
    const guards = await attachGuardsAndMocks(context, page);
    await page.goto('/');
    await hydrated(page.locator('header'));

    await expect(page.getByTestId('ga-consent-banner')).toHaveCount(0);
    await expect(page.locator('#ga4-gtag-script')).toHaveCount(0);
    await expect(page.locator('footer [data-testid="cookie-settings-button"]')).toHaveCount(0);
    expect(guards.gaRequests).toEqual([]);

    if (process.env.GA_EXPECT_NO_VERCEL === '1') {
      expect(guards.vercelRequests).toEqual([]);
      await expect(page.locator('script[src*="/_vercel/"]')).toHaveCount(0);
    }

    guards.assertClean();
  });
});
