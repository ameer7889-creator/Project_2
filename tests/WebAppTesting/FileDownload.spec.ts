import { test, expect } from '@playwright/test';
import fs from 'fs'

test.beforeEach('Navigate to the File Upload page', async ({ page }) => {

    await page.goto('https://sdetqa.vercel.app/autoplay');
    await expect(page).toHaveURL(/autoplay/);
});

test('File Download', async ({ page }) => {
    const [download] = await Promise.all([
        page.waitForEvent('download'),
        page.getByRole('button', { name: 'Download File' }).click(),
    ]);
    
    expect(download.suggestedFilename()).toContain('sample.txt');
    
    //Save file inside custom path
    //const downloadPath = 'downloads/sample.txt' - avoid hardcoding the file name.
    const downloadPath = "downloads/`${download.suggestedFilename()}`"; //dynamic name
    await download.saveAs(downloadPath);
    //Verifying the presence of downloaded in the folder
    const fileExists = fs.existsSync(downloadPath);
    expect(fileExists).toBeTruthy();

    //delete or clean up the file from the folder
    if (fileExists) {
        fs.unlinkSync(downloadPath);
    }

})


/* //Not working due to the hook beforeeach is opening the tab. 
test('Open PDF via browser context', async ({ browser }) => {

    const context = await browser.newContext();
    const page = await context.newPage();
    const [pdfPage] = await Promise.all(
        [
            await context.waitForEvent('page'),
            page.locator('button', { hasText: 'Open PDF' }).click(),
        ]);

    expect(pdfPage).toBeTruthy();
    await pdfPage.close();

}) */

test('Open PDF via page', async ({ page }) => {

    const [pdfPage] = await Promise.all(
        [
            page.context().waitForEvent('page'),
            page.locator('button', { hasText: 'Open PDF' }).click(),
        ]);
    expect(pdfPage).toBeTruthy();
    await pdfPage.close();

})


test.afterEach('Closing the Page', async ({ page }) => {
    await page.close();
});