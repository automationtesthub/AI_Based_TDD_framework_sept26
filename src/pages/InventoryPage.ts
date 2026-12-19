import { Locator, Page, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class InventoryPage extends BasePage {
  private readonly inventoryContainer: Locator;
  private readonly productCards: Locator;
  private readonly productNames: Locator;
  private readonly productDescriptions: Locator;
  private readonly productPrices: Locator;
  private readonly productImages: Locator;

  public constructor(page: Page) {
    super(page);
    this.inventoryContainer = page.locator('[data-test="inventory-container"]');
    this.productCards = page.locator('.inventory_item');
    this.productNames = page.locator('.inventory_item_name');
    this.productDescriptions = page.locator('.inventory_item_desc');
    this.productPrices = page.locator('.inventory_item_price');
    this.productImages = page.locator('.inventory_item_img img');
  }

  public async verifyInventoryPage(): Promise<void> {
    await expect(this.page).toHaveURL(/\/inventory\.html$/);
    await this.verifyVisible(this.inventoryContainer);
  }

  public async verifyProductCount(expectedCount: number): Promise<void> {
    await expect(this.productCards).toHaveCount(expectedCount);
  }

  public async verifyAllProductNamesAreVisible(): Promise<void> {
    await this.verifyProductText(this.productNames, 'Product name');
  }

  public async verifyAllProductDescriptionsAreVisible(): Promise<void> {
    await this.verifyProductText(this.productDescriptions, 'Product description');
  }

  public async verifyAllProductPricesAreValid(): Promise<void> {
    await expect(this.productPrices).toHaveCount(6);

    for (const price of await this.productPrices.allTextContents()) {
      expect(price.trim()).toMatch(/^\$\d+\.\d{2}$/);
    }
  }

  public async verifyAllProductImagesAreVisible(): Promise<void> {
    await expect(this.productImages).toHaveCount(6);

    for (const image of await this.productImages.all()) {
      await expect(image).toBeVisible();
      await expect(image).toHaveAttribute('alt', /\S+/);
    }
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

  private async verifyProductText(locator: Locator, fieldName: string): Promise<void> {
    await expect(locator).toHaveCount(6);

    for (const text of await locator.allTextContents()) {
      expect(text.trim(), `${fieldName} should not be empty`).not.toBe('');
    }
  }
}
