# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: rooms.spec.ts >> [SMK-01] Mở danh sách phòng Hồ Chí Minh
- Location: tests\rooms.spec.ts:5:3

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByRole('link').and(locator('a[href^="/room-detail/"]')).filter({ hasText: 'Hồ Chí Minh' }).first()
Expected: visible
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" getByRole('link').and(locator('a[href^="/room-detail/"]')).filter({ hasText: 'Hồ Chí Minh' }).first() with timeout 5000ms
  - waiting for getByRole('link').and(locator('a[href^="/room-detail/"]')).filter({ hasText: 'Hồ Chí Minh' }).first()

```

```yaml
- img
- navigation:
  - link "Cyber Logo CyberSoft":
    - /url: /
    - img "Cyber Logo"
    - text: CyberSoft
  - button:
    - img
  - list:
    - listitem:
      - link "Home":
        - /url: /
    - listitem:
      - link "About":
        - /url: /rooms/ho-chi-minh
    - listitem:
      - link "Services":
        - /url: /rooms/ho-chi-minh
    - listitem:
      - link "Pricing":
        - /url: "#"
    - listitem:
      - link "Contact":
        - /url: "#"
- paragraph: Không tìm thấy phòng phù hợp cho bạn tại Ho Chi Minh !!!
- paragraph: Địa điểm
- paragraph: Bạn sắp đi đâu?
- paragraph: 12/12/2026 – 19/12/2026
- paragraph: Thêm khách
- img "search"
- button "Loại nơi ở"
- button "Giá"
- button "Đặt ngay"
- button "Phòng và phòng ngủ"
- button "Bộ lọc khác"
- heading "Giới thiệu" [level=2]
- list:
  - listitem:
    - link "Phương thức hoạt động của Cyber":
      - /url: https://cybersoft.edu.vn
  - listitem:
    - link "Trang tin tức":
      - /url: https://cybersoft.edu.vn
  - listitem:
    - link "Nhà đầu tư":
      - /url: https://cybersoft.edu.vn
  - listitem:
    - link "Cyber Plus":
      - /url: https://cybersoft.edu.vn
  - listitem:
    - link "Cyber Luxe":
      - /url: https://cybersoft.edu.vn
  - listitem:
    - link "HotelTonight":
      - /url: https://cybersoft.edu.vn
  - listitem:
    - link "Cyber for Work":
      - /url: https://cybersoft.edu.vn
  - listitem:
    - link "Nhờ có Host, mọi điều đều có thể":
      - /url: https://cybersoft.edu.vn
  - listitem:
    - link "Cơ hội nghề nghiệp":
      - /url: https://cybersoft.edu.vn
  - listitem:
    - link "Thư của nhà sáng lập":
      - /url: https://cybersoft.edu.vn
- heading "Cộng đồng" [level=2]
- list:
  - listitem:
    - link "Sự đa đạng và Cảm giác thân thuộc":
      - /url: https://cybersoft.edu.vn
  - listitem:
    - link "Tiện nghi phù hợp cho người khuyết tật":
      - /url: https://cybersoft.edu.vn
  - listitem:
    - link "Đối tác liên kết Cyber":
      - /url: https://cybersoft.edu.vn
  - listitem:
    - link "Chỗ ở cho tuyến đầu":
      - /url: https://cybersoft.edu.vn
  - listitem:
    - link "Lượt giới thiệu của khách":
      - /url: https://cybersoft.edu.vn
  - listitem:
    - link "CyberSoft.edu.vn":
      - /url: https://cybersoft.edu.vn
- heading "Đón tiếp khách" [level=2]
- list:
  - listitem:
    - link "Cho thuê nhà":
      - /url: https://cybersoft.edu.vn
  - listitem:
    - link "Tổ chức Trải nghiệm trực tuyến":
      - /url: https://cybersoft.edu.vn
  - listitem:
    - link "Tổ chức Trải nghiệm":
      - /url: https://cybersoft.edu.vn
  - listitem:
    - link "Đón tiếp khách có trách nhiệm":
      - /url: https://cybersoft.edu.vn
  - listitem:
    - link "Trung tâm tài nguyên":
      - /url: https://cybersoft.edu.vn
  - listitem:
    - link "Trung tâm cộng đồng":
      - /url: https://cybersoft.edu.vn
