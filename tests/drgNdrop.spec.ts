import{testcase}from '../fixtures/auth'
import{dd}from '../pages/dragNdrop'

testcase.describe('validation of dd & alerts', () => {
testcase('validation of dd', async({auth})=>{

    const x = new dd(auth)

    await x.drgNdrp()

})

testcase('Alerts Handling', async ({ auth }) => {

    await auth.getByTestId('nav-advanced-elements').click();

    //Simple Alert Event registration
    auth.once('dialog', async (a)=>{
        console.log(a.type())
        console.log(a.message())
        a.accept()
    })
    //Action
    await auth.getByLabel('Simple Alert').click();

   // Confirmation Alert Event registration
    auth.once('dialog', async (a)=>{
        console.log(a.type())
        console.log(a.message())
        a.dismiss()
    })    
    await auth.locator('#confirm-alert-btn').click();

    //Prompt Alert
    auth.once('dialog', async (a)=>{
        console.log(a.type())
        console.log(a.message())
        await auth.waitForTimeout(2000)
        a.accept('Manish')
    }) 
    await auth.getByTestId('prompt-alert-btn').click();
});

});