import type { Metadata } from "next";
import { Footer } from "@/components/layout/footer";
import { AssetCards, type AssetCard } from "@/components/iqx/asset-cards";
import { FaqSection } from "@/components/shared/faq-section";
import { DownloadSection } from "@/components/iqx/download-section";
import { FeatureScroll, type Feature } from "@/components/iqx/feature-scroll";
import { IqxHero, type StoreLink } from "@/components/iqx/iqx-hero";
import { PortfolioSection } from "@/components/iqx/portfolio-section";
import { Navbar } from "@/components/layout/navbar";
import { SmoothScroll } from "@/components/layout/smooth-scroll";
import { faqs } from "@/lib/faqs";

export const metadata: Metadata = {
  title: "IQx — Matriks",
  description: "Yeni nesil yatırım deneyimi IQx: gerçek zamanlı veri, grafikler ve haberler tek ekranda.",
  alternates: { canonical: "/urunler/iqx" },
};

const ASSETS = "/images/iqx/assets";

// Varlıklar (Figma 5335:12708): başlık, görseller ve ikonlar Figma'dan. TODO: 4. kartın açıklaması geçici (Figma'da 3.
// kartla aynı)
const assets: AssetCard[] = [
  {
    label: "Borsa İstanbul",
    title: "Piyasalardaki hisseleri ve endeksleri keşfet",
    image: `${ASSETS}/borsa-istanbul.png`,
    icon: `${ASSETS}/icon-chart.svg`,
    iconSize: { width: 17.5, height: 11.67 },
  },
  {
    label: "Global Piyasalar",
    title: "Küresel piyasalardaki gelişmeleri keşfet",
    image: `${ASSETS}/global.jpg`,
    icon: `${ASSETS}/icon-globe.svg`,
  },
  {
    label: "Yatırım Fonları",
    title: "Yatırım fonlarını keşfet, incele ve karşılaştır",
    image: `${ASSETS}/fonlar.png`,
    icon: `${ASSETS}/icon-funds.svg`,
  },
  {
    label: "VİOP, Varant ve fazlası...",
    title: "Vadeli işlemleri, varantları ve diğer araçları takip et",
    image: `${ASSETS}/viop.png`,
    icon: `${ASSETS}/icon-file.svg`,
  },
];

const FEATURES = "/images/iqx/features";

// Öne çıkan özellikler (Figma 5681:78721; koyu son adım 5688:80107): metinler, ekranlar ve ikonlar Figma'dan. Başlığın
// soluk kısımları muted. Son adımda bölüm koyu temaya döner, telefonda açık temalı ekran görünür
const features: Feature[] = [
  {
    eyebrow: "Yapay zeka desteği",
    title: [{ text: "Karmaşık verileri yapay zekâ " }, { text: "senin için yorumlasın", muted: true }],
    right: {
      kind: "list",
      text: "IQx'in gelişmiş yapay zekâ altyapısı;\nteknik görünümden kurumsal hareketlere, haber etkisinden bildirimlere kadar analizi saniyeler içinde hazırlar.",
      items: [
        { icon: `${FEATURES}/icons/pie-chart.svg`, label: "Hissenin yapay zeka skoru", mask: true },
        { icon: `${FEATURES}/icons/file.svg`, label: "Haberin yapay zeka özeti", mask: true },
        // Figma'da "Qodi(yapay zeka motoru)"; parantez öncesine boşluk eklendi
        { icon: `${FEATURES}/icons/qodi.svg`, label: "Qodi (yapay zeka motoru) bağlantısı" },
      ],
    },
    screen: `${FEATURES}/screen-ai.jpg`,
    phoneTop: -29,
  },
  {
    eyebrow: "Gelişmiş analizler",
    title: [{ text: "Gerçek zamanlı grafikler, ", muted: true }, { text: "derinlemesine analiz" }],
    right: {
      kind: "qr",
      text: "Derinlik analizi, aracı kurum dağılımı ve takas dağılımı gibi profesyonel analizlerle piyasanın derinlerine inin.",
    },
    screen: `${FEATURES}/screen-derinlik.jpg`,
    phoneTop: -201,
  },
  {
    // Figma'da "Kişiselleştirebilir"; doğru yazımı "Kişiselleştirilebilir"
    eyebrow: "Kişiselleştirilebilir ekranlar",
    title: [{ text: "Güne buradan başla; ", muted: true }, { text: "listen, haberler ve gündem" }],
    right: {
      kind: "qr",
      text: "IQx, widget tabanlı yapısıyla yatırım deneyiminizi tamamen kişiselleştirmenizi sağlar.\n\nAna ekranınızı istediğiniz gibi düzenleyebilir, takip ettiğiniz varlıkları ön plana çıkarabilir ve size özel yatırım ekranınızı oluşturabilirsiniz.",
    },
    screen: `${FEATURES}/screen-sayfam.jpg`,
    // Koyu temada telefonda açık temalı ekran (Figma 5688:80107)
    invertedScreen: `${FEATURES}/screen-sayfam-light.jpg`,
    phoneTop: -12,
  },
];

