import { Page, Locator } from '@playwright/test';
import { DropdownOptions } from '../interfaces/DropdownOptions';

export class BasePage {
    constructor(protected page: Page) { }

    getButton(name: string): Locator {
        return this.page.getByRole('button', { name });
    }

    async clickButton(name: string) {
        await this.getButton(name).click();
    }

    getInputByLabel(label: string): Locator {
        return this.page.locator(`.oxd-input-group:has(label:text-is("${label}")) input`);
    }
    getTextAreaByLabel(label: string): Locator {
        return this.page.locator(`.oxd-input-group:has(label:text-is("${label}")) textarea`);
    }

    getErrorByLabel(label: string): Locator {
        return this.page.locator(`.oxd-input-group:has(label:text-is("${label}")) .oxd-input-field-error-message`);
    }

    async fillInput(label: string, value: string) {
        await this.getInputByLabel(label).fill(value);
    }

    async fillTextArea(label: string, value: string) {
        await this.getTextAreaByLabel(label).fill(value);
    }

    async selectField({ label, option, searchText, type = 'select' }: DropdownOptions) {
        if (type === 'autocomplete') {
            await this.page.locator('.oxd-input-group')
                .filter({ hasText: label })
                .locator('input')
                .fill(searchText ?? option);

            await this.page.waitForSelector('.oxd-autocomplete-dropdown');

            await this.page.locator('.oxd-autocomplete-option')
                .filter({ hasText: option })
                .click();
        } else {
            await this.page.locator('.oxd-input-group')
                .filter({ hasText: label })
                .locator('.oxd-select-text')
                .click();

            await this.page.locator('.oxd-select-dropdown .oxd-select-option')
                .filter({ hasText: option })
                .click();
        }
    }

    getToast(): Locator {
        return this.page.locator('.oxd-toast-container .oxd-toast');
    }

    async getToastTitle(): Promise<string | null> {
        const toast = this.getToast();
        await toast.waitFor({ state: 'visible' });
        return this.page.locator('.oxd-toast-container .oxd-toast p:first-child').textContent();
    }

    async getToastMessage(): Promise<string | null> {
        const toast = this.getToast();
        await toast.waitFor({ state: 'visible' });
        return this.page.locator('.oxd-toast-container .oxd-toast p:last-child').textContent();
    }

    // Tables

    // BasePage.ts (additions)

    getTable(): Locator {
        return this.page.getByRole('table');
    }

    getTableHeaders(): Locator {
        return this.getTable().getByRole('columnheader');
    }

    getTableBodyRows(): Locator {
        return this.page.locator('.oxd-table-body').getByRole('row');
    }

    async getColumnIndex(columnName: string): Promise<number> {
        const headers = this.getTableHeaders();
        const count = await headers.count();
        for (let i = 0; i < count; i++) {
            const text = (await headers.nth(i).innerText()).trim();
            if (text === columnName) return i;
        }
        throw new Error(`Column "${columnName}" not found in table`);
    }

    getRowByText(rowText: string): Locator {
        return this.getTableBodyRows().filter({ hasText: rowText });
    }

    async getCellByRowAndColumn(rowText: string, columnName: string): Promise<Locator> {
        const colIndex = await this.getColumnIndex(columnName);
        return this.getRowByText(rowText).getByRole('cell').nth(colIndex);
    }

    async getCellText(rowText: string, columnName: string): Promise<string | null> {
        const cell = await this.getCellByRowAndColumn(rowText, columnName);
        return cell.textContent();
    }

    async clickRowAction(rowText: string, action: 'edit' | 'delete') {
        const row = this.getRowByText(rowText);
        const buttons = row.locator('.oxd-table-cell-actions button');
        // Based on the HTML order: trash icon is first, pencil icon is second
        const index = action === 'delete' ? 0 : 1;
        await buttons.nth(index).click();
    }

    async getTableRowCount(): Promise<number> {
        return this.getTableBodyRows().count();
    }

    async isRowVisible(rowText: string): Promise<boolean> {
        return (await this.getRowByText(rowText).count()) > 0;
    }
}