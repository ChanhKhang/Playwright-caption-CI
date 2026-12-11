# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: register.spec.ts >> Đăng ký >> REGISTER_07 - Số điên thoại không hợp lệ
- Location: tests\register.spec.ts:47:5

# Error details

```
Error: page.goto: Protocol error (Page.navigate): Cannot navigate to invalid URL
Call log:
  - navigating to "/", waiting until "load"

```

# Test source

```ts
  1  | import { Locator, Page } from "@playwright/test";
  2  | //tạo Interface
  3  | import { RegisterInfo } from "../register-data";
  4  | import { expect } from "@playwright/test";
  5  | export class RegisterPage{
  6  |     readonly page:Page
  7  |     readonly userMenuIcon:Locator
  8  |     readonly dialog:Locator// Popup đăng ký
  9  |     readonly nameInput:Locator
  10 |     readonly emailInput:Locator
  11 |     readonly passwordInput:Locator
  12 |     readonly phoneInput:Locator
  13 |     readonly birthdayInput:Locator
  14 |     readonly genderSelect:Locator
  15 |     readonly registerBtn:Locator
  16 |     readonly registerMenuItem:Locator// chữ Đăng ký trong dropdown
  17 |     constructor(page:Page){
  18 |         this.page=page
  19 |         // this.userMenuIcon=page.locator('//img[@src="https://cdn-icons-png.flaticon.com/512/6596/6596121.png"]')
  20 |         this.userMenuIcon = page.locator('nav button:has(img)')
  21 |         this.registerMenuItem=page.getByRole('button',{name: 'Đăng ký'})
  22 |         this.dialog=page.getByRole('dialog')
  23 |         // this.nameInput=this.dialog.locator('input#name')
  24 |         //<label for="name" class="" title=""><span class="block  text-sm font-medium text-gray-900">Name</span></label>
  25 |         //nếu thẻ label có for trùng với id của input
  26 |         //getByLable() sẽ tìm được input đó
  27 |         this.nameInput=this.dialog.getByLabel('Name')
  28 |         this.emailInput=this.dialog.getByLabel('Email')
  29 |         this.passwordInput=this.dialog.getByLabel('Password')
  30 |         this.phoneInput=this.dialog.getByLabel('Phone number')
  31 |         // this.birthdayInput=this.dialog.getByPlaceholder('Chọn ngày sinh')// có thể dùng getByLabel
  32 |         this.birthdayInput = page.getByRole('dialog').getByPlaceholder('Chọn ngày sinh')
  33 |         this.genderSelect=this.dialog.getByLabel('Gender')
  34 |         this.registerBtn=this.dialog.getByRole('button',{name:'Đăng ký'})
  35 |     }
  36 |         open=async () : Promise<void>=>{
> 37 |         await this.page.goto('/')
     |                         ^ Error: page.goto: Protocol error (Page.navigate): Cannot navigate to invalid URL
  38 |     }
  39 |         openRegisterPopup = async (): Promise<void> => {
  40 |         await this.userMenuIcon.click()
  41 |         await this.registerMenuItem.click()
  42 |     }
  43 |     //Đăng ký với các thông tin name,email,password,phone,birthday,gender
  44 |     //Lưu ý nếu tạo đối tượng mà có nhiều tham số nên tạo 1 object chưa các tham số
  45 |     //B1 tạo interface RegisterInfo
  46 |     //B2 tạo data
  47 | 
  48 |     
  49 |     
  50 |         // register = async (): Promise<void> =>{
  51 |         // let data= this.createData()
  52 |         register = async (data: RegisterInfo):Promise<void>=>{
  53 |         await this.nameInput.fill(data.name)
  54 |         await this.emailInput.fill(data.email)
  55 |         await this.passwordInput.fill(data.password)
  56 |         await this.phoneInput.fill(data.phone)
  57 |         await this.birthdayInput.click()
  58 |         await this.birthdayInput.fill(data.birthday)
  59 |         await this.birthdayInput.press('Enter')
  60 |         await this.genderSelect.click()
  61 |         //trong dropdown có nhiều option,trong mỗi thẻ option có title Là Nam,nữ
  62 |         //getByTitle
  63 |         // Do dropdown chưa có define trong register page nên dùng page để tìm thẻ option có title là Nam
  64 |         await this.page.getByTitle(data.gender).click()
  65 |         // await this.page.keyboard.press('Escape')
  66 | 
  67 |         await expect(
  68 | this.page.locator('.ant-select-dropdown:visible')).toHaveCount(0)
  69 |     
  70 |         await this.registerBtn.click()
  71 |     }
  72 | }
```