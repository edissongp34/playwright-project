import { test, expect } from '../../fixtures/pages.fixture';
import { USERS } from '../../fixtures/test-users';

test('Login con problem_user y validar productos', async ({ pages }) => {
  await pages.login.goto();
  await pages.login.login(USERS.problem.username, USERS.problem.password);

  await expect(pages.products.productItems.first()).toBeVisible();
});
