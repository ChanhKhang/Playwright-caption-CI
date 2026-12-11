import { test,expect } from "../fixture/fixture"
import * as allure from "allure-js-commons"
// describe: tạo các nhóm test case có liên quan nhau
test.describe('Đăng nhập', () => {
    // vì login là popup nên các test case sẽ phải
    // 1. vào trang demo5
    // 2. mở popup login
    //  => berforeEach()
    test.beforeEach(async ({loginPage}) => {
        await loginPage.open()
      await test.step('Mở popup login', async () => {
        await loginPage.openLogoPopup()
    });   
    })
   

    // test case 1: login thành công
    test("LOGIN_01 - Login thành công", async ({loginPage,page}) => {
        // await loginPage.openLogoPopup()
        await loginPage.login('test18@gmail.com', '123456')
        // await page.waitForTimeout(1000)
        await expect(loginPage.userMenuIcon).toContainText(/testing18/i, { timeout: 15000 })
        // expect(true).toBeTruthy() // làm tạm thời để chạy từng step
        
    })
    test("LOGIN_02 - Email không tồn tại", async ({loginPage,page}) => {
        // await loginPage.openLogoPopup()
        await loginPage.login('nonexistent@gmail.com', '123456')
        await page.waitForTimeout(1000)
        await expect(loginPage.page.getByText('Email hoặc mật khẩu không đúng !')).toBeVisible({timeout: 15000})
        // expect(true).toBeTruthy() // làm tạm thời để chạy từng step
        
    })
    test("LOGIN_03 - Password sai", async ({loginPage,page}) => {
        // await loginPage.openLogoPopup()
        await loginPage.login('testing18@gmail.com', '123456789')
        // await page.waitForTimeout(1000)
        await expect(page.getByText(/Email hoặc mật khẩu không đúng/i)).toBeVisible({timeout: 15000})

        // await expect(loginPage.page.getByText('Email hoặc mật khẩu không đúng !')).toBeVisible()
        // expect(true).toBeTruthy() // làm tạm thời để chạy từng step
    })
    test("LOGIN_04 - Bỏ trống Email", async ({loginPage,page}) => {
        // await loginPage.openLogoPopup()
        await loginPage.login('', '123456789')
        await page.waitForTimeout(1000)
        await expect(loginPage.page.getByText('Vui lòng không bỏ trống')).toBeVisible({timeout: 15000})
        // expect(true).toBeTruthy() // làm tạm thời để chạy từng step
    })
    test("LOGIN_05 - Bỏ trống mật khẩu", async ({loginPage,page}) => {
        // await loginPage.openLogoPopup()
        await loginPage.login('testing18@gmail.com', '')
        await page.waitForTimeout(1000)
        await expect(loginPage.page.getByText('Vui lòng không bỏ trống')).toBeVisible({timeout: 15000})
        // expect(true).toBeTruthy() // làm tạm thời để chạy từng step
    })
    test("LOGIN_06 - Sai định dạng email", async ({loginPage,page}) => {
        // await loginPage.openLogoPopup()
        await loginPage.login('testing18', '123456')
        await page.waitForTimeout(1000)
        await expect(loginPage.page.getByText('Vui lòng nhập đúng định dạng email')).toBeVisible({timeout: 15000})
        // expect(true).toBeTruthy() // làm tạm thời để chạy từng step
    })
    test("LOGIN_07 - Password vượt quá ký tự", async ({loginPage,page}) => {
        // await loginPage.openLogoPopup()
        const longpassword='A'.repeat(102)
        await loginPage.login('test18@gmail.com', longpassword)
        await page.waitForTimeout(1000)
        await expect(loginPage.page.getByText('Email hoặc mật khẩu không đúng !')).toBeVisible({timeout: 15000})
        // expect(true).toBeTruthy() // làm tạm thời để chạy từng step
    })

})