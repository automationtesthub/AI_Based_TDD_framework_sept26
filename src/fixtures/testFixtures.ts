import { test as base } from '@playwright/test';
import { BasePage } from '../pages/BasePage';
import { LoginPage } from '../pages/LoginPage';
import { afterLoginTest, beforeLoginTest } from '../hooks/testHooks';

type FrameworkFixtures = {
  basePage: BasePage;
  loginPage: LoginPage;
};

export const test = base.extend<FrameworkFixtures>({
  basePage: async ({ page }, use) => {
    await use(new BasePage(page));
  },
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
});

export const expect = test.expect;

test.beforeEach(async ({ page }, testInfo) => {
  await beforeLoginTest(page, testInfo);
});

test.afterEach(async ({ page }, testInfo) => {
  await afterLoginTest(page, testInfo);
});
