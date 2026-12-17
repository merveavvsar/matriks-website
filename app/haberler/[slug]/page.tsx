import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { NewsArticleView } from "@/components/news/news-article";
import { articlePath, articleSlugs, getArticle } from "@/lib/news-article";

type Params = { slug: string };

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return articleSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const a = getArticle((await params).slug);
  if (!a) return {};
  return {
    title: `${a.title} — Matriks Haber`,
    description: a.lead,
    alternates: { canonical: articlePath(a) },
    openGraph: {
      type: "article",
      title: a.title,
      description: a.lead,
      images: [a.image.src],
      publishedTime: a.publishedIso,
    },
  };
}

// Haber detayı (/haberler/[slug]; Matriks Haber sayfasındaki her haberin detayı): Matriks Haber sayfasıyla aynı açık tema
// Zemin soluk (Background Secondary, #fafafa; Figma güncellemesi, 2026-12-10; önce beyaz)
export default async function ArticlePage({ params }: { params: Promise<Params> }) {
  const a = getArticle((await params).slug);
  if (!a) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline: a.title,
    description: a.lead,
    datePublished: a.publishedIso,
    image: [a.image.src],
    author: { "@type": "Organization", name: a.author.name },
  };

  return (
    <>
      {/* Navbar zemini sayfayla aynı soluk zemin (Figma güncellemesi, 2026-12-10) */}
      <Navbar muted="zemin" />
      <main data-theme="inverse" className="bg-background-secondary text-foreground">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <NewsArticleView article={a} />
      </main>
      <Footer />
    </>
  );
}
