import{test}from '@playwright/test'

test('verify available links', async ({page})=>{
    
    await page.goto('https://automationpracticehubapp.netlify.app/');
    await page.getByRole('textbox', { name: 'Username' }).fill('Admin')
    await page.getByTestId('login-password').fill('Hello@123')
    await page.getByText('Sign In', { exact: true }).click();
    
    await page.waitForTimeout(2000)
    const linksCount = await page.locator('a').count();

    console.log(linksCount)
})