import { BentoGrid } from "@/components/ui/bento-grid";
import { BentoCard } from "@/components/ui/bento-grid-utils/bento-card";
import {
  AlgoFlowDemo,
  CalculationDemo,
  CmsDemo,
  DataFeedDemo,
  FxTraderDemo,
  MobileSdkDemo,
  OmsDemo,
  ProductDevDemo,
} from "@/components/ui/bento-grid-utils/demo-cards";
import { cn } from "@/lib/utils";

// TODO: Açıklamalar ve linkler geçici. Linkler navbar'daki Kurumsal Çözümler ile aynı.
// Yerleşim (12 sütun): 4-4-4 / 7-5 / 4-4-4
export function CorporateProducts({ className }: { className?: string }) {
  return (
    <section id="kurumsal-urunler" data-theme="inverse" className={cn("bg-background text-foreground", className)}>
      <div className="mx-auto w-full max-w-[1280px] px-(--container-padding)">
        {/* Ortalanmış başlık; alt metin 16px, masaüstünde tek satır */}
        <div className="mb-12 flex flex-col items-center gap-4 text-center md:mb-16">
          <h2 className="text-[44px] leading-[1.1] text-foreground">Kurumsal Çözümler</h2>
          <p className="max-w-[420px] text-base leading-relaxed text-foreground-secondary md:max-w-none md:whitespace-nowrap">
            Aracı kurumlar ve bankalar için ölçeklenebilir veri ve teknoloji altyapısı.
          </p>
        </div>

        <BentoGrid className="max-w-none gap-5 lg:grid-cols-12">
          <BentoCard
            title="Veri ve İçerik Sağlayıcı Servisler"
            description="Gerçek zamanlı piyasa verisi ve finansal içerik, sistemlerinize tek noktadan."
            // Ortak sayfa kalktı (ürünler ayrı sayfalar); kart ilk ürüne gider
            href="/urunler/matriks-analist"
          >
            <DataFeedDemo />
          </BentoCard>
          <BentoCard
            title="Ürün Geliştirme"
            description="Kurumunuzun ihtiyaçlarına özel finansal yazılım ve platformlar."
            href="#urun-gelistirme"
          >
            <ProductDevDemo />
          </BentoCard>
          <BentoCard
            title="Algoritmik İşlem Platformları"
            description="Sinyalden emre, stratejilerinizi kurumsal ölçekte otomatik çalıştırın."
            href="#algoritmik-islem-platformlari"
          >
            <AlgoFlowDemo />
          </BentoCard>

          <BentoCard
            colSpan={7}
            title="İçerik Yönetim Sistemi"
            description="Haber, analiz ve duyuruları tek panelden hazırlayın; web, mobil ve terminalde aynı anda yayınlayın."
            href="/urunler/icerik-yonetim-sistemi"
          >
            <CmsDemo />
          </BentoCard>
          <BentoCard
            colSpan={5}
            title="OMS Ürünleri"
            description="Emirleri tek ekrandan yönetin, iletin ve anlık takip edin."
            href="#oms-urunleri"
          >
            <OmsDemo />
          </BentoCard>

          <BentoCard
            title="Mobil SDK"
            description="Mobil uygulamalarınıza hazır finans bileşenleri ekleyin."
            href="/urunler/kurum-markali-uygulamalar#mobil-sdk"
          >
            <MobileSdkDemo />
          </BentoCard>
          <BentoCard
            title="Veri Hesaplama ve Yayınlama Hizmetleri"
            description="Endeks, gösterge ve türev verileri hesaplayıp yayınlayın."
            href="#veri-hesaplama-ve-yayinlama-hizmetleri"
          >
            <CalculationDemo />
          </BentoCard>
          <BentoCard
            title="FX Trader"
            description="Döviz piyasalarında hızlı fiyatlama ve tek tıkla işlem."
            href="#fx-trader"
          >
            <FxTraderDemo />
          </BentoCard>
        </BentoGrid>
      </div>
    </section>
  );
}
