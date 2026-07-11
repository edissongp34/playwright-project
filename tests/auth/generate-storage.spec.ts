import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/login.page';
import { USERS } from '../../fixtures/test-users';

test('generate storage state for standard_user', async ({ page }) => {
  const login = new LoginPage(page);

  await login.goto();
  await login.login(USERS.standard.username, USERS.standard.password);

  await expect(page).toHaveURL('/inventory.html');

  await page.context().storageState({ path: 'storage/standard_user.json' });
});

