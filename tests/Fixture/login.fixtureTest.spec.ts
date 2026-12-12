import {test, expect} from './customFixture';

test('Navigate to page', async({page, appURL,testData})=>{
    await page.goto(appURL);
    await expect(page).toHaveTitle(/Swag Labs/);
    await page.locator("#user-name").fill(testData.userName);
    await page.getByPlaceholder("Password").fill(testData.password);
    await page.getByRole('button', {name:'Login'}).click();

});