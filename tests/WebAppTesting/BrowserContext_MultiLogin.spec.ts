import{test, chromium} from '@playwright/test';

test('Browser context for multiple users', async()=>{

    const browser = await chromium.launch();
    //Admin context
    const adminContext = await browser.newContext();
    const adminPage = await adminContext.newPage();

    //Customer context
    const customerContext = await browser.newContext();
    const customerPage = await customerContext.newPage();

    //Login as Admin
    await adminPage.goto('https://www.saucedemo.com/');
    await adminPage.locator('#user-name').fill('standard_user');
    await adminPage.locator('#password').fill('secret_sauce');
    await adminPage.locator('#login-button').click();

    //login as customer
    await customerPage.goto('https://www.saucedemo.com/');
    await customerPage.locator('#user-name').fill('visual_user');
    await customerPage.locator('#password').fill('secret_sauce');
    await customerPage.locator('#login-button').click();

    await adminContext.close();
    await customerContext.close();

    await browser.close();

})