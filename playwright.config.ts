import { defineConfig, devices } from '@playwright/test'

const headed = process.env.HEADED === '1'

export default defineConfig({
  testDir: './e2e',
  fullyParallel: true,
  workers: headed ? 1 : undefined,
  webServer: {
    command: 'pnpm dev',
    url: 'http://localhost:5173',
    reuseExistingServer: !process.env.CI,
  },
  use: {
    baseURL: 'http://localhost:5173',
    headless: !headed,
    launchOptions: {
      slowMo: headed ? Number(process.env.SLOWMO ?? 800) : 0,
    },
  },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
})
