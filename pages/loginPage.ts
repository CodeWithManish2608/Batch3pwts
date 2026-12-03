import { BasePage } from './basePage';
export class LoginPage extends BasePage {





  async login() {
    await this.openUrl();
    console.log('Login page opened');
  }
}