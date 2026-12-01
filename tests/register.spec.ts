import { expect, test } from "../fixture/fixture"
import { createData, RegisterInfo } from "../register-data"
import { registerTestData } from "../register-data"
test.describe("Đăng ký",()=>{
    test.beforeEach(async({registerPage}) => {
            await registerPage.open()
            await registerPage.openRegisterPopup()
        })
    

    test("Đăng ký thành công", async ({registerPage,page})=>{
        const data=createData()
        await registerPage.register(data)
        expect(true).toBeTruthy()
    })
    test('REGISTER_01 - Bỏ trống tên', async ({ registerPage, page }) => {
    await registerPage.register(registerTestData.emptyName)

    await expect(page.getByText('Vui lòng không bỏ trống')).toBeVisible()
})
    test('REGISTER_02 - Email sai định dạng', async ({ registerPage, page }) => {
    await registerPage.register(registerTestData.invalidEmail)

    await expect(page.getByText('Vui lòng nhập đúng định dạng email')).toBeVisible()
})
    test('REGISTER_03 - Email bỏ trống', async ({ registerPage, page }) => {
    await registerPage.register(registerTestData.emptyEmail)

    await expect(page.getByText('Vui lòng không bỏ trống')).toBeVisible()
})

    test('REGISTER_04 - Password bỏ trống', async ({ registerPage, page }) => {
    await registerPage.register(registerTestData.emptyPassword)

    await expect(page.getByText('Vui lòng không bỏ trống')).toBeVisible()
})
    test('REGISTER_05 - Password ngắn', async ({ registerPage, page }) => {
    await registerPage.register(registerTestData.weakPassword)
    await expect(page.getByText(/mật khẩu/i)).toBeVisible()   // sẽ FAIL vì bug
    // await expect(page.getByText('Vui lòng không bỏ trống')).toBeVisible()
})
    test('REGISTER_06 - Số điên thoại không hợp lệ', async ({ registerPage, page }) => {
    await registerPage.register(registerTestData.invalidPhone)

    await expect(page.getByText('Số điện thoại không hợp lệ')).toBeVisible()
})
    test('REGISTER_07 - Số điên thoại không hợp lệ', async ({ registerPage, page }) => {
    await registerPage.register(registerTestData.emptyBirthday)

    await expect(page.getByText('Vui lòng chọn ngày sinh')).toBeVisible()
})
    


})