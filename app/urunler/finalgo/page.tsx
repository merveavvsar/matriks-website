import type { Metadata } from "next";
import { Footer } from "@/components/layout/footer";
import { AlgoPlatformDiagram } from "@/components/kurumsal/algo-platform-diagram";
import { ContactForm } from "@/components/kurumsal/contact-form";
import { DocCode, DocLink } from "@/components/kurumsal/doc-content";
import { ServiceDoc, type ServiceProduct } from "@/components/kurumsal/service-content";
import { Navbar } from "@/components/layout/navbar";
import { SmoothScroll } from "@/components/layout/smooth-scroll";

export const metadata: Metadata = {
  title: "FinALGO — Matriks",
  description:
    "Sunucular üzerinde çalışan, kesintisiz ve güvenilir hizmet sağlayan algoritmik işlem platformu: hazır algoritmalar, toplu emir, ikili işlem, arbitraj ve vade aktarım robotları.",
  alternates: { canonical: "/urunler/finalgo" },
};

const IMG = "/images/kurumsal/finalgo";
const ICONS = `${IMG}/icons`;

// Kurumsal ürün detay sayfası: FinALGO. Eski web sitesindeki "Algoritmik İşlem Platformları" sayfasının FinALGO sekmesi
// (matriksdata.com → Ürünlerimiz → Kurumsal Hizmet ve Servisler → Algoritmik İşlem Platformları). Eski sitede FinALGO
// ve HFT aynı sayfada sekmeydi; burada iki ayrı sayfa (kullanıcı isteği, 2026-12-07). Diğer kurumsal ürün sayfalarının
// düzeniyle: üst bölüm, tanım, yan menülü içerik ve iletişim formu. Eski sayfada SSS yok. Tek ürün olduğu için
// "Ürünlerimiz" başlığı ve ürün sekmeleri yok. Koyu tema.
// Kullanıcı isteği: yalnızca eski sitedeki metinler kullanılır. Eski sitedeki yazım hatası düzeltildi ("müdahelesi" →
// "müdahalesi", HFT sayfasındaki gibi). Eski sitede FinALGO metninin sonunda tanım paragrafı tekrar ediyordu; tanım
// bölümünde zaten olduğu için tekrarlanmadı
// Eski sitedeki beş algoritma grubunun maddeleri (metinler aynen). "Ad: açıklama" maddeleri tabloda iki sütun
const READY = [
  "VWAP: Hacim Ağırlıklı Ortalama Fiyat Hedefli (Volume Weighted Average Price)",
  "TWAP: Zamana yayılan Ortalama Fiyat Hedefli (Time Weighted Average)",
  "POV: Zaman İçinde Gerçekleşen İşlem Oranına Göre (Percentage of Volume)",
  "POV - Passive Balancer: POV işlemlerini pasif kademelerde yöneten algoritma.",
];
const BULK = [
  "BULK AT LIMIT: Seans içi toplu işlem robotu (Excel tablo kopyalama)",
  "BULK AT MARKET: Seans içi toplu işlem robotu (Excel tablo kopyalama)",
  "MARKET ON CLOSE: Kapanış Seansında toplu işlem robotu (Excel tablo kopyalama)",
  "AT MARKET OPEN UNCROSSING (MARKET): Eşleşme anında toplu market emri",
  "AT MARKET OPEN UNCROSSING (LIMIT): Eşleşme anında toplu limit emri",
  "AT MARKET OPEN (LIMIT): Başlama anında toplu limit emri",
  "AT MARKET OPEN (MARKET): Başlama anında toplu market emri",
  "LIMIT ON OPEN ORDER (LOO): Başlama anında açılış fiyatına göre toplu limit emri",
  "MARKET ON OPEN ORDER (MOO): Başlama anında toplu market emri",
];
const PAIR = [
  "Pair Trade for Spot and Futures SPFU: Hisse ile Vadeli arasında istenen oranda değişim robotu (Lot oranında)",
  "Pair Trade PTOP: İki enstrüman arasında istenen oranda değişim robotu (Lot oranında)",
  "Pair Trade MTOM: İki enstrüman arasında istenen oranda değişim robotu (TL oranında)",
  "Arbitrage Robot Spread ( VIOP SAT KIE HİSSE AL ): İşlemlerin KİE ile yapılması durumunda",
  "Arbitrage Robot Spread KIE(ROLL-PAIR): İşlemlerin KİE ile yapılması durumunda",
];
// Faiz hesaplı arbitraj maddelerinde açıklama yok; sondaki "Grup" / "Tek" ayrı sütunda
const INTEREST = [
  "Arbitrage Robot Faiz (GUN ICI AL/SAT YAP) Grup",
  "Arbitrage Robot Faiz (VIOP SAT HİSSE AL) Grup",
  "Arbitrage Robot Faiz (SADECE PORTFOY KAPATMA YAP) Grup",
  "Arbitrage Robot Faiz (VIOP SAT HİSSE AL) Tek",
];
const ROLL = [
  "ROLL: Vadeli piyasada vadeli kontrat aktarma robotu",
  "Arbitrage Robot Spread KIE(ROLL-PAIR): Spread değerine göre kullanılabilir",
  "Arbitrage Robot Spread ( VIOP SAT KIE HİSSE AL ): İşlemlerin KİE ile yapılması durumunda",
  "BASKET ORDER (XU030): Viop kontratı ile XU030 endeksinde bulunan hisselerin karşılıklı işlem robotu",
];

