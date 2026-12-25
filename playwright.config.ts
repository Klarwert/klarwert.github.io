import { defineConfig } from "@playwright/test";

const port = 4410;
export default defineConfig({
  testDir: "tests",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  reporter: process.env.CI ? [["github"], ["list"]] : "line",
  // Die Module der App nutzen den Alias „@“, den unsere tsconfig auflöst.
  tsconfig: "./tsconfig.json",
  use: { baseURL: `http://localhost:${port}`, locale: "de-DE" },
  // Geprüft wird die gebaute Seite, also vorher `npm run build`.
  webServer: { command: `npx astro preview --ignore-lock --port ${port}`, url: `http://localhost:${port}`, reuseExistingServer: !process.env.CI },
});
