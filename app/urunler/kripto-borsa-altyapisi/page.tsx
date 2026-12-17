import type { Metadata } from "next";
import { FaqSection, type FaqItem } from "@/components/shared/faq-section";
import { Footer } from "@/components/layout/footer";
import { ArchitectureDiagram } from "@/components/kurumsal/architecture-diagram";
import { BackofficeMock } from "@/components/kurumsal/backoffice-mock";
import { BrandAdaptation } from "@/components/kurumsal/brand-adaptation";
import { CmsMock } from "@/components/kurumsal/cms-mock";
import { ConnectionDiagram } from "@/components/kurumsal/connection-diagram";
import { ContactForm } from "@/components/kurumsal/contact-form";
import { MarketMakerDiagram } from "@/components/kurumsal/market-maker-diagram";
import { DocCode } from "@/components/kurumsal/doc-content";
import { ServiceDoc, type ServiceBlock, type ServiceProduct } from "@/components/kurumsal/service-content";
import { Navbar } from "@/components/layout/navbar";
import { SmoothScroll } from "@/components/layout/smooth-scroll";

export const metadata: Metadata = {
  title: "Kripto borsa altyapısı — Matriks",
  description:
    "İşlem çekirdeği, web ve mobil uygulamalar, backoffice ve entegrasyonları tek üründe bir araya getiren; borsanızın teknoloji altyapısını kendi markanız altında kurmanızı sağlayan kripto borsa altyapısı.",
  alternates: { canonical: "/urunler/kripto-borsa-altyapisi" },
};

const IMG = "/images/kurumsal/kripto-borsa-altyapisi";
// Kart ikonları: tasarım dosyasındaki ikon kütüphanesinden (Figma "Foundations → Icons")
const ICONS = `${IMG}/icons`;

