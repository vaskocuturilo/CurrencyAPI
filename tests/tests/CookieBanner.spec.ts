import { expect, test } from '@playwright/test';
import { CookieBanner } from './pages/CookieBanner';

test.describe('Cookie banner', () => {
    let banner: CookieBanner;

    test.beforeEach(async ({ page }) => {
        banner = new CookieBanner(page);
        await banner.goto();
    });

    test.describe('content and appearance', () => {
        test('is visible on page load', async () => {
            await expect(banner.banner).toBeVisible();
        });

        test('shows the heading and message', async () => {
            await expect(banner.heading).toHaveText('This website uses cookies');
            await expect(banner.message).toBeVisible();
        });

        test('shows the "Got it" button as enabled', async () => {
            await expect(banner.acceptButton).toBeVisible();
            await expect(banner.acceptButton).toBeEnabled();
            await expect(banner.acceptButton).toHaveText('Got it');
        });

        test('is fixed above the page content', async () => {
            await expect(banner.banner).toHaveCSS('position', 'fixed');
            await expect(banner.banner).toHaveCSS('z-index', '50');
        });
    });

    test.describe('dismissing the banner', () => {
        test('hides when "Got it" is clicked', async () => {
            await banner.accept();
            await expect(banner.banner).toBeHidden();
        });

        test('hides when "Got it" is activated with the keyboard', async ({ page }) => {
            await banner.acceptButton.focus();
            await expect(banner.acceptButton).toBeFocused();

            await page.keyboard.press('Enter');
            await expect(banner.banner).toBeHidden();
        });

        test('button shows a hover state', async () => {
            await banner.acceptButton.hover();
            await expect(banner.acceptButton).toHaveClass(/hover:bg-blue-700/);
        });
    });

    test.describe('desktop layout', () => {
        test.use({ viewport: { width: 1280, height: 720 } });

        test('sits in the bottom-right corner with a maximum width', async ({ page }) => {
            const box = await banner.banner.boundingBox();
            const viewport = page.viewportSize()!;

            expect(box).not.toBeNull();
            expect(box!.width).toBeLessThanOrEqual(384); // max-w-sm
            expect(viewport.width - (box!.x + box!.width)).toBeCloseTo(16, 0); // right-4
            expect(viewport.height - (box!.y + box!.height)).toBeCloseTo(16, 0); // bottom-4
        });
    });

    test.describe('mobile layout', () => {
        test.use({ viewport: { width: 390, height: 844 } });

        test('spans the screen width with side margins', async ({ page }) => {
            const box = await banner.banner.boundingBox();
            const viewport = page.viewportSize()!;

            expect(box).not.toBeNull();
            expect(box!.x).toBeCloseTo(16, 0); // left-4
            expect(viewport.width - (box!.x + box!.width)).toBeCloseTo(16, 0); // right-4
        });

        test('button stays usable on a small screen', async () => {
            await expect(banner.acceptButton).toBeVisible();
            await banner.accept();
            await expect(banner.banner).toBeHidden();
        });
    });

    test.describe('persistence', () => {
       test.fixme('stays hidden after a page reload', async ({ page }) => {
            await banner.accept();
            await page.reload();
            await expect(banner.banner).toBeHidden();
        });

        test.fixme('stays hidden in a new page in the same browser context', async ({ context }) => {
            const first = await context.newPage();
            const firstBanner = new CookieBanner(first);
            await firstBanner.goto();
            await firstBanner.accept();

            const second = await context.newPage();
            const secondBanner = new CookieBanner(second);
            await secondBanner.goto();
            await expect(secondBanner.banner).toBeHidden();
        });
    });
});