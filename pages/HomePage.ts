// import { Locator, Page } from "@playwright/test";
// import { expect } from '@playwright/test';
// export class HomePage {
// readonly page:Page
// readonly location:Locator
// readonly city:Locator
// readonly addpassenger:Locator
// readonly searchbtn:Locator
// readonly plusbtn:Locator
// readonly quantity:Locator
// constructor(page:Page){
//     this.page=page
//     this.location=page.locator('//p[@class="text-sm"]');
//     this.city=page.locator('//img[@src="https://airbnbnew.cybersoft.edu.vn/images/vt1.jpg"]')
//     this.addpassenger=page.locator('p', { hasText: 'Thêm khách' })
//     this.searchbtn=page.getByRole('img', { name: 'search' })
//     this.plusbtn = page.getByRole('button').filter({ has: page.locator('div', { hasText: /^\+$/ })})
//     this.quantity=this.plusbtn.locator('xpath=preceding-sibling::*[1]')
// }
//     open = async(): Promise<void> =>{
//         await this.page.goto('https://demo5.cybersoft.edu.vn/')
//     }
//     searchcity = async():Promise<void>=>{
//         await this.location.click()
//         await this.city.click()
//     }
//     openGuestPanel = async (): Promise<void> => {
//     if (!(await this.plusbtn.isVisible())) {
//         await this.addpassenger.click()
//     }

//     await expect(this.plusbtn).toBeVisible()
// }
//     getGuestCount = async (): Promise<number> => {
//     return Number((await this.quantity.innerText()).trim())
// }
//     increaseGuests = async (target: number): Promise<void> => {
//     await this.openGuestPanel()

//     let current = await this.getGuestCount()
//     while (current < target) {
//         await this.plusbtn.click()
//         current++
//         await expect(this.quantity).toHaveText(String(current))   // chờ số đổi rồi mới bấm tiếp
//     }
//     }
// }
import type { Page } from '@playwright/test';

export class HomePage {
  constructor(private readonly page: Page) {}

  get heading() {
    return this.page.getByRole('heading', { name: 'Cyberbnb', exact: true });
  }

  async open() {
    await this.page.goto('/', { waitUntil: 'domcontentloaded' });
  }

  async openFeaturedDestination(label: string) {
    await this.page.getByRole('link', { name: label, exact: true }).click();
  }

  async openLocationPicker() {
    await this.page.getByText('Bạn sắp đi đâu?', { exact: true }).click();
  }

  async chooseLocation(location: string) {
    await this.page.getByRole('paragraph')
      .and(this.page.getByText(location, { exact: true })).click();
  }
async addGuest() {
        await this.page.getByText('Thêm khách').click();

        await this.page.getByRole('button', {
            name: '+'
        }).click();
    }

 async selectDate(startDate: string, endDate: string) {

    const selectDay = async (date: string) => {

        const [year, month, day] = date.split('-');

        const monthName = new Date(
            Number(year),
            Number(month) - 1
        ).toLocaleString('en-US', { month: 'short' });

        const monthYear = `${monthName} ${year}`;

        const monthLocator = this.page
            .locator('.rdrMonth')
            .filter({
                has: this.page.locator('.rdrMonthName', {
                    hasText: new RegExp(`^${monthYear}$`)
                })
            });

        const dayButton = monthLocator
            .locator('button.rdrDay:not(.rdrDayPassive)')
            .filter({
                hasText: new RegExp(`^\\s*${Number(day)}\\s*$`)
            });

        console.log('Đang chọn ngày:', date);
        console.log('Số phần tử:', await dayButton.count());

        await dayButton.click();
    };

    // Chọn ngày bắt đầu
    await selectDay(startDate);

    // Chọn ngày kết thúc
    await selectDay(endDate);
}


  async search() {
    await this.page.getByRole('img', { name: 'search', exact: true }).click();
  }
  async chooseday( startDate: string,endDate: string) {
    await this.page.locator('p').filter({ hasText: /^\d{2}\/\d{2}\/\d{4}/ }).click();}
//     // await this.page.locator('.rdrDayNumber').getByText(startDate, { exact: true }).click();
//     // await this.page.locator('.rdrDayNumber').getByText(endDate, { exact: true }).click();
//   }
 
    // Chọn phòng
    async selectRoom() {
        await this.page.getByRole('link', {
            name: 'prev next Guest favorite Toàn'
        }).first().click();
    }
}
