import {test, expect} from "@playwright/test"

test('PLaywright Locators test', async({page})=>{

    //1. getByRole() - used for actionable elements
    await page.goto("https://sdetqa.vercel.app/pw-locators-demo-app");
    const projectLink = page.getByRole('link', {name:'Projects'});
    await expect(projectLink).toBeVisible();
    await page.getByRole("button", {name:'Sign In'}).click();
    
    //2. getByText() - non interactive elements such as text - exact match /exact string

    const text = page.getByText('Welcome, John! 👋', {exact:true});
    await expect(text).toBeVisible();

    //3. getByLabel() - label based locators like a form. ideal fofr form fields with visible text
    const email = page.getByLabel('Email Address'); 
    await expect(email).toBeEnabled();
    await email.fill("abc.123@gmail.com");

    //4.getByPlaceholder() - locate an input by placeholder text
    //best for inputs without a label but having a placeholder
    const placeholderText = page.getByPlaceholder('Tell us about yourself...');
    await expect(placeholderText).toBeVisible();
    await placeholderText.fill('Locators practice');

    //5.getByAltText() - useful for images which have alttext or img tag
    await expect(page.getByAltText('Playwright logo')).toBeVisible();

    //6. getByTitle() - used to locate the elements have title
    const failedRuns = page.getByTitle('Tests failed today');
    await expect(failedRuns).toContainText('217'); //partial text match
    await expect(failedRuns).toHaveText('217Failed'); //exact text match

    //7. getByTestID() - locate elements using data-testID attribute
    //when to use: When text or role based locators are unstable or not suitable
    const proPlan = page.getByTestId("product-card-pro");
    await expect(proPlan).toBeVisible();
    await proPlan.click();

    /* syntax for has attribute with locator. this is applicable only for 'has'
    page.getByRole('listitem').filter({has: page.getByRole('heading', {name:'product 2'})}).
    getByRole('button', {name:'add to cart'}).click(); 

    //putting assertion on above statement as shown below:
    
    await expect(page.getByRole('listitem').filter({has: page.getByRole('heading',{name:'Product2'})})).
    toHaveCount(1);
    
    => locator chaining is not allowed inside 'filter'

    page.getByRole('listitem').filter({hasText:'Product 1'}).getByRole("button", {name:'Add to Cart'});
    */



})