import {Locator, Page} from '@playwright/test';

export class MiddlePartPage {
    readonly page: Page;
    readonly hero: Locator;
    readonly badge: Locator;
    readonly heading: Locator;
    readonly headingAccent: Locator;
    readonly description: Locator;
    readonly ctaLinks: Locator;

    constructor(page: Page) {
        this.page = page;

        this.hero = page.locator('div:has(> h1)');

        this.badge = this.hero.getByText('Lightweight Browser Add-on', {exact: true});
        this.heading = this.hero.getByRole('heading', {level: 1});
        this.headingAccent = this.heading.locator('span');

        this.description = this.hero.locator('p.max-w-lg');

        this.ctaLinks = this.hero.getByRole('link');
    }

    async goto() {
        await this.page.goto('/');
    }
}