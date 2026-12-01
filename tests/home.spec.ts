// import { HomePage } from "../pages/HomePage";
// import {test,expect} from '../fixture/fixture'
// //thay thế bằng test,expect từ fixture 
// //Lưu ý : NÊN move logic tạo page vào trong fixture của playwright (ưu tiên cao hơn)hoặc beforeEach()
// //Lợi ích:
// //- Giảm code lặp lại
// //- Tập hợp logic quan trọng của playwright .VD:{page} là fixture của playwright
// test('Tìm kiếm thành công', async ({ homePage,loginPage,page }) => {

//     // Mở website
//     await homePage.open()
//     await loginPage.openLogoPopup()
//     await loginPage.login('test18@gmail.com', '123456')
//     // Chọn thành phố
//     await homePage.searchcity()
//     await page.waitForTimeout(2000)
//     // Tăng số lượng khách lên 3
//     await homePage.increaseGuests(3)
//     // Kiểm tra số lượng khách
//     await expect(homePage.quantity).toHaveText('3')
//     await page.waitForTimeout(2000)
// })