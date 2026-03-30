import{Page,Locator} from '@playwright/test'
export class Intractions
{
    page:Page;
   
    constructor(page:Page)
    {
        this.page=page;
    }
      async mouseHover() {

   await this.page.locator('text=Intractions').hover();

  }
    async openDragandDropPage()
{
 //await this.page.getByRole('link', { name: 'Intractions' }).click();
 await this.mouseHover();
 await this.page.getByRole('link', { name: 'Drag & Drop' }).click();
    
}
async dragAndDrop() {
  await this.page.waitForTimeout(2000);

  await this.page.dragAndDrop('#drag1', '#div1');
    await this.page.waitForTimeout(2000);

}}