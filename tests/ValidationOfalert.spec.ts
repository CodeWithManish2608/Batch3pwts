import{test, expect, Page}from '@playwright/test';

async function openURL(page: Page)
    {
        const url = 'https://automationpracticehubapp.netlify.app/';
        await page.goto(url);
    }

test('Login Page', async ({ page }) => {
    test.setTimeout(60000); // Set the timeout to 60 seconds
    openURL(page)

    await expect(page).toHaveTitle('You Can Do it')
    const heading = page.locator('.login-heading')
    await expect(heading).toBeVisible();

    await page.getByPlaceholder('Admin').fill('Admin');
    await expect(page.getByPlaceholder('Admin')).toHaveValue('Admin');

    await page.locator('#login-password').fill('Hello@123');
    await expect(page.locator('.login-submit')).toBeEnabled();


    const loginButton = page.locator('.login-submit');
    await loginButton.waitFor({state:'visible'});
    await loginButton.click();    

    await page.getByTestId('nav-advanced-elements').click();

    //Simple Alert Event registration
    page.once('dialog', async (a)=>{
        console.log(a.type())
        console.log(a.message())
        a.accept()
    })
    //Action
    await page.getByLabel('Simple Alert').click();

   // Confirmation Alert Event registration
    page.once('dialog', async (a)=>{
        console.log(a.type())
        console.log(a.message())
        a.dismiss()
    })    
    await page.locator('#confirm-alert-btn').click();

    //Prompt Alert
    page.once('dialog', async (a)=>{
        console.log(a.type())
        console.log(a.message())
        await page.waitForTimeout(2000)
        a.accept('Manish')
    }) 
    await page.getByTestId('prompt-alert-btn').click();
});

