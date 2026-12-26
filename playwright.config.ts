import { defineConfig } from "@playwright/test";
const live = process.env.SITE_URL;
export default defineConfig({
  testDir: "tests/e2e",
  workers: 2,
  timeout: 60000,
  reporter: "line",
  use: { baseURL: live || "http://127.0.0.1:4173" },
  webServer: live
    ? undefined
    : { command: "npm run preview", url: "http://127.0.0.1:4173" },
  projects: [
    { name: "chromium", use: { browserName: "chromium" } },
    { name: "firefox", use: { browserName: "firefox" } },
    { name: "webkit", use: { browserName: "webkit" } },
  ],
});
