import { test as base } from '@playwright/test';
import jobsData from '../data/jobsData.json';

type TestDataFixtures = {
  jobsData: typeof jobsData;
};

export const test = base.extend<TestDataFixtures>({
  jobsData: async ({}, use) => {
    await use(jobsData);
  },
});

export { expect } from '@playwright/test';