import type { Metadata } from "next";
import { CandidatePrivacy, CareerChannels, PositionList, PositionsEmpty } from "@/components/kariyer/positions";
import { KurumsalContent } from "@/components/kurumsal/kurumsal-content";
import { candidatePrivacy, careerChannels, KARIYER_BASE, openPositions, samplePositions } from "@/lib/kariyer";

export const metadata: Metadata = {
  title: "Açık pozisyonlar — Kariyer — Matriks",
  description: "Matriks’teki açık pozisyonlar. Yeni ilanlarımızı LinkedIn ve Kariyer.net’te takip edin, özgeçmişinizi gönderin.",
  alternates: { canonical: `${KARIYER_BASE}/acik-pozisyonlar` },
};

// Açık pozisyonlar (navbar → Bize Ulaşın → Kariyer). Bilinçli olarak sade: kapı sahnesi yok, hareket yalnızca sekme
// geçişi. Açık zeminde: ilan listesi ya da (ilan yokken, mevcut sitedeki durum) boş durum → başvuru ve takip kanalları
// (e-posta, LinkedIn, Kariyer.net; form yok) → KVKK notu.
// ?ornek: ilanlı görünümü örnek ilanlarla gösterir (tasarım incelemesi için; gerçek ilan yokken)
export default async function PositionsPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const preview = "ornek" in (await searchParams);
  const positions = preview && openPositions.length === 0 ? samplePositions : openPositions;
  return (
    <KurumsalContent>
      <div data-scene-end />
      <div data-theme="inverse" className="bg-background px-(--container-padding) py-16 text-foreground md:py-20 lg:py-[120px]">
        <div className="mx-auto flex max-w-[1080px] flex-col gap-12 md:gap-16">
          {positions.length > 0 ? (
            <section aria-labelledby="kariyer-ilanlar" className="flex flex-col gap-4">
              <h2 id="kariyer-ilanlar" className="text-[24px] leading-[30px] font-semibold tracking-[-0.5px] md:text-[30px] md:leading-[38px]">
                Açık pozisyonlar <span className="text-foreground-muted tabular-nums">({positions.length})</span>
              </h2>
              <PositionList items={positions} />
            </section>
          ) : (
            <PositionsEmpty
              title="Şu anda açık pozisyonumuz bulunmuyor"
              description="Yeni ilanlarımızı LinkedIn ve Kariyer.net’te yayımlıyoruz. Bizi takip ederek ilanlardan ilk sen haberdar olabilir, özgeçmişini şimdiden bize gönderebilirsin."
            />
          )}
          <div className="flex flex-col gap-6">
            <CareerChannels title="Başvuru ve ilan takibi" items={careerChannels} />
            <CandidatePrivacy {...candidatePrivacy} />
          </div>
        </div>
      </div>
    </KurumsalContent>
  );
}
