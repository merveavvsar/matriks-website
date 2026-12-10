import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PressArticleView } from "@/components/kurumsal/press-article";
import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { getPressItem, pressImageUrl, pressItems, pressPath } from "@/lib/basinda-biz";
import { pressArticles } from "@/lib/basinda-biz-detay";

type Params = { slug: string };

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return Object.keys(pressArticles).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const item = getPressItem(slug);
  if (!item) return {};
  const description = pressArticles[slug]?.lead ?? item.excerpt;
  return {
    title: `${item.title} — Basında biz — Matriks`,
    description,
    alternates: { canonical: pressPath(slug) },
    openGraph: { type: "article", title: item.title, description, images: [pressImageUrl(item)] },
  };
}

// Basında biz haber detayı (/kurumsal/basinda-biz/[slug]). Kurumsal sekme sayfalarının düzeninin (dağ, hero, sekmeler;
// app/kurumsal/(sekmeler)/layout.tsx) dışında: haber detayı gibi açık tema, navbar ve footer. Şimdilik yalnızca metni
// taşınmış kayıtlar (lib/basinda-biz-detay.ts)
export default async function PressArticlePage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const item = getPressItem(slug);
  const article = pressArticles[slug];
  if (!item || !article) notFound();

  // Sağ kolondaki diğer haberler: arşivdeki sırayla (yeniden eskiye) bu haber dışındaki ilk beş (haber detayındaki
  // Son Haberler kartının boyuna yakın)
  const more = pressItems.filter((p) => p.slug !== slug).slice(0, 5);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline: item.title,
    description: article.lead ?? item.excerpt,
    image: [pressImageUrl(item)],
    publisher: { "@type": "Organization", name: "Matriks" },
  };

  return (
    <>
      <Navbar />
      <main data-theme="inverse" className="bg-background text-foreground">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <PressArticleView item={item} article={article} more={more} />
      </main>
      <Footer />
    </>
  );
}
