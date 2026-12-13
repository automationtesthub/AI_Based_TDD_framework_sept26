import { test } from '../../src/fixtures/testFixtures';
import { TestDataReader } from '../../src/utils/TestDataReader';

test.describe('SauceDemo purchase flow', () => {
  test('login, add one product, and complete checkout', async ({
    loginPage,
    inventoryPage,
    cartPage,
    checkoutPage,
  }) => {
    const purchase = TestDataReader.purchaseFlow();

    await loginPage.navigateToLogin();
    await loginPage.login(purchase.username, purchase.password);
    await inventoryPage.verifyInventoryPage();
    await inventoryPage.addProductToCart(purchase.productName);
    await inventoryPage.openCart();
    await cartPage.verifyProductInCart(purchase.productName);
    await cartPage.proceedToCheckout();
    await checkoutPage.enterCustomerInformation(
      purchase.firstName,
      purchase.lastName,
      purchase.postalCode,
    );
    await checkoutPage.continueCheckout();
    await checkoutPage.verifyCheckoutOverview(purchase.productName);
    await checkoutPage.finishCheckout(purchase.checkoutCompleteHeader);
  });
});
