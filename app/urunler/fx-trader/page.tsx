import type { Metadata } from "next";
import { Footer } from "@/components/layout/footer";
import { ContactForm } from "@/components/kurumsal/contact-form";
import { FxTraderIllustration } from "@/components/kurumsal/fx-trader-illustration";
import { ServiceDoc, type ServiceProduct } from "@/components/kurumsal/service-content";
import { Navbar } from "@/components/layout/navbar";
import { SmoothScroll } from "@/components/layout/smooth-scroll";

export const metadata: Metadata = {
  title: "FX Trader — Matriks",
  description:
    "Kaldıraçlı alım satım yapan aracı kurum ve bankalar için, likidite sağlayıcı entegrasyonlarından işlem platformlarına uçtan uca FX emir ve risk yönetim sistemi.",
  alternates: { canonical: "/urunler/fx-trader" },
};

const IMG = "/images/kurumsal/fx-trader";
const ICONS = `${IMG}/icons`;

// Kurumsal ürün detay sayfası: FX Trader. Eski web sitesindeki sayfanın içeriği (matriksdata.com → Ürünlerimiz →
// Kurumsal Hizmet ve Servisler → FX Trader), diğer kurumsal ürün sayfalarının düzeniyle: üst bölüm, tanım, yan menülü
// içerik ve iletişim formu. Eski sayfada sık sorulan sorular yok, bu yüzden SSS bölümü de yok. Tek ürün olduğu için
// "Ürünlerimiz" başlığı ve ürün sekmeleri yok. Koyu tema.
// Kullanıcı isteği: yalnızca eski sitedeki metinler kullanılır; eski sitede olmayan metin (kart açıklaması, SSS vb.) eklenmez.
// Doküman düzeni: tanımın özeti etiket/değer satırlarında, çözümün kapsamı akış şemasında (ifadeler aynı metinlerden)
const product: ServiceProduct = {
  name: "FX Trader",
  blocks: [
    {
      title: "FX Emir ve Risk Yönetim Sistemi",
      doc: [
        {
          kind: "p",
          text: "Kaldıraçlı alım satım konusunda faaliyet gösteren aracı kurum ve bankalara, likidite sağlayıcı firmalarla entegrasyonlardan başlayarak, müşterilerinin kullandıkları işlem platformlarını da kapsayacak şekilde uçtan uca çözüm sağlamaktadır.",
        },
        // Paragraftaki kapsam: likidite sağlayıcılardan müşterilerin işlem platformlarına
        {
          kind: "flow",
          items: [
            { title: "Likidite sağlayıcı firmalar", description: "Entegrasyonlar" },
            { title: "FX Emir ve Risk Yönetim Sistemi", description: "Aracı kurum ve bankalar" },
            { title: "İşlem platformları", description: "Web, Mobil ve Desktop için İşlem Uygulamaları" },
          ],
        },
      ],
    },
  ],
  // Eski sitedeki altı kutu (illüstrasyon + başlık). İkonlar ikon kütüphanesinden, tek renk çizgi ikon
  features: {
    title: "Özellikler",
    items: [
      { title: "Yüksek Performans", icon: `${ICONS}/activity.svg` },
      { title: "Web, Mobil ve Desktop için İşlem Uygulamaları", icon: `${ICONS}/laptop-01.svg` },
      { title: "Anlık Kar/Zarar Takibi", icon: `${ICONS}/line-chart-up-01.svg` },
      { title: "Gerçek Verilerle Demo Hesap Olanağı", icon: `${ICONS}/wallet-02.svg` },
      { title: "Uçtan Uca Entegre Çözümler", icon: `${ICONS}/link.svg` },
      { title: "Emir Yönetim Altyapısı", icon: `${ICONS}/server-01.svg` },
    ],
  },
};

// Eski sitedeki "Biz nereden ulaştınız?" seçenekleri
const SOURCES = ["Arama motoru", "Sosyal medya", "Tavsiye", "Diğer"];

export default function FxTraderPage() {
  return (
    <>
      <SmoothScroll />
      <Navbar dark />
      <main className="bg-background">
        {/* TODO: Alt metin eski sayfada yok; tanım metninden türetilen geçici metin */}
        <ServiceDoc
          eyebrow="Kurumsal altyapı"
          title="FX Trader"
          lead="Kaldıraçlı alım satım için uçtan uca emir ve risk yönetim sistemi."
          cta={{ label: "Satışla iletişime geç", href: "#iletisim" }}
          intro={{
            title: "Kaldıraçlı Döviz Uygulaması Nedir?",
            paragraphs: [
              "Kaldıraçlı FX İşlemi, tezgah-üstü piyasada, yatırılan teminat tutarı karşılığında belirli bir kaldıraç oranı üzerinden, belirlenmiş döviz, emtia, kıymetli maden ve diğer varlıkların fiziki teslimat olmaksızın alım ve/veya satım işlemlerinin güvenle ve anında gerçekleştirilebildiği bir platformdur.",
            ],
            // Kodla çizilmiş çizgisel illüstrasyon (kullanıcı isteği, 2026-12-09; önceki: kullanıcının verdiği fx-trader-gorsel.webp)
            visual: <FxTraderIllustration />,
            // Tanımın özeti
            blocks: [
              {
                kind: "specs",
                items: [
                  { label: "Piyasa", value: "Tezgah-üstü" },
                  { label: "Teminat", value: "Yatırılan teminat tutarı karşılığında, belirli bir kaldıraç oranı üzerinden" },
                  { label: "Teslimat", value: "Fiziki teslimat olmaksızın" },
                ],
              },
              { kind: "tags", items: ["Döviz", "Emtia", "Kıymetli maden", "Diğer varlıklar"] },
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
