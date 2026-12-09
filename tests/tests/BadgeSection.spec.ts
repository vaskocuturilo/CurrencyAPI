import {expect, test} from "@playwright/test";
import {BadgesSection} from "./pages/BadgesSection";

test.describe('Badges section', () => {
    let badgesSection: BadgesSection

    test.beforeEach(async ({page}) => {
        badgesSection = new BadgesSection(page);
        await badgesSection.goto()
    });

    test('Checks badges', async () => {
        await expect(badgesSection.getBadge).toHaveText("Add to Chrome")
        await expect(badgesSection.getBadge).toHaveText("Add to Firefox")
        await expect(badgesSection.getBadge).toHaveText("Add to Edge")

    });
});