import type { Metadata } from "next";
import { KurumsalContent } from "@/components/kurumsal/kurumsal-content";
import { OverviewFirsts, OverviewIntro, OverviewServices } from "@/components/kurumsal/overview";
import { overviewFirsts, overviewIntro, overviewServices } from "@/lib/matrikse-bakis";

export const metadata: Metadata = {
  title: "Matriks’e bakış — Matriks",
  description:
    "2003’ten bu yana finansal veri ve teknoloji: Matriks’in hikâyesi, Türkiye’nin ilkleri ve hizmetleri.",
  alternates: { canonical: "/kurumsal/matrikse-bakis" },
};

// Matriks'e bakış (navbar → Bize Ulaşın → Kurumsal → Matriks'e bakış). İçerik yalnızca mevcut matriksdata.com
// Matriks'e Bakış sayfasındakiler (lib/matrikse-bakis.ts): Kısaca Matriks, Türkiye'nin ilkleri, hizmetler.
// Rakamlarla Matriks bölümü ve enerji opsiyonları ilki ekip incelemesiyle kaldırıldı; hizmet başlık ve metinleri
// Figma yorumlarından (2026-12-07).
// Figma tasarımı yok; akış koyu (dağ sahnesi: hero + Kısaca Matriks) → koyu (ilkler) → açık (hizmetler), diğer sayfalardaki gibi
// bölüm bazında data-theme ile. Slogan kullanıcının isteğiyle eklendi.
// Navbar koyu (Veri servisleri sayfasındaki gibi; app/kurumsal/(sekmeler)/layout.tsx)
export default function OverviewPage() {
  return (
    // Navbar, dağ sahnesi, hero (slogan ve sekmeler) ve footer ortak düzende (app/kurumsal/(sekmeler)/layout.tsx)
    <KurumsalContent>
      {/* Kısaca Matriks dağın önünde; dağa yaklaşma bu bölümün sonunda tamamlanır */}
      <OverviewIntro title={overviewIntro.title} paragraphs={overviewIntro.paragraphs} />
      <div data-scene-end />
      <OverviewFirsts title="Matriks ile Türkiye’nin ilkleri" items={overviewFirsts} />
      <div data-theme="inverse" className="bg-background">
        <OverviewServices
          title="Uçtan uca finansal teknoloji çözümleri"
          description="Veriyi toplamaktan yatırımcının ekranına ulaştırmaya kadar her adımı kendi teknolojimizle yönetiyoruz."
          items={overviewServices}
        />
      </div>
    </KurumsalContent>
  );
}
