import{test}from '../fixtures/auth';

test('Login Page', async ({ page, auth }) => {
    test.setTimeout(60000)

    await page.getByRole('link', { name: 'Advanced Elements' }).click();

    const salary = await page.locator('#static-table tbody tr')
    .filter({ hasText: 'Michael Brown' })
    .locator('td')
    .nth(3)
    .innerText();

    console.log(salary)


});