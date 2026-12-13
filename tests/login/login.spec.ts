import { test, expect } from '../../src/fixtures/testFixtures';
import { TestDataReader } from '../../src/utils/TestDataReader';

test.describe('SauceDemo login', () => {
  for (const scenario of TestDataReader.positiveLogins()) {
    test(`positive: login with ${scenario.name}`, async ({ loginPage }) => {
      await loginPage.login(scenario.username, scenario.password);
      await loginPage.verifySuccessfulLogin(scenario.expectedUrl ?? '');
    });
  }

  for (const scenario of TestDataReader.negativeLogins()) {
    test(`negative: ${scenario.name}`, async ({ loginPage }) => {
      await loginPage.login(scenario.username, scenario.password);
      await loginPage.verifyLoginErrorMessage(scenario.expectedError ?? '');
    });
  }

  test('UI: username field is visible', async ({ loginPage }) => {
    await loginPage.verifyUsernameVisible();
  });

  test('UI: password field is visible', async ({ loginPage }) => {
    await loginPage.verifyPasswordVisible();
  });

  test('UI: password is masked', async ({ loginPage }) => {
    await loginPage.enterPassword(TestDataReader.uiData().maskedPasswordValue);
    await loginPage.verifyPasswordMasked();
  });

  test('UI: login button is visible and enabled', async ({ loginPage }) => {
    await loginPage.verifyLoginButtonVisible();
    await loginPage.verifyLoginButtonEnabled();
  });

  test('UI: error message is displayed with the correct text', async ({ loginPage }) => {
    const uiData = TestDataReader.uiData();
    await loginPage.enterUsername('');
    await loginPage.enterPassword('');
    await loginPage.clickLogin();
    await loginPage.verifyLoginErrorMessage(uiData.errorMessage);
  });

  test('UI: error message can be closed and disappears', async ({ loginPage }) => {
    await loginPage.clickLogin();
    await loginPage.verifyErrorMessageVisibility();
    await loginPage.closeErrorMessage();
    await loginPage.verifyErrorMessageHidden();
  });

  test('valid credentials fixture smoke test', async ({ loginPage }) => {
    const scenario = TestDataReader.validLogin();
    await loginPage.login(scenario.username, scenario.password);
    await loginPage.verifySuccessfulLogin(scenario.expectedUrl ?? '');
  });

  test('invalid credentials fixture smoke test', async ({ loginPage }) => {
    const scenario = TestDataReader.invalidLogin();
    await loginPage.login(scenario.username, scenario.password);
    await loginPage.verifyLoginErrorMessage(scenario.expectedError ?? '');
  });

  test('BasePage fixture is available', async ({ basePage }) => {
    await expect(basePage).toBeTruthy();
  });
});

test.describe('SauceDemo purchase flow', () => {
  test('login, add one product, and complete checkout', async ({
    loginPage,
    inventoryPage,
    cartPage,
    checkoutPage,
  }) => {
    const purchase = TestDataReader.purchaseFlow();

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
