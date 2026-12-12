import {test, expect} from '@playwright/test'

test('Common pop up overlay', async ({page})=> {
    await page.goto('https://sdetqa.vercel.app/autoplay.html');
    await page.locator('#PopUp').click();
    const popUpBox = page.locator('#inlinePopup');
    await expect(popUpBox).toBeVisible();
    await expect(popUpBox.getByRole('heading', {name:'Be always in touch' })).toBeVisible();

    await popUpBox.getByRole('link', {name: 'No, maybe next time'}).click();
    await expect(popUpBox).toBeHidden();
    




})