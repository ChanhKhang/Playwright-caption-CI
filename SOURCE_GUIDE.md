# Giải thích source Playwright Demo 5

Dự án chạy kiểm thử đầu cuối trên Cyberbnb. Phạm vi gồm điều hướng đến danh sách phòng, tìm theo địa điểm, xem chi tiết, kiểm tra số khách và lịch, thông báo dành cho khách chưa đăng nhập, và xác nhận tạo lượt đặt phòng với tài khoản test của nhóm. Phần kiểm thử đăng nhập và đăng ký do thành viên khác phụ trách.

## 1. Một test chạy như thế nào?

1. `npm test` gọi Playwright Test. Runner đọc `playwright.config.ts`, nạp `.env` nếu có và tìm file `*.spec.ts` trong `tests/`.
2. Mỗi test nhận `page` do Playwright tạo trong browser context riêng. `fixtures/base-test.ts` dùng cùng `page` để tạo những Page Objects mà test yêu cầu.
3. File spec lấy dữ liệu từ `data/cases.json`, gọi thao tác trên Page Objects và dùng `expect()` để đối chiếu kết quả với test case. Ví dụ `home.chooseLocation()` thực hiện thao tác, còn spec quyết định URL và kết quả nào là đúng.
4. `test.step()` đặt tên từng bước để xem trong HTML report. `reporters/steps.ts` đồng thời in tên bước, trạng thái và thời gian ra terminal.

Ví dụ `SRC-01` lấy Hồ Chí Minh và slug `ho-chi-minh` từ JSON. Spec mở trang chủ, dùng `HomePage` để chọn địa điểm và tìm kiếm, rồi kiểm tra URL kết thúc bằng `/rooms/ho-chi-minh` và có ít nhất một thẻ phòng hiển thị địa điểm đó.

## 2. Các file ở thư mục gốc

| File | Dùng để làm gì | Khi nào cần sửa |
|---|---|---|
| [README.md](../README.md) | Điểm bắt đầu dành cho người chạy dự án. Có cách cài Node, chạy test trên Windows, mở báo cáo và chuẩn bị phiên cho BOOK-05. | Khi đổi cách cài, câu lệnh chạy hoặc điều kiện thiết lập. |
| [package.json](../package.json) | Khai báo Node.js từ phiên bản 22, Playwright Test, TypeScript và kiểu dữ liệu Node. Định nghĩa bốn lệnh npm dùng hằng ngày. `private: true` ngăn publish package lên npm. | Khi đổi phiên bản Node hỗ trợ, dependency hoặc lệnh npm. |
| [package-lock.json](../package-lock.json) | Ghi cây dependency, bản tải về và mã kiểm tra toàn vẹn. `npm ci` dùng file này để tái lập bộ dependency. | Để npm cập nhật khi thêm hoặc nâng phiên bản package. Commit cùng `package.json`. |
| [tsconfig.json](../tsconfig.json) | Cấu hình kiểm tra kiểu TypeScript cho config, Pages, fixtures, reporter và specs. `strict` bật kiểm tra chặt, `resolveJsonModule` cho phép import JSON và `noEmit` giữ quá trình kiểm tra kiểu không sinh file JS. | Khi thêm thư mục TypeScript cần kiểm tra hoặc đổi chuẩn biên dịch. |
| [playwright.config.ts](../playwright.config.ts) | Nạp biến môi trường, kiểm tra tên trình duyệt, cấu hình thư mục test, timeout, workers, viewport 1440 × 900 và báo cáo. | Khi đổi cấu hình chạy chung hoặc cách thu thập kết quả. |
| [.env.example](../.env.example) | Mẫu các biến cấu hình có thể sao chép thành `.env`. Có chỗ cấu hình file phiên của tài khoản test. | Khi bổ sung biến cấu hình có ích cho người chạy dự án. |
| [.gitignore](../.gitignore) | Bỏ qua dependencies đã cài, output test, report, `.env` và phiên trong `playwright/.auth/`. | Khi dự án có thêm thư mục output hoặc dữ liệu cục bộ cần tránh commit. |

### Biến cấu hình

| Biến | Mặc định | Tác dụng |
|---|---|---|
| `BASE_URL` | `https://demo5.cybersoft.edu.vn` | Địa chỉ gốc dùng cho các lệnh mở đường dẫn tương đối như `/` và `/room-detail/1`. |
| `BROWSER` | `chromium` | Có thể đặt `chromium`, `firefox` hoặc `webkit`. Dự án đã được xác minh trên Chromium. |
| `HEADLESS` | `true` | Đặt `false` để hiện cửa sổ trình duyệt. |
| `TEST_TIMEOUT_MS` | `60000` | Thời gian tối đa của một test theo mili giây. |
| `EXPECT_TIMEOUT_MS` | `18000` | Thời gian dành cho assertion có cơ chế chờ, trước khi báo lỗi. |
| `WORKERS` | `1` | Số worker Playwright có thể chạy cùng lúc. |
| `BOOKING_STORAGE_STATE` | Bỏ trống | Đường dẫn đến JSON lưu phiên của tài khoản test dùng riêng cho BOOK-05. |
| `ENABLE_BOOKING_WRITE` | `false` | Đặt `true` khi chủ động chạy ca tạo lượt đặt phòng. |
| `BROWSER_EXECUTABLE_PATH`, `PLAYWRIGHT_PROXY` | Bỏ trống | Tuỳ chọn trong config cho môi trường cần browser riêng hoặc proxy. |

