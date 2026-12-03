import{Page, Locator}from '@playwright/test'

export class helper{
    constructor(private page: Page){}
//await page.getByPlaceholder('Hello@123', {exact:true}).fill('Hello@123');
    async fill(x:Locator, value:string)
    {
       
        await x.fill(value)
        console.log('username & password is filled')
    }

//await page.getByPlaceholder('Hello@123', {exact:true}).click()
    async click(x: Locator)
    {
        console.log('Login Button is clicking')
        await x.click();
        console.log('Login Button is clicked')
    }

    async TakeScreenshot(name: string)
    {
        await this.page.screenshot({
            path:`screenshots/${name}.png`,
            fullPage: true
        })
    }

}   