import { defineConfig, devices } from '@playwright/test';

const port = 4173;
const base = process.env.EXPO_BASE_URL ?? '';

/**
 * The layout check: opens the exported site (run `yarn export:web` first)
 * in a real browser at phone sizes, in light and dark.
 */
export default defineConfig({
  testDir: './e2e',
  reporter: process.env.CI ? 'github' : 'list',
  use: {
    baseURL: `http://localhost:${port}${base}/`,
    trace: 'off',
    // A machine with its own Chromium (not Playwright's download) names it here.
    launchOptions: { executablePath: process.env.PLAYWRIGHT_CHROMIUM_PATH || undefined },
  },
  webServer: {
    command: `node scripts/serve.mjs ${port}`,
    url: `http://localhost:${port}${base}/`,
    reuseExistingServer: !process.env.CI,
  },
  projects: [
    { name: 'small phone', use: { ...devices['iPhone SE'], browserName: 'chromium' } },
    { name: 'phone', use: { ...devices['iPhone 15'], browserName: 'chromium' } },
    { name: 'phone dark', use: { ...devices['Pixel 7'], colorScheme: 'dark' } },
    { name: 'tablet', use: { ...devices['iPad Mini'], browserName: 'chromium' } },
  ],
});
