import {Page, Locator,expect} from '@playwright/test';
export class Windowhandling
{
    readonly page:Page;
    readonly switchTo:Locator;
    readonly windows:Locator;
    readonly newTab:Locator;
    readonly newWindow:Locator;
    constructor(page:Page)
{
    this.page=page;
    this.switchTo=page.getByRole('button',{name:'Switch To'});
    this.windows=page.getByRole('link',{name:'Windows'});
    this.newTab=page.getByRole('link',{name:'Click To Open New Tab'});
    this.newWindow=page.getByRole('link',{name:'Click To Open New Window'});
}
async switchToWindows()
{
await this.switchTo.click();
 await this.windows.click();
}
async openNewTab()
{
   const [newTab] = await Promise.all([
    this.page.context().waitForEvent('page'),
    this.newTab.click()
  ]);

  await newTab.waitForLoadState();

  console.log(await newTab.title());
}
async openNewWindow()
{
    const [newWindow] = await Promise.all([
    this.page.waitForEvent('popup'),
    this.newWindow.click()
  ]);

  await newWindow.waitForLoadState();

  console.log(await newWindow.title());
}
}
