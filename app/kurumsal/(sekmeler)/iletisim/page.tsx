import type { Metadata } from "next";
import { ContactIntro, ContactOffices } from "@/components/kurumsal/contact";
import { IletisimForm } from "@/components/kurumsal/iletisim-form";
import { KurumsalContent } from "@/components/kurumsal/kurumsal-content";
import {
  contactIntro,
  contactProducts,
  offices,
  supportHours,
  supportLine,
} from "@/lib/iletisim";

export const metadata: Metadata = {
  title: "İletişim — Matriks",
  description: "Teknik destek hattı, ofis adreslerimiz ve talep formu. Ürünlerimiz ve size özel çözümler için bize ulaşın.",
  alternates: { canonical: "/kurumsal/iletisim" },
};

const FORM_ID = "talep-formu";

// İletişim (navbar → Bize Ulaşın → Kurumsal → İletişim). İçerik mevcut matriksdata.com İletişim sayfasından
// (lib/iletisim.ts). Figma tasarımı yok; akış diğer Kurumsal sayfaları gibi: dağın önünde koyu giriş (başlık, teknik
// destek hattı ve destek saatleri) → açık zeminde talep formu → koyu zeminde adresler. Form ürün sayfalarındaki onaylı
// iletişim formu (components/kurumsal/contact-form.tsx). Navbar, dağ sahnesi, hero ve footer ortak düzende (app/kurumsal/(sekmeler)/layout.tsx)
// Ekip incelemesi (2026-12-07): "Bize nereden ulaştınız" kaldırıldı, ürünler üç grup, doğrulama kodu yeni alanla
// (görsel yer tutucu yerine; Veri servisleri sayfası eski hâliyle). TODO: gönderim ve gerçek doğrulama (form bileşeninde)
export default function ContactPage() {
  return (
    <KurumsalContent>
      <ContactIntro
        title={contactIntro.title}
        description={contactIntro.description}
        formId={FORM_ID}
        support={supportLine}
        hours={supportHours}
      />
      <div data-scene-end />
      <div data-theme="inverse" className="scroll-mt-[var(--nav-height)]" id={FORM_ID}>
        <IletisimForm
          title="Talep gönderin"
          products={contactProducts}
        />
      </div>
      <ContactOffices title="Adreslerimiz" offices={offices} />
    </KurumsalContent>
  );
}
