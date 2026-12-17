import type { Metadata } from "next";
import { Footer } from "@/components/layout/footer";
import { ContactForm } from "@/components/kurumsal/contact-form";
import { SdkIllustration } from "@/components/kurumsal/sdk-illustration";
import { ServiceDoc, type ServiceProduct } from "@/components/kurumsal/service-content";
import { Navbar } from "@/components/layout/navbar";
import { SmoothScroll } from "@/components/layout/smooth-scroll";

export const metadata: Metadata = {
  title: "Kurum markalı uygulamalar — Matriks",
  description:
    "App in App ve Mobil SDK: kurumunuzun markasıyla mobil borsa uygulamaları için hazır ekranlar ve Matriks veri servislerine bağlanan kod kütüphaneleri.",
  alternates: { canonical: "/urunler/kurum-markali-uygulamalar" },
};

const IMG = "/images/kurumsal/kurum-markali-uygulamalar";
const ICONS = `${IMG}/icons`;

// Kurumsal ürün detay sayfası: Kurum markalı uygulamalar. Eski sitede iki ayrı sayfa olan App in App ve Mobil SDK
// (matriksdata.com → Ürünlerimiz → Kurumsal Hizmet ve Servisler) tek sayfada, "Veri ve içerik sağlayıcı servisler"
// sayfasındaki gibi ürün sekmeleriyle (kullanıcı isteği, 2026-12-07). "#app-in-app" / "#mobil-sdk" ilgili sekmeyi açar.
// Her ürünün eski sayfadaki "… Nedir?" metni kendi sekmesinin ilk bölümünde kalın giriş cümlesi. Açık tema (kullanıcı isteği, 2026-12-07; "İçerik yönetim sistemi" sayfası gibi).
// Doküman düzeni: tanımın altında iki ürüne bağlantı kartları; avantajlar onay işaretli, modüller ve içerikler iki
// sütunlu listede (metinler aynı)

// App in App avantajları ve modülleri, Mobil SDK içerikleri (eski siteden)
const APP_ADVANTAGES = [
  "Ana uygulamanın, kendi orijinal ekranları gibi tamamen uyumlu bir parçası olarak çalışır.",
  "Hızlı entegrasyon imkânı sunar.",
  "Geliştirme sürecinde zaman ve maliyet tasarrufu sağlar.",
  "Bakım ihtiyacı için yazılımcı istihdamı gerektirmez.",
  "Regülasyon değişiklikleri gibi tüm süreçlerde ortaya çıkacak yeni gereksinimlere hızlı adaptasyon sağlar.",
  "Müşterinin belirleyeceği UI/UX tasarımlarına göre uyarlanabilir.",
  "Yazılım geliştirme süreci karışık olabilecek özellikleri hazır bir çözüm halinde sunar, know how kullanım imkânı sağlar.",
];

const APP_MODULES = [
  "Login Modülü",
  "Dashboard Modülü",
  "Favoriler Modülü",
  "Portföy Modülü",
  "Pay Piyasası İşlemleri Modülü",
  "VİOP İşlemleri Modülü",
  "Nakit İşlemler Modülü",
  "Halka Arz Modülü",
  "Analiz Modülü",
  "Alarm Modülü",
  "Bildirim ve Duyuru Modülü",
];

const SDK_CONTENTS = [
  "Piyasa Listeleri",
  "Piyasa Verileri İzleme",
  "Fiyat ve Haber Alarmları",
  "Tarihsel Grafik Verileri (Bar Data)",
  "Derinlik",
  "Emir Defteri",
  "Aracı Kurum Dağılımı",
  "Takas Analizi",
  "Kademe Analizi",
  "Yükselen, Düşen, Hacimli Semboller",
  "Haberler",
  "Ekonomik Takvim",
  "Halka Arz",
  "Sermaye Artırımları ve Temettüler",
  "TEFAS Fon Verileri",
  "Şirket Kartı",
  "Para Giriş Çıkışı",
];

