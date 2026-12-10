import type { Metadata } from "next";
import { LifeBenefits, LifeBlocks, LifeCta, LifeStat } from "@/components/kariyer/life";
import { KurumsalContent } from "@/components/kurumsal/kurumsal-content";
import { OverviewIntro } from "@/components/kurumsal/overview";
import { KARIYER_BASE, lifeBlocks, lifeIntro, lifeStat } from "@/lib/kariyer";

export const metadata: Metadata = {
  title: "Matriks’te hayat — Kariyer — Matriks",
  description:
    "Hibrit çalışma modeli, yan haklar ve inovasyon programıyla Matriks’te çalışma hayatı. Matriks ailesine katılın.",
  alternates: { canonical: `${KARIYER_BASE}/matrikste-hayat` },
};

// Matriks'te hayat (navbar → Bize Ulaşın → Kariyer). İçerik mevcut matriksdata.com Matriks'te Hayat sayfasından
// (lib/kariyer.ts). Figma tasarımı yok; akış: kapı sahnesinin önünde koyu giriş (Matriks'te biz, Matriks'e bakış'taki
// giriş bileşeni) ve bağlılık rakamı → açık zeminde çalışma hayatı, yan haklar ve Açık pozisyonlar çağrısı.
// Fotoğraf yok (Kurumsal sayfaları gibi); mevcut sitedeki ofis fotoğrafları istenirse eklenebilir
export default function LifePage() {
  return (
    <KurumsalContent>
      {/* Kapı sahnesine yer: metin gelmeden önce kapı açılır ve kamera içinden geçer (components/kariyer/door-scene.tsx) */}
      <div aria-hidden="true" className="h-[90vh] motion-reduce:hidden" />
      <OverviewIntro title={lifeIntro.title} paragraphs={lifeIntro.paragraphs} />
      <LifeStat {...lifeStat} />
      <div data-scene-end />
      <div data-theme="inverse" className="bg-background">
        <LifeBlocks title="Matriks’te çalışmak" items={lifeBlocks} />
        <LifeBenefits title="Sana sunduklarımız" />
        <LifeCta
          title="Matriks ailesine katıl"
          description="Açık pozisyonlarımızı incele, yeni ilanlardan haberdar ol ya da özgeçmişini bize gönder."
          href={`${KARIYER_BASE}/acik-pozisyonlar`}
          label="Açık pozisyonlar"
        />
      </div>
    </KurumsalContent>
  );
}
