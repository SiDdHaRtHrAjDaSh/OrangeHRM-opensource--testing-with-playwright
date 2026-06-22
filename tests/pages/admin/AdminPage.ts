import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from '../BasePage';

export class AdminPage extends BasePage {
  readonly heading: Locator;
  readonly recordsFound: Locator;
  readonly userTableRows: Locator;
  readonly userTableCells: Locator;
  readonly deleteButton: Locator;


  constructor(page: Page) {
    super(page);
    this.page = page;
    this.heading = page.getByRole('heading', { name: 'System Users' });
    this.recordsFound = page.locator('.oxd-text--span', { hasText: /Records Found/ });
    this.userTableRows = page.getByRole('row');
    this.userTableCells = page.getByRole('cell');
    this.deleteButton = page.locator('button.oxd-icon-button i.bi-trash').first();
  }

  async goto() {
    await this.page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/admin/viewSystemUsers');
    await expect(this.heading).toBeVisible();
  }

  async searchUser(username: string) {
    await this.fillInput('Username', username);
    await this.clickButton('Search');
  }

  async clickDeleteUser(username: string) {
  await this.page.locator('.oxd-table-row')
    .filter({ hasText: username })
    .locator('i.bi-trash')
    .click();
}

async confirmDelete() {
  await this.clickButton('Yes, Delete');
  // Wait for dialog to fully close before proceeding
  await this.page.waitForSelector('[role="dialog"]', { state: 'hidden' });
}

}
