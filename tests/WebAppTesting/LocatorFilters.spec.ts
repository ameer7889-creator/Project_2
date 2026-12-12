import { test, expect } from '@playwright/test';

//describe is used to create a test suite
test.describe('Test suite_Locators with Filters', ()=>{

    const URL = "https://sdetqa.vercel.app/filters_practice"
    //beforeEach hook
test.beforeEach(async ({ page }) => {
    await page.goto(URL);
})

//1. filter using 'hasText'
test('1. Test using hasText filter type', async ({ page }) => {

    const product2 = page.getByRole('listitem').
        filter({ hasText: 'Product 2' }).
        getByRole('button', { name: 'Add to cart' });

    await expect(product2).toHaveCount(1);
    await product2.click();

})

//2. filter using 'hasNotText'
test('2. Test using hasNotText filter type', async ({ page }) => {

    const inStock =
        page.locator('.card').filter({ hasText: '🚫 Filter · hasNotText' }).
            getByRole('listitem').filter({ hasNotText: 'Out of stock' });
    await expect(inStock).toHaveCount(3);

    //same test using index
    /* const instock1 = page.locator('card').nth(1).
    getByRole('listitem').filter({hasNotText:'Out of stock'});

    await expect(instock1).toHaveCount(3); */
})

test('3. Find items using "InStock" text as filter', async ({ page }) => {
    const inStock = page.locator('.card').nth(1).
        getByRole('listitem').filter({ hasText: 'In stock' });

    await expect(inStock).toHaveCount(3);
})

test('4. Verify elements using "data-testID"', async ({ page }) => {

    //locate elements using data-testId
    const apple = page.getByTestId('apple');
    const banana = page.getByTestId('banana');
    const orange = page.getByTestId('orange')

    //verify visibility of the elements
    await expect(apple).toBeVisible();
    await expect(banana).toBeVisible();
    await expect(orange).toBeVisible();

    //Verify textv content 

    await expect(apple).toContainText('apple');
    await expect(banana).toContainText('banana');
    await expect(orange).toContainText('orange');

})

test('5. Count all elements with test Ids', async ({ page }) => {

    //get all elements having 'data-testid'
    const allElements = page.locator('[data-testid]');

    //accessing different positions
    const firstElement = await allElements.first().innerText();
    const lastElement = await allElements.last().innerText();
    const thirdElement = await allElements.nth(2).innerText();

    await expect(allElements).toHaveCount(5);
    console.log("The fruits are...", firstElement, lastElement, thirdElement);
})

test('6. Find "Say goodbye" button for john', async ({ page }) => {

    // find "john" -> then find "say goodbye" button inside it
    const goodbye = page.getByRole('listitem').filter({ hasText: 'John' }).
        getByRole('button', {name: 'Say goodbye'});
    
    await expect(goodbye).toBeVisible();
    await expect(goodbye).toHaveText('Say goodbye');
})

test('7. Find "Say hello" button for mary', async({page})=>{
    
    const hello = page.getByRole('listitem').filter({hasText:'👤 Mary'}).
        getByRole('button',{name:'Say hello'});

    await expect(hello).toBeVisible();
    await expect(hello).toHaveText('Say hello');

})

//Matching multiple locators using .and()
//Find subscribe button using multiple locators
// role = button and have title 'subscribe'

test('8. Find subscribe button using multiple conditions', async({page})=>{

    const subscribeButton = page.getByRole('button') //condition 1
        .and(page.getByTitle('Subscribe', {exact:true})); //condition 2
    
    console.log("Subscribe buttons count:", await subscribeButton.count());

    await expect(subscribeButton).toHaveCount(2);
    await expect(subscribeButton.first()).toBeVisible();
    await expect(subscribeButton.last()).toBeVisible();

})
test('9. Find "detials" for Done tasks', async ({page})=>{
    const doneDetails = page.getByRole('listitem').filter({hasText: 'done'})
        .getByRole('button', {name: 'details'});
    
    await expect(doneDetails.first()).toBeVisible();
    await expect(doneDetails).toHaveCount(2);

})

test('10. Verify stock status count', async({page})=>{

    const inStock = page.getByRole('listitem').filter({hasText:'In stock'});
    const outOfStock = page.getByRole('listitem').filter({hasText:'Out of stock'});

    await expect(inStock).toHaveCount(3);
    await expect(outOfStock).toHaveCount(2);

})

//afterAll hook
test.afterAll(async ({ browser }) => {
    await browser.close();
})

})
