import {Locator, Page} from '@playwright/test';

export class CookieBanner {
    readonly page: Page;
    readonly banner: Locator;
    readonly heading: Locator;
    readonly message: Locator;
    readonly acceptButton: Locator;

    constructor(page: Page) {
        this.page = page;

        this.heading = page.getByRole('heading', {name: 'This website uses cookies', exact: true});

        this.banner = page.locator('div.fixed', {has: this.heading});

        this.message = this.banner.getByText(
            'We use cookies to ensure you get the best experience on our website.',
            {exact: true}
        );
        this.acceptButton = this.banner.getByRole('button', {name: 'Got it', exact: true});
    }

    async goto() {
        await this.page.goto('/');
    }

    async accept() {
        await this.acceptButton.click();
    }
}