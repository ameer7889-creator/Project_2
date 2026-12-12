/*
Keyboard methods:
insertText /type

down
press
up

keyboard.press

await page.keyboard
*/

import { test, expect } from '@playwright/test';

test.beforeEach(async ({ context }) => {
    await context.grantPermissions(['clipboard-read', 'clipboard-write']);
});

test('keyboard actions', async ({ page }) => {

    await page.goto("https://gotranscript.com/text-compare");

    const input1 = page.locator("textarea[name='text1']");
    const input2 = page.locator("textarea[name='text2']");

    //1) focus on the first text area
    await input1.focus();

    //2) providing the text
    await page.keyboard.type("Welcome"); //type() - enters character by character

    //3) Ctrl +A  --> Select the text from input 1
    await page.keyboard.press('ControlOrMeta+A');

    //4) Ctrl +C  -->  copy the text from input1
    await page.keyboard.press('ControlOrMeta+C');

    //5) Tab --> navigate to input2
    await page.keyboard.press('Tab');
    await input2.focus();

    //6) Ctrl +V  -->  Paste the text into input2
    await page.keyboard.press('ControlOrMeta+V');

    await expect(input2).toHaveValue("Welcome");
});

test('keyboard actions2', async ({ page }) => {

    await page.goto("https://gotranscript.com/text-compare");

    const input1 = page.locator("textarea[name='text1']");
    const input2 = page.locator("textarea[name='text2']");

    //1) focus on the first text area
    await input1.focus();

    //2) providing the text
    await page.keyboard.insertText("Welcome"); //insertText() - enters data one shot

    //3) Ctrl +A  --> Select the text from input 1
    await page.keyboard.press('ControlOrMeta+A');

    //4) Ctrl +C  -->  copy the text from input1
    await page.keyboard.press('ControlOrMeta+C');

    //5) Tab --> navigate to input2
    await page.keyboard.press('Tab');
    await input2.focus();

    //6) Ctrl +V  -->  Paste the text into input2
    await page.keyboard.press('ControlOrMeta+V');

    await expect(input2).toHaveValue("Welcome");
});

test.afterEach('Teardown', async({page})=>{
    await page.close();

})