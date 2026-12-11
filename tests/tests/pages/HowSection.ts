import {Locator, Page} from '@playwright/test';

export class HowSection {
    readonly page: Page;
    readonly section: Locator;
    readonly titleHowSection: Locator;
    readonly steps: Locator;
    readonly numberOneHowSection: Locator;
    readonly numberTwoHowSection: Locator;
    readonly numberThreeHowSection: Locator;

    constructor(page: Page) {
        this.page = page;

        this.section = page.locator('section#how');
        this.titleHowSection = this.section.getByRole('heading', {
            level: 2,
            name: 'Up and running in seconds',
            exact: true,
        });

        this.steps = this.section.locator('ol > li');

        this.numberOneHowSection = this.steps.nth(0);
        this.numberTwoHowSection = this.steps.nth(1);
        this.numberThreeHowSection = this.steps.nth(2);
    }

    async goto() {
        await this.page.goto('/');
    }
}