import {expect, test} from '@playwright/test';
import {MiddlePartPage} from './pages/MiddlePartPage';

const BADGE = 'Lightweight Browser Add-on';
const HEADING = 'Every price, in your currency.';
const ACCENT = 'in your currency.';

const DESCRIPTION =
    'A lightweight browser add\u2011on that instantly converts any currency value on a webpage to your preferred currency. ' +
    'It automatically detects amounts, applies live exchange rates, and updates conversions in place\u2014making price comparison ' +
    'and international browsing effortless across Google Chrome, Firefox, and Edge.';

test.describe('Hero section', () => {
    let hero: MiddlePartPage;

    test.beforeEach(async ({page}) => {
        hero = new MiddlePartPage(page);
        await hero.goto();
    });

    test('shows the badge', async () => {
        await expect(hero.badge).toBeVisible();
        await expect(hero.badge).toHaveText(BADGE);
    });

    test('shows the heading', async () => {
        await expect(hero.heading).toBeVisible();
        await expect(hero.heading).toHaveText(HEADING);
    });

    test('highlights the end of the heading in the primary color', async () => {
        await expect(hero.headingAccent).toHaveText(ACCENT);
        await expect(hero.headingAccent).toHaveClass(/text-primary/);
    });

    test('shows the description', async () => {
        await expect(hero.description).toBeVisible();
        await expect(hero.description).toHaveText(DESCRIPTION);
    });

    test('shows three install buttons in order', async () => {
        await expect(hero.ctaLinks).toHaveCount(3);
        await expect(hero.ctaLinks).toHaveText([
            'Add to Chrome',
            'Add to Firefox',
            'Add to Edge',
        ]);
    });

    test('each install button points to the install section', async () => {
        for (let i = 0; i < 3; i++) {
            await expect(hero.ctaLinks.nth(i)).toHaveAttribute('href', '#install');
        }
    });
});