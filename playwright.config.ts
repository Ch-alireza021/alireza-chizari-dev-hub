import { defineConfig } from "@playwright/test";

const port = 3140;
const origin = `http://localhost:${port}`;

export default defineConfig({
  testDir: "./tests",
  testMatch: "**/*.spec.ts",
  use: {
    baseURL: origin,
    channel: process.env.PLAYWRIGHT_CHANNEL || undefined,
  },
  webServer: {
    command: `node node_modules/next/dist/bin/next start -p ${port}`,
    url: origin,
    reuseExistingServer: !process.env.CI,
  },
});
