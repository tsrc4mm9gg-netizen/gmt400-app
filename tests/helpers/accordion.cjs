const { expect } = require('@playwright/test');
const { hydrated } = require('./hydration.cjs');

/**
 * Rozwija zwinięty akordeon na stronie głównej (jak w home-v2.spec.cjs) i weryfikuje stan ARIA.
 */
async function openAccordion(page, name) {
  const trigger = page.getByRole('button', { name, exact: true });
  await expect(trigger).toHaveCount(1);
  const panelId = await trigger.getAttribute('aria-controls');
  expect(panelId).toBeTruthy();
  const panel = page.locator(`[id=${JSON.stringify(panelId)}]`);
  await expect(panel).toHaveAttribute('aria-labelledby', await trigger.getAttribute('id'));
  await hydrated(trigger);
  if ((await trigger.getAttribute('aria-expanded')) !== 'true') await trigger.click();
  await expect(trigger).toHaveAttribute('aria-expanded', 'true');
  await expect(panel).toBeVisible();
  return { trigger, panel };
}

module.exports = { openAccordion };
