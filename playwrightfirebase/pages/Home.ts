import {Page,Locator} from '@playwright/test';
export class Home{
    readonly page:Page;
    readonly name:Locator;
    readonly fatherName:Locator;
    readonly postalAddress:Locator;
    readonly personalAddress:Locator;
    readonly sex:Locator;
    readonly city:Locator;
    readonly course:Locator;
    readonly district:Locator;
    readonly state:Locator;
    readonly pinCode:Locator;
    readonly emailId:Locator;
    readonly submit:Locator;

    constructor(page:Page)
    {
this.page=page;
this.name=page.locator('#name');
this.fatherName=page.locator('#lname');
this.postalAddress=page.locator('#postaladdress');
this.personalAddress=page.locator('#personaladdress');
this.sex=page.locator('#radiobut');
this.city=page.locator('#city');
this.course=page.locator('#course');
this.district=page.locator('#district');
this.state=page.locator('#state');
this.pinCode=page.locator('#pincode');
this.emailId=page.locator('#emailid');
this.submit=page.getByRole('button', { name: 'Submit' })
    }
async fillRegistrationForm(data: any) {

  await this.name.fill(data.name);
  await this.fatherName.fill(data.fatherName);
  await this.postalAddress.fill(data.postalAddress);
  await this.personalAddress.fill(data.personalAddress);
 await this.page.locator('input[name="gender"][value="male"]').check();
  await this.city.selectOption({label:data.city});
  await this.course.selectOption({label:data.course});
  await this.district.selectOption({label:data.district});
  await this.state.selectOption({label:data.state});
  await this.pinCode.fill(data.pinCode);
  await this.emailId.fill(data.emailId);
}
async submitForm() {
    await this.submit.click();
  }
  
}