const products: ServiceProduct[] = [
  {
    name: "App in App",
    slug: "app-in-app",
    blocks: [
      {
        title: "App in App Çözümleri",
        lead: "App in App, özel ekranları mobil uygulamalara kolayca entegre eden bir çözümdür. Bu sayede kullanıcılar daha kişiselleştirilmiş deneyimlere ulaşırken, geliştirme süreçleri de hız kazanır.",
        paragraphs: [
          "App in App (Uygulama içinde uygulama) ürünü günümüzün hızlı değişen teknolojik ihtiyaçlarına yönelik geliştirilmiş bir mobil uygulama çözümüdür. Bu inovatif çözüm ayrı backend ve frontend bileşenlerine sahip olarak geliştirilmiş ekranları, mobil uygulamalara entegre etme imkânı sunar.",
          "Bu sayede, kullanıcılar geliştirilmiş özel ekranları, istedikleri mobil uygulama içinde kullanarak daha etkileşimli ve özelleştirilmiş deneyimler elde edebilirler. App in App, mobil uygulama geliştirme süreçlerini daha verimli ve esnek hale getirerek, teknolojik ihtiyaçlara hızlı ve etkili bir şekilde cevap verme olanağı sağlar.",
        ],
      },
      {
        title: "App in App Avantajları",
        doc: [{ kind: "checks", items: APP_ADVANTAGES }],
      },
      {
        title: "App in App Modülleri",
        doc: [{ kind: "items", items: APP_MODULES }],
      },
    ],
    // Eski sitedeki altı kutu (görsel + başlık). İkonlar ikon kütüphanesinden, tek renk çizgi ikon
    features: {
      title: "Özellikler",
      items: [
        { title: "Uygulama Geliştirme", icon: `${ICONS}/code-02.svg` },
        { title: "Hazır Kütüphaneler", icon: `${ICONS}/package-01.svg` },
        { title: "Super App", icon: `${ICONS}/layout-grid-01.svg` },
        { title: "Flutter", icon: `${ICONS}/iphone-02.svg` },
        { title: "Kullanıcı Deneyimi", icon: `${ICONS}/user-profile-check.svg` },
        { title: "Özel Tasarımlar", icon: `${ICONS}/palette.svg` },
      ],
    },
  },
  {
    name: "Mobil SDK",
    slug: "mobil-sdk",
    blocks: [
      {
        title: "Mobil SDK Çözümleri",
        lead: "Mobil uygulamaların geliştirilmesinde kullanılan ve sıklıkla SDK olarak bilinen kod kütüphaneleri ile mobil borsa uygulamanızı geliştirirken Matriks'in tecrübesinden faydalanabilir ve geliştirme hızınızı artırırken projenizin verimini büyük ölçüde yükseltebilirsiniz.",
        doc: [
          {
            kind: "p",
            text: "Yazılım geliştirme kitleri, geliştiricilerin uygulama geliştirirken kullandıkları farklı donanım ve araçları barındıran yazılım geliştirme araçlarıdır. Mobil uygulama SDK çözümlerimiz, şirketinizin mobil uygulama geliştirme süreçlerini hızlandırmak ve optimize etmek için tasarlanmış kurumsal bir çözümdür. Geliştirici dostu yapısı sayesinde kolay entegrasyon sağlarken, özelleştirilebilir modüller ile ihtiyaçlarınıza göre şekillendirilebilir. Bu sayede, geliştirme sürecindeki zaman ve maliyet tasarrufunun yanı sıra, kullanıcı deneyiminizi iyileştirerek uygulama performansını en üst düzeye çıkarabilirsiniz.",
          },
          {
            kind: "callout",
            text: "Mobil SDK çözümümüz, Matriks Analist veri yayını servislerine entegrasyonu (veri alımını) kolaylaştıran, backend bir hizmettir. Bir mobil borsa uygulamasında ihtiyaç olabilecek tüm önemli modülleri Mobil SDK aracılığı ile sağlayabiliyoruz.",
          },
        ],
        // Kodla çizilmiş çizgisel illüstrasyon (kullanıcı isteği, 2026-12-09; İçerik yönetim sistemi görseliyle aynı dil;
        // önceki: kullanıcının verdiği mobil-sdk-gorsel.webp)
        visual: <SdkIllustration />,
      },
      {
        title: "Mobil SDK ile Sağlanan İçerikler",
        // Eski sitedeki listenin son satırı ("ve diğer Borsa Analiz Modüllerini kapsar.") listenin altında
        doc: [
          { kind: "items", items: SDK_CONTENTS },
          { kind: "p", text: "ve diğer borsa analiz modülleri" },
        ],
      },
    ],
    // Eski sitedeki altı kutu (görsel + başlık); ikonlar diğer kurumsal sayfalardaki ikon kütüphanesinden
    features: {
      title: "Özellikler",
      items: [
        { title: "Mobil Uygulamalar", icon: `${ICONS}/iphone-02.svg` },
        { title: "Veri Entegrasyonu", icon: `${ICONS}/arrow-switch.svg` },
        { title: "Kod Kütüphanesi", icon: `${ICONS}/code-02.svg` },
        { title: "Borsa Analiz Modülleri", icon: `${ICONS}/bar-chart-square-up-01.svg` },
        { title: "Canlı Borsa Verileri", icon: `${ICONS}/activity.svg` },
        { title: "Yazılım Geliştirme", icon: `${ICONS}/laptop-01.svg` },
      ],
    },
  },
];

