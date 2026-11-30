import { tripPlanningArticles } from './trip-planning-articles.ts';
import { travelGuides } from './travel-guides-2026-11.ts';
import { vehiclePlanningArticles } from './vehicle-planning-articles.ts';
import { vehicleLogisticsArticles } from './vehicle-logistics-articles.ts';
import { bookingGuidesV2 } from './booking-guides-v2.ts';
import { routeGuidesV2 } from './route-guides-v2.ts';
import { planningGuidesV2 } from './planning-guides-v2.ts';
import { routePlanningArticles } from './route-planning-articles.ts';
import { contact } from '../contact.ts';

export type InlineContent = string | { text: string; href?: string }[];
export type ArticleBlock =
  | { type: 'paragraph'; content: InlineContent }
  | { type: 'list'; ordered?: boolean; items: InlineContent[] }
  | { type: 'table'; caption: string; columns: string[]; rows: InlineContent[][] }
  | { type: 'image'; src: string; alt: string; width: number; height: number; caption?: string };

export type Article = {
  slug: string;
  title: string;
  seoTitle?: string;
  topics?: string[];
  description: string;
  category: string;
  image?: string;
  imageAlt?: string;
  imageCaption?: string;
  date: string;
  updatedAt?: string;
  showFirstSectionBeforeImage?: boolean;
  sections: { heading: string; paragraphs?: string[]; blocks?: ArticleBlock[] }[];
  faq?: { question: string; answer: InlineContent }[];
};
/** Add an article here: list, detail route, metadata and sitemap update automatically. */
export const articles: Article[] = [
  ...vehicleLogisticsArticles,
  ...vehiclePlanningArticles,
  ...routePlanningArticles,
  ...travelGuides,
  ...tripPlanningArticles,
  ...bookingGuidesV2,
  ...routeGuidesV2,
  ...planningGuidesV2,
  {
    slug: 'di-cho-noi-cai-rang-tu-tp-hcm',
    topics: ['can-tho'],
    title: 'Đi chợ nổi Cái Răng từ TP.HCM: cách hẹn xe và thuyền',
    description:
      'Lên lịch đi chợ nổi Cái Răng từ TP.HCM. Xem cách chọn chuyến trong ngày hoặc qua đêm, hẹn bến đón và tách chi phí xe với thuyền.',
    category: 'Lịch trình Cần Thơ',
    date: '2026-11-10',
    updatedAt: '2026-11-27',
    showFirstSectionBeforeImage: true,
    image: '/images/seo-can-tho-7-2.jpg',
    imageAlt: 'Các ghe chở hàng và thuyền nhỏ tại chợ nổi Cái Răng ở Cần Thơ',
    sections: [
      {
        heading: 'Chốt chuyến thuyền trước khi hẹn giờ xe',
        paragraphs: [
          'Hỏi bên thuyền giờ đoàn cần có mặt, ghim bến lên và ghim bến trả trước khi hẹn xe đi chợ nổi Cái Răng. Sau đó chốt với nhà xe điểm xuống, đoạn đi bộ tới bến và nơi đón lại sau chuyến thuyền.',
        ],
        blocks: [
          {
            type: 'paragraph',
            content: [
              { text: 'Theo ' },
              {
                text: 'hướng dẫn du lịch Cần Thơ của Cục Du lịch Quốc gia Việt Nam',
                href: 'https://vietnam.travel/vi/place-to-go/mekong-delta/can-tho/',
              },
              {
                text: ', buổi sớm là thời điểm phù hợp để tham quan chợ nổi. Giờ tập trung của từng chuyến do bên thuyền xác nhận.',
              },
            ],
          },
          {
            type: 'table',
            caption: 'Các mốc bàn giao giữa xe và thuyền',
            columns: ['Chặng', 'Cần xác nhận'],
            rows: [
              ['Xe đưa đến bến', 'Gửi nhà xe giờ phải có mặt, ghim bến lên và tên cổng. Hỏi xe dừng ở đâu và đoàn cần chừa bao nhiêu thời gian đi bộ.'],
              ['Lên và xuống thuyền', 'Hỏi bên thuyền bến trả có trùng bến lên không và xin số liên hệ tại bến.'],
              ['Xe đón lại', 'Chốt điểm xe đón theo bến trả. Cử một người báo giờ cập bến dự kiến cho tài xế và báo sớm nếu lịch thay đổi.'],
            ],
          },
        ],
      },
      {
        heading: 'Đi trong ngày hay ngủ lại Cần Thơ?',
        blocks: [
          {
            type: 'table',
            caption: 'Hai cách lên lịch từ TP.HCM đi chợ nổi Cái Răng',
            columns: ['Phương án', 'Lịch trình gợi ý', 'Thông tin cần chốt'],
            rows: [
              [
                'Đi và về trong ngày',
                'Đón tại TP.HCM, đến bến đúng giờ đã hẹn, đi thuyền, ghé ăn hoặc tham quan rồi về TP.HCM.',
                'Xác nhận giờ khởi hành dựa trên địa chỉ đón và giờ thuyền. Cộng thời gian tập trung, đi bộ từ điểm xuống xe và chờ lên thuyền.',
              ],
              [
                'Ngủ lại một đêm',
                'Đến Cần Thơ ngày đầu, đi chợ nổi sáng hôm sau. Nếu ghé bến Ninh Kiều hoặc ăn trưa trước khi về, đưa các điểm này vào lịch xe.',
                'Ghi địa chỉ khách sạn, giờ đón buổi sáng và giờ trả phòng. Hỏi cách bố trí xe, thời gian phục vụ và chi phí liên quan đến tài xế.',
              ],
            ],
          },
          {
            type: 'paragraph',
            content: [
              { text: 'Nếu đoàn khó tập trung sớm ở TP.HCM, xem ' },
              { text: 'lịch Cần Thơ 2 ngày 1 đêm', href: '/kinh-nghiem/di-can-tho-2-ngay-1-dem-tu-tphcm-bang-xe-rieng' },
              { text: ' để tính giờ khách sạn, chặng ra bến và lượt về.' },
            ],
          },
        ],
      },
      {
        heading: 'Khi đoàn cần chia khách sang nhiều thuyền',
        paragraphs: [
          'Xin lịch và bến trả của từng thuyền. Cử một người chờ nhóm lên bờ trước ở điểm tập trung và một người báo giờ về nhóm sau. Nếu hai thuyền trả ở hai bến, hẹn rõ xe đón cả đoàn tại một bến hay chạy thêm một lượt.',
          'Ví dụ, nhóm thứ nhất kết thúc sớm và muốn đi bộ tới quán ăn, còn nhóm thứ hai vẫn ở trên sông. Chốt lại nơi cả đoàn sẽ lên xe và mốc báo tài xế trước khi nhóm đầu rời bến.',
        ],
      },
      {
        heading: 'Chọn xe và tách báo giá xe với thuyền',
        blocks: [
          {
            type: 'paragraph',
            content: [
              { text: 'Gia đình đi ít người có thể xem ' },
              { text: 'xe 7 chỗ đi Cần Thơ', href: '/thue-xe/7-cho/di-can-tho' },
              { text: '. Đoàn có nhiều khách hoặc nhiều hành lý có thể hỏi thêm phương án ' },
              { text: 'xe 16 chỗ đi Cần Thơ', href: '/thue-xe/16-cho/di-can-tho' },
              {
                text: '. Gửi số người lớn, trẻ em, vali và xe đẩy để xác nhận sức chứa theo xe dự kiến.',
              },
            ],
          },
          {
            type: 'paragraph',
            content: [
              { text: 'Tra dòng điểm đến và số chỗ trên ' },
              { text: 'bảng giá tuyến TP.HCM đi Cần Thơ', href: '/tuyen-xe/can-tho' },
              {
                text: '. Đối chiếu đúng điểm trả và gói một ngày. Nếu ngủ lại, hãy hỏi báo giá theo toàn bộ lịch trình. Xác nhận riêng giá thuyền, giờ xe chờ, phí bãi đỗ và phạm vi tiền xe.',
              },
            ],
          },
          {
            type: 'paragraph',
            content: [
              { text: 'Khi hỏi qua ' },
              { text: 'Zalo', href: contact.zalo },
              { text: ', gửi ngày đi, điểm đón, số khách và giờ hẹn bến. Nếu đi và về ở hai bến khác nhau, gửi cả hai ghim.' },
            ],
          },
        ],
      },
    ],
  },
  {
    slug: 'thue-xe-co-tai-xe-can-kiem-tra-nhung-khoan-phi-nao',
    topics: ['chi-phi', 'dat-xe'],
    title: 'Thuê xe có tài xế: cần kiểm tra những khoản phí nào?',
    description:
      'Kiểm tra tiền xe, phí cầu đường, bãi đỗ, thời gian chờ và chi phí qua đêm trước khi chốt báo giá thuê xe có tài xế từ TP.HCM.',
    category: 'Chi phí thuê xe',
    date: '2026-11-02',
    updatedAt: '2026-11-27',
    showFirstSectionBeforeImage: true,
    image: '/images/chi-phi-thue-xe-bao-gia.jpg',
    imageAlt: 'Đối chiếu giấy tờ và các khoản chi phí bằng máy tính cầm tay',
    sections: [
      {
        heading: 'Trước khi so giá, hãy so cùng một lịch trình',
        paragraphs: [
          'Trước khi chốt thuê xe, hãy kiểm tra giá áp dụng cho đúng ngày, cỡ xe, các điểm đón trả và giờ kết thúc chuyến. Với từng khoản như cầu đường, bãi đỗ hay giờ chờ, hỏi rõ khoản nào đã gồm, khoản nào khách trả riêng và khi nào cần báo lại giá.',
        ],
      },
      {
        heading: 'Bảng kiểm các khoản cần hỏi trong báo giá',
        blocks: [
          {
            type: 'table',
            caption: 'Cách đọc phạm vi của một dòng giá',
            columns: ['Đối chiếu trên bảng giá', 'Cần xác nhận theo lịch'],
            rows: [
              ['Điểm trả, cỡ xe và thời lượng của dòng giá.', 'Giờ đón và giờ kết thúc, số lượt, các điểm ghé và những đoạn cần xe chờ.'],
              ['Định mức ghi trên chính dòng giá.', 'Khoản đã gồm và khoản tính riêng cho lịch của bạn, kể cả phí đỗ, thuế hoặc chi phí qua đêm nếu có.'],
            ],
          },
          {
            type: 'table',
            caption: 'Các khoản cần xác nhận khi thuê xe có tài xế',
            columns: ['Khoản chi phí', 'Câu hỏi cần làm rõ'],
            rows: [
              [
                'Tiền xe và tài xế',
                'Giá áp dụng cho dòng xe nào, ngày nào, một chiều hay khứ hồi?',
              ],
              ['Nhiên liệu', 'Đã nằm trong giá theo lịch trình hay có điều kiện tính riêng?'],
              [
                'Cầu đường và cao tốc',
                'Đã gồm toàn bộ chặng dự kiến chưa; đổi đường có làm thay đổi giá?',
              ],
              [
                'Bãi đỗ và phí vào điểm đón',
                'Tính trong gói hay theo thực tế; ai thanh toán và đối chiếu thế nào?',
              ],
              [
                'Giờ chờ và sử dụng ngoài lịch',
                'Khung giờ phục vụ kết thúc lúc nào; nếu muộn hơn thì tính ra sao?',
              ],
              [
                'Thêm điểm dừng hoặc quãng đường',
                'Điểm nào đã có trong báo giá; đổi lịch cần xác nhận chi phí với ai?',
              ],
              [
                'Ăn nghỉ tài xế khi qua đêm',
                'Bên nào sắp xếp, chi phí đã gồm chưa và yêu cầu chỗ nghỉ ra sao?',
              ],
              [
                'Hóa đơn và tổng thanh toán',
                'Giá đã bao gồm thuế theo báo giá chưa; cần cung cấp thông tin gì?',
              ],
            ],
          },
          {
            type: 'paragraph',
            content:
              'Đây là danh sách để kiểm tra phạm vi dịch vụ, không phải danh sách phụ phí bắt buộc. Một khoản có thể đã nằm trong gói của bạn. Chỉ cộng vào ngân sách khi hai bên xác nhận khoản đó được tính riêng.',
          },
        ],
      },
      {
        heading: 'Phí cầu đường và bãi đỗ: hỏi theo từng chặng',
        blocks: [
          {
            type: 'paragraph',
            content:
              'Một chuyến đi có thể gồm đón trong thành phố, di chuyển liên tỉnh, ghé điểm tham quan và trả khách. Hãy hỏi phí đường đã tính cho cả lượt đi và lượt về chưa. Nếu bạn dự kiến ghé thêm một nơi ngoài lộ trình, gửi địa chỉ trước để đơn vị vận chuyển kiểm tra lại.',
          },
          {
            type: 'image',
            src: '/images/chi-phi-thue-xe-cau-duong.jpg',
            alt: 'Khu vực cổng thu phí với nhiều làn xe trên đường bộ',
            width: 1600,
            height: 1067,
          },
          {
            type: 'paragraph',
            content:
              'Với bãi đỗ, cần phân biệt phí đỗ tại nhà hàng, khách sạn, điểm tham quan và phí xe vào khu vực đón trả. Nếu tính theo thực tế, thống nhất cách thông báo và đối chiếu khoản chi. Không nên suy từ báo giá chuyến trước sang chuyến mới có điểm đến khác.',
          },
        ],
      },
      {
        heading: 'Giờ chờ, thêm điểm đón và thay đổi hành trình',
        paragraphs: [
          'Nếu có thêm lượt đón sau khi đã nhận báo giá, gửi lại lịch đầy đủ và hỏi số tiền chênh. Ví dụ, thêm một điểm đón có thể làm đổi thứ tự di chuyển và giờ đến. Yêu cầu báo rõ khoản thêm do lượt xe, giờ chờ hay thay đổi điểm đến.',
          '“Thuê một ngày” cần được gắn với giờ bắt đầu và giờ kết thúc cụ thể. Bạn nên hỏi xe có chờ trong thời gian đoàn tham quan hay chỉ thực hiện các lượt đón trả đã hẹn. Nếu tiệc kết thúc muộn, cần biết cách tính phần thời gian vượt lịch trước khi đặt.',
            'Ví dụ minh họa. Nếu đoàn thêm điểm đón hoặc đổi giờ về sau khi đã có báo giá, hãy gửi lại lịch mới và hỏi khoản nào thay đổi. Chốt chi phí của phần phát sinh trước khi thực hiện.',
        ],
      },
      {
        heading: 'Chuyến qua đêm và yêu cầu riêng cần được ghi riêng',
        blocks: [
          {
            type: 'paragraph',
            content:
              'Với chuyến nhiều ngày, ghi rõ xe có phục vụ đoàn trong suốt thời gian lưu trú hay không. Trao đổi phương án ăn nghỉ của tài xế, nơi xe đỗ qua đêm và lịch di chuyển từng ngày. Giá chương trình hai ngày không nên được tự tính bằng cách nhân đôi giá một ngày.',
          },
          {
            type: 'paragraph',
            content: [
              { text: 'Nếu cần ' },
              { text: 'xe 7 chỗ cho gia đình', href: '/thue-xe/7-cho' },
              { text: ' hoặc ' },
              { text: 'xe 16 chỗ cho đoàn nhỏ', href: '/thue-xe/16-cho' },
              { text: ', gửi số khách và số kiện hành lý để kiểm tra cấu hình xe phù hợp. Với ' },
              { text: 'Ford Transit', href: '/doi-xe/ford-transit' },
              {
                text: ', cũng cần xác nhận xe thực tế, không chỉ tên dòng xe. Xe đẩy, đồ sự kiện hoặc yêu cầu trang trí cần được trao đổi từ đầu.',
              },
            ],
          },
          {
            type: 'image',
            src: '/images/chi-phi-thue-xe-doi-chieu.jpg',
            alt: 'Các bên cùng xem giấy tờ và đối chiếu nội dung trên bàn làm việc',
            width: 1600,
            height: 1067,
          },
        ],
      },
      {
        heading: 'Đối chiếu bảng giá trước khi đặt',
        blocks: [
          {
            type: 'paragraph',
            content: [
              { text: 'Bạn có thể đối chiếu ' },
              { text: 'bảng giá thuê xe theo điểm đến', href: '/bang-gia' },
              {
                text: '. Khi hỏi qua ',
              },
              { text: 'Zalo', href: contact.zalo },
              { text: ', gửi ngày đi, điểm đón trả, số khách và ghi rõ lúc nào cần giữ xe chờ. Trước khi chuyển tiền, đọc thêm ' },
              {
                text: 'những điều cần xác nhận khi đặt cọc thuê xe',
                href: '/kinh-nghiem/dat-coc-thue-xe-can-xac-nhan-gi',
              },
              { text: '.' },
            ],
          },
        ],
      },
    ],
    faq: [
      {
        question: 'Giá thuê xe có tài xế đã gồm xăng và phí cao tốc chưa?',
        answer:
          'Cần xem báo giá của chính chuyến đi. Hãy yêu cầu ghi rõ nhiên liệu, phí cầu đường, cao tốc và bãi đỗ là khoản đã gồm hay thanh toán riêng; không mặc định từ chữ “trọn gói”.',
      },
      {
        question: 'Đoàn về muộn có chắc chắn bị tính thêm tiền không?',
        answer:
          'Điều này phụ thuộc khung giờ và điều kiện hai bên đã thống nhất. Hỏi trước cách xử lý khi vượt giờ, rồi báo sớm nếu lịch có khả năng thay đổi.',
      },
      {
        question: 'Có thể dùng giá một ngày để tính chuyến hai ngày không?',
        answer:
          'Không nên tự nhân giá. Chuyến qua đêm có phạm vi sử dụng xe, lịch trình và phương án ăn nghỉ tài xế khác nhau, nên cần báo giá riêng.',
      },
    ],
  },
  {
    slug: 'dat-coc-thue-xe-can-xac-nhan-gi',
    topics: ['chi-phi', 'dat-xe'],
    seoTitle: 'Đặt cọc thuê xe: cần xác nhận gì?',
    title: 'Đặt cọc thuê xe: những điều cần xác nhận trước khi chuyển tiền',
    description:
      'Checklist đặt cọc thuê xe có tài xế: xác nhận đơn vị nhận tiền, xe, lịch trình, số tiền, điều kiện đổi hủy và thông báo đã nhận cọc.',
    category: 'Đặt xe và thanh toán',
    date: '2026-11-02',
    updatedAt: '2026-11-27',
    showFirstSectionBeforeImage: true,
    image: '/images/dat-coc-thue-xe-xac-nhan.jpg',
    imageAlt: 'Kiểm tra và ký nội dung thỏa thuận trên bàn có máy tính xách tay',
    sections: [
      {
        heading: 'Chốt thông tin chuyến đi trước khi chốt tiền cọc',
        paragraphs: [
          'Trước khi chuyển cọc, hãy yêu cầu xác nhận bằng văn bản về lịch xe, tổng giá, số tiền cần cọc nếu có, người nhận tiền và điều kiện đổi hoặc hủy. Sau khi chuyển, đề nghị bên nhận xác nhận đã nhận tiền, giữ lịch cho chuyến nào và số tiền còn lại.',
        ],
      },
      {
        heading: '1. Kiểm tra đơn vị cung cấp và người nhận tiền',
        blocks: [
          {
            type: 'paragraph',
            content: [
              {
                text: 'Đối chiếu tên đơn vị, kênh liên hệ và người phụ trách đặt xe. Với Hành Trình Phương Nam, bạn có thể kiểm tra ',
              },
              { text: 'thông tin doanh nghiệp', href: '/gioi-thieu' },
              {
                text: ' và liên hệ hotline công bố trên website: 0899 473 333. Nếu đang trao đổi qua một tài khoản khác hoặc nhận thông báo đổi tài khoản thanh toán, xác minh lại qua kênh đã biết trước khi chuyển.',
              },
            ],
          },
          {
            type: 'paragraph',
            content:
              'Yêu cầu xác nhận tên người thụ hưởng, số tài khoản, ngân hàng và mối liên hệ với bên cung cấp dịch vụ. Nếu tên tài khoản khác tên đơn vị báo giá, cần được giải thích và xác nhận rõ. Không cung cấp mã OTP, mật khẩu hay cho người khác điều khiển điện thoại để “hoàn tất giữ xe”.',
          },
        ],
      },
      {
        heading: '2. Ghi đúng xe, ngày sử dụng và phạm vi phục vụ',
        blocks: [
          {
            type: 'list',
            items: [
              'Ngày đi, ngày về, giờ có mặt, địa chỉ đón và địa chỉ trả khách.',
              'Số khách, lượng hành lý, nhóm số chỗ và dòng xe đã thống nhất.',
              'Các điểm dừng, thời gian chờ và việc xe có phục vụ đoàn trong thời gian lưu trú hay không.',
              'Yêu cầu riêng như màu xe cưới, trang trí, đón nhiều điểm hoặc mang đồ cồng kềnh.',
              'Người liên hệ của hai bên và thời điểm cung cấp thông tin tài xế, xe phục vụ.',
            ],
          },
          {
            type: 'paragraph',
            content: [
              { text: 'Nếu chọn ' },
              { text: 'Toyota Innova', href: '/doi-xe/toyota-innova' },
              { text: ' hoặc ' },
              { text: 'xe 16 chỗ', href: '/thue-xe/16-cho' },
              {
                text: ', hãy hỏi phương án thay xe nếu mẫu đã trao đổi không thể phục vụ. Cần thống nhất tiêu chí xe thay thế và cách thông báo, đặc biệt khi dòng xe hoặc cấu hình là yêu cầu quan trọng của đoàn.',
              },
            ],
          },
          {
            type: 'image',
            src: '/images/dat-coc-thue-xe-kiem-tra.jpg',
            alt: 'Người cầm bút đọc lại các nội dung trong văn bản thỏa thuận',
            width: 1600,
            height: 1067,
          },
        ],
      },
      {
        heading: '3. Tách rõ tổng giá, tiền cọc và phần còn lại',
        blocks: [
          {
            type: 'table',
            caption: 'Thông tin thanh toán nên có trong xác nhận đặt xe',
            columns: ['Nội dung', 'Điều cần ghi rõ'],
            rows: [
              ['Tổng giá chuyến', 'Phạm vi áp dụng, khoản đã bao gồm và chưa bao gồm.'],
              ['Số tiền đặt cọc', 'Số tiền cụ thể và hạn thanh toán đã thống nhất.'],
              [
                'Cách tính vào tiền chuyến',
                'Tiền cọc được đối trừ vào tổng thanh toán như thế nào.',
              ],
              ['Phần còn lại', 'Số tiền, thời điểm và phương thức thanh toán.'],
              ['Khoản ngoài lịch trình', 'Cách báo và xác nhận trước khi phát sinh thêm chi phí.'],
              [
                'Chứng từ cần nhận',
                'Xác nhận nhận tiền, thông tin đặt xe và hóa đơn nếu có yêu cầu.',
              ],
            ],
          },
          {
            type: 'paragraph',
            content:
              'Không nên tự áp dụng một tỷ lệ cọc lấy từ chuyến khác. Nếu có nhiều xe hoặc nhiều đợt thanh toán, yêu cầu tách số tiền theo từng phần để tránh hiểu nhầm. Khi báo giá thay đổi do bạn sửa lịch trình, cần chốt lại tổng giá và số dư phải trả trước khi tiếp tục thanh toán.',
          },
        ],
      },
      {
        heading: '4. Hỏi điều kiện đổi lịch, hủy và xử lý tiền đã chuyển',
        paragraphs: [
          'Nếu ngày đi còn phụ thuộc lịch họp hoặc phòng lưu trú, hỏi hạn chốt ngày và cách xử lý cọc khi chỉ đổi giờ, đổi sang ngày khác hoặc giảm số xe. Lưu phần phản hồi cùng nội dung xác nhận chuyến để dễ đối chiếu.',
          'Các tình huống cần hỏi gồm khách đổi ngày, giảm số xe, hủy chuyến, đổi điểm đến hoặc đơn vị không cung cấp được xe như đã hẹn. Với mỗi tình huống, cần rõ cách thông báo, mốc thời gian, khoản được xử lý và thời hạn phản hồi hoặc hoàn tiền nếu áp dụng.',
          'Nếu lịch của đoàn còn có thể đổi, hỏi trước hạn báo đổi và cách xử lý tiền đã chuyển. Lưu phần xác nhận này cùng báo giá để đối chiếu nếu đổi ngày, giảm số xe hoặc hủy chuyến.',
        ],
      },
      {
        heading: '5. Sau khi chuyển tiền, cần nhận lại những gì?',
        blocks: [
          {
            type: 'image',
            src: '/images/dat-coc-thue-xe-thanh-toan.jpg',
            alt: 'Người dùng kiểm tra thông tin thanh toán trên điện thoại',
            width: 1600,
            height: 900,
          },
          {
            type: 'paragraph',
            content:
              'Lưu báo giá cuối, nội dung đặt xe, điều kiện đổi hủy và chứng từ giao dịch. Đề nghị bên nhận xác nhận số tiền, ngày nhận, chuyến được giữ lịch và phần còn lại. Nếu đoàn có người đứng ra đặt thay, lưu thêm thông tin người liên hệ trực tiếp trong ngày khởi hành.',
          },
          {
            type: 'paragraph',
            content:
              'Trước ngày đi, đối chiếu lại giờ đón, địa chỉ có thể dừng xe và đầu mối liên hệ tài xế. Khi thay đổi người phụ trách đoàn, gửi cập nhật cho bên vận chuyển để thông tin không bị ngắt quãng. Chỉ chia sẻ chứng từ với người cần xử lý; tránh đăng công khai thông tin tài khoản hoặc dữ liệu cá nhân.',
          },
        ],
      },
      {
        heading: 'Bảng giá và điều kiện dịch vụ',
        blocks: [
          {
            type: 'paragraph',
            content: [
              { text: 'Tham khảo ' },
              { text: 'bảng giá theo tuyến', href: '/bang-gia' },
              { text: ' và ' },
              { text: 'điều kiện dịch vụ', href: '/chinh-sach' },
              {
                text: ' trước khi trao đổi trực tiếp với Hành Trình Phương Nam. Nếu chưa hiểu khoản nào trong báo giá, xem ',
              },
              {
                text: 'bảng kiểm chi phí thuê xe có tài xế',
                href: '/kinh-nghiem/thue-xe-co-tai-xe-can-kiem-tra-nhung-khoan-phi-nao',
              },
              {
                text: ' rồi yêu cầu làm rõ. Website không nhận thanh toán trực tuyến và không công bố mức cọc mặc định.',
              },
            ],
          },
        ],
      },
    ],
    faq: [
      {
        question: 'Thuê xe có tài xế phải đặt cọc bao nhiêu phần trăm?',
        answer:
          'Không có tỷ lệ mặc định được công bố trên website. Số tiền và thời điểm đặt cọc được xác nhận theo chuyến, sau khi hai bên thống nhất xe, lịch trình và điều kiện dịch vụ.',
      },
      {
        question: 'Chuyển tiền xong có nghĩa là đã đặt xe thành công chưa?',
        answer:
          'Bạn cần nhận xác nhận đã nhận tiền và giữ lịch cho chuyến cụ thể từ bên cung cấp. Lưu cả chứng từ giao dịch và nội dung xác nhận đặt xe.',
      },
      {
        question: 'Đổi ngày đi có được chuyển cọc sang ngày mới không?',
        answer:
          'Cần kiểm tra điều kiện đã thống nhất và khả năng cung cấp xe vào ngày mới. Liên hệ sớm và yêu cầu xác nhận phương án cùng phần chênh lệch chi phí nếu có.',
      },
    ],
  },
  {
    slug: 'di-vung-tau-trong-ngay-hay-2-ngay-1-dem',
    topics: ['vung-tau', 'lich-trinh'],
    title: 'Đi Vũng Tàu trong ngày hay 2 ngày 1 đêm?',
    description:
      'So sánh đi Vũng Tàu trong ngày và 2 ngày 1 đêm theo giờ tập kết, giờ nhận trả phòng và lịch xe về.',
    category: 'Lịch trình đi tỉnh',
    date: '2026-11-02',
    updatedAt: '2026-11-27',
    image: '/images/vung-tau-bien-nui-nho.jpg',
    imageAlt: 'Biển Vũng Tàu và tượng Chúa Kitô trên đỉnh đồi xanh nhìn từ xa',
    sections: [
      {
        heading: 'Chọn theo giờ muốn về và lịch phòng',
        paragraphs: [
          'Khi chọn đi trong ngày, bắt đầu từ giờ cả nhà muốn có mặt lại ở TP.HCM rồi bố trí giờ rời bãi biển và giờ ăn. Nếu muốn ở lại đến tối, kiểm giờ nhận và trả phòng trước khi so lịch 2 ngày 1 đêm.',
          'Nếu các điểm ghé và giờ tập kết đều vừa với lịch về, đi Vũng Tàu trong ngày giúp giữ lịch gọn. Nếu muốn nghỉ qua đêm, hãy chốt giờ nhận phòng, trả phòng và giờ xe đón ngày thứ hai trước khi hỏi giá.',
        ],
      },
      {
        heading: 'So sánh chuyến trong ngày và 2 ngày 1 đêm',
        blocks: [
          {
            type: 'table',
            caption: 'Những khác biệt cần cân nhắc trước khi hỏi xe đi Vũng Tàu',
            columns: ['Tiêu chí', 'Đi trong ngày', '2 ngày 1 đêm'],
            rows: [
              [
                'Nhịp di chuyển',
                'Nên chọn ít điểm, giữ giờ về rõ ràng.',
                'Có thể chia hoạt động sang hai ngày và có thời gian nghỉ.',
              ],
              [
                'Hành lý',
                'Ghi đồ tắm biển, đồ trẻ nhỏ và các kiện lớn.',
                'Ghi thêm vali lưu trú, xe đẩy hoặc đồ dùng của đoàn.',
              ],
              [
                'Phạm vi dùng xe',
                'Xác nhận thời gian chờ và các chặng trong ngày.',
                'Chốt xe ở lại phục vụ hay chỉ đưa đi, đón về.',
              ],
              [
                'Thông tin cần thêm',
                'Nơi tắm, dùng bữa và điểm tập kết lúc về.',
                'Địa chỉ lưu trú, giờ nhận trả phòng, điểm ghé ngày hai và giờ tập kết về.',
              ],
              [
                'Cách lấy giá',
                'Báo giá theo giờ, điểm đón trả và lịch đã gửi.',
                'Báo giá riêng cho cả chương trình; không tự nhân giá một ngày.',
              ],
            ],
          },
          {
            type: 'paragraph',
            content:
              'Nếu đoàn có trẻ nhỏ hoặc người lớn tuổi, cân nhắc thời gian nghỉ và số lần lên xuống xe. Thời gian di chuyển thực tế còn tùy vị trí xuất phát, điều kiện giao thông, thời tiết và điểm dừng; không nên xếp các cuộc hẹn sát nhau dựa trên một mốc thời gian cố định.',
          },
        ],
      },
      {
        heading: 'Các chặng cần tính khi đi trong ngày',
        blocks: [
          {
            type: 'list',
            ordered: true,
            items: [
              'Đón đoàn: ghi ngày, giờ có mặt, địa chỉ tại TP.HCM và số điểm đón.',
              'Chặng đi: ghi điểm nghỉ dự kiến nếu cần; báo trước khi có người cần nghỉ thường xuyên.',
              'Tại Vũng Tàu: ghi điểm xuống gần biển, nơi dùng bữa và điểm tham quan dự kiến.',
              'Trong lúc đoàn vui chơi: xác nhận xe chờ ở đâu và có cần chở giữa các điểm hay không.',
              'Chặng về: ghi giờ tập kết, điểm đón lại, địa chỉ trả tại TP.HCM và các điểm trả bổ sung.',
            ],
          },
          {
            type: 'image',
            src: '/images/vung-tau-doi-ven-bien.jpg',
            alt: 'Đồi ven biển Vũng Tàu với công trình nhỏ và lá cờ trên cao',
            width: 1600,
            height: 1082,
          },
          {
            type: 'paragraph',
            content:
              'Đừng ghi chung “tham quan tự do” nếu bạn vẫn muốn xe đưa đến nhiều nơi. Ví dụ, lịch xuống biển, ghé nhà hàng rồi đi thêm một điểm ngắm cảnh cần được liệt kê ngay từ đầu. Với xe đoàn lớn, kiểm tra nơi dừng đón trả và bãi đỗ phù hợp, thay vì mặc định xe vào được sát mọi điểm.',
          },
        ],
      },
      {
        heading: 'Lịch xe 2 ngày 1 đêm theo giờ nhận và trả phòng',
        paragraphs: [
          'Ngày đầu, ghi giờ đón ở TP.HCM, địa chỉ lưu trú, giờ nhận phòng đã xác nhận và các điểm ghé. Nếu có lịch dùng xe buổi tối, thêm giờ bắt đầu và kết thúc dự kiến.',
          'Ngày thứ hai, ghi giờ trả phòng, điểm tập kết và giờ xe đón về. Nếu đoàn còn ghé ăn hoặc tham quan sau khi trả phòng, báo thứ tự điểm ghé và cho nhà xe biết hành lý sẽ đi cùng đoàn.',
        ],
        blocks: [
          {
            type: 'paragraph',
            content: [
              { text: 'Khi đã chốt ngủ lại, xem ' },
              {
                text: 'cách chọn xe ở lại hay đưa đón hai lượt',
                href: '/kinh-nghiem/di-vung-tau-xe-o-lai-hay-dua-don-hai-luot',
              },
              { text: ' để hỏi đúng các chặng cần xe.' },
            ],
          },
        ],
      },
      {
        heading: 'Chọn xe theo số khách và lượng đồ thực tế',
        blocks: [
          {
            type: 'paragraph',
            content: [
              { text: 'Gia đình hoặc nhóm nhỏ có thể bắt đầu từ ' },
              { text: 'xe 7 chỗ đi Vũng Tàu', href: '/thue-xe/7-cho/di-vung-tau' },
              { text: '. Đoàn đông hơn có thể tham khảo ' },
              { text: 'xe 16 chỗ đi Vũng Tàu', href: '/thue-xe/16-cho/di-vung-tau' },
              { text: '. Xem ' },
              { text: 'cách chọn xe theo số người và hành lý', href: '/kinh-nghiem/chon-xe-du-lich-theo-so-nguoi' },
              { text: ' nếu đoàn có thêm vali qua đêm, xe đẩy hoặc đồ đi biển.' },
            ],
          },
        ],
      },
      {
        heading: 'Những khoản cần xác nhận trong báo giá tuyến Vũng Tàu',
        blocks: [
          {
            type: 'list',
            items: [
              'Tiền xe áp dụng cho ngày nào, nhóm xe nào và phương án phục vụ nào.',
              'Nhiên liệu, phí cầu đường, cao tốc, phí vào điểm đón và bãi đỗ đã gồm hay chưa.',
              'Thời gian chờ, giờ kết thúc và cách xử lý khi đoàn về muộn hoặc thêm điểm.',
              'Với chuyến qua đêm: các chặng trong thời gian lưu trú, nơi đỗ xe và chi phí ăn nghỉ tài xế nếu áp dụng.',
              'Tiền cọc, phần thanh toán còn lại, yêu cầu hóa đơn và điều kiện đổi ngày hoặc hủy chuyến.',
            ],
          },
          {
            type: 'paragraph',
            content: [
              { text: 'Xem ' },
              { text: 'trang tuyến TP.HCM đi Vũng Tàu', href: '/tuyen-xe/vung-tau' },
              { text: ' và ' },
              { text: 'bảng giá thuê xe', href: '/bang-gia' },
              {
                text: ' để tham khảo trước. Mốc một ngày trong bảng không thay thế báo giá chương trình hai ngày. Bạn cũng có thể dùng ',
              },
              {
                text: 'bảng kiểm các khoản phí thuê xe',
                href: '/kinh-nghiem/thue-xe-co-tai-xe-can-kiem-tra-nhung-khoan-phi-nao',
              },
              { text: ' khi đối chiếu các phương án.' },
            ],
          },
        ],
      },
      {
        heading: 'Hỏi giá theo từng lịch đi Vũng Tàu',
        blocks: [
          {
            type: 'paragraph',
            content:
              'Nếu chưa quyết định đi trong ngày hay qua đêm, gửi hai phương án cùng số khách và nhóm xe để Hành Trình Phương Nam kiểm tra riêng từng lịch. Khi đã chọn, chốt lại một lịch trình cuối cùng qua Zalo 0899 473 333 trước khi đặt xe.',
          },
        ],
      },
    ],
    faq: [
      {
        question: 'Giá xe đi Vũng Tàu 2 ngày 1 đêm có bằng hai lần giá một ngày không?',
        answer:
          'Không nên tự tính như vậy. Giá phụ thuộc lịch từng ngày, việc xe ở lại hay chỉ đưa đón và các khoản liên quan đã thống nhất. Cần báo giá riêng cho toàn bộ chương trình.',
      },
      {
        question: 'Chưa chọn khách sạn có hỏi giá xe được không?',
        answer:
          'Có thể gửi khu vực lưu trú dự kiến và ghi rõ chưa chốt địa chỉ. Khi chọn được nơi ở hoặc đổi khu vực, gửi lại để đơn vị vận chuyển xác nhận phạm vi phục vụ và giá.',
      },
      {
        question: 'Đi trong ngày có thể ghé thêm Hồ Tràm không?',
        answer:
          'Bạn cần gửi đầy đủ các điểm và thứ tự di chuyển để được kiểm tra lịch, thời gian phục vụ và giá tương ứng. Không mặc định chuyến đến Vũng Tàu đã bao gồm chặng Hồ Tràm.',
      },
    ],
  },
  {
    slug: 'chon-xe-du-lich-theo-so-nguoi',
    topics: ['chon-xe', 'gia-dinh', 'doan'],
    image: '/images/mpv.jpg',
    imageAlt: 'Xe MPV dùng để minh họa nhóm xe gia đình',
    imageCaption: 'Xe thực tế được xác nhận khi tư vấn.',
    title: 'Chọn xe du lịch theo số người và hành lý',
    description:
      'Từ xe 4 chỗ đến 45 chỗ: cách cân đối quy mô đoàn, hành lý và lịch trình để chọn xe phù hợp.',
    category: 'Kinh nghiệm thuê xe',
    date: '2026-10-08',
    updatedAt: '2026-11-27',
    sections: [
      {
        heading: 'Đếm số khách trước, kiểm tra hành lý sau',
        paragraphs: [
          'Đếm số khách thực đi, rồi gửi số kiện và kích thước món lớn nhất để nhà xe kiểm tra chỗ ngồi cùng khoang đồ. Nếu xếp hết vali và xe đẩy làm thiếu ghế cho khách, hãy hỏi phương án xe lớn hơn và kiểm tra chỗ xe có thể dừng đón.',
        ],
      },
      {
        heading: 'Chọn xe khi đoàn mang nhiều hành lý',
        blocks: [
          {
            type: 'paragraph',
            content: [
              { text: 'Nếu đã thu hẹp còn hai cỡ xe, xem ' },
              { text: 'cách kiểm ghế và kiện lớn khi so xe 7 với 16 chỗ', href: '/kinh-nghiem/chon-xe-7-hay-16-cho-khi-nhieu-hanh-ly' },
              { text: ' trước khi hỏi cùng một lịch cho cả hai phương án.' },
            ],
          },
          {
            type: 'table',
            caption: 'Tình huống minh họa để hỏi đúng xe',
            columns: ['Đoàn và hành lý', 'Xe nên hỏi', 'Chi tiết cần xác nhận'],
            rows: [
              [
                'Hai người, hai vali cỡ vừa',
                [{ text: 'Toyota Camry 4 chỗ', href: '/doi-xe/toyota-camry' }],
                'Gửi kích thước vali nếu còn có túi golf hoặc đồ cồng kềnh.',
              ],
              [
                'Năm khách, bốn vali và một xe đẩy gấp',
                [
                  { text: 'Toyota Innova', href: '/doi-xe/toyota-innova' },
                  { text: ' hoặc ' },
                  { text: 'Kia Carnival', href: '/doi-xe/kia-carnival' },
                ],
                'Gửi cỡ từng vali và kích thước xe đẩy sau khi gấp. Hỏi còn đủ năm ghế cho khách khi xếp hết đồ hay cần chọn xe lớn hơn.',
              ],
              [
                'Mười hai khách có vali riêng',
                [{ text: 'Ford Transit 16 chỗ', href: '/doi-xe/ford-transit' }],
                'Gửi số vali theo kích thước và hỏi khoang chứa của xe dự kiến. So sánh phương án 29 chỗ nếu có nhiều vali lớn.',
              ],
              [
                'Đoàn công ty mang thiết bị sự kiện',
                [
                  { text: 'Xe 29 chỗ', href: '/thue-xe/29-cho' },
                  { text: ' hoặc ' },
                  { text: 'xe 45 chỗ', href: '/thue-xe/45-cho' },
                ],
                'Gửi kích thước kiện lớn nhất, số kiện chung và thông tin nơi xe có thể dừng, quay đầu hoặc đỗ.',
              ],
            ],
          },
          {
            type: 'paragraph',
            content:
              'Hỏi số ghế dành cho khách và cách xếp đồ trên chiếc xe dự kiến phục vụ. Nếu đổi sang xe lớn hơn mà điểm đón nằm trong hẻm, gửi ghim để thống nhất nơi tập kết. Khi có trẻ nhỏ, ghi thêm nhu cầu ghế trẻ em và kích thước xe đẩy sau khi gấp.',
          },
        ],
      },
      {
        heading: 'Lập lịch trình đủ rõ để báo giá',
        blocks: [
          {
            type: 'paragraph',
            content: [
              { text: 'Gửi số khách, hành lý và điểm đón theo ' },
              {
                text: 'mẫu tin nhắn hỏi báo giá thuê xe',
                href: '/kinh-nghiem/thong-tin-can-co-khi-hoi-bao-gia',
              },
              {
                text: '. Với khách sạn trong hẻm hoặc đoàn có nhiều điểm đón, hãy thống nhất điểm tập kết trước. Có thể tra chi phí tham khảo trên ',
              },
              { text: 'bảng giá thuê xe theo tuyến', href: '/bang-gia' },
              { text: '.' },
            ],
          },
        ],
      },
    ],
  },
  {
    slug: 'chuan-bi-thue-xe-cuoi',
    topics: ['xe-cuoi', 'dat-xe'],
    image: '/images/wedding.jpg',
    imageAlt: 'Mercedes-Benz màu bạc minh họa một lựa chọn xe cưới',
    imageCaption: 'Hỏi trước mẫu xe và cách gắn hoa khi chốt lịch.',
    title: 'Những điều cần chuẩn bị khi thuê xe cưới',
    description:
      'Lập lịch xe đón dâu, hẹn giờ lắp hoa, bố trí xe cho hai họ và chốt người liên hệ trong ngày cưới.',
    category: 'Xe cưới',
    date: '2026-10-08',
    updatedAt: '2026-11-27',
    showFirstSectionBeforeImage: true,
    sections: [
      {
        heading: 'Chốt giờ làm lễ rồi xếp các lượt xe',
        paragraphs: [
          'Chốt giờ làm lễ trước, rồi tính ngược giờ xe có mặt để lắp hoa, đón dâu và đến điểm làm lễ. Ghi riêng lịch xe hoa và lịch xe đưa đón hai họ nếu các xe đi khác giờ.',
          'Với mỗi lượt, gửi ghim cổng đón, giờ xe cần có mặt và người báo cho tài xế nếu lịch thay đổi.',
        ],
      },
      {
        heading: 'Trao đổi dòng xe và hoa trang trí',
        paragraphs: [
          'Gửi phong cách lễ cưới, màu xe mong muốn và mẫu hoa tham khảo. Xác nhận bên nào chuẩn bị hoa, thời điểm lắp đặt và chi phí liên quan.',
        ],
        blocks: [
          {
            type: 'paragraph',
            content: [
              { text: 'Nếu đang cân nhắc hai dòng xe, xem cách ' },
              {
                text: 'chọn Mercedes hay Camry theo lịch đón dâu',
                href: '/kinh-nghiem/thue-xe-cuoi-mercedes-hay-camry',
              },
              { text: ' rồi xin ảnh xe dự kiến và xác nhận có xe vào ngày cưới.' },
            ],
          },
        ],
      },
      {
        heading: 'Dự tính xe cho gia đình hai bên',
        paragraphs: [
          'Ngoài xe cô dâu chú rể, gia đình có thể cần xe 7, 16, 29 hoặc 45 chỗ. Lập danh sách số khách và các điểm tập kết để tránh thiếu xe hoặc nhiều lượt đón không cần thiết.',
          'Cuối cùng, thống nhất số giờ thuê, thời gian chờ, phụ phí vượt lịch trình và điều kiện đổi hoặc hủy bằng văn bản.',
        ],
      },
      {
        heading: 'Lịch riêng cho xe hoa và xe chở khách',
        paragraphs: [
          'Nếu lễ lùi giờ, xác định người báo cho bên trang trí và người cập nhật xe chở khách. Hỏi trước xe nào sẽ chờ tại nhà gái, xe nào đi thẳng tới nhà hàng và điều kiện nếu cần thêm thời gian.',
        ],
        blocks: [
          {
            type: 'table',
            caption: 'Thông tin cần chốt với từng xe trong ngày cưới',
            columns: ['Xe', 'Mốc phải chốt', 'Điểm dừng và đầu mối'],
            rows: [
              [
                'Xe hoa',
                'Giờ có mặt để lắp hoa, giờ đón dâu, giờ làm lễ, thời gian chụp ảnh và giờ kết thúc.',
                'Ghim nơi lắp hoa, cổng nhà trai và nhà gái. Chốt người báo tài xế khi lễ hoặc chụp ảnh kéo dài.',
              ],
              [
                'Xe cho hai họ',
                'Giờ gom khách, số người mỗi lượt và giờ cần tới nhà hàng.',
                'Ghim điểm tập kết và cổng trả khách. Nếu đường hẹp, cử người dẫn khách ra chỗ xe dừng đã xác nhận.',
              ],
            ],
          },
          {
            type: 'paragraph',
            content: [
              { text: 'Tham khảo ' },
              { text: 'dịch vụ xe cưới và xe hoa', href: '/xe-cuoi' },
              { text: ' rồi chọn xe đưa đón theo ' },
              {
                text: 'số khách và lượng hành lý',
                href: '/kinh-nghiem/chon-xe-du-lich-theo-so-nguoi',
              },
              {
                text: '. Ví dụ, nếu xe hoa chờ chụp ảnh còn khách cần tới nhà hàng trước, ghi hai giờ xuất phát riêng.',
              },
            ],
          },
          {
            type: 'paragraph',
            content: [
              { text: 'Gửi ngày cưới, giờ làm lễ và các ghim đón trả qua ' },
              { text: 'Zalo', href: contact.zalo },
              { text: '. Nếu cần xe cho hai họ, gửi thêm số người và giờ tập kết của từng lượt.' },
            ],
          },
        ],
      },
    ],
  },
  {
    slug: 'thong-tin-can-co-khi-hoi-bao-gia',
    topics: ['dat-xe', 'chi-phi'],
    image: '/images/sedan.jpg',
    imageAlt: 'Xe sedan minh họa một phương án thuê xe cho nhóm nhỏ',
    imageCaption: 'Xe thực tế được xác nhận khi tư vấn.',
    title: 'Hỏi báo giá thuê xe cần gửi những thông tin gì?',
    description:
      'Thông tin cần chuẩn bị khi hỏi giá thuê xe: lịch đi và về, điểm đón trả, hành lý, số khách và thời gian cần xe chờ.',
    category: 'Lên kế hoạch',
    date: '2026-10-08',
    updatedAt: '2026-11-27',
    showFirstSectionBeforeImage: true,
    sections: [
      {
        heading: 'Thông tin cần chuẩn bị trước khi hỏi giá',
        paragraphs: [
          'Gửi một tin Zalo gồm loại chuyến, ngày giờ, ghim đón và trả, số khách và hành lý để nhà xe chọn phương án. Nếu có lượt về, ghi riêng ngày giờ và ghim đón về, rồi thêm địa chỉ trả khách cuối cùng.',
        ],
        blocks: [
          {
            type: 'list',
            items: [
              'Lịch lượt đi: ngày giờ, điểm đón, điểm trả và thứ tự các điểm ghé.',
              'Số người lớn, trẻ em, số vali và kích thước những kiện khó xếp.',
              'Lịch lượt về nếu có: giờ đón, ghim nơi gặp xe và địa chỉ trả cuối.',
              'Các chặng cần xe chờ hoặc đón lại, kèm giờ dự kiến nếu chưa chốt.',
            ],
          },
          {
            type: 'paragraph',
            content: [
              { text: 'Khi đã có lịch, gửi qua ' },
              { text: 'Zalo Hành Trình Phương Nam', href: contact.zalo },
              { text: '. Nếu đang cân nhắc hai lịch, gửi riêng từng phương án để nhận báo giá tương ứng.' },
            ],
          },
        ],
      },
      {
        heading: 'Thêm thông tin theo loại chuyến',
        paragraphs: [
          'Đón sân bay cần mã chuyến bay, nhà ga nếu đã biết, số hành lý và đầu mối liên hệ. Với chuyến qua đêm, gửi giờ xe cần có mặt từng ngày và địa chỉ lưu trú.',
          'Ví dụ minh họa cho chuyến Vũng Tàu trong ngày. Sáu khách và ba vali, đón tại một điểm ở TP.HCM lúc 06:30, ghé bãi biển và nhà hàng, tập trung về lúc 16:00. Bổ sung ghim điểm đón và điểm trả, đồng thời ghi rõ xe có cần chở từ bãi biển đến nhà hàng hay không.',
        ],
      },
      {
        heading: 'Sau khi gửi lịch, kiểm tra phản hồi',
        blocks: [
          {
            type: 'paragraph',
            content: [
              { text: 'Có thể đối chiếu giá tham khảo trên ' },
              { text: 'bảng giá thuê xe', href: '/bang-gia' },
              { text: '. Khi nhận báo giá, dùng ' },
              {
                text: 'bảng kiểm các khoản phí khi thuê xe có tài xế',
                href: '/kinh-nghiem/thue-xe-co-tai-xe-can-kiem-tra-nhung-khoan-phi-nao',
              },
              {
                text: ' để rà phạm vi phục vụ và khoản tính thêm. Trước khi đặt, yêu cầu xác nhận lại phiên bản lịch trình mới nhất, dòng xe và giờ đón bằng văn bản.',
              },
            ],
          },
        ],
      },
    ],
  },
];
