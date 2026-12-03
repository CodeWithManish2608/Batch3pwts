import{test, expect, Page}from '@playwright/test';
import { PassThrough } from 'node:stream';

async function openingPage(x:Page)
{
    await x.goto('https://automationpracticehubapp.netlify.app/');
     
}

test('Alert verification Page', async ({ page }) => {
    test.setTimeout(60000);
    openingPage(page);
    const heading = page.locator('.login-heading')
    //await expect(heading).toBeVisible();
   
    await page.getByPlaceholder('admin').fill('Admin');
    await expect(page.getByPlaceholder('Admin', {exact:true})).toHaveValue('Admin');

    await page.getByPlaceholder('Hello@123', {exact:true}).fill('Hello@123');

   // await page.waitForTimeout(2000)
   // await page.waitForEvent('load')
   // await page.waitForLoadState('domcontentloaded')

    const loginButton =  page.getByText('Sign In', {exact: true})
    await loginButton.waitFor({
        state: 'visible',
        timeout: 5000
    })

    await expect(loginButton).toBeEnabled();
    await loginButton.click();

    await page.getByTestId('nav-advanced-elements').click();

   

   const simpleAlertbutton =  page.getByLabel('Simple Alert')
    page.once('dialog', async (dialog)=> 
    { 
        await dialog.accept();
    })
   await simpleAlertbutton.click();
    

   const confirmationAlertbutton = page.getByTestId('confirm-alert-btn')
   page.once('dialog', async (dialog)=>
   {
        console.log(dialog.type())
        console.log(dialog.message())
        await dialog.dismiss();
   })

   await confirmationAlertbutton.click();
    

   const PromptAlertButton = page.getByText('Prompt Alert')
   page.once('dialog', async(dialog)=>
    {
        console.log(dialog.type())
        console.log(dialog.message())

        await dialog.accept('Manish')
   })
   await PromptAlertButton.click();
    await page.locator('.nav-div').locator(("//input[contains(@id, 'name')]")).locator("//tagName(@id='ab')").click();
});
