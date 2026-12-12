import {defineConfig, devices} from '@playwright/test';

// @ts-ignore
import path from 'node:path';

const BASE_URL = process.env.BASE_URL ?? 'http://localhost:8080';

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
        {name: 'chromium', use: {...devices['Desktop Chrome']}},
        {name: 'firefox', use: {...devices['Desktop Firefox']}},
        {name: 'webkit', use: {...devices['Desktop Safari']}},
    ],
    webServer: {
        command: 'npm run dev -- --port 8080 --strictPort',
        cwd: path.join(__dirname, '../frontend'),
        url: BASE_URL,
        reuseExistingServer: !process.env.CI,
        timeout: 120_000,
    },
});
