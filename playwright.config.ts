import { defineConfig, devices } from '@playwright/test';
import { ConfigReader } from './src/utils/ConfigReader';

const config = ConfigReader.getEnvironment();

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: config.retries,
  workers: config.workers,
  timeout: config.globalTimeoutMs,
  expect: {
    timeout: config.assertionTimeoutMs,
  },
  outputDir: 'test-results',
  reporter: [
    ['html', { outputFolder: 'playwright-report', open: 'never' }],
    ['list'],
  ],
  use: {
    baseURL: config.baseUrl,
    headless: config.headless,
    viewport: { width: 1280, height: 720 },
    actionTimeout: config.actionTimeoutMs,
    screenshot: 'only-on-failure',
    trace: 'on-first-retry',
    video: 'retain-on-failure',
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
    // {
    //   name: 'firefox',
    //   use: { ...devices['Desktop Firefox'] },
    // },
    // {
    //   name: 'webkit',
    //   use: { ...devices['Desktop Safari'] },
    // },
  ],
});
