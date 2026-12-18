import { defineConfig, devices } from "@playwright/test";

/**
 * The birthday games smoke (#193, spec #192 "Testing Decisions", seam 2).
 *
 * It drives a *preview build*, not the dev server, on a dedicated port so a
 * `npm run dev` or `npm run preview` already open on 4321/4322 cannot be
 * mistaken for the site under test. The site is served under its GitHub Pages
 * base, /20261209/, exactly as it is live.
 *
 * The viewport is the screen the hub is laid out for, 1920×1080, so "fits with
 * no scroll" is asserted at the size it was promised for. Each test is a page
 * load and a few clicks, so one minute per test is plenty.
 */
const PORT = Number(process.env.PW_PORT ?? 4332);

export default defineConfig({
  testDir: "./tests",
  fullyParallel: false,
  workers: 1,
  retries: 0,
  reporter: [["list"]],
  timeout: 60_000,
  use: {
    baseURL: `http://127.0.0.1:${PORT}`,
    deviceScaleFactor: 1,
    trace: "off",
    video: "off",
  },
  projects: [
    {
      name: "chromium",
      use: { ...devices["Desktop Chrome"], viewport: { width: 1920, height: 1080 } },
    },
  ],
  webServer: {
    command: `npm run build && npm run preview -- --port ${PORT} --host 127.0.0.1`,
    url: `http://127.0.0.1:${PORT}/20261209/`,
    reuseExistingServer: false,
    timeout: 180_000,
    stdout: "ignore",
    stderr: "pipe",
  },
});
