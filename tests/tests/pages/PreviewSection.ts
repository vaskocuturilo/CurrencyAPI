import { Locator, Page } from '@playwright/test';

export class PreviewSection {
    readonly page: Page;
    readonly previewForm: Locator;
    readonly heading: Locator;
    readonly amountInput: Locator;
    readonly fromCurrency: Locator;
    readonly toCurrency: Locator;
    readonly convertedAmount: Locator;
    readonly swapButton: Locator;
    readonly rateLine: Locator;
    readonly liveRateIndicator: Locator;
    readonly ticker: Locator;

    constructor(page: Page) {
        this.page = page;

        this.previewForm = page
            .locator('div')
            .filter({ has: page.getByText('You add:', { exact: true }) })
            .filter({ has: page.getByRole('button', { name: 'Swap currencies' }) })
            .last();

        this.heading = this.previewForm.getByText('Live Converter', { exact: true });
        this.amountInput = this.previewForm.getByRole('textbox', { name: 'Amount to convert' });
        this.fromCurrency = this.previewForm.getByRole('combobox', { name: 'From currency' });
        this.toCurrency = this.previewForm.getByRole('combobox', { name: 'To currency' });
        this.convertedAmount = this.previewForm.locator('span.truncate');
        this.swapButton = this.previewForm.getByRole('button', { name: 'Swap currencies' });
        const isLiveApi = process.env.LIVE_API === 'true';
        this.rateLine = isLiveApi
            ? this.previewForm.getByText(/^1 USD = \d+\.\d{4} EUR$/)
            : this.previewForm.getByText('1 USD = 0.9240 EUR', { exact: true });
        this.liveRateIndicator = isLiveApi
            ? this.previewForm.getByText('Live rate', { exact: true })
            : this.previewForm.getByText('Fallback rate', { exact: true });
        this.ticker = this.previewForm.locator('.animate-ticker');
    }

    async goto() {
        await this.page.goto('/');
    }
}