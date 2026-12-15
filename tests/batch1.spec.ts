import {testcase}from '../fixtures/auth'


testcase('validation for webApp Page', async ({ page, auth }) => {
    testcase.setTimeout(60000); // Set the timeout to 60 seconds
   
    await page.getByTestId('nav-advanced-elements').click();

    const salary = await page.locator('#static-table tbody tr')
    .filter({ hasText: 'Michael Brown' })
    .locator('td')
    .nth(3)
    .innerText();

    console.log(salary);
    await page.waitForTimeout(2000) //hardwait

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