- heading "Hỗ trợ" [level=2]
- list:
  - listitem:
    - link "Biện pháp ứng phó đại dịch COVID-19":
      - /url: https://cybersoft.edu.vn
  - listitem:
    - link "Trung tâm trợ giúp":
      - /url: https://cybersoft.edu.vn
  - listitem:
    - link "Các tùy chọn hủy":
      - /url: https://cybersoft.edu.vn
  - listitem:
    - link "Hỗ trợ khu dân cư":
      - /url: https://cybersoft.edu.vn
  - listitem:
    - link "Tin cây và an toàn":
      - /url: https://cybersoft.edu.vn
- text: © 2022 Nguyễn Nhật Sang, Inc.Quyền riêng tư.Điều khoản.Sơ đồ trang web. Tiếng Việt (VN)USDHỗ trợ tài nguyên
```

# Test source

```ts
  1  | import { test ,expect } from '../fixture/fixture';
  2  | import cases from '../data/cases.json' with { type: 'json' };
  3  | const { destinations, room, search } = cases;
  4  | for (const destination of destinations) {
  5  |   test(`[${destination.id}] Mở danh sách phòng ${destination.location}`, {
  6  |     tag: '@smoke',
  7  |   }, async ({ page, homePage, rooms }) => {
  8  |     await test.step('Mở trang chủ Cyberbnb', async () => {
  9  |       await homePage.open();
  10 |       await expect(homePage.heading).toBeVisible();
  11 |     });
  12 |     await test.step(`Chọn lối tắt ${destination.shortcut}`, async () => {
  13 |       await homePage.openFeaturedDestination(destination.shortcut);
  14 |     });
  15 |     await test.step('Kiểm tra đường dẫn và thẻ phòng đúng địa điểm', async () => {
  16 |       await expect(page).toHaveURL(new RegExp(`/rooms/${destination.slug}$`));
> 17 |       await expect(rooms.cardByLocation(destination.location)).toBeVisible();
     |                                                                ^ Error: expect(locator).toBeVisible() failed
  18 |     });
  19 |   });
  20 | }
  21 | 
  22 | test('[ROOM-01] Mở đúng phòng đã chọn từ danh sách', async ({ page, homePage, rooms, detail }) => {
  23 |   await test.step('Mở danh sách phòng Hồ Chí Minh', async () => {
  24 |     await homePage.open();
  25 |     await homePage.openFeaturedDestination(room.locationShortcut);
  26 |     await page.waitForTimeout(2000);
  27 |   });
  28 |   await test.step('Chọn phòng theo tên trong bộ dữ liệu', async () => {
  29 |     await rooms.openRoom(room.path, room.title);
  30 |     await page.waitForTimeout(2000);
  31 |   });
  32 |   await test.step('Kiểm tra tên phòng và nút đặt phòng', async () => {
  33 |     await expect(page).toHaveURL(new RegExp(`${room.path}$`));
  34 |     await expect(detail.title(room.title)).toBeVisible();
  35 |     await expect(detail.bookingButton).toBeVisible();
  36 |     await page.waitForTimeout(2000);
  37 |   });
  38 | });
  39 | 
  40 | for (const destination of search) {
  41 |   test(`[${destination.id}] Tìm phòng theo địa điểm ${destination.location}`, async ({ page, homePage, rooms }) => {
  42 |     await test.step('Mở trang chủ và mở bộ chọn địa điểm', async () => {
  43 |       await homePage.open();
  44 |       await homePage.openLocationPicker();
  45 |     });
  46 |     await test.step(`Chọn ${destination.location} và bấm tìm kiếm`, async () => {
  47 |       await homePage.chooseLocation(destination.location);
  48 |       await homePage.search();
  49 |     });
  50 |     await test.step('Kiểm tra danh sách có kết quả đúng địa điểm', async () => {
  51 |       await expect(page).toHaveURL(new RegExp(`/rooms/${destination.slug}$`));
  52 |       await expect(rooms.cardByLocation(destination.location)).toBeVisible();
  53 |     });
  54 |   });
  55 | }
```