// TODO: Mağaza linkleri geçici
const STORES: StoreLink[] = [
  { store: "app-store", href: "#app-store" },
  { store: "google-play", href: "#google-play" },
];

// IQx ürün sayfası: navbar menüsünden (Ürünler → IQx, "IQx beta şimdi yayında!") ve ana sayfadaki bireysel ürünler
// kartından gelinir. Bölümler Figma'dan sırayla ekleniyor; en altta footer
export default function IqxPage() {
  return (
    <>
      <SmoothScroll />
      <Navbar overHero="light" />
      <main data-theme="inverse" className="bg-background">
        <IqxHero description="Gerçek zamanlı veri, grafik ve haberlerle piyasayı cebinden yönet." stores={STORES} />
        <AssetCards id="varliklar" title="Tüm piyasalar tek uygulamada" items={assets} />
        <FeatureScroll id="ozellikler" eyebrow="Öne çıkan özellikler" features={features} />
        {/* Portföy (Figma 5382:32943): koyu tema, öne çıkan özelliklerin koyu bitişinden devam eder */}
        <div data-theme="default">
          <PortfolioSection
            id="portfoy"
            title={"Portföyünüzü\ntek ekrandan yönetin"}
            description={
              "Anlaşmalı aracı kurumlarınız üzerinden işlem yapın,\nportföyünüzü takip edin ve performansınızı karşılaştırın."
            }
          />
        </div>
        {/* Sık sorulan sorular (Figma 5639:70891): açık tema, ortalı görünüm (80px boşluk, 900px liste); ana sayfadaki
            sorular. "Tüm soruları gör" Eğitim > SSS sayfasına gider (kullanıcı isteği, 2026-12-16) */}
        <FaqSection
          centered
          gap={80}
          listWidth={900}
          id="sss"
          title="Sık sorulan sorular"
          description="Aradığınız cevabı bulamadınız mı?"
          link={{ label: "Tüm soruları gör", href: "/egitim/sikca-sorulan-sorular" }}
          items={faqs}
        />
        {/* Uygulamayı indir (Figma 5288:10160): iletişim bölümü gibi açık tema, muted zemin ve piksel manzara. TODO:
            açıklama Figma'da yer tutucu (lorem ipsum) → önceki metin */}
        <div data-theme="inverse">
          <DownloadSection
            id="indir"
            title="Kendine ait bir yatırım alanı"
            description="Gerçek zamanlı veri, grafikler ve haberler tek ekranda. Hemen indir, ücretsiz kullanmaya başla."
            stores={[
              { ...STORES[0], label: "App Store" },
              { ...STORES[1], label: "Google play" },
            ]}
          />
        </div>
      </main>
      <Footer />
    </>
  );
}
