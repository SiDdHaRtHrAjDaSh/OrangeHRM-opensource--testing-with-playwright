import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  projects: [
    {
      name: 'setup',
      testMatch: /.*\.setup\.ts/,
    },
    {
      name: 'chromium-auth',
      use: {
        ...devices['Desktop Chrome'],
        storageState: 'playwright/.auth/user.json',
      },
      dependencies: ['setup'],
      testMatch: /.*\.spec\.ts$/,
      testIgnore: /.*login.*\.spec\.ts$/
    },
    {
      name: 'chromium-guest',
      use: {
        ...devices['Desktop Chrome'],
        storageState: undefined,
      },
      testMatch: /.*login.*\.spec\.ts/,
    },
  ],
});