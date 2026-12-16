import { FaqSection } from "@/components/shared/faq-section";
import { Footer } from "@/components/layout/footer";
import { ContactForm } from "@/components/kurumsal/contact-form";
import { DocArticle, DocButton, type DocBlock, type DocSection } from "@/components/kurumsal/doc-content";
import { Navbar } from "@/components/layout/navbar";
import { SmoothScroll } from "@/components/layout/smooth-scroll";
import { dataServicesFaqs } from "@/lib/faqs";

// Veri ve içerik sağlama ürün sayfalarının ortak iskeleti (Matriks Analist API, XML Feeder, Stream Server, DB Matriks).
// Bu dört ürün eskiden "Veri ve içerik sağlayıcı servisler" sayfasında sekmeydi; artık her biri ayrı sayfa (kullanıcı
// isteği, 2026-12-07). Doküman düzeni (kullanıcı isteği, 2026-12-08; Polar dokümanları örnek): koyu zeminde sola yaslı
// başlık, tek metin sütunu ve sağda "Bu sayfada" menüsü; altında açık temada SSS ve iletişim formu (önceden ortalı üst
// bölüm ve soldaki yan menülü içerik). SSS eski sitedeki "Veri ve İçerik Sağlayıcı Servisler" sorularıdır, dört üründe ortak

const IMG = "/images/kurumsal/veri-servisleri";
export const DATA_ICONS = `${IMG}/icons`;

// TODO: Açılır liste seçenekleri Figma'da yok; kaynaklar geçici (eski "Veri ve içerik sağlayıcı servisler" sayfasındaki gibi)
const SOURCES = ["Arama motoru", "Sosyal medya", "Tavsiye", "Etkinlik", "Diğer"];

const CTA = "Satışla iletişime geç";
const FAQ_TITLE = "Sık sorulan sorular";

export function DataServicePage({
  title,
  lead,
  productName,
  intro,
  sections,
}: {
  title: string;
  lead: string;
  /** İletişim formundaki ürün adı */
  productName: string;
  intro?: DocBlock[];
  sections: DocSection[];
}) {
  return (
    <>
      <SmoothScroll />
      <Navbar dark />
      <main className="bg-background">
        {/* Kategori adı Kurumsal menüdeki grup adı */}
        <DocArticle
          eyebrow="Veri ve içerik sağlama"
          title={title}
          lead={lead}
          actions={
            <>
              <DocButton href="#iletisim">{CTA}</DocButton>
              <DocButton href="#sss" variant="secondary">
                {FAQ_TITLE}
              </DocButton>
            </>
          }
          intro={intro}
          sections={sections}
          tocLinks={[
            { label: FAQ_TITLE, href: "#sss" },
            { label: CTA, href: "#iletisim" },
          ]}
        />
        <div data-theme="inverse" className="bg-background">
          {/* "Tüm soruları gör" Eğitim > SSS sayfasına gider (kullanıcı isteği, 2026-12-16) */}
          <FaqSection
            centered
            id="sss"
            title={FAQ_TITLE}
            description="Aradığınız cevabı bulamadınız mı?"
            link={{ label: "Tüm soruları gör", href: "/egitim/sikca-sorulan-sorular" }}
            items={dataServicesFaqs}
          />
          <ContactForm
            id="iletisim"
            title="Detaylı bilgi için iletişime geçin"
            products={[productName]}
            sources={SOURCES}
            captcha={`${IMG}/captcha.png`}
          />
        </div>
      </main>
      <Footer />
    </>
  );
}
