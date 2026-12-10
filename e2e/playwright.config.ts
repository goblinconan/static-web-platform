import { defineConfig, devices } from '@playwright/test';

const reuseExistingServer = process.env.CI !== 'true';

export default defineConfig({
  testDir: './tests',
  outputDir: '../test-results',
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 2 : 0,
  reporter: [['list']],
  use: {
    ...devices['Desktop Chrome'],
    trace: 'retain-on-failure',
  },
  webServer: [
    {
      command: 'npm run preview -w @static-web/vue-dashboard',
      url: 'http://localhost:4327/login',
      reuseExistingServer,
      timeout: 60_000,
    },
    {
      command: 'npm run preview -w @static-web/documentation',
      url: 'http://localhost:4328/',
      reuseExistingServer,
      timeout: 60_000,
    },
    {
      command: 'npm run preview -w @static-web/react-dashboard',
      url: 'http://localhost:4324/dashboard',
      reuseExistingServer,
      timeout: 60_000,
    },
  ],
  projects: [
    {
      name: 'vue-dashboard',
      testMatch: /vue-dashboard\.spec\.ts/,
      use: { baseURL: 'http://localhost:4327' },
    },
    {
      name: 'documentation',
      testMatch: /documentation\.spec\.ts/,
      use: { baseURL: 'http://localhost:4328' },
    },
    {
      name: 'react-dashboard',
      testMatch: /react-dashboard\.spec\.ts/,
      use: { baseURL: 'http://localhost:4324' },
    },
  ],
});
