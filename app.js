/**
 * HỆ THỐNG QUẢN LÝ SINH VIÊN VI PHẠM NỘI QUY NỘI TRÚ - KÝ TÚC XÁ HCMUE
 * Căn cứ pháp lý: Quyết định số 434/QĐ-ĐHSP ngày 02/02/2026 của Hiệu trưởng Trường ĐHSP TP.HCM
 * Phân quyền 3 cấp: ADMIN (Ban Quản lý / Giám đốc KTX), STAFF (Chuyên viên Tổ QLSV), STUDENT (Sinh viên nội trú)
 * Tự động gửi Email & tính hạn giải trình 03 ngày làm việc (trừ Thứ Bảy, Chủ Nhật, ngày lễ)
 */

(function() {
  'use strict';

  const STORAGE_KEY = 'ktx_hcmue_vipham_qd434_v2';

  // 25 Hành vi vi phạm thuộc 05 Nhóm theo Phụ lục VIII - Quyết định số 434/QĐ-ĐHSP ngày 02/02/2026
  const OFFICIAL_CATALOG = [
    { code: 'N1.1', groupCode: 'NHOM_1', title: 'Gây ồn ào, nói to, mở nhạc lớn ảnh hưởng sinh hoạt chung', deductPoints: 3, drlRef: 'Phụ lục IV - Mục 2.3 (-3đ/lần)', appendixRef: 'Phụ lục I Đ.3.2 & Phụ lục VIII Nhóm 1.1', frameL1: 'Nhắc nhở, phê bình, ghi nhận bằng biên bản', frameL2: 'Cảnh cáo toàn Ký túc xá, trừ điểm rèn luyện và thông báo gia đình', frameL3: 'Chấm dứt hợp đồng nội trú (có thời hạn / không thời hạn), thông báo gia đình' },
    { code: 'N1.2', groupCode: 'NHOM_1', title: 'Không thực hiện trực phòng, vệ sinh theo phân công', deductPoints: 5, drlRef: 'Phụ lục IV - Mục 2.1 (-5đ/lần)', appendixRef: 'Phụ lục VII Đ.2.1c & Phụ lục VIII Nhóm 1.2', frameL1: 'Nhắc nhở, phê bình, ghi nhận bằng biên bản', frameL2: 'Cảnh cáo toàn Ký túc xá, trừ điểm rèn luyện và thông báo gia đình', frameL3: 'Chấm dứt hợp đồng nội trú (có thời hạn / không thời hạn), thông báo gia đình' },
    { code: 'N1.3', groupCode: 'NHOM_1', title: 'Phơi quần áo, để đồ đạc không đúng nơi quy định', deductPoints: 5, drlRef: 'Phụ lục IV - Mục 2.1 (-5đ/lần)', appendixRef: 'Phụ lục VII Đ.2.2c & Phụ lục VIII Nhóm 1.3', frameL1: 'Nhắc nhở, phê bình, ghi nhận bằng biên bản', frameL2: 'Cảnh cáo toàn Ký túc xá, trừ điểm rèn luyện và thông báo gia đình', frameL3: 'Chấm dứt hợp đồng nội trú (có thời hạn / không thời hạn), thông báo gia đình' },
    { code: 'N1.4', groupCode: 'NHOM_1', title: 'Bỏ rác không đúng nơi quy định; vứt rác, đổ nước bẩn ra hành lang, ban công', deductPoints: 5, drlRef: 'Phụ lục IV - Mục 2.1 (-5đ/lần)', appendixRef: 'Phụ lục VII Đ.2-3 & Phụ lục VIII Nhóm 1.4', frameL1: 'Nhắc nhở, phê bình, ghi nhận bằng biên bản', frameL2: 'Cảnh cáo toàn Ký túc xá, trừ điểm rèn luyện và thông báo gia đình', frameL3: 'Chấm dứt hợp đồng nội trú (có thời hạn / không thời hạn), thông báo gia đình' },
    { code: 'N1.5', groupCode: 'NHOM_1', title: 'Ngủ, nằm tại khu vực công cộng không đúng mục đích', deductPoints: 3, drlRef: 'Phụ lục IV - Mục 2.5 (-3đ/lần)', appendixRef: 'Phụ lục VI & Phụ lục VIII Nhóm 1.5', frameL1: 'Nhắc nhở, phê bình, ghi nhận bằng biên bản', frameL2: 'Cảnh cáo toàn Ký túc xá, trừ điểm rèn luyện và thông báo gia đình', frameL3: 'Chấm dứt hợp đồng nội trú (có thời hạn / không thời hạn), thông báo gia đình' },
    { code: 'N1.6', groupCode: 'NHOM_1', title: 'Không chấp hành nội quy khu tự học, hội trường, khu sinh hoạt chung', deductPoints: 3, drlRef: 'Phụ lục IV - Mục 2.5 (-3đ/lần)', appendixRef: 'Phụ lục VI Đ.3-4 & Phụ lục VIII Nhóm 1.6', frameL1: 'Nhắc nhở, phê bình, ghi nhận bằng biên bản', frameL2: 'Cảnh cáo toàn Ký túc xá, trừ điểm rèn luyện và thông báo gia đình', frameL3: 'Chấm dứt hợp đồng nội trú (có thời hạn / không thời hạn), thông báo gia đình' },

    { code: 'N2.1', groupCode: 'NHOM_2', title: 'Ra vào Ký túc xá ngoài giờ quy định, đi trễ / mở cổng sau 22g30 (sau 22g30 - trước 05g30) không có lý do chính đáng', deductPoints: 3, drlRef: 'Phụ lục IV - Mục 2.3 & 2.4 (-3đ/lần)', appendixRef: 'Phụ lục V Đ.2-4 & Phụ lục VIII Nhóm 2.1', frameL1: 'Lập biên bản, cảnh cáo cấp Ký túc xá', frameL2: 'Cảnh cáo toàn Ký túc xá, trừ điểm rèn luyện và thông báo gia đình', frameL3: 'Chấm dứt hợp đồng nội trú (có thời hạn / không thời hạn), thông báo gia đình' },
    { code: 'N2.2', groupCode: 'NHOM_2', title: 'Tiếp khách không đúng nơi, không đúng thời gian quy định', deductPoints: 3, drlRef: 'Phụ lục IV - Mục 2.3 (-3đ/lần)', appendixRef: 'Phụ lục V Đ.5.1 & Phụ lục VIII Nhóm 2.2', frameL1: 'Lập biên bản, cảnh cáo cấp Ký túc xá', frameL2: 'Cảnh cáo toàn Ký túc xá, trừ điểm rèn luyện và thông báo gia đình', frameL3: 'Chấm dứt hợp đồng nội trú (có thời hạn / không thời hạn), thông báo gia đình' },
    { code: 'N2.3', groupCode: 'NHOM_2', title: 'Cho người ngoài vào phòng ở sinh viên dưới mọi hình thức khi chưa được phép', deductPoints: 5, drlRef: 'Phụ lục IV - Mục 2.10 (-5đ/lần)', appendixRef: 'Phụ lục V Đ.5.2 & Phụ lục VIII Nhóm 2.3', frameL1: 'Lập biên bản, cảnh cáo cấp Ký túc xá', frameL2: 'Cảnh cáo toàn Ký túc xá, trừ điểm rèn luyện và thông báo gia đình', frameL3: 'Chấm dứt hợp đồng nội trú (có thời hạn / không thời hạn), thông báo gia đình' },
    { code: 'N2.4', groupCode: 'NHOM_2', title: 'Không đóng các khoản phí nội trú, điện nước đúng thời hạn theo thông báo', deductPoints: 5, drlRef: 'Phụ lục IV - Mục 2.7 (-5đ/lần)', appendixRef: 'Điều 6 & Phụ lục VIII Nhóm 2.4', frameL1: 'Lập biên bản, cảnh cáo cấp Ký túc xá', frameL2: 'Cảnh cáo toàn Ký túc xá, trừ điểm rèn luyện và thông báo gia đình', frameL3: 'Chấm dứt hợp đồng nội trú (có thời hạn / không thời hạn), thông báo gia đình' },
    { code: 'N2.5', groupCode: 'NHOM_2', title: 'Tự ý đổi phòng, đổi chỗ ở khi chưa có sự đồng ý của Ban Quản lý Ký túc xá', deductPoints: 5, drlRef: 'Phụ lục IV - Mục 2.1 (-5đ/lần)', appendixRef: 'Phụ lục I Đ.2.2 & Phụ lục VIII Nhóm 2.5', frameL1: 'Lập biên bản, cảnh cáo cấp Ký túc xá', frameL2: 'Cảnh cáo toàn Ký túc xá, trừ điểm rèn luyện và thông báo gia đình', frameL3: 'Chấm dứt hợp đồng nội trú (có thời hạn / không thời hạn), thông báo gia đình' },
    { code: 'N2.6', groupCode: 'NHOM_2', title: 'Không thực hiện thông báo, yêu cầu quản lý hợp lệ (gửi xe sai quy định, cho mượn thẻ nội trú, vắng họp)', deductPoints: 3, drlRef: 'Phụ lục IV - Mục 2.2, 2.4, 2.6 (-3đ/lần)', appendixRef: 'Phụ lục V Đ.3.3, Phụ lục VI Đ.1 & Phụ lục VIII Nhóm 2.6', frameL1: 'Lập biên bản, cảnh cáo cấp Ký túc xá', frameL2: 'Cảnh cáo toàn Ký túc xá, trừ điểm rèn luyện và thông báo gia đình', frameL3: 'Chấm dứt hợp đồng nội trú (có thời hạn / không thời hạn), thông báo gia đình' },

    { code: 'N3.1', groupCode: 'NHOM_3', title: 'Làm hư hỏng tài sản Ký túc xá hoặc tài sản sinh hoạt chung', deductPoints: 5, drlRef: 'Phụ lục IV - Mục 2.10 (-5đ/lần)', appendixRef: 'Điều 7.3 & Phụ lục VIII Nhóm 3.1', frameL1: 'Biên bản, buộc khắc phục, bồi thường thiệt hại', frameL2: 'Cảnh cáo toàn Ký túc xá, trừ điểm rèn luyện và thông báo gia đình', frameL3: 'Chấm dứt hợp đồng nội trú và chuyển hồ sơ cho cơ quan chức năng' },
    { code: 'N3.2', groupCode: 'NHOM_3', title: 'Tự ý che chắn, sửa chữa, cải tạo, thay đổi kết cấu phòng ở và trang thiết bị', deductPoints: 5, drlRef: 'Phụ lục IV - Mục 2.1 (-5đ/lần)', appendixRef: 'Phụ lục I Đ.3.3 & Phụ lục VIII Nhóm 3.2', frameL1: 'Biên bản, buộc khắc phục, bồi thường thiệt hại', frameL2: 'Cảnh cáo toàn Ký túc xá, trừ điểm rèn luyện và thông báo gia đình', frameL3: 'Chấm dứt hợp đồng nội trú và chuyển hồ sơ cho cơ quan chức năng' },
    { code: 'N3.3', groupCode: 'NHOM_3', title: 'Sử dụng thiết bị điện không được phép, nấu ăn trong phòng ở, câu móc điện – nước trái phép', deductPoints: 5, drlRef: 'Phụ lục IV - Mục 2.1 & An toàn điện (-5đ/lần)', appendixRef: 'Phụ lục I Đ.4.3 & Phụ lục VIII Nhóm 3.3', frameL1: 'Biên bản, buộc khắc phục, bồi thường thiệt hại', frameL2: 'Cảnh cáo toàn Ký túc xá, trừ điểm rèn luyện và thông báo gia đình', frameL3: 'Chấm dứt hợp đồng nội trú và chuyển hồ sơ cho cơ quan chức năng' },
    { code: 'N3.4', groupCode: 'NHOM_3', title: 'Di chuyển, can thiệp trái phép vào thiết bị phòng cháy chữa cháy (PCCC)', deductPoints: 5, drlRef: 'Phụ lục IV - Mục 2.10 & Điều 9 (-5đ/lần)', appendixRef: 'Điều 9 & Phụ lục VIII Nhóm 3.4', frameL1: 'Biên bản, buộc khắc phục, bồi thường thiệt hại', frameL2: 'Cảnh cáo toàn Ký túc xá, trừ điểm rèn luyện và thông báo gia đình', frameL3: 'Chấm dứt hợp đồng nội trú và chuyển hồ sơ cho cơ quan chức năng' },
    { code: 'N3.5', groupCode: 'NHOM_3', title: 'Vứt vật dụng gây tắc nghẽn hệ thống thoát nước, nhà vệ sinh, cống rãnh', deductPoints: 5, drlRef: 'Phụ lục IV - Mục 2.1 (-5đ/lần)', appendixRef: 'Phụ lục VII Đ.3.3 & Phụ lục VIII Nhóm 3.5', frameL1: 'Biên bản, buộc khắc phục, bồi thường thiệt hại', frameL2: 'Cảnh cáo toàn Ký túc xá, trừ điểm rèn luyện và thông báo gia đình', frameL3: 'Chấm dứt hợp đồng nội trú và chuyển hồ sơ cho cơ quan chức năng' },

    { code: 'N4.1', groupCode: 'NHOM_4', title: 'Gây gổ, đe dọa, đánh nhau gây mất an ninh trật tự trong Ký túc xá', deductPoints: 5, drlRef: 'Phụ lục IV - Mục 2.9 (-5đ/lần)', appendixRef: 'Điều 8 & Phụ lục VIII Nhóm 4.1', frameL1: 'Cảnh cáo toàn Ký túc xá, trừ điểm rèn luyện và thông báo gia đình', frameL2: 'Chấm dứt hợp đồng nội trú (có thời hạn / không thời hạn), thông báo gia đình', frameL3: 'Chấm dứt hợp đồng nội trú và chuyển hồ sơ cho cơ quan chức năng' },
    { code: 'N4.2', groupCode: 'NHOM_4', title: 'Tổ chức hoặc tham gia đánh bạc, cá độ dưới mọi hình thức', deductPoints: 5, drlRef: 'Phụ lục IV - Mục 2.3 & 2.9 (-5đ/lần)', appendixRef: 'Phụ lục VI Đ.4.2 & Phụ lục VIII Nhóm 4.2', frameL1: 'Cảnh cáo toàn Ký túc xá, trừ điểm rèn luyện và thông báo gia đình', frameL2: 'Chấm dứt hợp đồng nội trú (có thời hạn / không thời hạn), thông báo gia đình', frameL3: 'Chấm dứt hợp đồng nội trú và chuyển hồ sơ cho cơ quan chức năng' },
    { code: 'N4.3', groupCode: 'NHOM_4', title: 'Sử dụng rượu, bia, chất kích thích trong khuôn viên và phòng ở Ký túc xá', deductPoints: 5, drlRef: 'Phụ lục IV - Mục 2.3 & 2.9 (-5đ/lần)', appendixRef: 'Điều 8 & Phụ lục VIII Nhóm 4.3', frameL1: 'Cảnh cáo toàn Ký túc xá, trừ điểm rèn luyện và thông báo gia đình', frameL2: 'Chấm dứt hợp đồng nội trú (có thời hạn / không thời hạn), thông báo gia đình', frameL3: 'Chấm dứt hợp đồng nội trú và chuyển hồ sơ cho cơ quan chức năng' },
    { code: 'N4.4', groupCode: 'NHOM_4', title: 'Có hành vi quấy rối, lời nói thiếu văn hóa, xúc phạm danh dự, nhân phẩm người khác', deductPoints: 5, drlRef: 'Phụ lục IV - Mục 2.9 (-5đ/lần)', appendixRef: 'Điều 8 & Phụ lục VIII Nhóm 4.4', frameL1: 'Cảnh cáo toàn Ký túc xá, trừ điểm rèn luyện và thông báo gia đình', frameL2: 'Chấm dứt hợp đồng nội trú (có thời hạn / không thời hạn), thông báo gia đình', frameL3: 'Chấm dứt hợp đồng nội trú và chuyển hồ sơ cho cơ quan chức năng' },
    { code: 'N4.5', groupCode: 'NHOM_4', title: 'Chứa chấp, tiếp tay cho hành vi vi phạm pháp luật trong Ký túc xá', deductPoints: 5, drlRef: 'Điều 8 & Điều 13.1d (-5đ/lần)', appendixRef: 'Phụ lục VIII Nhóm 4.5', frameL1: 'Chấm dứt hợp đồng nội trú (có thời hạn / không thời hạn), thông báo gia đình', frameL2: 'Chấm dứt hợp đồng nội trú và chuyển hồ sơ cho cơ quan chức năng', frameL3: 'Chấm dứt hợp đồng nội trú và chuyển hồ sơ cho cơ quan chức năng' },

    { code: 'N5.1', groupCode: 'NHOM_5', title: 'Tàng trữ, sử dụng, mua bán ma túy, vũ khí, chất nổ (Không xét số lần - xử lý ngay)', deductPoints: 5, drlRef: 'Xử lý ngay theo Điều 13.1c,d', appendixRef: 'Phụ lục VIII Nhóm 5.1', frameL1: 'Chấm dứt hợp đồng nội trú và chuyển hồ sơ cho cơ quan chức năng', frameL2: 'Chấm dứt hợp đồng nội trú và chuyển hồ sơ cho cơ quan chức năng', frameL3: 'Chấm dứt hợp đồng nội trú và chuyển hồ sơ cho cơ quan chức năng' },
    { code: 'N5.2', groupCode: 'NHOM_5', title: 'Trộm cắp, cướp giật tài sản trong Ký túc xá (Không xét số lần - xử lý ngay)', deductPoints: 5, drlRef: 'Xử lý ngay theo Điều 13.1c,d', appendixRef: 'Phụ lục VIII Nhóm 5.2', frameL1: 'Chấm dứt hợp đồng nội trú và chuyển hồ sơ cho cơ quan chức năng', frameL2: 'Chấm dứt hợp đồng nội trú và chuyển hồ sơ cho cơ quan chức năng', frameL3: 'Chấm dứt hợp đồng nội trú và chuyển hồ sơ cho cơ quan chức năng' },
    { code: 'N5.3', groupCode: 'NHOM_5', title: 'Tuyên truyền, phát tán thông tin phản động, đồi trụy, vi phạm pháp luật (Xử lý ngay)', deductPoints: 5, drlRef: 'Xử lý ngay theo Điều 13.1c,d', appendixRef: 'Phụ lục VIII Nhóm 5.3', frameL1: 'Chấm dứt hợp đồng nội trú và chuyển hồ sơ cho cơ quan chức năng', frameL2: 'Chấm dứt hợp đồng nội trú và chuyển hồ sơ cho cơ quan chức năng', frameL3: 'Chấm dứt hợp đồng nội trú và chuyển hồ sơ cho cơ quan chức năng' }
  ];

  // Bảng 10 Tiêu chí Điểm trừ Rèn luyện Sinh viên Nội trú (Điều 3, Mục 2 - Phụ lục IV QĐ 434/QĐ-ĐHSP)
  const DRL_DEDUCTION_TABLE = [
    { stt: 1, content: 'Vi phạm các vấn đề về nội vụ phòng ở', points: '5 điểm/lần' },
    { stt: 2, content: 'Vắng họp, hội nghị, hoạt động, nội dung khác đã phân công', points: '3 điểm/lần' },
    { stt: 3, content: 'Vi phạm về an ninh trật tự và giờ giấc', points: '3 điểm/lần' },
    { stt: 4, content: 'Không chấp hành quy định khi ra vào cổng', points: '3 điểm/lần' },
    { stt: 5, content: 'Trèo cây hái trái, làm hư hỏng cây xanh, vi phạm nội quy khi sinh hoạt, học tập tại các phòng chức năng', points: '3 điểm/lần' },
    { stt: 6, content: 'Để xe sai qui định, không đăng ký xe và các vấn đề khác liên quan đến việc gửi xe tại nhà xe', points: '3 điểm/lần' },
    { stt: 7, content: 'Không thực hiện đúng thông báo của Ký túc xá, không đóng các khoản phí đầy đủ', points: '5 điểm/lần' },
    { stt: 8, content: 'Phòng bị lập biên bản', points: '3 điểm/lần' },
    { stt: 9, content: 'Có lời nói hành vi không chuẩn mực trong môi trường Ký túc xá', points: '5 điểm/lần' },
    { stt: 10, content: 'Vi phạm quy định khác Ký túc xá', points: '3-5 điểm/lần' }
  ];

  const STATUS_META = {
    CHO_GIAI_TRINH: {
      label: 'Chờ giải trình (03 ngày LV)',
      badge: 'bg-amber-100 text-amber-800 border-amber-200',
      step: 1
    },
    QUA_HAN_GIAI_TRINH: {
      label: 'Quá hạn 03 ngày giải trình',
      badge: 'bg-rose-100 text-rose-800 border-rose-300',
      step: 1
    },
    DA_GIAI_TRINH: {
      label: 'Đã giải trình • Chờ thẩm định',
      badge: 'bg-sky-100 text-sky-800 border-sky-200',
      step: 2
    },
    CHO_QUYET_DINH: {
      label: 'Đã thẩm định • Chờ Admin duyệt',
      badge: 'bg-indigo-100 text-indigo-800 border-indigo-200',
      step: 3
    },
    DA_XU_LY: {
      label: 'Đã ban hành Quyết định xử lý',
      badge: 'bg-emerald-100 text-emerald-800 border-emerald-200',
      step: 4
    },
    MIEN_XU_LY: {
      label: 'Chấp nhận giải trình • Không kỷ luật',
      badge: 'bg-teal-100 text-teal-800 border-teal-200',
      step: 4
    }
  };

  let state = {
    currentUser: null,
    activeTab: 'dashboard',
    selectedEmailId: null,
    printState: { violationId: null, docType: 'BIEN_BAN' },
    settings: {
      gasUrl: (window.KTX_CONFIG && window.KTX_CONFIG.GAS_WEB_APP_URL) || '',
      lateCurfewTime: (window.KTX_CONFIG && window.KTX_CONFIG.LATE_CURFEW_TIME) || '22:30',
      gateOpenTime: (window.KTX_CONFIG && window.KTX_CONFIG.GATE_OPEN_TIME) || '05:30',
      holidays: (window.KTX_CONFIG && window.KTX_CONFIG.HOLIDAYS) ? window.KTX_CONFIG.HOLIDAYS.slice() : ['2027-01-01']
    },
    users: [],
    students: [],
    violations: [],
    emailLogs: []
  };

  let groupChartInstance = null;
  let statusChartInstance = null;
  let pendingConfirmCallback = null;

  // ==================== TIỆN ÍCH NGÀY LÀM VIỆC (3 BUSINESS DAYS) ====================
  function toIsoDateOnly(d) {
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return year + '-' + month + '-' + day;
  }

  function isWorkingDay(dateObj) {
    const dow = dateObj.getDay();
    if (dow === 0 || dow === 6) return false;
    const iso = toIsoDateOnly(dateObj);
    return state.settings.holidays.indexOf(iso) === -1;
  }

  /**
   * Cộng đúng N ngày làm việc (bỏ qua Thứ Bảy, Chủ Nhật và ngày nghỉ lễ), chốt hạn 17:00 ngày thứ N
   */
  function addWorkingDays(startDateInput, workingDaysCount) {
    const d = new Date(startDateInput);
    let added = 0;
    while (added < workingDaysCount) {
      d.setDate(d.getDate() + 1);
      if (isWorkingDay(d)) {
        added++;
      }
    }
    d.setHours(17, 0, 0, 0);
    return d;
  }

  /**
   * Trừ lùi N ngày làm việc để khởi tạo dữ liệu mẫu luôn khớp thực tế thời gian
   */
  function subtractWorkingDays(baseDateInput, workingDaysCount, hour, minute) {
    const d = new Date(baseDateInput);
    let sub = 0;
    while (sub < workingDaysCount) {
      d.setDate(d.getDate() - 1);
      if (isWorkingDay(d)) {
        sub++;
      }
    }
    d.setHours(hour || 9, minute || 15, 0, 0);
    return d;
  }

  /**
   * Tính thời gian làm việc còn lại đến hạn giải trình
   */
  function getWorkingDeadlineStatus(deadlineIso, currentStatus) {
    if (currentStatus === 'DA_GIAI_TRINH' || currentStatus === 'CHO_QUYET_DINH' || currentStatus === 'DA_XU_LY' || currentStatus === 'MIEN_XU_LY') {
      return { isOverdue: false, text: 'Đã nộp giải trình', tone: 'text-emerald-700 bg-emerald-50 border-emerald-200' };
    }
    const now = new Date();
    const deadline = new Date(deadlineIso);
    const diffMs = deadline.getTime() - now.getTime();

    if (diffMs < 0) {
      const overdueHours = Math.abs(Math.round(diffMs / (1000 * 3600)));
      const overdueDays = Math.max(1, Math.ceil(overdueHours / 24));
      return {
        isOverdue: true,
        text: 'Quá hạn ' + overdueDays + ' ngày (' + formatDateTimeVN(deadlineIso) + ')',
        tone: 'text-rose-700 bg-rose-50 border-rose-300 font-semibold'
      };
    }

    // Đếm số ngày làm việc còn lại
    const cursor = new Date(now);
    cursor.setHours(0, 0, 0, 0);
    const endDay = new Date(deadline);
    endDay.setHours(0, 0, 0, 0);
    let workingDaysLeft = 0;
    while (cursor.getTime() < endDay.getTime()) {
      cursor.setDate(cursor.getDate() + 1);
      if (isWorkingDay(cursor)) workingDaysLeft++;
    }

    if (workingDaysLeft === 0) {
      const hoursLeft = Math.max(1, Math.floor(diffMs / (1000 * 3600)));
      return {
        isOverdue: false,
        text: 'Hạn chót hôm nay (còn ~' + hoursLeft + ' giờ)',
        tone: 'text-amber-800 bg-amber-100 border-amber-300 font-semibold'
      };
    }
    return {
      isOverdue: false,
      text: 'Còn ' + workingDaysLeft + ' ngày làm việc (Hạn: ' + formatDateTimeVN(deadlineIso) + ')',
      tone: 'text-blue-700 bg-blue-50 border-blue-200'
    };
  }

  function formatDateTimeVN(isoStr) {
    if (!isoStr) return '—';
    const d = new Date(isoStr);
    if (isNaN(d.getTime())) return String(isoStr);
    const weekdays = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'];
    const hh = String(d.getHours()).padStart(2, '0');
    const mm = String(d.getMinutes()).padStart(2, '0');
    const dd = String(d.getDate()).padStart(2, '0');
    const mo = String(d.getMonth() + 1).padStart(2, '0');
    const yyyy = d.getFullYear();
    return hh + ':' + mm + ' ' + weekdays[d.getDay()] + ', ' + dd + '/' + mo + '/' + yyyy;
  }

  function escapeHtml(str) {
    return String(str === undefined || str === null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function getRuleByCode(code) {
    return OFFICIAL_CATALOG.find(function(r) { return r.code === code; }) || OFFICIAL_CATALOG[0];
  }

  function countStudentPriorOffenses(mssv, excludeId) {
    return state.violations.filter(function(v) {
      return v.mssv === mssv && v.id !== excludeId && v.status !== 'MIEN_XU_LY';
    }).length;
  }

  function getSuggestedFrameByOffense(rule, offenseNumber) {
    if (rule.groupCode === 'NHOM_5') return rule.frameL1;
    if (offenseNumber <= 1) return rule.frameL1;
    if (offenseNumber === 2) return rule.frameL2;
    return rule.frameL3;
  }

  function formatGateHourLabel(hhmm) {
    const parts = String(hhmm || '22:30').split(':');
    return (parts[0] || '22') + 'g' + (parts[1] || '30');
  }

  function evaluateLateGateMinutes(dateInput) {
    const d = new Date(dateInput);
    if (isNaN(d.getTime())) return { isLate: false, minutesLate: 0 };
    const lateStr = (state.settings && state.settings.lateCurfewTime) || '22:30';
    const openStr = (state.settings && state.settings.gateOpenTime) || '05:30';
    const lParts = lateStr.split(':').map(Number);
    const oParts = openStr.split(':').map(Number);
    const lateMins = (lParts[0] * 60) + (lParts[1] || 0);
    const openMins = (oParts[0] * 60) + (oParts[1] || 0);
    const curMins = d.getHours() * 60 + d.getMinutes();
    if (curMins > lateMins) {
      return { isLate: true, minutesLate: curMins - lateMins };
    }
    if (curMins < openMins) {
      return { isLate: true, minutesLate: (24 * 60 - lateMins) + curMins };
    }
    return { isLate: false, minutesLate: 0 };
  }

  function classifyDrlRank(score) {
    const s = Number(score || 0);
    if (s >= 90) return { label: 'Xuất sắc', cls: 'bg-emerald-100 text-emerald-800' };
    if (s >= 80) return { label: 'Tốt', cls: 'bg-sky-100 text-sky-800' };
    if (s >= 70) return { label: 'Khá', cls: 'bg-blue-100 text-blue-800' };
    if (s >= 50) return { label: 'Trung bình', cls: 'bg-amber-100 text-amber-800' };
    return { label: 'Yếu (Không gia hạn HĐ)', cls: 'bg-rose-100 text-rose-800 font-bold' };
  }

  // ==================== TẠO MẪU EMAIL HTML TỰ ĐỘNG ====================
  function buildEmailHtmlTemplate(type, v) {
    const deadlineFmt = formatDateTimeVN(v.deadlineAt);
    const occurredFmt = formatDateTimeVN(v.occurredAt);
    if (type === 'THONG_BAO_VI_PHAM') {
      return (
        '<div style="font-family:Arial,sans-serif;max-width:640px;margin:0 auto;border:1px solid #cbd5e1;border-radius:10px;overflow:hidden;background:#ffffff">' +
          '<div style="background:#142d63;color:#ffffff;padding:16px 20px">' +
            '<div style="font-size:11px;text-transform:uppercase;letter-spacing:0.8px;color:#bae6fd">Trường Đại học Sư phạm Thành phố Hồ Chí Minh</div>' +
            '<div style="font-size:16px;font-weight:bold;margin-top:2px">BAN QUẢN LÝ KÝ TÚC XÁ</div>' +
          '</div>' +
          '<div style="padding:20px;color:#1e293b;font-size:13px;line-height:1.6">' +
            '<p style="margin-top:0">Chào sinh viên <strong>' + escapeHtml(v.studentName) + '</strong> (MSSV: <strong>' + escapeHtml(v.mssv) + '</strong> — Phòng: <strong>' + escapeHtml(v.room) + '</strong>),</p>' +
            '<p>Căn cứ <strong>Quyết định số 434/QĐ-ĐHSP ngày 02/02/2026</strong> của Hiệu trưởng Trường Đại học Sư phạm Thành phố Hồ Chí Minh ban hành Quy định Sinh viên nội trú tại Ký túc xá, Ban Quản lý Ký túc xá thông báo biên bản ghi nhận vi phạm của bạn:</p>' +
            '<table style="width:100%;border-collapse:collapse;margin:12px 0;font-size:13px">' +
              '<tr><td style="padding:7px 10px;border:1px solid #e2e8f0;background:#f8fafc;width:36%"><strong>Mã biên bản</strong></td><td style="padding:7px 10px;border:1px solid #e2e8f0">' + escapeHtml(v.id) + ' (Vi phạm lần ' + v.offenseCount + ')</td></tr>' +
              '<tr><td style="padding:7px 10px;border:1px solid #e2e8f0;background:#f8fafc"><strong>Hành vi (Phụ lục VIII)</strong></td><td style="padding:7px 10px;border:1px solid #e2e8f0;color:#b91c1c;font-weight:bold">[' + escapeHtml(v.ruleCode) + '] ' + escapeHtml(v.ruleTitle) + '</td></tr>' +
              '<tr><td style="padding:7px 10px;border:1px solid #e2e8f0;background:#f8fafc"><strong>Thời gian & Địa điểm</strong></td><td style="padding:7px 10px;border:1px solid #e2e8f0">' + escapeHtml(occurredFmt) + ' — ' + escapeHtml(v.location) + '</td></tr>' +
              '<tr><td style="padding:7px 10px;border:1px solid #e2e8f0;background:#f8fafc"><strong>Nội dung ghi nhận</strong></td><td style="padding:7px 10px;border:1px solid #e2e8f0">' + escapeHtml(v.description) + '</td></tr>' +
              '<tr><td style="padding:7px 10px;border:1px solid #e2e8f0;background:#f8fafc"><strong>Khung xử lý dự kiến</strong></td><td style="padding:7px 10px;border:1px solid #e2e8f0">' + escapeHtml(v.suggestedPenalty) + ' (Dự kiến -' + v.deductPoints + ' ĐRL nội trú theo Phụ lục IV)</td></tr>' +
              '<tr><td style="padding:7px 10px;border:1px solid #e2e8f0;background:#fef2f2"><strong>Hạn chót giải trình</strong></td><td style="padding:7px 10px;border:1px solid #e2e8f0;background:#fef2f2;color:#dc2626;font-weight:bold">' + escapeHtml(deadlineFmt) + ' (03 ngày làm việc)</td></tr>' +
            '</table>' +
            '<p><strong>Yêu cầu:</strong> Sinh viên đăng nhập Hệ thống Quản lý Nội trú KTX HCMUE để gửi <em>Bản giải trình và cam kết khắc phục</em> trong vòng <strong>03 ngày làm việc</strong> kể từ ngày nhận thông báo. Quá thời hạn trên nếu không giải trình, Ban Quản lý Ký túc xá sẽ xem xét xử lý kỷ luật theo Phụ lục VIII Quyết định 434/QĐ-ĐHSP.</p>' +
          '</div>' +
        '</div>'
      );
    }

    if (type === 'NHAC_HAN' || type === 'QUA_HAN') {
      const title = type === 'QUA_HAN'
        ? 'CẢNH BÁO QUÁ HẠN 03 NGÀY LÀM VIỆC GIẢI TRÌNH VI PHẠM NỘI QUY'
        : 'NHẮC HẠN NỘP BẢN GIẢI TRÌNH VI PHẠM NỘI QUY (TRONG 03 NGÀY LÀM VIỆC)';
      return (
        '<div style="font-family:Arial,sans-serif;max-width:640px;margin:0 auto;border:1px solid #f59e0b;border-radius:10px;padding:18px;background:#ffffff;font-size:13px;line-height:1.6">' +
          '<h3 style="color:#b45309;margin:0 0 10px">' + title + '</h3>' +
          '<p>Kính gửi sinh viên <strong>' + escapeHtml(v.studentName) + '</strong> (MSSV: <strong>' + escapeHtml(v.mssv) + '</strong> — Phòng ' + escapeHtml(v.room) + '),</p>' +
          '<p>Biên bản vi phạm <strong>' + escapeHtml(v.id) + '</strong> về hành vi <strong>[' + escapeHtml(v.ruleCode) + '] ' + escapeHtml(v.ruleTitle) + '</strong> có thời hạn giải trình 03 ngày làm việc vào lúc <strong>' + escapeHtml(deadlineFmt) + '</strong>.</p>' +
          '<p>Đề nghị sinh viên khẩn trương đăng nhập Cổng Sinh viên KTX HCMUE để gửi nội dung giải trình trước khi Tổ Quản lý sinh viên hoàn tất hồ sơ trình Giám đốc Ký túc xá xử lý kỷ luật.</p>' +
        '</div>'
      );
    }

    return (
      '<div style="font-family:Arial,sans-serif;max-width:640px;margin:0 auto;border:1px solid #cbd5e1;border-radius:10px;padding:18px;background:#ffffff;font-size:13px;line-height:1.6">' +
        '<h3 style="color:#142d63;margin:0 0 10px">THÔNG BÁO KẾT QUẢ XỬ LÝ VI PHẠM NỘI QUY KÝ TÚC XÁ</h3>' +
        '<p>Căn cứ Điều 13 và Phụ lục VIII Quyết định số 434/QĐ-ĐHSP ngày 02/02/2026 của Hiệu trưởng Trường ĐHSP TP.HCM;</p>' +
        '<p>Sinh viên: <strong>' + escapeHtml(v.studentName) + '</strong> (MSSV: <strong>' + escapeHtml(v.mssv) + '</strong> — Phòng ' + escapeHtml(v.room) + ')</p>' +
        '<p>Hồ sơ biên bản: <strong>' + escapeHtml(v.id) + '</strong> — [' + escapeHtml(v.ruleCode) + '] ' + escapeHtml(v.ruleTitle) + '</p>' +
        '<p><strong>Hình thức xử lý chính thức:</strong> <span style="color:#b91c1c;font-weight:bold">' + escapeHtml(v.finalPenalty) + '</span></p>' +
        '<p><strong>Điểm trừ rèn luyện nội trú (Phụ lục IV):</strong> -' + Number(v.finalDeductPoints || 0) + ' điểm</p>' +
        (v.compensationNote ? '<p><strong>Yêu cầu khắc phục / bồi thường:</strong> ' + escapeHtml(v.compensationNote) + '</p>' : '') +
        (v.notifyFamily ? '<p><strong>Phối hợp quản lý:</strong> Thông báo về Gia đình và Khoa quản lý sinh viên theo Phụ lục VIII.</p>' : '') +
        '<p><strong>Ý kiến kết luận của Ban Quản lý Ký túc xá:</strong> ' + escapeHtml(v.finalDecision) + '</p>' +
      '</div>'
    );
  }

  // ==================== KHỞI TẠO DỮ LIỆU MẪU CHUẨN KTX HCMUE ====================
  function buildSeedState() {
    const now = new Date();

    const users = [
      { username: 'admin', password: '123', fullName: 'ThS. Nguyễn Văn Quản Trị', role: 'ADMIN', email: 'bqlktx@hcmue.edu.vn', departmentOrRoom: 'Giám đốc / Ban Quản lý KTX', phone: '0903111222' },
      { username: 'cv.thanh', password: '123', fullName: 'Lê Minh Thành', role: 'STAFF', email: 'thanhlm.ktx@hcmue.edu.vn', departmentOrRoom: 'Tổ Quản lý SV — Khu A & Khu B', phone: '0908333444' },
      { username: 'cv.huong', password: '123', fullName: 'Trần Thu Hương', role: 'STAFF', email: 'huongtt.ktx@hcmue.edu.vn', departmentOrRoom: 'Tổ Quản lý SV — Khu C', phone: '0908555666' },
      { username: '49.01.104.018', password: '123', fullName: 'Phạm Quốc Bảo', role: 'STUDENT', email: '4901104018@student.hcmue.edu.vn', departmentOrRoom: 'Phòng A204 — Khu A', phone: '0912445566' },
      { username: '50.01.601.042', password: '123', fullName: 'Nguyễn Ngọc Minh Châu', role: 'STUDENT', email: '5001601042@student.hcmue.edu.vn', departmentOrRoom: 'Phòng B305 — Khu B', phone: '0987654321' },
      { username: '48.01.101.009', password: '123', fullName: 'Đặng Hoàng Nam', role: 'STUDENT', email: '4801101009@student.hcmue.edu.vn', departmentOrRoom: 'Phòng A108 — Khu A', phone: '0938778899' },
      { username: '50.01.751.025', password: '123', fullName: 'Võ Thị Thanh Trúc', role: 'STUDENT', email: '5001751025@student.hcmue.edu.vn', departmentOrRoom: 'Phòng C402 — Khu C', phone: '0977112233' },
      { username: '49.01.103.051', password: '123', fullName: 'Huỳnh Gia Huy', role: 'STUDENT', email: '4901103051@student.hcmue.edu.vn', departmentOrRoom: 'Phòng B112 — Khu B', phone: '0966554433' }
    ];

    const students = [
      { mssv: '49.01.104.018', fullName: 'Phạm Quốc Bảo', email: '4901104018@student.hcmue.edu.vn', phone: '0912445566', faculty: 'Khoa Công nghệ Thông tin', building: 'Khu A', room: 'P.A204', baseDrl: 85 },
      { mssv: '50.01.601.042', fullName: 'Nguyễn Ngọc Minh Châu', email: '5001601042@student.hcmue.edu.vn', phone: '0987654321', faculty: 'Khoa Ngữ văn', building: 'Khu B', room: 'P.B305', baseDrl: 88 },
      { mssv: '48.01.101.009', fullName: 'Đặng Hoàng Nam', email: '4801101009@student.hcmue.edu.vn', phone: '0938778899', faculty: 'Khoa Toán - Tin học', building: 'Khu A', room: 'P.A108', baseDrl: 54 },
      { mssv: '50.01.751.025', fullName: 'Võ Thị Thanh Trúc', email: '5001751025@student.hcmue.edu.vn', phone: '0977112233', faculty: 'Khoa Tiếng Anh', building: 'Khu C', room: 'P.C402', baseDrl: 82 },
      { mssv: '49.01.103.051', fullName: 'Huỳnh Gia Huy', email: '4901103051@student.hcmue.edu.vn', phone: '0966554433', faculty: 'Khoa Vật lý', building: 'Khu B', room: 'P.B112', baseDrl: 76 }
    ];

    // Hồ sơ 1: Đang chờ giải trình (lập cách đây 1 ngày làm việc -> còn 2 ngày làm việc)
    const c1Created = subtractWorkingDays(now, 1, 8, 30);
    const c1Deadline = addWorkingDays(c1Created, 3);
    const r1 = getRuleByCode('N2.1');
    const v1 = {
      id: 'VP-2026-0104',
      mssv: '49.01.104.018',
      studentName: 'Phạm Quốc Bảo',
      studentEmail: '4901104018@student.hcmue.edu.vn',
      room: 'P.A204',
      building: 'Khu A',
      faculty: 'Khoa Công nghệ Thông tin',
      ruleCode: r1.code,
      groupCode: r1.groupCode,
      ruleTitle: r1.title,
      offenseCount: 1,
      deductPoints: r1.deductPoints,
      suggestedPenalty: r1.frameL1,
      occurredAt: subtractWorkingDays(now, 1, 22, 50).toISOString(),
      createdAt: c1Created.toISOString(),
      deadlineAt: c1Deadline.toISOString(),
      location: 'Cổng chính Ký túc xá',
      description: 'Sinh viên đi trễ, yêu cầu mở cổng vào Ký túc xá lúc 22g50 (trễ 20 phút so với mốc tính đi trễ / mở cổng 22g30) nhưng chưa báo trước cho Ban Quản lý Ký túc xá hoặc ca trực.',
      evidenceNote: 'Sổ trực Tổ Bảo vệ ca đêm & dữ liệu quẹt thẻ nội trú tại cổng chính.',
      createdBy: 'cv.thanh',
      createdByName: 'Lê Minh Thành',
      status: 'CHO_GIAI_TRINH',
      explanationText: '',
      explanationCommitment: '',
      explainedAt: '',
      isLateExplanation: false,
      specialistReview: '',
      specialistRecommendation: '',
      compensationNote: '',
      notifyFamily: false,
      reviewedBy: '',
      reviewedAt: '',
      finalDecision: '',
      finalPenalty: '',
      finalDeductPoints: 0,
      decidedBy: '',
      decidedAt: ''
    };

    // Hồ sơ 2: Đã quá hạn 03 ngày làm việc mà chưa giải trình (lập cách đây 4 ngày làm việc)
    const c2Created = subtractWorkingDays(now, 4, 9, 20);
    const c2Deadline = addWorkingDays(c2Created, 3);
    const r2 = getRuleByCode('N3.3');
    const v2 = {
      id: 'VP-2026-0101',
      mssv: '48.01.101.009',
      studentName: 'Đặng Hoàng Nam',
      studentEmail: '4801101009@student.hcmue.edu.vn',
      room: 'P.A108',
      building: 'Khu A',
      faculty: 'Khoa Toán - Tin học',
      ruleCode: r2.code,
      groupCode: r2.groupCode,
      ruleTitle: r2.title,
      offenseCount: 2,
      deductPoints: r2.deductPoints,
      suggestedPenalty: r2.frameL2,
      occurredAt: subtractWorkingDays(now, 4, 19, 15).toISOString(),
      createdAt: c2Created.toISOString(),
      deadlineAt: c2Deadline.toISOString(),
      location: 'Phòng A108 — Khu A',
      description: 'Đoàn kiểm tra Tổ Quản lý sinh viên và Ban tự quản phát hiện sinh viên sử dụng bếp điện từ công suất 2000W nấu ăn trực tiếp trong phòng ở (vi phạm Khoản 3 Điều 4 Phụ lục I). Đây là lần vi phạm thứ 2 trong học kỳ.',
      evidenceNote: 'Biên bản kiểm tra đột xuất có chữ ký Trưởng phòng A108; tạm giữ 01 bếp điện từ.',
      createdBy: 'cv.thanh',
      createdByName: 'Lê Minh Thành',
      status: 'QUA_HAN_GIAI_TRINH',
      explanationText: '',
      explanationCommitment: '',
      explainedAt: '',
      isLateExplanation: false,
      specialistReview: '',
      specialistRecommendation: '',
      compensationNote: '',
      notifyFamily: false,
      reviewedBy: '',
      reviewedAt: '',
      finalDecision: '',
      finalPenalty: '',
      finalDeductPoints: 0,
      decidedBy: '',
      decidedAt: ''
    };

    // Hồ sơ 3: Sinh viên đã nộp giải trình đúng hạn -> Chờ Chuyên viên thẩm định
    const c3Created = subtractWorkingDays(now, 2, 10, 0);
    const c3Deadline = addWorkingDays(c3Created, 3);
    const c3Explained = subtractWorkingDays(now, 1, 14, 10);
    const r3 = getRuleByCode('N1.2');
    const v3 = {
      id: 'VP-2026-0103',
      mssv: '50.01.601.042',
      studentName: 'Nguyễn Ngọc Minh Châu',
      studentEmail: '5001601042@student.hcmue.edu.vn',
      room: 'P.B305',
      building: 'Khu B',
      faculty: 'Khoa Ngữ văn',
      ruleCode: r3.code,
      groupCode: r3.groupCode,
      ruleTitle: r3.title,
      offenseCount: 1,
      deductPoints: r3.deductPoints,
      suggestedPenalty: r3.frameL1,
      occurredAt: subtractWorkingDays(now, 2, 8, 45).toISOString(),
      createdAt: c3Created.toISOString(),
      deadlineAt: c3Deadline.toISOString(),
      location: 'Phòng B305 — Khu B',
      description: 'Đợt chấm điểm thi đua phòng ở định kỳ (Phụ lục III) ghi nhận khu vực trực vệ sinh của sinh viên chưa dọn rác và sắp xếp đồ đạc chưa ngăn nắp.',
      evidenceNote: 'Phiếu chấm điểm thi đua phòng ở đợt 1 tháng 12/2026 của Ban tự quản.',
      createdBy: 'cv.thanh',
      createdByName: 'Lê Minh Thành',
      status: 'DA_GIAI_TRINH',
      explanationText: 'Sáng hôm đó em có lịch thi kết thúc học phần từ 07g00 nên chưa kịp đổ rác trước giờ đoàn kiểm tra tới. Ngay trưa cùng ngày em đã tổng vệ sinh sạch sẽ khu vực được phân công và báo Trưởng phòng kiểm tra lại.',
      explanationCommitment: 'Em xin rút kinh nghiệm sâu sắc và cam kết thực hiện nghiêm túc lịch trực vệ sinh phòng ở theo Phụ lục I và Phụ lục VII.',
      explainedAt: c3Explained.toISOString(),
      isLateExplanation: false,
      specialistReview: '',
      specialistRecommendation: '',
      compensationNote: '',
      notifyFamily: false,
      reviewedBy: '',
      reviewedAt: '',
      finalDecision: '',
      finalPenalty: '',
      finalDeductPoints: 0,
      decidedBy: '',
      decidedAt: ''
    };

    // Hồ sơ 4: Chuyên viên đã thẩm định -> Chờ Admin phê duyệt Quyết định cuối cùng
    const c4Created = subtractWorkingDays(now, 5, 9, 0);
    const c4Deadline = addWorkingDays(c4Created, 3);
    const c4Explained = subtractWorkingDays(now, 3, 15, 20);
    const c4Reviewed = subtractWorkingDays(now, 2, 11, 0);
    const r4 = getRuleByCode('N2.3');
    const v4 = {
      id: 'VP-2026-0102',
      mssv: '50.01.751.025',
      studentName: 'Võ Thị Thanh Trúc',
      studentEmail: '5001751025@student.hcmue.edu.vn',
      room: 'P.C402',
      building: 'Khu C',
      faculty: 'Khoa Tiếng Anh',
      ruleCode: r4.code,
      groupCode: r4.groupCode,
      ruleTitle: r4.title,
      offenseCount: 1,
      deductPoints: r4.deductPoints,
      suggestedPenalty: r4.frameL1,
      occurredAt: subtractWorkingDays(now, 5, 16, 30).toISOString(),
      createdAt: c4Created.toISOString(),
      deadlineAt: c4Deadline.toISOString(),
      location: 'Phòng C402 — Khu C',
      description: 'Đưa bạn học bên ngoài vào phòng ở C402 ôn bài nhóm khi chưa được phép, vi phạm Khoản 2 Điều 5 Phụ lục V ("Không tiếp khách trong phòng ở sinh viên dưới mọi hình thức").',
      evidenceNote: 'Biên bản ghi nhận của Chuyên viên Khu C lúc 16g30.',
      createdBy: 'cv.huong',
      createdByName: 'Trần Thu Hương',
      status: 'CHO_QUYET_DINH',
      explanationText: 'Do trời mưa lớn lúc đang học nhóm dưới sân nên em đã tự ý mời bạn lên phòng C402 ngồi tạm 30 phút mà không xin phép và không ra khu vực tiếp khách chung. Khi cán bộ nhắc nhở, bạn em đã rời khỏi khu nội trú ngay.',
      explanationCommitment: 'Em cam kết tuyệt đối chấp hành Điều 5 Phụ lục V, chỉ tiếp khách tại khu vực tiếp khách quy định của Ký túc xá.',
      explainedAt: c4Explained.toISOString(),
      isLateExplanation: false,
      specialistReview: 'Đã xác minh với Trưởng phòng C402: sinh viên giải trình trung thực, đúng hạn 03 ngày làm việc, vi phạm lần đầu và có thái độ hợp tác tốt. Đề xuất áp dụng khung Lần 1 Nhóm 2 (Cảnh cáo cấp KTX, trừ 5 ĐRL nội trú).',
      specialistRecommendation: 'Lập biên bản, cảnh cáo cấp Ký túc xá',
      compensationNote: '',
      notifyFamily: false,
      reviewedBy: 'Trần Thu Hương',
      reviewedAt: c4Reviewed.toISOString(),
      finalDecision: '',
      finalPenalty: '',
      finalDeductPoints: 0,
      decidedBy: '',
      decidedAt: ''
    };

    // Hồ sơ 5: Đã ban hành Quyết định xử lý chính thức
    const c5Created = subtractWorkingDays(now, 7, 10, 30);
    const c5Deadline = addWorkingDays(c5Created, 3);
    const c5Explained = subtractWorkingDays(now, 6, 9, 0);
    const c5Reviewed = subtractWorkingDays(now, 5, 14, 0);
    const c5Decided = subtractWorkingDays(now, 4, 16, 0);
    const r5 = getRuleByCode('N4.3');
    const v5 = {
      id: 'VP-2026-0098',
      mssv: '49.01.103.051',
      studentName: 'Huỳnh Gia Huy',
      studentEmail: '4901103051@student.hcmue.edu.vn',
      room: 'P.B112',
      building: 'Khu B',
      faculty: 'Khoa Vật lý',
      ruleCode: r5.code,
      groupCode: r5.groupCode,
      ruleTitle: r5.title,
      offenseCount: 1,
      deductPoints: r5.deductPoints,
      suggestedPenalty: r5.frameL1,
      occurredAt: subtractWorkingDays(now, 7, 21, 50).toISOString(),
      createdAt: c5Created.toISOString(),
      deadlineAt: c5Deadline.toISOString(),
      location: 'Phòng B112 — Khu B',
      description: 'Sử dụng bia trong phòng ở sinh viên (04 lon bia), gây tiếng ồn ảnh hưởng các phòng kế cận.',
      evidenceNote: 'Biên bản hiện trường của Tổ Bảo vệ và Tổ Quản lý sinh viên.',
      createdBy: 'cv.thanh',
      createdByName: 'Lê Minh Thành',
      status: 'DA_XU_LY',
      explanationText: 'Sau buổi thi học kỳ em có mang bia về phòng uống cùng bạn và nói chuyện lớn tiếng. Em nhận thức rõ đây là hành vi bị nghiêm cấm thuộc Nhóm 4 Phụ lục VIII.',
      explanationCommitment: 'Em cam kết chấp hành quyết định kỷ luật và không bao giờ tái phạm.',
      explainedAt: c5Explained.toISOString(),
      isLateExplanation: false,
      specialistReview: 'Hành vi thuộc Nhóm 4.3 Phụ lục VIII. Sinh viên thành khẩn nhận lỗi, nộp giải trình trong ngày đầu tiên. Đề xuất Cảnh cáo toàn Ký túc xá, trừ 5 ĐRL nội trú và gửi thông báo gia đình.',
      specialistRecommendation: 'Cảnh cáo toàn Ký túc xá, trừ điểm rèn luyện và thông báo gia đình',
      compensationNote: '',
      notifyFamily: true,
      reviewedBy: 'Lê Minh Thành',
      reviewedAt: c5Reviewed.toISOString(),
      finalDecision: 'Thống nhất đề xuất của Tổ Quản lý sinh viên. Áp dụng hình thức Cảnh cáo toàn Ký túc xá, trừ 05 điểm rèn luyện nội trú học kỳ I năm học 2026-2027 và thông báo gia đình theo Nhóm 4 Phụ lục VIII Quyết định 434/QĐ-ĐHSP.',
      finalPenalty: 'Cảnh cáo toàn Ký túc xá, trừ điểm rèn luyện và thông báo gia đình',
      finalDeductPoints: 5,
      decidedBy: 'ThS. Nguyễn Văn Quản Trị',
      decidedAt: c5Decided.toISOString()
    };

    const violations = [v1, v2, v3, v4, v5];

    const emailLogs = [
      {
        id: 'MAIL-105',
        violationId: v1.id,
        type: 'THONG_BAO_VI_PHAM',
        toEmail: v1.studentEmail,
        recipientName: v1.studentName,
        subject: '[KTX HCMUE] Thông báo biên bản vi phạm nội quy & Yêu cầu giải trình trong 03 ngày làm việc (' + v1.id + ')',
        sentAt: v1.createdAt,
        status: 'Đã gửi tự động',
        bodyPreview: buildEmailHtmlTemplate('THONG_BAO_VI_PHAM', v1)
      },
      {
        id: 'MAIL-104',
        violationId: v2.id,
        type: 'QUA_HAN',
        toEmail: v2.studentEmail,
        recipientName: v2.studentName,
        subject: '[KHẨN - KTX HCMUE] Quá hạn 03 ngày làm việc giải trình vi phạm nội quy (' + v2.id + ')',
        sentAt: subtractWorkingDays(now, 1, 8, 5).toISOString(),
        status: 'Đã gửi nhắc quá hạn',
        bodyPreview: buildEmailHtmlTemplate('QUA_HAN', v2)
      },
      {
        id: 'MAIL-103',
        violationId: v3.id,
        type: 'THONG_BAO_VI_PHAM',
        toEmail: v3.studentEmail,
        recipientName: v3.studentName,
        subject: '[KTX HCMUE] Thông báo biên bản vi phạm nội quy & Yêu cầu giải trình trong 03 ngày làm việc (' + v3.id + ')',
        sentAt: v3.createdAt,
        status: 'Đã gửi tự động',
        bodyPreview: buildEmailHtmlTemplate('THONG_BAO_VI_PHAM', v3)
      },
      {
        id: 'MAIL-102',
        violationId: v4.id,
        type: 'THONG_BAO_VI_PHAM',
        toEmail: v4.studentEmail,
        recipientName: v4.studentName,
        subject: '[KTX HCMUE] Thông báo biên bản vi phạm nội quy & Yêu cầu giải trình trong 03 ngày làm việc (' + v4.id + ')',
        sentAt: v4.createdAt,
        status: 'Đã gửi tự động',
        bodyPreview: buildEmailHtmlTemplate('THONG_BAO_VI_PHAM', v4)
      },
      {
        id: 'MAIL-101',
        violationId: v5.id,
        type: 'QUYET_DINH_XU_LY',
        toEmail: v5.studentEmail,
        recipientName: v5.studentName,
        subject: '[KTX HCMUE] Thông báo kết quả xử lý vi phạm nội quy nội trú (' + v5.id + ')',
        sentAt: v5.decidedAt,
        status: 'Đã gửi quyết định',
        bodyPreview: buildEmailHtmlTemplate('QUYET_DINH_XU_LY', v5)
      }
    ];

    return { users: users, students: students, violations: violations, emailLogs: emailLogs };
  }

  function saveStateToStorage() {
    try {
      const payload = {
        settings: state.settings,
        users: state.users,
        students: state.students,
        violations: state.violations,
        emailLogs: state.emailLogs,
        currentUsername: state.currentUser ? state.currentUser.username : 'admin'
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch (err) {
      // Bỏ qua khi môi trường chặn localStorage
    }
  }

  function loadStateFromStorage() {
    let loaded = null;
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) loaded = JSON.parse(raw);
    } catch (err) {
      loaded = null;
    }

    const seed = buildSeedState();
    if (loaded && Array.isArray(loaded.violations) && loaded.violations.length > 0) {
      state.settings = Object.assign({}, state.settings, loaded.settings || {});
      if (!loaded.settings || !loaded.settings.lateCurfewTime) {
        state.settings.lateCurfewTime = '22:30';
      }
      if (!loaded.settings || !loaded.settings.gateOpenTime) {
        state.settings.gateOpenTime = '05:30';
      }
      loaded.violations.forEach(function(item) {
        if (item.ruleCode === 'N2.1') {
          item.ruleTitle = getRuleByCode('N2.1').title;
          if (item.description && item.description.indexOf('22g00') !== -1) {
            item.description = item.description.replace('22g42 (sau giờ đóng cổng 22g00 theo Điều 2 Phụ lục V)', '22g50 (trễ 20 phút so với mốc tính đi trễ / mở cổng 22g30)').replace(/22g00/g, '22g30');
          }
        }
      });
      state.users = loaded.users || seed.users;
      state.students = loaded.students || seed.students;
      state.violations = loaded.violations;
      state.emailLogs = loaded.emailLogs || seed.emailLogs;
      const savedUser = state.users.find(function(u) { return u.username === loaded.currentUsername; });
      state.currentUser = savedUser || state.users[0];
    } else {
      state.users = seed.users;
      state.students = seed.students;
      state.violations = seed.violations;
      state.emailLogs = seed.emailLogs;
      state.currentUser = state.users[0];
    }
    state.selectedEmailId = state.emailLogs.length > 0 ? state.emailLogs[0].id : null;
  }

  // ==================== GỌI SERVERLESS GOOGLE APPS SCRIPT (NẾU ĐÃ CẤU HÌNH) ====================
  async function syncWithGasBackend(action, payloadObj) {
    const url = (state.settings.gasUrl || '').trim();
    if (!url || url.indexOf('https://script.google.com/') !== 0) {
      return null;
    }
    try {
      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify(Object.assign({
          action: action,
          actor: state.currentUser
        }, payloadObj || {}))
      });
      const data = await res.json();
      return data;
    } catch (err) {
      showToast('Đã lưu cục bộ (chưa kết nối được URL Google Apps Script).', 'warning');
      return null;
    }
  }

  // ==================== THÔNG BÁO TOAST & MODAL XÁC NHẬN ====================
  function showToast(message, type) {
    const container = document.getElementById('toastContainer');
    if (!container) return;
    const colors = {
      success: 'bg-emerald-700 text-white border-emerald-800',
      warning: 'bg-amber-600 text-white border-amber-700',
      error: 'bg-rose-700 text-white border-rose-800',
      info: 'bg-[#142d63] text-white border-blue-900'
    };
    const toast = document.createElement('div');
    toast.className = 'pointer-events-auto px-4 py-3 rounded-xl shadow-lg border text-xs font-medium flex items-center justify-between gap-3 transition ' + (colors[type] || colors.info);
    toast.innerHTML = '<span>' + escapeHtml(message) + '</span>';
    container.appendChild(toast);
    setTimeout(function() {
      if (toast.parentNode) toast.parentNode.removeChild(toast);
    }, 4200);
  }

  function openConfirmModal(title, message, onAccept) {
    pendingConfirmCallback = onAccept;
    document.getElementById('confirmModalTitle').textContent = title;
    document.getElementById('confirmModalMessage').textContent = message;
    document.getElementById('actionConfirmModal').classList.remove('hidden');
  }

  window.closeConfirmModal = function() {
    pendingConfirmCallback = null;
    document.getElementById('actionConfirmModal').classList.add('hidden');
  };

  window.closeModal = function(modalId) {
    const el = document.getElementById(modalId);
    if (el) el.classList.add('hidden');
  };

  // ==================== ĐĂNG NHẬP, ĐĂNG XUẤT & CHUYỂN NHANH VAI TRÒ ====================
  function getVisibleViolations() {
    if (!state.currentUser) return [];
    if (state.currentUser.role === 'STUDENT') {
      return state.violations.filter(function(v) { return v.mssv === state.currentUser.username; });
    }
    return state.violations.slice();
  }

  function getVisibleEmails() {
    if (!state.currentUser) return [];
    if (state.currentUser.role === 'STUDENT') {
      const myEmail = (state.currentUser.email || '').toLowerCase();
      const myIds = getVisibleViolations().map(function(v) { return v.id; });
      return state.emailLogs.filter(function(m) {
        return (m.toEmail || '').toLowerCase() === myEmail || myIds.indexOf(m.violationId) !== -1;
      });
    }
    return state.emailLogs.slice();
  }

  window.quickSwitchRole = function(username) {
    const target = state.users.find(function(u) { return u.username === username; });
    if (!target) return;
    state.currentUser = target;
    document.getElementById('loginScreen').classList.add('hidden');
    document.getElementById('mainAppShell').classList.remove('hidden');

    if (target.role === 'STUDENT') {
      state.activeTab = 'violations';
    } else if (state.activeTab === 'admin' && target.role !== 'ADMIN') {
      state.activeTab = 'dashboard';
    } else if (target.role !== 'STUDENT' && state.activeTab === 'violations') {
      state.activeTab = 'dashboard';
    }

    const visEmails = getVisibleEmails();
    state.selectedEmailId = visEmails.length > 0 ? visEmails[0].id : null;
    saveStateToStorage();
    renderAll();
    showToast('Đã chuyển sang phân quyền: ' + target.fullName + ' (' + getRoleLabel(target.role) + ')', 'info');
  };

  window.handleLogout = function() {
    state.currentUser = null;
    document.getElementById('mainAppShell').classList.add('hidden');
    document.getElementById('loginScreen').classList.remove('hidden');
    document.getElementById('loginErrorBox').classList.add('hidden');
    document.getElementById('loginUsername').value = '';
    document.getElementById('loginPassword').value = '';
    updateDemoBarHighlight();
  };

  function getRoleLabel(role) {
    if (role === 'ADMIN') return 'Admin • BQL KTX';
    if (role === 'STAFF') return 'Chuyên viên • Tổ QLSV';
    return 'Sinh viên nội trú';
  }

  function updateDemoBarHighlight() {
    const map = {
      'admin': 'quickBtn-admin',
      'cv.thanh': 'quickBtn-staff',
      '49.01.104.018': 'quickBtn-student1',
      '50.01.601.042': 'quickBtn-student2'
    };
    Object.keys(map).forEach(function(uname) {
      const btn = document.getElementById(map[uname]);
      if (!btn) return;
      if (state.currentUser && state.currentUser.username === uname) {
        btn.className = 'px-2.5 py-1 rounded-md font-semibold bg-sky-500 text-white shadow-xs transition';
      } else {
        btn.className = 'px-2.5 py-1 rounded-md font-medium bg-slate-800 hover:bg-slate-700 text-slate-300 transition';
      }
    });
  }

  // ==================== ĐIỀU HƯỚNG TAB ====================
  window.switchTab = function(tabName) {
    if (!state.currentUser) return;
    if (tabName === 'dashboard' && state.currentUser.role === 'STUDENT') {
      tabName = 'violations';
    }
    if (tabName === 'admin' && state.currentUser.role !== 'ADMIN') {
      showToast('Chỉ tài khoản Admin (Ban Quản lý KTX) mới có quyền truy cập mục này.', 'warning');
      return;
    }
    state.activeTab = tabName;
    renderAll();
  };

  // ==================== RENDER TOÀN BỘ GIAO DIỆN ====================
  function renderAll() {
    updateDemoBarHighlight();
    if (!state.currentUser) return;

    const user = state.currentUser;
    document.getElementById('currentUserName').textContent = user.fullName;
    document.getElementById('currentUserRoleBadge').textContent = getRoleLabel(user.role);
    document.getElementById('currentUserDept').textContent = user.departmentOrRoom || '';

    const gasConfigured = Boolean((state.settings.gasUrl || '').trim());
    document.getElementById('syncBadgeText').textContent = gasConfigured
      ? 'Đã kết nối Google Apps Script'
      : 'Chế độ Local • Sẵn sàng kết nối GAS';

    // Ẩn/hiện tab theo phân quyền
    const navDashboard = document.getElementById('nav-dashboard');
    const navAdmin = document.getElementById('nav-admin');
    navDashboard.classList.toggle('hidden', user.role === 'STUDENT');
    navAdmin.classList.toggle('hidden', user.role !== 'ADMIN');

    document.getElementById('navViolationsLabel').textContent = user.role === 'STUDENT'
      ? 'Hồ sơ Vi phạm & Giải trình của tôi'
      : 'Hồ sơ Vi phạm & Giải trình';
    document.getElementById('navEmailsLabel').textContent = user.role === 'STUDENT'
      ? 'Hộp thư Thông báo KTX'
      : 'Nhật ký Email Tự động';

    // Cập nhật số đếm badge trên thanh nav
    const visViolations = getVisibleViolations();
    let actionCount = 0;
    if (user.role === 'STUDENT') {
      actionCount = visViolations.filter(function(v) {
        return v.status === 'CHO_GIAI_TRINH' || v.status === 'QUA_HAN_GIAI_TRINH';
      }).length;
    } else if (user.role === 'STAFF') {
      actionCount = visViolations.filter(function(v) {
        return v.status === 'DA_GIAI_TRINH' || v.status === 'QUA_HAN_GIAI_TRINH' || v.status === 'CHO_GIAI_TRINH';
      }).length;
    } else {
      actionCount = visViolations.filter(function(v) {
        return v.status === 'CHO_QUYET_DINH' || v.status === 'QUA_HAN_GIAI_TRINH' || v.status === 'DA_GIAI_TRINH';
      }).length;
    }
    document.getElementById('navPendingCount').textContent = String(actionCount);
    document.getElementById('navEmailCount').textContent = String(getVisibleEmails().length);

    // Highlight active tab
    ['dashboard', 'violations', 'emails', 'regulations', 'admin'].forEach(function(t) {
      const btn = document.getElementById('nav-' + t);
      const sec = document.getElementById('section-' + t);
      if (btn) {
        if (state.activeTab === t) {
          btn.classList.add('border-sky-400', 'text-white', 'bg-white/5');
          btn.classList.remove('border-transparent', 'text-slate-300');
        } else {
          btn.classList.remove('border-sky-400', 'text-white', 'bg-white/5');
          btn.classList.add('border-transparent', 'text-slate-300');
        }
      }
      if (sec) {
        sec.classList.toggle('hidden', state.activeTab !== t);
      }
    });

    renderStudentUrgentBanner();

    if (state.activeTab === 'dashboard') renderDashboardSection();
    if (state.activeTab === 'violations') window.renderViolationsSection();
    if (state.activeTab === 'emails') renderEmailsSection();
    if (state.activeTab === 'regulations') window.renderRegulationsSection();
    if (state.activeTab === 'admin') renderAdminSection();

    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      window.lucide.createIcons();
    }
  }

  function renderStudentUrgentBanner() {
    const banner = document.getElementById('studentUrgentBanner');
    if (!state.currentUser || state.currentUser.role !== 'STUDENT') {
      banner.classList.add('hidden');
      return;
    }
    const pending = getVisibleViolations().filter(function(v) {
      return v.status === 'CHO_GIAI_TRINH' || v.status === 'QUA_HAN_GIAI_TRINH';
    });
    if (pending.length === 0) {
      banner.classList.add('hidden');
      return;
    }
    const first = pending[0];
    const dl = getWorkingDeadlineStatus(first.deadlineAt, first.status);
    banner.classList.remove('hidden');
    banner.innerHTML =
      '<div class="flex flex-wrap items-center justify-between gap-3">' +
        '<div class="space-y-1">' +
          '<div class="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider bg-white/20 px-2.5 py-0.5 rounded-full">' +
            'Yêu cầu giải trình bắt buộc trong 03 ngày làm việc' +
          '</div>' +
          '<div class="text-sm sm:text-base font-bold">Bạn có ' + pending.length + ' biên bản vi phạm nội quy đang chờ giải trình (' + escapeHtml(first.id) + ' — [' + escapeHtml(first.ruleCode) + '] ' + escapeHtml(first.ruleTitle) + ')</div>' +
          '<div class="text-xs text-rose-100">Thời hạn nộp giải trình: <strong>' + escapeHtml(dl.text) + '</strong>. Email thông báo đã được gửi tới <strong>' + escapeHtml(first.studentEmail) + '</strong>.</div>' +
        '</div>' +
        '<div class="flex items-center gap-2">' +
          '<button type="button" onclick="openDetailModal(\'' + escapeHtml(first.id) + '\')" class="px-4 py-2 rounded-xl bg-white text-rose-700 hover:bg-rose-50 font-bold text-xs sm:text-sm shadow-sm transition">' +
            'Gửi bản giải trình ngay' +
          '</button>' +
          '<button type="button" onclick="openEmailForViolation(\'' + escapeHtml(first.id) + '\')" class="px-3 py-2 rounded-xl bg-black/20 hover:bg-black/30 text-white font-semibold text-xs sm:text-sm transition">' +
            'Xem Email đã nhận' +
          '</button>' +
        '</div>' +
      '</div>';
  }

  // ==================== TAB 1: DASHBOARD ====================
  function renderDashboardSection() {
    const all = state.violations;
    const waitingExp = all.filter(function(v) { return v.status === 'CHO_GIAI_TRINH'; }).length;
    const overdueExp = all.filter(function(v) { return v.status === 'QUA_HAN_GIAI_TRINH'; }).length;
    const waitingReviewOrAdmin = all.filter(function(v) {
      return v.status === 'DA_GIAI_TRINH' || v.status === 'CHO_QUYET_DINH';
    }).length;
    const resolved = all.filter(function(v) {
      return v.status === 'DA_XU_LY' || v.status === 'MIEN_XU_LY';
    }).length;

    document.getElementById('dashboardKpiGrid').innerHTML =
      buildKpiCard('Tổng biên bản ghi nhận', all.length, 'Theo 05 nhóm Phụ lục VIII', 'clipboard-check', 'bg-blue-50 text-blue-700') +
      buildKpiCard('Đang chờ SV giải trình', waitingExp, 'Thời hạn 03 ngày làm việc', 'hourglass', 'bg-amber-50 text-amber-700') +
      buildKpiCard('Quá hạn 03 ngày LV', overdueExp, 'Cần nhắc mail / lập đề xuất xử lý', 'alert-octagon', 'bg-rose-50 text-rose-700') +
      buildKpiCard('Chờ duyệt / Đã xử lý', waitingReviewOrAdmin + ' / ' + resolved, state.emailLogs.length + ' Email tự động đã gửi', 'shield-alert', 'bg-emerald-50 text-emerald-700');

    renderCharts(all);

    const priorityItems = all.filter(function(v) {
      return v.status !== 'DA_XU_LY' && v.status !== 'MIEN_XU_LY';
    });

    const listEl = document.getElementById('priorityActionList');
    if (priorityItems.length === 0) {
      listEl.innerHTML = '<div class="p-6 text-center text-xs text-slate-500">Tất cả biên bản vi phạm hiện đã được giải quyết xong.</div>';
      return;
    }

    listEl.innerHTML = priorityItems.map(function(v) {
      const st = STATUS_META[v.status] || STATUS_META.CHO_GIAI_TRINH;
      const dl = getWorkingDeadlineStatus(v.deadlineAt, v.status);
      const grp = window.KTX_CONFIG.GROUPS_META[v.groupCode] || window.KTX_CONFIG.GROUPS_META.NHOM_1;

      let primaryBtnLabel = 'Xem & Xử lý';
      if (v.status === 'DA_GIAI_TRINH' || v.status === 'QUA_HAN_GIAI_TRINH') {
        primaryBtnLabel = 'Thẩm định & Đề xuất';
      } else if (v.status === 'CHO_QUYET_DINH' && state.currentUser.role === 'ADMIN') {
        primaryBtnLabel = 'Phê duyệt Quyết định';
      }

      return (
        '<div class="px-5 py-3.5 flex flex-wrap items-center justify-between gap-3 hover:bg-slate-50 transition">' +
          '<div class="space-y-1 min-w-0 flex-1">' +
            '<div class="flex flex-wrap items-center gap-2">' +
              '<span class="text-xs font-bold text-slate-900">' + escapeHtml(v.id) + '</span>' +
              '<span class="text-[11px] px-2 py-0.5 rounded-full border font-semibold ' + st.badge + '">' + escapeHtml(st.label) + '</span>' +
              '<span class="text-[11px] px-2 py-0.5 rounded-full border font-medium ' + grp.badgeClass + '">' + escapeHtml(v.ruleCode) + '</span>' +
              '<span class="text-xs font-semibold text-slate-800">' + escapeHtml(v.studentName) + ' (' + escapeHtml(v.mssv) + ' • ' + escapeHtml(v.room) + ')</span>' +
            '</div>' +
            '<div class="text-xs text-slate-600 truncate">' + escapeHtml(v.ruleTitle) + '</div>' +
            '<div class="text-[11px] inline-block px-2 py-0.5 rounded-md border ' + dl.tone + '">' + escapeHtml(dl.text) + '</div>' +
          '</div>' +
          '<div class="flex items-center gap-2 shrink-0">' +
            ((v.status === 'CHO_GIAI_TRINH' || v.status === 'QUA_HAN_GIAI_TRINH')
              ? '<button type="button" onclick="sendManualReminder(\'' + escapeHtml(v.id) + '\')" class="px-2.5 py-1.5 rounded-lg bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-200 text-xs font-semibold">Nhắc mail</button>'
              : '') +
            '<button type="button" onclick="openDetailModal(\'' + escapeHtml(v.id) + '\')" class="px-3 py-1.5 rounded-lg bg-[#142d63] hover:bg-blue-800 text-white text-xs font-semibold">' + primaryBtnLabel + '</button>' +
          '</div>' +
        '</div>'
      );
    }).join('');
  }

  function buildKpiCard(title, value, subtitle, icon, iconCls) {
    return (
      '<div class="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm flex items-start justify-between gap-3">' +
        '<div>' +
          '<div class="text-xs font-medium text-slate-500">' + escapeHtml(title) + '</div>' +
          '<div class="text-2xl font-bold text-slate-900 mt-1">' + escapeHtml(value) + '</div>' +
          '<div class="text-[11px] text-slate-500 mt-1">' + escapeHtml(subtitle) + '</div>' +
        '</div>' +
        '<div class="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ' + iconCls + '">' +
          '<i data-lucide="' + icon + '" class="w-5 h-5"></i>' +
        '</div>' +
      '</div>'
    );
  }

  function renderCharts(violationsList) {
    if (typeof window.Chart === 'undefined') return;

    const gCounts = [
      violationsList.filter(function(v) { return v.groupCode === 'NHOM_1'; }).length,
      violationsList.filter(function(v) { return v.groupCode === 'NHOM_2'; }).length,
      violationsList.filter(function(v) { return v.groupCode === 'NHOM_3'; }).length,
      violationsList.filter(function(v) { return v.groupCode === 'NHOM_4'; }).length,
      violationsList.filter(function(v) { return v.groupCode === 'NHOM_5'; }).length
    ];

    const gCanvas = document.getElementById('groupChartCanvas');
    if (gCanvas) {
      if (groupChartInstance) groupChartInstance.destroy();
      groupChartInstance = new window.Chart(gCanvas, {
        type: 'bar',
        data: {
          labels: ['Nhóm 1 (Nề nếp)', 'Nhóm 2 (QL nội trú)', 'Nhóm 3 (Tài sản/PCCC)', 'Nhóm 4 (An ninh)', 'Nhóm 5 (Pháp luật)'],
          datasets: [{
            label: 'Số hồ sơ vi phạm',
            data: gCounts,
            backgroundColor: ['#0284c7', '#d97706', '#ea580c', '#e11d48', '#7f1d1d'],
            borderRadius: 6
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: { legend: { display: false } },
          scales: {
            y: { beginAtZero: true, ticks: { precision: 0 } }
          }
        }
      });
    }

    const sCounts = [
      violationsList.filter(function(v) { return v.status === 'CHO_GIAI_TRINH'; }).length,
      violationsList.filter(function(v) { return v.status === 'QUA_HAN_GIAI_TRINH'; }).length,
      violationsList.filter(function(v) { return v.status === 'DA_GIAI_TRINH'; }).length,
      violationsList.filter(function(v) { return v.status === 'CHO_QUYET_DINH'; }).length,
      violationsList.filter(function(v) { return v.status === 'DA_XU_LY' || v.status === 'MIEN_XU_LY'; }).length
    ];

    const sCanvas = document.getElementById('statusChartCanvas');
    if (sCanvas) {
      if (statusChartInstance) statusChartInstance.destroy();
      statusChartInstance = new window.Chart(sCanvas, {
        type: 'doughnut',
        data: {
          labels: ['Chờ giải trình (3 ngày LV)', 'Quá hạn giải trình', 'Đã giải trình • Chờ thẩm định', 'Chờ Admin quyết định', 'Đã xử lý / Khép hồ sơ'],
          datasets: [{
            data: sCounts,
            backgroundColor: ['#f59e0b', '#e11d48', '#0284c7', '#4f46e5', '#059669'],
            borderWidth: 1
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: { position: 'bottom', labels: { boxWidth: 12, font: { size: 11 } } }
          }
        }
      });
    }
  }

  // ==================== TAB 2: DANH SÁCH HỒ SƠ VI PHẠM ====================
  window.renderViolationsSection = function() {
    if (!state.currentUser) return;
    const isStudent = state.currentUser.role === 'STUDENT';

    document.getElementById('btnOpenCreateViolation').classList.toggle('hidden', isStudent);
    document.getElementById('btnExportCsv').classList.toggle('hidden', isStudent);
    document.getElementById('filterBuilding').classList.toggle('hidden', isStudent);

    document.getElementById('violationSectionTitle').textContent = isStudent
      ? 'Hồ sơ Vi phạm & Giải trình Trực tuyến của Sinh viên'
      : 'Danh sách Biên bản Vi phạm, Theo dõi Giải trình (03 ngày LV) & Quyết định Kỷ luật';

    const profileCard = document.getElementById('studentProfileCard');
    if (isStudent) {
      const stu = state.students.find(function(s) { return s.mssv === state.currentUser.username; });
      const currentDrl = computeStudentCurrentDrl(state.currentUser.username);
      const rank = classifyDrlRank(currentDrl);
      profileCard.classList.remove('hidden');
      profileCard.innerHTML =
        '<div class="flex flex-wrap items-center justify-between gap-4">' +
          '<div>' +
            '<div class="text-xs text-slate-500 font-medium">Thông tin sinh viên nội trú</div>' +
            '<div class="text-base font-bold text-slate-900 mt-0.5">' + escapeHtml(state.currentUser.fullName) + ' — MSSV: ' + escapeHtml(state.currentUser.username) + '</div>' +
            '<div class="text-xs text-slate-600 mt-0.5">' + escapeHtml(stu ? (stu.room + ' (' + stu.building + ') • ' + stu.faculty) : state.currentUser.departmentOrRoom) + ' • Email: ' + escapeHtml(state.currentUser.email) + '</div>' +
          '</div>' +
          '<div class="flex items-center gap-3">' +
            '<div class="text-right">' +
              '<div class="text-xs text-slate-500">Điểm rèn luyện nội trú (Phụ lục IV)</div>' +
              '<div class="text-xl font-bold text-slate-900">' + currentDrl + ' / 100 điểm</div>' +
            '</div>' +
            '<span class="text-xs px-3 py-1 rounded-full ' + rank.cls + '">' + escapeHtml(rank.label) + '</span>' +
          '</div>' +
        '</div>';
    } else {
      profileCard.classList.add('hidden');
    }

    const q = (document.getElementById('filterSearch').value || '').trim().toLowerCase();
    const grpFilter = document.getElementById('filterGroup').value;
    const stFilter = document.getElementById('filterStatus').value;
    const bldFilter = document.getElementById('filterBuilding').value;

    const filtered = getVisibleViolations().filter(function(v) {
      if (grpFilter !== 'ALL' && v.groupCode !== grpFilter) return false;
      if (stFilter !== 'ALL' && v.status !== stFilter) return false;
      if (!isStudent && bldFilter !== 'ALL' && v.building !== bldFilter) return false;
      if (q) {
        const hay = (v.id + ' ' + v.mssv + ' ' + v.studentName + ' ' + v.room + ' ' + v.ruleCode + ' ' + v.ruleTitle).toLowerCase();
        if (hay.indexOf(q) === -1) return false;
      }
      return true;
    });

    const container = document.getElementById('violationsListContainer');
    if (filtered.length === 0) {
      container.innerHTML =
        '<div class="bg-white rounded-2xl border border-slate-200 p-8 text-center text-sm text-slate-500">' +
          'Không có hồ sơ vi phạm nào khớp với bộ lọc hiện tại.' +
        '</div>';
      return;
    }

    container.innerHTML = filtered.map(function(v) {
      const st = STATUS_META[v.status] || STATUS_META.CHO_GIAI_TRINH;
      const grp = window.KTX_CONFIG.GROUPS_META[v.groupCode] || window.KTX_CONFIG.GROUPS_META.NHOM_1;
      const dl = getWorkingDeadlineStatus(v.deadlineAt, v.status);

      let actionButtons = '';
      if (isStudent && (v.status === 'CHO_GIAI_TRINH' || v.status === 'QUA_HAN_GIAI_TRINH')) {
        actionButtons +=
          '<button type="button" onclick="openDetailModal(\'' + escapeHtml(v.id) + '\')" class="px-3.5 py-1.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold shadow-xs transition">' +
            'Nộp bản giải trình ngay' +
          '</button>';
      } else {
        actionButtons +=
          '<button type="button" onclick="openDetailModal(\'' + escapeHtml(v.id) + '\')" class="px-3.5 py-1.5 rounded-xl bg-[#142d63] hover:bg-blue-800 text-white text-xs font-semibold transition">' +
            (state.currentUser.role === 'ADMIN' && v.status === 'CHO_QUYET_DINH'
              ? 'Phê duyệt Quyết định'
              : ((state.currentUser.role !== 'STUDENT' && (v.status === 'DA_GIAI_TRINH' || v.status === 'QUA_HAN_GIAI_TRINH'))
                ? 'Thẩm định & Đề xuất'
                : 'Xem hồ sơ & Xử lý')) +
          '</button>';
      }

      if (!isStudent && (v.status === 'CHO_GIAI_TRINH' || v.status === 'QUA_HAN_GIAI_TRINH')) {
        actionButtons +=
          '<button type="button" onclick="sendManualReminder(\'' + escapeHtml(v.id) + '\')" class="px-3 py-1.5 rounded-xl bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-200 text-xs font-semibold transition">' +
            'Gửi mail nhắc hạn' +
          '</button>';
      }

      actionButtons +=
        '<button type="button" onclick="openEmailForViolation(\'' + escapeHtml(v.id) + '\')" class="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-medium transition">' +
          'Xem Email' +
        '</button>' +
        '<button type="button" onclick="openPrintModal(\'' + escapeHtml(v.id) + '\', \'' + (v.status === 'DA_XU_LY' ? 'QUYET_DINH' : (v.explainedAt ? 'GIAI_TRINH' : 'BIEN_BAN')) + '\')" class="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-medium transition">' +
          'In biểu mẫu NĐ30' +
        '</button>';

      return (
        '<div class="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 shadow-sm hover:border-blue-300 transition space-y-3">' +
          '<div class="flex flex-wrap items-start justify-between gap-2">' +
            '<div class="space-y-1">' +
              '<div class="flex flex-wrap items-center gap-2">' +
                '<span class="text-sm font-bold text-slate-900">' + escapeHtml(v.id) + '</span>' +
                '<span class="text-[11px] px-2.5 py-0.5 rounded-full border font-semibold ' + st.badge + '">' + escapeHtml(st.label) + '</span>' +
                '<span class="text-[11px] px-2.5 py-0.5 rounded-full border font-semibold ' + grp.badgeClass + '">' + escapeHtml(grp.name) + '</span>' +
                '<span class="text-[11px] px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 font-semibold">Vi phạm lần ' + v.offenseCount + '</span>' +
              '</div>' +
              '<h3 class="text-sm sm:text-base font-bold text-slate-900">[' + escapeHtml(v.ruleCode) + '] ' + escapeHtml(v.ruleTitle) + '</h3>' +
            '</div>' +
            '<div class="text-xs px-2.5 py-1 rounded-lg border ' + dl.tone + '">' +
              escapeHtml(dl.text) +
            '</div>' +
          '</div>' +

          '<div class="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs bg-slate-50 p-3 rounded-xl border border-slate-100">' +
            '<div><span class="text-slate-500">Sinh viên:</span> <strong class="text-slate-900">' + escapeHtml(v.studentName) + '</strong> (' + escapeHtml(v.mssv) + ')</div>' +
            '<div><span class="text-slate-500">Phòng / Khu:</span> <strong class="text-slate-900">' + escapeHtml(v.room) + ' (' + escapeHtml(v.building) + ')</strong> • ' + escapeHtml(v.faculty) + '</div>' +
            '<div><span class="text-slate-500">Người lập biên bản:</span> <strong class="text-slate-800">' + escapeHtml(v.createdByName) + '</strong> (' + formatDateTimeVN(v.createdAt) + ')</div>' +
          '</div>' +

          '<p class="text-xs text-slate-700 leading-relaxed"><strong class="text-slate-900">Nội dung sự việc:</strong> ' + escapeHtml(v.description) + '</p>' +

          (v.explainedAt
            ? '<div class="p-3 rounded-xl bg-sky-50/80 border border-sky-200 text-xs text-slate-800">' +
                '<div class="font-semibold text-sky-900 mb-0.5">Giải trình của sinh viên (' + formatDateTimeVN(v.explainedAt) + (v.isLateExplanation ? ' — Nộp quá hạn' : ' — Đúng hạn 03 ngày LV') + '):</div>' +
                '<div>' + escapeHtml(v.explanationText) + '</div>' +
              '</div>'
            : '') +

          (v.decidedAt
            ? '<div class="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-950">' +
                '<div class="font-bold">Quyết định chính thức (' + escapeHtml(v.decidedBy) + ' • ' + formatDateTimeVN(v.decidedAt) + '): ' + escapeHtml(v.finalPenalty) + ' (Trừ ' + Number(v.finalDeductPoints || 0) + ' ĐRL nội trú)</div>' +
                '<div class="mt-0.5">' + escapeHtml(v.finalDecision) + '</div>' +
              '</div>'
            : '') +

          '<div class="pt-2 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2">' +
            '<div class="text-[11px] text-slate-500">Khung Phụ lục VIII: <strong class="text-slate-700">' + escapeHtml(v.suggestedPenalty) + '</strong> (Dự kiến -' + v.deductPoints + ' ĐRL)</div>' +
            '<div class="flex flex-wrap items-center gap-2">' + actionButtons + '</div>' +
          '</div>' +
        '</div>'
      );
    }).join('');

    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      window.lucide.createIcons();
    }
  };

  // ==================== LẬP BIÊN BẢN VI PHẠM MỚI & TỰ ĐỘNG GỬI EMAIL ====================
  window.openCreateViolationModal = function(prefillRuleCode) {
    if (!state.currentUser || state.currentUser.role === 'STUDENT') return;

    const stuSelect = document.getElementById('cvStudentSelect');
    stuSelect.innerHTML = state.students.map(function(s) {
      return '<option value="' + escapeHtml(s.mssv) + '">' + escapeHtml(s.mssv + ' — ' + s.fullName + ' (' + s.room + ')') + '</option>';
    }).join('');

    const ruleSelect = document.getElementById('cvRuleSelect');
    ruleSelect.innerHTML = OFFICIAL_CATALOG.map(function(r) {
      return '<option value="' + escapeHtml(r.code) + '">[' + escapeHtml(r.code) + '] ' + escapeHtml(r.title) + ' (-' + r.deductPoints + ' ĐRL)</option>';
    }).join('');

    if (prefillRuleCode) {
      ruleSelect.value = prefillRuleCode;
    }

    const now = new Date();
    const localIso = new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 16);
    document.getElementById('cvOccurredAt').value = localIso;
    document.getElementById('cvDescription').value = '';
    document.getElementById('cvEvidence').value = '';

    window.onCreateStudentChange();
    window.onCreateRuleChange();

    document.getElementById('createViolationModal').classList.remove('hidden');
    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      window.lucide.createIcons();
    }
  };

  window.onCreateStudentChange = function() {
    const mssv = document.getElementById('cvStudentSelect').value;
    const stu = state.students.find(function(s) { return s.mssv === mssv; });
    if (stu) {
      document.getElementById('cvStudentEmail').value = stu.email;
      document.getElementById('cvRoom').value = stu.room + ' — ' + stu.building;
      document.getElementById('cvLocation').value = stu.room + ' (' + stu.building + ')';
    }
    window.updateDeadlinePreview();
  };

  window.onCreateRuleChange = function() {
    window.updateDeadlinePreview();
  };

  window.updateDeadlinePreview = function() {
    const mssv = document.getElementById('cvStudentSelect').value;
    const ruleCode = document.getElementById('cvRuleSelect').value;
    const rule = getRuleByCode(ruleCode);
    const priorCount = countStudentPriorOffenses(mssv, null);
    const nextOffense = priorCount + 1;
    const suggested = getSuggestedFrameByOffense(rule, nextOffense);

    const now = new Date();
    const deadline = addWorkingDays(now, 3);
    const grp = window.KTX_CONFIG.GROUPS_META[rule.groupCode];
    const occVal = document.getElementById('cvOccurredAt').value;
    const lateCheck = occVal ? evaluateLateGateMinutes(occVal) : { isLate: false, minutesLate: 0 };
    const lateLabel = formatGateHourLabel(state.settings.lateCurfewTime);
    const openLabel = formatGateHourLabel(state.settings.gateOpenTime);
    const lateHtml = lateCheck.isLate
      ? '<div class="text-amber-900 bg-amber-100/80 border border-amber-300 rounded-lg px-2.5 py-1.5 font-semibold">• Khung giờ đi trễ / mở cổng đêm (sau ' + escapeHtml(lateLabel) + ' – trước ' + escapeHtml(openLabel) + '): Ghi nhận trễ ' + lateCheck.minutesLate + ' phút so với mốc ' + escapeHtml(lateLabel) + '.</div>'
      : '<div class="text-slate-600">• Giờ quy định cổng KTX: Mở cổng sáng <strong>' + escapeHtml(openLabel) + '</strong> — Bắt đầu tính đi trễ / mở cổng đêm từ <strong>' + escapeHtml(lateLabel) + '</strong>.</div>';

    document.getElementById('cvAutoRuleSummary').innerHTML =
      '<div class="flex flex-wrap items-center justify-between gap-2">' +
        '<span class="font-bold text-blue-950">' + escapeHtml(grp ? grp.name : rule.groupCode) + ' • ' + escapeHtml(rule.appendixRef) + '</span>' +
        '<span class="px-2 py-0.5 rounded-full bg-blue-200/70 text-blue-950 font-bold">Vi phạm lần thứ ' + nextOffense + ' trong kỳ</span>' +
      '</div>' +
      '<div class="text-slate-700">• <strong>Khung xử lý theo Phụ lục VIII:</strong> ' + escapeHtml(suggested) + '</div>' +
      '<div class="text-slate-700">• <strong>Điểm trừ rèn luyện nội trú:</strong> -' + rule.deductPoints + ' điểm (' + escapeHtml(rule.drlRef) + ')</div>' +
      lateHtml +
      '<div class="text-rose-700 font-semibold">• <strong>Hạn chót sinh viên giải trình (03 ngày làm việc, trừ T7/CN/Lễ):</strong> ' + escapeHtml(formatDateTimeVN(deadline.toISOString())) + '</div>';
  };

  async function handleCreateViolationSubmit(evt) {
    evt.preventDefault();
    if (!state.currentUser || state.currentUser.role === 'STUDENT') return;

    const mssv = document.getElementById('cvStudentSelect').value;
    const stu = state.students.find(function(s) { return s.mssv === mssv; });
    if (!stu) return;

    const rule = getRuleByCode(document.getElementById('cvRuleSelect').value);
    const offenseCount = countStudentPriorOffenses(mssv, null) + 1;
    const suggestedPenalty = getSuggestedFrameByOffense(rule, offenseCount);
    const now = new Date();
    const deadline = addWorkingDays(now, 3);
    const occurredVal = document.getElementById('cvOccurredAt').value;
    const occurredDate = occurredVal ? new Date(occurredVal) : now;

    const newId = 'VP-' + now.getFullYear() + '-' + String(105 + state.violations.length).padStart(4, '0');
    const studentEmail = document.getElementById('cvStudentEmail').value.trim();

    const record = {
      id: newId,
      mssv: stu.mssv,
      studentName: stu.fullName,
      studentEmail: studentEmail,
      room: stu.room,
      building: stu.building,
      faculty: stu.faculty,
      ruleCode: rule.code,
      groupCode: rule.groupCode,
      ruleTitle: rule.title,
      offenseCount: offenseCount,
      deductPoints: rule.deductPoints,
      suggestedPenalty: suggestedPenalty,
      occurredAt: occurredDate.toISOString(),
      createdAt: now.toISOString(),
      deadlineAt: deadline.toISOString(),
      location: document.getElementById('cvLocation').value.trim(),
      description: document.getElementById('cvDescription').value.trim(),
      evidenceNote: document.getElementById('cvEvidence').value.trim() || 'Biên bản ghi nhận trực tiếp của Tổ Quản lý sinh viên.',
      createdBy: state.currentUser.username,
      createdByName: state.currentUser.fullName,
      status: 'CHO_GIAI_TRINH',
      explanationText: '',
      explanationCommitment: '',
      explainedAt: '',
      isLateExplanation: false,
      specialistReview: '',
      specialistRecommendation: '',
      compensationNote: '',
      notifyFamily: false,
      reviewedBy: '',
      reviewedAt: '',
      finalDecision: '',
      finalPenalty: '',
      finalDeductPoints: 0,
      decidedBy: '',
      decidedAt: ''
    };

    const emailItem = {
      id: 'MAIL-' + now.getTime(),
      violationId: record.id,
      type: 'THONG_BAO_VI_PHAM',
      toEmail: record.studentEmail,
      recipientName: record.studentName,
      subject: '[KTX HCMUE] Thông báo biên bản vi phạm nội quy & Yêu cầu giải trình trong 03 ngày làm việc (' + record.id + ')',
      sentAt: now.toISOString(),
      status: 'Đã gửi tự động',
      bodyPreview: buildEmailHtmlTemplate('THONG_BAO_VI_PHAM', record)
    };

    state.violations.unshift(record);
    state.emailLogs.unshift(emailItem);
    state.selectedEmailId = emailItem.id;
    saveStateToStorage();

    window.closeModal('createViolationModal');
    renderAll();
    showToast('Đã lập biên bản ' + record.id + ' & gửi Email yêu cầu giải trình (hạn 03 ngày làm việc) tới ' + record.studentEmail, 'success');

    await syncWithGasBackend('createViolation', { data: record });
  }

  // ==================== MODAL CHI TIẾT & XỬ LÝ THEO 3 VAI TRÒ ====================
  window.openDetailModal = function(violationId) {
    const v = state.violations.find(function(item) { return item.id === violationId; });
    if (!v || !state.currentUser) return;

    const rule = getRuleByCode(v.ruleCode);
    const st = STATUS_META[v.status] || STATUS_META.CHO_GIAI_TRINH;
    const dl = getWorkingDeadlineStatus(v.deadlineAt, v.status);
    const role = state.currentUser.role;

    document.getElementById('detailModalTitle').textContent = 'Hồ sơ ' + v.id + ' — ' + v.studentName + ' (' + v.mssv + ')';
    document.getElementById('detailModalSubtitle').textContent = '[' + v.ruleCode + '] ' + v.ruleTitle + ' • ' + rule.appendixRef;

    // Thanh tiến trình 4 bước
    const stepLabels = [
      '1. Lập biên bản & Gửi mail (3 ngày LV)',
      '2. Sinh viên gửi giải trình',
      '3. Chuyên viên thẩm định & Đề xuất',
      '4. Admin phê duyệt Quyết định'
    ];
    const currentStep = st.step;
    const stepperHtml =
      '<div class="grid grid-cols-2 sm:grid-cols-4 gap-2">' +
        stepLabels.map(function(lbl, idx) {
          const stepNum = idx + 1;
          const done = stepNum < currentStep || v.status === 'DA_XU_LY' || v.status === 'MIEN_XU_LY';
          const active = stepNum === currentStep && v.status !== 'DA_XU_LY' && v.status !== 'MIEN_XU_LY';
          const cls = done
            ? 'bg-emerald-50 border-emerald-300 text-emerald-800 font-semibold'
            : (active ? 'bg-blue-50 border-blue-400 text-blue-900 font-bold' : 'bg-slate-50 border-slate-200 text-slate-400');
          return '<div class="p-2.5 rounded-xl border text-[11px] ' + cls + '">' + escapeHtml(lbl) + '</div>';
        }).join('') +
      '</div>';

    // Thông tin biên bản gốc
    const infoHtml =
      '<div class="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-2 text-xs">' +
        '<div class="flex flex-wrap items-center justify-between gap-2">' +
          '<span class="px-2.5 py-0.5 rounded-full border font-semibold ' + st.badge + '">' + escapeHtml(st.label) + '</span>' +
          '<span class="px-2.5 py-0.5 rounded-md border ' + dl.tone + '">' + escapeHtml(dl.text) + '</span>' +
        '</div>' +
        '<div class="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">' +
          '<div><span class="text-slate-500">Sinh viên:</span> <strong>' + escapeHtml(v.studentName) + '</strong> (' + escapeHtml(v.mssv) + ')</div>' +
          '<div><span class="text-slate-500">Phòng / Khoa:</span> <strong>' + escapeHtml(v.room) + ' (' + escapeHtml(v.building) + ')</strong> — ' + escapeHtml(v.faculty) + '</div>' +
          '<div><span class="text-slate-500">Thời gian xảy ra:</span> ' + formatDateTimeVN(v.occurredAt) + ' tại ' + escapeHtml(v.location) + '</div>' +
          '<div><span class="text-slate-500">Người lập biên bản:</span> ' + escapeHtml(v.createdByName) + ' (' + formatDateTimeVN(v.createdAt) + ')</div>' +
        '</div>' +
        '<div class="pt-1"><span class="text-slate-500">Mô tả hành vi:</span> <span class="text-slate-900">' + escapeHtml(v.description) + '</span></div>' +
        '<div><span class="text-slate-500">Minh chứng:</span> <span class="text-slate-800">' + escapeHtml(v.evidenceNote) + '</span></div>' +
        '<div><span class="text-slate-500">Khung xử lý Phụ lục VIII (Lần ' + v.offenseCount + '):</span> <strong class="text-rose-700">' + escapeHtml(v.suggestedPenalty) + '</strong> (Dự kiến -' + v.deductPoints + ' ĐRL nội trú)</div>' +
      '</div>';

    // Khối Giải trình của Sinh viên
    let explanationBlock = '';
    if (v.explainedAt) {
      explanationBlock =
        '<div class="rounded-xl border border-sky-200 bg-sky-50/70 p-4 space-y-1.5 text-xs">' +
          '<div class="flex items-center justify-between">' +
            '<span class="font-bold text-sky-950">Bản giải trình & Cam kết của sinh viên</span>' +
            '<span class="text-[11px] font-semibold ' + (v.isLateExplanation ? 'text-rose-700' : 'text-emerald-700') + '">' +
              formatDateTimeVN(v.explainedAt) + (v.isLateExplanation ? ' (Nộp sau hạn 3 ngày LV)' : ' (Đúng hạn 3 ngày LV)') +
            '</span>' +
          '</div>' +
          '<div><strong>Nội dung tường trình:</strong> ' + escapeHtml(v.explanationText) + '</div>' +
          '<div><strong>Cam kết khắc phục:</strong> ' + escapeHtml(v.explanationCommitment) + '</div>' +
        '</div>';
    } else if (role === 'STUDENT' && v.mssv === state.currentUser.username && (v.status === 'CHO_GIAI_TRINH' || v.status === 'QUA_HAN_GIAI_TRINH')) {
      explanationBlock =
        '<div class="rounded-xl border-2 border-blue-600 bg-blue-50/40 p-4 space-y-3">' +
          '<div class="font-bold text-blue-950 text-sm">Gửi Bản Giải trình & Cam kết (Yêu cầu trong vòng 03 ngày làm việc)</div>' +
          '<div>' +
            '<label for="stuExpText" class="block text-xs font-semibold text-slate-700 mb-1">1. Trình bày trung thực nguyên nhân, diễn biến sự việc *</label>' +
            '<textarea id="stuExpText" rows="3" placeholder="Trình bày rõ lý do, hoàn cảnh cụ thể và biện pháp bạn đã khắc phục ngay sau sự việc..." class="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"></textarea>' +
          '</div>' +
          '<div>' +
            '<label for="stuExpCommit" class="block text-xs font-semibold text-slate-700 mb-1">2. Cam kết chấp hành Quy định Sinh viên nội trú (QĐ 434/QĐ-ĐHSP) *</label>' +
            '<input id="stuExpCommit" type="text" value="Em cam kết chấp hành nghiêm Nội quy Ký túc xá theo Quyết định 434/QĐ-ĐHSP và không tái phạm." class="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-blue-600">' +
          '</div>' +
          '<div class="flex justify-end">' +
            '<button type="button" onclick="submitStudentExplanation(\'' + escapeHtml(v.id) + '\')" class="px-4 py-2 rounded-xl bg-blue-700 hover:bg-blue-800 text-white font-bold text-xs sm:text-sm shadow-sm">' +
              'Gửi Bản giải trình lên Ban Quản lý KTX' +
            '</button>' +
          '</div>' +
        '</div>';
    } else {
      explanationBlock =
        '<div class="rounded-xl border border-amber-200 bg-amber-50 p-3.5 text-xs text-amber-900">' +
          'Sinh viên hiện <strong>chưa nộp bản giải trình</strong> trên hệ thống (Hạn 03 ngày làm việc: ' + formatDateTimeVN(v.deadlineAt) + ').' +
        '</div>';
    }

    // Khối Thẩm định của Chuyên viên Tổ QLSV
    let staffReviewBlock = '';
    if (v.reviewedAt) {
      staffReviewBlock =
        '<div class="rounded-xl border border-indigo-200 bg-indigo-50/70 p-4 space-y-1.5 text-xs">' +
          '<div class="flex items-center justify-between">' +
            '<span class="font-bold text-indigo-950">Ý kiến thẩm định & Đề xuất của Chuyên viên Tổ QLSV</span>' +
            '<span class="text-[11px] text-indigo-800">' + escapeHtml(v.reviewedBy) + ' • ' + formatDateTimeVN(v.reviewedAt) + '</span>' +
          '</div>' +
          '<div><strong>Nhận xét xác minh:</strong> ' + escapeHtml(v.specialistReview) + '</div>' +
          '<div><strong>Đề xuất hình thức xử lý:</strong> <span class="font-bold text-indigo-900">' + escapeHtml(v.specialistRecommendation) + '</span></div>' +
          (v.compensationNote ? '<div><strong>Đề xuất bồi thường / khắc phục:</strong> ' + escapeHtml(v.compensationNote) + '</div>' : '') +
        '</div>';
    }

    if ((role === 'STAFF' || role === 'ADMIN') && v.status !== 'DA_XU_LY' && v.status !== 'MIEN_XU_LY' && !v.reviewedAt) {
      const penaltyOptions = window.KTX_CONFIG.PENALTY_LEVELS.map(function(p) {
        const sel = p === v.suggestedPenalty ? ' selected' : '';
        return '<option value="' + escapeHtml(p) + '"' + sel + '>' + escapeHtml(p) + '</option>';
      }).join('');

      staffReviewBlock +=
        '<div class="rounded-xl border border-indigo-300 bg-white p-4 space-y-3">' +
          '<div class="font-bold text-indigo-950 text-sm">Bước Thẩm định của Chuyên viên Tổ Quản lý Sinh viên</div>' +
          '<div>' +
            '<label for="staffReviewText" class="block text-xs font-semibold text-slate-700 mb-1">Kết quả xác minh thực tế & đánh giá thái độ khắc phục của sinh viên *</label>' +
            '<textarea id="staffReviewText" rows="2" placeholder="Nhận xét tính trung thực của bản giải trình (hoặc ghi nhận sinh viên quá hạn 03 ngày không giải trình)..." class="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs sm:text-sm"></textarea>' +
          '</div>' +
          '<div class="grid grid-cols-1 sm:grid-cols-2 gap-3">' +
            '<div>' +
              '<label for="staffRecSelect" class="block text-xs font-semibold text-slate-700 mb-1">Đề xuất hình thức xử lý trình Admin (Điều 13 & PL VIII)</label>' +
              '<select id="staffRecSelect" class="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white text-xs sm:text-sm">' + penaltyOptions + '</select>' +
            '</div>' +
            '<div>' +
              '<label for="staffCompInput" class="block text-xs font-semibold text-slate-700 mb-1">Yêu cầu khắc phục / bồi thường tài sản (nếu có)</label>' +
              '<input id="staffCompInput" type="text" placeholder="VD: Bồi thường theo giá trị thực tế (Điều 7.3)" class="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs sm:text-sm">' +
            '</div>' +
          '</div>' +
          '<label class="inline-flex items-center gap-2 text-xs text-slate-700">' +
            '<input id="staffNotifyFamilyChk" type="checkbox" ' + (v.offenseCount >= 2 || v.groupCode === 'NHOM_4' ? 'checked' : '') + ' class="rounded border-slate-300">' +
            '<span>Đề xuất gửi thông báo về Gia đình & Khoa quản lý sinh viên (áp dụng theo Phụ lục VIII)</span>' +
          '</label>' +
          '<div class="flex justify-end">' +
            '<button type="button" onclick="submitStaffReview(\'' + escapeHtml(v.id) + '\')" class="px-4 py-2 rounded-xl bg-indigo-700 hover:bg-indigo-800 text-white font-semibold text-xs sm:text-sm">' +
              'Lưu thẩm định & Trình Admin phê duyệt' +
            '</button>' +
          '</div>' +
        '</div>';
    }

    // Khối Quyết định cuối cùng của Admin (Giám đốc / Ban Quản lý KTX)
    let adminDecisionBlock = '';
    if (v.decidedAt) {
      adminDecisionBlock =
        '<div class="rounded-xl border border-emerald-300 bg-emerald-50 p-4 space-y-1.5 text-xs text-emerald-950">' +
          '<div class="flex items-center justify-between">' +
            '<span class="font-bold text-sm">Quyết định Xử lý Chính thức của Ban Quản lý Ký túc xá</span>' +
            '<span class="text-[11px]">' + escapeHtml(v.decidedBy) + ' • ' + formatDateTimeVN(v.decidedAt) + '</span>' +
          '</div>' +
          '<div><strong>Hình thức xử lý:</strong> <span class="font-bold text-rose-700">' + escapeHtml(v.finalPenalty) + '</span></div>' +
          '<div><strong>Điểm trừ rèn luyện nội trú (Phụ lục IV):</strong> -' + Number(v.finalDeductPoints || 0) + ' điểm</div>' +
          (v.compensationNote ? '<div><strong>Bồi thường / Khắc phục:</strong> ' + escapeHtml(v.compensationNote) + '</div>' : '') +
          (v.notifyFamily ? '<div><strong>Thông báo phối hợp:</strong> Đã ghi nhận thông báo Gia đình & Khoa quản lý.</div>' : '') +
          '<div><strong>Kết luận:</strong> ' + escapeHtml(v.finalDecision) + '</div>' +
        '</div>';
    } else if (role === 'ADMIN') {
      const defaultPen = v.specialistRecommendation || v.suggestedPenalty;
      const adminPenaltyOptions = window.KTX_CONFIG.PENALTY_LEVELS.map(function(p) {
        const sel = p === defaultPen ? ' selected' : '';
        return '<option value="' + escapeHtml(p) + '"' + sel + '>' + escapeHtml(p) + '</option>';
      }).join('');

      adminDecisionBlock =
        '<div class="rounded-xl border-2 border-emerald-600 bg-emerald-50/40 p-4 space-y-3">' +
          '<div class="font-bold text-emerald-950 text-sm">Phê duyệt Quyết định Xử lý Kỷ luật (Thẩm quyền Admin / Giám đốc KTX)</div>' +
          '<div class="grid grid-cols-1 sm:grid-cols-3 gap-3">' +
            '<div class="sm:col-span-2">' +
              '<label for="adminPenaltySelect" class="block text-xs font-semibold text-slate-700 mb-1">Hình thức xử lý chính thức (Điều 13 & Phụ lục VIII) *</label>' +
              '<select id="adminPenaltySelect" onchange="onAdminPenaltyChange(' + v.deductPoints + ')" class="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white text-xs sm:text-sm">' + adminPenaltyOptions + '</select>' +
            '</div>' +
            '<div>' +
              '<label for="adminDeductInput" class="block text-xs font-semibold text-slate-700 mb-1">Điểm trừ ĐRL nội trú (PL IV)</label>' +
              '<input id="adminDeductInput" type="number" min="0" max="20" value="' + v.deductPoints + '" class="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white text-xs sm:text-sm">' +
            '</div>' +
          '</div>' +
          '<div>' +
            '<label for="adminDecisionNote" class="block text-xs font-semibold text-slate-700 mb-1">Nội dung kết luận & căn cứ xử lý (gửi Email tự động cho sinh viên) *</label>' +
            '<textarea id="adminDecisionNote" rows="2" class="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white text-xs sm:text-sm">Căn cứ Điều 13 và Phụ lục VIII Quyết định số 434/QĐ-ĐHSP ngày 02/02/2026, Ban Quản lý Ký túc xá quyết định áp dụng hình thức xử lý tương ứng và yêu cầu sinh viên nghiêm túc khắc phục.</textarea>' +
          '</div>' +
          '<label class="inline-flex items-center gap-2 text-xs text-slate-700">' +
            '<input id="adminNotifyFamilyChk" type="checkbox" ' + (v.notifyFamily || v.offenseCount >= 2 ? 'checked' : '') + ' class="rounded border-slate-300">' +
            '<span>Ghi nhận gửi thông báo về Gia đình và Khoa quản lý sinh viên</span>' +
          '</label>' +
          '<div class="flex justify-end">' +
            '<button type="button" onclick="submitAdminDecision(\'' + escapeHtml(v.id) + '\')" class="px-4 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs sm:text-sm shadow-sm">' +
              'Ban hành Quyết định & Gửi Email kết quả' +
            '</button>' +
          '</div>' +
        '</div>';
    }

    const footerActions =
      '<div class="pt-3 border-t border-slate-200 flex flex-wrap items-center justify-between gap-2">' +
        '<div class="flex flex-wrap items-center gap-2">' +
          '<button type="button" onclick="openPrintModal(\'' + escapeHtml(v.id) + '\', \'BIEN_BAN\')" class="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold">In Biên bản (NĐ30)</button>' +
          '<button type="button" onclick="openPrintModal(\'' + escapeHtml(v.id) + '\', \'GIAI_TRINH\')" class="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold">In Bản giải trình</button>' +
          '<button type="button" onclick="openPrintModal(\'' + escapeHtml(v.id) + '\', \'QUYET_DINH\')" class="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold">In Quyết định xử lý</button>' +
        '</div>' +
        '<button type="button" onclick="closeModal(\'detailModal\')" class="px-4 py-1.5 rounded-xl bg-slate-200 hover:bg-slate-300 text-slate-800 text-xs font-semibold">Đóng</button>' +
      '</div>';

    document.getElementById('detailModalBody').innerHTML =
      stepperHtml + infoHtml + explanationBlock + staffReviewBlock + adminDecisionBlock + footerActions;
    document.getElementById('detailModal').classList.remove('hidden');
  };

  window.onAdminPenaltyChange = function(defaultPoints) {
    const sel = document.getElementById('adminPenaltySelect');
    const inp = document.getElementById('adminDeductInput');
    if (!sel || !inp) return;
    if (sel.value.indexOf('Chấp nhận giải trình') === 0) {
      inp.value = '0';
    } else if (Number(inp.value) === 0) {
      inp.value = String(defaultPoints || 3);
    }
  };

  window.submitStudentExplanation = async function(violationId) {
    const v = state.violations.find(function(item) { return item.id === violationId; });
    if (!v) return;
    const text = (document.getElementById('stuExpText').value || '').trim();
    const commit = (document.getElementById('stuExpCommit').value || '').trim();
    if (!text) {
      showToast('Vui lòng nhập đầy đủ nội dung giải trình sự việc.', 'warning');
      return;
    }

    const now = new Date();
    v.explanationText = text;
    v.explanationCommitment = commit || 'Em cam kết chấp hành nghiêm Nội quy Ký túc xá và không tái phạm.';
    v.explainedAt = now.toISOString();
    v.isLateExplanation = now.getTime() > new Date(v.deadlineAt).getTime();
    v.status = 'DA_GIAI_TRINH';

    saveStateToStorage();
    window.closeModal('detailModal');
    renderAll();
    showToast('Đã nộp bản giải trình thành công! Hồ sơ đã chuyển sang Chuyên viên Tổ QLSV thẩm định.', 'success');

    await syncWithGasBackend('submitExplanation', {
      data: {
        violationId: v.id,
        explanationText: v.explanationText,
        explanationCommitment: v.explanationCommitment
      }
    });
  };

  window.submitStaffReview = async function(violationId) {
    const v = state.violations.find(function(item) { return item.id === violationId; });
    if (!v || !state.currentUser) return;
    const revText = (document.getElementById('staffReviewText').value || '').trim();
    const recPen = document.getElementById('staffRecSelect').value;
    const comp = (document.getElementById('staffCompInput').value || '').trim();
    const notifyFam = document.getElementById('staffNotifyFamilyChk').checked;

    if (!revText) {
      showToast('Vui lòng nhập kết quả xác minh và nhận xét thẩm định của Chuyên viên.', 'warning');
      return;
    }

    v.specialistReview = revText;
    v.specialistRecommendation = recPen;
    v.compensationNote = comp;
    v.notifyFamily = notifyFam;
    v.reviewedBy = state.currentUser.fullName;
    v.reviewedAt = new Date().toISOString();
    v.status = 'CHO_QUYET_DINH';

    saveStateToStorage();
    window.closeModal('detailModal');
    renderAll();
    showToast('Đã lưu ý kiến thẩm định hồ sơ ' + v.id + ' và trình Admin phê duyệt.', 'success');

    await syncWithGasBackend('reviewViolation', {
      data: {
        violationId: v.id,
        specialistReview: v.specialistReview,
        specialistRecommendation: v.specialistRecommendation,
        compensationNote: v.compensationNote,
        notifyFamily: v.notifyFamily
      }
    });
  };

  window.submitAdminDecision = async function(violationId) {
    const v = state.violations.find(function(item) { return item.id === violationId; });
    if (!v || !state.currentUser || state.currentUser.role !== 'ADMIN') return;

    const pen = document.getElementById('adminPenaltySelect').value;
    const deduct = Math.max(0, Number(document.getElementById('adminDeductInput').value || 0));
    const note = (document.getElementById('adminDecisionNote').value || '').trim();
    const notifyFam = document.getElementById('adminNotifyFamilyChk').checked;

    if (!note) {
      showToast('Vui lòng nhập nội dung kết luận xử lý.', 'warning');
      return;
    }

    const now = new Date();
    v.finalPenalty = pen;
    v.finalDeductPoints = pen.indexOf('Chấp nhận giải trình') === 0 ? 0 : deduct;
    v.finalDecision = note;
    v.notifyFamily = notifyFam;
    v.decidedBy = state.currentUser.fullName;
    v.decidedAt = now.toISOString();
    v.status = pen.indexOf('Chấp nhận giải trình') === 0 ? 'MIEN_XU_LY' : 'DA_XU_LY';

    const decisionMail = {
      id: 'MAIL-' + now.getTime(),
      violationId: v.id,
      type: 'QUYET_DINH_XU_LY',
      toEmail: v.studentEmail,
      recipientName: v.studentName,
      subject: '[KTX HCMUE] Thông báo kết quả xử lý vi phạm nội quy nội trú (' + v.id + ')',
      sentAt: now.toISOString(),
      status: 'Đã gửi quyết định',
      bodyPreview: buildEmailHtmlTemplate('QUYET_DINH_XU_LY', v)
    };
    state.emailLogs.unshift(decisionMail);
    state.selectedEmailId = decisionMail.id;

    saveStateToStorage();
    window.closeModal('detailModal');
    renderAll();
    showToast('Đã ban hành Quyết định xử lý hồ sơ ' + v.id + ' và gửi Email kết quả cho sinh viên.', 'success');

    await syncWithGasBackend('finalizeDecision', {
      data: {
        violationId: v.id,
        finalPenalty: v.finalPenalty,
        finalDeductPoints: v.finalDeductPoints,
        finalDecision: v.finalDecision,
        notifyFamily: v.notifyFamily
      }
    });
  };

  // ==================== GỬI MAIL NHẮC HẠN & QUÉT QUÁ HẠN 03 NGÀY LÀM VIỆC ====================
  window.sendManualReminder = async function(violationId) {
    const v = state.violations.find(function(item) { return item.id === violationId; });
    if (!v) return;
    const now = new Date();
    const isOverdue = now.getTime() > new Date(v.deadlineAt).getTime();
    if (isOverdue && v.status === 'CHO_GIAI_TRINH') {
      v.status = 'QUA_HAN_GIAI_TRINH';
    }
    const mailType = isOverdue ? 'QUA_HAN' : 'NHAC_HAN';
    const mailItem = {
      id: 'MAIL-' + now.getTime(),
      violationId: v.id,
      type: mailType,
      toEmail: v.studentEmail,
      recipientName: v.studentName,
      subject: isOverdue
        ? '[KHẨN - KTX HCMUE] Quá hạn 03 ngày làm việc giải trình vi phạm nội quy (' + v.id + ')'
        : '[NHẮC HẠN - KTX HCMUE] Sắp hết hạn 03 ngày làm việc giải trình vi phạm (' + v.id + ')',
      sentAt: now.toISOString(),
      status: isOverdue ? 'Đã gửi nhắc quá hạn' : 'Đã gửi nhắc hạn',
      bodyPreview: buildEmailHtmlTemplate(mailType, v)
    };
    state.emailLogs.unshift(mailItem);
    state.selectedEmailId = mailItem.id;
    saveStateToStorage();
    renderAll();
    showToast('Đã gửi Email nhắc giải trình tới ' + v.studentEmail, 'success');

    await syncWithGasBackend('sendReminderEmail', { violationId: v.id });
  };

  window.runOverdueScan = function() {
    const now = new Date();
    let count = 0;
    state.violations.forEach(function(v) {
      if (v.status === 'CHO_GIAI_TRINH' || v.status === 'QUA_HAN_GIAI_TRINH') {
        const isOver = now.getTime() > new Date(v.deadlineAt).getTime();
        if (isOver && v.status === 'CHO_GIAI_TRINH') {
          v.status = 'QUA_HAN_GIAI_TRINH';
        }
        const mType = isOver ? 'QUA_HAN' : 'NHAC_HAN';
        state.emailLogs.unshift({
          id: 'MAIL-' + (now.getTime() + count),
          violationId: v.id,
          type: mType,
          toEmail: v.studentEmail,
          recipientName: v.studentName,
          subject: isOver
            ? '[KHẨN - KTX HCMUE] Quá hạn 03 ngày làm việc giải trình vi phạm (' + v.id + ')'
            : '[NHẮC HẠN - KTX HCMUE] Nhắc nộp giải trình trong 03 ngày làm việc (' + v.id + ')',
          sentAt: now.toISOString(),
          status: 'Quét tự động',
          bodyPreview: buildEmailHtmlTemplate(mType, v)
        });
        count++;
      }
    });
    saveStateToStorage();
    renderAll();
    showToast(count > 0
      ? 'Đã quét hạn 03 ngày làm việc và phát hành ' + count + ' Email nhắc nhở sinh viên.'
      : 'Hiện không có hồ sơ nào đang tồn đọng chờ giải trình.', 'info');
  };

  // ==================== TAB 3: HỘP THƯ EMAIL TỰ ĐỘNG ====================
  function renderEmailsSection() {
    const emails = getVisibleEmails();
    const isStudent = state.currentUser && state.currentUser.role === 'STUDENT';
    document.getElementById('emailRoleScopeBadge').textContent = isStudent
      ? 'Hộp thư cá nhân: ' + state.currentUser.email
      : 'Toàn bộ hệ thống: ' + emails.length + ' thư đã gửi';

    const listEl = document.getElementById('emailLogList');
    const previewEl = document.getElementById('emailPreviewPane');

    if (emails.length === 0) {
      listEl.innerHTML = '<div class="p-6 text-center text-xs text-slate-500">Chưa có Email nào trong hộp thư.</div>';
      previewEl.innerHTML = '<div class="p-8 text-center text-xs text-slate-400">Chọn một Email để xem nội dung chi tiết.</div>';
      return;
    }

    let currentMail = emails.find(function(m) { return m.id === state.selectedEmailId; });
    if (!currentMail) {
      currentMail = emails[0];
      state.selectedEmailId = currentMail.id;
    }

    listEl.innerHTML = emails.map(function(m) {
      const active = m.id === currentMail.id;
      const typeBadge = m.type === 'QUYET_DINH_XU_LY'
        ? 'bg-emerald-100 text-emerald-800'
        : (m.type === 'QUA_HAN' ? 'bg-rose-100 text-rose-800' : 'bg-blue-100 text-blue-800');
      return (
        '<button type="button" onclick="selectEmailPreview(\'' + escapeHtml(m.id) + '\')" class="w-full text-left p-3 rounded-xl border transition block ' +
          (active ? 'bg-blue-50 border-blue-500 shadow-xs' : 'bg-white border-slate-200 hover:bg-slate-50') + '">' +
          '<div class="flex items-center justify-between gap-2 mb-1">' +
            '<span class="text-[11px] font-bold px-2 py-0.5 rounded-full ' + typeBadge + '">' + escapeHtml(m.violationId) + '</span>' +
            '<span class="text-[11px] text-slate-500">' + formatDateTimeVN(m.sentAt) + '</span>' +
          '</div>' +
          '<div class="text-xs font-bold text-slate-900 line-clamp-2">' + escapeHtml(m.subject) + '</div>' +
          '<div class="text-[11px] text-slate-500 mt-1 truncate">Tới: ' + escapeHtml(m.recipientName) + ' &lt;' + escapeHtml(m.toEmail) + '&gt;</div>' +
        '</button>'
      );
    }).join('');

    previewEl.innerHTML =
      '<div class="space-y-3">' +
        '<div class="bg-white rounded-xl p-3.5 border border-slate-200 space-y-1 text-xs">' +
          '<div class="font-bold text-sm text-slate-900">' + escapeHtml(currentMail.subject) + '</div>' +
          '<div class="text-slate-600">Người gửi: <strong>Ban Quản lý Ký túc xá Trường ĐHSP TP.HCM</strong> &lt;noreply.ktx@hcmue.edu.vn&gt;</div>' +
          '<div class="text-slate-600">Người nhận: <strong>' + escapeHtml(currentMail.recipientName) + '</strong> &lt;' + escapeHtml(currentMail.toEmail) + '&gt;</div>' +
          '<div class="flex items-center justify-between pt-1 text-[11px] text-slate-500">' +
            '<span>Thời gian gửi: ' + formatDateTimeVN(currentMail.sentAt) + '</span>' +
            '<button type="button" onclick="openDetailModal(\'' + escapeHtml(currentMail.violationId) + '\')" class="text-blue-700 font-semibold hover:underline">Mở hồ sơ ' + escapeHtml(currentMail.violationId) + ' →</button>' +
          '</div>' +
        '</div>' +
        '<div class="bg-white rounded-xl p-3 border border-slate-200 overflow-x-auto">' +
          currentMail.bodyPreview +
        '</div>' +
      '</div>';
  }

  window.selectEmailPreview = function(emailId) {
    state.selectedEmailId = emailId;
    renderEmailsSection();
  };

  window.openEmailForViolation = function(violationId) {
    const found = getVisibleEmails().find(function(m) { return m.violationId === violationId; });
    if (found) {
      state.selectedEmailId = found.id;
    }
    state.activeTab = 'emails';
    renderAll();
  };

  // ==================== TAB 4: TRA CỨU QUY ĐỊNH 434/QĐ-ĐHSP ====================
  window.renderRegulationsSection = function() {
    const q = (document.getElementById('regSearchInput').value || '').trim().toLowerCase();
    const canCreate = state.currentUser && state.currentUser.role !== 'STUDENT';
    const groupsOrder = ['NHOM_1', 'NHOM_2', 'NHOM_3', 'NHOM_4', 'NHOM_5'];

    const html = groupsOrder.map(function(gCode) {
      const gMeta = window.KTX_CONFIG.GROUPS_META[gCode];
      const rules = OFFICIAL_CATALOG.filter(function(r) {
        if (r.groupCode !== gCode) return false;
        if (!q) return true;
        return (r.code + ' ' + r.title + ' ' + r.appendixRef + ' ' + r.frameL1 + ' ' + r.frameL2).toLowerCase().indexOf(q) !== -1;
      });
      if (rules.length === 0) return '';

      return (
        '<div class="rounded-2xl border border-slate-200 overflow-hidden">' +
          '<div class="px-4 py-3 bg-slate-50 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2">' +
            '<div>' +
              '<span class="text-xs font-bold px-2.5 py-0.5 rounded-full border ' + gMeta.badgeClass + '">' + escapeHtml(gMeta.name) + '</span>' +
              '<span class="text-xs text-slate-500 ml-2">(' + escapeHtml(gMeta.subtitle) + ')</span>' +
            '</div>' +
            '<span class="text-[11px] text-slate-500 font-medium">' + rules.length + ' hành vi</span>' +
          '</div>' +
          '<div class="overflow-x-auto">' +
            '<table class="w-full text-xs text-left">' +
              '<thead class="bg-white text-slate-600 border-b border-slate-100">' +
                '<tr>' +
                  '<th class="px-3 py-2 w-16">Mã</th>' +
                  '<th class="px-3 py-2">Hành vi vi phạm (Phụ lục VIII)</th>' +
                  '<th class="px-3 py-2 w-24 text-center">Trừ ĐRL</th>' +
                  '<th class="px-3 py-2">Khung xử lý Lần 1 → Lần 2 → Lần 3</th>' +
                  (canCreate ? '<th class="px-3 py-2 w-28 text-right">Thao tác</th>' : '') +
                '</tr>' +
              '</thead>' +
              '<tbody class="divide-y divide-slate-100 bg-white">' +
                rules.map(function(r) {
                  return (
                    '<tr class="hover:bg-slate-50">' +
                      '<td class="px-3 py-2.5 font-bold text-slate-900">' + escapeHtml(r.code) + '</td>' +
                      '<td class="px-3 py-2.5">' +
                        '<div class="font-medium text-slate-900">' + escapeHtml(r.title) + '</div>' +
                        '<div class="text-[11px] text-slate-500">' + escapeHtml(r.appendixRef) + '</div>' +
                      '</td>' +
                      '<td class="px-3 py-2.5 text-center font-bold text-rose-700">-' + r.deductPoints + ' điểm</td>' +
                      '<td class="px-3 py-2.5 text-[11px] text-slate-600 space-y-0.5">' +
                        (r.groupCode === 'NHOM_5'
                          ? '<div class="text-rose-800 font-bold">Xử lý ngay (không xét số lần): ' + escapeHtml(r.frameL1) + '</div>'
                          : '<div><strong>Lần 1:</strong> ' + escapeHtml(r.frameL1) + '</div>' +
                            '<div><strong>Lần 2:</strong> ' + escapeHtml(r.frameL2) + '</div>' +
                            '<div><strong>Lần 3:</strong> ' + escapeHtml(r.frameL3) + '</div>') +
                      '</td>' +
                      (canCreate
                        ? '<td class="px-3 py-2.5 text-right">' +
                            '<button type="button" onclick="openCreateViolationModal(\'' + escapeHtml(r.code) + '\')" class="px-2.5 py-1 rounded-lg bg-blue-50 hover:bg-blue-100 text-blue-700 font-semibold">Lập biên bản</button>' +
                          '</td>'
                        : '') +
                    '</tr>'
                  );
                }).join('') +
              '</tbody>' +
            '</table>' +
          '</div>' +
        '</div>'
      );
    }).join('');

    document.getElementById('regulationsCatalogContainer').innerHTML = html || '<div class="p-6 text-center text-xs text-slate-500">Không tìm thấy điều khoản phù hợp.</div>';

    document.getElementById('drlDeductionTableBody').innerHTML = DRL_DEDUCTION_TABLE.map(function(row) {
      return (
        '<tr>' +
          '<td class="px-3 py-2 font-semibold text-slate-700">' + row.stt + '</td>' +
          '<td class="px-3 py-2 text-slate-800">' + escapeHtml(row.content) + '</td>' +
          '<td class="px-3 py-2 text-right font-bold text-rose-700">-' + escapeHtml(row.points) + '</td>' +
        '</tr>'
      );
    }).join('');
  };

  // ==================== TAB 5: QUẢN TRỊ PHÂN QUYỀN & CẤU HÌNH (ADMIN) ====================
  function computeStudentCurrentDrl(mssv) {
    const stu = state.students.find(function(s) { return s.mssv === mssv; });
    const base = stu ? Number(stu.baseDrl || 85) : 85;
    const totalDeducted = state.violations
      .filter(function(v) { return v.mssv === mssv && v.status === 'DA_XU_LY'; })
      .reduce(function(acc, v) { return acc + Number(v.finalDeductPoints || 0); }, 0);
    return Math.max(0, base - totalDeducted);
  }

  function renderAdminSection() {
    if (!state.currentUser || state.currentUser.role !== 'ADMIN') return;

    document.getElementById('gasUrlInput').value = state.settings.gasUrl || '';
    document.getElementById('lateTimeInput').value = state.settings.lateCurfewTime || '22:30';
    document.getElementById('openTimeInput').value = state.settings.gateOpenTime || '05:30';
    document.getElementById('holidaysInput').value = (state.settings.holidays || []).join(', ');

    document.getElementById('adminUsersTableBody').innerHTML = state.users.map(function(u) {
      const roleCls = u.role === 'ADMIN'
        ? 'bg-purple-100 text-purple-800'
        : (u.role === 'STAFF' ? 'bg-blue-100 text-blue-800' : 'bg-slate-100 text-slate-700');
      const isSelf = u.username === state.currentUser.username;
      return (
        '<tr class="hover:bg-slate-50">' +
          '<td class="px-3 py-2.5 font-semibold text-slate-900">' + escapeHtml(u.username) + '</td>' +
          '<td class="px-3 py-2.5 text-slate-800">' + escapeHtml(u.fullName) + '<div class="text-[11px] text-slate-500">' + escapeHtml(u.email) + '</div></td>' +
          '<td class="px-3 py-2.5"><span class="px-2 py-0.5 rounded-full text-[11px] font-semibold ' + roleCls + '">' + escapeHtml(getRoleLabel(u.role)) + '</span></td>' +
          '<td class="px-3 py-2.5 text-slate-600">' + escapeHtml(u.departmentOrRoom) + '</td>' +
          '<td class="px-3 py-2.5 text-right space-x-1">' +
            '<button type="button" onclick="quickSwitchRole(\'' + escapeHtml(u.username) + '\')" class="px-2 py-1 rounded-md bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium">Đóng vai</button>' +
            (!isSelf
              ? '<button type="button" onclick="removeUserAccount(\'' + escapeHtml(u.username) + '\')" class="px-2 py-1 rounded-md bg-rose-50 hover:bg-rose-100 text-rose-700 font-medium">Xóa</button>'
              : '') +
          '</td>' +
        '</tr>'
      );
    }).join('');

    document.getElementById('adminStudentsTableBody').innerHTML = state.students.map(function(s) {
      const count = countStudentPriorOffenses(s.mssv, null);
      const curDrl = computeStudentCurrentDrl(s.mssv);
      const rank = classifyDrlRank(curDrl);
      return (
        '<tr class="hover:bg-slate-50">' +
          '<td class="px-3 py-2.5 font-bold text-slate-900">' + escapeHtml(s.mssv) + '</td>' +
          '<td class="px-3 py-2.5 font-medium text-slate-900">' + escapeHtml(s.fullName) + '</td>' +
          '<td class="px-3 py-2.5 text-slate-700">' + escapeHtml(s.room + ' • ' + s.building) + '</td>' +
          '<td class="px-3 py-2.5 text-slate-600">' + escapeHtml(s.faculty) + '</td>' +
          '<td class="px-3 py-2.5 text-slate-600">' + escapeHtml(s.email) + '</td>' +
          '<td class="px-3 py-2.5 text-center font-bold ' + (count > 0 ? 'text-rose-700' : 'text-slate-500') + '">' + count + '</td>' +
          '<td class="px-3 py-2.5 text-right font-bold text-slate-900">' + curDrl + '</td>' +
          '<td class="px-3 py-2.5"><span class="px-2 py-0.5 rounded-full text-[11px] ' + rank.cls + '">' + escapeHtml(rank.label) + '</span></td>' +
        '</tr>'
      );
    }).join('');
  }

  window.openAddUserModal = function() {
    document.getElementById('nuUsername').value = '';
    document.getElementById('nuFullName').value = '';
    document.getElementById('nuEmail').value = '';
    document.getElementById('nuDept').value = '';
    document.getElementById('addUserModal').classList.remove('hidden');
  };

  function handleAddUserSubmit(evt) {
    evt.preventDefault();
    const role = document.getElementById('nuRole').value;
    const username = document.getElementById('nuUsername').value.trim();
    const password = document.getElementById('nuPassword').value.trim();
    const fullName = document.getElementById('nuFullName').value.trim();
    const email = document.getElementById('nuEmail').value.trim();
    const dept = document.getElementById('nuDept').value.trim();

    if (!username || !fullName) return;
    if (state.users.some(function(u) { return u.username.toLowerCase() === username.toLowerCase(); })) {
      showToast('Tên đăng nhập / MSSV này đã tồn tại trên hệ thống.', 'warning');
      return;
    }

    state.users.push({
      username: username,
      password: password || '123',
      fullName: fullName,
      role: role,
      email: email,
      departmentOrRoom: dept,
      phone: ''
    });

    if (role === 'STUDENT' && !state.students.some(function(s) { return s.mssv === username; })) {
      state.students.push({
        mssv: username,
        fullName: fullName,
        email: email,
        phone: '',
        faculty: 'Trường ĐHSP TP.HCM',
        building: dept.indexOf('Khu B') !== -1 ? 'Khu B' : (dept.indexOf('Khu C') !== -1 ? 'Khu C' : 'Khu A'),
        room: dept.split(' ')[0] || 'P.A101',
        baseDrl: 85
      });
    }

    saveStateToStorage();
    window.closeModal('addUserModal');
    renderAll();
    showToast('Đã tạo tài khoản ' + fullName + ' (' + getRoleLabel(role) + ').', 'success');
  }

  window.removeUserAccount = function(username) {
    openConfirmModal(
      'Xóa tài khoản phân quyền',
      'Bạn có chắc chắn muốn xóa tài khoản "' + username + '" khỏi hệ thống không?',
      function() {
        state.users = state.users.filter(function(u) { return u.username !== username; });
        saveStateToStorage();
        window.closeConfirmModal();
        renderAll();
        showToast('Đã xóa tài khoản ' + username, 'info');
      }
    );
  };

  window.saveSystemSettings = function() {
    const gasUrl = (document.getElementById('gasUrlInput').value || '').trim();
    const lateTime = (document.getElementById('lateTimeInput').value || '22:30').trim();
    const openTime = (document.getElementById('openTimeInput').value || '05:30').trim();
    const holidaysRaw = (document.getElementById('holidaysInput').value || '').split(',');
    const holidays = holidaysRaw.map(function(s) { return s.trim(); }).filter(Boolean);
    state.settings.gasUrl = gasUrl;
    state.settings.lateCurfewTime = lateTime;
    state.settings.gateOpenTime = openTime;
    state.settings.holidays = holidays;
    saveStateToStorage();
    renderAll();
    showToast('Đã lưu cấu hình giờ tính đi trễ (' + formatGateHourLabel(lateTime) + '), kết nối GAS & lịch nghỉ lễ.', 'success');
  };

  window.resetSampleData = function() {
    openConfirmModal(
      'Khôi phục dữ liệu mẫu ban đầu',
      'Thao tác này sẽ đặt lại danh sách biên bản vi phạm và hộp thư Email về trạng thái mẫu chuẩn QĐ 434/QĐ-ĐHSP. Tiếp tục?',
      function() {
        try { localStorage.removeItem(STORAGE_KEY); } catch (e) {}
        loadStateFromStorage();
        window.closeConfirmModal();
        renderAll();
        showToast('Đã khôi phục bộ dữ liệu mẫu ban đầu.', 'success');
      }
    );
  };

  // ==================== XUẤT CSV / SAO LƯU JSON ====================
  window.exportViolationsCsv = function() {
    const rows = [
      ['Mã biên bản', 'MSSV', 'Họ và tên', 'Email', 'Phòng', 'Khu', 'Mã hành vi', 'Nội dung hành vi', 'Lần VP', 'Ngày lập', 'Hạn giải trình (3 ngày LV)', 'Trạng thái', 'Hình thức xử lý chính thức', 'Trừ ĐRL']
    ];
    state.violations.forEach(function(v) {
      const st = STATUS_META[v.status] ? STATUS_META[v.status].label : v.status;
      rows.push([
        v.id, v.mssv, v.studentName, v.studentEmail, v.room, v.building,
        v.ruleCode, v.ruleTitle, v.offenseCount,
        formatDateTimeVN(v.createdAt), formatDateTimeVN(v.deadlineAt),
        st, v.finalPenalty || v.suggestedPenalty, v.finalDeductPoints || v.deductPoints
      ]);
    });
    const csvContent = '\uFEFF' + rows.map(function(r) {
      return r.map(function(cell) {
        return '"' + String(cell === undefined ? '' : cell).replace(/"/g, '""') + '"';
      }).join(',');
    }).join('\n');

    downloadBlob(csvContent, 'HoSoViPham_KTX_HCMUE_QD434.csv', 'text/csv;charset=utf-8;');
    showToast('Đã xuất tệp CSV danh sách hồ sơ vi phạm.', 'success');
  };

  window.exportBackupJson = function() {
    const dataStr = JSON.stringify({
      exportedAt: new Date().toISOString(),
      legalBasis: 'Quyết định số 434/QĐ-ĐHSP ngày 02/02/2026',
      users: state.users,
      students: state.students,
      violations: state.violations,
      emailLogs: state.emailLogs
    }, null, 2);
    downloadBlob(dataStr, 'Backup_KTX_HCMUE_ViPham.json', 'application/json;charset=utf-8;');
    showToast('Đã tải tệp sao lưu JSON toàn hệ thống.', 'success');
  };

  function downloadBlob(content, filename, mimeType) {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function() { URL.revokeObjectURL(url); }, 1000);
  }

  // ==================== IN BIỂU MẪU HÀNH CHÍNH CHUẨN NGHỊ ĐỊNH 30/2020/NĐ-CP ====================
  window.openPrintModal = function(violationId, docType) {
    state.printState.violationId = violationId;
    state.printState.docType = docType || 'BIEN_BAN';
    renderNd30Document();
    document.getElementById('printModal').classList.remove('hidden');
    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      window.lucide.createIcons();
    }
  };

  window.switchPrintDocType = function(docType) {
    state.printState.docType = docType;
    renderNd30Document();
  };

  function renderNd30Document() {
    const v = state.violations.find(function(item) { return item.id === state.printState.violationId; });
    if (!v) return;

    ['BIEN_BAN', 'GIAI_TRINH', 'QUYET_DINH'].forEach(function(t) {
      const btn = document.getElementById('printTab-' + t);
      if (!btn) return;
      if (state.printState.docType === t) {
        btn.className = 'px-3 py-1.5 rounded-lg text-xs font-bold bg-sky-500 text-white transition';
      } else {
        btn.className = 'px-3 py-1.5 rounded-lg text-xs font-semibold bg-white/10 hover:bg-white/20 text-slate-200 transition';
      }
    });

    const d = new Date(v.createdAt || new Date());
    const dd = String(d.getDate()).padStart(2, '0');
    const mm = String(d.getMonth() + 1).padStart(2, '0');
    const yyyy = d.getFullYear();

    const headerHtml =
      '<table style="width:100%;margin-bottom:16px;vertical-align:top">' +
        '<tr>' +
          '<td style="width:44%;text-align:center;vertical-align:top;font-size:12pt;line-height:1.35">' +
            '<div>TRƯỜNG ĐẠI HỌC SƯ PHẠM</div>' +
            '<div>THÀNH PHỐ HỒ CHÍ MINH</div>' +
            '<div style="font-weight:bold">KÝ TÚC XÁ</div>' +
            '<div style="width:36%;height:1px;background:#000;margin:4px auto"></div>' +
            '<div style="font-size:11pt;margin-top:4px">Số: ' + escapeHtml(v.id) + '/BB-KTX</div>' +
          '</td>' +
          '<td style="width:56%;text-align:center;vertical-align:top;font-size:12pt;line-height:1.35">' +
            '<div style="font-weight:bold">CỘNG HÒA XÃ HỘI CHỦ NGHĨA VIỆT NAM</div>' +
            '<div style="font-weight:bold">Độc lập - Tự do - Hạnh phúc</div>' +
            '<div style="width:45%;height:1px;background:#000;margin:4px auto"></div>' +
            '<div style="font-style:italic;font-size:12pt;margin-top:6px">Thành phố Hồ Chí Minh, ngày ' + dd + ' tháng ' + mm + ' năm ' + yyyy + '</div>' +
          '</td>' +
        '</tr>' +
      '</table>';

    let bodyHtml = '';
    if (state.printState.docType === 'BIEN_BAN') {
      bodyHtml =
        headerHtml +
        '<div style="text-align:center;margin:18px 0">' +
          '<div style="font-weight:bold;font-size:14pt">BIÊN BẢN</div>' +
          '<div style="font-weight:bold;font-size:13pt">Về việc ghi nhận hành vi vi phạm Quy định sinh viên nội trú tại Ký túc xá</div>' +
        '</div>' +
        '<p style="text-indent:28px;margin:8px 0">Căn cứ Quyết định số 434/QĐ-ĐHSP ngày 02 tháng 02 năm 2026 của Hiệu trưởng Trường Đại học Sư phạm Thành phố Hồ Chí Minh về việc ban hành Quy định Sinh viên nội trú tại Ký túc xá Trường Đại học Sư phạm Thành phố Hồ Chí Minh;</p>' +
        '<p style="text-indent:28px;margin:8px 0">Hôm nay, vào lúc ' + escapeHtml(formatDateTimeVN(v.createdAt)) + ', tại ' + escapeHtml(v.location) + ', chúng tôi gồm:</p>' +
        '<p style="margin:6px 0"><strong>1. Đại diện Ban Quản lý Ký túc xá / Tổ Quản lý sinh viên:</strong></p>' +
        '<p style="margin:4px 0 8px 20px">- Ông/Bà: <strong>' + escapeHtml(v.createdByName) + '</strong> — Chức vụ: Chuyên viên Tổ Quản lý sinh viên.</p>' +
        '<p style="margin:6px 0"><strong>2. Sinh viên nội trú vi phạm:</strong></p>' +
        '<p style="margin:4px 0 4px 20px">- Họ và tên: <strong>' + escapeHtml(v.studentName) + '</strong> — Mã số sinh viên: <strong>' + escapeHtml(v.mssv) + '</strong></p>' +
        '<p style="margin:4px 0 8px 20px">- Phòng ở: <strong>' + escapeHtml(v.room) + ' (' + escapeHtml(v.building) + ')</strong> — Đơn vị: ' + escapeHtml(v.faculty) + ' — Email: ' + escapeHtml(v.studentEmail) + '</p>' +
        '<p style="margin:6px 0"><strong>3. Nội dung hành vi vi phạm ghi nhận:</strong></p>' +
        '<p style="margin:4px 0 4px 20px">- Hành vi theo Phụ lục VIII (QĐ 434/QĐ-ĐHSP): <strong>[' + escapeHtml(v.ruleCode) + '] ' + escapeHtml(v.ruleTitle) + '</strong> (Vi phạm lần thứ ' + v.offenseCount + ').</p>' +
        '<p style="margin:4px 0 4px 20px">- Chi tiết sự việc: ' + escapeHtml(v.description) + '</p>' +
        '<p style="margin:4px 0 8px 20px">- Minh chứng kèm theo: ' + escapeHtml(v.evidenceNote) + '</p>' +
        '<p style="margin:6px 0"><strong>4. Yêu cầu giải trình:</strong> Hệ thống đã gửi thư điện tử thông báo tới địa chỉ <em>' + escapeHtml(v.studentEmail) + '</em>. Yêu cầu sinh viên gửi Bản giải trình và cam kết trong vòng <strong>03 ngày làm việc</strong> (chậm nhất vào <strong>' + escapeHtml(formatDateTimeVN(v.deadlineAt)) + '</strong>) để Ban Quản lý Ký túc xá xem xét xử lý theo quy định.</p>' +
        '<table style="width:100%;margin-top:28px;text-align:center">' +
          '<tr>' +
            '<td style="width:50%;vertical-align:top"><strong>SINH VIÊN VI PHẠM</strong><br><span style="font-style:italic;font-size:11pt">(Ký và ghi rõ họ tên)</span><br><br><br><br><strong>' + escapeHtml(v.studentName) + '</strong></td>' +
            '<td style="width:50%;vertical-align:top"><strong>NGƯỜI LẬP BIÊN BẢN</strong><br><span style="font-style:italic;font-size:11pt">(Ký và ghi rõ họ tên)</span><br><br><br><br><strong>' + escapeHtml(v.createdByName) + '</strong></td>' +
          '</tr>' +
        '</table>';
    } else if (state.printState.docType === 'GIAI_TRINH') {
      bodyHtml =
        '<div style="text-align:center;font-size:12pt;line-height:1.4;margin-bottom:18px">' +
          '<div style="font-weight:bold">CỘNG HÒA XÃ HỘI CHỦ NGHĨA VIỆT NAM</div>' +
          '<div style="font-weight:bold">Độc lập - Tự do - Hạnh phúc</div>' +
          '<div style="width:32%;height:1px;background:#000;margin:4px auto"></div>' +
        '</div>' +
        '<div style="text-align:center;margin:18px 0">' +
          '<div style="font-weight:bold;font-size:14pt">BẢN GIẢI TRÌNH VÀ CAM KẾT</div>' +
          '<div style="font-size:12pt;font-style:italic">(Về việc vi phạm Quy định sinh viên nội trú theo Biên bản số ' + escapeHtml(v.id) + ')</div>' +
        '</div>' +
        '<p style="text-indent:28px;margin:10px 0"><strong>Kính gửi:</strong> Ban Quản lý Ký túc xá Trường Đại học Sư phạm Thành phố Hồ Chí Minh.</p>' +
        '<p style="margin:6px 0">Tôi tên là: <strong>' + escapeHtml(v.studentName) + '</strong> — Mã số sinh viên: <strong>' + escapeHtml(v.mssv) + '</strong></p>' +
        '<p style="margin:6px 0">Khoa đào tạo: ' + escapeHtml(v.faculty) + ' — Hiện đang nội trú tại phòng: <strong>' + escapeHtml(v.room) + ' (' + escapeHtml(v.building) + ')</strong>.</p>' +
        '<p style="margin:6px 0">Ngày nhận thông báo Email vi phạm: ' + escapeHtml(formatDateTimeVN(v.createdAt)) + ' về hành vi: <strong>[' + escapeHtml(v.ruleCode) + '] ' + escapeHtml(v.ruleTitle) + '</strong>.</p>' +
        '<p style="margin:10px 0 4px"><strong>1. Nội dung tường trình, giải trình sự việc:</strong></p>' +
        '<p style="text-indent:28px;margin:4px 0;min-height:60px">' + escapeHtml(v.explanationText || '......................................................................................................................................................') + '</p>' +
        '<p style="margin:10px 0 4px"><strong>2. Cam kết của sinh viên:</strong></p>' +
        '<p style="text-indent:28px;margin:4px 0">' + escapeHtml(v.explanationCommitment || 'Tôi xin cam kết chấp hành nghiêm Quy định sinh viên nội trú tại Ký túc xá theo Quyết định số 434/QĐ-ĐHSP ngày 02/02/2026 và chịu hoàn toàn trách nhiệm nếu tái phạm.') + '</p>' +
        '<table style="width:100%;margin-top:28px;text-align:center">' +
          '<tr>' +
            '<td style="width:45%;vertical-align:top"><strong>Ý KIẾN TỔ QUẢN LÝ SINH VIÊN</strong><br><span style="font-style:italic;font-size:11pt">' + escapeHtml(v.specialistReview || '(Xác nhận của Chuyên viên phụ trách)') + '</span></td>' +
            '<td style="width:55%;vertical-align:top">' +
              '<div style="font-style:italic;font-size:12pt">Thành phố Hồ Chí Minh, ngày ' + dd + ' tháng ' + mm + ' năm ' + yyyy + '</div>' +
              '<strong>NGƯỜI VIẾT BẢN GIẢI TRÌNH</strong><br><span style="font-style:italic;font-size:11pt">(Ký và ghi rõ họ tên)</span><br><br><br><br><strong>' + escapeHtml(v.studentName) + '</strong>' +
            '</td>' +
          '</tr>' +
        '</table>';
    } else {
      bodyHtml =
        headerHtml.replace('/BB-KTX', '/TB-KTX') +
        '<div style="text-align:center;margin:18px 0">' +
          '<div style="font-weight:bold;font-size:14pt">THÔNG BÁO</div>' +
          '<div style="font-weight:bold;font-size:13pt">Về việc xử lý kỷ luật sinh viên vi phạm Quy định nội trú tại Ký túc xá</div>' +
        '</div>' +
        '<p style="text-indent:28px;margin:8px 0">Căn cứ Chương V (Điều 12, Điều 13), Phụ lục IV và Phụ lục VIII Quy định Sinh viên nội trú tại Ký túc xá ban hành kèm theo Quyết định số 434/QĐ-ĐHSP ngày 02 tháng 02 năm 2026 của Hiệu trưởng Trường Đại học Sư phạm Thành phố Hồ Chí Minh;</p>' +
        '<p style="text-indent:28px;margin:8px 0">Xét Biên bản vi phạm số ' + escapeHtml(v.id) + ', nội dung giải trình của sinh viên và đề xuất của Tổ Quản lý sinh viên, Ban Quản lý Ký túc xá thông báo kết quả xử lý như sau:</p>' +
        '<p style="margin:6px 0"><strong>1. Sinh viên bị xử lý:</strong> <strong>' + escapeHtml(v.studentName) + '</strong> — MSSV: <strong>' + escapeHtml(v.mssv) + '</strong> — Phòng: <strong>' + escapeHtml(v.room) + ' (' + escapeHtml(v.building) + ')</strong> — ' + escapeHtml(v.faculty) + '.</p>' +
        '<p style="margin:6px 0"><strong>2. Hành vi vi phạm:</strong> [' + escapeHtml(v.ruleCode) + '] ' + escapeHtml(v.ruleTitle) + ' (Lần vi phạm: ' + v.offenseCount + ').</p>' +
        '<p style="margin:6px 0"><strong>3. Hình thức xử lý chính thức:</strong> <strong>' + escapeHtml(v.finalPenalty || v.specialistRecommendation || v.suggestedPenalty) + '</strong>.</p>' +
        '<p style="margin:6px 0"><strong>4. Điểm trừ rèn luyện sinh viên nội trú (Phụ lục IV):</strong> Trừ <strong>' + Number(v.decidedAt ? v.finalDeductPoints : v.deductPoints) + ' điểm</strong> vào kết quả rèn luyện nội trú trong học kỳ.</p>' +
        (v.compensationNote ? '<p style="margin:6px 0"><strong>5. Trách nhiệm bồi thường, khắc phục:</strong> ' + escapeHtml(v.compensationNote) + '.</p>' : '') +
        '<p style="margin:6px 0"><strong>Kết luận chi tiết:</strong> ' + escapeHtml(v.finalDecision || 'Đề nghị sinh viên nghiêm túc chấp hành thông báo này.') + '</p>' +
        '<table style="width:100%;margin-top:28px">' +
          '<tr>' +
            '<td style="width:50%;vertical-align:top;font-size:11pt">' +
              '<strong><em>Nơi nhận:</em></strong><br>' +
              '- Sinh viên ' + escapeHtml(v.studentName) + ' (để thực hiện);<br>' +
              (v.notifyFamily ? '- Khoa ' + escapeHtml(v.faculty) + ' và Gia đình SV;<br>' : '') +
              '- Tổ QLSV, Ban Tự quản;<br>' +
              '- Lưu: KTX.' +
            '</td>' +
            '<td style="width:50%;text-align:center;vertical-align:top">' +
              '<strong>GIÁM ĐỐC KÝ TÚC XÁ</strong><br><span style="font-style:italic;font-size:11pt">(Ký, ghi rõ họ tên)</span><br><br><br><br>' +
              '<strong>' + escapeHtml(v.decidedBy || 'ThS. Nguyễn Văn Quản Trị') + '</strong>' +
            '</td>' +
          '</tr>' +
        '</table>';
    }

    document.getElementById('nd30PrintArea').innerHTML = bodyHtml;
  }

  // ==================== KHỞI ĐỘNG SỰ KIỆN ====================
  function initApp() {
    loadStateFromStorage();

    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
      loginForm.addEventListener('submit', async function(evt) {
        evt.preventDefault();
        const u = (document.getElementById('loginUsername').value || '').trim();
        const p = (document.getElementById('loginPassword').value || '').trim();
        const errBox = document.getElementById('loginErrorBox');

        const localMatch = state.users.find(function(item) {
          return item.username.toLowerCase() === u.toLowerCase() && item.password === p;
        });

        if (localMatch) {
          errBox.classList.add('hidden');
          window.quickSwitchRole(localMatch.username);
          return;
        }

        const remoteRes = await syncWithGasBackend('login', { username: u, password: p });
        if (remoteRes && remoteRes.ok && remoteRes.user) {
          state.currentUser = remoteRes.user;
          document.getElementById('loginScreen').classList.add('hidden');
          document.getElementById('mainAppShell').classList.remove('hidden');
          state.activeTab = remoteRes.user.role === 'STUDENT' ? 'violations' : 'dashboard';
          renderAll();
          return;
        }

        errBox.textContent = 'Sai tên đăng nhập hoặc mật khẩu. Bạn cũng có thể dùng thanh "Chuyển nhanh" phía trên để kiểm thử 3 phân quyền.';
        errBox.classList.remove('hidden');
      });
    }

    const createForm = document.getElementById('createViolationForm');
    if (createForm) {
      createForm.addEventListener('submit', handleCreateViolationSubmit);
    }

    const addUserForm = document.getElementById('addUserForm');
    if (addUserForm) {
      addUserForm.addEventListener('submit', handleAddUserSubmit);
    }

    const confirmBtn = document.getElementById('confirmModalAcceptBtn');
    if (confirmBtn) {
      confirmBtn.addEventListener('click', function() {
        if (typeof pendingConfirmCallback === 'function') {
          pendingConfirmCallback();
        }
      });
    }

    renderAll();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initApp);
  } else {
    initApp();
  }
})();
