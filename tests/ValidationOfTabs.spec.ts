import{test}from '../fixtures/auth'
import{windows}from '../pages/multiWindowTabs'

test('validaton of tabs & windows', async ({page, auth})=>{
    test.setTimeout(60000)
    const x =new  windows(page)
    await page.locator('#nav-advanced-elements').click()
    await x.window1(page.context())
    await x.newTab(page.context())
    await x.multiWindow(page.context())

})
