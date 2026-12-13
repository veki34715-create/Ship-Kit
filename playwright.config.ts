import { defineConfig, devices } from "@playwright/test";

if (!process.env.BOARD_TEST_DB_PATH) {
  throw new Error("Run the browser tests with npm run test:browser.");
}

const url = "http://127.0.0.1:3100";

export default defineConfig({
  testDir: "./tests",
  testMatch: "**/*.spec.ts",
  workers: 1,
  forbidOnly: Boolean(process.env.CI),
  use: {
    ...devices["Desktop Chrome"],
    baseURL: url,
    trace: "retain-on-failure",
  },
  webServer: {
    command: "npm run start -- --port 3100",
    url,
    reuseExistingServer: false,
    timeout: 60_000,
  },
});
