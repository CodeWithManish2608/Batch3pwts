import {Page}from '@playwright/test'

export class loginPage{
    constructor(private page: Page){}

    private usernam: string = 'Admin'
    private password: string = 'Hello@123'


    async dologin()
    {
        await this.page.goto('https://automationpracticehubapp.netlify.app/');
        await this.page.getByPlaceholder('admin').fill(this.usernam);
        await this.page.getByPlaceholder('Hello@123', {exact:true}).fill(this.password);
        await this.page.getByText('Sign In', {exact: true}).click()
    }
}
