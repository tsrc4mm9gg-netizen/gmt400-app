const { test, expect } = require('@playwright/test');
const BASE = process.env.UX_BASE || 'http://127.0.0.1:3100';

for (const [path, heading] of [
  ['/poradniki/skrzynia-4l80e', /Skrzynia 4L80-E/],
  ['/poradniki/generacje-elektryki', /Generacje elektryki GMT400/],
  ['/poradniki/naped-4x4', /Napęd 4x4 NVG 246/],
]) {
  test(`PR13 ${path}: 200, nagłówek, overflow 0`, async ({ page }) => {
    const res = await page.goto(BASE + path);
    expect(res.status()).toBe(200);
    await expect(page.getByRole('heading', { level: 1, name: heading })).toBeVisible();
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    expect(overflow).toBeLessThanOrEqual(1);
  });
}

test('PR13 generacje: tabela 3 okresów i NP246 uzupełnienie', async ({ page }) => {
  await page.goto(BASE + '/poradniki/generacje-elektryki');
  await expect(page.getByTestId('generacje-tabela')).toContainText('1995 przejściowy');
  await expect(page.getByTestId('generacje-tabela')).toContainText('pinie 9');
  await page.goto(BASE + '/poradniki/naped-4x4');
  await expect(page.getByTestId('np246-uzupelnienie')).toContainText('12378396');
});
