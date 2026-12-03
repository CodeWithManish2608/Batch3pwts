import{test}from '../fixtures/auth'
import{dd}from '../pages/dragNdrop'

test.describe('validation of dd & alerts', () => {
test('validation of dd', async({page,auth})=>{

    const x = new dd(page)

    await x.drgNdrp()

})

test('Alerts Handling', async ({ page, auth }) => {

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

});