import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "@/components/layout/footer";
import { ContactForm } from "@/components/kurumsal/contact-form";
import { ServiceDoc, type ServiceProduct } from "@/components/kurumsal/service-content";
import { SoftwareSchema } from "@/components/kurumsal/software-schema";
import { Navbar } from "@/components/layout/navbar";
import { SmoothScroll } from "@/components/layout/smooth-scroll";

const PATH = "/urunler/fast-oms-market-maker";
// Meta başlık ve açıklama dokümanın "SEO Bilgileri" tablosundan (ayraç sitenin diğer sayfalarındaki gibi " — ")
const META_TITLE = "Fast OMS Piyasa Yapıcılık Sistemi";
const META_DESCRIPTION =
  "ITCH/OUCH altyapısıyla ortalama 100 mikrosaniyede emir ileten, otomatik koruma emirli piyasa yapıcılık çözümü.";

export const metadata: Metadata = {
  title: `${META_TITLE} — Matriks`,
  description: META_DESCRIPTION,
  alternates: { canonical: PATH },
};

// Kurumsal ürün detay sayfası: Fast OMS Market Maker (menüde "Algoritmik işlem → Piyasa yapıcılığı"). İçerik, kullanıcının
// paylaştığı "Fast OMS Market Maker" dokümanından birebir (2026-12-08); üst bölümün alt metni dokümanın meta açıklaması.
// Tek ürün: üstte sekme yok, yan menüden bölümlere gidilir. Dokümandaki editör notu yayınlanmaz; nottaki istekle son
// cümledeki "Matriks HFT çözümleri" HFT sayfasına link. Diğer OMS sayfalarıyla aynı düzen; koyu tema; SSS yok (dokümanda yok)
const product: ServiceProduct = {
  name: "Fast OMS Market Maker",
  blocks: [
    {
      title: "Fast OMS Market Maker",
      paragraphs: [
        "Matriks Fast OMS Market Maker, Borsa İstanbul üyelerinin Pay Piyasası ile Vadeli İşlem ve Opsiyon Piyasası'nda piyasa yapıcılık faaliyetlerini yürüten; arbitraj ve rollover (vade yenileme) emirlerini de ileten düşük gecikmeli emir yönetim sistemidir. ITCH (piyasa verisi) ve OUCH (emir iletimi) protokolleri üzerine geliştirildiği için emirler ortalama 100 mikrosaniye gecikmeyle, koruma emirleriyle birlikte Borsa İstanbul'a ve FX likidite sağlayıcılarına iletilir.",
      ],
    },
    {
      title: "Öne Çıkan Özellikler",
      list: [
        "Kuruma özel stratejilerin kodlanmasıyla ITCH ve OUCH altyapılarına entegrasyon",
        "Uçtan uca HFT altyapı protokolleri sayesinde mikrosaniye seviyesinde emir oluşturma ve iletme",
        "Piyasa fiyat hareketlerine göre emirlerin otomatik iyileştirilmesi, kötüleştirilmesi, miktar düzeltmesi ve iptali",
        "Pasif emir yönetimi fonksiyonu",
        "Kuruma özel strateji emir kuralları geliştirilebilmesi",
      ],
    },
    {
      title: "Otomatik Koruma Emirleri",
      list: [
        "Hem FX kotasyon sağlayıcılarına hem de Borsa İstanbul piyasalarına otomatik koruma emirleri",
        "FX kotasyon sağlayıcılarına FIX protokolüyle erişim",
        "VİOP'a gönderilen emirlerin koruma emirlerini BİST Pay Piyasası'na ya da Kaldıraçlı Araçlar Piyasası'na (FX kotasyon sağlayıcı) otomatik gönderim",
        "Pay Piyasası'na gönderilen emirlerin koruma emirlerini VİOP'a ya da Kaldıraçlı Araçlar Piyasası'na (FX kotasyon sağlayıcı) otomatik gönderim",
      ],
    },
    {
      title: "Mevzuat Uyumu",
      list: [
        "Borsa İstanbul Pay ve VİOP piyasa yapıcılık mevzuatı ve işlem kurallarıyla uyum",
        "Borsa Yatırım Fonları (BYF/ETF) piyasa yapıcılık mevzuatı ve işlem kurallarıyla uyum",
      ],
    },
    {
      title: "Kurulum ve Kullanım",
      list: [
        "Windows işletim sistemli sanal ve fiziksel sunucularda çalışır.",
        "Kolay yönetilebilir arayüzü sayesinde ek yazılım geliştirme veya sistem personeli ihtiyacı olmadan yatırım uzmanları ve özel yatırımcılar tarafından doğrudan kullanılabilir.",
      ],
      // Dokümanın son cümlesi; HFT sayfasına link (bloğun paragraf yazısıyla aynı: 15/20, ikincil)
      actions: (
        <p className="text-[15px] leading-5 tracking-[-0.15px] text-foreground-secondary">
          Yeni nesil yüksek frekanslı işlem ve piyasa yapıcılık ihtiyaçları için{" "}
          <Link href="/urunler/hft" className="font-medium text-foreground underline underline-offset-2 hover:opacity-80">
            Matriks HFT çözümlerini
          </Link>{" "}
          de inceleyebilirsiniz.
        </p>
      ),
    },
  ],
};

// Eski sitedeki "Biz nereden ulaştınız?" seçenekleri
const SOURCES = ["Arama motoru", "Sosyal medya", "Tavsiye", "Diğer"];

export default function FastOmsMarketMakerPage() {
  return (
    <>
      <SmoothScroll />
      <Navbar dark />
      <main className="bg-background">
        <SoftwareSchema name={META_TITLE} description={META_DESCRIPTION} path={PATH} />
        {/* Buton dokümanın OMS ana sayfasındaki metin (diğer OMS sayfalarındaki gibi) */}
        <ServiceDoc
          eyebrow="Algoritmik işlem"
          title="Fast OMS Market Maker"
          lead={META_DESCRIPTION}
          cta={{ label: "OMS ürünleri hakkında bilgi alın", href: "#iletisim" }}
          products={[product]}
        />
        <div data-theme="inverse" className="bg-background">
          <ContactForm
            id="iletisim"
            title="Detaylı bilgi için iletişime geçin"
            products={[product.name]}
            sources={SOURCES}
            captcha="/images/kurumsal/veri-servisleri/captcha.png"
          />
        </div>
      </main>
      <Footer />
    </>
  );
}
