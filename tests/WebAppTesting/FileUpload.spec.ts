import {test, expect} from '@playwright/test';

test.beforeEach('Navigate to the File Upload page', async({page})=>{

    await page.goto('https://sdetqa.vercel.app/autoplay');
    await expect(page).toHaveURL(/autoplay/);
});

test('Single file upload', async({page})=>{
    const singleFileInput = page.locator('#singleFileInput');
    const uploadSingleButton = page.getByRole('button', {name: 'Upload Single File'});
    const uploadStatus = page.locator('#singleFileStatus');

    //upolaoding and veifying .txt file
    await singleFileInput.setInputFiles('uploads/ClassNotes.txt');
    await uploadSingleButton.click();
    await expect(uploadStatus).toHaveText(/Single file selected/);

     //upolaoding and veifying .pdf file
    await singleFileInput.setInputFiles('uploads/sample.pdf');
    await uploadSingleButton.click();
    await expect(uploadStatus).toHaveText(/Single file selected: sample.pdf/);
})

test('Multiple file uploads', async({page})=>{
    const multipleFileInput = page.locator('#multipleFilesInput');
    const uploadMultiButton = page.getByRole('button', {name: 'Upload Multiple File'});
    const multiUploadStatus = page.locator('#multipleFilesStatus');

    await multipleFileInput.setInputFiles(['uploads/ClassNotes.txt', 'uploads/sample.pdf', 
    'uploads/ClassNotes.txt']);
    await uploadMultiButton.click();
    await expect(multiUploadStatus).toHaveText(/Multiple files selected:/);
})

test.afterEach('Closing the Page', async({page})=>{
    await page.close();
});