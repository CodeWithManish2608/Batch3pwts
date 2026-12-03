import{test}from '@playwright/test'

test('Validation of web app', async({page})=>{
    const loginData = {
    username: 'Admin',
    password: 'Hello@123',
    }
    const locators = {
        url : page.goto( 'https://automationpracticehubapp.netlify.app/'),
        userNameLocator : page.getByRole('textbox', { name: 'Username' }),
        passwordLocator : page.getByTestId('login-password'),
        loginButton: page.getByText('Sign In', { exact: true })
    }
    await locators.url
    await locators.userNameLocator.fill(loginData.username)
    await locators.passwordLocator.fill(loginData.password)
    await locators.loginButton.click();
})