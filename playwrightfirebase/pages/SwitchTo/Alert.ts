import {Page, Locator, expect} from '@playwright/test';
export class Alertdemo
{
    readonly page:Page;
    readonly switchTo:Locator;
    readonly alert:Locator;
    readonly windowAlert:Locator;
    readonly promtAlert:Locator;

    constructor(page:Page)
    {
        this.page=page;
        this.switchTo=page.getByRole('button',{name:'Switch To'});
        this.alert=page.getByRole('link',{name:'Alert'});
        this.windowAlert=page.getByRole('button',{name:'Window Alert'});
         this.promtAlert=page.getByRole('button',{name:'Promt Alert'});
    }

    async switchtoAlert()
    {
  

    await this.switchTo.click();
     await this.alert.click();
    }
     async handlingWindowAlert() {
    this.page.once('dialog', async dialog => {
      console.log('Window alert message:', dialog.message());
      expect(dialog.message()).toBe('Hello! I am an alert box!');
      await dialog.accept();
    });

    await this.windowAlert.click();
  }

  async handlingpromtAlert() {
    this.page.once('dialog', async dialog => {
      console.log('Prompt alert message:', dialog.message());
      await dialog.accept('Harry Potter');
    });

    await this.promtAlert.click();

    const message = await this.page.locator('#Selenium').textContent();
    console.log('Final Output:', message);

    await expect(this.page.locator('#Selenium'))
      .toHaveText('Hello Harry Potter! How are you today?');
        const name = message?.match(/Hello (.*)!/)?.[1];
  console.log('Name from prompt:', name);
  }
}