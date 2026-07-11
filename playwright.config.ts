import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',

  fullyParallel: true,

  retries: process.env.CI ? 1 : 0,

  timeout: 20_000,

  expect: {
    timeout: 5_000
  },

  reporter: [
    ['html', { outputFolder: 'html-report', open: 'never' }]
  ],

  use: {
    baseURL: 'https://www.saucedemo.com',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure'
  },

  projects: [
    {
      name: 'setup-storage',
      testMatch: /generate-storage\.spec\.ts/,
      use: {
        ...devices['Desktop Chrome'],
        storageState: undefined
      }
    },

    {
      name: 'chromium',
      use: {
        ...devices['Desktop Chrome'],
        storageState: 'storage/standard_user.json'
      }
    },

    {
      name: 'firefox',
      use: {
        ...devices['Desktop Firefox'],
        storageState: 'storage/standard_user.json'
      }
    }
  ],

  outputDir: 'test-results/'
});