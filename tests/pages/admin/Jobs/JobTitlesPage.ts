import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from '../../BasePage';

export class JobTitlesPage extends BasePage {
  readonly heading: Locator;
  readonly recordsFound: Locator;
  readonly jobTableRows: Locator;
  readonly jobTableCells: Locator;
  readonly deleteButton: Locator;


  constructor(page: Page) {
    super(page);
    this.page = page;
    this.heading = page.getByRole('heading', { name: 'Job Titles' });
    this.recordsFound = page.getByRole('listitem').filter({ hasText: 'Job' });
    this.jobTableRows = page.getByRole('row');
    this.jobTableCells = page.getByRole('cell');
    this.deleteButton = page.locator('button.oxd-icon-button i.bi-trash').first();
  }

  async goto() {
    await this.page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/admin/viewJobTitleList');
    await expect(this.heading).toBeVisible();
  }

}
