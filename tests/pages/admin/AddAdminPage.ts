import { Page, Locator, expect } from '@playwright/test';
import { DropdownOptions } from '../../interfaces/DropdownOptions';
import { BasePage } from '../BasePage';

export class AddAdminPage extends BasePage {

  readonly heading: Locator;
  readonly passwordStrength: Locator;

  constructor(page: Page) {
    super(page);
    this.page = page;
    this.heading = page.getByRole('heading', { name: 'Add User' });
    this.passwordStrength = page.locator('.orangehrm-password-chip');
  }

  async goto() {
    await this.page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/admin/saveSystemUser');
    await expect(this.heading).toBeVisible();
  }

  async selectUserRole(option: string) {
    await this.selectField({ label: 'User Role', option });
  }

  async selectStatus(option: string) {
    await this.selectField({ label: 'Status', option });
  }

  async selectEmployeeName(option: string, searchText?: string) {
    await this.selectField({
      label: 'Employee Name',
      option,
      searchText,
      type: 'autocomplete'
    });
  }

  // Fill entire form at once
  async fillForm({ userRole, employeeName, status, username, password, confirmPassword }: {
    userRole: string;
    employeeName: string;
    status: string;
    username: string;
    password: string;
    confirmPassword: string;
  }) {
    await this.selectUserRole(userRole);
    await this.selectEmployeeName(employeeName);
    await this.selectStatus(status);
    await this.fillInput('Username', username);
    await this.fillInput('Password', password);
    await this.fillInput('Confirm Password', confirmPassword);
  }


}
