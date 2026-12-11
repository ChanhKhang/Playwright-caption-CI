import { test ,expect } from '../fixture/fixture';
import cases from '../data/cases.json' with { type: 'json' };
const { destinations, room, search } = cases;
for (const destination of destinations) {
  test(`[${destination.id}] Mở danh sách phòng ${destination.location}`, {
    tag: '@smoke',
  }, async ({ page, homePage, rooms }) => {
    await test.step('Mở trang chủ Cyberbnb', async () => {
      await homePage.open();
      await expect(homePage.heading).toBeVisible();
    });
    await test.step(`Chọn lối tắt ${destination.shortcut}`, async () => {
      await homePage.openFeaturedDestination(destination.shortcut);
    });
    await test.step('Kiểm tra đường dẫn và thẻ phòng đúng địa điểm', async () => {
      await expect(page).toHaveURL(new RegExp(`/rooms/${destination.slug}$`));
      await expect(rooms.cardByLocation(destination.location)).toBeVisible();
    });
  });
}

test('[ROOM-01] Mở đúng phòng đã chọn từ danh sách', async ({ page, homePage, rooms, detail }) => {
  await test.step('Mở danh sách phòng Hồ Chí Minh', async () => {
    await homePage.open();
    await homePage.openFeaturedDestination(room.locationShortcut);
    await page.waitForTimeout(2000);
  });
  await test.step('Chọn phòng theo tên trong bộ dữ liệu', async () => {
    await rooms.openRoom(room.path, room.title);
    await page.waitForTimeout(2000);
  });
  await test.step('Kiểm tra tên phòng và nút đặt phòng', async () => {
    await expect(page).toHaveURL(new RegExp(`${room.path}$`));
    await expect(detail.title(room.title)).toBeVisible();
    await expect(detail.bookingButton).toBeVisible();
    await page.waitForTimeout(2000);
  });
});

for (const destination of search) {
  test(`[${destination.id}] Tìm phòng theo địa điểm ${destination.location}`, async ({ page, homePage, rooms }) => {
    await test.step('Mở trang chủ và mở bộ chọn địa điểm', async () => {
      await homePage.open();
      await homePage.openLocationPicker();
    });
    await test.step(`Chọn ${destination.location} và bấm tìm kiếm`, async () => {
      await homePage.chooseLocation(destination.location);
      await homePage.search();
    });
    await test.step('Kiểm tra danh sách có kết quả đúng địa điểm', async () => {
      await expect(page).toHaveURL(new RegExp(`/rooms/${destination.slug}$`));
      await expect(rooms.cardByLocation(destination.location)).toBeVisible();
    });
  });
}