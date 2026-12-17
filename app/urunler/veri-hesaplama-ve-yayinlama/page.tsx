import type { Metadata } from "next";
import { Footer } from "@/components/layout/footer";
import { ContactForm } from "@/components/kurumsal/contact-form";
import { DataCalcIllustration } from "@/components/kurumsal/data-calc-illustration";
import { DocCode } from "@/components/kurumsal/doc-content";
import { ServiceDoc, type ServiceProduct } from "@/components/kurumsal/service-content";
import { Navbar } from "@/components/layout/navbar";
import { SmoothScroll } from "@/components/layout/smooth-scroll";

export const metadata: Metadata = {
  title: "Veri hesaplama ve yayınlama hizmetleri — Matriks",
  description:
    "Finansal kurumların ihtiyaçlarına göre hesaplanmış verileri, endeks ve gösterge değerlerini, raporları ve analiz servislerini hazırlayıp istenen formatlarda ileten hizmetler.",
  alternates: { canonical: "/urunler/veri-hesaplama-ve-yayinlama" },
};

const IMG = "/images/kurumsal/veri-hesaplama";
const ICONS = `${IMG}/icons`;

// Kurumsal ürün detay sayfası: Veri hesaplama ve yayınlama hizmetleri. Eski web sitesindeki sayfanın içeriği
// (matriksdata.com → Ürünlerimiz → Kurumsal Hizmet ve Servisler → Veri Hesaplama ve Yayınlama Hizmetleri), diğer kurumsal
// ürün sayfalarının düzeniyle: üst bölüm, tanım, yan menülü içerik, SSS ve iletişim formu. Tek ürün olduğu için "Ürünlerimiz"
// başlığı ve ürün sekmeleri yok. Doküman düzeni: tanımın altında üç hizmete bağlantı kartları; hizmetlerin özeti
// etiket/değer satırlarında, enstrümanlar etiketlerde, ek hizmet not kutusunda (metinler aynı). Koyu tema
const product: ServiceProduct = {
  name: "Veri Hesaplama ve Yayınlama Hizmetleri",
  blocks: [
    {
      title: "BYF’ler için Gösterge NAD Hesaplama ve Yayınlanma",
      menuLabel: "Gösterge NAD hesaplama",
      doc: [
        {
          kind: "p",
          text: "Borsa İstanbul’da işlem gören Borsa Yatırım Fonları (BYF’ler) için, fon portföyünde yer alan enstrümanların piyasadaki güncel fiyatları kullanılarak fonun Gösterge Net Aktif Değeri (NAD) Matriks tarafından hesaplanabilmektedir. Hesaplanan Gösterge Net Aktif Değerler, Borsa Yatırım Fonlarının web sitelerinde yayınlanmaktadır ve alım satım işlemlerinde bir referans değer olarak kullanılmaktadır.",
        },
        {
          kind: "p",
          text: "Borsa Yatırım Fonlarının Gösterge Net Aktif Değerleri Matriks uygulamaları ve diğer veri dağıtım firmalarının uygulamalarında da canlı olarak gösterilebilmesi için Matriks tarafından yayınlanmaktadır.",
        },
        // Paragrafların özeti
        {
          kind: "specs",
          items: [
            { label: "Hesaplama", value: "Fon portföyünde yer alan enstrümanların piyasadaki güncel fiyatları kullanılarak" },
            {
              label: "Yayın",
              value: "Borsa Yatırım Fonlarının web siteleri, Matriks uygulamaları ve diğer veri dağıtım firmalarının uygulamaları",
            },
            { label: "Kullanım", value: "Alım satım işlemlerinde referans değer" },
          ],
        },
        { kind: "callout", text: "Gösterge NAD Hesaplama hizmeti Portföy Yönetim Şirketlerine sağlanmaktadır." },
      ],
    },
    {
      title: "Endeks ve Gösterge Hesaplama Hizmetleri",
      menuLabel: "Endeks ve gösterge hesaplama",
      doc: [
        {
          kind: "p",
          text: "Finansal piyasalarda işlem gören enstrümanların belirli tarihteki fiyat ve hacim verilerini kullanarak istenen kurallara bağlı endeks hesaplamaları yapılabilir. Bu hesaplamalar döviz, parite, emtia, hisse senedi, VİOP, opsiyon, varant vb. enstrümanların piyasa verileri kullanılarak yapılabilir.",
        },
        { kind: "tags", items: ["Döviz", "Parite", "Emtia", "Hisse senedi", "VİOP", "Opsiyon", "Varant"] },
        { kind: "p", text: "Hesaplanan endeks veya gösterge değerler için grafik verileri oluşturulması sağlanabilir." },
        {
          kind: "callout",
          tone: "tip",
          text: "Ayrıca tahvil, bono ve opsiyon gibi finansal araçların fiyatlamasını yapan servisleri de geliştirebilmekteyiz.",
        },
      ],
    },
    {
      title: "Hesaplanmış Veri, Rapor ve Analiz Servisleri",
      menuLabel: "Rapor ve analiz servisleri",
      doc: [
        {
          kind: "p",
          text: "Bankalar, aracı kurumlar, portföy yönetim şirketleri vb. finansal kurumların backend sistemlerinde kullanılmak üzere istenen dosya formatlarında piyasa verileri, hesaplanmış veriler, periyodik raporlar hazırlanabilmektedir. Kurumsal yapıların ham veya türetilmiş piyasa verisi ihtiyaçlarında talebe özel geliştirilen raporlama servislerimiz ile çözümler sunmaktayız. Hazırlanan dosyalar web veya rest servisler, sunucular veya veri tabanları aracılığı ile müşterilere iletilebilmektedir.",
        },
        // Paragrafın özeti
        {
          kind: "specs",
          items: [
            { label: "Kurumlar", value: "Bankalar, aracı kurumlar, portföy yönetim şirketleri vb. finansal kurumlar" },
            { label: "İçerik", value: "Piyasa verileri, hesaplanmış veriler, periyodik raporlar" },
            { label: "Format", value: "İstenen dosya formatlarında" },
            {
              label: "İletim",
              value: (
                <span className="flex flex-wrap gap-1.5">
                  <DocCode>Web servis</DocCode>
                  <DocCode>Rest servis</DocCode>
                  <DocCode>Sunucu</DocCode>
                  <DocCode>Veri tabanı</DocCode>
                </span>
              ),
            },
          ],
        },
      ],
    },
  ],
  // Eski sitedeki altı kutu (illüstrasyon + başlık). İkonlar ikon kütüphanesinden, tek renk çizgi ikon
  features: {
    title: "Özellikler",
    items: [
      { title: "Finansal Veri İşleme", icon: `${ICONS}/data-01.svg` },
      { title: "Hesaplanmış Borsa Verileri", icon: `${ICONS}/bar-chart-square-up-01.svg` },
      { title: "Talebe Uygun Veri Setleri ve Raporlama", icon: `${ICONS}/file-edit-01.svg` },
      { title: "Grafik Verisi Oluşturma", icon: `${ICONS}/line-chart-up-01.svg` },
      { title: "Fon Gösterge Değerleri", icon: `${ICONS}/coins.svg` },
      { title: "Endeks Hesaplama ve Yayınlama", icon: `${ICONS}/activity.svg` },
    ],
  },
};

