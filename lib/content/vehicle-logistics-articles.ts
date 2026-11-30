import type { Article } from './articles.ts';

export const vehicleLogisticsArticles: Article[] = [
  {
    slug: 'xe-4-cho-di-hop-nhieu-diem',
    title: 'Thuê xe 4 chỗ đi họp nhiều điểm: hẹn giờ đợi thế nào?',
    description:
      'Mẫu lịch xe 4 chỗ đi họp ở TP.HCM: ghi giờ cần có mặt, khung chờ tại từng điểm và người báo khi cuộc họp kéo dài.',
    topics: ['chon-xe', 'bao-gia'],
    category: 'Lịch xe công tác',
    date: '2026-11-28',
    sections: [
      {
        heading: 'Xếp lịch từ giờ bắt buộc có mặt',
        paragraphs: [
          'Với lịch họp nhiều điểm, hãy đánh dấu cuộc hẹn có giờ cố định trước. Tính lùi từ giờ cần có mặt, chừa thời gian đi từ chỗ xe trả khách tới phòng họp, rồi ghi khung chờ tại từng địa chỉ để nhà xe kiểm tra lịch.',
          'Mỗi điểm cần một ghim trả khách và một ghim đón lại nếu hai nơi khác nhau. Hỏi lễ tân xe có thể đỗ chờ ở đâu, hoặc thống nhất một điểm đón lại nếu tài xế phải rời sảnh.',
        ],
      },
      {
        heading: 'Ví dụ lịch hai cuộc họp trong một buổi',
        paragraphs: [
          'Giả sử hai khách đi họp tại hai tòa nhà. Cuộc họp thứ hai bắt đầu lúc 10:30 và cần lên phòng lúc 10:20. Trước khi đặt, gửi nhà xe hai ghim để kiểm xem mốc dự kiến rời cuộc họp đầu có đủ thời gian hay cần rời sớm hơn.',
        ],
        blocks: [
          {
            type: 'table',
            caption: 'Lịch minh họa để nhà xe kiểm tra trước khi báo giá',
            columns: ['Mốc dự kiến', 'Thông tin gửi cho nhà xe'],
            rows: [
              ['08:00 · Đón ở văn phòng', 'Ghim cổng, hai khách, một túi mẫu và tên người liên hệ.'],
              ['08:45–09:30 · Họp tại điểm A', 'Sảnh trả khách, ghim đón lại và thời gian xe cần chờ.'],
              ['10:20 · Có mặt tại điểm B', 'Ghim trả khách và khoảng thời gian từ sảnh tới phòng họp.'],
              ['11:30 · Dự kiến kết thúc', 'Địa chỉ trả cuối cùng và cách xử lý nếu cuộc họp kết thúc muộn.'],
            ],
          },
        ],
      },
      {
        heading: 'Ai báo khi cuộc họp kéo dài?',
        paragraphs: [
          'Chọn một người báo giờ rời điểm A cho tài xế và người phụ trách cuộc hẹn B. Nếu đến mốc rời đã thống nhất mà cuộc họp vẫn tiếp tục, người này xác nhận giờ đón mới rồi cập nhật cuộc hẹn sau hoặc bỏ điểm ghé linh hoạt.',
          'Khi xin giá, hỏi thời gian phục vụ tính từ mốc nào, phần xe chờ đã gồm trong báo giá hay tính riêng, và ai xác nhận chi phí nếu đổi giờ hoặc ghé thêm. Ghi riêng tiền bãi nếu địa điểm có thu phí.',
        ],
      },
      {
        heading: 'Gửi lịch để kiểm xe và thời gian phục vụ',
        blocks: [
          {
            type: 'paragraph',
            content: [
              { text: 'Xem dịch vụ ' },
              { text: 'thuê xe 4 chỗ có tài xế tại TP.HCM', href: '/thue-xe/4-cho' },
              { text: ', rồi gửi qua Zalo ngày đi, ghim đón trả, giờ hẹn cố định, thời gian đợi và số khách. Nếu mang mẫu hàng hoặc vali, gửi thêm kích thước kiện lớn nhất để kiểm cốp cùng lúc.' },
            ],
          },
        ],
      },
    ],
  },
  {
    slug: 'xe-16-cho-nhieu-thung-do-su-kien',
    title: 'Thuê xe 16 chỗ cho đoàn mang nhiều thùng đồ sự kiện',
    description:
      'Cách lập danh sách thùng đồ, kiểm cửa khoang xe 16 chỗ và tính phương án chở riêng khi đoàn đi sự kiện từ TP.HCM.',
    topics: ['chon-xe', 'doan'],
    category: 'Điều phối xe sự kiện',
    date: '2026-11-28',
    image: '/images/ford-transit-1.jpg',
    imageAlt: 'Xe Ford Transit trong bộ ảnh Hành Trình Phương Nam cung cấp',
    showFirstSectionBeforeImage: true,
    sections: [
      {
        heading: 'Kiểm chỗ xếp thùng cùng số ghế cần dùng',
        paragraphs: [
          'Hãy gửi danh sách khách và kích thước ngoài của từng thùng để nhà xe kiểm đúng chiếc xe dự kiến. Kiện lớn phải lọt qua cửa và có chỗ xếp khi đủ ghế cho khách. Nếu vẫn còn kiện chưa có chỗ, hỏi phương án đổi xe hoặc chuyển đồ riêng trước khi chốt lịch.',
          'Đo cả tay kéo, bánh xe và phần bao bì nhô ra. Mỗi kiện nên ghi số lượng, trọng lượng nếu biết, chiều được phép đặt và đồ có cần giao trước giờ đoàn tới hay không.',
        ],
      },
      {
        heading: 'Ví dụ một nhóm mang chân đèn và thùng mẫu',
        paragraphs: [
          'Giả sử nhóm có 11 khách, hai thùng mẫu và một túi chân đèn dài. Thùng mẫu cần tới bàn đăng ký trước giờ mở cửa, còn khách vào từ sảnh chính. Hãy báo riêng giờ nhận đồ và giờ trả khách để xem có thể đi chung một xe hay cần giao thùng trước.',
        ],
        blocks: [
          {
            type: 'list',
            items: [
              'Thùng mẫu A1 và A2: ghi kích thước từng thùng, chiều đặt và người nhận ở điểm đến.',
              'Túi chân đèn B1: đo khi đã đóng túi, gồm phần đầu chân đèn nhô ra, và hỏi chỗ đặt phù hợp.',
              'Đồ cá nhân: cộng số vali và túi của cả đoàn, kể cả đồ sẽ mang thêm lúc về.',
            ],
          },
        ],
      },
      {
        heading: 'Chọn phương án khi đồ đến khác giờ với khách',
        paragraphs: [
          'Nếu khách và đồ đi cùng giờ, xin xác nhận vị trí xếp từng kiện, cách cố định đồ và lối lên xuống của khách. Nếu một kiện không vừa hoặc thiết bị phải tới từ sớm, hỏi thêm phương án chuyển riêng. Ghi ai kiểm đủ kiện ở hai đầu và ghim cổng nhận đồ.',
          'Khi so hai báo giá, gửi cùng số khách, danh sách kiện, lịch đi về và giờ nhận thiết bị. Hỏi giá thể hiện mấy lượt, xe nào chở khách và ai hỗ trợ xếp dỡ nếu cần.',
        ],
      },
      {
        heading: 'Gửi danh sách kiện trước khi giữ xe',
        blocks: [
          {
            type: 'paragraph',
            content: [
              { text: 'Xem ' },
              { text: 'dịch vụ thuê xe 16 chỗ có tài xế', href: '/thue-xe/16-cho' },
              { text: ', rồi gửi qua Zalo danh sách khách, kiện và giờ giao đồ. Nếu nhóm đón tại nhiều nơi, xem thêm ' },
              { text: 'cách chọn điểm tập kết', href: '/kinh-nghiem/chon-diem-tap-ket-khi-thue-xe-16-cho' },
              { text: ' để ghi số khách và số kiện lên tại từng điểm.' },
            ],
          },
        ],
      },
    ],
  },
  {
    slug: 'xe-45-cho-kiem-loi-vao-khach-san',
    title: 'Thuê xe 45 chỗ: kiểm lối vào khách sạn trước khi đặt',
    description:
      'Cách kiểm đường vào, ghim trả khách, chỗ dỡ vali, nơi quay đầu và bãi chờ trước khi thuê xe 45 chỗ cho đoàn.',
    topics: ['chon-xe', 'doan'],
    category: 'Điều phối xe đoàn',
    date: '2026-11-28',
    sections: [
      {
        heading: 'Hỏi lễ tân chỗ trả khách, hỏi điều xe đường vào',
        paragraphs: [
          'Trước khi đặt xe 45 chỗ, xin khách sạn ghim chỗ đoàn được xuống và dỡ vali, vị trí xe có thể quay đầu, cùng bãi đỗ nếu cần chờ. Gửi các ghim cho nhà xe để kiểm đường vào theo chiếc xe dự kiến và giờ đoàn đến.',
          'Nếu lễ tân gửi ghim sảnh, hỏi tiếp đó là lối cho ô tô con hay có thể đón xe khách. Xin ảnh hoặc video đoạn vào khi có cổng thấp, dốc gắt, khúc cua hẹp hoặc đường dễ bị chắn vào giờ đoàn tới.',
        ],
      },
      {
        heading: 'Kiểm từng chỗ xe cần sử dụng',
        blocks: [
          {
            type: 'table',
            caption: 'Thông tin cần xin trước khi chốt lịch đến khách sạn',
            columns: ['Vị trí', 'Điều cần xác nhận'],
            rows: [
              ['Đoạn vào', 'Ghim hướng xe đi vào, cổng xe dùng và trở ngại trên đường ở giờ dự kiến.'],
              ['Điểm dỡ vali', 'Ghim xuống xe, vị trí đặt vali sau khi dỡ và người đón đoàn.'],
              ['Chỗ quay đầu và bãi chờ', 'Xác nhận xe quay ở đâu, đỗ được trong khung nào và có thu phí hay cần đăng ký trước.'],
              ['Điểm đón lúc trả phòng', 'Ghim đón về, giờ gom đủ khách và cách đưa hành lý ra xe.'],
            ],
          },
        ],
      },
      {
        heading: 'Ví dụ khi xe phải trả ở ngoài đường nhánh',
        paragraphs: [
          'Giả sử khách sạn xác nhận sảnh nằm trong đường nhánh mà nhà xe đánh giá khó tiếp cận. Đoàn có thể hỏi một điểm lên xuống được phép ở đường lớn, nhờ khách sạn bố trí người dẫn vào và thống nhất cách đưa vali về sảnh. Khi trả phòng, hẹn trước giờ tập kết hành lý và ghim xe đón.',
          'Nếu đoạn đi bộ bất tiện với người cao tuổi hoặc đoàn có nhiều đồ, báo nhà xe để tính phương án đón ở chỗ khác hoặc chia xe phù hợp. Kiểm cả lượt đến và lượt về trước khi báo lịch cho khách.',
        ],
      },
      {
        heading: 'Gửi ghim khách sạn cùng lịch đi và về',
        blocks: [
          {
            type: 'paragraph',
            content: [
              { text: 'Tham khảo ' },
              { text: 'dịch vụ thuê xe 45 chỗ có tài xế', href: '/thue-xe/45-cho' },
              { text: ' và gửi qua Zalo tên khách sạn, ghim trả và đón lại, giờ dự kiến, số khách và số vali. Nếu xe cần lưu lại, ghi cả nơi dự kiến đỗ và giờ từng lượt sử dụng để nhận báo giá theo lịch.' },
            ],
          },
        ],
      },
    ],
  },
];
