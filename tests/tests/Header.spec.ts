import {test, expect} from '@playwright/test';
import {HeaderPage} from "./pages/HeaderPage";

const TOLERANCE_PX = 2;

test.describe('Header', () => {
    let header: HeaderPage;

    test.beforeEach(async ({ page }) => {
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

        test('shows the call to action with the correct label', async () => {
            await expect(header.ctaButton).toBeVisible();
            await expect(header.ctaButton).toHaveText('Add to browser');
        });
    });

    test.describe('desktop navigation', () => {
        test.use({ viewport: { width: 1280, height: 720 } });

        test('shows three navigation links in order', async () => {
            await expect(header.navLinks).toHaveCount(3);
            await expect(header.navLinks).toHaveText(['Features', 'How it works', 'FAQ']);
        });

        test('each navigation link points to its section', async () => {
            await expect(header.featuresLink).toHaveAttribute('href', '#features');
            await expect(header.howLink).toHaveAttribute('href', '#how');
            await expect(header.faqLink).toHaveAttribute('href', '#faq');
        });

        test('every navigation target exists on the page', async ({ page }) => {
            // Fails if a link points to a section that was renamed or removed
            for (const id of ['features', 'how', 'faq']) {
                await expect(page.locator(`#${id}`)).toBeAttached();
            }
        });

        test('clicking FAQ scrolls to the FAQ section', async ({ page }) => {
            await header.faqLink.click();

            await expect(page).toHaveURL(/#faq$/);
            await expect(page.locator('section#faq')).toBeInViewport();
        });

        test('navigation links change color on hover', async () => {
            await header.featuresLink.hover();
            await expect(header.featuresLink).toHaveClass(/hover:text-foreground/);
        });
    });

    test.describe('mobile layout', () => {
        test.use({ viewport: { width: 390, height: 844 } });

        test('hides the navigation links', async () => {
            await expect(header.nav).toBeHidden();
        });

        test('keeps the brand and call to action visible', async () => {
            await expect(header.brand).toBeVisible();
            await expect(header.ctaButton).toBeVisible();
        });

        test('call to action still navigates to the install section', async ({ page }) => {
            await header.ctaButton.click();

            await expect(page).toHaveURL(/#install$/);
            await expect(page.locator('section#install')).toBeInViewport();
        });
    });

    test.describe('brand link', () => {
        test('returns the user to the top of the page', async () => {
            await header.scrollDown();
            expect(await header.scrollY()).toBeGreaterThan(0);

            await header.brand.click();

            await expect.poll(() => header.scrollY()).toBe(0);
        });
    });

    test.describe('call to action', () => {
        test('points to the install section', async () => {
            await expect(header.ctaButton).toHaveAttribute('href', '#install');
        });

        test('clicking it scrolls to the install section', async ({ page }) => {
            await header.ctaButton.click();

            await expect(page).toHaveURL(/#install$/);
            await expect(page.locator('section#install')).toBeInViewport();
        });

        test('dims on hover', async () => {
            await header.ctaButton.hover();
            await expect(header.ctaButton).toHaveClass(/hover:opacity-90/);
        });
    });

    test.describe('keyboard navigation', () => {
        test.use({ viewport: { width: 1280, height: 720 } });

        test('tab order moves brand, then nav links, then call to action', async ({ page }) => {
            await header.brand.focus();
            await expect(header.brand).toBeFocused();

            await page.keyboard.press('Tab');
            await expect(header.featuresLink).toBeFocused();

            await page.keyboard.press('Tab');
            await expect(header.howLink).toBeFocused();

            await page.keyboard.press('Tab');
            await expect(header.faqLink).toBeFocused();

            await page.keyboard.press('Tab');
            await expect(header.ctaButton).toBeFocused();
        });

        test('Enter on a navigation link scrolls to its section', async ({ page }) => {
            await header.faqLink.focus();
            await page.keyboard.press('Enter');

            await expect(page).toHaveURL(/#faq$/);
        });
    });

    test.describe('layout', () => {
        test.use({ viewport: { width: 1280, height: 720 } });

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
