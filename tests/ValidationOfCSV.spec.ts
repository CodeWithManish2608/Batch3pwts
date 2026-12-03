import{test}from '../fixtures/auth'
import{readCSV} from '../utils/csvRead'
import path from 'path'

const csvData = readCSV(
    path.join(__dirname, '../testData/formData.csv')
);

test('validation with CSV', async({page, auth})=>{

    test.setTimeout(60000)
    for(const userData of csvData)
    {

        await page.getByLabel('First Name').fill(userData.firstName);

        await page.getByLabel('Last Name').fill(userData.lastName);
 
        await page.getByPlaceholder('Enter your email').fill(userData.email);

        await page.getByTestId('password').fill(userData.password);

        await page.getByPlaceholder('Enter your feedback here...').fill(userData.feedback);

        await page.getByLabel('Submit Details').first().click();
    
    }
})


