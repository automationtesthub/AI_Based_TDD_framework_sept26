import { Locator, Page, expect } from '@playwright/test';

export class BasePage {
  public constructor(protected readonly page: Page) {}

  public async navigate(url: string): Promise<void> {
    await this.page.goto(url);
  }

  public async verifyVisible(locator: Locator, message?: string): Promise<void> {
    await expect(locator, message).toBeVisible();
  }

  public async verifyEnabled(locator: Locator, message?: string): Promise<void> {
    await expect(locator, message).toBeEnabled();
  }

  public async verifyText(locator: Locator, text: string): Promise<void> {
    await expect(locator).toHaveText(text);
  }

  public async captureScreenshot(name: string): Promise<Buffer> {
    return this.page.screenshot({ path: `test-results/${name}.png`, fullPage: true });
  }
}
