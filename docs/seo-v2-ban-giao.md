# Bàn giao bản local · Kế hoạch SEO V2

28/11/2026 · Hành Trình Phương Nam

## Phạm vi đã tích hợp

- 95 bài Kinh nghiệm mới và 25 trang dịch vụ mới. 25 trang gồm trang nội thành, cổng đi tỉnh và 23 trang đại diện. Cổng đi tỉnh bao phủ 31 địa bàn theo tên trước sắp xếp. Năm địa bàn còn cần hỏi phục vụ được liệt kê trực tiếp.
- Bản local có 119 bài Kinh nghiệm. Hai ID 056 và 067 được bổ sung ngay trên URL cũ. Các bài mới có quyết định cụ thể, một tình huống hoặc các bước thực hiện và liên kết đến dịch vụ đang có trên bản local. Dùng nhóm chủ đề ở trang Kinh nghiệm để tìm bài.
- Rà 26 trang thương mại hiện có. Sửa 5 trang cỡ xe, /dich-vu, /bang-gia và /xe-cuoi. Ba trang tuyến cũ có thêm link về cổng đi tỉnh. 15 trang theo cỡ và tuyến đã có tình huống riêng và link tới tuyến chính. Giữ cách phân phạm vi của 15 trang này để đối chiếu GSC trước khi sửa tiếp.
- 120 URL mới hiện có trên local để duyệt. Đối với 180 ID còn lại, bảng giao việc ghi ID đã gộp, đề xuất gộp, chờ xác minh hoặc xét sau khi có dữ liệu. Giá và tên dòng trên trang mới lấy từ JSON nguồn. Nội dung yêu cầu xác nhận theo chuyến đối với ghim, giờ chờ, bãi đỗ, phương tiện nối chuyến và các khoản tính riêng.

## Thứ tự 12 lô để duyệt

| Lô | ID theo kế hoạch | Bài mới | Trang dịch vụ mới | Tổng |
| --- | --- | ---: | ---: | ---: |
| 01 | 051, 063, 071 | 3 | 0 | 3 |
| 02 | 001, 076, 077, 081, 084, 086 | 5 | 1 | 6 |
| 03 | 002, 092, 098, 099, 100, 103, 104, 105 | 7 | 1 | 8 |
| 04 | 009, 014, 018, 106, 107, 108, 109, 112 | 5 | 3 | 8 |
| 05 | 020, 021, 025, 116, 117, 120, 272, 273, 110, 111, 053, 055 | 9 | 3 | 12 |
| 06 | 015, 016, 017, 114, 115, 057, 058, 060, 064, 065, 069, 070 | 9 | 3 | 12 |
| 07 | 019, 022, 023, 118, 066, 072, 073, 074, 075, 087, 090, 113 | 9 | 3 | 12 |
| 08 | 024, 026, 027, 119, 121, 122, 128, 129, 131, 132, 133, 134 | 9 | 3 | 12 |
| 09 | 028, 029, 030, 123, 124, 125, 135, 136, 137, 139, 140, 151 | 9 | 3 | 12 |
| 10 | 008, 010, 011, 153, 156, 159, 160, 161, 163, 165, 166, 171 | 9 | 3 | 12 |
| 11 | 012, 013, 172, 175, 176, 181, 182, 183, 185, 188, 191, 299 | 10 | 2 | 12 |
| 12 | 214, 226, 232, 194, 199, 241, 202, 204, 205, 208, 251 | 11 | 0 | 11 |

Các lô là nhóm để duyệt trên bản local. Mốc tuần phát hành tính từ khi đội bắt đầu phát hành thực tế. Dùng [bảng 300 ID](seo-v2-giao-viec.md) để bổ sung phân công và ghi ngày thực tế từng mục.

## Kết quả kiểm tra

