import {test, expect} from '@playwright/test'

/* 
test("Title of the test case", async({page or browser or some other fixture})=> ){
steps 
}
*/

test("Verify title", async({page})=>{

    await page.goto("https://demowebshop.tricentis.com/")
    await expect(page).toHaveTitle("Demo Web Shop")

})


test('Codegen test', async ({ page }) => {
  await page.goto('https://demowebshop.tricentis.com/');
  await expect(page.getByRole('link', { name: 'Tricentis Demo Web Shop' })).toBeVisible();
  await expect(page.locator('body')).toContainText('Welcome to our store');
});