import {Page,Locator} from '@playwright/test';
export class Tabhandlling
{
    readonly page:Page;
    readonly switchTo:Locator;
    readonly tabs:Locator;
    readonly tab1:Locator;
    readonly tab2:Locator;
    readonly tab3:Locator;
    constructor(page:Page)
    {
        this.page=page;
        this.switchTo=page.getByRole('button',{name:'Switch To'});
        this.tabs=page.getByRole('link',{name:'Tabs'});
        //this.tabs=page.getByRole('link',{name:'Tabs'});
        this.tab1=page.getByRole('button',{name:'London'});
        this.tab2=page.getByRole('button',{name:'Paris'});
        this.tab3=page.getByRole('button',{name:'Tokyo'});
    }
async navigate()
{
     this.switchTo.click();
     this.tabs.click();
}
async getDetailsfromTab1()
{
     this.tab1.click();
     
}
}