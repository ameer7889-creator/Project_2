import {test as base, expect} from '@playwright/test';

type MyFixtures={
    appURL:string;
    testData:{
        userName:string;
        password:string;
    };
};

export const test = base.extend<MyFixtures>({
    appURL: async({page}, use)=>{
        await use('https://www.saucedemo.com/');
        
    },
    testData: async({page}, use)=>{
        await use({
            userName: "standard_user",
            password: "secret_sauce"
        });
        await page.close();
    }

});
export{expect} from '@playwright/test'
