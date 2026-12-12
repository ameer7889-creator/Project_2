import { test, expect } from "@playwright/test";
const pageURL = "https://sdetqa.vercel.app/autoplay";

test.describe('Data Entry Form Validations', () => {

    test.beforeEach(async ({ page }) => {

        await page.goto(pageURL);
        await expect(page.getByText('AutoPlay')).toBeVisible();

    });

    //1. Page load validation
    test('1. Page load validation', async ({ page }) => {

        //1. Open the URL and verify page is loaded
        await expect(page).toHaveURL(pageURL);
        //2. Verify the AutoPlay heading is visble
        await expect(page.getByText('AutoPlay')).toBeVisible();


    })

    //2. Input field validations
    test('2. Input field validations', async ({ page }) => {
        const name = page.getByLabel("Full name");
        const email = page.getByLabel('Email');
        const phone = page.getByLabel('Phone');
        const address = page.getByLabel('Address');

        //verifying above feilds visible and enabled
        await expect(name).toBeVisible();
        await expect(name).toBeEnabled();

        //Verify 'maxlength' attribute 
        await expect(name).toHaveAttribute('maxlength', '15');

        //Enter and verify the fullname and value
        await name.fill("Ameer Shaik");
        await expect(name).toHaveValue("Ameer Shaik");

        //Verify email field is visible and accept a vlaue
        await expect(email).toBeVisible();
        await email.fill("tester@example.com")
        await expect(email).toHaveValue("tester@example.com");

        //Verify phone field is visible and accept a vlaue
        await expect(phone).toBeVisible();
        await phone.fill("+91 9876543210")
        await expect(phone).toHaveValue("+91 9876543210");

        //Verify address field is visible and accept a vlaue
        await expect(address).toBeVisible();
        await address.fill('123 ABC street \n Hyderabad, India'); // \n is a built in feature in JS/TS to enter value in the second line
        await expect(address).toHaveValue('123 ABC street \n Hyderabad, India');

        //await page.waitForTimeout(2000);//wait for timeout to view the execution
    })

    // 3. Radio button validations
    test('3. Radio buttons(gender) Validations', async ({ page }) => {
        const male = page.getByLabel('Male', { exact: true });
        const feMale = page.getByLabel('Female', { exact: true });

        //Verify the above elements
        await expect(male).toBeVisible();
        await expect(feMale).toBeVisible();

        //Select female radio but and verify
        await feMale.check();

        await expect(feMale).toBeChecked(); //verifying checked
        await expect(male).not.toBeChecked();// verifying not checked

    })
    // 4. Checkbox validations
    test('4. Checkbox Validations', async ({ page }) => {

        const sundayBox = page.getByLabel('Sun');
        //Select Sunday
        await sundayBox.check();
        //sundayBox.setChecked(true);// true - check, false - uncheck (anothey way of selecting checkbox apart from check
        await expect(sundayBox).toBeChecked();

        //Select all checkboxes from (Mon - Sun)
        const allDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', "Fri", "Sat"];

        // Retrieving vlaues using map()
        const allCheckboxes = allDays.map((day) => {          //retrieving all the locators of day checkboxes
            return page.getByLabel(day)
        })

        /*for(const checkbox of allCheckboxes){   //iterating and selecting each and every checkbox
            await checkbox.check();
            await expect(checkbox).toBeChecked();
        } */

        /* //using For..of loop without tradtional
        for(const day of allDays){
           const checkbox = page.getByLabel(day);
           checkbox.check();
           await expect(checkbox).toBeChecked();
        } */

        //using traditonal for loop
        for (let i = 0; i < allDays.length; i++) {
            let dayCheckBox = page.getByLabel(allDays[i]);
            dayCheckBox.check();
            await expect(dayCheckBox).toBeChecked();

        }

        //unchecking fri, sat and sun and Verify
        for (const day of ['Fri', 'Sat', 'Sun']) {
            const checkbox = page.getByLabel(day);
            checkbox.uncheck();
            await expect(checkbox).not.toBeChecked();
        }

        //Toggle all checkboxes Chekced -> Unchecked, Unchecked -> Checked

        for (const day of allDays) {
            const checkbox = page.getByLabel(day);
            if (await checkbox.isChecked()) {
                await checkbox.uncheck();
            }
            else {
                await checkbox.check();
                await expect(checkbox).toBeChecked();
            }
        }

        //select checkboxes using index (1,3,6 -> Tue, Thu, Sun)
        const index = [1, 3, 6];
        for (const i of index) {
            await allCheckboxes[i].check();
            await expect(allCheckboxes[i]).toBeChecked();
        }

        //select check with with label 'Fri'
        const friDayCheckbox = page.getByLabel('Fri');
        await friDayCheckbox.check();
        await expect(friDayCheckbox).toBeChecked();
    });

    //5. Submit button validation
    test('5. Submit button validation', async ({ page }) => {
        const submit = page.getByRole('button', { name: 'Submit' }).first();//captur first submit button

        //Submit button visibility checking
        await expect(submit).toBeVisible();

        //click on Submit button
        await submit.click();

        //Verify enabled and clickable
        await expect(submit).toBeEnabled();

    });
    //6. Additonal (field level functional validations)
    test('6. Additonal - field level functional validations', async ({ page }) => {
        const name = page.getByLabel("Full name");
        const email = page.getByLabel('Email');
        const phone = page.getByLabel('Phone');
        const address = page.getByLabel('Address');
        const submit = page.getByRole('button', { name: 'Submit' }).first();
        const errorMsg = page.locator('#formErrors');

        //filling no data and clicking on submit button
        await name.fill('');
        await email.fill('');
        await phone.fill('');
        await address.fill('');

        await submit.click();

        await expect(errorMsg).toBeVisible();
        await expect(errorMsg).toContainText('Please fix the following:');
    });
    //7. Enter invalid email format ---> error msg should be seen
    test('7. invalid email format, error msg should be seen', async ({ page }) => {
        const email = page.getByLabel('Email');
        const submit = page.getByRole('button', { name: 'Submit' }).first();
        const errorMsg = page.locator('#formErrors');

        await email.fill('invalid-email-format');
        await submit.click();

        await expect(errorMsg).toBeVisible();
        await expect(errorMsg).toContainText('Please enter a valid email address.');

    });

    //8.Enter morethan 15 characters in name field, input should be restricted
    test('Fullname input should restrict morethan 15 characters', async ({ page }) => {
        const name = page.getByLabel('Full Name');
        await name.fill('wedagashhdbedf16');
        await expect(name).toHaveValue('wedagashhdbedf1');
        await expect(name).toHaveValue(/.{15}/); //verifying with regular expression
    });
    //9. Enter alphabets in Phone number field
    test('Phone number field should restric laphabets', async ({ page }) => {
        const phone = page.getByLabel('Phone');
        await phone.fill('12fsnfjf2154g454rttr');
        await expect(phone).toHaveValue(/^[^A-Za-z]*$/);
    });
});

//Regular expresion
/*
1. / ... /
These are just delimiters used in many languages (like JavaScript) to define a regex.

2. ^ (Start anchor) : Ensures the match starts from the beginning of the string

3. [^A-Za-z]
This is a negated character class
A-Za-z → all uppercase and lowercase English letters
[^A-Za-z] → anything that is NOT a letter

✅ Matches:

Digits (0-9)
Symbols (@ # $ %)
Spaces
Special characters

❌ Does NOT match:

A–Z
a–z

*/
