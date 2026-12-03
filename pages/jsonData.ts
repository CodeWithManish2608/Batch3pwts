import{Page}from '@playwright/test'
import data from '../testData/data.json'

export class json{
    constructor(private page:Page){}


    async useJsontestDataSets()
    {
         for(const userData of data)
    {

        await this.page.getByLabel('First Name').fill(userData.firstName);

        await this.page.getByLabel('Last Name').fill(userData.lastName);
 
        await this.page.getByPlaceholder('Enter your email').fill(userData.email);

        await this.page.getByTestId('password').fill(userData.password);

        await this.page.getByPlaceholder('Enter your feedback here...').fill(userData.feedback);

        await this.page.getByLabel('Submit Details').first().click();
    
    }
    }
}