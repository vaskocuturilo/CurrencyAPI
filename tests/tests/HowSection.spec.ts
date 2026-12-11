import { expect, test } from '@playwright/test';
import { HowSection } from './pages/HowSection';

const stepTexts = [
    'Install the extension in Google Chrome, Firefox, or Edge.',
    'Pick your preferred local currency.',
    'Browse normally — prices convert automatically in place.',
];

test.describe('How section', () => {
    let howSection: HowSection;

    test.beforeEach(async ({ page }) => {
        howSection = new HowSection(page);
        await howSection.goto();
    });

    test('shows the section title', async () => {
        await expect(howSection.titleHowSection).toBeVisible();
    });

    test('shows three steps', async () => {
        await expect(howSection.steps).toHaveCount(3);
    });

    test('steps are numbered 01, 02, 03 in order', async () => {
        const numbers = howSection.steps.locator('span');
        await expect(numbers).toHaveText(['01', '02', '03']);
    });

    test('each step shows its description', async () => {
        const descriptions = howSection.steps.locator('p');
        await expect(descriptions).toHaveText(stepTexts);
    });

    test('step 1 shows its description', async () => {
        await expect(howSection.numberOneHowSection.locator('p')).toHaveText(stepTexts[0]);
    });

    test('step 2 shows its description', async () => {
        await expect(howSection.numberTwoHowSection.locator('p')).toHaveText(stepTexts[1]);
    });

    test('step 3 shows its description', async () => {
        await expect(howSection.numberThreeHowSection.locator('p')).toHaveText(stepTexts[2]);
    });

    test('each step is visible', async () => {
        for (let i = 0; i < stepTexts.length; i++) {
            await expect(howSection.steps.nth(i)).toBeVisible();
        }
    });

    test.describe('layout', () => {
        test.use({ viewport: { width: 1280, height: 720 } });

        test('steps sit side by side on desktop', async () => {
            const tops = await howSection.steps.evaluateAll((els) =>
                els.map((el) => Math.round(el.getBoundingClientRect().top))
            );
            expect(new Set(tops).size).toBe(1);
        });
    });

    test.describe('mobile layout', () => {
        test.use({ viewport: { width: 390, height: 844 } });

        test('steps stack vertically on mobile', async () => {
            const lefts = await howSection.steps.evaluateAll((els) =>
                els.map((el) => Math.round(el.getBoundingClientRect().left))
            );
            expect(new Set(lefts).size).toBe(1);
        });
    });
});