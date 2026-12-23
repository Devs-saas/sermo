import { defineConfig, devices } from "@playwright/test"

const url = "http://localhost:4173"

export default defineConfig({
  testDir: "e2e",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? [["github"], ["list"], ["html", { open: "never" }]] : "list",
  use: {
    baseURL: url,
    locale: "pt-BR",
    timezoneId: "America/Sao_Paulo",
    actionTimeout: 5_000,
    trace: "on-first-retry",
  },
  projects: [
    { name: "computador", use: { ...devices["Desktop Chrome"] } },
    { name: "celular", use: { ...devices["Pixel 7"] } },
  ],
  // Testa o mesmo build que vai para produção, não o servidor de desenvolvimento.
  webServer: {
    command: "bun run build && bun run preview --port 4173 --strictPort",
    url,
  },
})