/** "Ad: açıklama" maddesi → tablo satırı (ad, açıklama) */
const rows = (items: string[]) =>
  items.map((item) => {
    const i = item.indexOf(": ");
    return [item.slice(0, i).trim(), item.slice(i + 2)];
  });

// Algoritma grupları: yan menüdeki adlar ve bölüm adresleri (adresler başlıklardan; slugify istemci modülünde olduğu
// için elle)
const GROUPS = [
  { title: "Hazır Algoritmalardan Örnekler", menu: "Hazır Algoritmalar", id: "hazir-algoritmalar", items: READY },
  { title: "Toplu Emir Gönderim Algoritmaları", menu: "Toplu Emir Gönderim", id: "toplu-emir-gonderim", items: BULK },
  { title: "İkili İşlem Algoritmaları", menu: "İkili İşlem", id: "ikili-islem", items: PAIR },
  { title: "Faiz Hesaplı Arbitraj Algoritmaları", menu: "Faiz Hesaplı Arbitraj", id: "faiz-hesapli-arbitraj", items: INTEREST },
  { title: "Vade Aktarım ve Basket Algoritmaları", menu: "Vade Aktarım ve Basket", id: "vade-aktarim-ve-basket", items: ROLL },
];

const TABLE_HEAD = ["Algoritma", "Açıklama"];

