import { Locator, Page } from "@playwright/test";

export class LoginPage{
    readonly page:Page;
    readonly userMenuIcon:Locator
    readonly loginMenuItem:Locator
    readonly dialog:Locator // popup đăng nhập
    readonly emailInput:Locator //trog form login
    readonly passwordInput:Locator
    readonly loginButon:Locator

    constructor(page:Page){
        this.page=page
        // this.userMenuIcon=page.locator('//img[@src="https://cdn-icons-png.flaticon.com/512/6596/6596121.png"]')
        this.userMenuIcon = page.locator('nav button:has(img)').locator('xpath=..')
        this.loginMenuItem=page.getByRole('button',{name: 'Đăng nhập'})
        this.dialog=page.getByRole('dialog')// popup đang dùng thẻ div có role là dialog
        this.emailInput=this.dialog.getByLabel('Email')
        this.passwordInput=this.dialog.locator('input#password')
        this.loginButon=this.dialog.getByRole('button',{name:'Đăng nhập'})
    }
    open=async () : Promise<void>=>{
        await this.page.goto('/',{
            waitUntil: 'domcontentloaded',
            timeout: 60000,
        })
        
    }
    //mở popup login
    //click vào icon user->click vào menu item Đăng nhập
    openLogoPopup = async (): Promise<void> => {
        await this.userMenuIcon.click()
        await this.loginMenuItem.click()
    }
    //Login với email và password
    login = async (email:string,password:string): Promise<void> =>{
        await this.emailInput.fill(email)
        await this.passwordInput.fill(password)
        await this.loginButon.click()
    }
}