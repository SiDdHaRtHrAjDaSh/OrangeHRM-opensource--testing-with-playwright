import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from '../../BasePage';

export class AddJobPage extends BasePage {
    readonly heading: Locator;

    constructor(page: Page) {
        super(page);
        this.page = page;
        this.heading = page.getByRole('heading', { name: 'Add Job Title' });

    }
    async goto() {
        await this.page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/admin/saveJobTitle');
        await expect(this.heading).toBeVisible();
    }

    async fillForm({ jobTitle, jobDescription }: {
        jobTitle: string;
        jobDescription: string;
    }) {
        await this.fillInput('Job Title', jobTitle);
        await this.fillTextArea('Job Description', jobDescription);
    }
};