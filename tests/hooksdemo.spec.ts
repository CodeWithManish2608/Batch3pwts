import{test, expect}from '@playwright/test'
import { afterEach } from 'node:test'
//Hooks
//beforeAll
//beforeEach
//afterEach
//afterAll

test.beforeAll(async()=>{
    console.log('Execution Started')

})
test.beforeEach(async({page})=>{
    console.log('I am beforeEach')
    await page.goto('https://automationpracticehubapp.netlify.app/')
    await page.getByRole('textbox', { name: 'Username' }).fill('Admin')
    await page.getByTestId('login-password').fill('Hello@123')
    await page.getByText('Sign In', { exact: true }).click()
    await expect(page.locator('#nav-basic-elements')).toBeVisible();
})
test.afterEach(async({page})=>{
    console.log('I am afterEach')
    await page.getByRole('button', { name: 'Logout' }).click()
})
test.afterAll(async ()=>{
    console.log('Execution is completed')
})

//Test case 

test('validation of form page', async({page})=>{
    await page.getByRole('textbox', { name: 'First Name' }).fill('John')
    await page.getByRole('textbox', { name: 'Last Name' }).fill('Jonny')
    await page.getByPlaceholder('Enter your email').fill('john@test.com')
    await page.getByPlaceholder('Enter your password').fill('Helo@1234')
    await page.getByRole('textbox', { name: 'Feedback' }).fill('I am good')
    await page.getByRole('button', { name: 'Submit Details' }).first().click()
    console.log('Test Validation is done')
})
