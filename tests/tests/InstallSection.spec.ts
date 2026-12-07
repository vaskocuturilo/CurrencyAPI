import {expect, test} from '@playwright/test';
import {InstallSection} from './pages/InstallSection';

const persistenceTolerance = 2;

test.describe('Install call to action', () => {
    let install: InstallSection;

    test.beforeEach(async ({page}) => {
        install = new InstallSection(page);
        await install.goto();
        await install.scrollIntoView();
    });

    test.describe('content', () => {
        test('shows the heading and subtitle', async () => {
            await expect(install.heading).toBeVisible();
            await expect(install.subtitle).toBeVisible();
        });

        test('lists the three browser buttons in order', async () => {
            await expect(install.ctaLinks).toHaveCount(3);
            await expect(install.ctaLinks).toHaveText([
                'Add to Chrome',
                'Add to Firefox',
                'Add to Edge',
            ]);
        });

        test('each button is visible and enabled', async () => {
            for (const link of [install.chromeLink, install.firefoxLink, install.edgeLink]) {
                await expect(link).toBeVisible();
                await expect(link).toBeEnabled();
            }
        });
    });

    test.describe('links', () => {
        test('every button points to the install section', async () => {
            await expect(install.chromeLink).toHaveAttribute('href', '#install');
            await expect(install.firefoxLink).toHaveAttribute('href', '#install');
            await expect(install.edgeLink).toHaveAttribute('href', '#install');
        });

        test('clicking a button keeps the user on the install section', async ({page}) => {
            const urlBefore = page.url();

            await install.chromeLink.click();

            await expect(page).toHaveURL(`${urlBefore.split('#')[0]}#install`);
            await expect(install.section).toBeInViewport();
        });

        test('keyboard users can focus and activate each button', async ({page}) => {
            for (const link of [install.chromeLink, install.firefoxLink, install.edgeLink]) {
                await link.focus();
                await expect(link).toBeFocused();
            }

            await install.chromeLink.focus();
            await page.keyboard.press('Enter');
            await expect(page).toHaveURL(/#install$/);
        });
    });

    test.describe('styling', () => {
        test('primary button is filled and secondary buttons have a border', async () => {
            await expect(install.chromeLink).toHaveClass(/bg-primary/);
            await expect(install.firefoxLink).toHaveClass(/border-border/);
            await expect(install.edgeLink).toHaveClass(/border-border/);
        });

        test('primary button dims on hover', async () => {
            await install.chromeLink.hover();
            await expect(install.chromeLink).toHaveClass(/hover:opacity-90/);
        });

        test('secondary buttons get a background on hover', async () => {
            await install.firefoxLink.hover();
            await expect(install.firefoxLink).toHaveClass(/hover:bg-secondary/);
        });
    });

    test.describe('layout', () => {
        test('buttons are centered within the section', async ({page}) => {
            const section = await install.section.boundingBox();
            const first = await install.chromeLink.boundingBox();
            const last = await install.edgeLink.boundingBox();

            expect(section).not.toBeNull();
            expect(first).not.toBeNull();
            expect(last).not.toBeNull();

            const leftGap = first!.x - section!.x;
            const rightGap = section!.x + section!.width - (last!.x + last!.width);

            expect(Math.abs(leftGap - rightGap)).toBeLessThan(persistenceTolerance);
        });

        test('buttons wrap onto multiple lines on a narrow screen', async ({page}) => {
            await page.setViewportSize({width: 320, height: 800});

            const chromeBox = await install.chromeLink.boundingBox();
            const edgeBox = await install.edgeLink.boundingBox();

            expect(chromeBox).not.toBeNull();
            expect(edgeBox).not.toBeNull();
            expect(edgeBox!.y).toBeGreaterThan(chromeBox!.y);
        });
    });
});