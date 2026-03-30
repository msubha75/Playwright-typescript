import { test } from '@playwright/test';
import { Login } from '../pages/Login';
import { Home } from '../pages/Home';
import { testData } from '../testdata/testdata';

test('fill registration form', async ({ page }) => {

  const loginPage = new Login(page);   // Login object
  const homePage = new Home(page);     // Home object

  await loginPage.openApplication();

  await loginPage.login(
    testData.login.username,
    testData.login.password
  );

  await page.getByRole('link', { name: 'Home' }).click();

  await homePage.fillRegistrationForm(testData.home);

  await homePage.submitForm();
  console.log(await page.locator('body').textContent());

});