import { defineConfig, devices } from '@playwright/test';

// Smoke: the production build opens without runtime errors on desktop and phone.
export default defineConfig({
  testDir: './e2e',
  webServer: {
    command: 'pnpm build && pnpm start --port 4176',
    url: 'http://localhost:4176',
    // Always rebuild: a server left on the port would serve a stale build and hide failures.
    reuseExistingServer: false,
    timeout: 180_000,
  },
  use: { baseURL: 'http://localhost:4176' },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Chrome'] } },
    { name: 'phone', use: { ...devices['Pixel 7'] } },
  ],
});
