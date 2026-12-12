import { test, expect } from '@playwright/test';
// @ts-ignore Node.js typings are not configured in this project.
import fs from 'fs';
//fs library is only for text files

test('Extracting data from tables', async ({ page }) => {

    //Webscrapping - means extracting data to external files from web pages
    const filePath = './testData/testdata.txt'

    //Clear the file if it already exists from previous run
    if(fs.existsSync(filePath)){
        fs.unlinkSync(filePath)
    }

    //Navigate to target website
    await page.goto("https://datatables.net/examples/core/basic_init/zero_configuration.html");
    const tableRowsLocator = page.locator('#example tbody tr');
    const nextButtonLocator = page.getByRole('link', { name: 'Next' });
    
   /*  if(tableRowsLocator.all.length!==0){
        //put everting inside this function, if you want to check no rows
    } */

    let hasNextPage = true;
    let pageCount = 1;

    while (hasNextPage) {
        //wait for the table rows to be visible on the current page
        await tableRowsLocator.first().waitFor({ state: 'visible' });
        console.log("Page Number====> ", pageCount);
        const rows = await tableRowsLocator.all();

        let pageDataString=`--- Page ${pageCount} ---\n`;
        for (const row of rows) {
            const cells = await row.locator('td').allInnerTexts();
            if (cells.length > 0) {
                //console.log(cells);
                pageDataString += cells.join(',')+'\n';
                console.log(pageDataString);
            }
        }
        fs.appendFileSync(filePath, pageDataString); //entering the data into file

        // check the visibulity of next button
        if (await nextButtonLocator.isVisible() && await nextButtonLocator.isEnabled()) {
            await nextButtonLocator.click();
            pageCount++;
            //await page.waitForTimeout(1000);
        }
        else {
            console.log("Reached end of the table")
            hasNextPage = false;
        }

    }


})