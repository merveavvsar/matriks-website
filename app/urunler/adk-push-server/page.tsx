import type { Metadata } from "next";
import { Footer } from "@/components/layout/footer";
import { ContactForm } from "@/components/kurumsal/contact-form";
import { DocCode } from "@/components/kurumsal/doc-content";
import { ServiceDoc, type ServiceProduct } from "@/components/kurumsal/service-content";
import { SoftwareSchema } from "@/components/kurumsal/software-schema";
import { Navbar } from "@/components/layout/navbar";
import { SmoothScroll } from "@/components/layout/smooth-scroll";

const PATH = "/urunler/adk-push-server";
// Meta başlık ve açıklama dokümanın "SEO Bilgileri" tablosundan (ayraç sitenin diğer sayfalarındaki gibi " — ")
const META_TITLE = "ADK Push Server – Anlık Emir Bildirimi";
const META_DESCRIPTION =
  "Pay ve VİOP emir, işlem ve portföy bilgilerini In-Memory mimariyle anlık ileten Push API çözümü.";

export const metadata: Metadata = {
  title: `${META_TITLE} — Matriks`,
  description: META_DESCRIPTION,
  alternates: { canonical: PATH },
};

// Kurumsal ürün detay sayfası: ADK push server. İçerik, kullanıcının paylaştığı "ADK Push Server (PAY / VİOP)"
// dokümanından birebir (2026-12-08). Üstte sekme yok; ADK Push Server ve OMS API – ADK Dashboard tek sayfada alt alta,
// yan menüden ilgili bölüme gidilir (kullanıcı isteği, 2026-12-08; önceden iki ürün iki sekmeydi). Üst bölümün alt
// metni dokümanın meta açıklaması. Doküman düzeni: tanımın özeti etiket/değer satırlarında, ihtiyaç ve çözüm
// "Sorun / Çözüm" kartlarında, özellikler kartlarda ve onay işaretli listede (metinler aynı). Koyu tema; SSS yok
const ICONS = "/images/kurumsal/kripto-borsa-altyapisi/icons";

// ADK Dashboard maddeleri (dokümandan)
const DASHBOARD_FEATURES = [
  "Web ve masaüstü platformlarından erişim",
  "ADK Server ile iletişim kuran diğer servislerin durumunu izleyerek gerçek zamanlı güncelleme ve sorun bildirimi",
  "Ürün bazında kırılımlı olarak Pay ve VİOP için ayrı ayrı ve toplam emir sayısı ile gerçekleşen işlem hacmi istatistikleri",
  "Son kullanıcı ürünü bazında online işlem sistemi bağlantılarının detaylı istatistikleri",
  "Borsa bağlantıları, uygulama ve servislerin sağlık durumunun (health check) online takibi ve yönetimi",
  "Seans durumları, geçmiş bağlantı sayıları, ürün, emir ve işlem sayıları gibi kriterlere göre anomali analizi ve bildirimi",
  "Uygulama kategorilerine göre belirlenen bildirimlerin (özellikle anomalilerin) kurum ve ilgili birimlerin e-posta adreslerine otomatik gönderimi",
  "Kurumun SIEM altyapısıyla entegrasyon",
  "Tarihsel, tablo ve grafik tabanlı raporlama",
];


