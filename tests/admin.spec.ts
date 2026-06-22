import { test, expect } from './fixtures/AdminTestData';
import { AdminPage } from './pages/admin/AdminPage';
import { createUser, deleteUser } from './utils/apiHelper';
import { faker } from '@faker-js/faker';
import { BasePage } from './pages/BasePage';

test.beforeEach(async ({ page }) => {
  const adminPage = new AdminPage(page);
  await adminPage.goto();
});

test('Admin page loads', async ({ page }) => {
  const adminPage = new AdminPage(page);
  await expect(adminPage.heading).toBeVisible();
  await expect(adminPage.heading).toHaveText('System Users');
});

test('search user test', async ({ page, adminData, request }) => {

  const username = faker.internet.username();

  const user = await createUser(request, username, 'Test@1234', 1, 1, true);
  console.log('Created User:', JSON.stringify(user, null, 2));

  expect(user.id).toBeDefined();
  expect(user.userName).toBeDefined();

  const adminPage = new AdminPage(page);
  await adminPage.searchUser(username);

  await expect(adminPage.getTable()).toBeVisible();
  await expect(adminPage.getTableHeaders()).toHaveCount(5);
  await expect(adminPage.getTableHeaders().nth(0)).toHaveText('Username');
  await expect(adminPage.getTableHeaders().nth(1)).toHaveText('User Role');
  await expect(adminPage.getTableHeaders().nth(2)).toHaveText('Employee Name');
  await expect(adminPage.getTableHeaders().nth(3)).toHaveText('Status');
  await expect(adminPage.getTableHeaders().nth(4)).toHaveText('Actions');

  await expect(adminPage.getTableBodyRows()).toHaveCount(2);

  const usernameCell = await adminPage.getCellByRowAndColumn(username, 'Username');
  await expect(usernameCell).toHaveText(username);

  const userRoleCell = await adminPage.getCellByRowAndColumn(username, 'User Role');
  await expect(userRoleCell).toHaveText(adminData.adminUser.userRole);

  const employeeNameCell = await adminPage.getCellByRowAndColumn(username, 'Employee Name');
  await expect(employeeNameCell).toHaveText(adminData.adminUser.employeeName);

  const statusCell = await adminPage.getCellByRowAndColumn(username, 'Status');
  await expect(statusCell).toHaveText(adminData.adminUser.status);

  await deleteUser(request, user.id);
  console.log('Deleted User ID:', user.id);

});

test('Delete user test', async ({ page, adminData, request }) => {

  const username = faker.internet.username();

  const user = await createUser(request, username, 'Test@1234', 1, 1, true);
  console.log('Created User:', JSON.stringify(user, null, 2));

  expect(user.id).toBeDefined();
  expect(user.userName).toBeDefined();

  const adminPage = new AdminPage(page);
  await adminPage.searchUser(username);
  await adminPage.clickDeleteUser(username);
  await adminPage.confirmDelete();

  await adminPage.searchUser(username);

  expect(await adminPage.isRowVisible(username)).toBe(false);

  await expect(adminPage.getTableBodyRows()).toHaveCount(0);


});
