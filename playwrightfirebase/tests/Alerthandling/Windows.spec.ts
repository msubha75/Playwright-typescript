import{expect,test} from '@playwright/test';
import { Windowhandling } from "../../pages/SwitchTo/Windows";
import { Login } from "../../pages/Login";
import { testData } from "../../testdata/testdata";
test('window handling',async({page})=>{
const loginPage=new Login(page);
const windowhandling=new Windowhandling(page);
await loginPage.openApplication();
await loginPage.login(testData.login.username, testData.login.password);
await windowhandling.switchToWindows();
await windowhandling.openNewTab();
await windowhandling.openNewWindow();

})