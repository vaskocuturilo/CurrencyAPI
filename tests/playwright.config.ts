import {defineConfig, devices} from '@playwright/test';

// @ts-ignore
import path from 'node:path';

const BASE_URL = process.env.BASE_URL ?? 'http://localhost:8080';
const API_BASE_URL = process.env.API_BASE_URL ?? 'http://localhost/api/v1';
const SKIP_WEBSERVER = process.env.SKIP_WEBSERVER === 'true';

export default defineConfig({
    testDir: './tests',
    fullyParallel: true,
    forbidOnly: !!process.env.CI,
    retries: process.env.CI ? 2 : 0,
    workers: process.env.CI ? 1 : undefined,
    globalTimeout: 60 * 60 * 1000,
    reporter: process.env.CI
        ? [['list'], ['github'], ['html', {open: 'never'}]]
        : [['list'], ['html']],

    use: {
        baseURL: BASE_URL,

        trace: 'on-first-retry',
    },
    projects: [
        {
            name: 'api',
            testMatch: /Currencies\.spec\.ts/,
            use: {baseURL: API_BASE_URL},
        },
        {
            name: 'chromium',
            testIgnore: /Currencies\.spec\.ts/,
            use: {...devices['Desktop Chrome']},
        },
        {
            name: 'firefox',
            testIgnore: /Currencies\.spec\.ts/,
            use: {...devices['Desktop Firefox']},
        },
        {
            name: 'webkit',
            testIgnore: /Currencies\.spec\.ts/,
            use: {...devices['Desktop Safari']},
        },
    ],
    webServer: SKIP_WEBSERVER
        ? undefined
        : {
              command: 'npm run dev -- --port 8080 --strictPort',
              cwd: path.join(__dirname, '../frontend'),
              url: BASE_URL,
              reuseExistingServer: !process.env.CI,
              timeout: 120_000,
          },
});
