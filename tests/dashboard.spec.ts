import { test, expect } from '@playwright/test';
import { DashboardPage } from './pages/DashboardPage';

test('dashboard loads', async ({ page }) => {

  const dashboardPage = new DashboardPage(page);
  await dashboardPage.goto();
  await expect(dashboardPage.heading).toBeVisible();
});

test('dashboard widgets', async ({ page }) => {
  const dashboardPage = new DashboardPage(page);
  await dashboardPage.goto();
  await dashboardPage.verifyAllWidgetsPresent();
});

test.describe('dashboard sidebar navigation', () => {
  let dashboardPage: DashboardPage;

  test.beforeEach(async ({ page }) => {
    dashboardPage = new DashboardPage(page);
    await dashboardPage.goto();
  });

  test('Admin sidebar navigation', async ({ page }) => {
    await dashboardPage.openSidebarLink('Admin');
    await expect(page).toHaveURL(/\/admin\/viewSystemUsers/);
  });

  test('PIM sidebar navigation', async ({ page }) => {
    await dashboardPage.openSidebarLink('PIM');
    await expect(page).toHaveURL(/\/pim\/viewEmployeeList/);
  });

  test('Leave sidebar navigation', async ({ page }) => {
    await dashboardPage.openSidebarLink('Leave');
    await expect(page).toHaveURL(/\/leave\/viewLeaveList/);
  });

  test('Time sidebar navigation', async ({ page }) => {
    await dashboardPage.openSidebarLink('Time');
    await expect(page).toHaveURL(/\/time\/viewEmployeeTimesheet/);
  });

  test('Recruitment sidebar navigation', async ({ page }) => {
    await dashboardPage.openSidebarLink('Recruitment');
    await expect(page).toHaveURL(/\/recruitment\/viewCandidates/);
  });

  test('My info sidebar navigation', async ({ page }) => {
    await dashboardPage.openSidebarLink('My Info');
    await expect(page).toHaveURL(/\/pim\/viewPersonalDetails/);
  });

  test('Performance sidebar navigation', async ({ page }) => {
    await dashboardPage.openSidebarLink('Performance');
    await expect(page).toHaveURL(/\/performance\/searchEvaluatePerformanceReview/);
  });

  test('Dashboard sidebar navigation', async ({ page }) => {
    await dashboardPage.openSidebarLink('Dashboard');
    await expect(page).toHaveURL(/\/dashboard\/index/);
  });

  test('Directory sidebar navigation', async ({ page }) => {
    await dashboardPage.openSidebarLink('Directory');
    await expect(page).toHaveURL(/\/directory\/viewDirectory/);
  });

  test('Maintenance sidebar navigation', async ({ page }) => {
    await dashboardPage.openSidebarLink('Maintenance');
    await expect(page).toHaveURL(/\/maintenance\/purgeEmployee/);
  });

  test('Claim sidebar navigation', async ({ page }) => {
    await dashboardPage.openSidebarLink('Claim');
    await expect(page).toHaveURL(/\/claim\/viewAssignClaim/);
  });

  test('Buzz sidebar navigation', async ({ page }) => {
    await dashboardPage.openSidebarLink('Buzz');
    await expect(page).toHaveURL(/\/buzz\/viewBuzz/);
  });
});