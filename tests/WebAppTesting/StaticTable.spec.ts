import { test, expect } from '@playwright/test';

test('Validate static product table', async ({ page }) => {
    await page.goto("https://sdetqa.vercel.app/autoplay");

    //locating table, headers and rows
    const table = page.locator('table').first();
    const tableHeaders = table.locator('thead th');
    const tableRows = table.locator('tbody tr');

    console.log(await tableHeaders.count());
    console.log(await tableRows.count());

    //Verify row and cloumn count
    await expect(tableHeaders).toHaveCount(5);
    await expect(tableRows).toHaveCount(4);

    //Read all data from 3rd row
    //index 2-> 3rd row including header

    const thirdRow = tableRows.nth(2).locator('td');
    console.log(await thirdRow.allInnerTexts());

    await expect(thirdRow).toHaveText(['Keyboard', 'Electronics', '$79', '0', 'Out of Stock']);

    //Read all data from row 4 excluidng header
    const tabelData: string[][] = [];
    const rowCount = await tableRows.count();

    console.log(`Row \t Prodcut Name \t Category \t Price \t Stock \t Status `);
    for (let r = 0; r < rowCount; r++) {
        const cellValues = await tableRows.nth(r).locator('td').allInnerTexts();
        tabelData.push(cellValues);
        console.log(`Row ${r + 1}:`, cellValues);
    }
    console.log(`Particular Row Data:`, tabelData[1]);

    //Print all Product names
    const productNames = [];
    for(let r=0; r<tabelData.length; r++){
        //console.log(tabelData[r][0]);
        productNames.push(tabelData[r][0]);
    }
    console.log(productNames)
    expect(productNames).toEqual([ 'Laptop', 'Mouse', 'Keyboard', 'Monitor' ]);

    //Print product names, where stock is 0
    const outOfStock=[];
    for(let r=0; r<tabelData.length; r++){
        if (tabelData[r][3]==='0'){
            outOfStock.push(tabelData[r][0]);
        }
    }
    console.log(`Out Of Stock item is: ${outOfStock}`);
    expect(outOfStock).toEqual(['Keyboard']);

    //Print product names where status = "instock"

    const inStock=[];
    for (let r=0; r<tabelData.length; r++){
        if(tabelData[r][4]==='In Stock'){
            inStock.push(tabelData[r][0]);
        }
    }
    console.log(`The in-stock products are :`, inStock);
    expect(inStock).toEqual([ 'Laptop', 'Mouse', 'Monitor' ]);

    //Count no.of products "In-Stock" -> expected: 3
    //Count no.of products "Out-Of-Stock" -> expected: 0
    expect(outOfStock.length).toBe(1);
    expect(inStock.length).toBe(3);

    //Get the price of a specific product (eg, mouse)-> expected $29
    let mousePrice;
    for(let r=0;r<tabelData.length; r++){
        if(tabelData[r][0]==='Mouse'){
            mousePrice = tabelData[r][2];
        }
    }
    console.log(mousePrice);
    expect(mousePrice).toBe('$29');

    //Capture the value of each product and calculate the toal price:

    let totalPrice = 0;

    for(let i=0; i<tabelData.length; i++){
        totalPrice += Number(tabelData[i][2].replace('$', ''));
    }
    console.log(totalPrice);

})