import { test as base, Page } from '@playwright/test';
import { LoginPage } from '../pages/login.page';
import { USERS } from './test-users';


type AuthFixtures = {
  loginAs: (userKey: keyof typeof USERS) => Promise<void>;
};


export const test = base.extend<AuthFixtures>({
  loginAs: async ({ page }, use) => {

    // Función real de login
    async function loginAs(userKey: keyof typeof USERS) {
      const loginPage = new LoginPage(page);
      await loginPage.goto();
      await loginPage.login(
        USERS[userKey].username,
        USERS[userKey].password
      );
    }

    await use(loginAs);
  }
});

export const expect = base.expect