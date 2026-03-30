import {Page,Locator}from '@playwright/test';
export class Login
{
    readonly page:Page;
    readonly username:Locator;
    readonly password:Locator;
    readonly loginButton:Locator;
    constructor(page:Page)
    {
        this.page=page;
        this.username=page.locator('#email_field');
        this.password=page.locator('input[type="password"]')
        this.loginButton=page.getByRole('button', { name: 'Login to Account' });
    }
    async openApplication() {
    await this.page.goto('https://selenium-prd.firebaseapp.com/');
  }

  async login(user: string, pass: string) {

    await this.username.fill(user);
    await this.password.fill(pass);

   // this.page.once('dialog', async dialog => {
     // await dialog.accept();
   // });
     await this.loginButton.click();
  }

}

