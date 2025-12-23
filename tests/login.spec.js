// tests/login.spec.js

import { test } from '@playwright/test';
import { LoginMethods } from '../pages/LoginMethods';

test('Login test using POM where spec has NO logic', async ({ page }) => {

  const loginPage = new LoginMethods(page);

  // ONE LINE ONLY — All logic handled inside methods file
  await loginPage.performLogin("student", "Password123");

});
