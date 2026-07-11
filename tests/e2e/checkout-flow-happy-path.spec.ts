import { test, expect } from '../../fixtures/pages.fixture';
import { USERS } from '../../fixtures/test-users';

test('E2E — Compra completa con standard_user', async ({ pages }) => {
  await pages.login.goto();
  await pages.login.login(USERS.standard.username, USERS.standard.password);

  await pages.products.addProductByName('Sauce Labs Backpack');
  await pages.products.addProductByName('Sauce Labs Bike Light');
  await pages.products.goToCart();

  await expect(pages.cart.cartItems).toHaveCount(2);
  await pages.cart.proceedToCheckout();

  await pages.checkout.fillCustomerInfo('Edisson', 'Gomez', '110111');
  await pages.checkout.finishOrder();

  await expect(pages.checkout.confirmationMessage).toHaveText('Thank you for your order!');
});