// Doküman düzeni (kullanıcı isteği, 2026-12-08: Polar dokümanları gibi): FinALGO bölümünde metnin altında platformun
// özeti ve aynı anda kullanılabilen veriler, en altta algoritma gruplarına bağlantı kartları; her grubun algoritmaları
// "Algoritma / Açıklama" tablosunda. Özet, etiket ve not kutularındaki ifadeler aynı metinlerden
const product: ServiceProduct = {
  name: "FinALGO",
  blocks: [
    {
      title: "FinALGO",
      doc: [
        {
          kind: "p",
          text: "Bir Matriks ürünü olan FinALGO, sunucular üzerinde çalışan, kesintisiz, güvenilir hizmet sağlayan bir algoritmik işlem platformudur.",
        },
        {
          kind: "p",
          text: "Tüm yapı, donanım ve yazılımı ile en son teknolojiye sahip yüksek hızlı veri merkezinde barındırılmaktadır. FinALGO, esneklik içeren, hızlı algoritmalar ile işlem yapmak isteyen yatırımcılara önemli avantajlar sağlar.",
        },
        {
          kind: "p",
          text: "FinALGO Bulut üzerinde çalışmaktadır. Çalışan algoritmalara Mobil veya bilgisayarlarınızdan erişebilme rahatlığı sağlar, saniyede 500.000 işlem yapabilme kapasitesine sahiptir. Anlık tick data, kademe güncellenmeleri, bar data ve gerçekleşen işlemlerdeki aracı kurum bilgileri ve benzeri her türlü datayı aynı anda kullanabilirsiniz.",
        },
        // Paragrafların özeti
        {
          kind: "specs",
          items: [
            { label: "Barındırma", value: "Yüksek hızlı veri merkezi" },
            { label: "Çalışma ortamı", value: "Bulut" },
            { label: "Erişim", value: "Mobil veya bilgisayar" },
            { label: "Kapasite", value: "Saniyede 500.000 işlem" },
          ],
        },
        { kind: "h3", text: "Aynı anda kullanılabilen veriler" },
        {
          kind: "tags",
          items: ["Anlık tick data", "Kademe güncellemeleri", "Bar data", "Gerçekleşen işlemlerdeki aracı kurum bilgileri"],
        },
        { kind: "h3", text: "Algoritma grupları" },
        {
          kind: "cards",
          columns: 3,
          items: GROUPS.map((g) => ({ title: g.menu, meta: `${g.items.length} algoritma`, href: `#${g.id}` })),
        },
      ],
    },
    {
      title: GROUPS[0].title,
      menuLabel: GROUPS[0].menu,
      doc: [{ kind: "table", wrap: true, columns: TABLE_HEAD, rows: rows(READY) }],
    },
    {
      title: GROUPS[1].title,
      menuLabel: GROUPS[1].menu,
      doc: [
        { kind: "table", wrap: true, columns: TABLE_HEAD, rows: rows(BULK) },
        // Maddelerdeki "(Excel tablo kopyalama)" notu
        {
          kind: "callout",
          text: (
            <>
              <DocCode>BULK AT LIMIT</DocCode>, <DocCode>BULK AT MARKET</DocCode> ve <DocCode>MARKET ON CLOSE</DocCode>{" "}
              robotlarında Excel tablo kopyalama kullanılır.
            </>
          ),
        },
      ],
    },
    {
      title: GROUPS[2].title,
      menuLabel: GROUPS[2].menu,
      doc: [{ kind: "table", wrap: true, columns: TABLE_HEAD, rows: rows(PAIR) }],
    },
    {
      title: GROUPS[3].title,
      menuLabel: GROUPS[3].menu,
      doc: [
        {
          kind: "table",
          wrap: true,
          columns: ["Algoritma", "Kapsam"],
          rows: INTEREST.map((item) => {
            const i = item.lastIndexOf(" ");
            return [item.slice(0, i), item.slice(i + 1)];
          }),
        },
      ],
    },
    {
      title: GROUPS[4].title,
      menuLabel: GROUPS[4].menu,
      doc: [
        { kind: "table", wrap: true, columns: TABLE_HEAD, rows: rows(ROLL) },
        // İki spread robotu İkili İşlem grubunda da var
        {
          kind: "callout",
          text: (
            <>
              Arbitrage Robot Spread algoritmaları{" "}
              <DocLink href={`#${GROUPS[2].id}`}>{GROUPS[2].title}</DocLink> arasında da yer alır.
            </>
          ),
        },
      ],
    },
  ],
  // Eski sitedeki altı kutu (illüstrasyon + başlık). İkonlar ikon kütüphanesinden, tek renk çizgi ikon
  features: {
    title: "Özellikler",
    items: [
      { title: "Teknik İndikatör Kütüphanesi", icon: `${ICONS}/line-chart-up-01.svg` },
      { title: "Uçtan Uca Emir Takibi", icon: `${ICONS}/file-search-01.svg` },
      { title: "Candlestick Pattern Algılama", icon: `${ICONS}/bar-chart-square-up-01.svg` },
      { title: "Gerçek Borsa Simülasyonu / Backtest", icon: `${ICONS}/activity.svg` },
      { title: "Çoklu Enstrüman ve Hesap Kullanımı", icon: `${ICONS}/layers-03.svg` },
      { title: "CEP Complex Event Processor", icon: `${ICONS}/data-01.svg` },
    ],
  },
};

// Eski sitedeki "Biz nereden ulaştınız?" seçenekleri
const SOURCES = ["Arama motoru", "Sosyal medya", "Tavsiye", "Diğer"];

export default function FinAlgoPage() {
  return (
    <>
      <SmoothScroll />
      <Navbar dark />
      <main className="bg-background">
        {/* TODO: Alt metin eski sayfada yok; FinALGO metninin ilk cümlesinden türetilen geçici metin */}
        <ServiceDoc
          eyebrow="Algoritmik işlem"
          title="FinALGO"
          lead="Sunucular üzerinde çalışan, kesintisiz ve güvenilir algoritmik işlem platformu."
          cta={{ label: "Satışla iletişime geç", href: "#iletisim" }}
          intro={{
            title: "Matriks Algoritmik İşlem Platformları Nelerdir?",
            paragraphs: [
              "Algoritmik işlemler (otomatik al-sat); zaman, miktar, fiyat ve diğer değişkenlerin kullanılması ile belirlenen stratejiler doğrultusunda insan müdahalesi olmadan, bilgisayar yazılımları ile oluşturulan algoritmalar kullanılarak sermaye piyasası araçlarına yönelik alım-satım emirleri üreten sistemlerdir.",
              "Algoritmik işlemler, piyasanın durumunu çok hızlı bir şekilde değerlendirmek, ne zaman ve nasıl işlem yapılacağını belirlemek ve ardından ortaya çıkan alım satım kararlarını piyasada uygulamak için zengin piyasa bilgileri dizilerini kullanmaktadır.",
            ],
            // Eski sitedeki FinALGO şemasının (ekran.webp) sitenin diliyle yeniden çizimi; içerik aynı
            visual: <AlgoPlatformDiagram />,
          }}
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
