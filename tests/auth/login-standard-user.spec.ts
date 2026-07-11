import { test, expect } from '../../fixtures/pages.fixture';
import { USERS } from '../../fixtures/test-users';

test('Login exitoso con standard_user', async ({ pages }) => {
  await pages.login.goto();
  await pages.login.login(USERS.standard.username, USERS.standard.password);

  await expect(pages.products.title).toHaveText('Products');
});

