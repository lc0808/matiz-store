import { defineConfig, devices } from '@playwright/test';

const BASE_URL = 'http://localhost:3200';

export default defineConfig({
  testDir: './e2e',
  use: { baseURL: BASE_URL },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Chrome'] } },
    { name: 'mobile', use: { ...devices['Pixel 7'] } },
  ],
  webServer: {
    command: 'npm run build && npm run start',
    url: BASE_URL,
    reuseExistingServer: !process.env.CI,
    timeout: 180_000,
  },
});
