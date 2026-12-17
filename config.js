/**
 * Cấu hình Hệ thống Quản lý Vi phạm Nội quy Nội trú - Ký túc xá HCMUE
 * Căn cứ pháp lý: Quyết định số 434/QĐ-ĐHSP ngày 02/02/2026 của Hiệu trưởng Trường ĐHSP TP.HCM
 * (Phụ lục I, IV, V, VI, VII và Phụ lục VIII - Danh mục hành vi vi phạm và khung xử lý)
 */
window.KTX_CONFIG = {
  APP_NAME: 'Hệ thống Quản lý Vi phạm Nội quy Nội trú KTX HCMUE',
  LEGAL_BASIS: 'Quyết định số 434/QĐ-ĐHSP ngày 02/02/2026 của Hiệu trưởng Trường ĐHSP TP.HCM',
  ORG_MINISTRY: 'BỘ GIÁO DỤC VÀ ĐÀO TẠO',
  ORG_PARENT: 'TRƯỜNG ĐẠI HỌC SƯ PHẠM THÀNH PHỐ HỒ CHÍ MINH',
  ORG_UNIT: 'BAN QUẢN LÝ KÝ TÚC XÁ',
  GATE_OPEN_TIME: '05:30',
  LATE_CURFEW_TIME: '22:30',
  GATE_HOURS: 'Mở cổng: 05g30 | Tính đi trễ / mở cổng ngoài giờ: sau 22g30 hằng ngày',
  PORTAL_DOMAIN: 'vipham.ktxhcmue.com',
  // Điền URL Web App Google Apps Script (https://script.google.com/macros/s/.../exec) khi triển khai thực tế
  GAS_WEB_APP_URL: 'https://script.google.com/macros/s/AKfycbzbsfGFgq-h9giTceF_eI8TlI5jXOPay70Eng9YALtXVWA6w_CTlWvD8ctuzYwEeX3JDw/exec',
  EXPLANATION_WORKING_DAYS: 3,
  // Danh sách ngày nghỉ lễ (YYYY-MM-DD) không tính vào 03 ngày làm việc giải trình
  HOLIDAYS: [
    '2027-01-01',
    '2027-02-05',
    '2027-02-08',
    '2027-02-09',
    '2027-02-10',
    '2027-02-11',
    '2027-02-12'
  ],
  // Các hình thức xử lý chính thức theo Điều 13 & Phụ lục VIII Quyết định 434/QĐ-ĐHSP
  PENALTY_LEVELS: [
    'Chấp nhận giải trình - Không xử lý kỷ luật',
    'Nhắc nhở, phê bình, ghi nhận bằng biên bản',
    'Lập biên bản, cảnh cáo cấp Ký túc xá',
    'Biên bản, buộc khắc phục, bồi thường thiệt hại',
    'Cảnh cáo toàn Ký túc xá, trừ điểm rèn luyện và thông báo gia đình',
    'Chấm dứt hợp đồng nội trú (có thời hạn / không thời hạn), thông báo gia đình',
    'Chấm dứt hợp đồng nội trú và chuyển hồ sơ cho cơ quan chức năng'
  ],
  // 5 Nhóm hành vi vi phạm theo Phụ lục VIII (Quyết định 434/QĐ-ĐHSP)
  GROUPS_META: {
    NHOM_1: {
      code: 'NHOM_1',
      name: 'Nhóm 1: Vi phạm về sinh hoạt, nề nếp',
      subtitle: 'Ảnh hưởng hạn chế, chưa gây hậu quả nghiêm trọng',
      badgeClass: 'bg-sky-100 text-sky-800 border-sky-200',
      frameL1: 'Nhắc nhở, phê bình, ghi nhận bằng biên bản',
      frameL2: 'Cảnh cáo toàn Ký túc xá, trừ điểm rèn luyện và thông báo gia đình',
      frameL3: 'Chấm dứt hợp đồng nội trú (có thời hạn / không thời hạn), thông báo gia đình'
    },
    NHOM_2: {
      code: 'NHOM_2',
      name: 'Nhóm 2: Vi phạm về quản lý nội trú',
      subtitle: 'Ảnh hưởng đến trật tự, kỷ cương quản lý',
      badgeClass: 'bg-amber-100 text-amber-800 border-amber-200',
      frameL1: 'Lập biên bản, cảnh cáo cấp Ký túc xá',
      frameL2: 'Cảnh cáo toàn Ký túc xá, trừ điểm rèn luyện và thông báo gia đình',
      frameL3: 'Chấm dứt hợp đồng nội trú (có thời hạn / không thời hạn), thông báo gia đình'
    },
    NHOM_3: {
      code: 'NHOM_3',
      name: 'Nhóm 3: Vi phạm về tài sản – cơ sở vật chất',
      subtitle: 'Gây thiệt hại vật chất hoặc nguy cơ mất an toàn',
      badgeClass: 'bg-orange-100 text-orange-800 border-orange-200',
      frameL1: 'Biên bản, buộc khắc phục, bồi thường thiệt hại',
      frameL2: 'Cảnh cáo toàn Ký túc xá, trừ điểm rèn luyện và thông báo gia đình',
      frameL3: 'Chấm dứt hợp đồng nội trú và chuyển hồ sơ cho cơ quan chức năng'
    },
    NHOM_4: {
      code: 'NHOM_4',
      name: 'Nhóm 4: Vi phạm về an ninh, trật tự',
      subtitle: 'Ảnh hưởng nghiêm trọng đến môi trường Ký túc xá',
      badgeClass: 'bg-rose-100 text-rose-800 border-rose-200',
      frameL1: 'Cảnh cáo toàn Ký túc xá, trừ điểm rèn luyện và thông báo gia đình',
      frameL2: 'Chấm dứt hợp đồng nội trú (có thời hạn / không thời hạn), thông báo gia đình',
      frameL3: 'Chấm dứt hợp đồng nội trú và chuyển hồ sơ cho cơ quan chức năng'
    },
    NHOM_5: {
      code: 'NHOM_5',
      name: 'Nhóm 5: Vi phạm về pháp luật',
      subtitle: 'Không xét số lần, xử lý ngay',
      badgeClass: 'bg-red-900 text-white border-red-950',
      frameL1: 'Chấm dứt hợp đồng nội trú và chuyển hồ sơ cho cơ quan chức năng',
      frameL2: 'Chấm dứt hợp đồng nội trú và chuyển hồ sơ cho cơ quan chức năng',
      frameL3: 'Chấm dứt hợp đồng nội trú và chuyển hồ sơ cho cơ quan chức năng'
    }
  }
};
