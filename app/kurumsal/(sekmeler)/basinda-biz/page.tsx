import type { Metadata } from "next";
import { KurumsalContent } from "@/components/kurumsal/kurumsal-content";
import { PressArchive, PressFeatured } from "@/components/kurumsal/press";
import { basindaBizIntro, pressItems } from "@/lib/basinda-biz";

export const metadata: Metadata = {
  title: "Basında biz — Matriks",
  description: "Matriks hakkında yazılı ve görsel basında çıkan haber, röportaj ve bildirimler.",
  alternates: { canonical: "/kurumsal/basinda-biz" },
};

// Basında biz (navbar → Bize Ulaşın → Kurumsal → Basında biz). İçerik mevcut matriksdata.com Basında Biz sayfasından
// (lib/basinda-biz.ts). Figma tasarımı yok; Matriks'e bakış ile aynı akış: dağın önünde koyu bölüm (başlık ve en yeni
// haber) → açık zeminde arşiv. Navbar, dağ sahnesi, hero ve footer ortak düzende (app/kurumsal/(sekmeler)/layout.tsx)
export default function PressPage() {
  const [latest, ...rest] = pressItems;
  return (
    <KurumsalContent>
      <PressFeatured title={basindaBizIntro.title} description={basindaBizIntro.description} item={latest} />
      <div data-scene-end />
      <div data-theme="inverse" className="bg-background">
        <PressArchive title="Haberler ve röportajlar" items={rest} />
      </div>
    </KurumsalContent>
  );
}
