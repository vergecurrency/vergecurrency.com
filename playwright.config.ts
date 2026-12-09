import { defineConfig } from "@playwright/test";
import fs from "node:fs";
const preview = fs.existsSync(".preview/server.json") ? JSON.parse(fs.readFileSync(".preview/server.json", "utf8")).url : "http://127.0.0.1:3000";
export default defineConfig({
  webServer: process.env.TEST_STATIC ? { command: "node scripts/serve.mjs", url: "http://127.0.0.1:3001", reuseExistingServer: false, env: { PORT: "3001" } } : undefined,
  testDir: "./tests/browser",
  timeout: 45_000,
  expect: { timeout: 15_000 },
  fullyParallel: false,
  workers: 1,
  reporter: [["list"], ["html", { open: "never" }]],
  use: { baseURL: process.env.TEST_STATIC ? "http://127.0.0.1:3001" : process.env.PREVIEW_URL || preview, trace: "retain-on-failure", screenshot: "only-on-failure", launchOptions: { executablePath: process.env.CHROME_PATH || (process.platform === "win32" ? "C:/Program Files/Google/Chrome/Application/chrome.exe" : undefined) } },
  projects: [
    { name: "desktop", use: { browserName: "chromium", viewport: { width: 1440, height: 1000 } } },
    { name: "mobile", use: { browserName: "chromium", viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true } },
  ],
});
