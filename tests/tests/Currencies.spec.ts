import {expect, test} from "@playwright/test";

const API_BASE = process.env.API_BASE_URL ?? 'http://localhost/api/v1';

interface Rate {
    date: string;
    base: string;
    quote: string;
    rate: number;
}

const isRate = (value: unknown): value is Rate => {
    const r = value as Rate;
    return (
        typeof r === 'object' && r !== null &&
        typeof r.date === 'string' &&
        typeof r.base === 'string' &&
        typeof r.quote === 'string' &&
        typeof r.rate === 'number' &&
        r.rate > 0
    );
};

test.describe.skip('Currencies API', () => {
    test.use({baseURL: API_BASE});

    test.describe('GET /currencies?scope=EUR', () => {
        test('returns 200 with JSON', async ({request}) => {
            const response = await request.get('/currencies?scope=EUR');

            expect(response.status()).toBe(200);
            expect(response.headers()['content-type']).toContain('application/json');
        });

        test('returns a single rate quoted in EUR', async ({request}) => {
            const response = await request.get('/currencies?scope=EUR');
            const body = await response.json();

            expect(Array.isArray(body)).toBe(false);
            expect(isRate(body)).toBe(true);
            expect(body.quote).toBe('EUR');
        });
    });

    test.describe('GET /currencies', () => {
        test('returns 200 with JSON', async ({request}) => {
            const response = await request.get('/currencies');

            expect(response.status()).toBe(200);
            expect(response.headers()['content-type']).toContain('application/json');
        });

        test('returns a non-empty array of valid rates', async ({request}) => {
            const response = await request.get('/currencies');
            const body: unknown = await response.json();

            expect(Array.isArray(body)).toBe(true);
            expect((body as unknown[]).length).toBeGreaterThan(0);
            expect((body as unknown[]).every(isRate)).toBe(true);
        });

        test('includes an EUR to EUR rate of 1', async ({request}) => {
            const response = await request.get('/currencies');
            const rates = (await response.json()) as Rate[];

            const parity = rates.find((r) => r.base === 'EUR' && r.quote === 'EUR');
            expect(parity?.rate).toBe(1);
        });
    });

    test.describe('error handling', () => {
        test('unknown path returns 404', async ({request}) => {
            const response = await request.get('/does-not-exist');

            expect(response.status()).toBe(404);
        });
    });
});