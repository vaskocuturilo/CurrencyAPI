import {expect, test} from "@playwright/test";
import {FAQSection} from "./pages/FAQSection";

test.describe('FAQ section', () => {

    test.beforeEach(async ({page}) => {
        const faqSection = new FAQSection(page);
        await faqSection.goto()
    });

    test('shows the heading', async ({page}) => {
        const faqSection = new FAQSection(page);
        await expect(faqSection.getFAQSection.getByRole('heading', {
            level: 2,
            name: 'Frequently asked questions'
        })).toBeVisible();
    });

    test('lists all five questions in order', async ({page}) => {
        const faqSection = new FAQSection(page);
        const questions = faqSection.getFAQSection.locator('summary > span');

        await expect(questions).toHaveCount(5);
        await expect(questions).toHaveText([
            'Is it free?',
            'Which currencies are supported?',
            'How often are rates updated?',
            'Does it collect my data?',
            'Can I turn it off on certain sites?',
        ]);
    });

    test('answers are collapsed by default', async ({page}) => {
        const faqSection = new FAQSection(page);
        const items = faqSection.getFAQSection.locator('details');

        await expect(items).toHaveCount(5);
        for (let i = 0; i < 5; i++) {
            await expect(items.nth(i)).not.toHaveAttribute('open', /.*/);
            await expect(items.nth(i).locator('p')).toBeHidden();
        }
    });

    test('clicking a question expands its answer', async ({page}) => {
        const faqSection = new FAQSection(page);
        const first = faqSection.getFAQSection.locator('details').nth(0);
        const summary = first.locator('summary');

        await summary.click();

        await expect(first).toHaveAttribute('open', '');
        await expect(first.locator('p')).toBeVisible();
        await expect(first.locator('p')).toHaveText(
            'Yes, the extension is completely free to install and use across Google Chrome, Firefox, and Edge.'
        );
    });

    test('clicking an open question collapses it again', async ({page}) => {
        const faqSection = new FAQSection(page);
        const first = faqSection.getFAQSection.locator('details').nth(0);
        const summary = first.locator('summary');

        await summary.click();
        await expect(first).toHaveAttribute('open', '');

        await summary.click();
        await expect(first).not.toHaveAttribute('open', /.*/);
        await expect(first.locator('p')).toBeHidden();
    });

    test('opening one question leaves the others collapsed', async ({page}) => {
        const faqSection = new FAQSection(page);
        const items = faqSection.getFAQSection.locator('details');

        await items.nth(1).locator('summary').click();

        await expect(items.nth(1)).toHaveAttribute('open', '');
        for (const i of [0, 2, 3, 4]) {
            await expect(items.nth(i)).not.toHaveAttribute('open', /.*/);
        }
    });

    test('each question shows the matching answer', async ({page}) => {
        const faqSection = new FAQSection(page);
        const items = faqSection.getFAQSection.locator('details');

        await items.nth(4).locator('summary').click();
        await expect(items.nth(4).locator('p')).toHaveText(
            'Yes, you can easily pause or toggle conversion for any website with a single click in the extension menu.'
        );
    });

    test('chevron rotates when a question is open', async ({page}) => {
        const faqSection = new FAQSection(page);
        const first = faqSection.getFAQSection.locator('details').nth(0);
        const chevron = first.locator('summary svg');

        const transformClosed = await chevron.evaluate((el) => getComputedStyle(el).transform);

        await first.locator('summary').click();
        await expect(first).toHaveAttribute('open', '');

        await expect.poll(() => chevron.evaluate((el) => getComputedStyle(el).transform)).not.toBe(transformClosed);
    });

    test('keyboard users can toggle a question with Enter', async ({page}) => {
        const faqSection = new FAQSection(page);
        const first = faqSection.getFAQSection.locator('details').nth(0);
        const summary = first.locator('summary');

        await summary.focus();
        await page.keyboard.press('Enter');

        await expect(first).toHaveAttribute('open', '');
    });
});