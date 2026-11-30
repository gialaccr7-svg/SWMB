export type RegionalRoute = {
  id: string;
  slug: string;
  name: string;
  area: string;
  priceIds: [string, ...string[]];
  intro: string;
  advice: string;
};

export const regionalRoutes: RegionalRoute[] = [
  {
    id: '008',
    slug: 'phan-rang',
    name: 'Phan Rang',
    area: 'Ninh Thuận',
    priceIds: ['ninh-thuan-phan-rang', 'ninh-thuan-thap-cham', 'ninh-thuan-nui-chua'],
    intro:
      'Khách sạn ở Phan Rang, cuộc hẹn ở Tháp Chàm và điểm tham quan Núi Chúa có các dòng riêng. Ghi nơi trả khách trước và những nơi xe phải quay lại đón.',
    advice:
      'Nếu đoàn đổi chỗ ở sau khi hỏi giá, gửi ghim khách sạn mới và hỏi có cần đổi dòng giá. Với xe đoàn, nhờ nơi lưu trú xác nhận vị trí dỡ vali và lịch mở cổng.',
  },
  {
    id: '009',
    slug: 'mui-ne',
    name: 'Mũi Né – Phan Thiết',
    area: 'Bình Thuận',
    priceIds: ['binh-thuan-mui-ne', 'binh-thuan-tp-phan-thiet', 'binh-thuan-hon-rom'],
    intro:
      'Hãy dùng ghim resort để phân biệt Mũi Né, trung tâm Phan Thiết và Hòn Rơm. Cùng tên điểm du lịch trên hồ sơ đặt phòng có thể chưa đủ để chọn dòng giá.',
    advice:
      'Nếu trả ở resort rồi đi ăn ngoài vào buổi tối, ghi riêng lượt đó và giờ đón lại. Hỏi lễ tân xe có thể vào sảnh hay cần dỡ đồ ở cổng ngoài.',
  },
  {
    id: '010',
    slug: 'kon-tum',
    name: 'Kon Tum',
    area: 'Kon Tum',
    priceIds: ['gia-lai-kon-tum'],
    intro:
      'Dòng Kon Tum nằm trong nhóm Gia Lai của bảng giá gốc. Chọn đúng dòng Kon Tum, rồi gửi địa chỉ cơ sở hoặc nơi lưu trú dự kiến.',
    advice:
      'Với lịch ghé cơ sở cộng đồng, thống nhất ai nhận đồ, giờ hẹn và chỗ xe dừng dỡ kiện. Nếu còn ghé Pleiku, báo cả hai điểm trong cùng yêu cầu để nhà xe kiểm chặng nối.',
  },
  {
    id: '011',
    slug: 'pleiku',
    name: 'Pleiku',
    area: 'Gia Lai',
    priceIds: ['gia-lai-tp-pleiku'],
    intro:
      'Tra dòng TP Pleiku theo cỡ xe và cho biết đoàn cần trả khách tại khách sạn, địa chỉ làm việc hay nhiều nơi.',
    advice:
      'Nếu có hai lịch làm việc, cử một đầu mối cho từng điểm và hẹn một ghim tập kết trước lượt về. Với lịch có chuyến bay, báo giờ cần có mặt và tất cả lượt xe sau khi tới Pleiku.',
  },
  {
    id: '012',
    slug: 'buon-ma-thuot',
    name: 'Buôn Ma Thuột',
    area: 'Đắk Lắk',
    priceIds: ['dak-lak-buon-ma-thuot', 'dak-lak-buon-don'],
    intro:
      'Bảng giá tách Buôn Ma Thuột và Buôn Đôn. Ghi rõ khách về tới trung tâm hay còn cần xe phục vụ một lượt khác.',
    advice:
      'Nếu đến nông trại hoặc điểm làm việc ngoài trung tâm, xin ghim cổng và chỗ quay xe. Hỏi ai đón tại đường chính khi xe đoàn phải dừng ngoài cổng.',
  },
  {
    id: '013',
    slug: 'gia-nghia',
    name: 'Gia Nghĩa',
    area: 'Đắk Nông',
    priceIds: ['dak-nong-gia-nghia', 'dak-nong-dak-nong'],
    intro:
      'Chọn dòng Gia Nghĩa khi điểm trả đúng địa bàn dự kiến. Gửi thêm ghim nếu nơi nghỉ nằm trên đường nhánh hoặc đoàn đi tiếp.',
    advice:
      'Đoàn khảo sát nên gửi kích thước thiết bị, cổng bàn giao và người nhận. Tách địa chỉ ăn ở khỏi địa chỉ làm việc và ghi những điểm xe phải quay lại đón.',
  },
  {
    id: '014',
    slug: 'da-lat',
    name: 'Đà Lạt',
    area: 'Lâm Đồng',
    priceIds: ['lam-dong-da-lat', 'lam-dong-bao-loc', 'lam-dong-duc-trong'],
    intro:
      'Tra dòng Đà Lạt theo số chỗ. Đưa thẳng đến một khách sạn, ghé Bảo Lộc giữa đường và giữ xe chạy trong những ngày ở Đà Lạt là các lịch cần báo riêng.',
    advice:
      'Gửi ghim sảnh, nơi dỡ vali và ảnh lối vào nếu nơi nghỉ nằm trên dốc hoặc đường hẹp. Nếu trả phòng rồi tham quan, xác nhận nơi gửi vali và giờ quay lại lấy.',
  },
  {
    id: '015',
    slug: 'dong-xoai',
    name: 'Đồng Xoài',
    area: 'Bình Phước',
    priceIds: ['binh-phuoc-dong-xoai', 'binh-phuoc-chon-thanh', 'binh-phuoc-binh-long'],
    intro:
      'Dùng dòng Đồng Xoài cho điểm trả đã xác nhận. Lịch đến nhà máy ở Chơn Thành hoặc ghé Bình Long cần ghi riêng điểm hẹn.',
    advice:
      'Nếu có cuộc họp tại nhà máy, xin tên cổng và giờ khách được đón vào. Chuẩn bị ghim bên ngoài cho trường hợp xe phải dừng trước cổng, cùng số người cần xuống tại địa chỉ đó.',
  },
  {
    id: '016',
    slug: 'thu-dau-mot',
    name: 'Thủ Dầu Một',
    area: 'Bình Dương',
    priceIds: [
      'binh-duong-tp-thu-dau-1',
      'binh-duong-tp-moi-binh-duong',
      'binh-duong-kcn-vsip-1-va-2',
      'binh-duong-khu-du-lich-dai-nam',
    ],
    intro:
      'Tra riêng dòng TP Thủ Dầu 1, TP mới Bình Dương, VSIP hoặc Đại Nam theo ghim thật. Tên Bình Dương chung chưa đủ để xác định điểm trả.',
    advice:
      'Đoàn dự sự kiện nên xin địa điểm xe trả và giờ tiếp khách. Nếu đón lại khi tan chương trình, cử người tập trung khách ở một cửa và báo tài xế khi đủ đoàn.',
  },
  {
    id: '017',
    slug: 'bien-hoa',
    name: 'Biên Hòa',
    area: 'Đồng Nai',
    priceIds: ['dong-nai-bien-hoa', 'dong-nai-long-thanh', 'dong-nai-nhon-trach'],
    intro:
      'Chọn dòng Biên Hòa cho địa chỉ phù hợp. Nếu có ca công tác ở Long Thành hay Nhơn Trạch, gửi cổng thật và giờ giao người tại từng nơi.',
    advice:
      'Với lượt về sau tiệc, thống nhất ghim đón, giờ dự kiến và người điểm danh. Nếu đoàn trả nhiều địa chỉ, xác nhận thứ tự và số khách xuống tại mỗi điểm khi xin giá.',
  },
  {
    id: '018',
    slug: 'tay-ninh',
    name: 'Tây Ninh',
    area: 'Tây Ninh',
    priceIds: [
      'tay-ninh-tp-tay-ninh',
      'tay-ninh-toa-thanh-tay-ninh',
      'tay-ninh-nui-ba-den',
      'tay-ninh-cua-khau-moc-bai',
    ],
    intro:
      'Trung tâm Tây Ninh, Tòa Thánh, Núi Bà Đen và Mộc Bài có dòng giá riêng. Nếu ghép hai nơi, gửi cả hai ghim và giờ cần có mặt.',
    advice:
      'Với đoàn lên Núi Bà Đen, nhờ điểm tham quan xác nhận chỗ xe dừng trên phần đường bộ. Hẹn giờ và nơi tập trung dưới chân núi trước khi chia nhóm đi tham quan.',
  },
  {
    id: '019',
    slug: 'tan-an',
    name: 'Tân An',
    area: 'Long An',
    priceIds: ['long-an-tan-an', 'long-an-ben-luc', 'long-an-duc-hoa-hau-nghia'],
    intro:
      'Chọn dòng Tân An theo ghim. Nếu đón người ở Bến Lức hoặc trả hàng mẫu tại Đức Hòa, gửi từng chặng để kiểm lại lịch.',
    advice:
      'Người phụ trách điểm nhận nên xác nhận tên cổng và giờ có mặt. Nếu xe đón lại sau ca làm việc, ghi rõ ghim đón có đổi so với ghim trả buổi sáng hay không.',
  },
  {
    id: '020',
    slug: 'my-tho',
    name: 'Mỹ Tho',
    area: 'Tiền Giang',
    priceIds: ['tien-giang-thanh-pho-my-tho', 'tien-giang-cai-be', 'tien-giang-go-cong'],
    intro:
      'Dùng dòng Thành phố Mỹ Tho cho điểm trả phù hợp. Nếu nối chuyến thuyền, xin bên thuyền ghim lên và xuống bến trước khi đặt xe.',
    advice:
      'Khi hai bến khác nhau, ghi thứ tự di chuyển, người cầm danh sách và giờ xe tới điểm đón lại. Nhà xe báo giá phần đường bộ theo đúng những lượt cần phục vụ.',
  },
  {
    id: '021',
    slug: 'ben-tre',
    name: 'Bến Tre',
    area: 'Bến Tre',
    priceIds: ['ben-tre-tp-ben-tre', 'ben-tre-con-phung', 'ben-tre-giong-trom'],
    intro:
      'Tra riêng TP Bến Tre, Cồn Phụng hoặc Giồng Trôm. Với lịch ghé cù lao, xác nhận nơi xe có thể đưa khách tới trên bờ và phần chuyến do bên thuyền đảm nhiệm.',
    advice:
      'Nếu nơi nghỉ có đường sát sông, xin ảnh lối vào và vị trí chuyển vali. Hẹn sẵn nơi nhập đoàn lúc về nếu khách ra khỏi khu tham quan theo từng nhóm.',
  },
  {
    id: '022',
    slug: 'vinh-long',
    name: 'Vĩnh Long',
    area: 'Vĩnh Long',
    priceIds: [
      'vinh-long-tp-vinh-long',
      'vinh-long-mang-thit',
      'vinh-long-tra-on',
      'vinh-long-vung-liem',
    ],
    intro:
      'Đối chiếu dòng TP Vĩnh Long, Mang Thít, Trà Ôn hoặc Vũng Liêm theo điểm trả. Với nơi nghỉ ven sông, hỏi đến tận địa chỉ bằng xe hay đổi phương tiện ở bến.',
    advice:
      'Nếu đoàn qua cù lao theo các giờ khác nhau, ghi xe phải đón lại nhóm nào và ở ghim nào. Để bên thuyền xác nhận bến, giờ và cách nhận hành lý.',
  },
  {
    id: '023',
    slug: 'tra-vinh',
    name: 'Trà Vinh',
    area: 'Trà Vinh',
    priceIds: ['tra-vinh-tp-tra-vinh', 'tra-vinh-cang-long', 'tra-vinh-duyen-hai'],
    intro:
      'Dùng dòng TP Trà Vinh khi trả đúng khu vực. Những chuyến ghé Càng Long, Duyên Hải hoặc nhiều điểm lễ cần gửi toàn bộ lịch.',
    advice:
      'Xếp thứ tự theo giờ lễ cố định và ghi thời gian chờ ở từng nơi. Hỏi nơi xe có thể đỗ, đặc biệt nếu khách ra nhiều cửa hoặc đoàn phải tập trung lại sau buổi lễ.',
  },
  {
    id: '024',
    slug: 'cao-lanh',
    name: 'Cao Lãnh',
    area: 'Đồng Tháp',
    priceIds: ['dong-thap-cao-lanh', 'dong-thap-sa-dec', 'dong-thap-tam-nong'],
    intro:
      'Chốt điểm trả ở Cao Lãnh, Sa Đéc hoặc Tam Nông theo đúng dòng. Nếu xe phục vụ cả lịch họp và thực địa, tách các giờ hẹn đã đặt trước.',
    advice:
      'Đoàn đổi chỗ ở giữa chuyến nên ghi giờ trả phòng và nơi nhận đồ mới. Nếu vali phải theo xe suốt buổi thực địa, báo số kiện để kiểm lại khoang đồ.',
  },
  {
    id: '025',
    slug: 'chau-doc',
    name: 'Châu Đốc',
    area: 'An Giang',
    priceIds: ['an-giang-chua-ba-chau-doc', 'an-giang-nui-cam-tinh-bien', 'an-giang-long-xuyen'],
    intro:
      'Bảng có dòng Chùa Bà Châu Đốc. Nếu trả tại khách sạn, điểm khác của Châu Đốc hoặc tiếp tục đi Núi Cấm, gửi các ghim để xác nhận giá.',
    advice:
      'Với đoàn có người ở lại, lập danh sách khách về và khách ngủ lại. Ghi nơi nhận hành lý của từng nhóm, giờ tập trung và người có thể báo khi buổi lễ kéo dài.',
  },
  {
    id: '026',
    slug: 'rach-gia',
    name: 'Rạch Giá',
    area: 'Kiên Giang',
    priceIds: ['kien-giang-tp-rach-gia', 'kien-giang-rach-soi', 'kien-giang-ha-tien'],
    intro:
      'Tra dòng TP Rạch Giá hoặc điểm lân cận theo ghim. Khi nối tàu, xác nhận tên bến, giờ đóng lượt làm thủ tục và số kiện sẽ chuyển tay.',
    advice:
      'Hẹn rõ điểm kết thúc chặng xe trên bờ. Nếu cần đưa đón chiều về, gửi ngày về, ghim bến đón và người báo lại khi nhà tàu thay đổi lịch.',
  },
  {
    id: '027',
    slug: 'vi-thanh',
    name: 'Vị Thanh',
    area: 'Hậu Giang',
    priceIds: ['hau-giang-thi-xa-vi-thanh', 'hau-giang-thi-xa-nga-bay', 'hau-giang-long-my'],
    intro:
      'Dòng Thị Xã Vị Thanh trong bảng gốc khác dòng Ngã Bảy và Long Mỹ. Chọn theo địa chỉ thực tế và ghi các lượt ghé tiếp.',
    advice:
      'Nếu đi làm việc hai điểm đúng giờ, xin người tại điểm đầu báo khi khách sắp ra và dùng ghim khác nếu xe chỉ được dừng ngoài cổng.',
  },
  {
    id: '028',
    slug: 'soc-trang',
    name: 'Sóc Trăng',
    area: 'Sóc Trăng',
    priceIds: ['soc-trang-tp-soc-trang', 'soc-trang-long-phu', 'soc-trang-thi-xa-vinh-chau'],
    intro:
      'Tra TP Sóc Trăng cho điểm trả nội đô theo ghim. Nếu lịch cần tới bến ở khu vực Trần Đề, gửi tên bên tàu và ghim để kiểm lại phạm vi.',
    advice:
      'Ghi riêng giờ cần có mặt ở bến và giờ muốn xe đến đón về. Chặng đường thủy, vé và phần xe chờ trên bờ cần được xác nhận theo lịch thực tế.',
  },
  {
    id: '029',
    slug: 'bac-lieu',
    name: 'Bạc Liêu',
    area: 'Bạc Liêu',
    priceIds: [
      'bac-lieu-tp-bac-lieu',
      'bac-lieu-nha-tho-cha-diep-tac-say',
      'bac-lieu-cha-diep-me-nam-hai',
    ],
    intro:
      'Tra TP Bạc Liêu cho điểm trả phù hợp. Tắc Sậy và lịch ghép Mẹ Nam Hải có dòng riêng trong bảng.',
    advice:
      'Nếu ghé hai điểm lễ, ghi giờ cần tới và chỗ tập trung ra xe ở cả hai nơi. Hẹn một người báo khi đoàn còn khách chưa trở lại, để xác nhận khung chờ.',
  },
  {
    id: '030',
    slug: 'ca-mau',
    name: 'Cà Mau',
    area: 'Cà Mau',
    priceIds: ['ca-mau-tp-ca-mau', 'ca-mau-nam-can', 'ca-mau-mui-ca-mau'],
    intro:
      'Chọn đúng dòng TP Cà Mau, Năm Căn hoặc Mũi Cà Mau. Giá dòng trung tâm cần được báo lại nếu lịch dự kiến chạy tiếp.',
    advice:
      'Với hành trình nhiều ngày, ghi nơi khách nghỉ, các lượt tham quan sau khi đến và giờ xe quay về. Nếu đoàn tách nhóm ở Đất Mũi, cử người đứng tên ghim hẹn trước khi xe đón.',
  },
];

export const regionalRouteUpdatedAt = '2026-11-28';
