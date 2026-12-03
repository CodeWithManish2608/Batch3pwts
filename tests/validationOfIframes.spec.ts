import{test}from '../fixtures/auth'
import { iframe } from '../pages/iframe'


test('validation of iframe', async ({ page, auth})=>{

    const x = new iframe(auth)
    await x.iframeSection()
    await x.nestedIframeSection()
})