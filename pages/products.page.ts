import { Page, Locator } from '@playwright/test';

export class ProductsPage {
  readonly page: Page;
  readonly title: Locator;
  readonly productItems: Locator;
  readonly sortDropdown: Locator;
  readonly cartIcon: Locator;

  constructor(page: Page) {
    this.page = page;
    this.title = page.locator('.title');
    this.productItems = page.locator('.inventory_item');
    this.sortDropdown = page.locator('[data-test="product_sort_container"]');
    this.cartIcon = page.locator('.shopping_cart_link');
  }

  async addProductByName(name: string) {
    const product = this.page.locator('.inventory_item').filter({ hasText: name });
    await product.locator('button').click();
  }

  async openProductDetails(name: string) {
    const product = this.page.locator('.inventory_item').filter({ hasText: name });
    await product.locator('.inventory_item_name').click();
  }

  async goToCart() {
    await this.cartIcon.click();
  }

  async sortBy(option: string) {
    await this.sortDropdown.selectOption(option);
  }
}
