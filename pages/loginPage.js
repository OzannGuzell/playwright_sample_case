const { expect } = require("@playwright/test");
const BasePage = require('./basePage')

class LoginPage extends BasePage {

  constructor(page) {
    super(page);
    this.usernameInput = page.locator('#bc-input-username');
    this.passwordInput = page.locator('#bc-input-password');
    this.loginButton = page.locator('#bc-btn-login-submit');
    this.verifyLogin = page.locator('#bc-link-login')
    this.allowButton = page.locator('#btn-allow')
    this.closeModal = page.locator('.close-modal')
    this.myAccount = page.locator("(//span[@class='bc-btn-label'])[2]")
    this.logoutButton = page.locator('a.bc-nav-link[href="/kullanici/cikis"]').first()
  }

  async navigateToLogin() {
    await this.navigateTo();
  }

  async enterCredentials() {
    await this.verifyLogin.click();
    await this.usernameInput.fill('10648792'); 
    await this.passwordInput.fill('.Test1234.'); 
  }

  async submitLogin() {
    await this.page.waitForLoadState('load'); 
    await this.clickElement(this.loginButton);
  }

  async validateLoginSuccess() {
    try {
      await this.closeModal.waitFor({ state: 'visible', timeout: 10000 });
      await this.closeModal.click();
    } catch (error) {
    }
    await this.page.waitForLoadState('load');
    await this.myAccount.hover()
    await this.logoutButton.waitFor({ state: 'visible', timeout: 10000 });
    await expect(this.logoutButton).toBeVisible();
  }
}

module.exports = LoginPage;
