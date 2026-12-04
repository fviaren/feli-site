import { defineConfig, devices } from "@playwright/test";

// Not 3000, so the tests can run while `next dev` is open
const PORT = 3100;
const isCI = Boolean(process.env.CI);

export default defineConfig({
  testDir: "e2e",
  forbidOnly: isCI,
  // No retries: a retry turns a flaky test green, and flaky tests should
  // fail loudly so they get fixed
  retries: 0,
  reporter: isCI ? "github" : "list",
  use: {
    baseURL: `http://localhost:${PORT}`,
    trace: "retain-on-failure",
  },
  // All three engines, because behaviour differs between them: Chrome
  // centres a focused element when it scrolls it into view, while Firefox
  // and Safari only scroll it to the edge, where the sticky header covers it
  projects: [
    { name: "chromium", use: { ...devices["Desktop Chrome"] } },
    { name: "firefox", use: { ...devices["Desktop Firefox"] } },
    { name: "webkit", use: { ...devices["Desktop Safari"] } },
  ],
  webServer: {
    // The production build, as visitors get it
    command: `npm run build && npm run start -- --port ${PORT}`,
    url: `http://localhost:${PORT}`,
    // Always build and start fresh. Reusing a server left on the port (an
    // interrupted run on Windows can leave one behind) tested an old build,
    // or one whose files a later build had replaced. A busy port now fails
    // the run with a clear error instead
    reuseExistingServer: false,
    timeout: 180_000,
  },
});
