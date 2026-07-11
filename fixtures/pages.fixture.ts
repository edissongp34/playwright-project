import { test as base } from '@playwright/test';
import { LoginPage } from '../pages/login.page';
import { ProductsPage } from '../pages/products.page';
import { CartPage } from '../pages/cart.page';
import { CheckoutPage } from '../pages/checkout.page';
import { MenuPage } from '../pages/menu.page';

type PagesFixtures = {
  pages: {
    login: LoginPage;
    products: ProductsPage;
    cart: CartPage;
    checkout: CheckoutPage;
    menu: MenuPage;
  };
};

export const test = base.extend<PagesFixtures>({
  pages: async ({ page }, use) => {
    const pages = {
      login: new LoginPage(page),
      products: new ProductsPage(page),
      cart: new CartPage(page),
      checkout: new CheckoutPage(page),
      menu: new MenuPage(page)
    };

    await use(pages);
  }
});

export const expect = base.expect;