import { test as base } from '@playwright/test';
import addAdminData from '../data/addAdminData.json';

type TestDataFixtures = {
  addAdminData: typeof addAdminData;
};

export const test = base.extend<TestDataFixtures>({
  addAdminData: async ({}, use) => {
    await use(addAdminData);
  },
});

export { expect } from '@playwright/test';