// innerText() Vs textContent()
// innerText() method returns the visible text of an element, 
// textContent() returns the text content of an element, including hidden elements.

import { test } from '@playwright/test';

test("Comparing methods", async ({ page }) => {

    await page.goto('https://demowebshop.tricentis.com/');

    let products = page.locator('.product-title');   //6

    // innerText() Vs textContent()

    console.log(await products.nth(1).innerText()); //14.1-inch Laptop - exact text
    // Preferable to use innerText() over textContent() because it trims the text and removes extra spaces and new lines.
    
    console.log(await products.nth(1).textContent());// it will return junk or spaces

    const text=await products.nth(1).textContent();
    //console.log(text.trim()) //this throw error because as below
    //if you want to trim, 2 conditions must be satisified. 1. it should be not 'undefined', 2.not be 'null'

     if(text!==null && text!==undefined){
            console.log(text.trim())
     }
      //or you can simply write:
    console.log(text?.trim())

})

/*
?. (Optional Chaining)

The optional chaining operator (?.) checks whether text is not null or undefined before calling trim().

*/