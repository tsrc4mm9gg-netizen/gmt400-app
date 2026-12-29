// Etap 18: pozostałe 8 schematów poglądowych jako rysunki CAD
// (chłodzenie, 4L60-E, zawieszenie, hamulce ABS, paliwo, uszczelki
// kolektora, masy 1996, płyny 1995/1999) + poprawka zapłonu z PR17.
// Dane 1:1 ze starych SVG; rezerwa pompy z czujnika oleju tylko 1996.
const { test, expect } = require('@playwright/test');
const BASE = process.env.UX_BASE || 'http://127.0.0.1:3100';
const noHScroll = page => page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);

test('pr18: rysunki CAD mechaniczne, dane bez zmian, bez overflow', async ({ page }) => {
  const errors = [];
  page.on('console', m => { if (m.type() === 'error' && !/Failed to load resource|_vercel\/insights\/script\.js|Refused to execute as script because "X-Content-Type-Options: nosniff"/.test(m.text())) errors.push(m.text()); });
  page.on('pageerror', e => errors.push(String(e)));
  const resp = await page.goto(BASE + '/schematy');
  expect(resp.status()).toBe(200);
  await expect(page.getByText('Spis schematów (21)')).toBeVisible();

  const ids = ['cad-cooling', 'cad-4l60e-atf', 'cad-suspension', 'cad-brakes-abs',
    'cad-fuel', 'cad-intake-gaskets', 'cad-grounds-1996', 'cad-fluids'];
  for (const id of ids) {
    const fig = page.getByTestId(id);
    await fig.scrollIntoViewIfNeeded();
    await expect(fig.locator('svg')).toBeVisible();
  }
  // po etapie 18 żaden schemat nie idzie już przez stary SchematicViewer
  await expect(page.locator('figure[data-testid^="cad-"]')).toHaveCount(16);

  // Chłodzenie: korek 103 kPa, DEX-COOL, pojemności
  const cooling = page.getByTestId('cad-cooling');
  await expect(cooling.getByText('KOREK 103 kPa')).toBeVisible();
  await expect(cooling.getByText(/16,5 l \(19 l z tylną nagrzewnicą\)/)).toBeVisible();
  // 4L60-E: 6 kroków, interwał OM99
  const atf = page.getByTestId('cad-4l60e-atf');
  await expect(atf.getByText('INTERWAŁ OM99: 80 000 / 160 000 km')).toBeVisible();
  await expect(atf.getByText(/zostaw 2–3 luźno z jednej strony/)).toBeVisible();
  // Zawieszenie: C sprężyna, K drążek + NP231 brak
  const susp = page.getByTestId('cad-suspension');
  await expect(susp.getByText('NP231').first()).toBeVisible();
  await expect(susp.getByText(/nie występuje w GMT400/)).toBeVisible();
  // Hamulce: 3 kanały, zawór 3100 kPa, DOT-3
  const brakes = page.getByTestId('cad-brakes-abs');
  await expect(brakes.getByText('3 KANAŁY: LP · PP · TYŁ')).toBeVisible();
  await expect(brakes.getByText(/3100 kPa \(450 psi\)/)).toBeVisible();
  // Paliwo: ciśnienia i rezerwa tylko 1996
  const fuel = page.getByTestId('cad-fuel');
  await expect(fuel.getByText('415–455 kPa (60–66 psi) przy zapłonie ON, silnik stoi')).toBeVisible();
  await expect(fuel.getByText(/tylko 1996: czujnik ciśnienia oleju/)).toBeVisible();
  // Uszczelki: etapy 3/12/15 N·m, środki GM
  const intake = page.getByTestId('cad-intake-gaskets');
  await expect(intake.getByText('15 N·m').first()).toBeVisible();
  await expect(intake.getByText(/GM 12346141/)).toBeVisible();
  // Masy: G101/G112/G106, zakaz podkładek zębatych
  const grounds = page.getByTestId('cad-grounds-1996');
  await expect(grounds.getByText('G112').first()).toBeVisible();
  await expect(grounds.getByText(/nie stosuj podkładek zębatych/)).toBeVisible();
  // Płyny: 6038-M vs DEX-COOL, reduktor auto 12378396
  const fluids = page.getByTestId('cad-fluids');
  await expect(fluids.getByText('6038-M').first()).toBeVisible();
  await expect(fluids.getByText(/automatyczny GM 12378396/)).toBeVisible();
  // Poprawka zapłonu (PR17): test 2000 obr/min i kod 42 z kątem bazowym
  const ign = page.getByTestId('cad-ignition');
  await expect(ign.getByText(/przy 2000 obr\/min rozłączenie/)).toBeVisible();
  await expect(ign.getByText(/kod 42 i zapłon na kącie bazowym/)).toBeVisible();
  await expect(ign.getByText('KOPUŁKA (TYŁ DOLINY)')).toBeVisible();

  expect(await noHScroll(page)).toBeLessThanOrEqual(1);
  expect(errors).toEqual([]);
});
