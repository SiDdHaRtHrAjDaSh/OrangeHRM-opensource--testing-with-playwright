import { test, expect } from './fixtures/JobsTestData';
import { AddAdminPage } from './pages/admin/AddAdminPage';
import { JobTitlesPage } from './pages/admin/Jobs/JobTitlesPage';
import { AddJobPage } from './pages/admin/Jobs/AddJobPage';
import { generateUserData } from './utils/usernameGenerator';
import { AdminPage } from './pages/admin/AdminPage';


test.beforeEach(async ({ page }) => {
  const addJobPage = new AddJobPage(page);
  await addJobPage.goto();
});

test('Valid Form', async ({ page, jobsData }) => {
  const addJobPage = new AddJobPage(page);
  
  await addJobPage.fillForm({
    jobTitle: jobsData.validJob.jobTitle,
    jobDescription: jobsData.validJob.jobDescription,
  });
  await addJobPage.clickButton('Save');
  expect(await addJobPage.getToastTitle()).toBe('Success');
  expect(await addJobPage.getToastMessage()).toBe('Successfully Saved');

  await page.waitForURL('**/admin/viewJobTitleList');

});


test('Invalid Form', async ({ page }) => {
  const addJobPage = new AddJobPage(page);
  await addJobPage.clickButton('Save');
  await expect(addJobPage.getErrorByLabel('Job Title')).toBeVisible();
});

test('Cancel Form', async ({ page }) => {
  const addJobPage = new AddJobPage(page);
  const jobTitlesPage = new JobTitlesPage(page);

  await addJobPage.clickButton('Cancel');
  await expect(jobTitlesPage.heading).toBeVisible();
  await expect(jobTitlesPage.heading).toHaveText('Job Titles');
});

