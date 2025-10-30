const { Given, When, Then, Before, After,setDefaultTimeout } = require('@cucumber/cucumber');
const { expect } = require('chai');
const LoginPage = require('../pages/loginPage'); 
const { chromium } = require('playwright');

let browser;
let page;
let loginPage;
setDefaultTimeout(20000);


Before(async function () {
  browser = await chromium.launch({ headless: false, args: ['--start-fullscreen'] });
  page = await browser.newPage();
  loginPage = new LoginPage(page);
});

After(async function () {
  await browser.close();
});


Given('I am on the login page', async function () {
  await loginPage.navigateToLogin();
});

When('I enter valid credentials', async function () {
  await loginPage.enterCredentials();
});

When('I click on the login button', async function () {
  await loginPage.submitLogin();
});

Then('user should see logout button', async function () {
  await loginPage.validateLoginSuccess();
});
