import type { Metadata } from "next";
import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { YouTubeBand } from "@/components/egitim/videolar/video-ui";
import { VideosPage } from "@/components/egitim/videolar/videos-page";

export const metadata: Metadata = {
  title: "Eğitim Videoları — Matriks",
  description:
    "İzleyin, öğrenin, uygulayın. Matriks platformları için adım adım eğitim videoları ve kullanım ipuçları.",
  alternates: { canonical: "/egitim/egitici-videolar" },
};

// Eğitici videolar (/egitim/egitici-videolar; navbar → Eğitim; Figma 6544:929). Açık tema; altta koyu YouTube kanalı
// bandı (Figma 6544:990)
export default function EgiticiVideolarPage() {
  return (
    <>
      <Navbar />
      <main data-theme="inverse" className="bg-background text-foreground">
        <VideosPage />
        <YouTubeBand
          title="Matriks YouTube'da"
          description="Eğitim videoları ve sektörden konuklarla yayınlar kanalımızda. Abone olun, yeni bölümlerden ilk siz haberdar olun."
        />
      </main>
      <Footer />
    </>
  );
}
