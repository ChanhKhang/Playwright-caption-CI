import { Locator, Page } from "@playwright/test";
//tạo Interface
import { RegisterInfo } from "../register-data";
import { expect } from "@playwright/test";
export class RegisterPage{
    readonly page:Page
    readonly userMenuIcon:Locator
    readonly dialog:Locator// Popup đăng ký
    readonly nameInput:Locator
    readonly emailInput:Locator
    readonly passwordInput:Locator
    readonly phoneInput:Locator
    readonly birthdayInput:Locator
    readonly genderSelect:Locator
    readonly registerBtn:Locator
    readonly registerMenuItem:Locator// chữ Đăng ký trong dropdown
    constructor(page:Page){
        this.page=page
        // this.userMenuIcon=page.locator('//img[@src="https://cdn-icons-png.flaticon.com/512/6596/6596121.png"]')
        this.userMenuIcon = page.locator('nav button:has(img)')
        this.registerMenuItem=page.getByRole('button',{name: 'Đăng ký'})
        this.dialog=page.getByRole('dialog')
        // this.nameInput=this.dialog.locator('input#name')
        //<label for="name" class="" title=""><span class="block  text-sm font-medium text-gray-900">Name</span></label>
        //nếu thẻ label có for trùng với id của input
        //getByLable() sẽ tìm được input đó
        this.nameInput=this.dialog.getByLabel('Name')
        this.emailInput=this.dialog.getByLabel('Email')
        this.passwordInput=this.dialog.getByLabel('Password')
        this.phoneInput=this.dialog.getByLabel('Phone number')
        // this.birthdayInput=this.dialog.getByPlaceholder('Chọn ngày sinh')// có thể dùng getByLabel
        this.birthdayInput = page.getByRole('dialog').getByPlaceholder('Chọn ngày sinh')
        this.genderSelect=this.dialog.getByLabel('Gender')
        this.registerBtn=this.dialog.getByRole('button',{name:'Đăng ký'})
    }
        open=async () : Promise<void>=>{
        await this.page.goto('/')
    }
        openRegisterPopup = async (): Promise<void> => {
        await this.userMenuIcon.click()
        await this.registerMenuItem.click()
    }
    //Đăng ký với các thông tin name,email,password,phone,birthday,gender
    //Lưu ý nếu tạo đối tượng mà có nhiều tham số nên tạo 1 object chưa các tham số
    //B1 tạo interface RegisterInfo
    //B2 tạo data

    
    
        // register = async (): Promise<void> =>{
        // let data= this.createData()
        register = async (data: RegisterInfo):Promise<void>=>{
        await this.nameInput.fill(data.name)
        await this.emailInput.fill(data.email)
        await this.passwordInput.fill(data.password)
        await this.phoneInput.fill(data.phone)
        await this.birthdayInput.click()
        await this.birthdayInput.fill(data.birthday)
        await this.birthdayInput.press('Enter')
        await this.genderSelect.click()
        //trong dropdown có nhiều option,trong mỗi thẻ option có title Là Nam,nữ
        //getByTitle
        // Do dropdown chưa có define trong register page nên dùng page để tìm thẻ option có title là Nam
        await this.page.getByTitle(data.gender).click()
        // await this.page.keyboard.press('Escape')

        await expect(
this.page.locator('.ant-select-dropdown:visible')).toHaveCount(0)
    
        await this.registerBtn.click()
    }
}