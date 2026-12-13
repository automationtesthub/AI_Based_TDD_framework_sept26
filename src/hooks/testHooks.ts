import { Page, TestInfo } from '@playwright/test';
import { Logger } from '../utils/Logger';

export async function beforeLoginTest(page: Page, testInfo: TestInfo): Promise<void> {
  Logger.info(`START: ${testInfo.title}`);
  await page.goto('/');
}

export async function afterLoginTest(page: Page, testInfo: TestInfo): Promise<void> {
  Logger.info(`END: ${testInfo.title} - ${testInfo.status ?? 'unknown'}`);

  if (testInfo.status !== 'passed') {
    const screenshotPath = testInfo.outputPath('failure.png');
    await page.screenshot({ path: screenshotPath, fullPage: true });
    await testInfo.attach('failure-screenshot', { path: screenshotPath, contentType: 'image/png' });
  }
}
