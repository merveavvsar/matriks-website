import type { Metadata } from "next";
import { Footer } from "@/components/layout/footer";
import { ContactForm } from "@/components/kurumsal/contact-form";
import { DocCode, DocLink } from "@/components/kurumsal/doc-content";
import { ServiceDoc, type ServiceProduct } from "@/components/kurumsal/service-content";
import { SoftwareSchema } from "@/components/kurumsal/software-schema";
import { Navbar } from "@/components/layout/navbar";
import { SmoothScroll } from "@/components/layout/smooth-scroll";

const PATH = "/urunler/emir-yonetim-sistemleri";
// Meta başlık ve açıklama dokümanın "SEO Bilgileri" tablosundan (ayraç sitenin diğer sayfalarındaki gibi " — ")
const META_TITLE = "Emir ve Risk Yönetim Sistemi (OMS)";
const META_DESCRIPTION =
  "PAY, VİOP, BAP ve KMTP için emir öncesi risk kontrolü, anlık portföy takibi ve FIX ile emir iletimi sunan OMS.";

export const metadata: Metadata = {
  title: `${META_TITLE} — Matriks`,
  description: META_DESCRIPTION,
  alternates: { canonical: PATH },
};

// Kurumsal ürün detay sayfası: Emir ve risk yönetim sistemleri (Kurumsal menüde "Emir yönetim sistemleri"). İçerik,
// kullanıcının paylaştığı "Emir ve Risk Yönetim Sistemleri (PAY / VİOP / BAP / KMTP / FX)" dokümanından birebir
// (2026-12-08). Üstte sekme yok, tüm OMS ürünleri tek sayfada alt alta; yan menüden ilgili bölüme gidilir (kullanıcı
// isteği, 2026-12-08; önceden her OMS bir sekmeydi). Dokümandaki editör notları yayınlanmaz; metni olmayan "FX OMS"
// başlığı, Takasbank OMS'leri ve KMTP OMS (kullanıcı isteği, 2026-12-08) sayfada yok. Üst bölümün alt metni dokümanın meta açıklaması.
// Doküman düzeni (kullanıcı isteği, 2026-12-08: referans dokümanlardaki gibi tablo, özet, not kutusu): girişte sistemin
// akışı özet satırlarında ve ürünler tabloda; her OMS'in özellikleri onay işaretli listede, en sonda karşılaştırma
// tablosu. Metinler dokümandan; özet ve tablolardaki ifadeler aynı metinlerden. Koyu tema; SSS yok (dokümanda yok)
const F = {
  inMemory: "Emir iletimi öncesi In-Memory risk hesaplaması",
  span: "Emir iletimi öncesi SPAN algoritmasıyla risk hesaplaması",
  params: "Özelleştirilebilir, gelişmiş risk parametreleri",
  portfolio: "Anlık portföy takibi",
  account: "Anlık hesap bilgileri takibi",
  margin: "Anlık teminat ve risk göstergeleri takibi",
  bapPortfolio: "Anlık portföy, bakiye ve limit göstergeleri takibi",
  screens: "Farklı özelliklere sahip çok sayıda emir giriş ekranı",
  arbitrage: "Arbitraj ve rollover (vade yenileme) ekranı",
  reports: "Yatırım uzmanı ve yatırımcı bazında anlık ve tarihsel sorgulanabilen emir ve işlem raporları",
  fix: "FIX bağlantı protokolleri üzerinden emir iletimi",
  stream: "Matriks Fast Stream Server üzerinden piyasa veri yayını",
};

