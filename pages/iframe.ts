import{Page}from '@playwright/test'


export class iframe{
    constructor(private page:Page){

        
    }

    async iframeSection(){
        await this.page.getByRole('link', { name: 'Advanced Elements' }).click()

        const frame = this.page.getByTestId('iframe-section').contentFrame()
        await frame.getByTestId('iframe-input').fill('Hello World')
        await frame.getByTestId('iframe-submit').click()
    }

    async nestedIframeSection(){
        const parentFrame = this.page.frameLocator('#parent-iframe')
        const childFrame = parentFrame.frameLocator('#child-iframe')
        await childFrame.getByPlaceholder('Type in child iframe...').fill('Hello Nested Iframe')
        await childFrame.getByTestId('child-iframe-submit').click()

    }


}
