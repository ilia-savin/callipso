import { defineConfig, devices } from '@playwright/test'

export default defineConfig({
  testDir: './e2e',
  use: { baseURL: 'http://localhost:5173', locale: 'ru-RU' },
  projects: [
    // Основной сценарий — телефон: клиенты открывают сайт со смартфона.
    { name: 'iphone', use: { ...devices['iPhone 13'] } },
    { name: 'desktop', use: { ...devices['Desktop Chrome'] } },
  ],
  webServer: [
    {
      command: './mvnw -q spring-boot:run',
      cwd: '../backend',
      url: 'http://localhost:8080/api/tours',
      timeout: 120_000,
      reuseExistingServer: true,
    },
    {
      command: 'npm run dev',
      url: 'http://localhost:5173',
      reuseExistingServer: true,
    },
  ],
})