// Kurumsal ürün detay sayfası: Kripto borsa altyapısı. Eski web sitesindeki sayfanın içeriği (matriksdata.com → Ürünlerimiz →
// Kurumsal Hizmet ve Servisler → Kripto Borsa Altyapısı), "Veri ve içerik sağlayıcı servisler" sayfasının düzeniyle: üst
// bölüm, tanım, yan menülü içerik, SSS ve iletişim formu. Tek ürün olduğu için "Ürünlerimiz" başlığı ve ürün sekmeleri yok.
// Eski sayfadaki bölümler yan menüde ve aynı sırada; metinler eski siteden. Eski sayfadaki örnek arayüz çizimleri
// (backoffice, CMS, mimari şemaları) kodla çizilmiş temsili görsellerdi; bu sayfada yalnızca ürün ekran görüntüleri var.
// Doküman düzeni: genel bakıştaki kartlar ilgili bölümlere bağlantı; "Ad: açıklama" listeleri ve teknolojiler tabloda
// (metinler aynı). White-label, Teknoloji, Piyasa yapıcılık ve Entegrasyonlar'da görsel sağda, metin solda (kullanıcı isteği)
const blocks: ServiceBlock[] = [
    {
      title: "Genel Bakış",
      paragraphs: [
        "Kripto borsanız için uçtan uca altyapı. İşlem çekirdeği, web ve mobil uygulamalar, backoffice ve entegrasyonlar. Borsanızın teknoloji altyapısını kendi markanız altında bir araya getirin.",
        "Müşteri deneyiminden borsa operasyonuna. Aynı ürünün birlikte çalışan katmanları:",
      ],
      cards: [
        {
          title: "İşlem çekirdeği",
          description: "OMS, eşleştirme ve piyasa verisi.",
          icon: `${ICONS}/server-01.svg`,
          href: "#teknoloji",
        },
        {
          title: "Web ve mobil",
          description: "Markanızla sunulan müşteri deneyimi.",
          icon: `${ICONS}/laptop-01.svg`,
          href: "#web-ve-mobil",
        },
        {
          title: "Backoffice ve bağlantılar",
          description: "Hesap, transfer ve entegrasyon akışları.",
          icon: `${ICONS}/layout-grid-01.svg`,
          href: "#backoffice",
        },
      ],
    },
    {
      title: "İşlemden operasyona, bütünleşik bir platform.",
      paragraphs: [
        "İşlem altyapısı, müşteri deneyimi ve işletim araçları; borsanızın ihtiyaçları etrafında bir araya gelir.",
      ],
      // Eski sitedeki sekiz modül kartı: ikon, başlık ve açıklama; 2 sütun
      cardColumns: 2,
      cards: [
        {
          title: "İşlem çekirdeği",
          description: "OMS, eşleştirme ve piyasa verisi. Deterministik emir sıralaması üzerine kurulu çekirdek.",
          icon: `${ICONS}/server-01.svg`,
          href: "#teknoloji",
        },
        {
          title: "Web ve mobil",
          description: "Piyasalar, alım satım, varlıklar ve hesap yönetimi. Markanıza uyarlanan müşteri ekranları.",
          icon: `${ICONS}/laptop-01.svg`,
          href: "#web-ve-mobil",
        },
        {
          title: "Backoffice",
          description: "Müşteri ve işlem takibi. Rol bazlı erişim ve Maker/Checker onay akışları.",
          icon: `${ICONS}/layout-grid-01.svg`,
          href: "#backoffice",
        },
        {
          title: "Varlık ve transfer",
          description: "Ledger, bakiyeler ve transfer süreçleri. Müşteri deneyimiyle bağlantılı operasyon akışları.",
          icon: `${ICONS}/arrow-switch-horizontal.svg`,
          href: "#backoffice",
        },
        {
          title: "Piyasa yapıcılık ve hazine",
          description: "Fiyat toplama, tahta derinliği ve hazine araçları. Borsa ve likidite sağlayıcı bağlantıları.",
          icon: `${ICONS}/bar-chart-square-up-01.svg`,
          href: "#piyasa-yapicilik",
        },
        {
          title: "CMS ve platform yönetimi",
          description: "Çoklu dilde içerik, kullanıcı ve izin yönetimi. Ücret, limit ve risk parametreleri.",
          icon: `${ICONS}/file-edit-01.svg`,
          href: "#cms-ve-yonetim",
        },
        {
          title: "API ve entegrasyonlar",
          description: "REST API ve WebSocket. Banka, KYC, saklama ve likidite servisleriyle bağlantılar.",
          icon: `${ICONS}/code-02.svg`,
          href: "#entegrasyonlar",
        },
        {
          title: "White-label",
          description: "Görsel kimlik, ürün bileşenleri ve iş birliği modeli. Kendi markanızla sunulan altyapı.",
          icon: `${ICONS}/palette.svg`,
          href: "#white-label",
        },
      ],
    },
    {
      title: "Web ve Mobil",
      lead: "Müşterinizin borsayla buluştuğu her ekran.",
      paragraphs: [
        "Piyasaları keşfetmekten alım satıma ve varlık takibine kadar, markanızla bütünleşen bir ürün deneyimi.",
      ],
      // Eski sitedeki gibi web ve mobil ekran yan yana, altında kartlar
      image: [
        {
          src: `${IMG}/web-ekran.webp`,
          width: 1276,
          height: 1233,
          alt: "Web işlem ekranı: cryptoex marka uyarlaması",
          // Eski sitedeki gibi alt kısmı kırpılır
          aspect: 1.36,
        },
        {
          src: `${IMG}/mobil-ekran.webp`,
          width: 851,
          height: 1849,
          alt: "Mobil hızlı al / sat ekranı: cryptoex marka uyarlaması",
        },
      ],
      cards: [
        { title: "Piyasalar ve işlem", description: "Grafikler ve emir ekranları.", icon: `${ICONS}/line-chart-up-01.svg` },
        { title: "Varlıklar ve hesap", description: "Bakiye ve hareket deneyimi.", icon: `${ICONS}/wallet-02.svg` },
        { title: "Tek marka deneyimi", description: "Web ve mobilde ortak görsel dil.", icon: `${ICONS}/layers-03.svg` },
      ],
    },
    {
      title: "Backoffice",
      lead: "Operasyonunuzu yönetin. Roller ve onaylar görünür olsun.",
      paragraphs: [
        "Müşteri, emir ve transfer takibi; rol bazlı erişim ve Maker/Checker akışlarıyla aynı operasyon altyapısında.",
      ],
      // Eski sitedeki temsili backoffice ekranı
      visual: <BackofficeMock />,
      cards: [
        {
          title: "Varlık ve transfer",
          description: "Ledger, bakiyeler ve transfer süreçleri. Müşteri deneyimiyle bağlantılı operasyon akışları.",
          icon: `${ICONS}/arrow-switch-horizontal.svg`,
        },
        {
          title: "Rol bazlı erişim",
          description: "Kullanıcı, rol ve izin yönetimiyle çalışma alanlarını düzenleyin.",
          icon: `${ICONS}/key-01.svg`,
        },
        {
          title: "Maker / Checker",
          description: "Hazırlayan ve kontrol eden rollerini onay akışlarıyla ayırın.",
          icon: `${ICONS}/user-profile-check.svg`,
        },
        {
          title: "İşlem ve kayıt takibi",
          description: "Hesap hareketlerini ve operasyon kayıtlarını inceleyin.",
          icon: `${ICONS}/file-search-01.svg`,
        },
      ],
    },
    {
      title: "White-label",
      lead: "Sizin markanız. Borsanızın tüm teknoloji katmanları.",
      doc: [
        {
          kind: "p",
          text: "Görsel kimlik, müşteri deneyimi ve entegrasyon kapsamını ürününüzün ihtiyaçlarına göre birlikte şekillendiriyoruz.",
        },
        { kind: "h3", text: "Uyarlama kapsamı" },
        {
          kind: "specs",
          items: [
            { label: "Marka ve deneyim", value: "Logo, renkler, içerik dili ve müşteri akışları." },
            { label: "Ürün bileşenleri", value: "Web, mobil ve backoffice için proje kapsamı." },
            { label: "Dış servis bağlantıları", value: "Banka, KYC, saklama ve likidite ihtiyaçları." },
          ],
        },
      ],
      // Eski sitedeki gibi: içerik solda, markaya uyarlanmış mobil ekran ve marka özeti sağda
      asideRight: true,
      aside: (
        <BrandAdaptation
          phone={{
            src: `${IMG}/mobil-ekran.webp`,
            width: 851,
            height: 1849,
            alt: "Markaya uyarlanmış mobil hızlı al / sat ekranı: cryptoex",
          }}
        />
      ),
    },
    {
      title: "İş Birliği Modelleri",
      cards: [
        { title: "White-label", description: "Markanızla sunum ve abonelik seçenekleri.", icon: `${ICONS}/tag.svg` },
        {
          title: "Modüler veya tam altyapı",
          description: "Altyapı ve kod satışı için belirlenen kapsam.",
          icon: `${ICONS}/package-01.svg`,
        },
        {
          title: "Kurulum ve danışmanlık",
          description: "Teknik kurulum ve operasyon hazırlığı.",
          icon: `${ICONS}/wrench.svg`,
        },
      ],
    },
    {
      title: "Teknoloji",
      lead: "Borsanın merkezinde, deterministik bir işlem çekirdeği.",
      paragraphs: [
        "OMS, eşleştirme motoru, piyasa yapıcı ve müşteri yaşam döngüsü; sıfırdan ve birlikte tasarlanıp geliştirilen borsa altyapısı.",
      ],
      // Eski sitedeki "Bileşen görünümü" şeması: metin solda, şema sağda
      asideRight: true,
      aside: <ArchitectureDiagram />,
      cards: [
        {
          title: "Deterministik emir sıralaması",
          description: "Düşük gecikmeli ve yüksek hacimli işlem akışları için tasarlanan OMS ve eşleştirme altyapısı.",
          icon: `${ICONS}/sort-vertical-03.svg`,
        },
        {
          title: "Hata toleranslı çekirdek",
          description: "Sonlu durum makinesi (FSM) mimarisi; asenkron işleme ve Kubernetes üzerinde çalışan mikroservisler.",
          icon: `${ICONS}/shield-check.svg`,
        },
        {
          title: "İzleme ve kurtarma araçları",
          description: "Elastic ile log izleme; yedekleme, felaket kurtarma ve geçmiş veriye erişim yetenekleri.",
          icon: `${ICONS}/activity.svg`,
        },
      ],
    },
    {
      title: "Ürünü Taşıyan Teknolojiler",
      doc: [
        {
          kind: "table",
          columns: ["Teknoloji", "Kullanım"],
          rows: [
            [<DocCode key="t">C# / .NET 10</DocCode>, "Mikroservis altyapısı"],
            [<DocCode key="t">React + TypeScript</DocCode>, "Web uygulamaları"],
            [<DocCode key="t">React Native</DocCode>, "Mobil uygulamalar"],
            [<DocCode key="t">RabbitMQ</DocCode>, "Servis mesajlaşması"],
          ],
        },
      ],
    },
    {
      title: "Piyasa Yapıcılık ve Hazine",
      lead: "Fiyatlama, tahta derinliği ve hazine aynı ürün kapsamında.",
      paragraphs: [
        "Market maker modülü; fiyat toplama, hazine yönetimi ve tahta derinliği araçlarını borsa ve likidite sağlayıcı bağlantılarıyla birleştirir.",
      ],
      // Eski sitedeki "Modül görünümü" şeması: metin solda, şema sağda
      asideRight: true,
      aside: <MarketMakerDiagram />,
      cards: [
        {
          title: "Fiyatları bir araya getirin",
          description: "Fiyat toplama motoruyla farklı kaynaklardan gelen fiyatları aynı altyapıda ele alın.",
          icon: `${ICONS}/git-branch-01.svg`,
        },
        {
          title: "Hazineyi yönetin",
          description: "Hazine yönetimi araçlarını piyasa yapıcılık iş akışlarıyla birlikte kullanın.",
          icon: `${ICONS}/coins.svg`,
        },
        {
          title: "Bağlantıları planlayın",
          description: "Borsa ve LP ihtiyaçlarını, kullanılacak servisler ve entegrasyon kapsamıyla netleştirin.",
          icon: `${ICONS}/link.svg`,
        },
      ],
    },
    {
      title: "CMS ve Platform Yönetimi",
      lead: "İçeriğinizi yönetin. Platformunuzun kurallarını belirleyin.",
      paragraphs: [
        "CMS ve yönetim araçlarıyla çoklu dilde içerik, kullanıcı yetkileri ve platform parametrelerini aynı ürün kapsamında yönetin.",
      ],
      // Eski sitedeki temsili CMS ekranı
      visual: <CmsMock />,
      cards: [
        {
          title: "Çoklu dilde içerik",
          description: "Platform içeriğini CMS üzerinden yönetin; farklı dillerdeki marka deneyimini düzenleyin.",
          icon: `${ICONS}/globe-02.svg`,
        },
        {
          title: "Kullanıcı, rol ve izinler",
          description: "Yönetim araçlarına erişimi kullanıcı ve rol yapısıyla düzenleyin.",
          icon: `${ICONS}/users-profiles-02.svg`,
        },
        {
          title: "Ücret, limit ve risk ayarları",
          description: "Platform parametrelerini yönetim araçları üzerinden yapılandırın.",
          icon: `${ICONS}/audio-settings-02.svg`,
        },
      ],
    },
    {
      title: "API ve Entegrasyonlar",
      lead: "Borsanızın servislerini iş akışlarınıza bağlayın.",
      // Eski sitedeki "Bağlantı görünümü" şeması: metin solda, şema sağda
      asideRight: true,
      aside: <ConnectionDiagram />,
      doc: [
        {
          kind: "p",
          text: "Servis odaklı entegrasyon mimarisi; REST API ve WebSocket bağlantılarıyla uygulamalarınızı, veri akışlarını ve dış servisleri ortak ürün mimarisinde buluşturun.",
        },
        {
          kind: "table",
          columns: ["Bağlantı", "Kullanım"],
          rows: [
            [<DocCode key="t">REST API</DocCode>, "Servis bağlantıları"],
            [<DocCode key="t">WebSocket</DocCode>, "Gerçek zamanlı veri akışı"],
            ["Kurumsal entegrasyon", "İhtiyaca göre belirlenen API kapsamı"],
          ],
        },
      ],
      cards: [
        {
          title: "Kimlik doğrulama / KYC",
          description: "Müşteri kabulü: kimlik doğrulama sağlayıcıları ve müşteri kabul akışının bağlantıları.",
          icon: `${ICONS}/face-id-01.svg`,
        },
        {
          title: "Banka bağlantıları",
          description: "Para hareketleri: banka servisleriyle borsanın para yatırma ve çekme süreçlerinin entegrasyonu.",
          icon: `${ICONS}/bank.svg`,
        },
        {
          title: "Saklama servisleri",
          description: "Dijital varlık hareketleri: saklama altyapısıyla varlık ve transfer süreçlerinin bağlantısı.",
          icon: `${ICONS}/lock-01.svg`,
        },
        {
          title: "Borsalar ve likidite sağlayıcılar",
          description: "Fiyatlama ve işlem: borsa ve LP bağlantılarıyla fiyat toplama ve işlem bileşenlerinin entegrasyonu.",
          icon: `${ICONS}/arrow-refresh-01.svg`,
        },
      ],
    },
];

// Yan menü: eski sitedeki sekme adları (SSS ve Süreç hariç). Her bölümün içinde ilgili bloklar alt alta gelir; ör. Genel Bakış'ın
// altında "Platform Bileşenleri" de vardır. Menüdeki ad (menuLabel) eski sitedeki sekme adı, bölüm başlığı sayfadaki başlık
const get = (title: string) => blocks.find((b) => b.title === title) as ServiceBlock;
const product: ServiceProduct = {
  name: "Kripto Borsa Altyapısı",
  blocks: [
    { ...get("Genel Bakış"), sub: [get("İşlemden operasyona, bütünleşik bir platform.")] },
    get("Web ve Mobil"),
    get("Backoffice"),
    { ...get("White-label"), sub: [get("İş Birliği Modelleri")] },
    { ...get("Teknoloji"), sub: [get("Ürünü Taşıyan Teknolojiler")] },
    { ...get("Piyasa Yapıcılık ve Hazine"), menuLabel: "Piyasa Yapıcılık" },
    { ...get("CMS ve Platform Yönetimi"), menuLabel: "CMS ve Yönetim" },
    { ...get("API ve Entegrasyonlar"), menuLabel: "Entegrasyonlar" },
  ],
};

// Eski sayfadaki sık sorulan sorular ve cevapları
const faqs: FaqItem[] = [
  {
    question: "Platform neleri kapsıyor?",
    answer:
      "OMS ve eşleştirme; web, mobil, backoffice, piyasa yapıcı, CMS, ledger ve entegrasyonlar. Projede kullanılacak bileşenler ihtiyaçlarınıza göre belirlenir.",
  },
  {
    question: "Kendi markamızla sunabilir miyiz?",
    answer:
      "Evet. Görsel kimlik, müşteri deneyimi ve ürün bileşenleri, white-label yapı üzerinde kararlaştırılan kapsama göre uyarlanır.",
  },
  {
    question: "Hangi servislerle entegre olur?",
    answer:
      "Banka, KYC, saklama ve likidite servisleri. Sağlayıcılar, mevcut bağlantılar ve yeni entegrasyon ihtiyaçları proje bazında değerlendirilir.",
  },
  {
    question: "Takvim ve ticari koşullar nasıl belirlenir?",
    answer:
      "Uyarlamalar ve dış hizmet bağımlılıkları netleştirilir. Devreye alma takvimi, lisans, barındırma ve destek koşulları teklif ve sözleşmede tanımlanır.",
  },
];

// Eski sitedeki "Biz nereden ulaştınız?" seçenekleri
const SOURCES = ["Arama motoru", "Sosyal medya", "Tavsiye", "Diğer"];

export default function CryptoExchangePage() {
  return (
    <>
      <SmoothScroll />
      <Navbar dark />
      <main className="bg-background">
        <ServiceDoc
          eyebrow="Kurumsal altyapı"
          title="Kripto borsa altyapısı"
          lead="Kripto borsanız için uçtan uca altyapı."
          cta={{ label: "Demo talep edin", href: "#iletisim" }}
          faqHref="#sss"
          intro={{
            title: "Kripto Borsa Altyapısı Nedir?",
            paragraphs: [
              "Matriks Kripto Borsa Altyapısı; işlem çekirdeği, web ve mobil uygulamalar, backoffice ve entegrasyonları tek üründe bir araya getirir. Borsanızın teknoloji altyapısını kendi markanız altında kurmanızı sağlar.",
              "Borsalar ve finansal kurumlar için, Matriks’in finansal piyasa deneyimiyle geliştirilmiştir.",
            ],
            image: {
              src: `${IMG}/web-ekran.webp`,
              width: 1276,
              height: 1233,
              alt: "Web işlem ekranı: grafik, emir defteri, piyasa listesi ve alım satım formu; cryptoex marka uyarlaması",
              // Eski sitedeki gibi kutuyu doldurur (kırpılır, zemin görünmez); üstteki başlık çubuğu kalsın diye üstten hizalı
              position: "top",
            },
          }}
          products={[product]}
        />
        <div data-theme="inverse" className="bg-background">
          {/* "Tüm soruları gör" Eğitim > SSS sayfasına gider (kullanıcı isteği, 2026-12-16) */}
          <FaqSection
            centered
            id="sss"
            title="Sık sorulan sorular"
            description="Aradığınız cevabı bulamadınız mı?"
            link={{ label: "Tüm soruları gör", href: "/egitim/sikca-sorulan-sorular" }}
            items={faqs}
          />
          <ContactForm
            id="iletisim"
            title="Detaylı bilgi için iletişime geçin"
            products={[product.name]}
            sources={SOURCES}
            captcha="/images/kurumsal/veri-servisleri/captcha.png"
            // Eski sayfadaki "Görüşmede neleri ele alacağız?" içeriği
            intro={{
              description:
                "Borsanızın kapsamını; ürün, operasyon ve entegrasyon ihtiyaçlarınız üzerinden birlikte belirleyelim.",
              steps: [
                { title: "İhtiyacınızı anlayalım", description: "Hedefler, mevcut sistemler ve öncelikler." },
                { title: "İlgili ekranları gösterelim", description: "Web, mobil ve operasyon akışları." },
                { title: "Kapsamı netleştirelim", description: "Ürün bileşenleri, bağlantılar ve sonraki adım." },
              ],
            }}
          />
        </div>
      </main>
      <Footer />
    </>
  );
}
