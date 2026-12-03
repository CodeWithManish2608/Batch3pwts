import { Page } from '@playwright/test';

export class BasePage {
  constructor(protected page: Page) {}

  async openUrl() {
    await this.page.goto('https://automationpracticehubapp.netlify.app/');
  }
}