import { test, expect } from '../fixture/fixture';
import cases from '../data/cases.json' with { type: 'json' };
const { destinations, room, search,bookingDates } = cases;
//beforeEach: xử lý logic trước khi chạy test scripts
test.beforeEach(async ({ detail, homePage }) => {
  await test.step('Mở chi tiết phòng mẫu', async () => {
    await detail.open(room.path);
    await expect(detail.title(room.title)).toBeVisible();
    // await test.step('Mở trang home', async () => {
    //   await homePage.open()});
  });
});
test('[BOOK-01] Tìm kiếm phòng thành công', async ({ detail,page ,homePage}) => {

// await homePage.openLocationPicker()
// await homePage.chooseLocation('Hồ Chí Minh')
// await homePage.chooseday('2026-12-01','2026-12-05')
// await homePage.selectDate('2026-12-01','2026-12-05')
// await homePage.search()
await homePage.open()
await homePage.openLocationPicker()
await homePage.chooseLocation('Nha Trang')
await homePage.chooseday('2026-12-01','2026-12-05')
await homePage.selectDate('2026-12-01','2026-12-05')
await homePage.addGuest()
await homePage.search()
await homePage.selectRoom()
await page.waitForTimeout(10000)

})
test('[BOOK-02] Tăng và giảm số khách trong khu vực đặt phòng', async ({ detail,page }) => {
  await test.step('Kiểm tra số khách mặc định', async () => {
    await expect(detail.guestCount).toHaveText(/^1\s+khách$/i);
    await page.waitForTimeout(2000)
  });
  await test.step('Tăng lên hai khách', async () => {
    await detail.addGuest();
    await expect(detail.guestCount).toHaveText(/^2\s+khách$/i);
    await page.waitForTimeout(2000)
  });
  await test.step('Giảm về một khách', async () => {
    await detail.removeGuest();
    await expect(detail.guestCount).toHaveText(/^1\s+khách$/i);
    await page.waitForTimeout(2000)
  });
});


test('[BOOK-03] Khách chưa đăng nhập được nhắc khi đặt phòng', async ({ detail,page }) => {
  await test.step('Bấm Đặt phòng trong phiên khách', async () => {
    await detail.requestBooking();
  });
  await test.step('Kiểm tra thông báo yêu cầu đăng nhập', async () => {
    await expect(detail.signInNotice).toBeVisible();
    await page.waitForTimeout(2000)
  });
});

test('[REV-01] Chi tiết phòng nhắc đăng nhập để bình luận', async ({ detail }) => {
  await test.step('Kiểm tra nhắc đăng nhập để bình luận', async () => {
    await expect(detail.commentSignInNotice).toBeVisible();
  });
});

test('[BOOK-04] Không giảm số khách xuống dưới một', async ({ detail }) => {
  await test.step('Bấm giảm khi đang có một khách', async () => {
    await expect(detail.guestCount).toHaveText(/^1\s+khách$/i);
    await detail.removeGuest();
  });
  await test.step('Kiểm tra cảnh báo và giữ nguyên số khách', async () => {
    await expect(detail.minimumGuestNotice).toBeVisible();
    await expect(detail.guestCount).toHaveText(/^1\s+khách$/i);
  });
});

test('[BOOK-05] Có thể mở lịch chọn ngày từ chi tiết phòng', async ({ detail }) => {
  await test.step('Bấm vào Nhận phòng', async () => { await detail.openCalendar(); });
  await test.step('Kiểm tra lịch chọn ngày hiển thị', async () => {
    await expect(detail.calendar).toBeVisible();
  });
});

test('[BOOK-06] Không tăng số khách vượt sức chứa của phòng', async ({ detail,page }) => {
  await test.step(`Tăng số khách đến giới hạn ${room.capacity}`, async () => {
    for (let guests = 1; guests < room.capacity; guests++) {
      await detail.addGuest();
    }
    await expect(detail.guestCount).toHaveText(new RegExp(`^${room.capacity}\\s+khách$`, 'i'));
    await page.waitForTimeout(2000)
  });
  await test.step('Thử tăng thêm và kiểm tra số khách giữ nguyên', async () => {
    await detail.addGuest();
    await expect(detail.guestCount).toHaveText(new RegExp(`^${room.capacity}\\s+khách$`, 'i'));
    await page.waitForTimeout(2000)
  });
});

test('[BOOK-07] Lịch không lùi trước tháng có ngày đặt hợp lệ', async ({ page, detail }) => {
  const earliestMonth = await page.evaluate(() => {
    const today = new Date();
    const month = String(today.getMonth() + 1).padStart(2, '0');
    return `${month}-${today.getFullYear()}`;
  });
  await test.step('Mở lịch và điều hướng về giới hạn dưới', async () => {
    await detail.openCalendar();
    await detail.previousMonthButton.click();
    await expect.poll(() => detail.selectedCalendarMonth()).toBe(earliestMonth);
  });
  await test.step('Thử lùi thêm một tháng và kiểm tra giới hạn giữ nguyên', async () => {
    await detail.previousMonthButton.click();
    await expect.poll(() => detail.selectedCalendarMonth()).toBe(earliestMonth);
  });
});

test('[BOOK-08] Đổi ngày nhận và trả phòng rồi kiểm tra số đêm', async ({ detail }) => {
  const { checkInDay, checkOutDay } = bookingDates;
  const month = await test.step('Chọn ngày nhận và trả phòng trong tháng tiếp theo', async () => {
    await detail.openCalendar();
    await detail.nextMonthButton.click();
    const selectedMonth = await detail.selectedCalendarMonth();
    await detail.selectCalendarDay(checkInDay);
    await detail.selectCalendarDay(checkOutDay);
    await detail.closeCalendar();
    await expect(detail.calendar).toBeHidden();
    return selectedMonth;
  });
  await test.step('Đối chiếu ngày đã chọn và số đêm trên chi tiết phòng', async () => {
    await expect(detail.dateInSummary(`${checkInDay}-${month}`)).toBeVisible();
    await expect(detail.dateInSummary(`${checkOutDay}-${month}`)).toBeVisible();
    await expect(detail.nightSummary).toContainText(`X ${checkOutDay - checkInDay} nights`);
  });
});