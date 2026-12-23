# Kết nối chế độ khách / Demo

## Thiết lập

1. Tạo một Google Spreadsheet dành riêng cho DEMO.
2. Mở **Tiện ích mở rộng → Apps Script**, dán nội dung `GAS.txt` vào trình soạn thảo. Thay `DEMO_SHEET_ID` bằng ID nằm giữa `/d/` và `/edit` trong URL spreadsheet.
3. Chạy `initializeDemoSheets` một lần và cấp quyền truy cập spreadsheet khi Google yêu cầu. Hàm tạo các tab `Nghe`, `Noi`, `Doc`, `Viet` và hàng tiêu đề. Hàm không ghi đè tab đã có dữ liệu. Nếu spreadsheet có các tab khác, chúng được giữ nguyên.
4. Chọn **Deploy → New deployment → Web app**. Chọn tài khoản của bạn để chạy và chọn phạm vi truy cập phù hợp cho khách sử dụng trang. Sao chép URL kết thúc bằng `/exec`.
5. Dán URL vào `DEMO_WEB_APP_URL` trong `app.html`. Mở `app.html?demo=1` qua trang web của bạn để thử.

Sau khi sửa mã Apps Script, cập nhật phiên bản deployment trong **Manage deployments**. Sửa nội dung ô trong sheet không cần triển khai lại. Nút làm mới tủ bài sẽ tải lại dữ liệu. Trang đọc cũng có nút đồng bộ.

## Nhập nội dung

Giữ nguyên tên cột hàng đầu. Có thể đổi thứ tự cột. Mỗi dòng của `Nghe`, `Noi`, `Viet` là một câu. Các dòng cùng `lessonId` tạo thành một bài trong tab đó. Dùng cùng `unit` và `title` cho các dòng thuộc cùng bài.

### Nghe

- Bắt buộc `lessonId`, `title`, `word`, `context`. `unit` mặc định là 1.
- `context` là câu tiếng Anh, có thể dùng `[____]` thay cho từ cần điền. Ví dụ `The shop is [____].` và `word` là `tidy`.
- `meaning` là nghĩa câu, `vocabMeaning` là nghĩa của từ. `ipa`, `type`, `bgUrl` là tùy chọn.
- `videoId` nhận ID hoặc URL YouTube, hoặc đường dẫn tệp video/âm thanh mà trình duyệt có thể mở. `startTime`, `stopTime` nhận số giây hoặc `phút:giây`. Định dạng ô thành văn bản thuần nếu nhập thời gian. Khi bỏ trống video, cả Demo và chế độ học sinh đều dùng giọng đọc của trình duyệt cho câu.
- `lang` nhận `en`, `ja` hoặc `zh`. Bỏ trống sẽ dùng `en`. Mỗi bài nghe dùng một ngôn ngữ. Chọn ngôn ngữ tương ứng trong tủ Nghe để thấy bài.
- Nếu đã dùng phiên bản Apps Script trước, chạy lại `initializeDemoSheets` để bổ sung cột `lang`. Chạy tùy chọn `addDemoListeningExamples` để thêm bài tiếng Nhật và tiếng Trung vào tab Nghe. Sau đó cập nhật deployment để ứng dụng dùng mã mới.
- Khi không có video, trình duyệt đọc câu bằng giọng theo ngôn ngữ đã chọn. Nếu không nghe thấy, bấm Nghe lại và kiểm tra giọng ngôn ngữ đã cài trên thiết bị.

### Noi và Viet

- Bắt buộc `lessonId`, `title`, `question`, `answer`. `unit` mặc định là 1.
- `question` là câu gợi ý tiếng Việt, `answer` là câu tiếng Anh.
- `hints` tùy chọn, phân cách bằng dấu `|`, ví dụ `The shop|is|tidy`.

### Doc

- Mỗi dòng là một bài. Điền `topic`, `title`, `passage` và `ans1` đến `ans4`.
- Trong `passage`, đặt lần lượt `{1}`, `{2}`, `{3}`, `{4}` vào bốn chỗ trống.
- `dist1`, `dist2` là từ gây nhiễu. `hint1` đến `hint4` là gợi ý, `exp1` đến `exp4` là giải thích.
- `alt1` đến `alt4` chứa đáp án tương đương, phân cách bằng `|`. `emphasisWords` nhận JSON tùy chọn, ví dụ `{"tidy":"gọn gàng"}`.
- `titleVi`, `levelTag`, `imageUrl`, `summaryVi` là tùy chọn.

Ví dụ dữ liệu cho `Noi` hoặc `Viet` sau khi chạy hàm khởi tạo

```tsv
lessonId	unit	title	question	answer	hints
shop1	1	A Cozy Shop	Cửa hàng này rất gọn gàng.	This shop is very tidy.	This shop|is|very tidy
shop1	1	A Cozy Shop	Chúng tôi mở cửa lúc chín giờ.	We open at nine.	We open|at nine
```

Ví dụ `passage` cho tab `Doc`

```text
The shop opens at {1}. It is very {2}. Mai buys a blue {3}. The cashier helps the {4}.
```

Điền `ans1` đến `ans4` lần lượt là `nine`, `tidy`, `jacket`, `customer`.

## Cách hoạt động

Apps Script trả JSON cho yêu cầu GET `?action=getDemoContent`. Ứng dụng đọc bốn tab từ cùng một spreadsheet và dùng giao diện luyện tập hiện có. Tiến độ demo được giữ trong bộ nhớ của trang. Kết quả, bản ghi âm và sổ từ demo không được gửi về sheet. Sổ từ dùng bộ nhớ phiên của trình duyệt. Tải lại trang sẽ đặt lại tiến độ trong bộ nhớ. Nếu chưa cấu hình hoặc sheet không đọc được, demo hiển thị lỗi thay vì dùng bài viết sẵn.
