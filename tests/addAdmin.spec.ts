import { test, expect } from './fixtures/AddAdminTestData';
import { AddAdminPage } from './pages/admin/AddAdminPage';
import { AdminPage } from './pages/admin/AdminPage';
import { createUser, deleteUser } from './utils/apiHelper';
import { generateUserData } from './utils/usernameGenerator';


test.beforeEach(async ({ page }) => {
  const addAdminPage = new AddAdminPage(page);
  await addAdminPage.goto();
});

test('Add Admin page loads', async ({ page }) => {
  const addAdminPage = new AddAdminPage(page);
  await expect(addAdminPage.heading).toBeVisible();
  await expect(addAdminPage.heading).toHaveText('Add Users');
});

test('Valid Username', async ({ page, addAdminData }) => {
  const addAdminPage = new AddAdminPage(page);
  await addAdminPage.fillInput('Username', addAdminData.usernameChecks.validUsername.username);
  await expect(addAdminPage.getErrorByLabel('Username')).not.toBeVisible();
});

test('Invalid Username', async ({ page, addAdminData }) => {
  const addAdminPage = new AddAdminPage(page);
  await addAdminPage.fillInput('Username', addAdminData.usernameChecks.invalidUsername.username);
  await addAdminPage.getInputByLabel('Username').blur();
  await expect(addAdminPage.getErrorByLabel('Username')).toBeVisible();
});

test('Valid Password Matches', async ({ page, addAdminData }) => {
  const addAdminPage = new AddAdminPage(page);
  await addAdminPage.fillInput('Password', addAdminData.passwordChecks.correctPassword.password);
  await addAdminPage.fillInput('Confirm Password', addAdminData.passwordChecks.correctPassword.confirmPassword);
  await expect(addAdminPage.getErrorByLabel('Confirm Password')).not.toBeVisible();
  await expect(addAdminPage.getErrorByLabel('Password')).not.toBeVisible();
});

test('Password does not Match', async ({ page, addAdminData }) => {
  const addAdminPage = new AddAdminPage(page);
  await addAdminPage.fillInput('Password', addAdminData.passwordChecks.incorrectPassword.password);
  await addAdminPage.fillInput('Confirm Password', addAdminData.passwordChecks.incorrectPassword.confirmPassword);
  await addAdminPage.getInputByLabel('Password').blur();
  await addAdminPage.getInputByLabel('Confirm Password').blur();
  await expect(addAdminPage.getErrorByLabel('Confirm Password')).toBeVisible();
  await expect(addAdminPage.getErrorByLabel('Password')).not.toBeVisible();
});

test('Short Password', async ({ page, addAdminData }) => {
  const addAdminPage = new AddAdminPage(page);
  await addAdminPage.fillInput('Password', addAdminData.passwordChecks.invalidPassword.password);
  await addAdminPage.getInputByLabel('Password').blur();
  await addAdminPage.fillInput('Confirm Password', addAdminData.passwordChecks.invalidPassword.confirmPassword);
  await addAdminPage.getInputByLabel('Confirm Password').blur();
  await expect(addAdminPage.getErrorByLabel('Password')).toBeVisible();
});

test('Letter Password', async ({ page, addAdminData }) => {
  const addAdminPage = new AddAdminPage(page);
  await addAdminPage.fillInput('Password', addAdminData.passwordChecks.invalidPassword2.password);
  await addAdminPage.getInputByLabel('Password').blur();
  await addAdminPage.fillInput('Confirm Password', addAdminData.passwordChecks.invalidPassword2.confirmPassword);
  await addAdminPage.getInputByLabel('Confirm Password').blur();
  await expect(addAdminPage.getErrorByLabel('Password')).toBeVisible();
});

test('Number Password', async ({ page, addAdminData }) => {
  const addAdminPage = new AddAdminPage(page);
  await addAdminPage.fillInput('Password', addAdminData.passwordChecks.invalidPassword3.password);
  await addAdminPage.getInputByLabel('Password').blur();
  await addAdminPage.fillInput('Confirm Password', addAdminData.passwordChecks.invalidPassword3.confirmPassword);
  await addAdminPage.getInputByLabel('Confirm Password').blur();
  await expect(addAdminPage.getErrorByLabel('Password')).toBeVisible();
});

test('Weak Password', async ({ page, addAdminData }) => {
  const addAdminPage = new AddAdminPage(page);
  await addAdminPage.fillInput('Password', addAdminData.passwordChecks.weakPassword.password);
  await addAdminPage.getInputByLabel('Password').blur();
  await addAdminPage.fillInput('Confirm Password', addAdminData.passwordChecks.weakPassword.confirmPassword);
  await addAdminPage.getInputByLabel('Confirm Password').blur();
  await expect(addAdminPage.passwordStrength).toHaveText('Weak');
});

test('Strong Password', async ({ page, addAdminData }) => {
  const addAdminPage = new AddAdminPage(page);
  await addAdminPage.fillInput('Password', addAdminData.passwordChecks.strongPassword.password);
  await addAdminPage.getInputByLabel('Password').blur();
  await addAdminPage.fillInput('Confirm Password', addAdminData.passwordChecks.strongPassword.confirmPassword);
  await addAdminPage.getInputByLabel('Confirm Password').blur();
  await expect(addAdminPage.passwordStrength).toHaveText(/Strong/);
});

test('Valid Form', async ({ page, addAdminData }) => {
  const addAdminPage = new AddAdminPage(page);
  const adminPage = new AdminPage(page);

  const username = generateUserData().username;
  await addAdminPage.fillForm({
    userRole: addAdminData.formChecks.validForm.userRole,
    employeeName: addAdminData.formChecks.validForm.employeeName,
    status: addAdminData.formChecks.validForm.status,
    username: username,
    password: addAdminData.formChecks.validForm.password,
    confirmPassword: addAdminData.formChecks.validForm.confirmPassword
  });
  await addAdminPage.clickButton('Save');
  expect(await addAdminPage.getToastTitle()).toBe('Success');
  expect(await addAdminPage.getToastMessage()).toBe('Successfully Saved');

  await page.waitForURL('**/admin/viewSystemUsers');

  await adminPage.searchUser(username);

  await expect(adminPage.userTableRows).toHaveCount(2);
  await expect(adminPage.userTableCells.nth(1)).toHaveText(username);
  await expect(adminPage.userTableCells.nth(2)).toHaveText(addAdminData.formChecks.validForm.userRole);
  await expect(adminPage.userTableCells.nth(3)).toHaveText(addAdminData.formChecks.validForm.employeeName);
  await expect(adminPage.userTableCells.nth(4)).toHaveText(addAdminData.formChecks.validForm.status);

});


test('Invalid Form', async ({ page }) => {
  const addAdminPage = new AddAdminPage(page);
  await addAdminPage.clickButton('Save');

  await expect(addAdminPage.getErrorByLabel('User Role')).toBeVisible();
  await expect(addAdminPage.getErrorByLabel('Employee Name')).toBeVisible();
  await expect(addAdminPage.getErrorByLabel('Status')).toBeVisible();
  await expect(addAdminPage.getErrorByLabel('Username')).toBeVisible();
  await expect(addAdminPage.getErrorByLabel('Password')).toBeVisible();
  await expect(addAdminPage.getErrorByLabel('Confirm Password')).toBeVisible();
});

test('Cancel Form', async ({ page }) => {
  const addAdminPage = new AddAdminPage(page);
  const adminPage = new AdminPage(page);

  await addAdminPage.clickButton('Cancel');
  await expect(adminPage.heading).toBeVisible();
  await expect(adminPage.heading).toHaveText('System Users');
});

