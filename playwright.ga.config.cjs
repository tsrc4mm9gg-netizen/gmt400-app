/* eslint-disable @typescript-eslint/no-require-imports */
const { defineConfig, devices } = require('@playwright/test');

const baseURL = process.env.GA_BASE_URL || 'http://127.0.0.1:3102';
const chromiumPath =
  process.env.PW_CHROMIUM_PATH ||
  '/home/codespace/.cache/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-linux64/chrome-headless-shell';

const launchOptions = {
  ...(chromiumPath ? { executablePath: chromiumPath } : {}),
  args: ['--disable-dev-shm-usage', '--no-sandbox', '--disable-gpu'],
};

module.exports = defineConfig({
  testDir: './tests',
  testMatch: ['ga-consent.spec.cjs'],
  timeout: 30000,
  workers: 1,
  retries: 0,
  use: { baseURL },
  projects: [
    {
      name: 'chromium-mobile',
      use: {
        ...devices['Pixel 5'],
        viewport: { width: 390, height: 844 },
        launchOptions,
      },
    },
    {
      name: 'chromium-desktop',
      use: {
        viewport: { width: 1280, height: 800 },
        launchOptions,
      },
    },
  ],
});
