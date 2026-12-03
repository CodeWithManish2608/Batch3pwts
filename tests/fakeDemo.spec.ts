import{test}from '../fixtures/auth'
import{TestData}from '../pages/fakerDemo'
import{Page, expect}from '@playwright/test'


test('Faker Demo for test Data', async ({page, auth})=>{

    const x = new TestData(auth)
    await x.ValidationSection()

})