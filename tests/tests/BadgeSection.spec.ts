import {expect, test} from "@playwright/test";
import {BadgesSection} from "./pages/BadgesSection";

test.describe('Badges section', () => {
    let badgesSection: BadgesSection

    test.beforeEach(async ({page}) => {
        badgesSection = new BadgesSection(page);
        await badgesSection.goto()
    });

    test('On the main shows the three badges in order', async () => {
        await expect(badgesSection.badges).toHaveCount(3)

        await expect(badgesSection.badges).toHaveText([
            'Add to Chrome',
            'Add to Firefox',
            'Add to Edge',
        ]);
    });

    test('Check visible for all badges on the main page', async () => {
        const count = await badgesSection.badges.count()

        for (let i = 0; i < count; i++) {
            await expect(badgesSection.badges.nth(i)).toBeVisible()
        }
    });

    test('The badge contains install section', async () => {
        const count = await badgesSection.badges.count()

        for (let i = 0; i < count; i++) {
            await expect(badgesSection.badges.nth(i)).toHaveAttribute("href", "#install")
        }
    });


});