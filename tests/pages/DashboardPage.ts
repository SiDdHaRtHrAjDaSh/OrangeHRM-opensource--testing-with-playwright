import { Page, Locator, expect } from '@playwright/test';

export class DashboardPage {
  private readonly page: Page;

  readonly heading: Locator;
  readonly profileMenu: Locator;
  readonly logoutButton: Locator;

  private readonly expectedWidgets = [
    'Time at Work',
    'My Actions',
    'Quick Launch',
    'Buzz Latest Posts',
    'Employees on Leave Today',
    'Employee Distribution by Sub Unit',
    'Employee Distribution by Location',
  ];

  constructor(page: Page) {
    this.page = page;
    this.heading = page.getByRole('heading', { name: 'Dashboard' });
    this.profileMenu = page.locator('.oxd-userdropdown-tab');
    this.logoutButton = page.getByText('Logout');
  }

  async goto() {
    await this.page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index');
  }

  async isLoaded() {
    await this.heading.waitFor();
  }

  async logout() {
    await this.profileMenu.click();
    await this.logoutButton.click();
  }

  private widgetCard(name: string) {
    return this.page
      .locator('.oxd-grid-item.oxd-grid-item--gutters.orangehrm-dashboard-widget')
      .filter({
        has: this.page.locator('.orangehrm-dashboard-widget-name p', { hasText: name }),
      });
  }

  async verifyAllWidgetsPresent() {
    const widgetCards = this.page.locator(
      '.oxd-grid-item.oxd-grid-item--gutters.orangehrm-dashboard-widget'
    );

    await expect(widgetCards).toHaveCount(this.expectedWidgets.length);

    for (const widget of this.expectedWidgets) {
      await expect(this.widgetCard(widget)).toBeVisible();
    }
  }

  clickSidebarLink(linkName: string) {
    return this.page.getByRole('link', { name: linkName });
  }

  async openSidebarLink(linkName: string) {
    await this.clickSidebarLink(linkName).click();
  }
}