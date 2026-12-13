import { Locator, Page, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class CartPage extends BasePage {
  private readonly cartList: Locator;

  public constructor(page: Page) {
    super(page);
    this.cartList = page.locator('[data-test="cart-list"]');
  }

  public async verifyProductInCart(productName: string): Promise<void> {
    await expect(this.page).toHaveURL(/\/cart\.html$/);
    await this.verifyVisible(this.cartList);
    await expect(this.cartList.getByText(productName, { exact: true })).toBeVisible();
  }

  public async proceedToCheckout(): Promise<void> {
    await this.page.getByRole('button', { name: 'Checkout' }).click();
  }
}
