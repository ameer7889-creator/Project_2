import { test } from '@playwright/test';

test('Lazy loading Page', async ({ page }) => {
    await page.goto('https://www.booksbykilo.in/new-books?pricerange=201to500');

    let previousHeight = await page.evaluate(() => document.body.scrollHeight);

    while (true) {
        await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));

        try {
            await page.waitForFunction(
                height => document.body.scrollHeight > height,
                previousHeight,
                { timeout: 5000 }
            );
        } catch (error) {
            if (error instanceof Error && error.name === 'TimeoutError') {
                break;
            }
            throw error;
        }

        const currentHeight = await page.evaluate(() => document.body.scrollHeight);
        console.log('****************************');
        console.log(`Previous Height: ${previousHeight}`);
        console.log(`Current Height: ${currentHeight}`);

        previousHeight = currentHeight;
    }
    console.log('You have reached the end of the Page');
    await page.close();
});