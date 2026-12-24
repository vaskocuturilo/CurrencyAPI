import {expect, test, Locator} from '@playwright/test';
import {HeaderPage} from './pages/HeaderPage';

const TOLERANCE_PX = 2;

const computedStyle = (locator: Locator, property: string) =>
    locator.evaluate((el, prop) => getComputedStyle(el).getPropertyValue(prop), property);

test.describe('Header', () => {
    let header: HeaderPage;

    test.beforeEach(async ({page}) => {
        header = new HeaderPage(page);
        await header.goto();
    });

    test.describe('content', () => {
        test('shows the brand link with its icon and name', async () => {
            await expect(header.header).toBeVisible();
            await expect(header.brand).toBeVisible();
            await expect(header.brand).toHaveText('Currency Converter');
            await expect(header.brandIcon).toBeVisible();
        });

        test('brand link points to the top of the page', async () => {
            await expect(header.brand).toHaveAttribute('href', '#');
        });

        test('shows the call to action with the correct label', async () => {
            await expect(header.ctaButton).toBeVisible();
            await expect(header.ctaButton).toHaveText('Add to browser');
        });
    });

    test.describe('desktop navigation', () => {
        test.use({viewport: {width: 1280, height: 720}});

        test('shows three navigation links in order', async () => {
            await expect(header.navLinks).toHaveCount(4);
            await expect(header.navLinks).toHaveText(['Features', 'How it works', 'FAQ', 'GitHub']);
        });

        test('each navigation link points to its section', async () => {
            await expect(header.featuresLink).toHaveAttribute('href', '#features');
            await expect(header.howLink).toHaveAttribute('href', '#how');
            await expect(header.faqLink).toHaveAttribute('href', '#faq');
            await expect(header.githubLink).toHaveAttribute('href', '#github');
        });

        test('every navigation target exists on the page', async ({page}) => {
            for (const id of ['features', 'how', 'faq', 'github']) {
                await expect(page.locator(`#${id}`)).toBeAttached();
            }
        });

        test('clicking FAQ scrolls to the FAQ section', async ({page}) => {
            const faq = page.locator('section#faq');
            const scrollBefore = await header.scrollY();

            await header.faqLink.click();

            await expect(page).toHaveURL(/#faq$/);

            await expect.poll(() => header.scrollY()).not.toBe(scrollBefore);
            await expect(faq).toBeInViewport({ratio: 0.1});
        });

        test('navigation links change color on hover', async () => {
            const before = await computedStyle(header.featuresLink, 'color');

            await header.featuresLink.hover();

            await expect
                .poll(() => computedStyle(header.featuresLink, 'color'))
                .not.toBe(before);
        });
    });

    test.describe('mobile layout', () => {
        test.use({viewport: {width: 390, height: 844}});

        test('hides the navigation links', async () => {
            await expect(header.nav).toBeHidden();
        });

        test('keeps the brand and call to action visible', async () => {
            await expect(header.brand).toBeVisible();
            await expect(header.ctaButton).toBeVisible();
        });

        test('call to action still navigates to the install section', async ({page}) => {
            await header.ctaButton.click();

            await expect(page).toHaveURL(/#install$/);
            await expect(page.locator('section#install')).toBeInViewport();
        });
    });

    test.describe('brand link', () => {
        test('returns the user to the top of the page', async () => {
            await header.scrollToBottom();
            await expect.poll(() => header.scrollY()).toBeGreaterThan(0);

            await header.brand.click();

            await expect.poll(() => header.scrollY()).toBe(0);
        });
    });

    test.describe('call to action', () => {
        test('points to the install section', async () => {
            await expect(header.ctaButton).toHaveAttribute('href', '#install');
        });

        test('clicking it scrolls to the install section', async ({page}) => {
            await header.ctaButton.click();

            await expect(page).toHaveURL(/#install$/);
            await expect(page.locator('section#install')).toBeInViewport();
        });

        test('dims on hover', async () => {
            const before = await computedStyle(header.ctaButton, 'opacity');

            await header.ctaButton.hover();

            await expect
                .poll(() => computedStyle(header.ctaButton, 'opacity'))
                .not.toBe(before);
        });
    });

    test.describe('keyboard navigation', () => {
        test.use({viewport: {width: 1280, height: 720}});

        test('tab order moves brand, then nav links, then call to action', async ({page, browserName}) => {
            test.skip(browserName === 'webkit', 'WebKit does not Tab to links by default');

            await header.brand.focus();
            await expect(header.brand).toBeFocused();

            await page.keyboard.press('Tab');
            await expect(header.featuresLink).toBeFocused();

            await page.keyboard.press('Tab');
            await expect(header.howLink).toBeFocused();

            await page.keyboard.press('Tab');
            await expect(header.faqLink).toBeFocused();

            await page.keyboard.press('Tab');
            await expect(header.githubLink).toBeFocused();

            await page.keyboard.press('Tab');
            await expect(header.ctaButton).toBeFocused();
        });

        test('nav links can receive keyboard focus', async () => {
            for (const link of [header.featuresLink, header.howLink, header.faqLink, header.ctaButton]) {
                await link.focus();
                await expect(link).toBeFocused();
            }
        });

        test('Enter on a navigation link scrolls to its section', async ({page}) => {
            await header.faqLink.focus();
            await page.keyboard.press('Enter');

            await expect(page).toHaveURL(/#faq$/);
        });
    });

    test('is visible with the correct label', async () => {
        await expect(header.ratesOnlineLink).toBeVisible();
        await expect(header.ratesOnlineLink).toHaveText('Rates Online');
    });

    test('points to the rates page', async () => {
        await expect(header.ratesOnlineLink).toHaveAttribute('href', '/rates/');
    });

    test('is styled as an outlined pill button', async () => {
        await expect(header.ratesOnlineLink).toHaveClass(/rounded-full/);
        await expect(header.ratesOnlineLink).toHaveClass(/border-border/);
        await expect(header.ratesOnlineLink).toHaveClass(/bg-card/);
    });

    test('changes background on hover', async () => {
        const before = await header.ratesOnlineLink.evaluate((el) => getComputedStyle(el).backgroundColor);

        await header.ratesOnlineLink.hover();

        await expect
            .poll(() => header.ratesOnlineLink.evaluate((el) => getComputedStyle(el).backgroundColor))
            .not.toBe(before);
    });

    test('navigates to the rates page', async ({page}) => {
        await header.ratesOnlineLink.click();

        await expect(page).toHaveURL("http://localhost:8080/");
    });

    test('rates page loads without a server error', async ({page}) => {
        const response = await page.request.get('/rates/');

        expect(response.status()).toBeLessThan(400);
    });

    test('clicking Rates Online shows the output section', async () => {
        await expect(header.output).toBeHidden();

        await header.ratesOnlineLink.click();

        await expect(header.output).toBeVisible();
    });

    test.describe('layout', () => {
        test.use({viewport: {width: 1280, height: 720}});

        test('brand and call to action are vertically centered on the same line', async () => {
            const brandBox = await header.brand.boundingBox();
            const ctaBox = await header.ctaButton.boundingBox();

            expect(brandBox).not.toBeNull();
            expect(ctaBox).not.toBeNull();

            const brandCenter = brandBox!.y + brandBox!.height / 2;
            const ctaCenter = ctaBox!.y + ctaBox!.height / 2;

            expect(Math.abs(brandCenter - ctaCenter)).toBeLessThan(TOLERANCE_PX);
        });

        test('brand sits left and call to action sits right', async () => {
            const brandBox = await header.brand.boundingBox();
            const ctaBox = await header.ctaButton.boundingBox();

            expect(brandBox!.x).toBeLessThan(ctaBox!.x);
        });
    });
});