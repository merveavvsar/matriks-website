import type { Metadata } from "next";
import { FaqSection } from "@/components/shared/faq-section";
import { Footer } from "@/components/layout/footer";
import { ContactForm } from "@/components/kurumsal/contact-form";
import { ServiceHero, ServiceIntro, ServiceProducts, type ServiceProduct } from "@/components/kurumsal/service-content";
import { Navbar } from "@/components/layout/navbar";
import { SmoothScroll } from "@/components/layout/smooth-scroll";
import { faqs } from "@/lib/faqs";

export const metadata: Metadata = {
  title: "Veri ve içerik sağlayıcı servisler — Matriks",
  description:
    "Matriks Analist: gerçek zamanlı ve gecikmeli piyasa verilerini MQTT, REST API ve QStream servisleriyle sağlayan finansal içerik altyapısı.",
  alternates: { canonical: "/urunler/veri-ve-icerik-saglayici-servisler" },
};

const IMG = "/images/kurumsal/veri-servisleri";

const MARKET_DATA = "Market Verileri (BIST, VIOP, Yurtdışı Endeksleri, Pariteler, Kripto Paralar vb.)";

// Özellik kartları (Figma 6019:50071): ikonlar Figma'dan (24px, maske)
const ICONS = `${IMG}/icons`;

// Ürün içerikleri (Figma 5466:45795). Metinler Figma'dan. TODO: XML Feeder, Stream Server ve DB Matriks'in içerikleri
// Figma'da yok; şimdilik tek satırlık yer tutucu
const products: ServiceProduct[] = [
  {
    name: "Matriks Analist",
    features: {
      title: "Altyapı ve servisler",
      items: [
        { title: "Docker+Kubernetes Altyapısı", icon: `${ICONS}/server-02.svg` },
        { title: "Veri Saklama Cassandra Veri Tabanı Demeti", icon: `${ICONS}/data-01.svg` },
        { title: "QStream Veri Aktarım Servisi", icon: `${ICONS}/arrow-switch.svg` },
        { title: "MQTT Servisleri", icon: `${ICONS}/server-01.svg` },
        { title: "Rest API Servisleri", icon: `${ICONS}/settings.svg` },
        { title: "Federatif Güvenlik Modeli", icon: `${ICONS}/shield-check.svg` },
      ],
    },
    blocks: [
      {
        title: "Matriks Analist",
        paragraphs: [
          "Matriks Analist, yeni nesil finansal içerik sağlama sistemi olarak tasarlanmıştır ve büyük veri altyapısı üzerine kurulmuştur. Altyapı, kolay ölçeklenebilir mikro servis mimarisi ile inşa edilmiştir ve Matriks tarafından geliştirilen birçok uygulamanın yanı sıra büyük kurumlara ait bazı web siteleri ve mobil uygulamalara da veri sağlamaktadır.",
          "Matriks Analist altyapısı, gerçek zamanlı ve 15 dakika gecikmeli verileri MQTT protokolü kullanarak stream olarak sağlamaktadır. Ayrıca tarihsel ve hesaplanmış veriler, Rest servisleri aracılığıyla elde edilebilir. Ayrıca QStream adı verilen bir servis ile geçmiş tarihteki bir güne ait veriler de stream olarak sağlanabilmektedir.",
        ],
      },
      {
        title: "MQTT Servisleri",
        image: {
          src: `${IMG}/mqtt.png`,
          width: 1022,
          height: 968,
          alt: "MQTT servis mimarisi: veri kaynakları, broker ve istemciler arasındaki akış",
        },
        paragraphs: [
          "MQTT publish/subscribe mekanizmasına dayanan bir veri iletim protokolüdür. Mqtt servislerimiz Websocket ve Tcp protokollerini desteklemektedir. Client, her bir enstrüman ve veri tipi için ayrı ayrı subscriptionlar kurarak veriyi alır.",
          "Publish/subscribe mekanizması sayesinde kullanıcı bütün veri yerine sadece ihtiyacı olan veriyi alarak, bant genişliğinden ve kaynak tüketiminden tasarruf sağlamış olur. Bu subscriptionlar üzerinden iletilen her bir mesaj ProtocolBuffer ile kodlanmaktadır. Bu sayede iletilen veri boyutu küçültülerek daha düşük bandwidth tüketimi sağlanmaktadır.",
        ],
      },
      {
        title: "MQTT ile sağlanan içerikler",
        list: [
          MARKET_DATA,
          "Gerçekleşen İşlemler",
          "Derinlik",
          "Emir Defteri",
          "Haberler",
          "Yükselen/Düşen/Hacimliler (Hisse, Varant, Vadeli ve Opsiyon)",
          "Varant ve Opsiyonlar için hesaplanmış veriler (Volatilite, kaldıraç, delta, gama vb.)",
          "Fiyat ve Haber Alarmları",
        ],
      },
      {
        title: "REST API Servisleri",
        paragraphs: [
          "REST API servisleri uygulamalar arasında veri alışverişini sağlayan bir arayüzdür. REST API’lerimiz, standart HTTP protokollerini kullanarak uygulamalarınızla veri alışverişini kolaylaştırır ve esnek bir yapı sunar. Geliştirici dostu yapısı sayesinde, çeşitli platformlar arasında sorunsuz bir entegrasyon imkânı tanır ve kullanıcıların iş süreçlerini hızlandırmalarına yardımcı olur.",
          "Yüksek performans ve güvenlik öncelikli tasarımımızla, API’lerimiz veri akışını optimize ederken, özelleştirilebilir ve genişletilebilir altyapımız gelecekteki ihtiyaçlarınıza da cevap verecek şekilde geliştirilmiştir.",
        ],
      },
      {
        title: "REST API servisleri ile sağlanan içerikler",
        // Figma'da ilk madde iki maddeye bölünmüş ("…Kripto" / "Paralar vb.)"); tek madde yapıldı
        list: [
          "Grafik Bar Verileri (BİST, VIOP, Yurtdışı Endeksleri, Pariteler, Kripto Paralar vb.)",
          "Haber Verileri (KAP Haberleri, Matriks Haberleri vb.)",
          "Temel Analiz Verileri",
          "Ekonomik Takvim",
          "TEFAS Fon Verileri",
          "Halka Arz Verileri",
          "Türev Enstrüman Verileri",
          "Aracı Kurum Analizleri",
          "Takas Analizleri",
          "Çeşitli Piyasa Analizleri",
          "Meta Veriler",
          "Twitter (X) Verileri",
        ],
      },
      {
        title: "QStream",
        paragraphs: [
          "QStream, sorgulanabilir bir tarihsel veri aktarım servisidir. Piyasa simülasyonları ve backtestler için tasarlanmıştır. QStream’de her bir kullanıcıya özel ayrı instancelar çalışmaktadır. QStream’in sorgu sözdizimi, SQL’in veri sorgulamadaki büyük başarısı örnek alınarak benzer şekilde tasarlanmıştır. Veriler, TCP üzerinden nanomsg PAIR protokolü ile iletilir.",
          "QStream üzerinden iletilen mesajlar Mqtt’de olduğu gibi ProtocolBuffer ile kodlanmıştır ve veri formatı Mqtt servisleri ile uyumludur. Veriler istenilen günü canlandıracak şekilde aynı sırayla ve aynı hızda akar. Sorgu esnasında, veri akış hızı değiştirilebilmektedir. Veri akmaya başladıktan sonra akışı durdurma (pause) ve yeniden devam etme (resume) mümkündür.",
        ],
      },
      {
        title: "QStream ile sağlanan içerikler",
        list: [
          MARKET_DATA,
          "Gerçekleşen İşlemler",
          "Derinlik",
          "Emir Defteri",
          "Seans saatleri",
          "Zaman bilgisi (timestamp)",
        ],
      },
    ],
  },
  ...["XML Feeder", "Stream Server", "DB Matriks"].map((name) => ({
    name,
    blocks: [{ title: name, paragraphs: ["Bu ürünün detayları yakında eklenecek."] }],
  })),
];