// Eski sitedeki "Biz nereden ulaştınız?" seçenekleri
const SOURCES = ["Arama motoru", "Sosyal medya", "Tavsiye", "Diğer"];

export default function BrandedAppsPage() {
  return (
    <>
      <SmoothScroll />
      <Navbar />
      <main data-theme="inverse" className="bg-background text-foreground">
        {/* TODO: Alt metin ve tanım eski sitede yok (iki ayrı sayfaydı); ürünlerin "Nedir?" metinlerinden türetilen geçici metin */}
        <ServiceDoc
          eyebrow="Kurumsal altyapı"
          title="Kurum markalı uygulamalar"
          lead="Kendi markanızla mobil borsa uygulamaları: hazır ekranlar ve geliştirici kütüphaneleri."
          cta={{ label: "Satışla iletişime geç", href: "#iletisim" }}
          intro={{
            title: "Kurum markalı uygulamalar nelerdir?",
            paragraphs: [
              "Kurum markalı uygulamalar, banka ve aracı kurumların kendi markalarıyla mobil borsa uygulamalarını hızla ve düşük maliyetle hayata geçirmeleri için geliştirilmiş çözümlerdir.",
              "App in App ile hazır geliştirilmiş ekranları mevcut uygulamanıza entegre edebilir, Mobil SDK ile Matriks'in veri servislerine bağlanan kod kütüphanelerini kullanarak kendi uygulamanızı geliştirebilirsiniz.",
            ],
            image: {
              // Saydam kenar boşlukları kırpılmış kopya (asıl görselde alt kısım boş, ekranlar yukarıda kalıyordu)
              src: `${IMG}/app-in-app-kirpilmis.webp`,
              width: 1830,
              height: 1450,
              alt: "Mobil uygulamaya entegre edilmiş piyasalar, portföy, hisse detayı ve fon detayı ekranları",
              fit: "contain",
              // Masaüstünde 320px yükseklik, görsel ortada (kullanıcı isteği, 2026-12-08)
              boxHeight: 320,
            },
            // Ürünlere bağlantı kartları: açıklamalar ürün metinlerinin ilk cümleleri
            blocks: [
              {
                kind: "cards",
                columns: 2,
                items: [
                  {
                    title: "App in App",
                    description: "App in App, özel ekranları mobil uygulamalara kolayca entegre eden bir çözümdür.",
                    icon: `${ICONS}/layout-grid-01.svg`,
                    href: "#app-in-app",
                  },
                  {
                    title: "Mobil SDK",
                    description:
                      "Mobil SDK çözümümüz, Matriks Analist veri yayını servislerine entegrasyonu (veri alımını) kolaylaştıran, backend bir hizmettir.",
                    icon: `${ICONS}/code-02.svg`,
                    href: "#mobil-sdk",
                  },
                ],
              },
            ],
          }}
          products={products}
        />
        <div className="bg-background">
          {/* Sık sorulan sorular bölümü yok (kullanıcı isteği, 2026-12-07) */}
          <ContactForm
            id="iletisim"
            title="Detaylı bilgi için iletişime geçin"
            products={products.map((p) => p.name)}
            sources={SOURCES}
            captcha="/images/kurumsal/veri-servisleri/captcha.png"
          />
        </div>
      </main>
      <Footer />
    </>
  );
}
