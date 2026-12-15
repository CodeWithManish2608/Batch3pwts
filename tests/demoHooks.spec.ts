import{test}from '@playwright/test';

test.beforeAll(async()=>{
    console.log("Before ALL")
})

test.beforeEach(async()=>{
    console.log("Before Each")
})

test.afterEach(async()=>{
    console.log("After Each")
})

test.afterAll(async()=>{
    console.log("After All")
})

test.describe('two tests', {tag: '@login',}, () => {
  test('TC001 - Alert verification Page', async ({ page }) => {
    await page.waitForTimeout(1000);
    console.log("Test case one pass");
  });

  test('TC002 - Dashboard verification Page', async ({ page }) => {
    await page.waitForTimeout(2000);
    console.log("Test case two pass");
  });
});

