import { defineConfig, devices } from '@playwright/test'

export default defineConfig({
  testDir: './tests',
  fullyParallel: false,
  workers: 1,
  timeout: 60000,
  reporter: [['list']],
  use: { baseURL: 'http://localhost:3100' },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
  webServer: {
    command: 'node --env-file=.env .output/server/index.mjs',
    url: 'http://localhost:3100/',
    env: { PORT: '3100', NITRO_PORT: '3100' },
    reuseExistingServer: false,
    timeout: 30000,
  },
})
