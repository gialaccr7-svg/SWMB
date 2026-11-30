import { PageBanner } from '@/components/page-banner';
import { PriceLookup } from '@/components/price-lookup';
import { PriceNotes } from '@/components/price-notes';
import { StructuredData } from '@/components/structured-data';
import { type RegionalRoute } from '@/lib/content/regional-routes';
import { destinationPath } from '@/lib/content/destinations';
import { routePrices, priceSeats, formatPrice, priceFor } from '@/lib/pricing';
import { absoluteUrl, site } from '@/lib/site';
import { breadcrumbSchema } from '@/lib/seo';
import { listArticles } from '@/lib/services/article-service';
import { articlePath } from '@/lib/paths';

export function RegionalRoutePage({ route }: { route: RegionalRoute }) {
  const rows = route.priceIds.map((id) => {
    const row = routePrices.find((entry) => entry.id === id);
    if (!row) throw new Error(`Missing price row: ${id}`);
    return row;
  });
  const path = destinationPath(route.slug);
  const title = `Thuê xe từ TP.HCM đi ${route.name} có tài xế`;
  const mainRow = rows[0];
  const related = listArticles()
    .filter((item) => item.topics?.includes(route.slug))
    .slice(0, 3);
  return (
    <main id="main">
      <PageBanner
        title={title}
        description={route.intro}
        parent={{ title: 'Thuê xe đi tỉnh', href: '/thue-xe-di-tinh' }}
      >
        <div className="route-price-summary" data-route-price={mainRow.id}>
          <p>
            <strong>
              {mainRow.destination} · {mainRow.duration} · định mức {mainRow.km} km
            </strong>
          </p>
          <ul>
            {priceSeats.map((seats) => (
              <li key={seats}>
                <a href={`/thue-xe/${seats}-cho`}>
                  Xe {seats} chỗ: {formatPrice(priceFor(mainRow, seats))}
                </a>
              </li>
            ))}
          </ul>
          <p>
            Giá tham khảo theo dòng trong bảng. Gửi ghim và lịch sử dụng để xác nhận giá chuyến thực
            tế.
          </p>
          <a className="button" href={site.zalo} target="_blank" rel="noopener noreferrer">
            Gửi lịch đi {route.name} qua Zalo
          </a>
        </div>
      </PageBanner>
      <StructuredData
        data={breadcrumbSchema([
          { name: 'Trang chủ', path: '/' },
          { name: 'Thuê xe đi tỉnh', path: '/thue-xe-di-tinh' },
          { name: route.name, path },
        ])}
      />
      <StructuredData
        data={{
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: title,
          url: absoluteUrl(path),
          description: route.intro,
          provider: { '@type': 'Organization', '@id': `${site.origin}/#organization` },
        }}
      />
      <section className="section container">
        <h2 className="route-heading">Bảng giá theo điểm trả và cỡ xe</h2>
        <PriceLookup rows={rows} currentRoute={route.slug} />
        <PriceNotes />
        <article className="article-layout">
          <h2>Chốt điểm trả và lịch xe</h2>
          <p>{route.advice}</p>
          <h2>Thông tin gửi khi hỏi giá</h2>
          <ul>
            <li>Ngày đi, giờ đón và ghim đón tại TP.HCM.</li>
            <li>Ghim trả, các điểm ghé theo thứ tự, thời gian chờ và lịch về nếu có.</li>
            <li>Số khách, số vali, kiện lớn và đầu mối liên hệ.</li>
          </ul>
          <p>
            Đọc <a href="/thue-xe-di-tinh">cách chọn lịch một chiều, khứ hồi hoặc nhiều ngày</a> và{' '}
            <a href="/bang-gia">tra bảng giá đầy đủ</a> nếu điểm trả của bạn ở địa bàn lân cận.
          </p>
          {related.length > 0 && (
            <>
              <h2>Kinh nghiệm xếp lịch cho tuyến này</h2>
              <ul>
                {related.map((item) => (
                  <li key={item.slug}>
                    <a href={articlePath(item.slug)}>{item.title}</a>
                  </li>
                ))}
              </ul>
            </>
          )}
        </article>
      </section>
    </main>
  );
}
