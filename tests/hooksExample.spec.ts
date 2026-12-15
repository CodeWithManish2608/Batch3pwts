import {
  test,
  expect,
  type BrowserContext,
  type Page,
} from '@playwright/test';

const requiredEnv = (name: 'BASEURL' | 'USERNAME' | 'PASSWORD'): string => {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value;
};

test.describe('Hooks example: login, submit text inputs, and logout', () => {
  let context: BrowserContext | undefined;
  let page: Page;

  test.beforeAll(async ({ browser }) => {
    console.log('[hooksExample] beforeAll: creating browser context and page');
    context = await browser.newContext();
    page = await context.newPage();
  });

  test.beforeEach(async () => {
    console.log('[hooksExample] beforeEach: logging in and opening Basic Elements');
    await page.goto(requiredEnv('BASEURL'));
    await page.getByPlaceholder('Admin').fill(requiredEnv('USERNAME'));
    await page.locator('#login-password').fill(requiredEnv('PASSWORD'));
    await page.locator('.login-submit').click();

    await expect(page.getByRole('button', { name: 'Logout' })).toBeVisible();
    await page.locator('#nav-basic-elements').click();
    await expect(
      page.getByRole('heading', { name: 'Basic Elements' }),
    ).toBeVisible();
  });

  test('fills and submits the text inputs', async () => {
    console.log('[hooksExample] test: filling and submitting text inputs');
    await page.getByLabel('First Name').fill('Jordan');
    await page.getByLabel('Last Name').fill('Tester');
    await page.getByPlaceholder('Enter your email').fill('jordan@example.test');
    await page.getByPlaceholder('Enter your password').fill('PracticePass123');
    await page
      .getByPlaceholder('Enter your feedback here...')
      .fill('Playwright hooks practice');

    await expect(page.getByLabel('First Name')).toHaveValue('Jordan');
    await expect(page.getByLabel('Last Name')).toHaveValue('Tester');
    await page.getByRole('button', { name: 'Submit', exact: true }).click();
    await expect(page.getByText('Form submitted successfully!')).toBeVisible();
  });

  test.afterEach(async () => {
    console.log('[hooksExample] afterEach: logging out');
    await page.getByRole('button', { name: 'Logout' }).click();
    await expect(page.getByPlaceholder('Admin')).toBeVisible();
  });

  test.afterAll(async () => {
    console.log('[hooksExample] afterAll: closing browser context');
    await context?.close();
  });
});