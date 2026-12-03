import{test}from '@playwright/test'
import{loginPage}from '../pages/encapdemo'


test('exampke of encaps', async ({page})=>{


    const x = new loginPage(page)
    await x.dologin()

    console.log(x.usernam); 
    x.password = "HackedPassword123";
})