// Eski sitedeki "Biz nereden ulaştınız?" seçenekleri
const SOURCES = ["Arama motoru", "Sosyal medya", "Tavsiye", "Diğer"];

export default function DataCalculationPage() {
  return (
    <>
      <SmoothScroll />
      <Navbar dark />
      <main className="bg-background">
        {/* TODO: Alt metin eski sayfada yok; "Nelerdir?" metninden türetilen geçici metin */}
        <ServiceDoc
          eyebrow="Kurumsal altyapı"
          title="Veri hesaplama ve yayınlama hizmetleri"
          lead="Hesaplanmış veri, endeks ve raporları ihtiyacınıza göre hazırlayıp ileten hizmetler."
          cta={{ label: "Satışla iletişime geç", href: "#iletisim" }}
          intro={{
            title: "Veri Hesaplama ve Yayın Hizmetleri Nelerdir?",
            paragraphs: [
              "Matriks, sektördeki birikimi ile finansal verilerin yayınlanmasının yanı sıra bu ham verileri kullanarak müşterilerin özel ihtiyaçları ve talepleri doğrultusunda türetilmiş verileri hesaplayıp istenen veri formatlarında hazırlamakta ve kullanıcılarına ulaştırmaktadır.",
            ],
            // Kodla çizilmiş çizgisel illüstrasyon (kullanıcı isteği, 2026-12-09; önceki: kullanıcının verdiği
            // veri-yayin-gorsel.webp)
            visual: <DataCalcIllustration />,
            // Hizmetlere bağlantı kartları (başlıklar bölüm başlıkları)
            blocks: [
              {
                kind: "cards",
                columns: 3,
                items: [
                  {
                    title: "BYF’ler için Gösterge NAD Hesaplama ve Yayınlanma",
                    icon: `${ICONS}/coins.svg`,
                    href: "#gosterge-nad-hesaplama",
                  },
                  {
                    title: "Endeks ve Gösterge Hesaplama Hizmetleri",
                    icon: `${ICONS}/activity.svg`,
                    href: "#endeks-ve-gosterge-hesaplama",
                  },
                  {
                    title: "Hesaplanmış Veri, Rapor ve Analiz Servisleri",
                    icon: `${ICONS}/file-edit-01.svg`,
                    href: "#rapor-ve-analiz-servisleri",
                  },
                ],
              },
            ],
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
