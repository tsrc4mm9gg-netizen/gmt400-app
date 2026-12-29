// Etap 17: 8 schematów elektrycznych jako rysunki CAD (CadDiagramFrame),
// dane 1:1 ze starych SVG — piny, gniazda, kolejność zapłonu bez zmian.
const { test, expect } = require('@playwright/test');
const BASE = process.env.UX_BASE || 'http://127.0.0.1:3100';
const noHScroll = page => page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);

test('pr17: rysunki CAD elektryczne, dane bez zmian, bez overflow', async ({ page }) => {
  const errors = [];
  // Jak ux-key-paths: „Failed to load resource” to m.in. /_vercel/insights/script.js
  // (404 poza Vercel, także w CI) — nie błąd strony.
  page.on('console', m => { if (m.type() === 'error' && !/Failed to load resource|_vercel\/insights\/script\.js|Refused to execute as script because "X-Content-Type-Options: nosniff"/.test(m.text())) errors.push(m.text()); });
  page.on('pageerror', e => errors.push(String(e)));
  const resp = await page.goto(BASE + '/schematy');
  expect(resp.status()).toBe(200);
  await expect(page.getByText('Spis schematów (21)')).toBeVisible();

  const ids = ['cad-aldl', 'cad-obd2', 'cad-fuse-locations', 'cad-fuse-cabin-1995-1999',
    'cad-fuse-cabin-1994', 'cad-fuse-underhood', 'cad-ignition', 'cad-charging'];
  for (const id of ids) {
    const fig = page.getByTestId(id);
    await fig.scrollIntoViewIfNeeded();
    await expect(fig.locator('svg')).toBeVisible();
  }

  // ALDL: rząd górny F–A, dolny G–M; A masa, B diagnostyka
  const aldl = page.getByTestId('cad-aldl');
  await expect(aldl.getByText('RZĄD GÓRNY F–A · RZĄD DOLNY G–M (BEZ I)')).toBeVisible();
  await expect(aldl.getByText('wejście diagnostyczne ECM')).toBeVisible();
  // OBD-II: piny 2/4/5/16
  const obd = page.getByTestId('cad-obd2');
  await expect(obd.getByText('J1850 VPW (GM Class 2) — dane OBD-II')).toBeVisible();
  await expect(obd.getByText('+12 V akumulator (stałe)')).toBeVisible();
  // Bezpieczniki: gniazda 1–24 + A/B, 1994 amperaż, pod maską MAXI/przekaźniki
  await expect(page.getByTestId('cad-fuse-cabin-1995-1999').getByText('STOP/HAZ').first()).toBeVisible();
  await expect(page.getByTestId('cad-fuse-cabin-1994').getByText('R1·K1')).toBeVisible();
  await expect(page.getByTestId('cad-fuse-underhood').getByText('HEATED SEATS').first()).toBeVisible();
  await expect(page.getByTestId('cad-fuse-underhood').getByText(/46 bezpieczników \+ 12 przekaźników/)).toBeVisible();
  // Zapłon: A–D, Set Timing, kolejność V8/V6, bez mapy wieżyczek
  const ign = page.getByTestId('cad-ignition');
  await expect(ign.getByText(/KOLEJNOŚĆ V8: 1-8-4-3-6-5-7-2/)).toBeVisible();
  await expect(ign.getByText('REF LOW — masa odniesienia')).toBeVisible();
  await expect(ign.getByText(/Mapy wieżyczek kopułki manuale nie podają/)).toBeVisible();
  // Ładowanie: BAT/L/P/I/S, GAUGES nr 4
  const chg = page.getByTestId('cad-charging');
  await expect(chg.getByText('GAUGES nr 4', { exact: true })).toBeVisible();
  await expect(chg.getByText(/przez lampkę albo rezystor/)).toBeVisible();

  expect(await noHScroll(page)).toBeLessThanOrEqual(1);
  expect(errors).toEqual([]);
});
