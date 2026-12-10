import {Locator, Page} from '@playwright/test';

export class BadgesSection {
    readonly page: Page;
    readonly group: Locator;
    readonly badges: Locator;

    constructor(page: Page) {
        this.page = page;

        this.group = page
            .locator('div.flex.flex-wrap.gap-3').nth(0)
            .filter({has: page.getByRole('link', {name: 'Add to Chrome', exact: true})});

        this.badges = this.group.getByRole('link');
    }

    async goto() {
        await this.page.goto('/');
    }
}