// TODO: Açılır liste seçenekleri Figma'da yok; ürünler bu sayfadaki sekmelerden, kaynaklar geçici
const SOURCES = ["Arama motoru", "Sosyal medya", "Tavsiye", "Etkinlik", "Diğer"];

// Kurumsal ürün detay sayfası: Veri ve içerik sağlayıcı servisler (Figma "Kurumsal Ürün sayfası" 5466:45792, 2026-11-27
// güncel). Üst bölüm, tanım ve ürünler koyu; SSS ve iletişim formu açık tema. Navbar koyu (Figma). Navbar menüsünden,
// footer'dan ve ana sayfadaki kurumsal ürünler bölümünden gelinir
export default function DataServicesPage() {
  return (
    <>
      <SmoothScroll />
      <Navbar dark />
      <main className="bg-background">
        {/* TODO: Alt metin Figma'da lorem ipsum; geçici metin */}
        <ServiceHero
          title={"Veri ve içerik\nsağlayıcı servisler"}
          subtitle="Gerçek zamanlı ve tarihsel piyasa verilerini tek altyapıdan sağlayın."
          cta={{ label: "Satışla iletişime geç", href: "#iletisim" }}
        />
        <ServiceIntro
          title="Veri ve içerik sağlayıcı servisler nelerdir?"
          paragraphs={[
            "Bir içerik sağlayıcı bileşeni, istek üzerine bir uygulamadan diğerlerine veri sağlar. Bu tür istekler, ContentResolver sınıfının yöntemleri tarafından işlenir.",
            "Bir içerik sağlayıcı, verilerini depolamak için farklı yollar kullanabilir ve veriler bir veritabanında, dosyalarda ve hatta bir ağ üzerinde depolanabilir.",
          ]}
          image={{
            src: `${IMG}/hero.jpg`,
            width: 3316,
            height: 960,
            alt: "Beyaz zemin üzerinde yükselen yeşil ve kırmızı mum grafikleri",
          }}
        />
        <ServiceProducts products={products} />
        <div data-theme="inverse" className="bg-background">
          {/* Sık sorulan sorular (Figma 6019:49827, ortalı görünüm): ana sayfadaki sorular. TODO: "Tüm soruları gör"
              linki geçici */}
          <FaqSection
            centered
            id="sss"
            title="Sık sorulan sorular"
            description="Aradığınız cevabı bulamadınız mı?"
            link={{ label: "Tüm soruları gör", href: "#sss" }}
            items={faqs}
          />
          <ContactForm
            id="iletisim"
            title="Detaylı bilgi için iletişime geçin"
            products={products.map((p) => p.name)}
            sources={SOURCES}
            captcha={`${IMG}/captcha.png`}
          />
        </div>
      </main>
      <Footer />
    </>
  );
}
