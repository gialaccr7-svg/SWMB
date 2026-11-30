import { PageBanner } from '@/components/page-banner';
import { StructuredData } from '@/components/structured-data';
import { breadcrumbSchema, seo } from '@/lib/seo';
import { destinationPath } from '@/lib/content/destinations';
import { site } from '@/lib/site';

const path = '/thue-xe-di-tinh';
const title = 'Thuê xe đi tỉnh từ TP.HCM có tài xế';
const description =
  'Chọn điểm đến từ TP.HCM, xem tuyến xe 4–45 chỗ và gửi lịch một chiều, khứ hồi hoặc nhiều ngày để hỏi giá theo chuyến.';

type Area = { name: string; slug?: string; note?: string };
const regions: { name: string; areas: Area[] }[] = [
  {
    name: 'Duyên hải',
    areas: [
      { name: 'Đà Nẵng', note: 'Gửi lịch đường dài và cỡ xe để hỏi' },
      { name: 'Quảng Nam', note: 'Gửi ghim Hội An hoặc Tam Kỳ để hỏi' },
      { name: 'Quảng Ngãi', note: 'Gửi ghim điểm trả hoặc cảng để hỏi' },
      { name: 'Bình Định', note: 'Gửi ghim Quy Nhơn hoặc Nhơn Hội để hỏi' },
      { name: 'Phú Yên', note: 'Gửi ghim Tuy Hòa hoặc Sông Cầu để hỏi' },
      { name: 'Khánh Hòa', slug: 'nha-trang', note: 'Nha Trang' },
      { name: 'Ninh Thuận', slug: 'phan-rang', note: 'Phan Rang' },
      { name: 'Bình Thuận', slug: 'mui-ne', note: 'Mũi Né – Phan Thiết' },
    ],
  },
  {
    name: 'Tây Nguyên',
    areas: [
      { name: 'Kon Tum', slug: 'kon-tum' },
      { name: 'Gia Lai', slug: 'pleiku', note: 'Pleiku' },
      { name: 'Đắk Lắk', slug: 'buon-ma-thuot', note: 'Buôn Ma Thuột' },
      { name: 'Đắk Nông', slug: 'gia-nghia', note: 'Gia Nghĩa' },
      { name: 'Lâm Đồng', slug: 'da-lat', note: 'Đà Lạt' },
    ],
  },
  {
    name: 'Đông Nam Bộ',
    areas: [
      { name: 'Bình Phước', slug: 'dong-xoai', note: 'Đồng Xoài' },
      { name: 'Bình Dương', slug: 'thu-dau-mot', note: 'Thủ Dầu Một' },
      { name: 'Đồng Nai', slug: 'bien-hoa', note: 'Biên Hòa' },
      { name: 'Tây Ninh', slug: 'tay-ninh' },
      { name: 'Bà Rịa – Vũng Tàu', slug: 'vung-tau', note: 'Vũng Tàu' },
    ],
  },
  {
    name: 'Miền Tây',
    areas: [
      { name: 'Long An', slug: 'tan-an', note: 'Tân An' },
      { name: 'Tiền Giang', slug: 'my-tho', note: 'Mỹ Tho' },
      { name: 'Bến Tre', slug: 'ben-tre' },
      { name: 'Vĩnh Long', slug: 'vinh-long' },
      { name: 'Trà Vinh', slug: 'tra-vinh' },
      { name: 'Đồng Tháp', slug: 'cao-lanh', note: 'Cao Lãnh' },
      { name: 'An Giang', slug: 'chau-doc', note: 'Châu Đốc' },
      { name: 'Kiên Giang', slug: 'rach-gia', note: 'Rạch Giá' },
      { name: 'Cần Thơ', slug: 'can-tho' },
      { name: 'Hậu Giang', slug: 'vi-thanh', note: 'Vị Thanh' },
      { name: 'Sóc Trăng', slug: 'soc-trang' },
      { name: 'Bạc Liêu', slug: 'bac-lieu' },
      { name: 'Cà Mau', slug: 'ca-mau' },
    ],
  },
];

export const metadata = seo(title, description, path);

export default function TripDirectoryPage() {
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
          { name: 'Thuê xe đi tỉnh', path },
        ])}
      />
      <div className="container">
        <article className="article-layout">
          <h2>Chọn điểm đến</h2>
          <p>
            Danh mục dùng tên địa bàn trước sắp xếp để bạn dễ dò bảng giá. Khi gửi yêu cầu, ghi địa
            chỉ hiện tại và ghim chính xác của từng điểm đón trả.
          </p>
          {regions.map(({ name, areas }) => (
            <section key={name}>
              <h3>{name}</h3>
              <ul>
                {areas.map((area) => (
                  <li key={area.name}>
                    {area.slug ? (
                      <a href={destinationPath(area.slug)}>
                        {area.name}
                        {area.note && ` · ${area.note}`}
                      </a>
                    ) : (
                      <>
                        {area.name} · {area.note}
                      </>
                    )}
                  </li>
                ))}
              </ul>
            </section>
          ))}
          <h2>Chọn một chiều, khứ hồi hoặc giữ xe nhiều ngày</h2>
          <ul>
            <li>Một chiều: gửi ghim đón tại TP.HCM, ghim trả và các điểm ghé trên đường.</li>
            <li>
              Khứ hồi: ghi thêm ngày, giờ, ghim đón về và điểm trả cuối. Nếu đoàn chưa chốt giờ, cho
              biết khung dự kiến.
            </li>
            <li>
              Nhiều ngày: gửi riêng các lượt sử dụng theo từng ngày, nơi nghỉ, vị trí đỗ, và những
              lúc chỉ cần hẹn xe quay lại.
            </li>
          </ul>
          <p>
            Nếu nối tàu hoặc phà, ghi bến trả khách trên đất liền và giờ cần có mặt theo xác nhận
            của nhà tàu. Tra <a href="/bang-gia">bảng giá theo điểm trả và cỡ xe</a> hoặc xem{' '}
            <a href="/kinh-nghiem/thue-xe-nhieu-ngay-giu-xe-hay-hen-don-ve">
              cách so phương án giữ xe và hẹn lượt về
            </a>
            .
          </p>
          <a className="button" href={site.zalo} target="_blank" rel="noopener noreferrer">
            Gửi lịch đi tỉnh qua Zalo
          </a>
        </article>
      </div>
    </main>
  );
}
