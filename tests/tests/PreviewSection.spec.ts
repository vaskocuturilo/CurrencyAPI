import {APIRequestContext, expect, test} from '@playwright/test';
import {PreviewSection} from './pages/PreviewSection';

const LIVE_API = process.env.LIVE_API === 'true';
const API_BASE_URL = (process.env.API_BASE_URL ?? 'http://localhost/api/v1').replace(/\/+$/, '');

async function getExpectedUsdToEurAmount(request: APIRequestContext, amount: number): Promise<string> {
    if (!LIVE_API) {
        return (amount * 0.924).toLocaleString('en-US', {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
        });
    }

    const response = await request.get(`${API_BASE_URL}/currencies`);
    expect(response.ok()).toBe(true);
    const rows = (await response.json()) as Array<{base: string; quote: string; rate: number}>;
    const usdRow = rows.find((r) => r.base === 'EUR' && r.quote === 'USD');
    expect(usdRow?.rate).toBeGreaterThan(0);
    const eurRate = rows.find((r) => r.base === 'EUR' && r.quote === 'EUR')?.rate ?? 1;
    return (amount * (eurRate / usdRow!.rate)).toLocaleString('en-US', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
    });
}

test.describe('Live currency converter preview', () => {
    let preview: PreviewSection;

    test.beforeEach(async ({page}) => {
        preview = new PreviewSection(page);
        await preview.goto();
        await expect(preview.previewForm).toBeVisible();
    });

    test('shows the heading, labels and default values', async ({request}) => {
        await expect(preview.heading).toBeVisible();
        await expect(preview.previewForm.getByText('You add:', {exact: true})).toBeVisible();
        await expect(preview.previewForm.getByText('Rate:', {exact: true})).toBeVisible();
        await expect(preview.amountInput).toHaveValue('100.00');
        await expect(preview.liveRateIndicator).toBeVisible();
        const expected = await getExpectedUsdToEurAmount(request, 100);
        await expect(preview.convertedAmount).toHaveText(expected);
    });

    test('amount input accepts decimal values', async () => {
        await expect(preview.amountInput).toHaveAttribute('inputmode', 'decimal');
        await expect(preview.amountInput).toHaveAttribute('placeholder', '0.00');
        await expect(preview.amountInput).toBeEditable();
    });

    test('defaults to USD to EUR', async () => {
        await expect(preview.fromCurrency).toHaveValue('USD');
        await expect(preview.toCurrency).toHaveValue('EUR');
    });

    test('shows the current rate and live indicator', async () => {
        await expect(preview.rateLine).toBeVisible();
        await expect(preview.liveRateIndicator).toBeVisible();
    });

    test('currency dropdowns offer the supported currencies', async () => {
        const expected = [
            'USD', 'EUR', 'GBP', 'JPY', 'CHF', 'CAD', 'AUD', 'CNY',
            'INR', 'BRL', 'MXN', 'KRW', 'SEK', 'PLN', 'TRY', 'ZAR',
        ];

        const fromOptions = await preview.fromCurrency.locator('option').allTextContents();
        const toOptions = await preview.toCurrency.locator('option').allTextContents();

        expect(fromOptions).toEqual(expected);
        expect(toOptions).toEqual(expected);
    });

    test('changing the amount updates the converted value', async ({request}) => {
        await expect(preview.liveRateIndicator).toBeVisible();
        const expected = await getExpectedUsdToEurAmount(request, 200);
        await preview.amountInput.fill('200');
        await expect(preview.convertedAmount).toHaveText(expected);
    });

    test('changing the send currency can be selected', async () => {
        await preview.fromCurrency.selectOption('GBP');
        await expect(preview.fromCurrency).toHaveValue('GBP');
    });

    test('swap button is accessible and responds to a click', async () => {
        await expect(preview.swapButton).toBeVisible();
        await expect(preview.swapButton).toBeEnabled();

        const styleBefore = await preview.swapButton.getAttribute('style');
        await preview.swapButton.click();

        await expect(preview.swapButton).not.toHaveAttribute('style', styleBefore ?? '');
    });

    test('ticker lists the supported currencies', async () => {
        const codes = await preview.ticker.locator('span.tracking-widest').allTextContents();
        // @ts-ignore
        const unique = [...new Set(codes)];

        expect(unique).toEqual([
            'USD', 'EUR', 'GBP', 'JPY', 'CHF', 'CAD', 'AUD', 'CNY',
            'INR', 'BRL', 'MXN', 'KRW', 'SEK', 'PLN', 'TRY', 'ZAR',
        ]);
    });
});