- Local đạt `check:content`, `check:prices`, `typecheck`, `check:seo`, `build` và `verify:local`. Sitemap có 184 URL. Bộ kiểm thử xác nhận HTTP, canonical, robots, chuyển hướng, liên kết nội bộ và logo trên bản local. SHA-256 logo SVG trong repo trùng bản gốc chủ website.
- Đối chiếu 23 trang tuyến mới với ID và đủ năm cột giá từ JSON. Kiểm đủ mười ô giá nội thành, liên kết từ trang chủ, cổng tuyến và bảng giá. Tuyến Hội An còn chờ mở nên trả HTTP 404.
- Kiểm bằng Chrome ở 390 px trên sáu trang mẫu gồm nội thành, cổng đi tỉnh, Đà Lạt, xe cưới, danh mục Kinh nghiệm và bài chọn gói nội thành. Các trang không tràn ngang. Bảng giá và bảng lịch cuộn trong khung. Kiểm được trình xử lý `click_zalo` và `click_phone` trên local khi chặn gửi sự kiện ra ngoài.
- Production hiện hành trả HTTP 200 ở sitemap và qua `check:site` với 64 URL. Đây là mốc bản đang chạy trước khi push. [Sitemap production](https://hanhtrinhphuongnam.vn/sitemap.xml)

## Điều kiện cần chốt trước khi phát hành

- Điều xe xác nhận phạm vi đón trả, khung tính giờ/km, thời gian chờ và khoản đã gồm cho hai gói nội thành. Giá tham khảo đọc trực tiếp theo hai ID City tour trong bảng 24/10/2026.
- Điều xe xác nhận khả năng nhận chuyến và điều kiện riêng cho 23 tuyến mới, ưu tiên Đà Lạt, Mũi Né, Tây Ninh, Mỹ Tho, Bến Tre, Châu Đốc và Biên Hòa. Các tuyến xa, điểm chưa có dòng phù hợp và đề xuất riêng theo cỡ cần dữ kiện trước khi mở thêm.
- Bài hướng dẫn mới dùng cấu trúc văn bản khi hình minh họa không giúp trả lời câu hỏi. Bài 063 dùng ảnh Ford Transit đã có của doanh nghiệp. Bỏ ảnh thân bài sedan và Hyundai ở 051 và 071 trong bản mới. Metadata tiếp tục dùng ảnh mặc định của website nếu bài chưa có ảnh riêng.
- Đã khảo sát theo các cụm ưu tiên. Cần hoàn tất đối chiếu ba truy vấn cho từng URL, phần riêng của bài và nguồn nghiệp vụ trong lúc duyệt từng lô. Chủ website chốt người chịu trách nhiệm, dữ kiện dịch vụ và lịch phát hành trước khi đưa lên live.
- Giữ quyền push ở chủ website. Production, quyền Search Console và quyền GA4 cần dùng khi có thể xác minh. Đối chiếu mốc GSC 28 ngày trước phát hành, sự kiện nhấp Zalo/điện thoại và số khách hỏi giá đủ thông tin. Kiểm index sau 7–14 ngày, đo lại ngày 28 và 56.

## Nguồn khảo sát theo cụm

- Nội thành theo giờ, phạm vi gói và tách chặng sân bay. [AZCAR](https://azcar.vn/thue-xe-noi-thanh-tphcm) · [G7CTRAVEL](https://g7ctravel.com.vn/bang-gia)
- Cổng đi tỉnh, lịch theo tuyến và thông tin báo giá khứ hồi. [AZCAR đi tỉnh](https://azcar.vn/thue-xe-di-tinh) · [AZCAR Đà Lạt](https://azcar.vn/thue-xe-di-da-lat) · [Car Rental Vietnam Mỹ Tho](https://carrentalvietnam.vn/thue-xe-tp-hcm-di-my-tho)
- Xe hoa theo lịch và các khoản phát sinh cần xác nhận. [Cho Thuê Xe Liên Tỉnh 247](https://chothuexelientinh247.com/thue-xe-hoa/)
- Truy vấn cỡ xe và nguồn cho lô đầu xem [hồ sơ lô 01](seo-v2-lo-01.md).
