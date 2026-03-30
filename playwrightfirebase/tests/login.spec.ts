import { test, expect } from '@playwright/test';
import { Login } from '../pages/Login';
import{testData} from '../testdata/testdata';
test('verify valid login', async({page})=>{
const loginPage=new Login(page);
await loginPage.openApplication();
await loginPage.login(testData.login.username, testData.login.password);
 //await expect(page).toHaveURL('https://selenium-prd.firebaseapp.com/');
  await page.getByRole('link', { name: 'Home' }).click();
await expect(page.getByText('Student Registration Form')).toBeVisible({ timeout: 10000 });
console.log("login successful");
})