const product: ServiceProduct = {
  name: "Emir ve Risk Yönetim Sistemleri",
  blocks: [
    {
      title: "Emir ve Risk Yönetim Sistemleri (PAY / VİOP / BAP / KMTP / FX)",
      menuLabel: "Emir ve Risk Yönetim Sistemleri",
      doc: [
        {
          kind: "p",
          text: "Matriks Emir ve Risk Yönetim Sistemleri (OMS), Borsa İstanbul üyelerinin dijital kanallar ve yatırım uzmanı ekranları üzerinden işlem yapmasını sağlayan emir ve risk yönetimi otomasyonudur. Emirler iletilmeden önce risk hesaplaması yapılır, emir iletimi FIX bağlantı protokolleri üzerinden sağlanır ve piyasa verisi Matriks Fast Stream Server kanalından alınır.",
        },
        // Paragraftaki akışın özeti
        {
          kind: "specs",
          items: [
            // Figma 6814:2384 (2026-12-16); "Emir İletim"deki büyük harf cümle düzenine göre küçültüldü
            { label: "Risk hesaplaması", value: "Emir iletim öncesi ve sonrası in-memory hesaplama" },
            { label: "Emir iletimi", value: <DocCode>FIX</DocCode> },
            { label: "Piyasa verisi", value: "Matriks Fast Stream Server" },
          ],
        },
        // Ürünler: bölümlerindeki metinlerden piyasa ve risk hesaplaması
        {
          kind: "table",
          columns: ["Ürün", "Piyasa", "Risk hesaplaması"],
          rows: [
            [<DocLink key="l" href="#pay-oms">PAY OMS</DocLink>, "Pay Piyasası", <DocCode key="c">In-Memory</DocCode>],
            [
              <DocLink key="l" href="#viop-oms">VİOP OMS</DocLink>,
              "Vadeli İşlem ve Opsiyon Piyasası",
              <DocCode key="c">SPAN</DocCode>,
            ],
            [<DocLink key="l" href="#bap-oms">BAP OMS</DocLink>, "Borçlanma Araçları Piyasası", <DocCode key="c">In-Memory</DocCode>],
          ],
        },
      ],
    },
    {
      title: "PAY OMS – Pay Piyasası Emir ve Risk Yönetimi",
      menuLabel: "PAY OMS",
      doc: [
        {
          kind: "p",
          text: "PAY OMS, Borsa İstanbul üyelerinin Pay Piyasası ürünlerinde dijital kanallar ve yatırım uzmanı ekranları üzerinden işlem yapmasını sağlar.",
        },
        {
          kind: "checks",
          columns: 2,
          items: [F.inMemory, F.params, F.portfolio, F.account, F.screens, F.arbitrage, F.reports, F.fix, F.stream],
        },
      ],
    },
    {
      title: "VİOP OMS – Vadeli İşlem ve Opsiyon Piyasası Emir ve Risk Yönetimi",
      menuLabel: "VİOP OMS",
      doc: [
        {
          kind: "p",
          text: "VİOP OMS, Borsa İstanbul üyelerinin Vadeli İşlem ve Opsiyon ürünlerinde dijital kanallar ve yatırım uzmanı ekranları üzerinden işlem yapmasını sağlar.",
        },
        // Risk hesaplama yöntemi ürünü ayırdığı için not kutusunda
        { kind: "callout", text: "Emir iletimi öncesi risk, SPAN algoritmasına göre hesaplanır." },
        {
          kind: "checks",
          columns: 2,
          items: [F.span, F.params, F.portfolio, F.margin, F.screens, F.arbitrage, F.reports, F.fix, F.stream],
        },
      ],
    },
    {
      title: "BAP OMS – Borçlanma Araçları Piyasası Emir ve Risk Yönetimi",
      menuLabel: "BAP OMS",
      doc: [
        {
          kind: "p",
          text: "BAP OMS, Borsa İstanbul üyelerinin Borçlanma Araçları Piyasası pazarlarında dijital kanallar ve yatırım uzmanı ekranları üzerinden işlem yapmasını sağlar.",
        },
        { kind: "checks", columns: 2, items: [F.inMemory, F.params, F.bapPortfolio, F.fix, F.stream] },
      ],
    },
    {
      // Onay işaretleri Figma'daki karşılaştırma tablosundan (6814:2701, kullanıcı isteği, 2026-12-16)
      title: "Özellik karşılaştırması",
      doc: [
        {
          kind: "matrix",
          columns: ["Özellik", "PAY", "VİOP", "BAP"],
          rows: [
            { label: F.inMemory, values: [true, true, true] },
            { label: F.span, values: [false, true, false] },
            { label: F.params, values: [true, true, true] },
            { label: F.portfolio, values: [true, true, false] },
            { label: F.account, values: [true, true, true] },
            { label: F.margin, values: [true, true, true] },
            { label: F.bapPortfolio, values: [true, true, true] },
            { label: F.screens, values: [true, true, false] },
            { label: F.arbitrage, values: [true, true, false] },
            { label: F.reports, values: [true, true, true] },
            { label: F.fix, values: [true, true, true] },
            { label: F.stream, values: [true, true, true] },
          ],
        },
      ],
    },
  ],
};

// İletişim formundaki ürün seçenekleri: sayfadaki OMS ürünleri
const FORM_PRODUCTS = ["PAY OMS", "VİOP OMS", "BAP OMS"];

// Eski sitedeki "Biz nereden ulaştınız?" seçenekleri
const SOURCES = ["Arama motoru", "Sosyal medya", "Tavsiye", "Diğer"];

export default function OrderManagementPage() {
  return (
    <>
      <SmoothScroll />
      <Navbar dark />
      <main className="bg-background">
        <SoftwareSchema name={META_TITLE} description={META_DESCRIPTION} path={PATH} />
        <ServiceDoc
          eyebrow="Kurumsal altyapı"
          title="Emir ve risk yönetim sistemleri"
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