## 3. Page Objects và fixture

Mỗi Page Object giữ locator và thao tác của một màn hình. Đặt assertion trong spec để đọc được điều kiện pass ngay tại kịch bản.

### [pages/HomePage.ts](../pages/HomePage.ts)

| Thành phần | Vai trò |
|---|---|
| `open()`, `heading` | Mở trang chủ và cung cấp locator tiêu đề Cyberbnb để spec xác nhận trang đã hiển thị. |
| `openFeaturedDestination(label)` | Bấm lối tắt theo tên hiển thị. Các case `SMK-01` đến `SMK-04` dùng thao tác này. |
| `openLocationPicker()`, `chooseLocation(location)` | Mở bộ chọn qua dòng “Bạn sắp đi đâu?”, rồi bấm mục có tên địa điểm. Locator kết hợp role `paragraph` và text chính xác vì trang chủ cũng có thể hiển thị địa điểm trùng tên trong một thẻ khác. |
| `search()` | Bấm biểu tượng tìm kiếm thông qua tên truy cập `search`. |

### [pages/RoomsPage.ts](../pages/RoomsPage.ts)

| Thành phần | Vai trò |
|---|---|
| `cards` | Tập hợp các link dẫn tới `/room-detail/…` trong danh sách. |
| `cardByLocation(location)` | Trả về thẻ đầu tiên khớp địa điểm. Spec dùng locator này để xác minh có ít nhất một kết quả. |
| `openRoom(path, title)` | Chọn phòng bằng cả đường dẫn và tên hiển thị để xử lý trường hợp các phòng trong dữ liệu dùng chung trùng tên. |

### [pages/RoomDetailPage.ts](../pages/RoomDetailPage.ts)

| Thành phần | Vai trò |
|---|---|
| `open(path)`, `title(name)` | Mở trang chi tiết trực tiếp và tìm tiêu đề phòng theo tên. |
| `bookingButton`, `requestBooking()` | Tìm và bấm nút “Đặt phòng”. |
| `bookingDialog`, `confirmBooking()` | Khoanh vùng hộp thoại có tiêu đề xác nhận đặt phòng, sau đó bấm “Xác nhận” trong đúng hộp thoại. |
| `guestCount`, `addGuest()`, `removeGuest()` | Đọc số khách hiển thị và thao tác với nút cộng, trừ. |
| `minimumGuestNotice`, `signInNotice`, `commentSignInNotice` | Tìm các thông báo để spec kiểm tra giới hạn tối thiểu và hành vi của phiên khách. |
| `checkIn`, `calendar`, `openCalendar()`, `closeCalendar()` | Mở lịch qua ô “Nhận phòng”, định vị đúng hộp thoại lịch và đóng bằng Escape. |
| `previousMonthButton`, `nextMonthButton`, `currentMonthDays` | Điều hướng lịch. Chỉ giữ các ngày đang bật trong tháng hiển thị để loại bỏ ngày của tháng liền kề và ô bị vô hiệu hóa. |
| `selectCalendarDay(day)`, `selectedCalendarMonth()` | Bấm ngày theo số và đọc tháng, năm từ các ô chọn lịch. Kết quả tháng trả về theo `MM-YYYY`. |
| `dateInSummary(date)`, `nightSummary` | Tìm ngày đã chọn và dòng tính số đêm trên phần tóm tắt đặt phòng. |

### [fixtures/base-test.ts](../fixtures/base-test.ts)

Mở rộng `test` bằng `base.extend<Pages>()`. Khi spec khai báo `({ page, home, rooms, detail })`, Playwright cấp trang và các Page Object tương ứng. Cả ba Page Objects dùng chung trang trong kịch bản đó nên điều hướng từ trang chủ sang danh sách rồi vào chi tiết diễn ra liền mạch. Sang test khác, Playwright tạo context mới. File này cũng xuất lại `expect` để các spec import từ cùng một nơi.

## 4. Kịch bản và dữ liệu

