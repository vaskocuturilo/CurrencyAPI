import {Locator, Page} from '@playwright/test';

export class HeaderPage {
    readonly page: Page;
    readonly header: Locator;
    readonly brand: Locator;
    readonly brandIcon: Locator;
    readonly nav: Locator;
    readonly navLinks: Locator;
    readonly featuresLink: Locator;
    readonly howLink: Locator;
    readonly faqLink: Locator;
    readonly githubLink: Locator;
    readonly ratesOnlineLink: Locator;
    readonly output: Locator;
    readonly ctaButton: Locator;

    constructor(page: Page) {
        this.page = page;

        this.header = page.locator('header');
        this.brand = this.header.getByRole('link', {name: 'Currency Converter', exact: true});
        this.brandIcon = this.brand.locator('svg.lucide-arrow-right-left');

        this.nav = this.header.getByRole('navigation');
        this.navLinks = this.nav.getByRole('link');
        this.featuresLink = this.nav.getByRole('link', {name: 'Features', exact: true});
        this.howLink = this.nav.getByRole('link', {name: 'How it works', exact: true});
        this.faqLink = this.nav.getByRole('link', {name: 'FAQ', exact: true});
        this.githubLink = this.nav.getByRole('link', {name: 'GitHub', exact: true});
        this.ratesOnlineLink = this.page.getByRole('link', {name: 'Rates Online', exact: true});
        this.output = this.page.locator('#rates-online-output');

        this.ctaButton = this.header.getByRole('link', {name: 'Add to browser', exact: true});
    }

    async goto() {
        await this.page.goto('/');
    }

    async scrollToBottom() {
        await this.page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
    }

    async scrollY(): Promise<number> {
        return this.page.evaluate(() => window.scrollY);
    }
}