const product: ServiceProduct = {
  name: "ADK Push Server",
  blocks: [
    {
      title: "ADK Push Server (PAY / VİOP)",
      menuLabel: "ADK Push Server",
      doc: [
        {
          kind: "p",
          text: "Matriks ADK (Alternatif Dağıtım Kanalları) Push Server, dijital kanallardan Borsa İstanbul'da işlem yapan kullanıcılara emir, işlem, portföy ve risk bilgilerini anlık push mesajlarıyla ileten yeni nesil entegrasyon çözümüdür. Secure TCP protokolü üzerinden, uçtan uca tam In-Memory mimariyle çalışır; veri tabanı ve web servis bağımlılığı yoktur.",
        },
        // Paragrafın özeti
        {
          kind: "specs",
          items: [
            { label: "Protokol", value: <DocCode>Secure TCP</DocCode> },
            { label: "Mimari", value: "Uçtan uca tam In-Memory" },
            { label: "Bağımlılık", value: "Veri tabanı ve web servis bağımlılığı yoktur" },
            { label: "İletilen bilgiler", value: "Emir, işlem, portföy ve risk bilgileri" },
          ],
        },
        // İkinci paragraf: ihtiyaç ve çözüm (metin aynı, iki karta bölünmüş)
        {
          kind: "cards",
          columns: 2,
          items: [
            {
              badge: "Sorun",
              title: "Veri tabanı ve web servislere bağlı mevcut otomasyon çözümleri",
              description:
                "Artan piyasa yoğunluğu ve özellikle algoritmik işlem modüllerinden gelen işlem hızları karşısında yetersiz kalmaktadır.",
            },
            {
              badge: "Çözüm",
              highlight: true,
              title: "ADK Push Server",
              description: "Bu ihtiyaç için geliştirilmiş Push API çözümüdür.",
            },
          ],
        },
      ],
    },
    {
      title: "Öne Çıkan Özellikler",
      // Maddeler kartlarda: maddenin konusu başlık, kalanı açıklama (ilk maddede tamamı)
      cardColumns: 2,
      cards: [
        {
          title: "Emir iletim mesajları",
          description:
            "Pay Piyasası ile Vadeli İşlem ve Opsiyon Piyasası emir iletim mesajları push mesaj olarak iletilir ve kullanıcının işlem platformunda anlık güncellenir.",
          icon: `${ICONS}/arrow-switch-horizontal.svg`,
        },
        {
          title: "Gerçekleşen işlem mesajları ve emir teyitleri",
          description: "Manuel yenileme gerekmeden son kullanıcı ekranına anlık yansır.",
          icon: `${ICONS}/file-search-01.svg`,
        },
        {
          title: "Hesap bilgileri ve risk göstergeleri",
          description: "Anlık güncellenir.",
          icon: `${ICONS}/shield-check.svg`,
        },
        {
          title: "Portföy ve pozisyon bilgileri",
          description: "Push mesajlaşmayla online güncellenir.",
          icon: `${ICONS}/wallet-02.svg`,
        },
      ],
    },
    {
      title: "OMS API – ADK Dashboard",
      doc: [
        {
          kind: "p",
          text: "ADK Dashboard, ADK Server, OMS API ve istemci arasında köprü görevi gören anlık izleme ve uyarı sistemidir. Tüm kullanıcı isteklerini toplar, raporlar ve sistemin genel sağlık durumunu analiz eder.",
        },
        // Paragraftaki bileşenler: Dashboard ortada (köprü)
        {
          kind: "flow",
          items: [
            { title: "ADK Server" },
            { title: "ADK Dashboard", description: "Anlık izleme ve uyarı sistemi" },
            { title: "OMS API ve istemci" },
          ],
        },
        { kind: "checks", columns: 2, items: DASHBOARD_FEATURES },
      ],
    },
  ],
};


// İletişim formundaki ürün seçenekleri: sayfadaki iki ürün
const FORM_PRODUCTS = ["ADK Push Server", "OMS API – ADK Dashboard"];

// Eski sitedeki "Biz nereden ulaştınız?" seçenekleri
const SOURCES = ["Arama motoru", "Sosyal medya", "Tavsiye", "Diğer"];

export default function AdkPushServerPage() {
  return (
    <>
      <SmoothScroll />
      <Navbar dark />
      <main className="bg-background">
        <SoftwareSchema name={META_TITLE} description={META_DESCRIPTION} path={PATH} />
        {/* Buton dokümanın OMS ana sayfasındaki metin (diğer OMS sayfalarındaki gibi) */}
        <ServiceDoc
          eyebrow="Kurumsal altyapı"
          title="ADK push server"
          lead={META_DESCRIPTION}
          cta={{ label: "OMS ürünleri hakkında bilgi alın", href: "#iletisim" }}
          products={[product]}
        />
        <div data-theme="inverse" className="bg-background">
          <ContactForm
            id="iletisim"
            title="Detaylı bilgi için iletişime geçin"
            products={FORM_PRODUCTS}
            sources={SOURCES}
            captcha="/images/kurumsal/veri-servisleri/captcha.png"
          />
        </div>
      </main>
      <Footer />
    </>
  );
}
