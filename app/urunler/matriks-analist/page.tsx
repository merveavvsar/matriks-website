import type { Metadata } from "next";
import { DocCode, type DocSection } from "@/components/kurumsal/doc-content";
import { DATA_ICONS as ICONS, DataServicePage } from "@/components/kurumsal/data-service-page";
import { MqttArchitectureDiagram } from "@/components/kurumsal/mqtt-architecture-diagram";

export const metadata: Metadata = {
  title: "Matriks Analist API — Matriks",
  description:
    "Matriks Analist: gerçek zamanlı ve gecikmeli piyasa verilerini MQTT, REST API ve QStream servisleriyle sağlayan finansal içerik altyapısı.",
  alternates: { canonical: "/urunler/matriks-analist" },
};

const MARKET_DATA = "Market Verileri (BIST, VIOP, Yurtdışı Endeksleri, Pariteler, Kripto Paralar vb.)";

// Kurumsal ürün detay sayfası: Matriks Analist API (Kurumsal menü → Veri ve içerik sağlama). Eskiden "Veri ve içerik
// sağlayıcı servisler" sayfasının ilk sekmesiydi; metinler aynı (Figma 5466:45795). Doküman düzeninde (2026-12-08):
// girişteki tablo, giriş metnindeki üç servisi (veri türü ve iletim protokolleriyle) özetler; değerler sayfadaki metinlerden
const sections: DocSection[] = [
  {
    id: "mqtt",
    title: "MQTT Servisleri",
    blocks: [
      {
        kind: "p",
        text: "MQTT publish/subscribe mekanizmasına dayanan bir veri iletim protokolüdür. Mqtt servislerimiz Websocket ve Tcp protokollerini desteklemektedir. Client, her bir enstrüman ve veri tipi için ayrı ayrı subscriptionlar kurarak veriyi alır.",
      },
      {
        kind: "p",
        text: "Publish/subscribe mekanizması sayesinde kullanıcı bütün veri yerine sadece ihtiyacı olan veriyi alarak, bant genişliğinden ve kaynak tüketiminden tasarruf sağlamış olur. Bu subscriptionlar üzerinden iletilen her bir mesaj ProtocolBuffer ile kodlanmaktadır. Bu sayede iletilen veri boyutu küçültülerek daha düşük bandwidth tüketimi sağlanmaktadır.",
      },
      // Eski sitedeki mqtt.png şemasının sitenin diliyle yeniden çizimi (içerik aynı)
      { kind: "visual", node: <MqttArchitectureDiagram /> },
      { kind: "h3", text: "MQTT ile sağlanan içerikler" },
      {
        kind: "items",
        items: [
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
    ],
  },
  {
    id: "rest-api",
    title: "REST API Servisleri",
    blocks: [
      {
        kind: "p",
        text: "REST API servisleri uygulamalar arasında veri alışverişini sağlayan bir arayüzdür. REST API’lerimiz, standart HTTP protokollerini kullanarak uygulamalarınızla veri alışverişini kolaylaştırır ve esnek bir yapı sunar. Geliştirici dostu yapısı sayesinde, çeşitli platformlar arasında sorunsuz bir entegrasyon imkânı tanır ve kullanıcıların iş süreçlerini hızlandırmalarına yardımcı olur.",
      },
      {
        kind: "p",
        text: "Yüksek performans ve güvenlik öncelikli tasarımımızla, API’lerimiz veri akışını optimize ederken, özelleştirilebilir ve genişletilebilir altyapımız gelecekteki ihtiyaçlarınıza da cevap verecek şekilde geliştirilmiştir.",
      },
      { kind: "h3", text: "REST API servisleri ile sağlanan içerikler" },
      {
        kind: "items",
        items: [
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
    ],
  },
  {
    id: "qstream",
    title: "QStream",
    blocks: [
      {
        kind: "p",
        text: "QStream, sorgulanabilir bir tarihsel veri aktarım servisidir. Piyasa simülasyonları ve backtestler için tasarlanmıştır. QStream’de her bir kullanıcıya özel ayrı instancelar çalışmaktadır. QStream’in sorgu sözdizimi, SQL’in veri sorgulamadaki büyük başarısı örnek alınarak benzer şekilde tasarlanmıştır. Veriler, TCP üzerinden nanomsg PAIR protokolü ile iletilir.",
      },
      // Metnin akış özelliklerini anlatan kısmı not kutusunda öne çıkar
      {
        kind: "callout",
        text: "Veriler istenilen günü canlandıracak şekilde aynı sırayla ve aynı hızda akar. Sorgu esnasında, veri akış hızı değiştirilebilmektedir. Veri akmaya başladıktan sonra akışı durdurma (pause) ve yeniden devam etme (resume) mümkündür.",
      },
      {
        kind: "p",
        text: "QStream üzerinden iletilen mesajlar Mqtt’de olduğu gibi ProtocolBuffer ile kodlanmıştır ve veri formatı Mqtt servisleri ile uyumludur.",
      },
      { kind: "h3", text: "QStream ile sağlanan içerikler" },
      {
        kind: "items",
        items: [MARKET_DATA, "Gerçekleşen İşlemler", "Derinlik", "Emir Defteri", "Seans saatleri", "Zaman bilgisi (timestamp)"],
      },
    ],
  },
  {
    id: "altyapi",
    title: "Altyapı ve servisler",
    blocks: [
      {
        kind: "cards",
        columns: 3,
        items: [
          { title: "Docker+Kubernetes Altyapısı", icon: `${ICONS}/server-02.svg` },
          { title: "Veri Saklama Cassandra Veri Tabanı Demeti", icon: `${ICONS}/data-01.svg` },
          { title: "QStream Veri Aktarım Servisi", icon: `${ICONS}/arrow-switch.svg` },
          { title: "MQTT Servisleri", icon: `${ICONS}/server-01.svg` },
          { title: "Rest API Servisleri", icon: `${ICONS}/settings.svg` },
          { title: "Federatif Güvenlik Modeli", icon: `${ICONS}/shield-check.svg` },
        ],
      },
    ],
  },
];

export default function MatriksAnalistPage() {
  return (
    <DataServicePage
      title="Matriks Analist API"
      // Giriş cümlesi ürün metninin ilk cümlesi
      lead="Matriks Analist, yeni nesil finansal içerik sağlama sistemi olarak tasarlanmıştır ve büyük veri altyapısı üzerine kurulmuştur."
      productName="Matriks Analist"
      intro={[
        {
          kind: "p",
          text: "Altyapı, kolay ölçeklenebilir mikro servis mimarisi ile inşa edilmiştir ve Matriks tarafından geliştirilen birçok uygulamanın yanı sıra büyük kurumlara ait bazı web siteleri ve mobil uygulamalara da veri sağlamaktadır.",
        },
        {
          kind: "p",
          text: "Matriks Analist altyapısı, gerçek zamanlı ve 15 dakika gecikmeli verileri MQTT protokolü kullanarak stream olarak sağlamaktadır. Ayrıca tarihsel ve hesaplanmış veriler, Rest servisleri aracılığıyla elde edilebilir. Ayrıca QStream adı verilen bir servis ile geçmiş tarihteki bir güne ait veriler de stream olarak sağlanabilmektedir.",
        },
        {
          kind: "table",
          columns: ["Servis", "Veri", "İletim"],
          rows: [
            [
              <a key="m" href="#mqtt" className="underline decoration-foreground-muted underline-offset-4 hover:decoration-foreground">
                MQTT Servisleri
              </a>,
              "Gerçek zamanlı ve 15 dakika gecikmeli veriler, stream",
              <span key="p" className="flex flex-wrap gap-1.5">
                <DocCode>Websocket</DocCode>
                <DocCode>Tcp</DocCode>
                <DocCode>ProtocolBuffer</DocCode>
              </span>,
            ],
            [
              <a key="r" href="#rest-api" className="underline decoration-foreground-muted underline-offset-4 hover:decoration-foreground">
                REST API Servisleri
              </a>,
              "Tarihsel ve hesaplanmış veriler",
              <DocCode key="h">HTTP</DocCode>,
            ],
            [
              <a key="q" href="#qstream" className="underline decoration-foreground-muted underline-offset-4 hover:decoration-foreground">
                QStream
              </a>,
              "Geçmiş tarihteki bir güne ait veriler, stream",
              <span key="p" className="flex flex-wrap gap-1.5">
                <DocCode>TCP</DocCode>
                <DocCode>nanomsg PAIR</DocCode>
                <DocCode>ProtocolBuffer</DocCode>
              </span>,
            ],
          ],
        },
      ]}
      sections={sections}
    />
  );
}
