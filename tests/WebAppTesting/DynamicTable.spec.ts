import {test, expect} from '@playwright/test';

test.describe("Dynamic Table", ()=>{

    test.beforeEach('Naviagte to the FileUpload Page', async({page})=>{
        await page.goto("https://sdetqa.vercel.app/autoplay.html");
        await expect(page.getByText('Autoplay')).toBeVisible();
    })

    //Objective: Verify Chrome CPU load in the table matches the value in the red label
    test('Test Case 1: Chrome CPU Load Validation', async({page})=>{
        const rows = await page.locator('#taskTable tbody tr').all(); //all() method returns a locator into an array of locators
        expect(rows.length).toBeGreaterThan(0);

        let actualCPULoad='';
        for(const row of rows){
            const processName = await row.locator('td').nth(0).innerText();
            if(processName==='Chrome'){
                actualCPULoad = await row.locator('td', {hasText: '%'}).innerText();
                console.log(actualCPULoad);
                const expectedCPULoad = await page.locator('strong.chrome-cpu').innerText();
                console.log(expectedCPULoad);
                expect(actualCPULoad).toBe(expectedCPULoad);
                break;

            }
        }
        //Validate CPU format
        expect(actualCPULoad).toContain('%');

        //Validate label 8.5% is visible or not
        const label = page.locator('strong.chrome-cpu')
        await expect(label).toBeVisible();

        //Final Validation
        await expect(label).toContainText(actualCPULoad);

    })
    
    //Objective: Verify Firefox memory usage in the table matches the value in the blue label
    test('Test Case 2: Firefox Memory Usage Validati', async({page})=>{
        //locator --> array[locator]
        const rows = await page.locator('#taskTable tbody tr').all();
        expect(rows.length).toBeGreaterThan(0);

        let actualMemoryUsage='';

        for(const row of rows){
            const processName = await row.locator('td').nth(0).innerText();
            if(processName==='Firefox'){
                actualMemoryUsage = await row.locator('td', {hasText:/MB$/}).innerText();
                console.log(actualMemoryUsage);
                const expectedMemoryUsage = await page.locator('strong.firefox-memory').innerText();
                console.log(expectedMemoryUsage);
                expect(actualMemoryUsage).toBe(expectedMemoryUsage);
                break;

            }
        }
        expect(actualMemoryUsage).not.toBe('');
        expect(actualMemoryUsage).toContain('MB');

        const label = page.locator('strong.firefox-memory');
        await expect(label).toBeVisible();
        await expect(label).toContainText(actualMemoryUsage);

    })

})