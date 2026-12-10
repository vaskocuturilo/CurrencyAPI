import { expect, test } from "@playwright/test";
import { FeaturesSection } from "./pages/FeaturesSection";

const automaticDetectionText = "Finds prices and currency amounts on any webpage — no clicks or manual highlighting needed.";
const liveExchangeRatesText = "Exchange rates refresh continuously so your converted prices always stay accurate.";
const convertsInPlaceText = "Amounts update right where they appear on the page, keeping layouts clean and readable.";
const lightweightAndPrivateText = "Tiny browser footprint. Detection and conversion run locally so your browsing stays on your device.";

test.describe('Features section', () => {
    let featuresSection: FeaturesSection;

    test.beforeEach(async ({ page }) => {
        featuresSection = new FeaturesSection(page);
        await featuresSection.goto();
    });

    test('shows the section title', async () => {
        await expect(featuresSection.titleFeatureSection).toBeVisible();
    });

    test('shows four feature cards', async () => {
        await expect(featuresSection.cards).toHaveCount(4);
    });

    test('each card has an icon', async () => {
        const count = await featuresSection.cards.count();
        for (let i = 0; i < count; i++) {
            await expect(featuresSection.cards.nth(i).locator('svg')).toBeVisible();
        }
    });

    test('automatic detection card shows its description', async () => {
        await expect(featuresSection.automaticDetection.locator('p')).toHaveText(automaticDetectionText);
    });

    test('live exchange rates card shows its description', async () => {
        await expect(featuresSection.liveExchangeRates.locator('p')).toHaveText(liveExchangeRatesText);
    });

    test('converts in place card shows its description', async () => {
        await expect(featuresSection.convertsInPlace.locator('p')).toHaveText(convertsInPlaceText);
    });

    test('lightweight and private card shows its description', async () => {
        await expect(featuresSection.lightweightAndPrivate.locator('p')).toHaveText(lightweightAndPrivateText);
    });

    test.describe('desktop layout', () => {
        test.use({ viewport: { width: 1280, height: 720 } });

        test('shows all four cards in one row', async () => {
            const tops = await featuresSection.cards.evaluateAll((els) =>
                els.map((el) => Math.round(el.getBoundingClientRect().top))
            );
            expect(new Set(tops).size).toBe(1);
        });
    });

    test.describe('mobile layout', () => {
        test.use({ viewport: { width: 390, height: 844 } });

        test('stacks cards in a single column', async () => {
            const lefts = await featuresSection.cards.evaluateAll((els) =>
                els.map((el) => Math.round(el.getBoundingClientRect().left))
            );
            expect(new Set(lefts).size).toBe(1);
        });
    });
});