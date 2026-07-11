import { test, expect } from '../../fixtures/pages.fixture';
import { USERS } from '../../fixtures/test-users';

test('Performance — inventory page loads within acceptable threshold for performance_glitch_user', async ({ page, pages }) => {
  const start = Date.now();

  await pages.login.goto();
  await pages.login.login(USERS.glitch.username, USERS.glitch.password);

  await expect(page).toHaveURL('/inventory.html');

  const loadTime = Date.now() - start;
  console.log(`Inventory load time: ${loadTime} ms`);
  expect(loadTime).toBeLessThan(5000);
});
