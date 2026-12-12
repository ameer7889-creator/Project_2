import { test, expect } from '@playwright/test'

const url = 'https://sdetqa.vercel.app/autoplay';
test.describe('Handling Dropdowns', async () => {

    test.beforeEach(async ({ page }) => {

        await page.goto(url);
        await expect(page.getByText('AutoPlay')).toBeVisible();
    })

    test('1. Verify single select dropdowns', async ({ page }) => {
        //Use css instead of built-in elements when locating a group of elements
        const country = page.locator('#country');
        await expect(country).toBeVisible();

        //veerify default selected value
        await expect(country).toHaveValue('india');

        //Three ways to select the option from dropdown
        //1. using label
        //2. using attribute if available in the DOM
        //3. using index

        //selectOption() --> selects option from the dropdown
        //select by visible label - preferrable method
        await country.selectOption({ label: 'USA' });
        //await county.selectOption('USA);//this is also label and it works
        await expect(country).toHaveValue('usa');

        //Selecting by value
        await country.selectOption({ value: 'uk' });
        await expect(country).toHaveValue('uk');

        //Selecting by Index - not recommended
        await country.selectOption({ index: 3 });
        await expect(country).toHaveValue('germany');

        //Selecting by a combination of value and label
        await country.selectOption({ label: 'France', value: 'france' });
        await expect(country).toHaveValue('france');

        //Approach1 - Verifying the count using locator chaining 
        const countryOptions = country.locator('option'); //locator chaining 
        await expect(countryOptions).toHaveCount(5);

        //Approach2 - Verifying the count using css locator 
        const countryOption = page.locator('#country option');//Css locator
        await expect(countryOption).toHaveCount(5);

        //Approach3
        const dropdownCount = await page.locator("#country option").count();
        expect(dropdownCount).toBe(5);

        //Verifying specific country present
        //allTextContents() - returns the text of the element
        //allInnerText() - returns the text along with special characters

        const countryText = await countryOptions.allTextContents();
        expect(countryText).toContain('France')

        //printing all texts using for of loop
        for (const option of countryText) {
            console.log(option);
        }
        //Jquery dropdowns - select dropdowns
        //Bootstrap dropdowns - usually div tags
    });

    test('2. Verify Multi select dropdown', async ({ page }) => {

        const colorSelect = page.locator('#colors');
        await expect(colorSelect).toBeVisible();

        //select multiple options by label
        await colorSelect.selectOption([{ label: 'Red' }, { label: 'Green' }, { label: 'Yellow' }]);

        // Select multiple options by values
        await colorSelect.selectOption([{ value: 'red' }, { value: 'green' }, { value: 'yellow' }]);

        // Select multiple options by index
        await colorSelect.selectOption([{ index: 0 }, { index: 2 }, { index: 3 }]);

        await expect(colorSelect).toHaveValues(['red', 'green', 'yellow']);

    });

    test('3. Sorted dropdown should already be in alphabetical order', async ({ page }) => {
        const fruitList = await page.locator('#sorted option').allTextContents();
        //const fruitList = await page.locator('#colors option').allTextContents();

        console.log("Fruits in the list:", fruitList);

        //Original array
        const orginalList = fruitList;
        console.log("Original list:", orginalList);

        //Sort the original list
        const sortedList = [...fruitList].sort(); //using [spread] operator - we can only duplicate list, but not original
        console.log("sorted List:", sortedList)

        //comparing Original and Sortedlist
        expect(orginalList).toEqual(sortedList);

    });
});