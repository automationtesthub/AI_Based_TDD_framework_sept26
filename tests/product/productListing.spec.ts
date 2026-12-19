import { test } from '../../src/fixtures/testFixtures';
import { TestDataReader } from '../../src/utils/TestDataReader';

const expectedProductCount = 6;

test.describe('SauceDemo product listing', () => {
  test.beforeEach(async ({ loginPage, inventoryPage }) => {
    const user = TestDataReader.validLogin();

    await loginPage.login(user.username, user.password);
    await inventoryPage.verifyInventoryPage();
  });

  test('Given a valid user, when inventory loads, then exactly six products are displayed', async ({
    inventoryPage,
    page,
  }, testInfo) => {
    await inventoryPage.verifyProductCount(expectedProductCount);

    const screenshotPath = testInfo.outputPath('product-listing.png');
    await page.screenshot({ path: screenshotPath, fullPage: true });
    await testInfo.attach('product-listing', {
      path: screenshotPath,
      contentType: 'image/png',
    });
  });

  test('Given a valid user, when inventory loads, then every product has a name', async ({
    inventoryPage,
  }) => {
    await inventoryPage.verifyAllProductNamesAreVisible();
  });

  test('Given a valid user, when inventory loads, then every product has a description', async ({
    inventoryPage,
  }) => {
    await inventoryPage.verifyAllProductDescriptionsAreVisible();
  });

  test('Given a valid user, when inventory loads, then every product has a valid dollar price', async ({
    inventoryPage,
  }) => {
    await inventoryPage.verifyAllProductPricesAreValid();
  });

  test('Given a valid user, when inventory loads, then every product image is visible and accessible', async ({
    inventoryPage,
  }) => {
    await inventoryPage.verifyAllProductImagesAreVisible();
  });
});
