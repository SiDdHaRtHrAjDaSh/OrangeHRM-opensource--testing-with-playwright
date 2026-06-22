import { test as setup, expect } from '@playwright/test';
import fs from 'fs';
import path from 'path';

const authFile = path.resolve(__dirname, '../playwright/.auth/user.json');

setup('authenticate', async ({ browser }) => {
  if (fs.existsSync(authFile)) {
    console.log('Auth file exists, checking if it is still valid...');

    const context = await browser.newContext({ storageState: authFile });
    const page = await context.newPage();

    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index');

    if (!page.url().includes('/auth/login')) {
      console.log('Reusing saved auth state');
      await context.close();
      return;
    }

    console.log('Saved auth state expired, logging in again');
    await context.close();
  } else {
    console.log('No saved auth state found, logging in');
  }

  const context = await browser.newContext();
  const page = await context.newPage();

  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
  await page.locator('input[name="username"]').fill('Admin');
  await page.locator('input[name="password"]').fill('admin123');
  await page.getByRole('button', { name: 'Login' }).click();

  await expect(page).toHaveURL(/dashboard/);

  await context.storageState({ path: authFile });
  await context.close();

  console.log('Saved fresh auth state');
});