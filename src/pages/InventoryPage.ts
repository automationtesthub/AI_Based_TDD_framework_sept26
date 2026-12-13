import { Locator, Page, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class InventoryPage extends BasePage {
  private readonly inventoryContainer: Locator;

  public constructor(page: Page) {
    super(page);
    this.inventoryContainer = page.locator('[data-test="inventory-container"]');
  }

  public async verifyInventoryPage(): Promise<void> {
    await expect(this.page).toHaveURL(/\/inventory\.html$/);
    await this.verifyVisible(this.inventoryContainer);
  }

  public async addProductToCart(productName: string): Promise<void> {
    const productCard = this.page
      .locator('.inventory_item')
      .filter({ has: this.page.getByText(productName, { exact: true }) });

    await productCard.getByRole('button', { name: 'Add to cart' }).click();
  }

  public async openCart(): Promise<void> {
    await this.page.getByRole('button', { name: /Cart/ }).click();
  }
}
