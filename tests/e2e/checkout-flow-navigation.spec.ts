import { test, expect } from '../../fixtures/pages.fixture';
import { USERS } from '../../fixtures/test-users';

test('E2E — Flujo de carrito: agregar, remover y continuar', async ({ pages }) => {
  await pages.login.goto();
  await pages.login.login(USERS.standard.username, USERS.standard.password);

  await pages.products.addProductByName('Sauce Labs Bolt T-Shirt');
  await pages.products.addProductByName('Sauce Labs Onesie');
  await pages.products.goToCart();

  await expect(pages.cart.cartItems).toHaveCount(2);

  await pages.cart.removeItem('Sauce Labs Onesie');
  await expect(pages.cart.cartItems).toHaveCount(1);

  await pages.cart.continueShopping();

  await expect(pages.products.title).toHaveText('Products');
});
