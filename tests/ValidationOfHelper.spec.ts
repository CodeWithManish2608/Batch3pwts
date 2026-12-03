import{test}from '@playwright/test'
import {helper}from '../utils/uiHelper'

test('validation with helper class', async ({page})=>{
    
    const h = new helper(page)
    
        await page.goto('https://automationpracticehubapp.netlify.app/');

        const username = page.getByPlaceholder('Admin')
        const password = page.locator('#login-password')
        const loginButton = page.locator('.login-submit')

        await h.fill(username, 'Admin')
        await h.fill(password, 'Hello@123')
        await h.click(loginButton)
        await h.TakeScreenshot('Dashboard')
})