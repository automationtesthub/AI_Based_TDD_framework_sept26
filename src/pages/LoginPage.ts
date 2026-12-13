import { Locator, Page, expect } from '@playwright/test';
import { BasePage } from './BasePage';
import { TestDataReader } from '../utils/TestDataReader';

export class LoginPage extends BasePage {
  private readonly usernameField: Locator;
  private readonly passwordField: Locator;
  private readonly loginButton: Locator;
  private readonly errorMessage: Locator;
  private readonly errorCloseButton: Locator;

  public constructor(page: Page) {
    super(page);
    this.usernameField = page.getByPlaceholder('Username');
    this.passwordField = page.getByPlaceholder('Password');
    this.loginButton = page.getByRole('button', { name: 'Login' });
    this.errorMessage = page.locator('[data-test="error"]');
    this.errorCloseButton = page.getByRole('button', {
      name: TestDataReader.uiData().closeButtonName,
    });
  }

  public async navigateToLogin(): Promise<void> {
    await this.navigate('/');
  }

  public async enterUsername(username: string): Promise<void> {
    await this.usernameField.fill(username);
  }

  public async enterPassword(password: string): Promise<void> {
    await this.passwordField.fill(password);
  }

  public async clickLogin(): Promise<void> {
    await this.loginButton.click();
  }

  public async login(username: string, password: string): Promise<void> {
    await this.enterUsername(username);
    await this.enterPassword(password);
    await this.clickLogin();
  }

  public async verifySuccessfulLogin(expectedUrl: string): Promise<void> {
    await expect(this.page).toHaveURL(expectedUrl);
  }

  public async verifyLoginErrorMessage(expectedError: string): Promise<void> {
    await this.verifyErrorMessageVisibility();
    await this.verifyErrorMessageText(expectedError);
  }

  public async verifyErrorMessageVisibility(): Promise<void> {
    await this.verifyVisible(this.errorMessage);
  }

  public async verifyErrorMessageText(expectedError: string): Promise<void> {
    await this.verifyText(this.errorMessage, expectedError);
  }

  public async verifyErrorMessageHidden(): Promise<void> {
    await expect(this.errorMessage).toBeHidden();
  }

  public async closeErrorMessage(): Promise<void> {
    await this.errorCloseButton.click();
  }

  public async verifyPasswordMasked(): Promise<void> {
    await expect(this.passwordField).toHaveAttribute('type', 'password');
  }

  public async verifyUsernameVisible(): Promise<void> {
    await this.verifyVisible(this.usernameField);
  }

  public async verifyPasswordVisible(): Promise<void> {
    await this.verifyVisible(this.passwordField);
  }

  public async verifyLoginButtonVisible(): Promise<void> {
    await this.verifyVisible(this.loginButton);
  }

  public async verifyLoginButtonEnabled(): Promise<void> {
    await this.verifyEnabled(this.loginButton);
  }
}
