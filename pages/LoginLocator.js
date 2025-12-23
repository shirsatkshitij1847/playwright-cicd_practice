// pages/LoginLocators.js

export class LoginLocators {
  constructor(page) {
    this.page = page;

    this.headerText = page.locator("//h2[contains(text(),'Test login')]");
    this.username = page.locator("//input[contains(@id,'username')]");
    this.password = page.locator("//input[contains(@id,'password')]");
    this.submitBtn = page.locator("//button[contains(text(),'Submit')]");
    this.successMsg = page.locator("//h1[contains(text(),'Logged In Successfully')]");
  }
}
