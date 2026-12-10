import {Locator, Page} from "@playwright/test";


export class FeaturesSection {
    readonly page: Page;
    readonly featureSection: Locator;
    readonly titleFeatureSection: Locator;
    readonly cards: Locator;
    readonly automaticDetection: Locator;
    readonly liveExchangeRates: Locator;
    readonly convertsInPlace: Locator;
    readonly lightweightAndPrivate: Locator;

    constructor(page: Page) {
        this.page = page;
        this.featureSection = page.locator("#features")
        this.titleFeatureSection = this.featureSection.getByRole('heading', {
            level: 2,
            name: 'Built for effortless browsing',
            exact: true,
        });
        this.cards = this.featureSection.locator('div.rounded-2xl');
        this.automaticDetection = this.cardFor('Automatic detection');
        this.liveExchangeRates = this.cardFor('Live exchange rates');
        this.convertsInPlace = this.cardFor('Converts in place');
        this.lightweightAndPrivate = this.cardFor('Lightweight & private');
    }

    cardFor(title: string): Locator {
        return this.cards.filter({
            has: this.page.getByRole('heading', { level: 3, name: title, exact: true }),
        });
    }

    async goto() {
        await this.page.goto('/');
    }
}