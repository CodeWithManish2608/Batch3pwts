import{test}from '../fixtures/auth'
import data from '../testData/data.json'
import {json}from '../pages/jsonData'


test('Validation with 3 data sets', async ({page, auth})=>{
    test.setTimeout(60000)      

    const x = new json(page)
    await x.useJsontestDataSets()

   

})