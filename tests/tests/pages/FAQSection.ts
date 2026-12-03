import {Locator, Page} from "@playwright/test";

export class FAQSection {
    readonly page: Page;
    readonly getFAQSection: Locator;


    constructor(page: Page) {
        this.page = page;
        this.getFAQSection = page.locator('section#faq');
    }

    async goto() {
        await this.page.goto('/');
    }
}