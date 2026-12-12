//A page refers to a sigle tab or pop up window within a browser context

import { test, expect } from '@playwright/test';
test('New tab handliong', async ({ browser }) => {

    const context = await browser.newContext();
    const page = await context.newPage();

    await page.goto('https://sdetqa.vercel.app/autoplay.html')
    const [newPage] = await Promise.all
        ([
         context.waitForEvent('page'),
         page.locator('button', { hasText: 'New Tab' }).click()
        ])
    await newPage.waitForLoadState();
    console.log("Number of pages in Context:", context.pages().length);//to find the no.of tabs
    console.log(await newPage.title());
    await expect(newPage).toHaveTitle(/Playwright/);
    await expect(newPage).toHaveURL(/playwright/);
    await context.close();

})

test('New Window handliong', async ({ browser }) => {

    const context = await browser.newContext();
    const page = await context.newPage();

    await page.goto('https://sdetqa.vercel.app/autoplay.html')
    const [newWindow] = await Promise.all
        ([
         context.waitForEvent('page'),
         page.locator('button', { hasText: 'New Window' }).click()
        ])
    await newWindow.waitForLoadState();
    console.log("Number of pages in Context:", context.pages().length);//to find the no.of tabs
    console.log(await newWindow.title());
    await expect(newWindow).toHaveTitle(/Playwright/);
    await expect(newWindow).toHaveURL(/playwright.dev/);
    await context.close();
})