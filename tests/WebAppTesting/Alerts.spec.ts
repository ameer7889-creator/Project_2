import { test, expect } from '@playwright/test'

/* there are 3 types of dialogs, alert(), confirm(), prompt() dialogs/jsalerts
/By default, dialogs are auto-dismissed by Playwright, so you don't have to handle them.
However, you can register a dialog handler before the action that triggers the dialog to either 
dialog.accept() or dialog.dismiss() it.*/


test.describe('Handle dialogs/alerts', () => {

    test.beforeEach('Navigate to the web page', async ({ page }) => {
        await page.goto('https://sdetqa.vercel.app/autoplay.html');
        await expect(page.getByText('Autoplay')).toBeVisible();
    });

    test('Simple dialog test', async ({ page }) => {
        /*if you have one arugument use this single line
        page.on('dialog', dialog => dialog.accept());*/
        page.on('dialog', (dialog) => { //if you have muliplte arguments put them curly braces
            expect(dialog.type()).toBe('alert');
            expect(dialog.message()).toContain('Simple alert!');
            dialog.accept()
        });
        await page.getByRole('button', { name: 'Simple' }).click();

    });

    test('Confirm dialog test', async ({ page }) => {

        await page.goto('https://sdetqa.vercel.app/autoplay');
        page.on('dialog', dialog => {
            
            console.log(`Dialog message: ${dialog.message()}`);
            dialog.accept().catch(() => { });

        });
        await page.getByRole('button', { name: 'Confirm' }).click();
    });

    test('Prompt dialog test', async ({ page }) => {

        page.on('dialog', (dialog) => { //if you have muliplte arguments put them curly braces
            if(dialog.type()==='prompt'){
                dialog.accept('Welcome');
            }
            else if(dialog.type()==='alert'){
                dialog.dismiss();
            }
        });
        await page.getByRole('button', { name: 'Prompt' }).click();

    });





})