import { expect, test } from '@playwright/test';

//test.describe.configure({mode:'serial'})

test('Login as Admin and check Password', async({browser})=>{
    const adminContext = await browser.newContext({storageState:'./PlaywrightProject_2/storage-data/admin_data.json'});
    const page = await adminContext.newPage();
    await page.goto('https://sdetqa.vercel.app/login_app');

    await expect(page.getByText(' Dashboard Welcome', {exact:true})).toBeVisible();
    await expect(page.locator('#displayUser')).toContainText('admin');
    await adminContext.close();

});


test('Login as User and check Password', async({browser})=>{
    const adminContext = await browser.newContext({storageState:'./PlaywrightProject_2/storage-data/user_data.json'});
    const page = await adminContext.newPage();
    await page.goto('https://sdetqa.vercel.app/login_app');

    await expect(page.getByText(' Dashboard Welcome', {exact:true})).toBeVisible();
    await expect(page.locator('#displayUser')).toContainText('testuser1');
    await adminContext.close();

});