import { defineConfig } from '@playwright/test';
const baseURL = 'http://127.0.0.1:4200';
export default defineConfig({
  testDir: './tests/acceptance',
  forbidOnly: !!process.env.CI,
  use: {
    baseURL,
    launchOptions: {
      executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH,
    },
  },
  projects: [
    { name: 'desktop', use: { viewport: { width: 1280, height: 800 } } },
    { name: 'mobile', use: { viewport: { width: 375, height: 812 } } },
  ],
  webServer: { command: 'npm start', url: baseURL, reuseExistingServer: false },
});
