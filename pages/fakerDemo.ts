import{Page}from '@playwright/test'
import{faker}from '@faker-js/faker'

export class TestData {
    constructor(private page: Page) {}

    async ValidationSection()
    {
        //Locators
        const RequiredField = this.page.getByTestId('required-field')
        const validEmail = this.page.getByPlaceholder('Enter a valid email')
        const validateButton =  this.page.getByRole('button', { name: 'Validate' })

        //Faker Data Generated
        const testRequired = faker.person.fullName()
        console.log(testRequired)

        const testemailId = faker.internet.email();
        console.log(testemailId)

        //Passing faker variables to locators
        await RequiredField.fill(testRequired)
        await validEmail.fill(testemailId)
        await validateButton.click()
    }
}