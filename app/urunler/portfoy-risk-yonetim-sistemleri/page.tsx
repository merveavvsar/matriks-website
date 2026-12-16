import type { Metadata } from "next";
import { Footer } from "@/components/layout/footer";
import { ContactForm } from "@/components/kurumsal/contact-form";
import { DocCode } from "@/components/kurumsal/doc-content";
import { ServiceDoc, type ServiceProduct } from "@/components/kurumsal/service-content";
import { SoftwareSchema } from "@/components/kurumsal/software-schema";
import { Navbar } from "@/components/layout/navbar";
import { SmoothScroll } from "@/components/layout/smooth-scroll";

const PATH = "/urunler/portfoy-risk-yonetim-sistemleri";
// Meta başlık ve açıklama dokümanın "SEO Bilgileri" tablosundan (ayraç sitenin diğer sayfalarındaki gibi " — ")
const META_TITLE = "VİOP Portföy Risk Analizi ve Yönetimi";
const META_DESCRIPTION =
  "Anlık risk raporları, otomatik margin call ve stop out yönetimiyle VİOP portföy riskini kontrol altında tutun.";

export const metadata: Metadata = {
  title: `${META_TITLE} — Matriks`,
  description: META_DESCRIPTION,
  alternates: { canonical: PATH },
};

// Kurumsal ürün detay sayfası: Portföy risk yönetim sistemleri (Kurumsal menüdeki ad). İçerik, kullanıcının paylaştığı
// "Portföy Risk Analizi ve Yönetim Servisleri" dokümanından birebir (2026-12-08); üst bölümün başlığı dokümanın başlığı,
// alt metni meta açıklaması. Tek ürün (Matriks Risk Server): üstte sekme yok, yan menüden bölümlere gidilir.
// "Emir yönetim sistemleri" sayfasıyla aynı düzen: tanımın özeti etiket/değer satırlarında, özellikler ikonlu kartlarda
// (metinler aynı). Koyu tema; SSS yok (dokümanda yok)
const ICONS = "/images/kurumsal/kripto-borsa-altyapisi/icons";

const product: ServiceProduct = {
  name: "Risk Server",
  blocks: [
    {
      title: "Portföy Risk Analizi ve Yönetim Servisleri",
      menuLabel: "Risk Server",
      doc: [
        {
          kind: "p",
          text: "Matriks Risk Server, Borsa İstanbul üyelerinin Vadeli İşlem ve Opsiyon Piyasası (VİOP) portföylerini anlık piyasa fiyatlarına göre analiz eden ve raporlayan portföy risk yönetimi çözümüdür. Önceden belirlenen kural setlerine göre minimum pozisyon kapatmayla otomatik risk yönetimi yapar ve e-posta, SMS ve push notification servisleriyle bildirim gönderir.",
        },
        // Paragrafın özeti
        {
          kind: "specs",
          items: [
            { label: "Piyasa", value: "Vadeli İşlem ve Opsiyon Piyasası (VİOP)" },
            { label: "Analiz", value: "Anlık piyasa fiyatlarına göre" },
            { label: "Risk yönetimi", value: "Önceden belirlenen kural setlerine göre minimum pozisyon kapatma" },
            {
              label: "Bildirim",
              value: (
                <span className="flex flex-wrap gap-1.5">
                  <DocCode>E-posta</DocCode>
                  <DocCode>SMS</DocCode>
                  <DocCode>Push notification</DocCode>
                </span>
              ),
            },
          ],
        },
      ],
    },
    {
      title: "Öne Çıkan Özellikler",
      // Dokümandaki maddeler kartlarda: kısa maddeler başlık; uzun maddelerin konusu başlık, kalanı açıklama
      cardColumns: 2,
      cards: [
        { title: "Portföy risk simülasyonu ve anlık risk raporları", icon: `${ICONS}/activity.svg` },
        { title: "Kuruma özel geliştirilen raporlar", icon: `${ICONS}/file-edit-01.svg` },
        {
          title: "Kurum geneli ve hesap bazlı portföy risk analizi göstergeleri (kapsamlı ve özet raporlar)",
          description:
            "Gün içinde saatlik ya da belirlenen saatlerde ve gün sonunda, kurumun üst yönetimine ve ilgili ekiplere",
          icon: `${ICONS}/bar-chart-square-up-01.svg`,
        },
        {
          title: "Otomatik margin call (teminat tamamlama çağrısı) yönetimi ve bildirim servisleri",
          icon: `${ICONS}/coins.svg`,
        },
        { title: "Otomatik stop out yönetimi ve bildirim servisleri", icon: `${ICONS}/shield-check.svg` },
        {
          title: "Vadenin son işlem gününde risk yönetimi ve bildirim servisleri",
          description: "Fiziki teslimata konu olan pay vadeli enstrümanlarda",
          icon: `${ICONS}/sort-vertical-03.svg`,
        },
      ],
    },
  ],
};

// Eski sitedeki "Biz nereden ulaştınız?" seçenekleri
const SOURCES = ["Arama motoru", "Sosyal medya", "Tavsiye", "Diğer"];

export default function PortfolioRiskPage() {
  return (
    <>
      <SmoothScroll />
      <Navbar dark />
      <main className="bg-background">
        <SoftwareSchema name={META_TITLE} description={META_DESCRIPTION} path={PATH} />
        {/* Buton dokümanın OMS ana sayfasındaki metin ("Emir yönetim sistemleri" sayfasındaki gibi) */}
        <ServiceDoc
          eyebrow="Kurumsal altyapı"
          title="Portföy risk analizi ve yönetim servisleri"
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
