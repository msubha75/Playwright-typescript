import {expect,test} from '@playwright/test';
import { Login } from '../../pages/Login';
import {Alertdemo}from '../../pages/SwitchTo/Alert';
import{testData} from '../../testdata/testdata';
test('Handling Alert', async({page})=>{
const loginPage=new Login(page);
const alerthandle=new Alertdemo(page);
await loginPage.openApplication();
await loginPage.login(testData.login.username, testData.login.password);
await alerthandle.switchtoAlert();
await alerthandle.handlingWindowAlert();
await alerthandle. handlingpromtAlert();
});

