# Hệ thống Quản lý Sinh viên Vi phạm Nội quy Nội trú - Ký túc xá HCMUE

Phần mềm quản lý, phân quyền theo dõi, gửi Email thông báo tự động và yêu cầu giải trình trong vòng **03 ngày làm việc**, bám sát **Quyết định số 434/QĐ-ĐHSP ngày 02 tháng 02 năm 2026** của Hiệu trưởng Trường Đại học Sư phạm Thành phố Hồ Chí Minh ban hành Quy định Sinh viên nội trú tại Ký túc xá.

## 1. Căn cứ pháp lý tích hợp sẵn trong phần mềm

- **Chương V (Điều 12, Điều 13)**: Các hình thức xử lý kỷ luật chính thức (*Nhắc nhở, phê bình; Cảnh cáo; Chấm dứt hợp đồng nội trú; Chuyển hồ sơ cho cơ quan chức năng; Bồi thường thiệt hại*).
- **Phụ lục IV (Điều 3, Mục 2 & Điều 4)**: Tự động đối chiếu 10 nhóm tiêu chí **Điểm trừ rèn luyện sinh viên nội trú** (-3 điểm/lần hoặc -5 điểm/lần) và cảnh báo nguy cơ xếp loại Yếu (< 50 điểm: phê bình, không gia hạn hợp đồng nội trú).
- **Phụ lục V & Quy định vận hành cổng**: Giờ mở cổng sáng (`05g30`) – mốc tính đi trễ / mở cổng ngoài giờ ban đêm (`22g30`), quy định ra vào cổng bằng thẻ nội trú và tiếp khách.
- **Phụ lục VIII (Danh mục hành vi vi phạm và khung xử lý)**: Tích hợp đầy đủ **05 Nhóm với 25 hành vi vi phạm** (`N1.1`–`N1.6`, `N2.1`–`N2.6`, `N3.1`–`N3.5`, `N4.1`–`N4.5`, `N5.1`–`N5.3`) và tự động gợi ý khung kỷ luật lũy tiến theo số lần vi phạm (**Lần 1, Lần 2, Lần 3** hoặc **Không xét số lần, xử lý ngay** đối với Nhóm 5).
- **Biểu mẫu in A4 chuẩn Nghị định 30/2020/NĐ-CP**: Biên bản vi phạm nội quy nội trú, Bản tường trình & cam kết của sinh viên, Quyết định/Thông báo xử lý kỷ luật.

## 2. Phân quyền 3 vai trò (Admin - Chuyên viên - Sinh viên)

- **Admin (Giám đốc / Ban Quản lý Ký túc xá)**:
  - Thống kê Dashboard toàn KTX theo 5 Nhóm Phụ lục VIII, theo tòa nhà, tiến độ giải trình 03 ngày làm việc.
  - Phê duyệt Quyết định xử lý cuối cùng từ tờ trình thẩm định của Chuyên viên, tự động trừ ĐRL nội trú và gửi Email kết quả cho sinh viên (kèm đánh dấu thông báo gia đình / Khoa hoặc chuyển cơ quan chức năng).
  - Quản lý tài khoản phân quyền, danh mục Phụ lục VIII và cấu hình kết nối `Code.gs`.
- **Chuyên viên (Tổ Quản lý sinh viên)**:
  - Lập biên bản vi phạm -> Hệ thống tự động đếm số lần vi phạm của sinh viên, gợi ý khung xử lý theo Phụ lục VIII, tính hạn chót giải trình **03 ngày làm việc** (trừ Thứ Bảy, Chủ Nhật và ngày nghỉ lễ) và gửi Email tự động cho sinh viên.
  - Theo dõi hạn 03 ngày làm việc, gửi Email nhắc hạn, thẩm định nội dung giải trình của sinh viên và trình đề xuất xử lý lên Admin.
- **Sinh viên nội trú**:
  - Nhận Email thông báo biên bản vi phạm và hạn chót giải trình 03 ngày làm việc.
  - Đăng nhập xem chi tiết biên bản, đối chiếu điều khoản Quyết định 434/QĐ-ĐHSP, nộp **Bản giải trình & cam kết khắc phục** trực tuyến và in bản cứng ký tên nếu được yêu cầu.

## 3. Triển khai GitHub + Cloudflare Workers Static Assets + Google Apps Script

1. Mở Google Sheets mới -> **Extensions -> Apps Script**, dán `google-apps-script/Code.gs` và chạy `setupDatabaseSheets()` để tạo tự động 6 bảng dữ liệu cùng 25 mã hành vi Phụ lục VIII.
2. Cài đặt Trigger hằng ngày cho hàm `autoCheckDeadlinesAndRemind` để tự động quét hồ sơ quá hạn 03 ngày làm việc và gửi Email nhắc nhở.
3. Chọn **Deploy -> New deployment -> Web app** (`Execute as: Me`, `Who has access: Anyone`), chép URL `/exec` dán vào `GAS_WEB_APP_URL` trong `config.js` (hoặc nhập trực tiếp trong mục Cấu hình của Admin).
4. Đẩy thư mục lên GitHub kết nối Cloudflare Workers (`npx wrangler deploy` đã có sẵn `wrangler.jsonc` và `.assetsignore`).
