import{test}from '@playwright/test'
import{helper}from '../utils/uiHelper'
import { faker } from '@faker-js/faker'; 

test.describe('two tests', ()=>{
test('validation of form filling', {tag:'@Smoke'}, async ({page})=>{
        await page.goto('/')
        const h = new helper(page)
         
        await page.waitForLoadState('networkidle')
        const firstName = page.getByPlaceholder('Enter your first name')
        const lastName =  page.locator('#last-name')
        const email =  page.locator('#email')
        const formpassword =  page.getByLabel('Password')
        const feedback =  page.getByTestId('feedback')
        const submitButton = page.getByLabel('Submit Details')
        const validationMsg = page.getByTestId('submit-success-message')

        const randomFirstName = faker.person.firstName;
        const randomLastName = faker.person.lastName;
        const randomEmail = faker.internet.email;
        const randomPassword = faker.internet.password
        const randomFeedback = faker.commerce.productName

        await h.fill(firstName, randomFirstName('male'))
        await h.fill(lastName, randomLastName())
        await h.fill(email, randomEmail())
        await h.fill(formpassword, randomPassword())
        await h.fill(feedback, randomFeedback())
        await h.click(submitButton)
       

    })
test('validation of drag and drop @Regression', async ({page})=>{

      
        await page.getByRole('link', { name: 'Advanced Elements' }).click();
       
    })
})
