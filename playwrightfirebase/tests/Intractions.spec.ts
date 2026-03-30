import {test,expect}from'@playwright/test'
import {Intractions} from '../pages/Intractions';
import{testData} from '../testdata/testdata';
import {Login} from'../pages/Login';
import {Home} from '../pages/Home';
test('drag and drop', async({page})=>{
    const loginPage=new Login(page);
    const intractionsPage=new Intractions(page);
 await loginPage.openApplication();

 await loginPage.login(testData.login.username, testData.login.password);
//await page.getByRole('link', { name: 'Home' }).click();
 
await intractionsPage.openDragandDropPage();
  await intractionsPage.dragAndDrop();



})