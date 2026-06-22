import { test as base } from '@playwright/test';
import adminData from '../data/adminData.json';

type TestDataFixtures = {
  adminData: typeof adminData;
};

export const test = base.extend<TestDataFixtures>({
  adminData: async ({}, use) => {
    await use(adminData);
  },
});

export { expect } from '@playwright/test';