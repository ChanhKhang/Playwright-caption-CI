# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: rooms.spec.ts >> [ROOM-01] Mở đúng phòng đã chọn từ danh sách
- Location: tests\rooms.spec.ts:22:1

# Error details

```
Error: page.goto: Protocol error (Page.navigate): Cannot navigate to invalid URL
Call log:
  - navigating to "/", waiting until "domcontentloaded"

```

# Test source

```ts
  1   | // import { Locator, Page } from "@playwright/test";
  2   | // import { expect } from '@playwright/test';
  3   | // export class HomePage {
  4   | // readonly page:Page
  5   | // readonly location:Locator
  6   | // readonly city:Locator
  7   | // readonly addpassenger:Locator
  8   | // readonly searchbtn:Locator
  9   | // readonly plusbtn:Locator
  10  | // readonly quantity:Locator
  11  | // constructor(page:Page){
  12  | //     this.page=page
  13  | //     this.location=page.locator('//p[@class="text-sm"]');
  14  | //     this.city=page.locator('//img[@src="https://airbnbnew.cybersoft.edu.vn/images/vt1.jpg"]')
  15  | //     this.addpassenger=page.locator('p', { hasText: 'Thêm khách' })
  16  | //     this.searchbtn=page.getByRole('img', { name: 'search' })
  17  | //     this.plusbtn = page.getByRole('button').filter({ has: page.locator('div', { hasText: /^\+$/ })})
  18  | //     this.quantity=this.plusbtn.locator('xpath=preceding-sibling::*[1]')
  19  | // }
  20  | //     open = async(): Promise<void> =>{
  21  | //         await this.page.goto('https://demo5.cybersoft.edu.vn/')
  22  | //     }
  23  | //     searchcity = async():Promise<void>=>{
  24  | //         await this.location.click()
  25  | //         await this.city.click()
  26  | //     }
  27  | //     openGuestPanel = async (): Promise<void> => {
  28  | //     if (!(await this.plusbtn.isVisible())) {
  29  | //         await this.addpassenger.click()
  30  | //     }
  31  | 
  32  | //     await expect(this.plusbtn).toBeVisible()
  33  | // }
  34  | //     getGuestCount = async (): Promise<number> => {
  35  | //     return Number((await this.quantity.innerText()).trim())
  36  | // }
  37  | //     increaseGuests = async (target: number): Promise<void> => {
  38  | //     await this.openGuestPanel()
  39  | 
  40  | //     let current = await this.getGuestCount()
  41  | //     while (current < target) {
  42  | //         await this.plusbtn.click()
  43  | //         current++
  44  | //         await expect(this.quantity).toHaveText(String(current))   // chờ số đổi rồi mới bấm tiếp
  45  | //     }
  46  | //     }
  47  | // }
  48  | import type { Page } from '@playwright/test';
  49  | 
  50  | export class HomePage {
  51  |   constructor(private readonly page: Page) {}
  52  | 
  53  |   get heading() {
  54  |     return this.page.getByRole('heading', { name: 'Cyberbnb', exact: true });
  55  |   }
  56  | 
  57  |   async open() {
> 58  |     await this.page.goto('/', { waitUntil: 'domcontentloaded' });
      |                     ^ Error: page.goto: Protocol error (Page.navigate): Cannot navigate to invalid URL
  59  |   }
  60  | 
  61  |   async openFeaturedDestination(label: string) {
  62  |     await this.page.getByRole('link', { name: label, exact: true }).click();
  63  |   }
  64  | 
  65  |   async openLocationPicker() {
  66  |     await this.page.getByText('Bạn sắp đi đâu?', { exact: true }).click();
  67  |   }
  68  | 
  69  |   async chooseLocation(location: string) {
  70  |     await this.page.getByRole('paragraph')
  71  |       .and(this.page.getByText(location, { exact: true })).click();
  72  |   }
  73  | async addGuest() {
  74  |         await this.page.getByText('Thêm khách').click();
  75  | 
  76  |         await this.page.getByRole('button', {
  77  |             name: '+'
  78  |         }).click();
  79  |     }
  80  | 
  81  |  async selectDate(startDate: string, endDate: string) {
  82  | 
  83  |     const selectDay = async (date: string) => {
  84  | 
  85  |         const [year, month, day] = date.split('-');
  86  | 
  87  |         const monthName = new Date(
  88  |             Number(year),
  89  |             Number(month) - 1
  90  |         ).toLocaleString('en-US', { month: 'short' });
  91  | 
  92  |         const monthYear = `${monthName} ${year}`;
  93  | 
  94  |         const monthLocator = this.page
  95  |             .locator('.rdrMonth')
  96  |             .filter({
  97  |                 has: this.page.locator('.rdrMonthName', {
  98  |                     hasText: new RegExp(`^${monthYear}$`)
  99  |                 })
  100 |             });
  101 | 
  102 |         const dayButton = monthLocator
  103 |             .locator('button.rdrDay:not(.rdrDayPassive)')
  104 |             .filter({
  105 |                 hasText: new RegExp(`^\\s*${Number(day)}\\s*$`)
  106 |             });
  107 | 
  108 |         console.log('Đang chọn ngày:', date);
  109 |         console.log('Số phần tử:', await dayButton.count());
  110 | 
  111 |         await dayButton.click();
  112 |     };
  113 | 
  114 |     // Chọn ngày bắt đầu
  115 |     await selectDay(startDate);
  116 | 
  117 |     // Chọn ngày kết thúc
  118 |     await selectDay(endDate);
  119 | }
  120 | 
  121 | 
  122 |   async search() {
  123 |     await this.page.getByRole('img', { name: 'search', exact: true }).click();
  124 |   }
  125 |   async chooseday( startDate: string,endDate: string) {
  126 |     await this.page.locator('p').filter({ hasText: /^\d{2}\/\d{2}\/\d{4}/ }).click();}
  127 | //     // await this.page.locator('.rdrDayNumber').getByText(startDate, { exact: true }).click();
  128 | //     // await this.page.locator('.rdrDayNumber').getByText(endDate, { exact: true }).click();
  129 | //   }
  130 |  
  131 |     // Chọn phòng
  132 |     async selectRoom() {
  133 |         await this.page.getByRole('link', {
  134 |             name: 'prev next Guest favorite Toàn'
  135 |         }).first().click();
  136 |     }
  137 | }
  138 | 
```