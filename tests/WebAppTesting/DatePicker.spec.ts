import { test, expect, Page } from '@playwright/test'

async function selectDate(page: Page, targetYear: string, targetMonth: string, targetDate: string, isFuture?: boolean) 
{
    while (true) {

        const currentMonth = await page.locator('.ui-datepicker-month').innerText();
        const currentYear = await page.locator('.ui-datepicker-year').innerText();

        if (currentMonth === targetMonth && currentYear == targetYear) {
            await page.locator('.ui-datepicker-calendar td', {hasText: targetDate}).first().click();
            break;
        }

        if (isFuture) {
            await page.locator('.ui-datepicker-next').click(); //Next button
        }
        else {
            await page.locator('.ui-datepicker-prev').click(); //Previous button
        }
    }

    //Select date
    /* const dates = await page.locator('.ui-datepicker-calendar td').all();

     for(const date of dates){
        const day = await date.innerText();
        if(day === targetDate){
            await date.click();
            break;
        }
    } */

   //await page.locator('.ui-datepicker-calendar td', {hasText: targetDate}).first().click(); // replaced inside if block
}


test('Date picker test', async ({ page }) => {
    await page.goto('https://sdetqa.vercel.app/autoplay.html')
    const dateInput = page.locator('#datepicker1');
    await expect(dateInput).toBeVisible();

    //Approach 1: Direclty set the date using fill()
    //await dateInput.fill("08/15/2026");

    //Approach 2. select date through calnedar
    //clicking on date picker
    await dateInput.click();

    //Target date(past/future)
    const targetYear = '2028';
    const targetMonth = 'November';
    const targetDate = '22';

    //select date from calendar
    //calling re-uable function to select date
    await selectDate(page, targetYear, targetMonth, targetDate, true);//futureDate = true, pasDate = false

    await expect(dateInput).toHaveValue('11/22/2028');


})