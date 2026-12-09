import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BlogArticleView } from "@/components/egitim/blog/blog-article";
import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { blogPath, blogSlugs, getPost, isoDate } from "@/lib/blog";

type Params = { slug: string };

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return blogSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const p = getPost((await params).slug);
  if (!p) return {};
  const description = p.lead ?? p.summary;
  return {
    title: `${p.title} — Matriks Blog`,
    description,
    alternates: { canonical: blogPath(p.slug) },
    openGraph: {
      type: "article",
      title: p.title,
      description,
      images: [p.cover ?? p.image],
      publishedTime: isoDate(p.date),
    },
  };
}

// Blog detayı (/egitim/blog/[slug]; Figma "Eğitim / Blog Detay" 6448:523): Matriks Blog sayfasıyla aynı açık tema
export default async function BlogPostPage({ params }: { params: Promise<Params> }) {
  const p = getPost((await params).slug);
  if (!p) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: p.title,
    description: p.lead ?? p.summary,
    datePublished: isoDate(p.date),
    image: [p.cover ?? p.image],
    author: { "@type": "Organization", name: "Matriks" },
  };

  return (
    <>
      <Navbar />
      <main data-theme="inverse" className="bg-background text-foreground">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <BlogArticleView post={p} />
      </main>
      <Footer />
    </>
  );
}
