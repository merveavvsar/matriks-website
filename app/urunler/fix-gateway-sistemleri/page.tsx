import type { Metadata } from "next";
import { Footer } from "@/components/layout/footer";
import { ContactForm } from "@/components/kurumsal/contact-form";
import { DocBadge, DocCode } from "@/components/kurumsal/doc-content";
import { ServiceDoc, type ServiceProduct } from "@/components/kurumsal/service-content";
import { SoftwareSchema } from "@/components/kurumsal/software-schema";
import { Navbar } from "@/components/layout/navbar";
import { SmoothScroll } from "@/components/layout/smooth-scroll";

const PATH = "/urunler/fix-gateway-sistemleri";
// Meta başlık ve açıklama dokümanın "SEO Bilgileri" tablosundan (ayraç sitenin diğer sayfalarındaki gibi " — ")
const META_TITLE = "FIX Gateway – Borsa İstanbul DMA";
const META_DESCRIPTION =
  "Pay, VİOP ve BAP için FIX 4.2/4.4/5.0 SP2 destekli, In-Memory risk kontrollü EYS ve DMA bağlantısı.";

export const metadata: Metadata = {
  title: `${META_TITLE} — Matriks`,
  description: META_DESCRIPTION,
  alternates: { canonical: PATH },
};

// Kurumsal ürün detay sayfası: FIX gateway sistemleri. İçerik, kullanıcının paylaştığı "FIX Gateway Sistemleri (PAY /
// VİOP / BAP)" dokümanından birebir (2026-12-08); üst bölümün alt metni dokümanın meta açıklaması. Tek ürün: üstte sekme
// yok, yan menüden bölümlere gidilir. Dokümandaki editör notu (BAP'a özel özellik yok) yayınlanmaz.
// "Emir yönetim sistemleri" sayfasıyla aynı düzen: tanımın özeti etiket/değer satırlarında; özellikler konularına göre
// (protokol, risk kontrolü, emir yönetimi) tablo ve onay işaretli listelerde (metinler aynı). Koyu tema; SSS yok
const product: ServiceProduct = {
  name: "FIX Gateway",
  blocks: [
    {
      title: "FIX Gateway Sistemleri (PAY / VİOP / BAP)",
      menuLabel: "FIX Gateway",
      doc: [
        {
          kind: "p",
          text: "Matriks FIX Gateway, aracı kuruluşların yurt içi ve yurt dışı kurumsal yatırımcılarını FIX protokolüyle Borsa İstanbul piyasalarına bağlayan gerçek zamanlı emir iletim altyapısıdır. Emir Yönetim Sistemi (EYS/OMS) ve Doğrudan Piyasa Erişimi (DPE/DMA) bağlantılarını Pay Piyasası, Vadeli İşlem ve Opsiyon Piyasası ve (Yeni) Borçlanma Araçları Piyasası için destekler.",
        },
        // Paragrafın ve protokol maddelerinin özeti
        {
          kind: "specs",
          items: [
            { label: "Bağlantılar", value: "Emir Yönetim Sistemi (EYS/OMS) ve Doğrudan Piyasa Erişimi (DPE/DMA)" },
            {
              label: "Piyasalar",
              value: (
                <span className="flex flex-col gap-1.5">
                  <span>Pay Piyasası</span>
                  <span>Vadeli İşlem ve Opsiyon Piyasası</span>
                  <span className="flex items-center gap-2">
                    Borçlanma Araçları Piyasası <DocBadge tone="blue">Yeni</DocBadge>
                  </span>
                </span>
              ),
            },
            {
              label: "FIX sürümleri",
              value: (
                <span className="flex flex-wrap gap-1.5">
                  <DocCode>FIX 4.2</DocCode>
                  <DocCode>FIX 4.4</DocCode>
                  <DocCode>FIX 5.0 SP2</DocCode>
                </span>
              ),
            },
            {
              label: "Sembol kodları",
              value: (
                <span className="flex flex-wrap gap-1.5">
                  <DocCode>ISIN</DocCode>
                  <DocCode>RIC</DocCode>
                </span>
              ),
            },
          ],
        },
      ],
    },
    {
      title: "Öne Çıkan Özellikler",
      doc: [
        { kind: "checks", items: ["FIX 4.2, FIX 4.4 ve FIX 5.0 SP2 sürümleri", "ISIN ve RIC sembol kodları"] },
        // Dokümandaki iki risk maddesi: ortak kısım başlıkta, piyasaya özel kısım tabloda
        { kind: "h3", text: "Emir iletimi öncesi risk hesaplaması" },
        {
          kind: "table",
          columns: ["Piyasa", "Risk hesaplaması"],
          rows: [
            ["VİOP", "SPAN algoritmasıyla In-Memory risk hesaplaması"],
            [
              "Pay Piyasası",
              "In-Memory risk hesaplaması: hem Borsa İstanbul PTRM risk yönetimi kural setleri hem de kuruma göre özelleştirilmiş gelişmiş kural setleri",
            ],
          ],
        },
        { kind: "h3", text: "Emir yönetimi" },
        {
          kind: "checks",
          items: [
            "Emir bölme fonksiyonu",
            "Seans öncesi toplu emir gönderimi",
            "Seans öncesi, emir toplama seansı, devre kesici, kapanış seansı gibi seans durumlarına göre emir yönetimi",
            "Care Order desteği",
          ],
        },
        {
          kind: "callout",
          title: "Throttling",
          text: "FIX Acceptor bağlantılarında oturum (session) bazında saniyedeki emir miktarı için throttling kontrolü",
        },
      ],
    },
  ],
};

// Eski sitedeki "Biz nereden ulaştınız?" seçenekleri
const SOURCES = ["Arama motoru", "Sosyal medya", "Tavsiye", "Diğer"];

export default function FixGatewayPage() {
  return (
    <>
      <SmoothScroll />
      <Navbar dark />
      <main className="bg-background">
        <SoftwareSchema name={META_TITLE} description={META_DESCRIPTION} path={PATH} />
        {/* Buton dokümanın OMS ana sayfasındaki metin ("Emir yönetim sistemleri" sayfasındaki gibi) */}
        <ServiceDoc
          eyebrow="Kurumsal altyapı"
          title="FIX gateway sistemleri"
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
