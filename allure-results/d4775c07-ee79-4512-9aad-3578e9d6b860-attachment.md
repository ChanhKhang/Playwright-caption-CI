# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: booking.spec.ts >> [BOOK-08] Đổi ngày nhận và trả phòng rồi kiểm tra số đêm
- Location: tests\booking.spec.ts:112:1

# Error details

```
Error: page.goto: Protocol error (Page.navigate): Cannot navigate to invalid URL
Call log:
  - navigating to "/room-detail/1", waiting until "domcontentloaded"

```

# Test source

```ts
  1   | import type { Page } from '@playwright/test';
  2   | 
  3   | export class RoomDetailPage {
  4   |   constructor(private readonly page: Page) {}
  5   | 
  6   |   async open(path: string) {
> 7   |     await this.page.goto(path, { waitUntil: 'domcontentloaded' });
      |                     ^ Error: page.goto: Protocol error (Page.navigate): Cannot navigate to invalid URL
  8   |   }
  9   | 
  10  |   title(name: string) {
  11  |     return this.page.getByRole('heading', { name, exact: true });
  12  |   }
  13  | 
  14  |   get bookingButton() {
  15  |     return this.page.getByRole('button', { name: 'Đặt phòng', exact: true });
  16  |   }
  17  | 
  18  |   get bookingDialog() {
  19  |     return this.page.getByRole('dialog').filter({
  20  |       has: this.page.getByRole('heading', { name: /Bạn có chắc muốn đặt phòng #/ }),
  21  |     });
  22  |   }
  23  | 
  24  |   get minimumGuestNotice() {
  25  |     return this.page.getByText('Phải có tối thiểu 1 khách!', { exact: true });
  26  |   }
  27  | 
  28  |   get checkIn() {
  29  |     return this.page.getByText('Nhận phòng', { exact: true });
  30  |   }
  31  | 
  32  |   get calendar() {
  33  |     return this.page.getByRole('dialog').filter({ has: this.page.locator('.rdrCalendarWrapper') });
  34  |   }
  35  | 
  36  |   get previousMonthButton() {
  37  |     return this.calendar.locator('.rdrPprevButton');
  38  |   }
  39  | 
  40  |   get nextMonthButton() {
  41  |     return this.calendar.locator('.rdrNextButton');
  42  |   }
  43  | 
  44  |   get currentMonthDays() {
  45  |     return this.calendar.locator('.rdrDay:not(.rdrDayPassive):not(.rdrDayDisabled)');
  46  |   }
  47  | 
  48  |   get guestCount() {
  49  |     return this.page.getByText(/^\d+\s+khách$/i, { exact: true });
  50  |   }
  51  | 
  52  |   get signInNotice() {
  53  |     return this.page.getByText('Vui lòng đăng nhập để tiếp tục đặt phòng.', { exact: true });
  54  |   }
  55  | 
  56  |   get commentSignInNotice() {
  57  |     return this.page.getByText('Cần đăng nhập để bình luận', { exact: true });
  58  |   }
  59  | 
  60  |   async addGuest() {
  61  |     await this.page.getByRole('button', { name: '+', exact: true }).click();
  62  |   }
  63  | 
  64  |   async removeGuest() {
  65  |     await this.page.getByRole('button', { name: '–', exact: true }).click();
  66  |   }
  67  | 
  68  |   async openCalendar() {
  69  |     await this.checkIn.click();
  70  |   }
  71  | 
  72  |   async selectCalendarDay(day: number) {
  73  |     await this.currentMonthDays
  74  |       .filter({ has: this.page.getByText(String(day), { exact: true }) })
  75  |       .click();
  76  |   }
  77  | 
  78  |   async selectedCalendarMonth() {
  79  |     const monthIndex = await this.calendar.locator('.rdrMonthPicker select').inputValue();
  80  |     const year = await this.calendar.locator('.rdrYearPicker select').inputValue();
  81  |     const month = String(Number(monthIndex) + 1).padStart(2, '0');
  82  |     return `${month}-${year}`;
  83  |   }
  84  | 
  85  |   get nightSummary() {
  86  |     return this.page.getByText(/^\$\s*\d+\s+X\s+\d+\s+nights$/, { exact: true });
  87  |   }
  88  | 
  89  |   dateInSummary(date: string) {
  90  |     return this.page.getByText(date, { exact: true });
  91  |   }
  92  | 
  93  |   async closeCalendar() {
  94  |     await this.page.keyboard.press('Escape');
  95  |   }
  96  | 
  97  |   async confirmBooking() {
  98  |     await this.bookingDialog.getByRole('button', { name: 'Xác nhận', exact: true }).click();
  99  |   }
  100 | 
  101 |   async requestBooking() {
  102 |     await this.bookingButton.click();
  103 |   }
  104 | }
```