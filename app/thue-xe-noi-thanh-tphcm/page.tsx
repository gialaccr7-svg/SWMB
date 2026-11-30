import { ArticleContent } from '@/components/article-content';
import { PageBanner } from '@/components/page-banner';
import { StructuredData } from '@/components/structured-data';
import { breadcrumbSchema, seo } from '@/lib/seo';
import { formatPrice, priceFor, priceSeats, routePrices } from '@/lib/pricing';
import { site } from '@/lib/site';

const path = '/thue-xe-noi-thanh-tphcm';
const title = 'Thuê xe nội thành TP.HCM có tài xế theo giờ';
const description =
  'So giá hai gói 4 giờ/50 km và 8 giờ/100 km theo 5 cỡ xe. Gửi giờ đón, các điểm ghé và thời gian chờ để nhận báo giá tại TP.HCM.';
const packages = [
  { id: 'ho-chi-minh-city-tour-4tieng-50km', label: '4 giờ / 50 km' },
  { id: 'ho-chi-minh-city-tour-8tieng-100km', label: '8 giờ / 100 km' },
];

export const metadata = seo(title, description, path);

export default function CityRentalPage() {
  const rows = packages.map(({ id, label }) => {
    const route = routePrices.find((row) => row.id === id);
    if (!route) throw new Error(`Missing City tour price: ${id}`);
    return [label, ...priceSeats.map((seats) => formatPrice(priceFor(route, seats)))];
  });
  return (
    <main id="main">
      <PageBanner
        title={title}
        description={description}
        parent={{ title: 'Dịch vụ', href: '/dich-vu' }}
      />
      <StructuredData
        data={breadcrumbSchema([
          { name: 'Trang chủ', path: '/' },
          { name: 'Dịch vụ', path: '/dich-vu' },
          { name: 'Thuê xe nội thành', path },
        ])}
      />
      <div className="container">
        <article className="article-layout">
          <h2>Giá tham khảo theo gói và cỡ xe</h2>
          <ArticleContent
            blocks={[
              {
                type: 'table',
                caption: 'Hai gói City tour theo bảng giá ngày 24/10/2026',
                columns: ['Gói', ...priceSeats.map((seats) => `${seats} chỗ`)],
                rows,
              },
            ]}
          />
          <p>
            Giá theo chuyến trong định mức ghi trên từng gói. Gửi ghim để xác nhận phạm vi, mốc tính
            giờ, cách tính km, giờ chờ và các khoản đã gồm. Lượt sân bay, Củ Chi và Cần Giờ có dòng
            riêng trong <a href="/bang-gia">bảng giá</a>. Lịch có điểm ngoài phạm vi cần báo lại
            theo hành trình.
          </p>
          <h2>Chọn gói bằng lịch đón, chờ và trả khách</h2>
          <p>
            Ví dụ, đoàn tham quan đón lúc 13:00, ghé bảo tàng và ăn tối, rồi muốn trả lúc 19:00. Gửi
            giờ cùng ghim từng điểm để kiểm gói 8 giờ và định mức km. Nếu chỉ cần đưa đi và đón về,
            hãy xin giá hai lượt để so với giữ xe trong lúc dừng.
          </p>
          <p>
            Xem{' '}
            <a href="/kinh-nghiem/chon-goi-thue-xe-noi-thanh-4-hay-8-gio">
              cách tính giờ và km để chọn gói 4 hay 8 giờ
            </a>
            .
          </p>
          <p>
            Nếu ghé nhiều địa chỉ, ghi giờ bắt buộc có mặt và giờ dự kiến rời từng điểm. Chọn người
            báo lại cho tài xế khi lịch kéo dài. Xem{' '}
            <a href="/kinh-nghiem/xe-4-cho-di-hop-nhieu-diem">mẫu xếp lịch họp nhiều điểm</a>.
          </p>
          <h2>Gửi lịch để nhận giá</h2>
          <p>
            Nhắn ngày đi, giờ đón và kết thúc, ghim từng điểm, số khách, hành lý và thời gian dừng.
            Hỏi rõ chỗ đỗ, phí bãi và cách xác nhận nếu phát sinh ngoài lịch.
          </p>
          <a className="button" href={site.zalo} target="_blank" rel="noopener noreferrer">
            Hỏi giá xe nội thành qua Zalo
          </a>
        </article>
      </div>
    </main>
  );
}
