import{Page, BrowserContext, expect}from '@playwright/test'

export class windows{
    constructor(private page:Page){}

//page = parent window
//newWindow = child window

    async window1(context: BrowserContext)
    {
        const [newWindow] = await Promise.all([
            context.waitForEvent('page'),
            this.page.getByLabel('Open New Window').click() //parent window click 
        ])
        const headingOfwindow1 = newWindow.locator('#popup-heading')
        console.log(await headingOfwindow1.innerText()) //child window getting text
        newWindow.close();
        return newWindow
    }

    async newTab(context: BrowserContext)
    {
        const [newTab] = await Promise.all([
            context.waitForEvent('page'),
            this.page.getByRole('button', { name: 'Open New Tab' }).click()
        ])
        // await this.page.bringToFront();
        // await this.page.getByRole('link', { name: 'E-Commerce' }).click()
        
        const tabheadingMsg = newTab.locator('#tab-heading')
        console.log(await tabheadingMsg.innerText())
        newTab.close()
        return newTab
    }

    async multiWindow(context: BrowserContext)
    {

        await this.page.getByRole('button', { name: 'Open Multiple Windows' }).click()

        await expect.poll(async () => (context.pages()).length).toBe(4)
        
        const pages = context.pages()
        for(let i=0; i<pages.length; i++)
            {
                const page = pages[i];
                if(!page) continue
                console.log(await page.title())
            }
       
    }
}