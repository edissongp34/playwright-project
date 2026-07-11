import { test, expect } from '../../fixtures/pages.fixture';
import { USERS } from '../../fixtures/test-users';

test('Login fallido con locked_out_user', async ({ pages }) => {
  await pages.login.goto();
  await pages.login.login(USERS.locked.username, USERS.locked.password);

  await expect(pages.login.errorMessage).toBeVisible();
});
