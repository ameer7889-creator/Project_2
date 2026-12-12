import {chromium } from '@playwright/test'

async function saveAdminStorage() {
    let browser = await chromium.launch({ headless: true });
    let context = await browser.newContext();
    let page = await context.newPage();

    //Login
    await page.goto('https://sdetqa.vercel.app/login_app');
    await page.getByRole('textbox', {name: 'username'}).fill('admin');
    await page.getByRole('textbox', {name: 'password'}).fill('admin123');
    await page.getByLabel(' 🍪 Cookie').check();
    //await page.getByLabel(' 💾 Local').check();
    await page.getByRole('button', {name:'Login'}).click();

    //await page.waitForSelector('text-Dashboard Welcome', {state:'visible'});
    await context.storageState({path: './storage-data/admin_data.json'});
    await context.close();

}

async function saveUserStorage() {
    let browser = await chromium.launch({ headless: true });
    let context = await browser.newContext();
    let page = await context.newPage();

    //Login
    await page.goto('https://sdetqa.vercel.app/login_app');
    await page.getByRole('textbox', {name: 'username'}).fill('testuser1');
    await page.getByRole('textbox', {name: 'password'}).fill('testuser123');
    await page.getByLabel(' 🍪 Cookie').check();
    //await page.getByLabel(' 💾 Local').check();
    await page.getByRole('button', {name:'Login'}).click();

    //await page.waitForSelector('text-Dashboard Welcome', {state:'visible'});
    await context.storageState({path: './storage-data/user_data.json'});
    await context.close()
}
//calling the fucntion
saveAdminStorage();
saveUserStorage();