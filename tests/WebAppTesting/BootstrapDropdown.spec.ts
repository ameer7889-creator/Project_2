import {test, expect} from '@playwright/test';

const pageURL = "https://opensource-demo.orangehrmlive.com/web/index.php/auth/login";

test('Bootstrap dropdown', async ({page})=>{
    //open browser and launch the portal
    await page.goto(pageURL);
    //Verify the title of page 
    await expect(page.getByRole('heading', {name:'login'})).toBeVisible();

    //Enter username and verify
    await page.locator('input[name="username"]').fill("Admin");
    await expect(page.locator('input[name="username"]')).toHaveValue('Admin');
    
    //Enter password and verify
    await page.locator('input[name = "password"]').fill('admin123');
    await expect(page.locator('input[name = "password"]')).toHaveValue('admin123');
    //Click login button
    await page.locator('button[type="submit"]').click();
    await expect(page.getByRole('link',{name: 'PIM'})).toBeVisible();
    //Click PIM
    await page.getByRole('link',{name: 'PIM'}).click();
    //Click on Job title dropdown(Bootstrap/hidden dropdown)
    const jobDropDown = page.locator('form i').nth(2);
    await jobDropDown.click();
    //capturing and checking job dropdown options are visible
    const jobOptions = page.locator('div[role="listbox"] span');
    await expect (jobOptions.first()).toBeVisible();
    //Count number of options
    const count = await jobOptions.count();
    console.log("The number of Jobs:", count);
    //Get the text of all options
    const jobText = await jobOptions.allTextContents();
    console.log("The job options are:", jobText);

    //Iterate through each and every option and print

    for(let i=0; i<count; i++){
        const options = jobOptions.nth(i);
        const optionText = await options.textContent();
        console.log(optionText);

        if(optionText === 'Automaton Tester'){
            options.click();
            break;
        }   
    }

    //Verification
    await expect(page.locator('.oxd-select-text-input').nth(2)).toHaveText('Automaton Tester');

    

})