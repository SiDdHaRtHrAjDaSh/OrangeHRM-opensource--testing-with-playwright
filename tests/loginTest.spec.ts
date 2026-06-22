import { test, expect } from '@playwright/test';
import {LoginPage} from './pages/LoginPage';
import {DashboardPage} from './pages/DashboardPage';

test('Login test', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const dashboardPage = new DashboardPage(page);
  await loginPage.goto();
  await loginPage.login('Admin', 'admin123');
  await dashboardPage.isLoaded();

  await expect(dashboardPage.heading).toBeVisible();

});

test('Login test Invalid credentials', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.login('Admin', 'wrongpassword');
  await expect(loginPage.invalidLoginMessage).toBeVisible({
    timeout: 15000
  });
  await expect(loginPage.invalidLoginMessage).toHaveText('Invalid credentials');
});

test('Empty username and password', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.goto();

  await loginPage.username.fill('');
  await loginPage.password.fill('');
  await loginPage.loginButton.click();

  await expect(loginPage.requiredFieldsMessage.first()).toBeVisible();
  await expect(loginPage.requiredFieldsMessage.nth(1)).toBeVisible();
  await expect(loginPage.requiredFieldsMessage).toHaveCount(2);
});

test('Logout test', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const dashboardPage = new DashboardPage(page);

  await loginPage.goto();
  await loginPage.login('Admin', 'admin123');

  await dashboardPage.isLoaded();

  await dashboardPage.logout();

  await expect(page).toHaveURL(/auth\/login/);
  await expect(loginPage.loginButton).toBeVisible();
});

test('capture auth token request', async ({ page }) => {
  // Listen to all requests
  page.on('request', request => {
    if (request.url().includes('auth/token')) {
      console.log('URL:', request.url());
      console.log('POST Data:', request.postData()); // shows client_id, client_secret
    }
  });

  // Trigger login normally
  await page.goto('https://opensource-demo.orangehrmlive.com');
  await page.locator('input[name="username"]').fill('Admin');
  await page.locator('input[name="password"]').fill('admin123');
  await page.locator('button[type="submit"]').click();
});