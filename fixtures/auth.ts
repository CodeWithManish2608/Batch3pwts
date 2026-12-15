import{test as base}from '@playwright/test'


type Myfixture ={
    auth:any
}
export const testcase = base.extend<Myfixture>({
    auth: async({page}, use)=>
    {
        await page.goto(process.env.BASEURL);
        await page.getByPlaceholder('Admin').fill(process.env.USERNAME);
        await page.locator('#login-password').fill(process.env.PASSWORD);
        await page.locator('.login-submit').click()

        await use(page)
    }
})