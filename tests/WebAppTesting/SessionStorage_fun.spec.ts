import { chromium } from '@playwright/test'
import fs from 'fs'

async function saveAdminSessionStorage() {
    let browser = await chromium.launch({ headless: false });
    let context = await browser.newContext();
    let page = await context.newPage();

    //Login
    await page.goto('https://sdetqa.vercel.app/login_app');
    await page.getByRole('textbox', { name: 'username' }).fill('admin');
    await page.getByRole('textbox', { name: 'password' }).fill('admin123');
    await page.getByLabel(' ⏳ Session').check();
    //await page.getByLabel(' 💾 Local').check();
    await page.getByRole('button', { name: 'Login' }).click();
    
    //Capture session storage data
    const sessionStorageData = page.evaluate(() => {
        return sessionStorage;
    })
    fs.writeFileSync('./storage-data/adminSession_Data.json',
        JSON.stringify(sessionStorageData));
    
    console.log("admin session storage captured......")
    await page.waitForTimeout(2000)
    await browser.close();

}

async function saveUserSessionStorage() {
    let browser = await chromium.launch({ headless: false });
    let context = await browser.newContext();
    let page = await context.newPage();

    //Login
    await page.goto('https://sdetqa.vercel.app/login_app');
    await page.getByRole('textbox', { name: 'username' }).fill('testuser1');
    await page.getByRole('textbox', { name: 'password' }).fill('testuser123');
    await page.getByLabel(' ⏳ Session').check();
    //await page.getByLabel(' 💾 Local').check();
    await page.getByRole('button', { name: 'Login' }).click();
    
    //Capture session storage data
    const sessionStorageData = page.evaluate(() => {
        return sessionStorage;
    })
    fs.writeFileSync('./storage-data/userSession_Data.json',
        JSON.stringify(sessionStorageData));
    
    console.log("user session storage captured......")
    await page.waitForTimeout(2000)
    await browser.close();

}

//calling the fucntion
saveAdminSessionStorage();
saveUserSessionStorage ();