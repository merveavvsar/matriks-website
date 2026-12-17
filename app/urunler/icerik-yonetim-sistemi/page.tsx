import type { Metadata } from "next";
import { Footer } from "@/components/layout/footer";
import { CmsIllustration } from "@/components/kurumsal/cms-illustration";
import { ContactForm } from "@/components/kurumsal/contact-form";
import { ServiceDoc, type ServiceProduct } from "@/components/kurumsal/service-content";
import { Navbar } from "@/components/layout/navbar";
import { SmoothScroll } from "@/components/layout/smooth-scroll";

export const metadata: Metadata = {
  title: "İçerik yönetim sistemi — Matriks",
  description:
    "Web ve mobil uygulamalarda sunulan model portföy, analiz, rapor, video ve push mesaj gibi içeriklerin yönetildiği, kurum sunucusuna kurulabilen içerik yönetim altyapısı.",
  alternates: { canonical: "/urunler/icerik-yonetim-sistemi" },
};

const IMG = "/images/kurumsal/icerik-yonetim-sistemi";
const ICONS = `${IMG}/icons`;

// Kurumsal ürün detay sayfası: İçerik yönetim sistemi. Eski web sitesindeki sayfanın içeriği (matriksdata.com →
// Ürünlerimiz → Kurumsal Hizmet ve Servisler → İçerik Yönetim Sistemi), "Veri ve içerik sağlayıcı servisler" sayfasının
// düzeniyle: üst bölüm, tanım, yan menülü içerik, SSS ve iletişim formu. Tek ürün olduğu için "Ürünlerimiz" başlığı ve ürün
// sekmeleri yok (kullanıcı isteği); yan menü ve içerik bölümleri aynı
const product: ServiceProduct = {
  name: "İçerik Yönetim Sistemi",
  blocks: [
    {
      title: "İçerik Yönetim Sistemi",
      paragraphs: [
        "Web ve mobil uygulamalarda kullanıcılara sunulan içeriklerin ve uygulamalara gönderilen push mesajların yönetiminin yapıldığı bir altyapı ürünüdür.",
        "Uygulamalarda yayınlanan hisse ve fon model portföyleri, analizler, raporlar, podcast ve videolar gibi içerikler web arayüzünden yüklenir ve uygulamalara dağıtılır.",
        "İçerikler istenirse farklı müşteri listelerine ulaştırılabilir. Yönetim panelinde editör, moderatör ve yönetici gibi roller verilebilir.",
        "Push mesajlar ile müşterilere ulaştırılmak istenen duyuru, haber, yenilik, emir bildirimi, alarm ve haber bildirimleri gibi mesajlar iletilebilir. Gün içi hisse önerileri bu yöntemle ulaştırılabilir.",
        "Gönderilen push mesajlar bildirim merkezinde gruplanabilir ve yönetimi yapılır.",
        "Yüklenen analiz, rapor, video vb. içerikler de uygulamalarda farklı alanlarda listelenebilir ve bu içerikler depolanmaya devam eder.",
        "Birçok güvenlik testinden başarıyla geçmiş olan CMS ve toplu mobil bildirim gönderim modülünde, içerik güncellemelerinde uygulanan maker-checker yapısı ile uygulamaların kurum sunucularına kurulup dış dünyaya kapalı şekilde çalışması sayesinde hem hata olasılığı hem de güvenlik riskleri en aza indirilmiştir.",
      ],
    },
    {
      title: "Nerelerde, ne amaçla kullanılır?",
      list: [
        "Push mesaj bildirimleri.",
        "Bildirim merkezi yönetimi.",
        "Model portföy önerileri.",
        "Analizler ve raporlar.",
        "Hisse önerileri.",
        "Emir gerçekleşme bildirimleri.",
        "Portföy hareketi bildirimleri.",
        "TEFAS Fon Sepeti önerileri.",
        "Müşteri Listeleri.",
        "Video ve podcast içerikleri",
      ],
    },
  ],
  // Eski sitedeki altı özellik. İkonlar tek renk çizgi ikon (eski sitedeki 3B görseller yerine, yeni tasarım diline uygun)
  features: {
    title: "Özellikler",
    items: [
      { title: "İçerik Yönetimi", icon: `${ICONS}/file-text.svg` },
      { title: "Push Mesajlar / Bildirimler", icon: `${ICONS}/bell.svg` },
      { title: "Bildirim Merkezi", icon: `${ICONS}/inbox.svg` },
      { title: "Dijital İçerik Depolama", icon: `${ICONS}/database.svg` },
      { title: "Video ve Görsel Depolama", icon: `${ICONS}/video.svg` },
      { title: "Rapor Yönetimi", icon: `${ICONS}/chart-column.svg` },
    ],
  },
};

// Eski sitedeki "Biz nereden ulaştınız?" seçenekleri
const SOURCES = ["Arama motoru", "Sosyal medya", "Tavsiye", "Diğer"];

export default function ContentManagementPage() {
  return (
    <>
      <SmoothScroll />
      <Navbar />
      <main data-theme="inverse" className="bg-background text-foreground">
        {/* TODO: Alt metin eski sitede yok; tanım metninden türetilen geçici metin */}
        <ServiceDoc
          eyebrow="Veri ve içerik sağlama"
          title="İçerik yönetim sistemi"
          lead="Kurumların müşterilerine ulaştıracağı her türlü içeriği tek platformdan yönetin."
          cta={{ label: "Satışla iletişime geç", href: "#iletisim" }}
          intro={{
            title: "İçerik Yönetim Sistemi Nedir?",
            paragraphs: [
              "Müşteri uygulamalarında sunulan model portföyler, analiz ve raporlar, bültenler, video ve podcast içerikleri ile push mesaj hazırlanması ve gönderilmesi, bildirim merkezi yönetimi gibi kurumların müşterilere ulaştıracağı her türlü içeriğin yönetilebildiği geniş bir platformdur.",
            ],
            // Kodla çizilmiş çizgisel illüstrasyon (kullanıcı isteği, 2026-12-09; önceki: kullanıcının verdiği cms-gorsel.webp)
            visual: <CmsIllustration />,
          }}
          products={[product]}
        />
        <div className="bg-background">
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
