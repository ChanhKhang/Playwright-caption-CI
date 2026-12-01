
// flow:
// - kế thùa lại object test của playwright và bổ sung các page vào trong test
import {test as base} from '@playwright/test'
import { HomePage } from '../pages/HomePage'
import { LoginPage } from '../pages/LoginPage'
import { RegisterPage } from '../pages/RegisterPage'
import { RoomsPage } from '../pages/RoomsPage';
import { RoomDetailPage } from '../pages/RoomDetailPage';
type Fixtures = {
    homePage: HomePage,
    loginPage: LoginPage,
    registerPage:RegisterPage
    // home: HomePage;
  rooms: RoomsPage;
  detail: RoomDetailPage;
}

export const test = base.extend<Fixtures>({
    // khi thêm page vào fixture cần thỏa các điều kiện sau:
    // - dùng keyword use()
    // - bên trong use() tạo đối tượng page tương ứng
    homePage: async ({page}, use) => {
        await use(new HomePage(page))
    },
    loginPage: async ({page}, use) => {
        await use(new LoginPage(page))
    },
    registerPage: async({page},use)=>{
        await use(new RegisterPage(page))
    },
    rooms: async ({ page }, use) => { await use(new RoomsPage(page)); },
    detail: async ({ page }, use) => { await use(new RoomDetailPage(page)); },
})

// export expect ở trong này để sử dụng trong các test
export {expect} from '@playwright/test'