import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BlogPage } from "@/components/egitim/blog/blog-page";
import { TryMatriksSection } from "@/components/egitim/blog/try-matriks";
import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { featuredSlug, getPost, latestPosts, popularPosts } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Matriks Blog — Matriks",
  description:
    "Piyasaları daha iyi anlamak için teknik ve temel analiz rehberleri, yatırım stratejileri ve Matriks platformlarına dair ipuçları.",
  alternates: { canonical: "/egitim/blog" },
};

// Matriks Blog sayfası (/egitim/blog; Figma "Eğitim / Blog" 6446:8). Açık tema; altta koyu "Matriks'i deneyin" bölümü
// (Figma 6655:2426). Figma'daki gizli "Section: Bülten" bölümü yok (kullanıcı isteği)
export default function BlogIndexPage() {
  const featured = getPost(featuredSlug);
  if (!featured) notFound();

  return (
    <>
      <Navbar />
      <main data-theme="inverse" className="bg-background text-foreground">
        <BlogPage
          featured={featured}
          popular={popularPosts()}
          posts={latestPosts().filter((p) => p.slug !== featuredSlug)}
        />
        <TryMatriksSection />
      </main>
      <Footer />
    </>
  );
}
