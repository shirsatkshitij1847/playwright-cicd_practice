// pages/LoginMethods.js

import { expect } from '@playwright/test';
import { LoginLocators } from './LoginLocator.js';

export class LoginMethods {

  constructor(page) {
    this.page = page;
    this.locators = new LoginLocators(page);
  }

  async openLoginPage() {
    await this.page.goto('https://practicetestautomation.com/practice-test-login/');
    await expect(this.locators.headerText).toBeVisible();
  }

  async enterCredentials(username, password) {
    await this.locators.username.fill(username);
    await this.locators.password.fill(password);
  }

  async clickSubmit() {
    await this.locators.submitBtn.click();
  }

  async verifyLoginSuccess() {
    await expect(this.locators.successMsg).toBeVisible();
  }

  // ★ Combined HIGH-LEVEL method (recommended for clean spec)
  async performLogin(username, password) {
    await this.openLoginPage();
    await this.enterCredentials(username, password);
    await this.clickSubmit();
    await this.verifyLoginSuccess();
  }
}
