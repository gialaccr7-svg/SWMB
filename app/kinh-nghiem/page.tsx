import { articlePath } from '@/lib/paths';
import { PageBanner } from '@/components/page-banner';
import { listArticles } from '@/lib/services/article-service';
import { seo } from '@/lib/seo';
export const metadata = seo(
  'Kinh nghiệm thuê xe du lịch & xe cưới',
  'Hướng dẫn chọn xe, chuẩn bị thuê xe cưới và hỏi báo giá theo lịch trình.',
  '/kinh-nghiem',
);
export default function Blog() {
  const grouped = Map.groupBy(listArticles(), (article) => article.category);
  const categories = [...grouped.entries()];
  return (
    <main id="main">
      <PageBanner
        title="Kinh nghiệm thuê xe có tài xế từ TP.HCM"
        description="Cách chọn xe theo số khách và hành lý, xếp lịch đi tỉnh, đón sân bay và kiểm tra báo giá trước khi đặt."
      />
      <section className="section container">
        <nav aria-label="Chủ đề kinh nghiệm" className="route-guides">
          {categories.map(([category], index) => (
            <a key={category} href={`#chu-de-${index + 1}`}>
              {category}
            </a>
          ))}
        </nav>
        {categories.map(([category, guides], index) => (
          <section key={category} aria-labelledby={`chu-de-${index + 1}`}>
            <h2 className="route-heading" id={`chu-de-${index + 1}`}>
              {category}
            </h2>
            <div className="editorial-grid">
              {guides.map((guide) => (
                <article className="editorial-card" key={guide.slug}>
                  <h3>
                    <a href={articlePath(guide.slug)}>{guide.title}</a>
                  </h3>
                  <p>{guide.description}</p>
                </article>
              ))}
            </div>
          </section>
        ))}
      </section>
    </main>
  );
}
