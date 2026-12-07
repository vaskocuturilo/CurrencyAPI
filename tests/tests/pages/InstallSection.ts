import { Locator, Page } from '@playwright/test';

export class InstallSection {
    readonly page: Page;
    readonly section: Locator;
    readonly heading: Locator;
    readonly subtitle: Locator;
    readonly chromeLink: Locator;
    readonly firefoxLink: Locator;
    readonly edgeLink: Locator;
    readonly ctaLinks: Locator;

    constructor(page: Page) {
        this.page = page;

        this.section = page.locator('section#install');
        this.heading = this.section.getByRole('heading', { level: 2, name: 'Stop converting in your head.' });
        this.subtitle = this.section.getByText('Free and lightweight for Google Chrome, Firefox, and Edge.', { exact: true });

        this.chromeLink = this.section.getByRole('link', { name: 'Add to Chrome', exact: true });
        this.firefoxLink = this.section.getByRole('link', { name: 'Add to Firefox', exact: true });
        this.edgeLink = this.section.getByRole('link', { name: 'Add to Edge', exact: true });
        this.ctaLinks = this.section.getByRole('link');
    }

    async goto() {
        await this.page.goto('/');
    }

    async scrollIntoView() {
        await this.section.scrollIntoViewIfNeeded();
    }
}