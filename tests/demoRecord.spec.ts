import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
    await page.goto('https://automationpracticehubapp.netlify.app/');
  await page.getByTestId('login-username').click();
  await page.getByTestId('login-username').fill('Manish');
  await page.getByTestId('login-password').click();
  await page.getByTestId('login-password').fill('Manish@123');
  await page.getByTestId('login-submit').click();
  await page.getByText('Invalid username or password').click();
});