| File | Case | Kiểm tra |
|---|---|---|
| [tests/rooms.spec.ts](../tests/rooms.spec.ts) | `SMK-01–04`, `SRC-01–02`, `ROOM-01` | Bốn lối tắt trên trang chủ, tìm theo Hồ Chí Minh và Đà Nẵng, mở đúng chi tiết phòng từ kết quả. Khi kiểm tra danh sách, spec đối chiếu cả URL lẫn thẻ phòng. |
| [tests/booking.spec.ts](../tests/booking.spec.ts) | `BOOK-01–04`, `BOOK-06–08`, `REV-01` | Số khách mặc định và nút tăng giảm, giới hạn từ một khách đến sức chứa phòng, xem lịch, giới hạn lùi tháng, đổi ngày và tính số đêm, thông báo yêu cầu đăng nhập khi đặt phòng hoặc bình luận. `beforeEach` mở sẵn phòng mẫu và kiểm tra tên phòng. |
| [tests/booking-write.spec.ts](../tests/booking-write.spec.ts) | `BOOK-05`, tag `@booking-write` | Với phiên tài khoản test, mở hộp thoại và xác nhận để tạo lượt đặt phòng. Kiểm tra request `POST /api/dat-phong`, HTTP thành công, đúng mã phòng, một khách, ngày trả sau ngày nhận, thông báo hiển thị và hộp thoại đóng. |
| [data/cases.json](../data/cases.json) | Dữ liệu cho specs | Chứa `destinations` cho bốn lối tắt, `search` cho hai địa điểm tìm kiếm, `room` cho đường dẫn và sức chứa phòng mẫu, `bookingDates` cho cặp ngày 10 và 12 của tháng tiếp theo. Mỗi phần tử trong hai mảng địa điểm tạo một case độc lập. |
| [docs/test-cases.csv](test-cases.csv) | 16 case, có thể nhập vào Google Sheets | Chứa ID, chức năng, loại test, ưu tiên, tiền điều kiện, dữ liệu, các bước, kết quả mong đợi và file script. Dùng ID để đối chiếu với báo cáo. |
| [docs/SOURCE_GUIDE.md](SOURCE_GUIDE.md) | Tài liệu này | Giải thích cấu trúc, điểm liên kết, các kiểm tra và cách đọc kết quả. |

### Hai kịch bản lịch

- **BOOK-07** lấy tháng hiện tại từ đồng hồ của trình duyệt. Kịch bản bấm lùi tháng, sau đó kiểm tra bộ chọn vẫn ở tháng có ngày đặt hợp lệ sớm nhất. `expect.poll()` đọc lại giá trị cho đến khi UI cập nhật.
- **BOOK-08** chọn ngày 10 và 12 trong tháng tiếp theo lấy từ lịch đang mở, kiểm tra hai ngày trên bảng tóm tắt và đối chiếu số đêm bằng hiệu hai ngày.

### Kịch bản tạo đặt phòng

`BOOK-05` được bỏ qua nếu thiếu một trong hai điều kiện bật tạo lượt đặt và file phiên. Khi chạy, kịch bản đăng ký `waitForResponse()` cùng lúc với lệnh bấm xác nhận để bắt đúng phản hồi, sau đó kiểm tra cả dữ liệu gửi lên lẫn UI. Kịch bản dùng ngày mặc định đang hiển thị và một khách. Trace được tắt riêng trong file này để giảm lưu dấu vết phiên xác thực. Giữ file phiên trong `playwright/.auth/` và kiểm tra báo cáo có thông tin tài khoản trước khi chia sẻ.

## 5. Báo cáo và xử lý lỗi

[reporters/steps.ts](../reporters/steps.ts) nghe sự kiện `onStepEnd`. Reporter chỉ in những bước khai báo bằng `test.step()`, với `OK` hoặc `FAIL`, tiêu đề test, tên bước và thời gian. Reporter `list` tổng hợp kết quả trực tiếp. Reporter HTML lưu báo cáo vào `playwright-report/`. Các lần chạy có test fail có thể tạo ảnh và trace theo cấu hình trong `test-results/`.

| Tình huống | Kiểm tra |
|---|---|
| Sai URL sau khi tìm phòng | Xem bước chọn địa điểm và đối chiếu `slug` trong JSON với URL thực tế. |
| Đúng URL nhưng thẻ phòng không hiện | Kiểm tra dữ liệu Demo 5, địa điểm trong thẻ và timeout của assertion. |
| Locator trùng nhiều phần tử | Xem DOM trong Playwright UI Mode và khoanh vùng bằng role, text hoặc đường dẫn thực tế. |
| Phòng mẫu đổi tên hoặc sức chứa | Xác nhận lại phòng mẫu, cập nhật `room` trong JSON và các giá trị tương ứng trong CSV. |
| BOOK-05 có trạng thái skipped | Kiểm tra hai biến cấu hình ở README. Nếu đã bật mà vẫn thiếu hộp thoại xác nhận, kiểm tra phiên tài khoản test còn hiệu lực. |

## 6. Chạy và mở rộng

```powershell
npm ci
npx playwright install chromium
npm run typecheck
npm test -- --grep "SRC-01"
npm run report
```

Để thêm một địa điểm smoke, thêm bản ghi có ID mới, `shortcut`, `location` và `slug` vào `destinations` trong JSON. Thêm dòng cùng ID vào CSV, chạy ca mới bằng `--grep` rồi xem kết quả trong report. Khi thêm thao tác cho màn hình hiện có, đưa locator và thao tác vào Page Object tương ứng, đặt kỳ vọng của kịch bản trong spec.
