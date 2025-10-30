class BasePage {
  constructor(page) {
    this.page = page;
  }

  getLocator(locatorOrString) {
    if (typeof locatorOrString === 'string') {
      return this.page.locator(locatorOrString);
    }
    return locatorOrString; 
  }

  async navigateTo() {
    await this.page.goto('https://www.beinconnect.com.tr/', {
      waitUntil: 'load',
    });
  }

  async waitForElement(locator, timeout = 30000) {
    const loc = this.getLocator(locator);
    await loc.waitFor({ state: 'visible', timeout });
  }

async clickElement(locator) {
    try {
        // Önce elementin görünür olmasını bekle
        await locator.waitFor({ state: 'visible', timeout: 10000 });
        // Sonra tıkla
        await locator.click({ timeout: 10000 });
    } catch (error) {
        // Eğer tıklama başarısız olursa, force ile tekrar dene
        await locator.click({ force: true, timeout: 10000 });
    }
}

  async typeText(locator, text) {
    const loc = this.getLocator(locator);
    await this.waitForElement(loc);
    await loc.fill(text);
  }

  async isElementVisible(locator, timeout = 5000) {
    const loc = this.getLocator(locator);
    try {
      await loc.waitFor({ state: 'visible', timeout });
      return true;
    } catch {
      return false;
    }
  }

  async getText(locator) {
    const loc = this.getLocator(locator);
    await this.waitForElement(loc);
    return await loc.textContent();
  }

  async getAttribute(locator, attributeName) {
    const loc = this.getLocator(locator);
    await this.waitForElement(loc);
    return await loc.getAttribute(attributeName);
  }

  async selectOption(locator, option) {
    const loc = this.getLocator(locator);
    await this.waitForElement(loc);
    await loc.selectOption(option);
  }

  async hoverElement(locator) {
    const loc = this.getLocator(locator);
    await this.waitForElement(loc);
    await loc.hover();
  }

  async pressKey(key) {
    await this.page.keyboard.press(key);
  }

  async scrollToElement(locator) {
    const loc = this.getLocator(locator);
    await loc.scrollIntoViewIfNeeded();
  }

  async waitForLoadState(state = 'load') {
    await this.page.waitForLoadState(state);
  }
}

module.exports = BasePage;
